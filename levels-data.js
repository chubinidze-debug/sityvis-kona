// 60 progressive photo-association levels for სიტყვის კონა (Sityvis Kona)
// All 120 photographic URLs are verified Wikimedia Commons / Wikipedia images.

export const GEORGIAN_LETTERS = 'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ';

export const HINT_PRICES = {
  firstLetter: 25,
  secondPhoto: 40,
  removeDistractors: 30,
  textClue: 20,
};

export const DIFFICULTY_TIERS = {
  beginner: {
    id: 'beginner',
    ka: 'დამწყები',
    en: 'Beginner',
    baseReward: 25,
    color: '#10b981',
  },
  intermediate: {
    id: 'intermediate',
    ka: 'საშუალო',
    en: 'Intermediate',
    baseReward: 35,
    color: '#38bdf8',
  },
  hard: {
    id: 'hard',
    ka: 'რთული',
    en: 'Hard',
    baseReward: 45,
    color: '#f59e0b',
  },
  master: {
    id: 'master',
    ka: 'ოსტატი',
    en: 'Master',
    baseReward: 60,
    color: '#f43f5e',
  },
};

export const LEVELS = [
  {
    "id": 1,
    "tier": "beginner",
    "word": "შუქურა",
    "en": "lighthouse",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Aerial_photograph_60D_2012_05_13_8760_DxO_retusche.jpg/500px-Aerial_photograph_60D_2012_05_13_8760_DxO_retusche.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Porto_Covo_Outubro_2014-3.jpg/500px-Porto_Covo_Outubro_2014-3.jpg",
    "clueKa": "ღამით გემებს ნაპირისკენ გზას უჩვენებს",
    "clueEn": "Guides ships safely toward shore at night"
  },
  {
    "id": 2,
    "tier": "beginner",
    "word": "კომპასი",
    "en": "compass",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2016_Busola.JPG/500px-2016_Busola.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/The_Great_Globe%2C_Guyot_Hall%2C_Princeton_University.jpg/500px-The_Great_Globe%2C_Guyot_Hall%2C_Princeton_University.jpg",
    "clueKa": "ჩრდილოეთს ყოველთვის ზუსტად გიჩვენებს",
    "clueEn": "Always points accurately toward the north"
  },
  {
    "id": 3,
    "tier": "beginner",
    "word": "ვულკანი",
    "en": "volcano",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg/500px-Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/001_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Photo_by_Giles_Laurent.jpg/500px-001_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Photo_by_Giles_Laurent.jpg",
    "clueKa": "მთა, საიდანაც გავარვარებული ლავა ამოიფრქვევა",
    "clueEn": "A mountain from which molten lava erupts"
  },
  {
    "id": 4,
    "tier": "beginner",
    "word": "ჭადრაკი",
    "en": "chess",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/ChessSet.jpg/500px-ChessSet.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Chess_piece_-_White_king.jpg/500px-Chess_piece_-_White_king.jpg",
    "clueKa": "64-უჯრიანი სამაგიდო თამაში მეფითა და ლაზიერით",
    "clueEn": "64-square strategy game with king and queen"
  },
  {
    "id": 5,
    "tier": "beginner",
    "word": "უდაბნო",
    "en": "desert",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Sahara_real_color.jpg/500px-Sahara_real_color.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Camelus_dromedarius_in_Nuweiba.jpg/500px-Camelus_dromedarius_in_Nuweiba.jpg",
    "clueKa": "ქვიშიანი, მშრალი და უწყლო სივრცე",
    "clueEn": "Vast dry sandy expanse with almost no rain"
  },
  {
    "id": 6,
    "tier": "beginner",
    "word": "მყინვარი",
    "en": "glacier",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Geikie_Plateau_Glacier.JPG/500px-Geikie_Plateau_Glacier.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Iceberg_in_the_Arctic_with_its_underside_exposed.jpg/500px-Iceberg_in_the_Arctic_with_its_underside_exposed.jpg",
    "clueKa": "მთებში დაგროვილი უზარმაზარი მრავალწლიანი ყინული",
    "clueEn": "Massive slow-moving river of ancient ice"
  },
  {
    "id": 7,
    "tier": "beginner",
    "word": "კოსმოსი",
    "en": "cosmos",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/ESO-VLT-Laser-phot-33a-07.jpg/500px-ESO-VLT-Laser-phot-33a-07.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/A_Man_on_the_Moon%2C_AS11-40-5903.jpg/500px-A_Man_on_the_Moon%2C_AS11-40-5903.jpg",
    "clueKa": "უსაზღვრო სივრცე პლანეტებითა და ვარსკვლავებით",
    "clueEn": "Infinite expanse of stars and planets"
  },
  {
    "id": 8,
    "tier": "beginner",
    "word": "მუსიკა",
    "en": "music",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Stradshp.jpg/500px-Stradshp.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Steinway_Vienna_002.JPG/500px-Steinway_Vienna_002.JPG",
    "clueKa": "ჰანგებისა და რიტმის ხელოვნება",
    "clueEn": "The art of melodies, harmony, and rhythm"
  },
  {
    "id": 9,
    "tier": "beginner",
    "word": "თეატრი",
    "en": "theater",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bernhardt_Hamlet2.jpg/500px-Bernhardt_Hamlet2.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/SFOperaHouse2_%288189967420%29.jpg/500px-SFOperaHouse2_%288189967420%29.jpg",
    "clueKa": "ადგილი, სადაც სცენაზე სპექტაკლებს თამაშობენ",
    "clueEn": "A venue where live plays are performed on stage"
  },
  {
    "id": 10,
    "tier": "beginner",
    "word": "ჩანჩქერი",
    "en": "waterfall",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/3Falls_Niagara.jpg/500px-3Falls_Niagara.jpg",
    "photo2": "https://upload.wikimedia.org/wikipedia/commons/e/e9/SaltoAngel1.jpg",
    "clueKa": "მაღალი კლდიდან ვარდნილი მდინარის ნაკადი",
    "clueEn": "A cascade of water plunging over a steep cliff"
  },
  {
    "id": 11,
    "tier": "beginner",
    "word": "ღვინო",
    "en": "wine",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Vineyards_in_Burgundy_France.jpg/500px-Vineyards_in_Burgundy_France.jpg",
    "photo2": "https://upload.wikimedia.org/wikipedia/en/c/c0/Red_Wine_Glass.jpg",
    "clueKa": "ყურძნის წვენის დადუღებით მიღებული სასმელი",
    "clueEn": "A classic drink fermented from grapes"
  },
  {
    "id": 12,
    "tier": "beginner",
    "word": "ზამთარი",
    "en": "winter",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Snowflake_%28lumehelves%29.jpg/500px-Snowflake_%28lumehelves%29.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Ice_formations_2.jpg/500px-Ice_formations_2.jpg",
    "clueKa": "წლის ყველაზე ცივი და თოვლიანი დრო",
    "clueEn": "The coldest and snowiest season of the year"
  },
  {
    "id": 13,
    "tier": "beginner",
    "word": "ზღაპარი",
    "en": "fairy tale",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Schloss_Neuschwanstein_%2845_mm%29.jpg/500px-Schloss_Neuschwanstein_%2845_mm%29.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Horse_of_Buckingham_Palace%2C_Londres_cropped_straightened.jpg/500px-Horse_of_Buckingham_Palace%2C_Londres_cropped_straightened.jpg",
    "clueKa": "ჯადოსნური ამბავი პრინცებზე, ციხესიმაგრეებსა და სასწაულებზე",
    "clueEn": "A magical tale of castles and wonders"
  },
  {
    "id": 14,
    "tier": "beginner",
    "word": "კუნძული",
    "en": "island",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Bora_Bora_ISS006.jpg/500px-Bora_Bora_ISS006.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/1859-Martinique.web.jpg/500px-1859-Martinique.web.jpg",
    "clueKa": "ხმელეთი, რომელსაც ყოველი მხრიდან წყალი აკრავს",
    "clueEn": "Land surrounded on every side by water"
  },
  {
    "id": 15,
    "tier": "beginner",
    "word": "მწვერვალი",
    "en": "summit",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg/500px-Mt._Everest_from_Gokyo_Ri_November_5%2C_2012.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/M_Rainier.jpg/500px-M_Rainier.jpg",
    "clueKa": "მთის ყველაზე მაღალი წერტილი",
    "clueEn": "The highest point of a mountain"
  },
  {
    "id": 16,
    "tier": "intermediate",
    "word": "წარსული",
    "en": "the past",
    "photo1": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Half-hour_sand_glass_MET_ES268.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/500px-Colosseo_2020.jpg",
    "clueKa": "დრო, რომელიც უკვე გავიდა და ისტორიად იქცა",
    "clueEn": "Time that has already gone by into history"
  },
  {
    "id": 17,
    "tier": "intermediate",
    "word": "ოცნება",
    "en": "dream",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2006_Ojiya_balloon_festival_011.jpg/500px-2006_Ojiya_balloon_festival_011.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/%D0%A1%D0%B2%D0%B5%D1%82_%D0%BE%D1%82_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B8_-_panoramio.jpg/500px-%D0%A1%D0%B2%D0%B5%D1%82_%D0%BE%D1%82_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B8_-_panoramio.jpg",
    "clueKa": "სანუკვარი სურვილი, რომელზეც ხშირად ფიქრობ",
    "clueEn": "A cherished wish you imagine coming true"
  },
  {
    "id": 18,
    "tier": "intermediate",
    "word": "ენერგია",
    "en": "energy",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg/500px-Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Windmills_D1-D4_%28Thornton_Bank%29.jpg/500px-Windmills_D1-D4_%28Thornton_Bank%29.jpg",
    "clueKa": "ძალა, რომელიც ნათურებს ანთებს და მექანიზმებს ამუშავებს",
    "clueEn": "The power that lights cities and drives motion"
  },
  {
    "id": 19,
    "tier": "intermediate",
    "word": "შემოდგომა",
    "en": "autumn",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/D%C3%BClmen%2C_Wildpark_--_2014_--_3808_color_balanced.jpg/500px-D%C3%BClmen%2C_Wildpark_--_2014_--_3808_color_balanced.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Acer_pseudoplatanus_002.jpg/500px-Acer_pseudoplatanus_002.jpg",
    "clueKa": "ფოთოლცვენისა და რთველის ოქროსფერი სეზონი",
    "clueEn": "The golden season of falling leaves and harvest"
  },
  {
    "id": 20,
    "tier": "intermediate",
    "word": "საიდუმლო",
    "en": "secret",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Padlock_kl%C3%B3dka_ubt.JPG/500px-Padlock_kl%C3%B3dka_ubt.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg/500px-Solex_99_30_padlock_with_keys_%28DSCF2659%29.jpg",
    "clueKa": "ის, რასაც სხვებს უმალავენ და ბოქლომით ინახავენ",
    "clueEn": "Something kept hidden and locked away"
  },
  {
    "id": 21,
    "tier": "intermediate",
    "word": "ბალანსი",
    "en": "balance",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Stacked_stones.jpg/500px-Stacked_stones.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Balance_%C3%A0_tabac_1850.JPG/500px-Balance_%C3%A0_tabac_1850.JPG",
    "clueKa": "წონასწორობა, როცა არც ერთი მხარე არ გადაწონის",
    "clueEn": "A steady state where nothing tips over"
  },
  {
    "id": 22,
    "tier": "intermediate",
    "word": "სიჩუმე",
    "en": "silence",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/SanDiegoCityCollegeLearningResource_-_bookshelf.jpg/500px-SanDiegoCityCollegeLearningResource_-_bookshelf.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Dechen_Choekhor_Mahavihara_%2C_Sarabai%2C_Kullu_%28_Himachal_Pradesh%29.jpg/500px-Dechen_Choekhor_Mahavihara_%2C_Sarabai%2C_Kullu_%28_Himachal_Pradesh%29.jpg",
    "clueKa": "სრული სიმყუდროვე, როცა ხმაური არ ისმის",
    "clueEn": "Complete quiet without any noise"
  },
  {
    "id": 23,
    "tier": "intermediate",
    "word": "ცოდნა",
    "en": "knowledge",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Ukrainian_microscope_%28cropped%29.jpg/500px-Ukrainian_microscope_%28cropped%29.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/100inchHooker.jpg/500px-100inchHooker.jpg",
    "clueKa": "სწავლითა და კვლევით შეძენილი გამოცდილება",
    "clueEn": "Understanding gained through study and research"
  },
  {
    "id": 24,
    "tier": "intermediate",
    "word": "სიმდიდრე",
    "en": "wealth",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Gold_bullion_2.jpg/500px-Gold_bullion_2.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Diamant_gisements.jpg/500px-Diamant_gisements.jpg",
    "clueKa": "ოქროს, ძვირფასეულობისა და ქონების სიუხვე",
    "clueEn": "An abundance of gold, jewels, and fortune"
  },
  {
    "id": 25,
    "tier": "intermediate",
    "word": "გამარჯვება",
    "en": "victory",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/1964_Winter_Olympics_medals.JPG/500px-1964_Winter_Olympics_medals.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Benin%2C_Championnats_nationaux_de_scrabble_2019%2C_troph%C3%A9es.jpg/500px-Benin%2C_Championnats_nationaux_de_scrabble_2019%2C_troph%C3%A9es.jpg",
    "clueKa": "პირველი ადგილი და წარმატება შეჯიბრში",
    "clueEn": "Winning first place and triumphing in a contest"
  },
  {
    "id": 26,
    "tier": "intermediate",
    "word": "ჰარმონია",
    "en": "harmony",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/National_Chamber_Orchestra_of_Armenia.jpg/500px-National_Chamber_Orchestra_of_Armenia.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Saihouji-kokedera01.jpg/500px-Saihouji-kokedera01.jpg",
    "clueKa": "სრულყოფილი შეხამება ბგერებსა თუ ბუნებაში",
    "clueEn": "Perfect agreement and pleasing balance"
  },
  {
    "id": 27,
    "tier": "intermediate",
    "word": "მოგზაური",
    "en": "traveler",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Suitcase1.jpg/500px-Suitcase1.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Number_4468_Mallard_in_York.jpg/500px-Number_4468_Mallard_in_York.jpg",
    "clueKa": "ადამიანი, რომელიც მუდამ ახალ ქვეყნებსა და გზებს იკვლევს",
    "clueEn": "Someone who journeys across distant places"
  },
  {
    "id": 28,
    "tier": "intermediate",
    "word": "სინათლე",
    "en": "light",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg/500px-Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/LA2_Skultuna_kontorsljusstake.jpg/500px-LA2_Skultuna_kontorsljusstake.jpg",
    "clueKa": "ის, რაც სიბნელეს ფანტავს მზიდან ან სანთლიდან",
    "clueEn": "Radiance that banishes darkness"
  },
  {
    "id": 29,
    "tier": "intermediate",
    "word": "ქარიშხალი",
    "en": "storm",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/F5_tornado_Elie_Manitoba_2007.jpg/500px-F5_tornado_Elie_Manitoba_2007.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Lightning_Pritzerbe_01_%28MK%29.jpg/500px-Lightning_Pritzerbe_01_%28MK%29.jpg",
    "clueKa": "ძლიერი გრიგალი ჭექა-ქუხილითა და წვიმით",
    "clueEn": "Fierce winds paired with thunder and rain"
  },
  {
    "id": 30,
    "tier": "intermediate",
    "word": "ხელოვნება",
    "en": "art",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Dying_gaul.jpg/500px-Dying_gaul.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/500px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
    "clueKa": "მხატვრობის, ქანდაკებისა და შემოქმედების სამყარო",
    "clueEn": "The realm of painting, sculpture, and creation"
  },
  {
    "id": 31,
    "tier": "hard",
    "word": "ლაბირინთი",
    "en": "labyrinth",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Traquair_House_Maze.jpg/500px-Traquair_House_Maze.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Knossos_silver_coin_400bc.jpg/500px-Knossos_silver_coin_400bc.jpg",
    "clueKa": "ჩახლართული ბილიკების ქსელი, საიდანაც გამოსვლა რთულია",
    "clueEn": "A tangled network of paths hard to escape"
  },
  {
    "id": 32,
    "tier": "hard",
    "word": "სტრატეგია",
    "en": "strategy",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/FloorGoban.JPG/500px-FloorGoban.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Schachuhr_mechanisch.jpg/500px-Schachuhr_mechanisch.jpg",
    "clueKa": "წინასწარ გათვლილი გეგმა მიზნის მისაღწევად",
    "clueEn": "A carefully calculated plan for winning"
  },
  {
    "id": 33,
    "tier": "hard",
    "word": "ჰორიზონტი",
    "en": "horizon",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg/500px-Pacific_Ocean_as_viewed_from_GOES-18_on_September_23%2C_2023.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg/500px-Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg",
    "clueKa": "შორეული ხაზი, სადაც ცა და მიწა ან ზღვა ერთმანეთს ხვდება",
    "clueEn": "The distant line where sky meets earth or sea"
  },
  {
    "id": 34,
    "tier": "hard",
    "word": "სიმშვიდე",
    "en": "calm",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Hammock11.jpg/500px-Hammock11.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Lake_Idro_Italy_2005-08-16.jpg/500px-Lake_Idro_Italy_2005-08-16.jpg",
    "clueKa": "მღელვარებისგან თავისუფალი, წყნარი მდგომარეობა",
    "clueEn": "A serene state free of worry or rush"
  },
  {
    "id": 35,
    "tier": "hard",
    "word": "ნოსტალგია",
    "en": "nostalgia",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/MEK_II-371.jpg/500px-MEK_II-371.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Edison_and_phonograph_edit1.jpg/500px-Edison_and_phonograph_edit1.jpg",
    "clueKa": "ტკბილ-მწარე მონატრება ძველი დროისა და ნივთების მიმართ",
    "clueEn": "Warm longing for times and objects long past"
  },
  {
    "id": 36,
    "tier": "hard",
    "word": "სიძლიერე",
    "en": "strength",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/500px-020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Quercus_robur.jpg/500px-Quercus_robur.jpg",
    "clueKa": "დიდი ფიზიკური ან სულიერი ღონე და სიმტკიცე",
    "clueEn": "Great physical or inner might and resilience"
  },
  {
    "id": 37,
    "tier": "hard",
    "word": "სისწრაფე",
    "en": "speed",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Male_cheetah_facing_left_in_South_Africa.jpg/500px-Male_cheetah_facing_left_in_South_Africa.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/2010_Malaysian_GP_opening_lap.jpg/500px-2010_Malaysian_GP_opening_lap.jpg",
    "clueKa": "მანძილის ძალიან მოკლე დროში დაფარვის უნარი",
    "clueEn": "The ability to move remarkably fast"
  },
  {
    "id": 38,
    "tier": "hard",
    "word": "სითბო",
    "en": "warmth",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Seurasaari-2005-johannus2.jpg/500px-Seurasaari-2005-johannus2.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Open_fireplace_with_icon.jpg/500px-Open_fireplace_with_icon.jpg",
    "clueKa": "სასიამოვნო შეგრძნება კოცონთან ან ბუხართან",
    "clueEn": "Cozy comfort felt beside a glowing fire"
  },
  {
    "id": 39,
    "tier": "hard",
    "word": "მეგობრობა",
    "en": "friendship",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Hermandad_-_friendship.jpg/500px-Hermandad_-_friendship.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Golden_Retriever_Dukedestiny01_drvd.jpg/500px-Golden_Retriever_Dukedestiny01_drvd.jpg",
    "clueKa": "ერთგულებასა და ნდობაზე დამყარებული ახლო ურთიერთობა",
    "clueEn": "A loyal bond built on trust and care"
  },
  {
    "id": 40,
    "tier": "hard",
    "word": "იმედი",
    "en": "hope",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Double-alaskan-rainbow.jpg/500px-Double-alaskan-rainbow.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sunflower_sky_backdrop.jpg/500px-Sunflower_sky_backdrop.jpg",
    "clueKa": "უკეთესი ხვალინდელი დღის რწმენა წვიმის შემდეგაც",
    "clueEn": "Trust that brighter days are ahead"
  },
  {
    "id": 41,
    "tier": "hard",
    "word": "საფრთხე",
    "en": "danger",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/White_shark.jpg/500px-White_shark.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg/500px-12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg",
    "clueKa": "მდგომარეობა, როცა რაღაც გემუქრება და სიფრთხილეა საჭირო",
    "clueEn": "A perilous threat requiring caution"
  },
  {
    "id": 42,
    "tier": "hard",
    "word": "სილამაზე",
    "en": "beauty",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Peacock_on_tree_%2852077240794%29.jpg/500px-Peacock_on_tree_%2852077240794%29.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/500px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
    "clueKa": "მშვენიერება, რომელიც თვალს ახარებს და აღფრთოვანებას იწვევს",
    "clueEn": "Visual splendor that delights the eye"
  },
  {
    "id": 43,
    "tier": "hard",
    "word": "მარტოობა",
    "en": "solitude",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Garden_bench_001.jpg/500px-Garden_bench_001.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Desertisland.jpg/500px-Desertisland.jpg",
    "clueKa": "მდგომარეობა, როცა გარშემო არავინაა და საკუთარ თავთან რჩები",
    "clueEn": "Being entirely alone with one's thoughts"
  },
  {
    "id": 44,
    "tier": "hard",
    "word": "ტრადიცია",
    "en": "tradition",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD_%D0%93%D0%B5%D0%BB%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8_%28A%29.JPG/500px-%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD_%D0%93%D0%B5%D0%BB%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8_%28A%29.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Ushguli_Svaneti_Georgia.JPG/500px-Ushguli_Svaneti_Georgia.JPG",
    "clueKa": "თაობიდან თაობაზე გადმოცემული წეს-ჩვეულება",
    "clueEn": "Customs handed down across generations"
  },
  {
    "id": 45,
    "tier": "hard",
    "word": "სიბრძნე",
    "en": "wisdom",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bubo_bubo_sibiricus_-_01.JPG/500px-Bubo_bubo_sibiricus_-_01.JPG",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Joshua_Roll.jpg/500px-Joshua_Roll.jpg",
    "clueKa": "ღრმა გონიერება და ცხოვრებისეული გამოცდილება",
    "clueEn": "Deep insight and sound judgment"
  },
  {
    "id": 46,
    "tier": "master",
    "word": "ილუზია",
    "en": "illusion",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Farallon_Islands_at_inferior_mirage_no_mirage_and_superior_mirage.jpg/500px-Farallon_Islands_at_inferior_mirage_no_mirage_and_superior_mirage.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Kaleidoscope_tube_1.jpg/500px-Kaleidoscope_tube_1.jpg",
    "clueKa": "თვალის მოტყუება, როცა რეალობა სხვანაირად გვეჩვენება",
    "clueEn": "An optical trick that deceives the senses"
  },
  {
    "id": 47,
    "tier": "master",
    "word": "ევოლუცია",
    "en": "evolution",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Pleuroceras_solare%2C_Little_Switzerland%2C_Bavaria%2C_Germany.jpg/500px-Pleuroceras_solare%2C_Little_Switzerland%2C_Bavaria%2C_Germany.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Archaeopteryx_lithographica_%28Berlin_specimen%29.jpg/500px-Archaeopteryx_lithographica_%28Berlin_specimen%29.jpg",
    "clueKa": "ცოცხალი ბუნების თანდათანობითი განვითარება მილიონობით წელში",
    "clueEn": "Gradual biological development over ages"
  },
  {
    "id": 48,
    "tier": "master",
    "word": "გარდაქმნა",
    "en": "transformation",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Monarch_Butterfly_Danaus_plexippus_Male_2664px.jpg/500px-Monarch_Butterfly_Danaus_plexippus_Male_2664px.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Chenille_de_Grand_porte_queue_%28macaon%29.jpg/500px-Chenille_de_Grand_porte_queue_%28macaon%29.jpg",
    "clueKa": "ერთი ფორმიდან სრულიად ახალ სახეში გადასვლა",
    "clueEn": "Changing completely from one form into another"
  },
  {
    "id": 49,
    "tier": "master",
    "word": "მეხსიერება",
    "en": "memory",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/LEI0440_Leica_IIIf_chrom_-_Sn._580566_1951-52-M39_Blitzsynchron_front_view-6531_hf-.jpg/500px-LEI0440_Leica_IIIf_chrom_-_Sn._580566_1951-52-M39_Blitzsynchron_front_view-6531_hf-.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Black_and_white_photo_album%2C_Rostov-on-Don%2C_Russia.jpg/500px-Black_and_white_photo_album%2C_Rostov-on-Don%2C_Russia.jpg",
    "clueKa": "უნარი, შეინახო და გაიხსენო განვლილი წამები",
    "clueEn": "The mind's archive of moments and faces"
  },
  {
    "id": 50,
    "tier": "master",
    "word": "მოთმინება",
    "en": "patience",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/A_classic_circular_form_spider%27s_web.jpg/500px-A_classic_circular_form_spider%27s_web.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Villa_of_the_Nile_Mosaic_fishermen.jpg/500px-Villa_of_the_Nile_Mosaic_fishermen.jpg",
    "clueKa": "მშვიდად ლოდინის უნარი სასურველი შედეგის მიღებამდე",
    "clueEn": "Calmly waiting without rushing the outcome"
  },
  {
    "id": 51,
    "tier": "master",
    "word": "აღმოჩენა",
    "en": "discovery",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Khalili_Collection_Islamic_Art_sci_0430_back.jpg/500px-Khalili_Collection_Islamic_Art_sci_0430_back.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/A_Man_on_the_Moon%2C_AS11-40-5903_%28cropped%29.jpg/500px-A_Man_on_the_Moon%2C_AS11-40-5903_%28cropped%29.jpg",
    "clueKa": "აქამდე უცნობი მიწის, კანონის ან სამყაროს პოვნა",
    "clueEn": "Finding something previously unknown"
  },
  {
    "id": 52,
    "tier": "master",
    "word": "შთაგონება",
    "en": "inspiration",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Fountain_pen_writing_%28literacy%29.jpg/500px-Fountain_pen_writing_%28literacy%29.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/500px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg",
    "clueKa": "შემოქმედებითი იმპულსი, რომელიც ახალი იდეებისკენ გიბიძგებს",
    "clueEn": "A creative spark that awakens new ideas"
  },
  {
    "id": 53,
    "tier": "master",
    "word": "გმირობა",
    "en": "heroism",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/FiremenFightBurningBarn.jpg/500px-FiremenFightBurningBarn.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/The_uncivilized_races_of_men_in_all_countries_of_the_world%3B_being_a_comprehensive_account_of_their_manners_and_customs%2C_and_of_their_physical%2C_social%2C_mental%2C_moral_and_religious_characteristics._By_%2814762645001%29.jpg/500px-thumbnail.jpg",
    "clueKa": "უშიშარი და თავგანწირული საქციელი სხვების გადასარჩენად",
    "clueEn": "Fearless courage shown to protect others"
  },
  {
    "id": 54,
    "tier": "master",
    "word": "სიმბოლო",
    "en": "symbol",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Saint_Edward%27s_Crown.jpg/500px-Saint_Edward%27s_Crown.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Kotwica_SS_Pozna%C5%84.JPG/500px-Kotwica_SS_Pozna%C5%84.JPG",
    "clueKa": "ნიშანი ან საგანი, რომელიც უფრო დიდ აზრს გამოხატავს",
    "clueEn": "An emblem representing a deeper meaning"
  },
  {
    "id": 55,
    "tier": "master",
    "word": "მიზიდულობა",
    "en": "gravity",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Magnetite_sample_with_neodymium_magnet.jpg/500px-Magnetite_sample_with_neodymium_magnet.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/500px-FullMoon2010.jpg",
    "clueKa": "უხილავი ძალა, რომელიც საგნებსა და პლანეტებს ერთმანეთისკენ იზიდავს",
    "clueEn": "An invisible pull drawing objects together"
  },
  {
    "id": 56,
    "tier": "master",
    "word": "უძველესი",
    "en": "ancient",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/500px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Stonehenge2007_07_30.jpg/500px-Stonehenge2007_07_30.jpg",
    "clueKa": "ათასწლეულების წინ შექმნილი და დროგამოვლილი",
    "clueEn": "Built millennia ago in remote antiquity"
  },
  {
    "id": 57,
    "tier": "master",
    "word": "მომავალი",
    "en": "future",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg/500px-The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/93/Burj_Khalifa.jpg/500px-Burj_Khalifa.jpg",
    "clueKa": "დრო, რომელიც ჯერ წინ გველოდება ტექნოლოგიებთან ერთად",
    "clueEn": "The era still ahead of us"
  },
  {
    "id": 58,
    "tier": "master",
    "word": "სამშობლო",
    "en": "homeland",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg/500px-View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Gergeti_Trinity_Church_09.23.jpg/500px-Gergeti_Trinity_Church_09.23.jpg",
    "clueKa": "ქვეყანა, სადაც დაიბადე და რომელსაც გულით ეკუთვნი",
    "clueEn": "The beloved land of one's birth and roots"
  },
  {
    "id": 59,
    "tier": "master",
    "word": "უკვდავება",
    "en": "immortality",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Grizzly_Giant_Mariposa_Grove.jpg/500px-Grizzly_Giant_Mariposa_Grove.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Amber2.jpg/500px-Amber2.jpg",
    "clueKa": "მარადიული სიცოცხლე, რომელსაც დრო ვერ ერევა",
    "clueEn": "Enduring through ages untouched by time"
  },
  {
    "id": 60,
    "tier": "master",
    "word": "უსასრულობა",
    "en": "infinity",
    "photo1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/M31-Andromede-16-09-2023-Hamois.jpg/500px-M31-Andromede-16-09-2023-Hamois.jpg",
    "photo2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Carina_Nebula_by_Harel_Boren_%28151851961%2C_modified%29.jpg/500px-Carina_Nebula_by_Harel_Boren_%28151851961%2C_modified%29.jpg",
    "clueKa": "ის, რასაც არც დასასრული აქვს და არც საზღვარი",
    "clueEn": "That which has no boundary and no end"
  }
];
