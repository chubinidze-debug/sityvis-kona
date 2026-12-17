-- Run once in Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor -> New Query)
-- Enables real-time synchronized 1v1 Duel rooms with topic selection & 3-2-1 start.

CREATE TABLE IF NOT EXISTS public.duel_rooms (
  code TEXT PRIMARY KEY,
  topic TEXT NOT NULL DEFAULT 'mixed',
  question_count INTEGER NOT NULL DEFAULT 10,
  seed INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'waiting', -- 'waiting' | 'countdown' | 'finished'
  host_id TEXT NOT NULL,
  host_name TEXT NOT NULL,
  host_avatar TEXT NOT NULL DEFAULT '🎭',
  host_ready BOOLEAN NOT NULL DEFAULT FALSE,
  host_progress INTEGER NOT NULL DEFAULT 0,
  host_score INTEGER NOT NULL DEFAULT 0,
  host_correct INTEGER NOT NULL DEFAULT 0,
  host_done BOOLEAN NOT NULL DEFAULT FALSE,
  host_time_sec INTEGER NOT NULL DEFAULT 0,
  guest_id TEXT,
  guest_name TEXT,
  guest_avatar TEXT,
  guest_ready BOOLEAN NOT NULL DEFAULT FALSE,
  guest_progress INTEGER NOT NULL DEFAULT 0,
  guest_score INTEGER NOT NULL DEFAULT 0,
  guest_correct INTEGER NOT NULL DEFAULT 0,
  guest_done BOOLEAN NOT NULL DEFAULT FALSE,
  guest_time_sec INTEGER NOT NULL DEFAULT 0,
  start_at TIMESTAMPTZ,
  round_num INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.duel_rooms
  ADD COLUMN IF NOT EXISTS round_num INTEGER NOT NULL DEFAULT 1;

ALTER TABLE public.duel_rooms ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read duel_rooms" ON public.duel_rooms;
CREATE POLICY "Allow public read duel_rooms"
  ON public.duel_rooms
  FOR SELECT
  TO anon, authenticated
  USING (true);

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

CREATE OR REPLACE FUNCTION public.join_duel_room(
  p_code TEXT,
  p_guest_id TEXT,
  p_guest_name TEXT,
  p_guest_avatar TEXT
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

  IF v_row.host_id = p_guest_id THEN
    RETURN v_row;
  END IF;

  IF v_row.guest_id IS NOT NULL AND v_row.guest_id <> p_guest_id THEN
    RAISE EXCEPTION 'Room full';
  END IF;

  UPDATE public.duel_rooms
  SET
    guest_id = p_guest_id,
    guest_name = LEFT(COALESCE(NULLIF(TRIM(p_guest_name), ''), 'Player 2'), 24),
    guest_avatar = LEFT(COALESCE(NULLIF(TRIM(p_guest_avatar), ''), '🦊'), 8),
    updated_at = NOW()
  WHERE code = v_clean_code
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_duel_ready(
  p_code TEXT,
  p_player_id TEXT,
  p_ready BOOLEAN
)
RETURNS public.duel_rooms
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.duel_rooms;
  v_clean_code TEXT := UPPER(TRIM(COALESCE(p_code, '')));
  v_host_r BOOLEAN;
  v_guest_r BOOLEAN;
BEGIN
  SELECT * INTO v_row FROM public.duel_rooms WHERE code = v_clean_code FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Room not found';
  END IF;

  v_host_r := CASE WHEN v_row.host_id = p_player_id THEN COALESCE(p_ready, TRUE) ELSE v_row.host_ready END;
  v_guest_r := CASE WHEN v_row.guest_id = p_player_id THEN COALESCE(p_ready, TRUE) ELSE v_row.guest_ready END;

  UPDATE public.duel_rooms
  SET
    host_ready = v_host_r,
    guest_ready = v_guest_r,
    status = CASE
      WHEN v_row.status = 'waiting' AND v_row.guest_id IS NOT NULL AND v_host_r AND v_guest_r THEN 'countdown'
      ELSE v_row.status
    END,
    start_at = CASE
      WHEN v_row.status = 'waiting' AND v_row.guest_id IS NOT NULL AND v_host_r AND v_guest_r AND v_row.start_at IS NULL
        THEN NOW() + INTERVAL '4 seconds'
      ELSE v_row.start_at
    END,
    updated_at = NOW()
  WHERE code = v_clean_code
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_duel_progress(
  p_code TEXT,
  p_player_id TEXT,
  p_progress INTEGER,
  p_score INTEGER,
  p_correct INTEGER,
  p_done BOOLEAN,
  p_time_sec INTEGER
)
RETURNS public.duel_rooms
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.duel_rooms;
  v_clean_code TEXT := UPPER(TRIM(COALESCE(p_code, '')));
  v_h_done BOOLEAN;
  v_g_done BOOLEAN;
BEGIN
  SELECT * INTO v_row FROM public.duel_rooms WHERE code = v_clean_code FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Room not found';
  END IF;

  v_h_done := CASE WHEN v_row.host_id = p_player_id THEN COALESCE(p_done, FALSE) ELSE v_row.host_done END;
  v_g_done := CASE WHEN v_row.guest_id = p_player_id THEN COALESCE(p_done, FALSE) ELSE v_row.guest_done END;

  UPDATE public.duel_rooms
  SET
    host_progress = CASE WHEN host_id = p_player_id THEN GREATEST(0, COALESCE(p_progress, 0)) ELSE host_progress END,
    host_score = CASE WHEN host_id = p_player_id THEN GREATEST(0, COALESCE(p_score, 0)) ELSE host_score END,
    host_correct = CASE WHEN host_id = p_player_id THEN GREATEST(0, COALESCE(p_correct, 0)) ELSE host_correct END,
    host_done = v_h_done,
    host_time_sec = CASE WHEN host_id = p_player_id THEN GREATEST(0, COALESCE(p_time_sec, 0)) ELSE host_time_sec END,
    guest_progress = CASE WHEN guest_id = p_player_id THEN GREATEST(0, COALESCE(p_progress, 0)) ELSE guest_progress END,
    guest_score = CASE WHEN guest_id = p_player_id THEN GREATEST(0, COALESCE(p_score, 0)) ELSE guest_score END,
    guest_correct = CASE WHEN guest_id = p_player_id THEN GREATEST(0, COALESCE(p_correct, 0)) ELSE guest_correct END,
    guest_done = v_g_done,
    guest_time_sec = CASE WHEN guest_id = p_player_id THEN GREATEST(0, COALESCE(p_time_sec, 0)) ELSE guest_time_sec END,
    status = CASE WHEN v_h_done AND v_g_done THEN 'finished' ELSE status END,
    updated_at = NOW()
  WHERE code = v_clean_code
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION public.create_duel_room(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_duel_room(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.join_duel_room(TEXT, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.join_duel_room(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.set_duel_ready(TEXT, TEXT, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_duel_ready(TEXT, TEXT, BOOLEAN) TO anon, authenticated;

REVOKE ALL ON FUNCTION public.update_duel_progress(TEXT, TEXT, INTEGER, INTEGER, INTEGER, BOOLEAN, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_duel_progress(TEXT, TEXT, INTEGER, INTEGER, INTEGER, BOOLEAN, INTEGER) TO anon, authenticated;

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

REVOKE ALL ON FUNCTION public.rematch_duel_room(TEXT, TEXT, TEXT, INTEGER, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.rematch_duel_room(TEXT, TEXT, TEXT, INTEGER, INTEGER) TO anon, authenticated;
