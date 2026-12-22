// Single source of truth for open-surface pacing, world scale, sequential gates, and checkpoints.
export const AVG_SPEED_MPS = 50; // 180 km/h average game speed
export const MAX_SPEED_MPS = 66.7; // 240 km/h hard ceiling (step 8)
export const SEGMENT_MIN_METERS = 24000; // minimum route length per segment (24 km)
export const SEGMENT_MAX_METERS = 36000; // maximum route length per segment (36 km)
export const CHECKPOINT_SPACING = 4000; // checkpoint every 4 km along path distance
export const UNITS_PER_METER = 1; // 1 world unit === 1 meter
export const SEGMENTS_PER_STAGE = 3; // 3 segments per stage (total 72-108 km)
export const MIN_SEGMENT_TIME_SEC = 480; // 8 min @ 50 m/s
export const MAX_SEGMENT_TIME_SEC = 720; // 12 min @ 50 m/s
export const MPS_TO_KMH = 3.6; // true physical conversion (50 m/s = 180 km/h)

// v3.7 Open-Surface World & Gate Chain Norms
export const GATES_PER_SEGMENT_MIN = 30;
export const GATES_PER_SEGMENT_MAX = 40;
export const GATE_TARGET_SPACING = 760; // meters between sequential gates
export const GATE_MIN_SPACING = 600;
export const GATE_MAX_SPACING = 900;
export const GATE_SPAN_WIDTH = 60; // 60 m wide (-30..+30)
export const GATE_SUPPORT_HEIGHT = 12; // 12 m tall pylons

export const WORN_PATH_HALF_WIDTH = 18; // 36 m wide compacted worn corridor painted in vertex colors
export const OFF_WORN_SPEED_MULT = 0.7; // -30% speed penalty outside worn path
export const OFF_WORN_HULL_LOSS_PER_SEC = 0.85; // slow structural wear outside worn path
export const TERRAIN_EXPANSE_HALF_WIDTH = 4000; // 8 km wide continuous drivable planetary terrain

export const DECOR_PER_SEGMENT_MIN = 110;
export const DECOR_PER_SEGMENT_MAX = 180;
export const LANDMARKS_PER_SEGMENT_MIN = 9;
export const LANDMARKS_PER_SEGMENT_MAX = 12;
export const TURNS_PER_SEGMENT_MIN = 9;
export const ELEVATION_SHIFT_MAX_METERS = 7000;
export const TERRAIN_TILE_SIZE = 1600;
export const TERRAIN_FINE_STEP = 25; // 25 m grid on fine terrain tiles (64x64 segments; 32x32 coarse)

// v3.8 Procedural Obstacle Grammar Constants
export const OBST_RELIEF_SPACING = [400, 700] as const;
export const OBST_RELIEF_SPACING_MIN = OBST_RELIEF_SPACING[0];
export const OBST_RELIEF_SPACING_MAX = OBST_RELIEF_SPACING[1];

export const OBST_MASSIVE_SPACING = [300, 500] as const;
export const OBST_MASSIVE_SPACING_MIN = OBST_MASSIVE_SPACING[0];
export const OBST_MASSIVE_SPACING_MAX = OBST_MASSIVE_SPACING[1];

export const OBST_MASSIVE_OFFSET = [80, 300] as const;
export const OBST_MASSIVE_OFFSET_MIN = OBST_MASSIVE_OFFSET[0];
export const OBST_MASSIVE_OFFSET_MAX = OBST_MASSIVE_OFFSET[1];

export const OBST_VERTICAL_SPACING = [5000, 7000] as const;
export const OBST_VERTICAL_SPACING_MIN = OBST_VERTICAL_SPACING[0];
export const OBST_VERTICAL_SPACING_MAX = OBST_VERTICAL_SPACING[1];

export const MANEUVER_RATE = 0.5;
export const GATE_CLEAR_RADIUS = 60;
export const VISIBILITY_METERS = 350;
export const BREATH_METERS = 800;

// v3.8 Self-Check Segment Norms (24-36 km / ~28 km segment)
export const OBST_RELIEF_PER_SEGMENT_MIN = 40;
export const OBST_RELIEF_PER_SEGMENT_MAX = 70;
export const OBST_MASSIVE_PER_SEGMENT_MIN = 56;
export const OBST_MASSIVE_PER_SEGMENT_MAX = 93;
export const OBST_VERTICAL_PER_SEGMENT_MIN = 4;
export const OBST_VERTICAL_PER_SEGMENT_MAX = 6;

// v3.9 Named Recipe & Ensemble Norms
export const ENSEMBLE_RATIO_MIN = 0.6; // >= 60% of decor objects stand in groups of 2-5
export const ENSEMBLE_SIZE_MIN = 2;
export const ENSEMBLE_SIZE_MAX = 5;
export const PROP_SCALE_MIN = 0.7;
export const PROP_SCALE_MAX = 1.6;
export const PROP_TILT_MAX_RAD = (8 * Math.PI) / 180;

// v4.0 Near-Field Density & Horizon Visibility Norms (Section 2.10 & Passport #32)
export const NEAR_RADIUS = 500; // meters around player evaluated every frame
export const NEAR_MIN_OBJECTS = 8; // minimum >=1.5m objects always inside 500 m radius
export const NEAR_CELL_SIZE = 250; // 250x250 m route grid cell size
export const NEAR_CORRIDOR_HALF_WIDTH = 400; // +-400 m swath around spline
export const FOG_START = 1800; // meters: zero fog closer than 1.8 km
export const FOG_END = 10200; // meters: full horizon atmospheric blend (colossi visible up to 10 km)
export const VIEW_LANDMARK = 1500; // landmarks cleanly readable from >= 1.5 km
export const HORIZON_MIN_SILHOUETTES = 2; // >= 2 large silhouettes visible from any route point
export const GIANT_MAX_DIST_METERS = 3000; // giant_toros always within 2-3 km of any route point

export const MIN_SIZES = {
  toros: [2, 8] as const,
  giant_toros: [60, 140] as const,
  outcrop: [3, 10] as const,
  mine_skeleton: [8, 15] as const,
  waypost: [6, 10] as const,
  salt_flowers: [0.5, 1.5] as const,
};

// v4.3 Living Layer: World in Motion Norms (Section 2.11 & Passport #35)
export const WHIRLWIND_COUNT_MIN = 1;
export const WHIRLWIND_COUNT_MAX = 3;
export const WHIRLWIND_HEIGHT_MIN = 20;
export const WHIRLWIND_HEIGHT_MAX = 80;
export const WHIRLWIND_RADIUS_MIN = 10;
export const WHIRLWIND_RADIUS_MAX = 30;
export const WHIRLWIND_SPEED_MIN = 3;
export const WHIRLWIND_SPEED_MAX = 8;
export const WHIRLWIND_LIFETIME_MIN = 60;
export const WHIRLWIND_LIFETIME_MAX = 180;

export const CLOUD_SHADOW_MIN = 3;
export const CLOUD_SHADOW_MAX = 5;
export const CLOUD_SHADOW_DIAM_MIN = 100;
export const CLOUD_SHADOW_DIAM_MAX = 400;
export const CLOUD_SHADOW_SPEED_MIN = 2;
export const CLOUD_SHADOW_SPEED_MAX = 5;

export const FAUNA_HERD_MIN = 1;
export const FAUNA_HERD_MAX = 2;
export const FAUNA_HERD_SIZE_MIN = 8;
export const FAUNA_HERD_SIZE_MAX = 20;

export const SKY_WHALE_MIN = 1;
export const SKY_WHALE_MAX = 3;

export const RIVAL_RUBBER_BAND_MAX = 0.10; // ±10% soft pace modulation, zero teleports

// v4.4 Ravine Washes, Bird Flocks, Large Animals & Collision Integrity Norms
export const RAVINE_SPACING_MIN = 3000;
export const RAVINE_SPACING_MAX = 5000;
export const RAVINE_PER_SEGMENT_MIN = 5;
export const RAVINE_PER_SEGMENT_MAX = 9;
export const RAVINE_DEPTH_MIN = 18.0;
export const RAVINE_DEPTH_MAX = 30.0;
export const RAVINE_TONGUE_WIDTH_MIN = 10;
export const RAVINE_TONGUE_WIDTH_MAX = 16;
export const RAVINE_BOTTOM_SPEED_MULT = 0.80; // -20% speed on soft ravine gravel floor

export const BIRD_FLOCK_SPACING_MIN = 2000;
export const BIRD_FLOCK_SPACING_MAX = 3000;
export const BIRD_FLOCK_PER_SEGMENT_MIN = 9;
export const BIRD_FLOCK_PER_SEGMENT_MAX = 14;
export const BIRD_FLOCK_SIZE_MIN = 4;
export const BIRD_FLOCK_SIZE_MAX = 8;

export const BIG_ANIMALS_PER_SEGMENT_MIN = 1;
export const BIG_ANIMALS_PER_SEGMENT_MAX = 2;
export const BIG_ANIMAL_REACT_DELAY_MIN = 1.5;
export const BIG_ANIMAL_REACT_DELAY_MAX = 2.5;

// v4.5 Layer of the Uncanny ("Слой Непонятного") Norms (Section 2.12 & Passport #38-39; updated v6.2)
export const WHISPER_ALIEN_COLOR_HEX = 0x7fd9a6; // #7FD9A6 — sole non-Earth Whisper accent color
export const ALIEN_TOTAL_PER_SEGMENT_MIN = 10;
export const ALIEN_TOTAL_PER_SEGMENT_MAX = 19;
export const RINGS_REMOVED = true; // v6.2: 0 levitating rings anywhere
export const ALIEN_RING_MIN = 0;
export const ALIEN_RING_MAX = 0;
export const ALIEN_MONOLITH_COUNT = 1;
export const ALIEN_GEOGLYPH_MIN = 1;
export const ALIEN_GEOGLYPH_MAX = 2;
export const ALIEN_NEEDLE_CLUSTER_MIN = 3;
export const ALIEN_NEEDLE_CLUSTER_MAX = 6;
export const OBSERVER_LENGTH = [15, 30] as const;
export const OBSERVER_TYPES = 3;
export const OBSERVER_ON_SCREEN = [2, 3] as const;
export const OBSERVER_PER_SEG = [4, 6] as const;
export const ALIEN_SAILER_FLOCK_MIN = OBSERVER_PER_SEG[0];
export const ALIEN_SAILER_FLOCK_MAX = OBSERVER_PER_SEG[1];
export const ALIEN_SAILER_MEMBERS_MIN = 2;
export const ALIEN_SAILER_MEMBERS_MAX = 3;
export const ALIEN_STONE_EATER_MIN = 3;
export const ALIEN_STONE_EATER_MAX = 6;
export const ALIEN_THREAD_COLONY_MIN = 4;
export const ALIEN_THREAD_COLONY_MAX = 8;

// Living Alien World & Threat Upgrades (Objects_9d0b1def)
export const DEEP_RAVINE_PER_SEGMENT_MIN = 2;
export const DEEP_RAVINE_PER_SEGMENT_MAX = 4;
export const BITUMEN_LAKE_MIN_PER_SEGMENT = 1;
export const BITUMEN_MAX_SPEED_MULT = 0.34;
export const BITUMEN_HULL_LOSS_PER_SEC = 9.5;
export const WORM_TRIGGER_SPEED_KMH = 60;
export const WORM_COOLDOWN_MIN = 60;
export const WORM_COOLDOWN_MAX = 90;
export const TELEGRAPH_TIME_SEC = 2.5;
export const WORM_TELEGRAPH_SEC = TELEGRAPH_TIME_SEC;
export const WORM_LENGTH_M = 80;
export const SURFACE_WAVE_SPEED = 1.5;
export const MAW_TEETH = 12;
export const BAIT_MARKER_DURATION = 15;
export const BAIT_COOLDOWN_SEC = 60;
export const RIDE_ALONG_BONUS = true;
export { CHASE_MAX_SEC } from './data/objectCatalog';
export const PREDATOR_AGGRO_RADIUS = 80;
export const PREDATOR_GIVEUP_RADIUS = 200;
export const SKY_PREDATOR_EXPOSURE_SEC = 10;
export const SKY_PREDATOR_DIVE_TELEGRAPH_SEC = 2.6;
export const ARTIFACT_COUNT_MIN = 8;
export const ARTIFACT_COUNT_MAX = 12;
export const ARTIFACT_DOSE_REWARD = 18;
export const ARTIFACT_FLUX_REWARD = 45;
export const HORIZON_MEGASTRUCTURE_COUNT = 36;
export const HORIZON_MEGASTRUCTURE_MIN_DIST = 1750;
export const HORIZON_MEGASTRUCTURE_MAX_DIST = 2550;

// v4.6 Damage Journal ("Каждое повреждение имеет имя") & Fair Damage Norms
export const DAMAGE_LOG_LINES_VISIBLE = 3;
export const DAMAGE_LOG_FADE_SEC = 5;
export const JOURNAL_FULL_KEY = 'Tab';
export const THREAT_WARN_BEFORE_SEC = 5;
export const MAX_DAMAGE_PER_HIT = 30;
export const INVULN_AFTER_HIT_SEC = 3;
export const CHECKPOINT_INTERVAL_KM = 4;
export const ADVICE_LINES_ON_DEATH = 1;

// v4.7 Scale Ladder, Frontal Threats, Fair Cooldowns & Alien Forest
export const GIANTS_PER_SEGMENT = 6; // >= 60 m objects (target 6-10/seg, 2-3 within 100-400 m of spline)
export const GIANT_MIN_SIZE_M = 60;
export const GIANT_SCAN_RADIUS_KM = 3; // >= 1 giant >= 60 m within 3 km of ANY route point
export const FRONTAL_ATTACK_SHARE = 0.7; // >= 70% attacks from front hemisphere
export const REAR_ATTACKS_PER_SEGMENT = 1; // <= 1 strict rear attack per segment, always >= 3s warn
export const REAR_THREAT_WARN_BEFORE_SEC = 3; // min warning for rear attacks (moving threats keep 5s)
export const ATTACK_WINDUP_SEC = 2; // visible windup >= 2s before lunge/strike
export const SAME_SOURCE_COOLDOWN_SEC = 20; // same damage source strikes <= once per 20s
export const DISENGAGE_AFTER_HITS = 3; // 3 hits from same source within 60s -> retreat 300m for 120s
export const DISENGAGE_WINDOW_SEC = 60;
export const DISENGAGE_DIST_M = 300;
export const DISENGAGE_TIME_SEC = 120;
export const TUMBLEWEED_FLOCKS = 2; // 2-3 flocks/seg + 1 200-400 m field stretch/seg
export const TUMBLEWEED_FIELD_LEN_M = 300;
export const MIMICS_PER_SEGMENT = 3; // 2-4 stone mimics per segment
export const MIMIC_OPEN_DIST_M = 60; // opens at 60 m
export const MIMIC_STRIKE_DIST_M = 25; // strikes at 25 m
export const QUICKSAND_PATCHES = 2; // 1-3 patches (20-60 m diameter) per segment
export const SQUID_FLOCK_EVERY_KM = 2; // weathervane squid flocks every 2-3 km (3-6 per flock)

// v5.0 "Корабли у самой земли" — Ground-Skimming Hover Ships, 15 m Ceiling & 200-800 m Colossi
export const HOVER_HEIGHT_M = 2; // operational terrain-hugging hover altitude (1-4 m envelope)
export const HOP_MAX_M = 12; // max altitude above terrain from hop or vertical ramp
export const CEILING_M = 15; // race altitude ceiling above terrain
export const CEILING_GRACE_SEC = 3; // seconds allowed above 15 m before thruster-cut DQ
export const COLOSSUS_PER_SEGMENT = 3; // 2-4 colossi (200-800 m) per segment
export const COLOSSUS_MIN_M = 200; // minimum height of a colossus
export const COLOSSUS_SCAN_RADIUS = 10; // km: colossus >= 200 m visible within 10 km from any point
export const COLOSSUS_NEAR_SPLINE = 1; // >= 1 colossus per segment inside 100-400 m of spline

// v5.1 "Изгибы, Зверинец, Барханы" — Route Sinuosity, Threat Menagerie & Barchan Glide
// 5.11 Motivated Route Sinuosity
export const SINUOSITY_MIN = 1.3; // arc length / start-to-end chord >= 1.3 per segment
export const STRAIGHT_MAX_KM = 1.5; // no straight stretch longer than 1.5 km
export const TURN_EVERY_KM = 2; // heading change at least every 2 km
export const BENDS_PER_SEGMENT = 6; // >= 6 motivated bends per segment (hooks, colossus bypass, washout dip)
export const BEND_CAUSE_RADIUS_M = 200; // max distance from bend apex to its visible physical cause

// 5.12 Threat Menagerie (4 active species, frequent frontal attacks)
export const THREAT_SPECIES_MIN = 4; // sand_jumper, wedgewing, reaper_swarm, bone_herder
export const THREAT_ENCOUNTERS_MIN = 3; // >= 3 encounters per active species per stage
export const ATTACK_EVERY_SEC = 75; // 60-90 s target cadence between active creature encounters
export const ATTACKS_PER_SEGMENT = 8; // 6-10 threat attacks per segment
export const FRONTAL_SHARE = 0.7; // >= 70% attacks from front hemisphere with >= 2s windup
export const SAME_SOURCE_COOLDOWN = 20; // s cooldown per source (equals SAME_SOURCE_COOLDOWN_SEC)

// 2.16 Crescent Barchan Dunes & Aerodynamic Glide Jump
export const DUNE_BELTS_PER_SEG = 4; // 3-5 crescent dune belts per segment
export const DUNE_BELT_EVERY_KM = 3; // belt spacing 2-4 km along route
export const DUNE_HEIGHT_M = 5.5; // 3.0-8.0 m typical barchan crest height (v6.2)
export const JUMP_HEIGHT_M = 4; // +3-5 m upward launch peak above crest
export const GLIDE_TIME_SEC = 3; // 2-4 s controlled descending glide
export const GLIDE_SINK_MPS = 1; // ~1 m/s controlled sink during glide
export const GLIDE_DISTANCE_M = 150; // 100-200 m horizontal travel on glide jump

// v5.2 "Анатомия Дали, Сплошные Барханы, Горы, Предметы" (§2.17 & Passport #51-53)
export const LEG_LENGTH_BODY_RATIO = 3; // stilt legs >= 3x body length (4x for predators)
export const LEG_COUNT = 6; // 4-8 thin jointed stilt legs (avg 6; harvestman 8; strider 4)
export const BODY_HEIGHT_M = 6; // 3-10 m suspended torso clearance above terrain
export const HARVESTMAN_SIZE_M = 12; // giant_harvestman body size 8-15 m (legs 12-20 m)
export const FLOCK_SIZE = 6; // fish_birds flock size 4-8 scaled wave-swimming fish
export const DUNE_COLLIDER_POINTS = 100; // 100-point continuous solid barchan collider probe
export const ITEM_CHECK_WORDS = ['дверь', 'столб', 'шкаф', 'ведро', 'окно', 'стол'] as const;

// v5.3 "Враг в лицо, экология, не Зажопинск" (§2.18, §5.10 upgrade, §5.13 & Passports #54-56)
export const CIRCLE_BEFORE_STRIKE_SEC = 3; // visible overhead circling (silhouette + shadow + audio) before every dive
export const DRAMA_EVERY_MIN = 2.5; // non-repeating ecology drama cadence (2-3 min)
export const WORM_HUNT_PER_SEGMENT = 1; // one off-route worm hunts 300-600 m in FOV per segment
export const HUNT_DRAMA_PER_SEGMENT = WORM_HUNT_PER_SEGMENT;
export const PREDATOR_FIGHT_PER_SEG = 1; // >= 1 off-route predator skirmish (5-10 s) per segment
export const HERD_MIN_HEIGHT_M = 6; // background Dalí stilt-walkers >= 6 m (6-15 m), 0 beasts < 2 m
export const FORBIDDEN_FRAMES = ['П-рама', 'портал-плита', 'серый бетон', 'зверь < 2 м'] as const;

// v5.8 "Стоп-гейты, леса, модули мутаций" (2.17, 2.19, 2.21)
export const FAIL_LIMIT = 3; // 3 fails on same check -> freeze object
export const FROZEN = ['сенокосец: цвет'] as const; // current frozen object list
export const COLOR_GATE = true; // palette auto-test acts as build stop-gate
export const PALETTE = [
  '#E3C6A8',
  '#C1603F',
  '#D89A4A',
  '#9C8FA8',
  '#B7AEA4',
  '#4A7FB5',
  '#7FD9A6',
] as const;
export const BANNED_CONSTRUCTION = [
  'леса',
  'кран',
  'забор',
  'вышка-стремянка',
  'стройка',
] as const;
export const MUTATION_MODULE_GATE = true; // mutation modules pass palette gate as world objects
export const FPS_FLOOR = true; // never roll back GPU/FPS optimizations

// v6.0 / v6.2 "Бархан не гора" + "Масштаб рельефа" (§2.16 Form Checklist, Sabotage Cutoff & Route Stop-Gate)
export const BARCHAN_HEIGHT = [3.0, 8.0] as const;
export const BARCHAN_WIND_SLOPE = '<=15' as const;
export const BARCHAN_WIND_SLOPE_MAX_DEG = 15;
export const BARCHAN_LEE_SLOPE = [30, 40] as const;
export const BARCHAN_MATERIAL = 'сыпучее' as const;
export const BARCHAN_GATE = true;
export const SABOTAGE_CUTOFF = ['высота>12м', 'каменный материал', 'стенки>40°'] as const;
export const BARCHAN_SABOTAGE_MAX_HEIGHT_M = 12;
export const BARCHAN_SABOTAGE_MAX_SLOPE_DEG = 40;
export const BELTS_PER_SEGMENT = 3;
export const BELT_SPACING_KM = [2, 4] as const;
export const ROUTE_STOP_GATE = true;

// v6.1 "Бархан горка, не коврик" (§2.16 True Terrain Relief, Volume Signs, Skirt & Ripples-Follow-Form)
export const BARCHAN_IS_TERRAIN = true;
export const VOLUME_SIGNS = 3;
export const PROFILE_HEIGHT = [3.0, 8.0] as const;
export const PROFILE_REF = 'корабль' as const;
export const SHIP_REF_HEIGHT_M = 2.0; // hover ship chassis/rest height ~2.0 m reference for 2-4x dune hill height
export const SHADOW_TEST = true;
export const SKIRT_WIDTH = [5, 10] as const;
export const BARCHAN_SKIRT_WIDTH_M = 7.5; // feathered perimeter dissolution band [5, 10] m
export const RIPPLE_FOLLOWS_FORM = true;
export const FLAT_DECAL_BAN = true;
export const SIDE_SHOT_TEST = true;

// v6.2 + v6.3 + v6.4 + v6.5 Scale Norms (§2.16, §2.12, §3.6, §2.20 & Passports #65-76)
export const RIDGE_HEIGHT = [30, 60] as const; // v6.5 massive layered stone ridges overlapping horizon, m
export const RIDGE_LENGTH = [360, 880] as const; // v6.5 extended stone ridge length, m
export const GULLY_DEPTH = [18, 30] as const; // v6.5 deeper ravines / washout gullies depth, m
export const GULLY_WIDTH = [70, 140] as const; // v6.5 wider washout gullies width, m
export const GULLY_LENGTH_MIN = 450; // v6.5 minimum gully stretch along route, m
export const RELIEF_SCALE_REF = 'корабль' as const;
export const SMALL_FORM_FACTOR = 3.0; // v6.4/v6.5 "ant check": every relief form >= 3 ship sizes

export const DASH_KEY = 'E / мобильная кнопка' as const;
export const DASH_SPEED = 2.5; // x2.5 speed burst
export const DASH_DURATION = 1.5; // seconds
export const ESCAPE_TELEPORT = 30; // meters clear breakaway on grab/snare
export const ESCAPE_INVULN = 1.0; // seconds invuln after Escape Teleport
export const AIR_FLASH = 5.0; // meters hop boost in air (+1 s glide)
export const DASH_COOLDOWN = 30; // unified cooldown across all 3 forms (seconds)
export const DASH_COOLDOWN_MIN = 20; // hard minimum cooldown even with modules/mutations
export const CHASE_AFTER_DASH = '<=30 сек' as const;

export const MUT_MODULES = 2; // organ-pair of 2 visible modules on EVERY mutation trigger
export const MUT_SIZE_RANGE = [2, 4] as const; // 2-4x base hull scale
export const WHISPER_WAVE_R = [200, 300] as const; // glowing #7FD9A6 ground shockwave radius (m)
export const WORLD_REACTION = true; // herds scatter, predators freeze, worm deflects, geoglyph flares
export const CAMERA_SHAKE = 0.4; // seconds hit tremor
export const SOUND_HIT = true; // sub-bass + Whisper harmonic hit
export const WOW_TEST = true; // visible at 60 FPS in front & quarter views

// v6.3 "Футуристичные корабли, дюны, NPC-мутации" (Passports #65-73)
export const SHIP_LENGTH = [6, 10] as const; // wedge aerospace hover ship length (m)
export const TECH_ZONES = 4; // canopy, thruster pods, beveled armor seams, nav/strobe lights
export const ENGINE_PODS = [2, 4] as const; // thruster nacelles with glowing nozzles
export const TOY_BAN = true; // zero Lego plates, hand-wings, cube-wheels, or bright plastic colors
export const FACET_BAN_SHIPS = true; // smooth lofted aerospace hulls without low-poly facets
export const MUTATION_KEEP = true; // preserve v6.2 organ-pair mutation modules & shaders

export const DUNES_FROZEN = true; // freeze dune belts from wave/storm regeneration
export const PUDDLE_DEF = 'подъём < 1 м' as const; // sand puddle definition (defect)
export const DUNE_REBUILD = 'terrain' as const; // rebuild solely via true terrain relief deformation
export const DUNE_HEIGHT = [3.0, 8.0] as const;

export const STONE_ROW_BAN = true; // delete linear rim stone rows along gullies
export const NPC_STUCK_LIMIT = 0; // 0 NPC stuck events across 3x AI test runs

export const NPC_MUTATION_STAGE = 'Симбиоз 2+' as const; // 100% NPC rivals carry >=1 mutation from Stage 2+
export const NPC_MUTATION_STAGE_NUM = 2; // numeric threshold stage for 100% NPC mutations
export const NPC_MUT_MODULES = 2; // organ-pair 2-4x modules with growth stages
export const NPC_LEADERS_LATE = [2, 3] as const; // late-season pack leaders carry 2-3 mutations

export const FLAT_FACE_LIMIT = '5%' as const; // single-color flat facet limit <= 5% silhouette area
export const FLAT_FACE_LIMIT_RATIO = 0.05;
export const GRAIN_AND_FIBER = true; // salt grain, fiber striations, wind ripple textures on flora/fauna
export const EYES_RULE = 'голова с глазами/сенсорами у тварей > 3 м' as const;

// v6.4 "Дюны клонированием, червь не клеится" (Passports #73-76)
export const MODULE_MIN_SIZE = '0.8 длины корпуса' as const;
export const MODULE_MIN_SIZE_RATIO = 0.8; // mechanical enforcement: every mutation module >= 0.8x hull length
export const MODULE_FRAME_MIN = '1/4 кадра корабля сбоку' as const;
export const MODULE_FRAME_MIN_RATIO = 0.25;
export const NPC_MUT_SOURCE = 'библиотека игрока' as const;
export const NPC_MUT_VISIBILITY = '1 раз в 3 минуты в кадре' as const;
export const NPC_MUT_VISIBILITY_SEC = 180;

export const DUNE_PROC_GEN = false; // procedural dune generation DISABLED; clone master template only
export const DUNE_TEMPLATE = 'ручной эталонный вал' as const;
export const DUNE_CLONE_SCALE = [0.8, 1.3] as const;
export const ANT_CHECK = 'корабль-муравей у подножия' as const;

export const REBUILD_FROM_SCRATCH = true;
export const POLY_FLOOR_BIG = 5000; // beast > 3 m
export const POLY_FLOOR_SMALL = 1500; // beast <= 3 m
export const POLY_FLOOR_PLANT = 800; // flora / colony
export const REBUILD_PER_RUN = 2;

export const WORM_GRAB_BAN = true; // zero sticking/grabbing physically
export const WORM_CONTACT_MAX = 1.0; // seconds max contact duration
export const WORM_DAMAGE_MAX = 30; // <= 30 hull damage per hit (5.9)
export const WORM_KNOCKBACK = [20, 30] as const; // meters thrown clear away from maw
export const WORM_DIVE_AFTER = [6, 10] as const; // seconds submerged after hit
export const WORM_SPEED_STRAIGHT_RATIO = 1.05; // <= 105% 8th-gear speed on straightaways
export const WORM_SPEED_TURN_RATIO = 0.8; // <= 80% 8th-gear speed when turning
export const WORM_ESCAPE_MAX_SEC = 10; // accelerating to 8th gear breaks chase <= 10 s


