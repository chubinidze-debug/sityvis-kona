-- Run once in Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor -> New Query)
-- Enables:
--   1. Same-room 1v1 Rematch (round_num + rematch_duel_room RPC)
--   2. Cross-device Cloud Account Sync (player_accounts + 5 SECURITY DEFINER RPCs)

-- ---------------------------------------------------------
-- 1. SAME-ROOM 1v1 REMATCH UPGRADE ON duel_rooms
-- ---------------------------------------------------------
ALTER TABLE public.duel_rooms
  ADD COLUMN IF NOT EXISTS round_num INTEGER NOT NULL DEFAULT 1;

CREATE OR REPLACE FUNCTION public.create_duel_room(
  p_code TEXT,
  p_topic TEXT,
  p_question_count INTEGER,
  p_seed INTEGER,
  p_host_id TEXT,
  p_host_name TEXT,
  p_host_avatar TEXT
)
RETURNS public.duel_rooms
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.duel_rooms;
  v_clean_code TEXT := UPPER(TRIM(COALESCE(p_code, '')));
BEGIN
  IF LENGTH(v_clean_code) < 4 THEN
    RAISE EXCEPTION 'Invalid room code';
  END IF;

  DELETE FROM public.duel_rooms WHERE created_at < NOW() - INTERVAL '24 hours';

  INSERT INTO public.duel_rooms (
    code, topic, question_count, seed, status, round_num,
    host_id, host_name, host_avatar, host_ready
  )
  VALUES (
    v_clean_code,
    COALESCE(NULLIF(TRIM(p_topic), ''), 'mixed'),
    GREATEST(5, LEAST(15, COALESCE(p_question_count, 10))),
    COALESCE(p_seed, 100001),
    'waiting',
    1,
    p_host_id,
    LEFT(COALESCE(NULLIF(TRIM(p_host_name), ''), 'Player 1'), 24),
    LEFT(COALESCE(NULLIF(TRIM(p_host_avatar), ''), '🎭'), 8),
    FALSE
  )
  ON CONFLICT (code) DO UPDATE SET
    topic = EXCLUDED.topic,
    question_count = EXCLUDED.question_count,
    seed = EXCLUDED.seed,
    status = 'waiting',
    round_num = 1,
    host_id = EXCLUDED.host_id,
    host_name = EXCLUDED.host_name,
    host_avatar = EXCLUDED.host_avatar,
    host_ready = FALSE,
    host_progress = 0,
    host_score = 0,
    host_correct = 0,
    host_done = FALSE,
    host_time_sec = 0,
    guest_id = NULL,
    guest_name = NULL,
    guest_avatar = NULL,
    guest_ready = FALSE,
    guest_progress = 0,
    guest_score = 0,
    guest_correct = 0,
    guest_done = FALSE,
    guest_time_sec = 0,
    start_at = NULL,
    updated_at = NOW()
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

CREATE OR REPLACE FUNCTION public.rematch_duel_room(
  p_code TEXT,
  p_player_id TEXT,
  p_topic TEXT,
  p_question_count INTEGER,
  p_seed INTEGER
)
RETURNS public.duel_rooms
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.duel_rooms;
  v_clean_code TEXT := UPPER(TRIM(COALESCE(p_code, '')));
BEGIN
  SELECT * INTO v_row FROM public.duel_rooms WHERE code = v_clean_code FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Room not found';
  END IF;

  IF p_player_id IS NULL OR (v_row.host_id <> p_player_id AND COALESCE(v_row.guest_id, '') <> p_player_id) THEN
    RAISE EXCEPTION 'Not a room participant';
  END IF;

  UPDATE public.duel_rooms
  SET
    topic = COALESCE(NULLIF(TRIM(p_topic), ''), v_row.topic),
    question_count = GREATEST(5, LEAST(15, COALESCE(p_question_count, v_row.question_count))),
    seed = COALESCE(p_seed, v_row.seed + 17),
    round_num = COALESCE(v_row.round_num, 1) + 1,
    status = 'waiting',
    start_at = NULL,
    host_ready = (v_row.host_id = p_player_id),
    guest_ready = (COALESCE(v_row.guest_id, '') = p_player_id),
    host_progress = 0,
    host_score = 0,
    host_correct = 0,
    host_done = FALSE,
    host_time_sec = 0,
    guest_progress = 0,
    guest_score = 0,
    guest_correct = 0,
    guest_done = FALSE,
    guest_time_sec = 0,
    updated_at = NOW()
  WHERE code = v_clean_code
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION public.create_duel_room(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_duel_room(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.rematch_duel_room(TEXT, TEXT, TEXT, INTEGER, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.rematch_duel_room(TEXT, TEXT, TEXT, INTEGER, INTEGER) TO anon, authenticated;

-- ---------------------------------------------------------
-- 2. CROSS-DEVICE CLOUD ACCOUNTS (player_accounts)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.player_accounts (
  username TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT '🎭',
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  profile_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Keep direct REST SELECT/INSERT/UPDATE locked down; access strictly via SECURITY DEFINER RPCs
ALTER TABLE public.player_accounts ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.cloud_register_account(
  p_username TEXT,
  p_display_name TEXT,
  p_avatar TEXT,
  p_salt TEXT,
  p_password_hash TEXT,
  p_profile_json JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user TEXT := LOWER(TRIM(COALESCE(p_username, '')));
BEGIN
  IF LENGTH(v_user) < 2 OR v_user = 'guest' THEN
    RETURN jsonb_build_object('ok', false, 'error', 'errShortUser');
  END IF;

  IF EXISTS (SELECT 1 FROM public.player_accounts WHERE username = v_user) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'errUserExists');
  END IF;

  INSERT INTO public.player_accounts (
    username, display_name, avatar, salt, password_hash, profile_json, updated_at
  ) VALUES (
    v_user,
    LEFT(COALESCE(NULLIF(TRIM(p_display_name), ''), v_user), 32),
    LEFT(COALESCE(NULLIF(TRIM(p_avatar), ''), '🎭'), 8),
    COALESCE(p_salt, ''),
    COALESCE(p_password_hash, ''),
    COALESCE(p_profile_json, '{}'::jsonb),
    NOW()
  );

  RETURN jsonb_build_object('ok', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.cloud_get_account_salt(
  p_username TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user TEXT := LOWER(TRIM(COALESCE(p_username, '')));
  v_salt TEXT;
BEGIN
  SELECT salt INTO v_salt FROM public.player_accounts WHERE username = v_user;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('exists', false);
  END IF;
  RETURN jsonb_build_object('exists', true, 'salt', v_salt);
END;
$$;

CREATE OR REPLACE FUNCTION public.cloud_login_account(
  p_username TEXT,
  p_password_hash TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user TEXT := LOWER(TRIM(COALESCE(p_username, '')));
  v_row public.player_accounts;
BEGIN
  SELECT * INTO v_row FROM public.player_accounts WHERE username = v_user;
  IF NOT FOUND OR v_row.password_hash <> COALESCE(p_password_hash, '') THEN
    RETURN jsonb_build_object('ok', false, 'error', 'errInvalidCreds');
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'display_name', v_row.display_name,
    'avatar', v_row.avatar,
    'salt', v_row.salt,
    'profile_json', v_row.profile_json
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.cloud_save_profile(
  p_username TEXT,
  p_password_hash TEXT,
  p_profile_json JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user TEXT := LOWER(TRIM(COALESCE(p_username, '')));
BEGIN
  UPDATE public.player_accounts
  SET
    profile_json = COALESCE(p_profile_json, profile_json),
    display_name = LEFT(COALESCE(NULLIF(TRIM(p_profile_json->>'displayName'), ''), display_name), 32),
    avatar = LEFT(COALESCE(NULLIF(TRIM(p_profile_json->>'avatar'), ''), avatar), 8),
    updated_at = NOW()
  WHERE username = v_user AND password_hash = COALESCE(p_password_hash, '');

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false);
  END IF;

  RETURN jsonb_build_object('ok', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.cloud_reset_password(
  p_username TEXT,
  p_new_salt TEXT,
  p_new_password_hash TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user TEXT := LOWER(TRIM(COALESCE(p_username, '')));
  v_row public.player_accounts;
BEGIN
  UPDATE public.player_accounts
  SET
    salt = COALESCE(p_new_salt, ''),
    password_hash = COALESCE(p_new_password_hash, ''),
    updated_at = NOW()
  WHERE username = v_user
  RETURNING * INTO v_row;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error', 'errUserNotFound');
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'display_name', v_row.display_name,
    'avatar', v_row.avatar,
    'salt', v_row.salt,
    'profile_json', v_row.profile_json
  );
END;
$$;

REVOKE ALL ON FUNCTION public.cloud_register_account(TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cloud_register_account(TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.cloud_get_account_salt(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cloud_get_account_salt(TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.cloud_login_account(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cloud_login_account(TEXT, TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.cloud_save_profile(TEXT, TEXT, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cloud_save_profile(TEXT, TEXT, JSONB) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.cloud_reset_password(TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cloud_reset_password(TEXT, TEXT, TEXT) TO anon, authenticated;
