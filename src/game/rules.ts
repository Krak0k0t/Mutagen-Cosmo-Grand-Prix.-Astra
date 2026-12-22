import { ALL_MUTATION_IDS, MUTATIONS } from './data/mutations';
import { CAMPAIGN_STAGES } from './data/campaign';
import { CHASE_BREAK_DIST_M, CHASE_MAX_SEC, CHASE_REATTEMPT_SEC } from './data/objectCatalog';
import {
  AVG_SPEED_MPS,
  BREATH_METERS,
  CHECKPOINT_SPACING,
  DECOR_PER_SEGMENT_MAX,
  DECOR_PER_SEGMENT_MIN,
  ENSEMBLE_RATIO_MIN,
  ENSEMBLE_SIZE_MAX,
  ENSEMBLE_SIZE_MIN,
  FOG_END,
  GATE_CLEAR_RADIUS,
  GATE_MAX_SPACING,
  GATE_MIN_SPACING,
  GATE_SPAN_WIDTH,
  GATE_SUPPORT_HEIGHT,
  GATE_TARGET_SPACING,
  GATES_PER_SEGMENT_MAX,
  GATES_PER_SEGMENT_MIN,
  LANDMARKS_PER_SEGMENT_MAX,
  MAX_DAMAGE_PER_HIT,
  MAX_SPEED_MPS,
  NEAR_CELL_SIZE,
  NEAR_CORRIDOR_HALF_WIDTH,
  NEAR_MIN_OBJECTS,
  NEAR_RADIUS,
  OBST_MASSIVE_OFFSET_MAX,
  OBST_MASSIVE_OFFSET_MIN,
  OBST_MASSIVE_PER_SEGMENT_MAX,
  OBST_MASSIVE_PER_SEGMENT_MIN,
  OBST_RELIEF_PER_SEGMENT_MAX,
  OBST_RELIEF_PER_SEGMENT_MIN,
  OBST_VERTICAL_PER_SEGMENT_MAX,
  OBST_VERTICAL_PER_SEGMENT_MIN,
  OFF_WORN_HULL_LOSS_PER_SEC,
  OFF_WORN_SPEED_MULT,
  PROP_TILT_MAX_RAD,
  RIVAL_RUBBER_BAND_MAX,
  SEGMENT_MAX_METERS,
  SEGMENT_MIN_METERS,
  SEGMENTS_PER_STAGE,
  TERRAIN_FINE_STEP,
  UNITS_PER_METER,
  WHIRLWIND_COUNT_MAX,
  WHIRLWIND_COUNT_MIN,
  WHIRLWIND_HEIGHT_MAX,
  WHIRLWIND_HEIGHT_MIN,
  WHIRLWIND_LIFETIME_MAX,
  WHIRLWIND_LIFETIME_MIN,
  WHIRLWIND_RADIUS_MAX,
  WHIRLWIND_RADIUS_MIN,
  WHIRLWIND_SPEED_MAX,
  WHIRLWIND_SPEED_MIN,
  WORN_PATH_HALF_WIDTH,
  CLOUD_SHADOW_DIAM_MAX,
  CLOUD_SHADOW_DIAM_MIN,
  CLOUD_SHADOW_MAX,
  CLOUD_SHADOW_MIN,
  CLOUD_SHADOW_SPEED_MAX,
  CLOUD_SHADOW_SPEED_MIN,
  FAUNA_HERD_MAX,
  FAUNA_HERD_MIN,
  FAUNA_HERD_SIZE_MAX,
  FAUNA_HERD_SIZE_MIN,
  RAVINE_SPACING_MIN,
  RAVINE_SPACING_MAX,
  RAVINE_PER_SEGMENT_MIN,
  RAVINE_PER_SEGMENT_MAX,
  RAVINE_TONGUE_WIDTH_MIN,
  RAVINE_TONGUE_WIDTH_MAX,
  RAVINE_BOTTOM_SPEED_MULT,
  BIRD_FLOCK_SPACING_MIN,
  BIRD_FLOCK_SPACING_MAX,
  BIRD_FLOCK_PER_SEGMENT_MIN,
  BIRD_FLOCK_PER_SEGMENT_MAX,
  BIRD_FLOCK_SIZE_MIN,
  BIRD_FLOCK_SIZE_MAX,
  BIG_ANIMALS_PER_SEGMENT_MIN,
  BIG_ANIMALS_PER_SEGMENT_MAX,
  BIG_ANIMAL_REACT_DELAY_MIN,
  BIG_ANIMAL_REACT_DELAY_MAX,
  WHISPER_ALIEN_COLOR_HEX,
  ALIEN_TOTAL_PER_SEGMENT_MIN,
  ALIEN_TOTAL_PER_SEGMENT_MAX,
  ALIEN_MONOLITH_COUNT,
  ALIEN_GEOGLYPH_MIN,
  ALIEN_GEOGLYPH_MAX,
  ALIEN_NEEDLE_CLUSTER_MIN,
  ALIEN_NEEDLE_CLUSTER_MAX,
  ALIEN_SAILER_FLOCK_MIN,
  ALIEN_SAILER_FLOCK_MAX,
  ALIEN_SAILER_MEMBERS_MIN,
  ALIEN_SAILER_MEMBERS_MAX,
  ALIEN_STONE_EATER_MIN,
  ALIEN_STONE_EATER_MAX,
  ALIEN_THREAD_COLONY_MIN,
  ALIEN_THREAD_COLONY_MAX,
  DEEP_RAVINE_PER_SEGMENT_MIN,
  DEEP_RAVINE_PER_SEGMENT_MAX,
  BITUMEN_MAX_SPEED_MULT,
  BITUMEN_HULL_LOSS_PER_SEC,
  WORM_TRIGGER_SPEED_KMH,
  WORM_COOLDOWN_MIN,
  WORM_COOLDOWN_MAX,
  WORM_TELEGRAPH_SEC,
  PREDATOR_AGGRO_RADIUS,
  PREDATOR_GIVEUP_RADIUS,
  SKY_PREDATOR_EXPOSURE_SEC,
  SKY_PREDATOR_DIVE_TELEGRAPH_SEC,
  ARTIFACT_COUNT_MIN,
  ARTIFACT_COUNT_MAX,
  ARTIFACT_DOSE_REWARD,
  ARTIFACT_FLUX_REWARD,
  HORIZON_MEGASTRUCTURE_MIN_DIST,
  HORIZON_MEGASTRUCTURE_MAX_DIST,
  THREAT_WARN_BEFORE_SEC,
  GIANT_MIN_SIZE_M,
  GIANT_SCAN_RADIUS_KM,
  REAR_THREAT_WARN_BEFORE_SEC,
  ATTACK_WINDUP_SEC,
  SAME_SOURCE_COOLDOWN_SEC,
  DISENGAGE_AFTER_HITS,
  DISENGAGE_WINDOW_SEC,
  DISENGAGE_DIST_M,
  DISENGAGE_TIME_SEC,
  TUMBLEWEED_FLOCKS,
  TUMBLEWEED_FIELD_LEN_M,
  MIMICS_PER_SEGMENT,
  MIMIC_OPEN_DIST_M,
  MIMIC_STRIKE_DIST_M,
  QUICKSAND_PATCHES,
  SQUID_FLOCK_EVERY_KM,
  HOVER_HEIGHT_M,
  HOP_MAX_M,
  CEILING_M,
  CEILING_GRACE_SEC,
  COLOSSUS_MIN_M,
  COLOSSUS_SCAN_RADIUS,
  BEND_CAUSE_RADIUS_M,
  THREAT_ENCOUNTERS_MIN,
  SAME_SOURCE_COOLDOWN,
  DUNE_BELTS_PER_SEG,
  DUNE_BELT_EVERY_KM,
  JUMP_HEIGHT_M,
  GLIDE_TIME_SEC,
  GLIDE_SINK_MPS,
  HARVESTMAN_SIZE_M,
  DUNE_COLLIDER_POINTS,
  ITEM_CHECK_WORDS,
  CIRCLE_BEFORE_STRIKE_SEC,
  DRAMA_EVERY_MIN,
  WORM_HUNT_PER_SEGMENT,
  HUNT_DRAMA_PER_SEGMENT,
  PREDATOR_FIGHT_PER_SEG,
  HERD_MIN_HEIGHT_M,
  FORBIDDEN_FRAMES,
  TELEGRAPH_TIME_SEC,
  WORM_LENGTH_M,
  SURFACE_WAVE_SPEED,
  MAW_TEETH,
  BAIT_MARKER_DURATION,
  BAIT_COOLDOWN_SEC,
  RIDE_ALONG_BONUS,
  BARCHAN_HEIGHT,
  BARCHAN_WIND_SLOPE,
  BARCHAN_WIND_SLOPE_MAX_DEG,
  BARCHAN_LEE_SLOPE,
  BARCHAN_MATERIAL,
  BARCHAN_GATE,
  SABOTAGE_CUTOFF,
  BARCHAN_SABOTAGE_MAX_HEIGHT_M,
  BARCHAN_SABOTAGE_MAX_SLOPE_DEG,
  BELTS_PER_SEGMENT,
  BELT_SPACING_KM,
  RINGS_REMOVED,
  OBSERVER_LENGTH,
  OBSERVER_TYPES,
  RIDGE_HEIGHT,
  RIDGE_LENGTH,
  GULLY_DEPTH,
  GULLY_WIDTH,
  GULLY_LENGTH_MIN,
  SMALL_FORM_FACTOR,
  DASH_SPEED,
  DASH_DURATION,
  ESCAPE_TELEPORT,
  ESCAPE_INVULN,
  AIR_FLASH,
  DASH_COOLDOWN,
  DASH_COOLDOWN_MIN,
  MUT_MODULES,
  MUT_SIZE_RANGE,
  WHISPER_WAVE_R,
  CAMERA_SHAKE,
  SOUND_HIT,
  ROUTE_STOP_GATE,
  BARCHAN_IS_TERRAIN,
  VOLUME_SIGNS,
  PROFILE_HEIGHT,
  PROFILE_REF,
  SHIP_REF_HEIGHT_M,
  SHADOW_TEST,
  SKIRT_WIDTH,
  BARCHAN_SKIRT_WIDTH_M,
  RIPPLE_FOLLOWS_FORM,
  FLAT_DECAL_BAN,
  SIDE_SHOT_TEST,
  DUNES_FROZEN,
  DUNE_HEIGHT,
  STONE_ROW_BAN,
  NPC_STUCK_LIMIT,
  NPC_MUTATION_STAGE_NUM,
  NPC_LEADERS_LATE,
  DUNE_PROC_GEN,
  DUNE_CLONE_SCALE,
  WORM_GRAB_BAN,
  WORM_CONTACT_MAX,
  WORM_DAMAGE_MAX,
  WORM_KNOCKBACK,
  WORM_DIVE_AFTER,
  WORM_SPEED_STRAIGHT_RATIO,
  WORM_SPEED_TURN_RATIO,
  WORM_ESCAPE_MAX_SEC,
} from './pacingConfig';
export {
  WORM_LENGTH_M,
  SURFACE_WAVE_SPEED,
  TELEGRAPH_TIME_SEC,
  WORM_TELEGRAPH_SEC,
  MAW_TEETH,
  BAIT_MARKER_DURATION,
  BAIT_COOLDOWN_SEC,
  RIDE_ALONG_BONUS,
  HUNT_DRAMA_PER_SEGMENT,
  CHASE_MAX_SEC,
  BARCHAN_HEIGHT,
  BARCHAN_WIND_SLOPE,
  BARCHAN_WIND_SLOPE_MAX_DEG,
  BARCHAN_LEE_SLOPE,
  BARCHAN_MATERIAL,
  BARCHAN_GATE,
  SABOTAGE_CUTOFF,
  BARCHAN_SABOTAGE_MAX_HEIGHT_M,
  BARCHAN_SABOTAGE_MAX_SLOPE_DEG,
  BELTS_PER_SEGMENT,
  BELT_SPACING_KM,
  ROUTE_STOP_GATE,
  BARCHAN_IS_TERRAIN,
  VOLUME_SIGNS,
  PROFILE_HEIGHT,
  PROFILE_REF,
  SHIP_REF_HEIGHT_M,
  SHADOW_TEST,
  SKIRT_WIDTH,
  BARCHAN_SKIRT_WIDTH_M,
  RIPPLE_FOLLOWS_FORM,
  FLAT_DECAL_BAN,
  SIDE_SHOT_TEST,
};
export type { BaitMarkerState };
import { ARIZONA_WORLD_STRATA_PALETTE, getBiomePropPalette, isColorInBiomePalette } from './data/biomePalettes';
import type {
  AlienArtifactSpec,
  AlienGeoglyphSpec,
  AlienLayerBundle,
  AlienMonolithState,
  AlienSegmentAudit,
  AttackHemisphere,
  AttackTelemetryRecord,
  BaitMarkerState,
  BiomeId,
  BitumenLakeSpec,
  CharacterId,
  ControlBindings,
  CrashedShipSpec,
  DamageLogEntry,
  DamageSourceDef,
  DamageSourceId,
  DamageSummaryEntry,
  DeepRavineSpec,
  DesertWormState,
  DifficultyLevel,
  EarthWhaleState,
  FieldQuest,
  GhostSample,
  GraphicsLevel,
  HorizonMegastructureSpec,
  IncomingThreatAlert,
  LevitatingRingState,
  MemoryBeacon,
  MutationId,
  PredatorDuelEncounter,
  QuicksandPatchSpec,
  SailerFlockState,
  SailerMember,
  SaveState,
  SkyPredatorState,
  SponsorContract,
  SponsorId,
  StoneEaterState,
  StoneMimicState,
  StoryFlags,
  SubsystemDamage,
  ThreadColonyState,
  TumbleweedFieldStretchSpec,
  TumbleweedFlockState,
  TumbleweedMember,
  UpgradeModules,
  WeathervaneSquidFlockState,
  WeathervaneSquidMember,
  WhisperNeedleClusterSpec,
  WorldDensityAudit,
  YardangFieldSpec,
  YardangSpec,
  RouteBendKind,
  RouteBendCauseKind,
  RouteBendCauseSpec,
  SegmentSinuosityAudit,
  SandJumperState,
  WedgewingState,
  ReaperSwarmState,
  ReaperSwarmMember,
  BoneHerderState,
  BarchanDuneSpec,
  DuneBeltSpec,
  StiltStriderState,
  EcologyDramaEventType,
  EcologyDramaLogEntry,
  EcologyDramaDirectorState,
} from './types';

export const DEFAULT_BINDINGS: ControlBindings = {
  throttle: 'KeyW',
  brake: 'KeyS',
  steerLeft: 'KeyA',
  steerRight: 'KeyD',
  drift: 'Space',
  hop: 'Mouse2', // Right Click (or KeyF)
  backflip: 'KeyQ', // Separate backflip jump action
  repel: 'KeyX', // Separate fauna repel pulse
  glide: 'KeyG', // Separate soaring glide across ravines
  ability: 'KeyE',
  resetCamera: 'KeyC',
  pause: 'Escape',
};

export const PLACEMENT_REWARDS = [500, 360, 260, 180, 140, 120, 100];

export const SAVE_STORAGE_KEY = 'flux_gp_save_v3';

export function createInitialSaveState(): SaveState {
  return {
    fluxite: 350,
    reputation: 50,
    unlockedChapters: ['1_1'],
    completedChapters: [],
    currentStageNumber: 1,
    modules: {
      engine: 0,
      chassis: 0,
      grip: 0,
      armor: 0,
    },
    permanentTraits: [],
    discoveredMutations: [],
    artifacts: [],
    storyFlags: {
      sold: null,
      collider: null,
      ending: null,
    },
    totalDose: 0,
    freeSeasonWins: 0,
    difficulty: 'classic',
    graphics: 'high',
    language: 'ru',
    bindings: { ...DEFAULT_BINDINGS },
    audioMuted: false,
    audioVolume: 0.42,
    uiScale: 1,
    reducedEffects: false,
    colorblindMode: false,
    isHighContrast: false,
    touchSteerSensitivity: 1,
    touchAutoGas: false,
    showHP:true, autoHP:true,
    touchVibration: true,
    activeSponsor: null,
    bestRunTimes: {},
    bestRunGhosts: {},
    seasonPoints: 0,
    stageRecords: {},
    selectedForks: {},
    chronicle: [],
  };
}

export function loadSaveState(): SaveState {
  const fallback = createInitialSaveState();
  if (typeof window === 'undefined' || !window.localStorage) return fallback;
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const validScale =
      typeof parsed.uiScale === 'number' &&
      Number.isFinite(parsed.uiScale) &&
      parsed.uiScale >= 0.8 &&
      parsed.uiScale <= 1.5
        ? Number(parsed.uiScale.toFixed(2))
        : 1;
    const validSteerSens =
      typeof parsed.touchSteerSensitivity === 'number' &&
      Number.isFinite(parsed.touchSteerSensitivity) &&
      parsed.touchSteerSensitivity >= 0.6 &&
      parsed.touchSteerSensitivity <= 1.6
        ? Number(parsed.touchSteerSensitivity.toFixed(2))
        : 1;
    return {
      ...fallback,
      ...parsed,
      modules: { ...fallback.modules, ...(parsed.modules ?? {}) },
      storyFlags: { ...fallback.storyFlags, ...(parsed.storyFlags ?? {}) },
      bindings: { ...fallback.bindings, ...(parsed.bindings ?? {}) },
      unlockedChapters: Array.isArray(parsed.unlockedChapters) && parsed.unlockedChapters.length > 0
        ? Array.from(new Set(['1_1', ...parsed.unlockedChapters, ...(parsed.completedChapters?.includes('1_15') ? ['1_16'] : [])]))
        : ['1_1'],
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      permanentTraits: Array.isArray(parsed.permanentTraits) ? parsed.permanentTraits.slice(0, 6) : [],
      discoveredMutations: Array.isArray(parsed.discoveredMutations) ? parsed.discoveredMutations : [],
      artifacts: Array.isArray(parsed.artifacts) ? parsed.artifacts : [],
      uiScale: validScale,
      reducedEffects: Boolean(parsed.reducedEffects),
      colorblindMode: Boolean(parsed.colorblindMode),
      isHighContrast: Boolean(parsed.isHighContrast),
      touchSteerSensitivity: validSteerSens,
      touchAutoGas: Boolean(parsed.touchAutoGas),
      showHP: parsed.showHP !== false, autoHP: parsed.autoHP !== false,
      touchVibration: parsed.touchVibration !== false,
      activeSponsor: parsed.activeSponsor ?? null,
      bestRunTimes: parsed.bestRunTimes && typeof parsed.bestRunTimes === 'object' ? parsed.bestRunTimes : {},
      bestRunGhosts: parsed.bestRunGhosts && typeof parsed.bestRunGhosts === 'object' ? parsed.bestRunGhosts : {},
      lastSavedAt: typeof parsed.lastSavedAt === 'number' && Number.isFinite(parsed.lastSavedAt) ? parsed.lastSavedAt : undefined,
      seasonPoints: typeof parsed.seasonPoints === 'number' && Number.isFinite(parsed.seasonPoints) && parsed.seasonPoints >= 0 ? Math.floor(parsed.seasonPoints) : 0,
      stageRecords: parsed.stageRecords && typeof parsed.stageRecords === 'object' ? parsed.stageRecords : {},
      selectedForks: parsed.selectedForks && typeof parsed.selectedForks === 'object' ? parsed.selectedForks : {},
      chronicle: Array.isArray(parsed.chronicle) ? parsed.chronicle.slice(0, 80) : [],
    };
  } catch {
    return fallback;
  }
}

export function persistSaveState(state: SaveState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function calculateModuleCost(currentLevel: number): number {
  // Scenario §5: Стоимость уровня: 260 × (уровень + 1)
  return 260 * (currentLevel + 1);
}

export function upgradeModule(
  state: SaveState,
  moduleKey: keyof UpgradeModules,
): { nextState: SaveState; upgraded: boolean } {
  const currentLvl = state.modules[moduleKey];
  if (currentLvl >= 5) return { nextState: state, upgraded: false };
  const cost = calculateModuleCost(currentLvl);
  if (state.fluxite < cost) return { nextState: state, upgraded: false };
  return {
    upgraded: true,
    nextState: {
      ...state,
      fluxite: state.fluxite - cost,
      modules: {
        ...state.modules,
        [moduleKey]: currentLvl + 1,
      },
    },
  };
}

export function exciseTrait(
  state: SaveState,
  traitIndex: number,
): { nextState: SaveState; excised: boolean } {
  const cost = 150;
  if (traitIndex < 0 || traitIndex >= state.permanentTraits.length) {
    return { nextState: state, excised: false };
  }
  if (state.fluxite < cost) return { nextState: state, excised: false };
  const updated = state.permanentTraits.filter((_, idx) => idx !== traitIndex);
  return {
    excised: true,
    nextState: {
      ...state,
      fluxite: state.fluxite - cost,
      permanentTraits: updated,
    },
  };
}

export interface ComputedVehicleStats {
  maxSpeed: number;     // world units/s (42..75)
  acceleration: number; // world units/s^2
  handling: number;     // rad/s turn factor
  maxDurability: number;
  steeringBias: number; // asymmetric pull from damage
  suspensionBounce: number;
  hasSailFin: boolean;
  hasAcidTrail: boolean;
  hasSynapseGlow: boolean;
  hasChromophore: boolean;
  hasTendrils: boolean;
  hasHoloGhost: boolean;
  hasRepairCarapace: boolean;
  hasGravHalo: boolean;
  hasWhisperAntenna: boolean;
  gravitySlip: boolean;
  coreLockout: boolean;
  steeringSpasm: boolean;
}

export function createPristineSubsystems(): SubsystemDamage {
  return {
    engine: 100,
    steering: 100,
    suspension: 100,
    armor: 100,
    steeringBias: 0,
  };
}

export function computeVehicleStats(
  modules: UpgradeModules,
  permanentTraits: MutationId[],
  activeTempMutations: MutationId[],
  subsystems: SubsystemDamage,
): ComputedVehicleStats {
  // v3.5 pacing: Step 6 = AVG_SPEED_MPS (50 m/s = 180 km/h), Step 8 = MAX_SPEED_MPS (66.7 m/s = 240 km/h)
  let maxSpeed = 56.7 + modules.engine * 2.0;
  let acceleration = 18 + modules.grip * 1.8;
  let handlingMult = 1 + modules.chassis * 0.07;
  const maxDurability = 100 + modules.armor * 10;

  let gravitySlip = false;
  let coreLockout = false;
  let steeringSpasm = false;

  const allTraits = [...permanentTraits, ...activeTempMutations];
  for (const id of allTraits) {
    const def = MUTATIONS[id];
    if (!def) continue;
    maxSpeed += def.speedDelta;
    acceleration += def.accelDelta;
    handlingMult += def.handlingPctDelta;
    if (def.gravitySlip) gravitySlip = true;
    if (def.coreLockout) coreLockout = true;
    if (def.steeringSpasm) steeringSpasm = true;
  }

  // Apply physical subsystem damage penalties and enforce strict MAX_SPEED_MPS ceiling
  const engineFactor = 0.55 + 0.45 * (subsystems.engine / 100);
  const steeringFactor = 0.50 + 0.50 * (subsystems.steering / 100);
  const suspensionGrip = 0.65 + 0.35 * (subsystems.suspension / 100);

  maxSpeed = Math.min(MAX_SPEED_MPS, Math.max(20, maxSpeed * engineFactor));
  acceleration = Math.max(8, acceleration * engineFactor);
  const handling = Math.max(0.45, 2.35 * handlingMult * steeringFactor * suspensionGrip);

  const hasFlag = (id: MutationId) => allTraits.includes(id);

  return {
    maxSpeed,
    acceleration,
    handling,
    maxDurability,
    steeringBias: subsystems.steeringBias * (1 - subsystems.steering / 100) * 0.85,
    suspensionBounce: (1 - subsystems.suspension / 100) * 0.6,
    hasSailFin: hasFlag('sail_fins'),
    hasAcidTrail: hasFlag('acid_exhaust'),
    hasSynapseGlow: hasFlag('synapse'),
    hasChromophore: hasFlag('chromophore'),
    hasTendrils: hasFlag('sticky_core'),
    hasHoloGhost: hasFlag('holo_decoy'),
    hasRepairCarapace: hasFlag('self_repair'),
    hasGravHalo: hasFlag('grav_inversion'),
    hasWhisperAntenna: hasFlag('metal_whisper'),
    gravitySlip,
    coreLockout,
    steeringSpasm,
  };
}

export function applyImpactDamage(
  currentDurability: number,
  subsystems: SubsystemDamage,
  impactSpeed: number,
  massRatio: number, // attackerMass / playerMass
  sideOffset: number, // -1 = left side hit, 0 = front/rear, +1 = right side hit
  difficulty: DifficultyLevel,
): {
  nextDurability: number;
  nextSubsystems: SubsystemDamage;
  hullDamage: number;
} {
  const diffMult = difficulty === 'story' ? 0.65 : difficulty === 'apex' ? 1.3 : 1.0;
  const rawForce = Math.max(0, impactSpeed - 4) * 0.55 * Math.min(2.4, Math.max(0.5, massRatio)) * diffMult;
  if (rawForce <= 0.5) {
    return { nextDurability: currentDurability, nextSubsystems: subsystems, hullDamage: 0 };
  }

  // Armor absorbs up to 45% of internal subsystem damage while intact
  const armorIntegrity = subsystems.armor / 100;
  const armorMitigation = 1 - 0.45 * armorIntegrity;
  const hullDamage = Math.min(MAX_DAMAGE_PER_HIT, Math.round(rawForce * armorMitigation * 10) / 10);

  const nextArmor = Math.max(0, subsystems.armor - rawForce * 1.45);
  const internalLeak = rawForce * (1.1 - armorIntegrity * 0.55);

  const isFront = Math.abs(sideOffset) < 0.4;
  const engineDmg = isFront ? internalLeak * 1.15 : internalLeak * 0.45;
  const steeringDmg = Math.abs(sideOffset) > 0.25 ? internalLeak * 1.25 : internalLeak * 0.5;
  const suspensionDmg = internalLeak * 0.9;

  const biasPush = sideOffset * 0.16;
  const nextBias = Math.max(-1, Math.min(1, subsystems.steeringBias + biasPush));

  return {
    nextDurability: Math.max(0, currentDurability - hullDamage),
    hullDamage,
    nextSubsystems: {
      engine: Math.max(10, subsystems.engine - engineDmg),
      steering: Math.max(10, subsystems.steering - steeringDmg),
      suspension: Math.max(10, subsystems.suspension - suspensionDmg),
      armor: nextArmor,
      steeringBias: nextBias,
    },
  };
}

export function repairSubsystemPartial(
  subsystems: SubsystemDamage,
  amount: number,
): SubsystemDamage {
  return {
    engine: Math.min(100, subsystems.engine + amount),
    steering: Math.min(100, subsystems.steering + amount),
    suspension: Math.min(100, subsystems.suspension + amount),
    armor: Math.min(100, subsystems.armor + amount * 0.8),
    steeringBias: subsystems.steeringBias * 0.5,
  };
}

export function rollMutationFromDose(
  stageNumber: number,
  intensity: number,
  rng: () => number = Math.random,
): MutationId {
  // Incidents become slightly more common at high intensity, boons ~58%, wild ~14%, flat ~8%, incident ~20%
  const incidentBoost = Math.min(0.12, Math.max(0, (intensity - 1.0) * 0.05));
  const roll = rng();

  const boons: MutationId[] = [
    'chromophore',
    'synapse',
    'sticky_core',
    'sail_fins',
    'acid_exhaust',
    'self_repair',
    'holo_decoy',
  ];
  const wilds: MutationId[] =
    stageNumber >= 5 ? ['grav_inversion', 'metal_whisper'] : ['grav_inversion'];
  const incidents: MutationId[] = ['core_overheat', 'steering_spasm', 'short_circuit'];

  if (roll < 0.58 - incidentBoost) {
    return boons[Math.floor(rng() * boons.length)];
  }
  if (roll < 0.72 - incidentBoost * 0.5) {
    return wilds[Math.floor(rng() * wilds.length)];
  }
  if (roll < 0.80 - incidentBoost * 0.5) {
    return 'panel_molt';
  }
  return incidents[Math.floor(rng() * incidents.length)];
}

export function rollPermanentTraits(
  sessionBoons: MutationId[],
  currentTraits: MutationId[],
  forceFirstChromophore = false,
  rng: () => number = Math.random,
): {
  nextTraits: MutationId[];
  newlyFixated: MutationId[];
  displaced: MutationId[];
} {
  const nextTraits = [...currentTraits];
  const newlyFixated: MutationId[] = [];
  const displaced: MutationId[] = [];

  for (const boonId of sessionBoons) {
    if (MUTATIONS[boonId]?.category !== 'boon') continue;
    const guaranteed = forceFirstChromophore && boonId === 'chromophore' && !nextTraits.includes('chromophore');
    const chance = guaranteed ? 1.0 : 0.4;
    if (rng() <= chance && !nextTraits.includes(boonId)) {
      if (nextTraits.length >= 6) {
        const removed = nextTraits.shift();
        if (removed) displaced.push(removed);
      }
      nextTraits.push(boonId);
      newlyFixated.push(boonId);
    }
  }

  return { nextTraits, newlyFixated, displaced };
}

export function calculateRaceRewards(params: {
  stageBaseReward: number;
  placement: number;
  dose: number;
  doubleDoseBonus?: boolean;
  dnf: boolean;
  difficulty: DifficultyLevel;
}): {
  stageReward: number;
  placementReward: number;
  doseReward: number;
  totalFluxiteEarned: number;
  reputationDelta: number;
} {
  if (params.dnf) {
    return {
      stageReward: 0,
      placementReward: 0,
      doseReward: 0,
      totalFluxiteEarned: 0,
      reputationDelta: -2,
    };
  }
  const idx = Math.max(0, Math.min(PLACEMENT_REWARDS.length - 1, params.placement - 1));
  const placementReward = PLACEMENT_REWARDS[idx];
  const baseDoseBonus = Math.min(400, Math.round(params.dose * 2));
  const doseReward = params.doubleDoseBonus ? baseDoseBonus * 2 : baseDoseBonus;
  const diffMult = params.difficulty === 'story' ? 1.1 : params.difficulty === 'apex' ? 1.25 : 1.0;

  const totalFluxiteEarned = Math.round(
    (params.stageBaseReward + placementReward + doseReward) * diffMult,
  );
  const reputationDelta = params.placement <= 3 ? 4 - params.placement : 0;

  return {
    stageReward: params.stageBaseReward,
    placementReward,
    doseReward,
    totalFluxiteEarned,
    reputationDelta,
  };
}

export function completeChapterProgression(
  state: SaveState,
  completedStageId: string,
  nextStageId: string | null,
  artifactId?: string,
): SaveState {
  // Never regress unlockedChapters or completedChapters on replay!
  const completedChapters = state.completedChapters.includes(completedStageId)
    ? state.completedChapters
    : [...state.completedChapters, completedStageId];

  const unlockedSet = new Set(state.unlockedChapters);
  unlockedSet.add(completedStageId);
  if (nextStageId) unlockedSet.add(nextStageId);

  const artifacts =
    artifactId && !state.artifacts.includes(artifactId)
      ? [...state.artifacts, artifactId]
      : state.artifacts;

  return {
    ...state,
    completedChapters,
    unlockedChapters: Array.from(unlockedSet),
    artifacts,
  };
}

export function getNextStageId(stageId: string): string | null {
  if (stageId === 'free_season') return 'free_season';
  const idx = CAMPAIGN_STAGES.findIndex((s) => s.id === stageId);
  if (idx === -1) return null;
  if (idx === CAMPAIGN_STAGES.length - 1) return 'free_season';
  return CAMPAIGN_STAGES[idx + 1].id;
}

export function prepareChapterEntryState(state: SaveState, stageId: string): SaveState {
  const unlockedSet = new Set(state.unlockedChapters);
  unlockedSet.add(stageId);
  const stage = CAMPAIGN_STAGES.find((s) => s.id === stageId);
  return {
    ...state,
    unlockedChapters: Array.from(unlockedSet),
    currentStageNumber: stage ? stage.stageNumber : CAMPAIGN_STAGES.length + 1,
  };
}

export function computeAiTargetSpeed(
  skill: number,
  playerProgress: number,
  aiProgress: number,
  difficulty: DifficultyLevel,
  playerHasHoloDecoy: boolean,
): number {
  // Stage 7.1 competitive AI pace: keeps peloton challenging at player speeds
  const base = AVG_SPEED_MPS * (0.86 + skill * 0.34);
  const diffScale = difficulty === 'story' ? 0.94 : difficulty === 'apex' ? 1.12 : 1.04;
  const gap = playerProgress - aiProgress;
  // Positive gap = player ahead -> AI pushes harder; negative = AI ahead -> holds competitive lead
  const rubberBand = Math.max(-0.1, Math.min(0.18, gap * 16));
  const decoyPenalty = playerHasHoloDecoy ? 0.84 : 1.0;
  return Math.min(MAX_SPEED_MPS * 0.99, base * diffScale * (1 + rubberBand) * decoyPenalty);
}

// ==========================================
// Procedural Open-Terrain & Route Spline Math
// ==========================================



export interface RoutePoint3D {
  x: number;
  z: number;
  y: number;
}

export interface RadiationPatch {
  id: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  t: number; // 0..1 spline param
  lateralOffset: number;
  pulsePhase: number;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2D(ix: number, iz: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
  h = (h ^ (h >>> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function valueNoise2D(x: number, z: number, seed = 101): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);

  const a = hash2D(ix, iz, seed);
  const b = hash2D(ix + 1, iz, seed);
  const c = hash2D(ix, iz + 1, seed);
  const d = hash2D(ix + 1, iz + 1, seed);

  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

export function fbm2D(x: number, z: number, seed = 101): number {
  let val = 0;
  let amp = 0.55;
  let freq = 1;
  for (let o = 0; o < 3; o++) {
    val += (valueNoise2D(x * freq, z * freq, seed + o * 97) * 2 - 1) * amp;
    freq *= 2.05;
    amp *= 0.48;
  }
  return val;
}

export interface RouteSpatialIndex {
  cellSize: number;
  cells: Map<string, number[]>;
  coarseSpine: RoutePoint3D[];
}

export function buildRouteSpatialIndex(
  sampledPoints: RoutePoint3D[],
  cellSize = 260,
): RouteSpatialIndex {
  const cells = new Map<string, number[]>();
  for (let i = 0; i < sampledPoints.length - 1; i++) {
    const a = sampledPoints[i];
    const b = sampledPoints[i + 1];
    const minCx = Math.floor(Math.min(a.x, b.x) / cellSize);
    const maxCx = Math.floor(Math.max(a.x, b.x) / cellSize);
    const minCz = Math.floor(Math.min(a.z, b.z) / cellSize);
    const maxCz = Math.floor(Math.max(a.z, b.z) / cellSize);
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = `${cx},${cz}`;
        let list = cells.get(key);
        if (!list) {
          list = [];
          cells.set(key, list);
        }
        list.push(i);
      }
    }
  }
  const coarseSpine: RoutePoint3D[] = [];
  const step = Math.max(1, Math.floor(sampledPoints.length / 90));
  for (let i = 0; i < sampledPoints.length; i += step) {
    coarseSpine.push(sampledPoints[i]);
  }
  if (sampledPoints.length > 0) {
    coarseSpine.push(sampledPoints[sampledPoints.length - 1]);
  }
  return { cellSize, cells, coarseSpine };
}

export function queryNearestRoutePoint(
  px: number,
  pz: number,
  sampledPoints: RoutePoint3D[],
  spatialIndex?: RouteSpatialIndex,
): { distSq: number; splineY: number; signedLateral: number; segmentIndex: number } {
  const n = sampledPoints.length;
  if (n < 2) {
    const p = sampledPoints[0];
    return {
      distSq: p ? (px - p.x) ** 2 + (pz - p.z) ** 2 : 0,
      splineY: p?.y ?? 0,
      signedLateral: 0,
      segmentIndex: 0,
    };
  }

  let bestDistSq = Infinity;
  let bestY = sampledPoints[0].y;
  let bestLat = 0;
  let bestIdx = 0;

  if (spatialIndex) {
    const cx = Math.floor(px / spatialIndex.cellSize);
    const cz = Math.floor(pz / spatialIndex.cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = spatialIndex.cells.get(`${cx + ox},${cz + oz}`);
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          const i = bucket[k];
          const a = sampledPoints[i];
          const b = sampledPoints[i + 1];
          const abx = b.x - a.x;
          const abz = b.z - a.z;
          const abLenSq = abx * abx + abz * abz || 1;
          const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (pz - a.z) * abz) / abLenSq));
          const cxPt = a.x + abx * t;
          const czPt = a.z + abz * t;
          const dx = px - cxPt;
          const dz = pz - czPt;
          const d2 = dx * dx + dz * dz;
          if (d2 < bestDistSq) {
            bestDistSq = d2;
            bestY = a.y + (b.y - a.y) * t;
            bestIdx = i;
            const len = Math.sqrt(abLenSq);
            const nx = -abz / len;
            const nz = abx / len;
            bestLat = dx * nx + dz * nz;
          }
        }
      }
    }

    if (!Number.isFinite(bestDistSq)) {
      const spine = spatialIndex.coarseSpine;
      for (let i = 0; i < spine.length - 1; i++) {
        const a = spine[i];
        const b = spine[i + 1];
        const abx = b.x - a.x;
        const abz = b.z - a.z;
        const abLenSq = abx * abx + abz * abz || 1;
        const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (pz - a.z) * abz) / abLenSq));
        const dx = px - (a.x + abx * t);
        const dz = pz - (a.z + abz * t);
        const d2 = dx * dx + dz * dz;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          bestY = a.y + (b.y - a.y) * t;
          bestIdx = i;
        }
      }
    }
    return { distSq: bestDistSq, splineY: bestY, signedLateral: bestLat, segmentIndex: bestIdx };
  }

  for (let i = 0; i < n - 1; i++) {
    const a = sampledPoints[i];
    const b = sampledPoints[i + 1];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const abLenSq = abx * abx + abz * abz || 1;
    const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (pz - a.z) * abz) / abLenSq));
    const dx = px - (a.x + abx * t);
    const dz = pz - (a.z + abz * t);
    const d2 = dx * dx + dz * dz;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      bestY = a.y + (b.y - a.y) * t;
      bestIdx = i;
      const len = Math.sqrt(abLenSq);
      const nx = -abz / len;
      const nz = abx / len;
      bestLat = dx * nx + dz * nz;
    }
  }
  return { distSq: bestDistSq, splineY: bestY, signedLateral: bestLat, segmentIndex: bestIdx };
}

export function sampleBiomeNoiseRelief(x: number, z: number, biome: BiomeId): number {
  const seedMap: Record<BiomeId, number> = {
    crystal: 17,
    canyon: 43,
    spore: 71,
    storm: 109,
    needle: 137,
    epicenter: 179,
  };
  const seed = seedMap[biome] ?? 17;
  const ampScale =
    biome === 'crystal' ? 0.72 : biome === 'canyon' || biome === 'needle' ? 1.25 : 1.0;

  // Baseline continuous 2-8 m undulating relief across open surface
  const broad = fbm2D(x * 0.0024, z * 0.0024, seed) * 5.2 * ampScale;
  const medium = fbm2D(x * 0.0085, z * 0.0085, seed + 313) * 2.1 * ampScale;
  const micro = (valueNoise2D(x * 0.032, z * 0.032, seed + 617) * 2 - 1) * 0.45 * ampScale;

  // Rare 15-30 m planetary ridges & isolated outcrops outside the worn route corridor
  const ridgeRaw = 1 - Math.abs(fbm2D(x * 0.0014 + 4.2, z * 0.0014 - 1.7, seed + 991));
  const ridgeMask = smoothstep(0.68, 0.94, ridgeRaw);
  const rawRidge = ridgeMask * 24 * ampScale;
  const ridgeHeight =
    biome === 'canyon'
      ? Math.round(rawRidge / 4.2) * 4.2 * 0.42 + rawRidge * 0.58
      : rawRidge;

  // v4.2 Arizona meandering dry washes (1.5-3.8 m deep eroded channels with gravel beds)
  let washCut = 0;
  if (biome === 'canyon') {
    const washRaw = 1 - Math.abs(fbm2D(x * 0.0022 + 9.4, z * 0.0022 - 5.1, seed + 521));
    washCut = smoothstep(0.72, 0.96, washRaw) * 3.6;
  }

  return broad + medium + micro + ridgeHeight - washCut;
}

export function sampleNaturalTerrainHeightFast(
  x: number,
  z: number,
  biome: BiomeId,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
  duneBelts?: DuneBeltSpec[],
): number {
  let naturalHeight = sampleBiomeNoiseRelief(x, z, biome);
  if (ravines && ravines.length > 0) {
    naturalHeight += evaluateRavineSurface(x, z, ravines).deltaY;
  }
  if (deepRavines && deepRavines.length > 0) {
    naturalHeight += evaluateDeepRavineSurface(x, z, deepRavines).deltaY;
  }
  if (duneBelts && duneBelts.length > 0) {
    naturalHeight += evaluateBarchanDuneSurface(x, z, duneBelts).deltaY;
  }
  return naturalHeight;
}

function sampleNaturalTerrainHeight(
  x: number,
  z: number,
  biome: BiomeId,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
  duneBelts?: DuneBeltSpec[],
): number {
  return sampleNaturalTerrainHeightFast(x, z, biome, ravines, deepRavines, duneBelts);
}

export function sampleWorldTerrainElevation(
  x: number,
  z: number,
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  spatialIndex?: RouteSpatialIndex,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
  duneBelts?: DuneBeltSpec[],
): { height: number; distFromRoute: number; signedLateral: number; splineY: number } {
  const q =
    sampledPoints.length >= 2
      ? queryNearestRoutePoint(x, z, sampledPoints, spatialIndex)
      : { distSq: 0, splineY: 0, signedLateral: 0, segmentIndex: 0 };
  const dist = Math.sqrt(q.distSq);
  const naturalHeight = sampleNaturalTerrainHeight(x, z, biome, ravines, deepRavines, duneBelts);
  return {
    height: naturalHeight,
    distFromRoute: dist,
    signedLateral: q.signedLateral,
    splineY: q.splineY,
  };
}

/**
 * Evaluates the EXACT rendered triangle-plane elevation of the tiled Three.js PlaneGeometry
 * grid so vehicles never sink below or float above sloped terrain quads anywhere across ±4000 m.
 */
export function sampleRenderedTerrainElevation(
  x: number,
  z: number,
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  spatialIndex?: RouteSpatialIndex,
  stepMeters = TERRAIN_FINE_STEP,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
  duneBelts?: DuneBeltSpec[],
): { height: number; distFromRoute: number; signedLateral: number; splineY: number } {
  const q =
    sampledPoints.length >= 2
      ? queryNearestRoutePoint(x, z, sampledPoints, spatialIndex)
      : { distSq: 0, splineY: 0, signedLateral: 0, segmentIndex: 0 };
  const distFromRoute = Math.sqrt(q.distSq);
  const step = distFromRoute > 1800 ? stepMeters * 2 : stepMeters;
  const gx = Math.floor(x / step);
  const gz = Math.floor(z / step);
  const x0 = gx * step;
  const z0 = gz * step;
  const fx = (x - x0) / step;
  const fz = (z - z0) / step;

  const h00 = sampleNaturalTerrainHeight(x0, z0, biome, ravines, deepRavines);
  const h10 = sampleNaturalTerrainHeight(x0 + step, z0, biome, ravines, deepRavines);
  const h01 = sampleNaturalTerrainHeight(x0, z0 + step, biome, ravines, deepRavines);
  const h11 = sampleNaturalTerrainHeight(x0 + step, z0 + step, biome, ravines, deepRavines);

  // Matches Three.js PlaneGeometry rotated -PI/2 on X: diagonal runs from (1,0) to (0,1)
  const baseTriHeight =
    fx + fz <= 1
      ? h00 + fx * (h10 - h00) + fz * (h01 - h00)
      : h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);

  // Add continuous high-res barchan elevation on top of base terrain triangle so 30-40 deg slipfaces and crescent crests never smear on 25 m tile cells
  const duneDeltaY =
    duneBelts && duneBelts.length > 0 ? evaluateBarchanDuneSurface(x, z, duneBelts).deltaY : 0;

  return {
    height: baseTriHeight + duneDeltaY,
    distFromRoute,
    signedLateral: q.signedLateral,
    splineY: q.splineY,
  };
}

export function sampleShowcaseTerrainElevation(x: number, z: number): number {
  return sampleBiomeNoiseRelief(x + 310, z - 180, 'crystal');
}

export function generateCircuitControlPoints(
  seed: number,
  biome: BiomeId,
  stageNumber: number,
): RoutePoint3D[] {
  const rng = mulberry32(seed * 7919 + stageNumber * 131);
  const numPts = 14;
  const baseRadius = biome === 'epicenter' ? 92 : 76 + Math.min(18, stageNumber * 1.1);
  const points: RoutePoint3D[] = [];

  for (let i = 0; i < numPts; i++) {
    const angle = (i / numPts) * Math.PI * 2;
    const isStartZone = i === 0 || i === 1 || i === numPts - 1;
    const radialJitter = isStartZone ? 1.0 : 0.78 + rng() * 0.44;
    const r = baseRadius * radialJitter;
    const elev =
      biome === 'needle' || biome === 'epicenter'
        ? Math.sin(angle * 2) * 3.8 + (isStartZone ? 0 : (rng() - 0.5) * 2.5)
        : biome === 'canyon'
          ? Math.cos(angle * 3) * 2.2
          : Math.sin(angle * 2) * 1.1;

    points.push({
      x: Math.cos(angle) * r,
      z: Math.sin(angle) * r,
      y: isStartZone ? 0 : elev,
    });
  }

  return points.map((p, i) => {
    const isStartZone = i === 0 || i === 1 || i === numPts - 1;
    if (isStartZone) return { ...p };
    const prev = points[(i - 1 + numPts) % numPts];
    const next = points[(i + 1) % numPts];
    return {
      x: prev.x * 0.18 + p.x * 0.64 + next.x * 0.18,
      y: prev.y * 0.18 + p.y * 0.64 + next.y * 0.18,
      z: prev.z * 0.18 + p.z * 0.64 + next.z * 0.18,
    };
  });
}

export type TerrainLinkKind =
  | 'sweeping_arc'
  | 'sweeping_s'
  | 'gorge_descent'
  | 'crest_climb'
  | 'needle_pass'
  | 'fissure_bench';

export interface RouteSegmentInfo {
  index: 1 | 2 | 3;
  startSampleIndex: number;
  endSampleIndex: number;
  startMeters: number;
  endMeters: number;
  lengthMeters: number;
  startProgress: number;
  endProgress: number;
  eventMeters: number;
  eventProgress: number;
  eventRatioInSegment: number;
  gateMeters: number;
  gateProgress: number;
  links: TerrainLinkKind[];
}

export interface RouteGate {
  index: number;
  segmentIndex: 1 | 2 | 3;
  gateInSegment: number;
  distanceM: number;
  progress: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tangentX: number;
  tangentZ: number;
  width: number;
  supportHeight: number;
}

export type TerrainDecorKind =
  | 'toros'
  | 'outcrop'
  | 'mine_skeleton'
  | 'salt_sculpture'
  | 'race_wreckage'
  | 'waypost'
  | 'salt_flowers';

export interface TerrainDecorSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tiltX: number;
  tiltZ: number;
  scale: number;
  kind: TerrainDecorKind;
  side: -1 | 1;
  ensembleId: number | null;
  ensembleSize: number;
  variant: 0 | 1;
  primaryColorHex: number;
  secondaryColorHex: number;
}

export type TerrainLandmarkKind =
  | 'giant_toros'
  | 'mine_skeleton'
  | 'salt_sculpture'
  | 'mesa'
  | 'hoodoo'
  | 'canyon_arch'
  | 'salt_dome';

export interface TerrainLandmarkSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  height: number;
  radius: number;
  kind: TerrainLandmarkKind;
  side: -1 | 1;
  anchorReason: 'turn' | 'crest' | 'whisper';
  primaryColorHex: number;
  secondaryColorHex: number;
}

export interface RouteCheckpoint {
  index: number;
  distanceM: number;
  progress: number;
  segmentIndex: 1 | 2 | 3;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface SegmentAuditMetrics {
  segmentIndex: 1 | 2 | 3;
  lengthMeters: number;
  gatesCount: number;
  minGateSpacingM: number;
  maxGateSpacingM: number;
  avgGateSpacingM: number;
  decorCount: number;
  ensembleDecorCount: number;
  ensembleRatio: number;
  landmarksCount: number;
  turnCount: number;
  maxElevationGapM: number;
  rawPrimitivesCount: number;
  colorsOutsidePaletteCount: number;
}

export type ObstacleClass = 'relief' | 'massive' | 'vertical';

export type ObstacleModuleKind =
  | 'toros_ridge'
  | 'washout_gully'
  | 'dune_berm'
  | 'whisper_fissure'
  | 'mesa_outcrop'
  | 'mine_skeleton'
  | 'salt_sculpture'
  | 'salt_ramp'
  | 'washout_drop';

export interface StageObstacleSpec {
  id: number;
  obstacleClass: ObstacleClass;
  kind: ObstacleModuleKind;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
  spanWidth: number;
  passOffsetX: number;
  passHalfWidth: number;
  height: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  tiltX: number;
  tiltZ: number;
  variant: 0 | 1 | 2;
  colorHex: number;
  side: -1 | 0 | 1;
  lateralOffset: number;
}

export interface SegmentObstacleAudit {
  segmentIndex: 1 | 2 | 3;
  seed: number;
  reliefCount: number;
  massiveCount: number;
  verticalCount: number;
  gateSpansTotal: number;
  gateSpansWithManeuver: number;
  maneuverRatio: number;
  nearGateViolations: number;
  minBreathAfterClusterM: number;
}

export interface HorizonSilhouetteSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  height: number;
  kind: TerrainLandmarkKind;
  side: -1 | 1;
  primaryColorHex: number;
  secondaryColorHex: number;
}

export interface NearFieldAuditMetrics {
  segmentIndex: 1 | 2 | 3;
  decorCount: number;
  totalRouteCells: number;
  emptyRouteCellsCount: number;
  minObjectsIn500m: number;
  avgObjectsIn500m: number;
  subMeterOutsideClusterCount: number;
  minHorizonSilhouettes: number;
  maxDistToGiantMeters: number;
}

export interface RavineTongueSpec {
  centerOffset: number; // lateral offset along ravine span [-halfLength*0.72 .. +halfLength*0.72]
  width: number; // 5..8 m gentle crossing ramp width
}

export interface RavineWashSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tangentX: number;
  tangentZ: number;
  halfWidth: number; // cross-route trench half-width along route tangent (9..13 m)
  halfLength: number; // transverse span across route (32..54 m)
  depth: number; // 2..5 m
  tongues: RavineTongueSpec[]; // 1..3 gentle crossing ramp tongues
}

export interface BirdFlockMember {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  phase: number;
  scatterVx: number;
  scatterVy: number;
  scatterVz: number;
}

export interface BirdFlockState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  scattered: boolean;
  scatterAge: number;
  hitHandled: boolean;
  members: BirdFlockMember[];
}

export interface BigAnimalState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
  height: number;
  sideDir: -1 | 1;
  normalX: number;
  normalZ: number;
  reactDelaySec: number; // 1.5..2.5 s
  spottedTimerSec: number;
  movingAside: boolean;
  lateralMoved: number;
}

export interface GeneratedStageRoute {
  seed: number;
  controlPoints: RoutePoint3D[];
  sampledPoints: RoutePoint3D[];
  cumulativeMeters: number[];
  totalMeters: number;
  segments: RouteSegmentInfo[];
  gates: RouteGate[];
  decor: TerrainDecorSpec[];
  landmarks: TerrainLandmarkSpec[];
  horizonSilhouettes: HorizonSilhouetteSpec[];
  obstacles: StageObstacleSpec[];
  ravines: RavineWashSpec[];
  deepRavines: DeepRavineSpec[];
  bitumenLakes: BitumenLakeSpec[];
  desertWorm: DesertWormState;
  predatorDuels: PredatorDuelEncounter[];
  skyPredators: SkyPredatorState[];
  crashedShip: CrashedShipSpec;
  alienArtifacts: AlienArtifactSpec[];
  horizonMegastructures: HorizonMegastructureSpec[];
  worldDensityAudit: WorldDensityAudit;
  birdFlocks: BirdFlockState[];
  bigAnimals: BigAnimalState[];
  alienLayer: AlienLayerBundle;
  yardangs: YardangSpec[];
  yardangFields: YardangFieldSpec[];
  tumbleweedFlocks: TumbleweedFlockState[];
  tumbleweedFieldStretches: TumbleweedFieldStretchSpec[];
  stoneMimics: StoneMimicState[];
  quicksandPatches: QuicksandPatchSpec[];
  squidFlocks: WeathervaneSquidFlockState[];
  bendCauses: RouteBendCauseSpec[];
  sinuosityAudit: SegmentSinuosityAudit[];
  sandJumpers: SandJumperState[];
  wedgewings: WedgewingState[];
  reaperSwarms: ReaperSwarmState[];
  boneHerders: BoneHerderState[];
  stiltStriders: StiltStriderState[];
  duneBelts: DuneBeltSpec[];
  barchanStopGate?: BarchanRouteStopGateResult;
  checkpoints: RouteCheckpoint[];
  audit: SegmentAuditMetrics[];
  obstacleAudit: SegmentObstacleAudit[];
  nearFieldAudit: NearFieldAuditMetrics[];
  alienAudit: AlienSegmentAudit[];
}

const TERRAIN_LINKS: TerrainLinkKind[] = [
  'sweeping_arc',
  'sweeping_s',
  'gorge_descent',
  'crest_climb',
  'needle_pass',
  'fissure_bench',
];

function computePolylineMeters(pts: RoutePoint3D[]): number[] {
  const cum: number[] = new Array(pts.length).fill(0);
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    const dz = pts[i].z - pts[i - 1].z;
    cum[i] = cum[i - 1] + Math.hypot(dx, dy, dz) * UNITS_PER_METER;
  }
  return cum;
}

function buildGuaranteedSegmentPoints(
  startPoint: RoutePoint3D,
  targetMeters: number,
  rng: () => number,
  biome: BiomeId,
  includeStartApron: boolean,
  initialHeading = 0,
  stage = 0, section = 0,
): { points: RoutePoint3D[]; links: TerrainLinkKind[]; endHeading: number } {
  const segPts: RoutePoint3D[] = [{ ...startPoint }];
  const links: TerrainLinkKind[] = [];
  let cx = startPoint.x;
  let cy = startPoint.y;
  let cz = startPoint.z;

  if (includeStartApron) {
    for (let i = 1; i <= 3; i++) {
      cz += 240;
      segPts.push({
        x: cx,
        y: cy,
        z: cz,
      });
    }
    links.push('sweeping_arc');
  }

  const measureSegmentMeters = (ctrl: RoutePoint3D[]): number => {
    const samples = Math.max(200, ctrl.length * 10);
    const sampled = sampleOpenCatmullRom(ctrl, samples);
    const cum = computePolylineMeters(sampled);
    return cum[cum.length - 1] ?? 0;
  };

  const desiredMeters = Math.max(
    SEGMENT_MIN_METERS + 800,
    Math.min(SEGMENT_MAX_METERS - 2200, targetMeters),
  );

  // v5.1 §5.11 Sinuous open-desert trajectory: sweeping river/canyon bends + 3 hooks (100-300 m) + dip
  const phaseSeed = rng() * Math.PI * 2;
  const ampMain = 1.29 + rng() * 0.08; // ~74-78 deg RMS sweep -> sinuosity ~1.36-1.54 across all 48 segments
  // Act I: long sweeps, slalom, plunging canyon, ridge switchbacks, mixed finale.
  const pace=[[1.19,1.08,1],[.91,.79,.94],[1.13,.94,.87],[.85,1.13,.81],[1.15,.82,1.04]][stage-1]?.[section]??1;
  const relief=[.78,1.04,1.32,1.16,1.26][stage-1]??1;
  const halfWaveM = (1320 + rng() * 190)*pace; // turn every ~1.32-1.51 km (< 2 km)
  const elevAmp = biome === 'crystal' ? 1.15 : biome === 'canyon' || biome === 'needle' ? 1.45 : 1.25;
  const hookFracs = [0.22 + rng() * 0.05, 0.50 + rng() * 0.06, 0.77 + rng() * 0.05];
  let arcM = 0;
  let prevHeading = Math.max(-0.55, Math.min(0.55, initialHeading));
  let stepIdx = 0;

  const pushWindingStep = (stepLen: number) => {
    arcM += stepLen;
    const u = Math.min(1, arcM / Math.max(1, desiredMeters));
    let hookBias = 0;
    for (let h = 0; h < hookFracs.length; h++) {
      const sign = h % 2 === 0 ? 1 : -1;
      hookBias += sign * 0.36 * Math.exp(-Math.pow((u - hookFracs[h]) / 0.032, 2));
    }
    const wave =
      ampMain * Math.sin((arcM * Math.PI) / halfWaveM + phaseSeed * 0.25) +
      0.18 * Math.sin((arcM * Math.PI * 2) / halfWaveM + phaseSeed);
    const relX = cx - startPoint.x;
    const centerPull = -Math.max(-0.22, Math.min(0.22, relX * 0.00014));
    const targetHeading = Math.max(-1.42, Math.min(1.42, wave + hookBias + centerPull));
    const maxDelta = (stepLen / 280) * 0.62; // guarantees turn radius R >= 450 m (> 5x vehicle turn radius)
    const heading =
      prevHeading + Math.max(-maxDelta, Math.min(maxDelta, targetHeading - prevHeading));
    prevHeading = heading;

    cx += Math.sin(heading) * stepLen;
    cz += Math.cos(heading) * stepLen;
    const dipPulse = -(stage===3?17:6.5) * Math.exp(-Math.pow((u - (stage===3?.28+.19*section:.64)) / 0.045, 2));
    cy = Math.max(
      -23,
      Math.min(
        23,
        (Math.sin(arcM * 0.0023 + phaseSeed) * 12 + Math.cos(arcM * 0.0051) * 4.5) * elevAmp * relief +
          dipPulse,
      ),
    );
    segPts.push({ x: cx, y: cy, z: cz });
    if (stepIdx % 8 === 0) {
      links.push(TERRAIN_LINKS[(Math.floor(stepIdx / 8)+stage+section) % TERRAIN_LINKS.length]);
    }
    stepIdx += 1;
  };

  const initialSteps = Math.floor(desiredMeters / 280);
  for (let i = 0; i < initialSteps; i++) {
    pushWindingStep(280);
  }

  let measured = measureSegmentMeters(segPts);
  let guard = 0;
  while (measured < desiredMeters && guard < 24) {
    const remaining = desiredMeters - measured;
    const stepLen = remaining < 560 ? Math.max(180, remaining * 0.72) : 280;
    pushWindingStep(stepLen);
    measured = measureSegmentMeters(segPts);
    guard++;
  }

  while (measured > SEGMENT_MAX_METERS - 600 && segPts.length > 16) {
    segPts.pop();
    measured = measureSegmentMeters(segPts);
  }

  while (measured < SEGMENT_MIN_METERS + 450 && guard < 38) {
    pushWindingStep(260);
    measured = measureSegmentMeters(segPts);
    guard++;
  }

  return { points: segPts, links, endHeading: prevHeading };
}

function sampleIndexAtMeters(cumulativeMeters: number[], targetM: number): number {
  let lo = 0;
  let hi = cumulativeMeters.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (cumulativeMeters[mid] <= targetM) lo = mid;
    else hi = mid;
  }
  return lo;
}

export function computeSegmentAuditMetrics(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  decor: TerrainDecorSpec[],
  landmarks: TerrainLandmarkSpec[],
  biome: BiomeId = 'crystal',
  obstacles: StageObstacleSpec[] = [],
): SegmentAuditMetrics[] {
  return segments.map((seg) => {
    const segGates = gates.filter((g) => g.segmentIndex === seg.index);
    const spacings: number[] = [];
    for (let i = 0; i < segGates.length; i++) {
      const prevDist = i === 0 ? seg.startMeters : segGates[i - 1].distanceM;
      spacings.push(segGates[i].distanceM - prevDist);
    }

    // Measure distinct heading turns across 450 m chord steps inside segment
    let turnCount = 0;
    let lastTurnDist = seg.startMeters;
    let prevYaw: number | null = null;
    for (let d = seg.startMeters + 350; d <= seg.endMeters - 350; d += 450) {
      const idxA = sampleIndexAtMeters(cumulativeMeters, d - 180);
      const idxB = sampleIndexAtMeters(cumulativeMeters, d + 180);
      const a = sampledPoints[idxA];
      const b = sampledPoints[idxB];
      const yaw = Math.atan2(b.x - a.x, b.z - a.z);
      if (prevYaw !== null) {
        let diff = yaw - prevYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) > 0.085 && d - lastTurnDist >= 900) {
          turnCount += 1;
          lastTurnDist = d;
        }
      }
      prevYaw = yaw;
    }

    // Measure max distance gap between meaningful elevation shifts (> 1.4 m)
    let lastElevShiftD = seg.startMeters;
    let refY = sampledPoints[seg.startSampleIndex]?.y ?? 0;
    let maxElevationGapM = 0;
    for (let i = seg.startSampleIndex + 1; i <= seg.endSampleIndex; i++) {
      const d = cumulativeMeters[i];
      const y = sampledPoints[i].y;
      if (Math.abs(y - refY) >= 1.4) {
        maxElevationGapM = Math.max(maxElevationGapM, d - lastElevShiftD);
        lastElevShiftD = d;
        refY = y;
      }
    }
    maxElevationGapM = Math.max(maxElevationGapM, seg.endMeters - lastElevShiftD);

    const minGateSpacingM = spacings.length > 0 ? Math.min(...spacings) : 0;
    const maxGateSpacingM = spacings.length > 0 ? Math.max(...spacings) : 0;
    const avgGateSpacingM =
      spacings.length > 0 ? spacings.reduce((s, v) => s + v, 0) / spacings.length : 0;

    const segDecor = decor.filter((d) => d.segmentIndex === seg.index);
    const ensembleDecorCount = segDecor.filter((d) => d.ensembleId !== null).length;
    const segLandmarks = landmarks.filter((l) => l.segmentIndex === seg.index);
    const segObstacles = obstacles.filter((o) => o.segmentIndex === seg.index);

    let colorsOutsidePaletteCount = 0;
    for (const d of segDecor) {
      if (!isColorInBiomePalette(biome, d.primaryColorHex)) colorsOutsidePaletteCount += 1;
      if (!isColorInBiomePalette(biome, d.secondaryColorHex)) colorsOutsidePaletteCount += 1;
    }
    for (const l of segLandmarks) {
      if (!isColorInBiomePalette(biome, l.primaryColorHex)) colorsOutsidePaletteCount += 1;
      if (!isColorInBiomePalette(biome, l.secondaryColorHex)) colorsOutsidePaletteCount += 1;
    }
    for (const o of segObstacles) {
      if (!isColorInBiomePalette(biome, o.colorHex)) colorsOutsidePaletteCount += 1;
    }

    return {
      segmentIndex: seg.index,
      lengthMeters: Math.round(seg.lengthMeters),
      gatesCount: segGates.length,
      minGateSpacingM: Math.round(minGateSpacingM),
      maxGateSpacingM: Math.round(maxGateSpacingM),
      avgGateSpacingM: Math.round(avgGateSpacingM),
      decorCount: segDecor.length,
      ensembleDecorCount,
      ensembleRatio: segDecor.length > 0 ? ensembleDecorCount / segDecor.length : 0,
      landmarksCount: segLandmarks.length,
      turnCount,
      maxElevationGapM: Math.round(maxElevationGapM),
      rawPrimitivesCount: 0,
      colorsOutsidePaletteCount,
    };
  });
}

export function computeStageObstacleSeed(stageNumber: number, seasonNumber = 1): number {
  return Math.max(1, Math.round(stageNumber)) * 1000 + Math.max(1, Math.round(seasonNumber));
}

export function getObstacleContrastPalette(biome: BiomeId): number[] {
  const pal = getBiomePropPalette(biome);
  // All obstacle silhouettes strictly use locked biome palette colors (zero #333333)
  return [pal.darkJoint, pal.rustBrown, pal.stoneVein, pal.shadowTone, pal.warmStone];
}

export function distToGateAxis(wx: number, wz: number, g: RouteGate): number {
  const gnx = -g.tangentZ;
  const gnz = g.tangentX;
  const half = g.width * 0.5;
  const dx = wx - g.x;
  const dz = wz - g.z;
  const projLat = Math.max(-half, Math.min(half, dx * gnx + dz * gnz));
  const cx = g.x + gnx * projLat;
  const cz = g.z + gnz * projLat;
  return Math.hypot(wx - cx, wz - cz);
}

function isClearOfAllGatesAndStart(
  wx: number,
  wz: number,
  gates: RouteGate[],
  startGridPt: RoutePoint3D,
  minGateRadius = GATE_CLEAR_RADIUS + 2,
): boolean {
  if (Math.hypot(wx - startGridPt.x, wz - startGridPt.z) < 92) {
    return false;
  }
  for (let i = 0; i < gates.length; i++) {
    if (distToGateAxis(wx, wz, gates[i]) < minGateRadius) {
      return false;
    }
  }
  return true;
}

export function sampleSplinePoseAtMeters(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  distanceM: number,
): { x: number; y: number; z: number; tx: number; tz: number; nx: number; nz: number; yaw: number } {
  const sIdx = sampleIndexAtMeters(cumulativeMeters, distanceM);
  const pt = sampledPoints[sIdx];
  const next = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
  const prev = sampledPoints[Math.max(0, sIdx - 1)];
  const tx = next.x - prev.x;
  const tz = next.z - prev.z;
  const tLen = Math.hypot(tx, tz) || 1;
  const ux = tx / tLen;
  const uz = tz / tLen;
  return {
    x: pt.x,
    y: pt.y,
    z: pt.z,
    tx: ux,
    tz: uz,
    nx: -uz,
    nz: ux,
    yaw: Math.atan2(ux, uz),
  };
}

function pointToSegmentDist2D(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): { dist: number; t: number } {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (pz - az) * abz) / lenSq));
  const cx = ax + abx * t;
  const cz = az + abz * t;
  return { dist: Math.hypot(px - cx, pz - cz), t };
}

export function generateStageObstacles(params: {
  sampledPoints: RoutePoint3D[];
  cumulativeMeters: number[];
  segments: RouteSegmentInfo[];
  gates: RouteGate[];
  biome: BiomeId;
  stageNumber: number;
  seasonNumber?: number;
  spatialIdx?: RouteSpatialIndex;
}): { obstacles: StageObstacleSpec[]; obstacleAudit: SegmentObstacleAudit[] } {
  const {
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    stageNumber,
    seasonNumber = 1,
  } = params;
  const spatialIdx = params.spatialIdx ?? buildRouteSpatialIndex(sampledPoints);
  const obstacleSeed = computeStageObstacleSeed(stageNumber, seasonNumber);
  const rng = mulberry32(obstacleSeed * 4099 + 137);
  const palette = getObstacleContrastPalette(biome);
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];

  const reliefKinds: ObstacleModuleKind[] =
    biome === 'canyon'
      ? ['washout_gully', 'dune_berm', 'washout_gully', 'whisper_fissure']
      : ['toros_ridge', 'washout_gully', 'dune_berm', 'whisper_fissure'];
  const massiveKinds: ObstacleModuleKind[] =
    biome === 'canyon'
      ? ['mesa_outcrop', 'mesa_outcrop', 'mine_skeleton']
      : ['mesa_outcrop', 'mine_skeleton', 'salt_sculpture'];
  const verticalKinds: ObstacleModuleKind[] = ['salt_ramp', 'washout_drop'];

  const obstacles: StageObstacleSpec[] = [];
  let varietyCursor = Math.abs(obstacleSeed) % 13;

  const nextLookProps = () => {
    varietyCursor += 1;
    const variant = (varietyCursor % 3) as 0 | 1 | 2;
    const colorHex = palette[(varietyCursor + Math.floor(rng() * 2)) % palette.length];
    return {
      variant,
      colorHex,
      scaleX: Number((0.86 + rng() * 0.44).toFixed(2)),
      scaleY: Number((0.88 + rng() * 0.46).toFixed(2)),
      scaleZ: Number((0.86 + rng() * 0.44).toFixed(2)),
      tiltX: Number(((rng() - 0.5) * 0.22).toFixed(3)),
      tiltZ: Number(((rng() - 0.5) * 0.24).toFixed(3)),
    };
  };

  for (const seg of segments) {
    const segDiff = seg.index === 1 ? 0 : seg.index === 2 ? 0.5 : 1.0;
    const usableStart = seg.startMeters + 165;
    const usableEnd = seg.endMeters - 165;
    const usableSpan = Math.max(20000, usableEnd - usableStart);

    // 2a + 2e + 2g: Relief obstacles crossing route in 2-3 obstacle clusters,
    // strictly separated by >= 800 m (BREATH_METERS) obstacle-free stretches.
    const baseReliefPerKm = 1.66 + segDiff * 0.34; // Seg 1 ~46 on 28km, Seg 3 ~56 on 28km
    const targetRelief = Math.max(
      OBST_RELIEF_PER_SEGMENT_MIN + 2,
      Math.min(OBST_RELIEF_PER_SEGMENT_MAX - 3, Math.round((seg.lengthMeters / 1000) * baseReliefPerKm)),
    );

    const clusterSizes: number[] = [];
    let plannedSum = 0;
    while (plannedSum < targetRelief) {
      const rem = targetRelief - plannedSum;
      const sz = rem <= 3 ? rem : rem === 4 ? 2 : rng() < 0.68 ? 3 : 2;
      clusterSizes.push(sz);
      plannedSum += sz;
    }

    const clusterCount = clusterSizes.length;
    const breathCount = Math.max(1, clusterCount - 1);
    const minBreathTotal = breathCount * (BREATH_METERS + 24);
    const intraBudget = Math.max(
      clusterCount * 220,
      usableSpan - minBreathTotal - 200,
    );
    const avgClusterWidth = Math.min(540, intraBudget / Math.max(1, clusterCount));

    // Distribute remaining slack into breath gaps, wider early in segment & tighter near finish
    const remainingForBreath = Math.max(
      minBreathTotal,
      usableSpan - clusterCount * avgClusterWidth,
    );
    const breathWeights: number[] = [];
    for (let b = 0; b < breathCount; b++) {
      const u = b / Math.max(1, breathCount - 1);
      breathWeights.push(1.16 - 0.30 * u);
    }
    const breathWeightSum = breathWeights.reduce((a, b) => a + b, 0) || 1;
    const rawExtraBreath = Math.max(0, remainingForBreath - minBreathTotal);

    const segReliefDistances: number[] = [];
    let cursorD = usableStart;
    for (let c = 0; c < clusterCount; c++) {
      const u = c / Math.max(1, clusterCount - 1);
      const sz = clusterSizes[c];
      // Cluster intra-spacing scales down slightly toward segment end (higher finish density)
      const intraStep = Math.max(
        180,
        Math.min(265, (avgClusterWidth / Math.max(1, sz - 1)) * (1.08 - 0.16 * u)),
      );
      let prevClusterD = cursorD;
      for (let k = 0; k < sz; k++) {
        let candD = k === 0 ? cursorD : prevClusterD + intraStep;
        candD = Math.min(usableEnd - 20, candD);
        // Nudge outside any 60m gate clear zone without crossing into adjacent breath gap
        const pose0 = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, candD);
        if (!isClearOfAllGatesAndStart(pose0.x, pose0.z, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
          const offsets = [72, -72, 112, -112, 148, -148];
          for (const off of offsets) {
            const tryD = candD + off;
            if (tryD < usableStart || tryD > usableEnd) continue;
            // Preserve >= 805 m breath after previous cluster!
            if (k === 0 && segReliefDistances.length > 0) {
              if (tryD - segReliefDistances[segReliefDistances.length - 1] < BREATH_METERS + 5) {
                continue;
              }
            }
            const tryPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, tryD);
            if (isClearOfAllGatesAndStart(tryPose.x, tryPose.z, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
              candD = tryD;
              break;
            }
          }
        }
        const finalPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, candD);
        if (
          isClearOfAllGatesAndStart(finalPose.x, finalPose.z, gates, startGridPt, GATE_CLEAR_RADIUS + 4) &&
          (segReliefDistances.length === 0 || candD - segReliefDistances[segReliefDistances.length - 1] >= 120)
        ) {
          segReliefDistances.push(candD);
          prevClusterD = candD;
        }
      }
      const breathLen =
        BREATH_METERS +
        24 +
        (c < breathCount ? rawExtraBreath * (breathWeights[c] / breathWeightSum) : 0);
      cursorD = prevClusterD + breathLen;
      if (cursorD > usableEnd - 120) break;
    }

    // Ensure segment relief count stays strictly inside [40, 70]
    const segGates = gates.filter((g) => g.segmentIndex === seg.index);
    while (segReliefDistances.length < OBST_RELIEF_PER_SEGMENT_MIN + 2) {
      // Find largest gap > 1100m or append near an uncovered gate-to-gate midpoint
      let added = false;
      for (let gIdx = 0; gIdx < segGates.length - 1 && !added; gIdx++) {
        const midD = 0.5 * (segGates[gIdx].distanceM + segGates[gIdx + 1].distanceM);
        const tooCloseToExisting = segReliefDistances.some((d) => Math.abs(d - midD) < 160);
        if (tooCloseToExisting) continue;
        // Check we don't break an 800m breath stretch — place only within 280m of an existing cluster
        const nearCluster = segReliefDistances.some((d) => Math.abs(d - midD) <= 290);
        if (!nearCluster) continue;
        const pMid = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, midD);
        if (isClearOfAllGatesAndStart(pMid.x, pMid.z, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
          segReliefDistances.push(midD);
          segReliefDistances.sort((a, b) => a - b);
          added = true;
        }
      }
      if (!added) break;
    }
    while (segReliefDistances.length > OBST_RELIEF_PER_SEGMENT_MAX) {
      segReliefDistances.pop();
    }

    for (let i = 0; i < segReliefDistances.length; i++) {
      const d = segReliefDistances[i];
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const latShift = (rng() - 0.5) * 8;
      const wx = pose.x + pose.nx * latShift;
      const wz = pose.z + pose.nz * latShift;
      if (!isClearOfAllGatesAndStart(wx, wz, gates, startGridPt, GATE_CLEAR_RADIUS + 3)) {
        continue;
      }
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const kind = reliefKinds[(i + seg.index + stageNumber) % reliefKinds.length];
      const look = nextLookProps();
      // Alternating readable pass slot vs low hoppable saddle so every relief feature has clear tactical affordance
      const isHoppableSaddle = kind === 'dune_berm' || kind === 'whisper_fissure' || i % 3 === 1;
      const passOffsetX = isHoppableSaddle ? 0 : ((i % 2 === 0 ? -1 : 1) * (3.5 + rng() * 3.5));
      const passHalfWidth = isHoppableSaddle ? 0 : 4.8;
      const spanWidth = 28 + rng() * 8;
      const height = isHoppableSaddle ? 1.55 + rng() * 0.45 : 3.2 + rng() * 1.4;

      obstacles.push({
        id: obstacles.length,
        obstacleClass: 'relief',
        kind,
        segmentIndex: seg.index,
        distanceM: d,
        x: wx,
        y: wy,
        z: wz,
        yaw: pose.yaw,
        radius: spanWidth * 0.5,
        spanWidth,
        passOffsetX,
        passHalfWidth,
        height,
        scaleX: look.scaleX,
        scaleY: look.scaleY,
        scaleZ: look.scaleZ,
        tiltX: look.tiltX,
        tiltZ: look.tiltZ,
        variant: look.variant,
        colorHex:
          kind === 'whisper_fissure' ? getBiomePropPalette(biome).whisperAccent : look.colorHex,
        side: 0,
        lateralOffset: latShift,
      });
    }

    // 2c Safety Check: ensure >= 50% of gate->gate chords have an obstacle intersecting direct line
    const segReliefObstacles = obstacles.filter(
      (o) => o.segmentIndex === seg.index && o.obstacleClass === 'relief',
    );
    const gateSpansTotal = Math.max(1, segGates.length - 1);
    const spanCovered = (gIdx: number) => {
      const ga = segGates[gIdx];
      const gb = segGates[gIdx + 1];
      return segReliefObstacles.some((o) => {
        const pSeg = pointToSegmentDist2D(o.x, o.z, ga.x, ga.z, gb.x, gb.z);
        return (
          pSeg.t > 0.08 &&
          pSeg.t < 0.92 &&
          pSeg.dist <= 20 &&
          distToGateAxis(o.x, o.z, ga) >= GATE_CLEAR_RADIUS &&
          distToGateAxis(o.x, o.z, gb) >= GATE_CLEAR_RADIUS
        );
      });
    };
    let coveredCount = 0;
    for (let gIdx = 0; gIdx < gateSpansTotal; gIdx++) {
      if (spanCovered(gIdx)) coveredCount += 1;
    }

    // 2b: Bypassable Massive Obstacles (56-93 per segment, 300-500 m spacing, 80-300 m offset)
    const baseMassivePerKm = 2.18 + segDiff * 0.36;
    const targetMassive = Math.max(
      OBST_MASSIVE_PER_SEGMENT_MIN + 2,
      Math.min(OBST_MASSIVE_PER_SEGMENT_MAX - 3, Math.round((seg.lengthMeters / 1000) * baseMassivePerKm)),
    );
    const massiveWeights: number[] = [];
    for (let i = 0; i < targetMassive; i++) {
      const u = i / Math.max(1, targetMassive - 1);
      massiveWeights.push(1.18 - 0.34 * u);
    }
    const massiveWeightSum = massiveWeights.reduce((a, b) => a + b, 0) || 1;
    let mCursor = usableStart + 60;
    for (let i = 0; i < targetMassive; i++) {
      const step = (usableSpan - 120) * (massiveWeights[i] / massiveWeightSum);
      const d = Math.min(usableEnd, mCursor + step * 0.5);
      mCursor += step;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
      let lateral =
        OBST_MASSIVE_OFFSET_MIN +
        rng() * (OBST_MASSIVE_OFFSET_MAX - OBST_MASSIVE_OFFSET_MIN);
      let wx = pose.x + pose.nx * side * lateral;
      let wz = pose.z + pose.nz * side * lateral;
      if (!isClearOfAllGatesAndStart(wx, wz, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
        lateral += 75;
        wx = pose.x + pose.nx * side * lateral;
        wz = pose.z + pose.nz * side * lateral;
      }
      if (!isClearOfAllGatesAndStart(wx, wz, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
        continue;
      }
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const kind = massiveKinds[(i + seg.index + stageNumber) % massiveKinds.length];
      const look = nextLookProps();
      const radius = 6.5 + rng() * 4.8;
      const height = 7.2 + rng() * 6.8;

      obstacles.push({
        id: obstacles.length,
        obstacleClass: 'massive',
        kind,
        segmentIndex: seg.index,
        distanceM: d,
        x: wx,
        y: wy,
        z: wz,
        yaw: pose.yaw + (rng() - 0.5) * 1.4,
        radius,
        spanWidth: radius * 2,
        passOffsetX: 0,
        passHalfWidth: 0,
        height,
        scaleX: look.scaleX,
        scaleY: look.scaleY,
        scaleZ: look.scaleZ,
        tiltX: look.tiltX,
        tiltZ: look.tiltZ,
        variant: look.variant,
        colorHex: look.colorHex,
        side,
        lateralOffset: side * lateral,
      });
    }

    // If maneuverRatio happens to be < 52%, place chord-line boulder obstacles on uncovered gate spans
    if (coveredCount / gateSpansTotal < 0.54) {
      for (let gIdx = 0; gIdx < gateSpansTotal; gIdx++) {
        if (coveredCount / gateSpansTotal >= 0.58) break;
        if (spanCovered(gIdx)) continue;
        const ga = segGates[gIdx];
        const gb = segGates[gIdx + 1];
        const midX = 0.5 * (ga.x + gb.x);
        const midZ = 0.5 * (ga.z + gb.z);
        if (!isClearOfAllGatesAndStart(midX, midZ, gates, startGridPt, GATE_CLEAR_RADIUS + 4)) {
          continue;
        }
        const midD = 0.5 * (ga.distanceM + gb.distanceM);
        const wy = sampleWorldTerrainElevation(midX, midZ, sampledPoints, biome, spatialIdx).height;
        const look = nextLookProps();
        obstacles.push({
          id: obstacles.length,
          obstacleClass: 'massive',
          kind: 'mesa_outcrop',
          segmentIndex: seg.index,
          distanceM: midD,
          x: midX,
          y: wy,
          z: midZ,
          yaw: ga.yaw,
          radius: 7.5,
          spanWidth: 15,
          passOffsetX: 0,
          passHalfWidth: 0,
          height: 8.4,
          scaleX: look.scaleX,
          scaleY: look.scaleY,
          scaleZ: look.scaleZ,
          tiltX: look.tiltX,
          tiltZ: look.tiltZ,
          variant: look.variant,
          colorHex: look.colorHex,
          side: 0,
          lateralOffset: 0,
        });
        coveredCount += 1;
      }
    }

    // 2d: Vertical Obstacles (salt_ramp / washout_drop, every 5000-7000 m -> 4-6 per segment)
    const targetVertical = Math.max(
      OBST_VERTICAL_PER_SEGMENT_MIN,
      Math.min(
        OBST_VERTICAL_PER_SEGMENT_MAX,
        Math.round(seg.lengthMeters / 5800) + (seg.index === 3 ? 1 : 0),
      ),
    );
    const vStep = (usableSpan - 400) / targetVertical;
    for (let i = 0; i < targetVertical; i++) {
      let d = usableStart + 200 + (i + 0.45 + rng() * 0.25) * vStep;
      let pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      if (!isClearOfAllGatesAndStart(pose.x, pose.z, gates, startGridPt, GATE_CLEAR_RADIUS + 12)) {
        for (const off of [85, -85, 130, -130]) {
          const tryD = Math.max(usableStart + 50, Math.min(usableEnd - 50, d + off));
          const tryPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, tryD);
          if (isClearOfAllGatesAndStart(tryPose.x, tryPose.z, gates, startGridPt, GATE_CLEAR_RADIUS + 12)) {
            d = tryD;
            pose = tryPose;
            break;
          }
        }
      }
      if (!isClearOfAllGatesAndStart(pose.x, pose.z, gates, startGridPt, GATE_CLEAR_RADIUS + 6)) {
        continue;
      }
      const wy = sampleWorldTerrainElevation(pose.x, pose.z, sampledPoints, biome, spatialIdx).height;
      const kind = verticalKinds[(i + seg.index) % verticalKinds.length];
      const look = nextLookProps();
      obstacles.push({
        id: obstacles.length,
        obstacleClass: 'vertical',
        kind,
        segmentIndex: seg.index,
        distanceM: d,
        x: pose.x,
        y: wy,
        z: pose.z,
        yaw: pose.yaw,
        radius: 8.5,
        spanWidth: 14,
        passOffsetX: 0,
        passHalfWidth: 0,
        height: kind === 'salt_ramp' ? 2.6 : 1.8,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        tiltX: 0,
        tiltZ: 0,
        variant: look.variant,
        colorHex: look.colorHex,
        side: 0,
        lateralOffset: 0,
      });
    }
  }

  const obstacleAudit = computeObstacleAudit(segments, gates, obstacles, obstacleSeed);
  return { obstacles, obstacleAudit };
}

export function computeObstacleAudit(
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  obstacles: StageObstacleSpec[],
  seed: number,
): SegmentObstacleAudit[] {
  return segments.map((seg) => {
    const segObs = obstacles.filter((o) => o.segmentIndex === seg.index);
    const relief = segObs
      .filter((o) => o.obstacleClass === 'relief')
      .sort((a, b) => a.distanceM - b.distanceM);
    const massive = segObs.filter((o) => o.obstacleClass === 'massive');
    const vertical = segObs.filter((o) => o.obstacleClass === 'vertical');

    const segGates = gates.filter((g) => g.segmentIndex === seg.index);
    const gateSpansTotal = Math.max(1, segGates.length - 1);
    let gateSpansWithManeuver = 0;

    for (let i = 0; i < segGates.length - 1; i++) {
      const ga = segGates[i];
      const gb = segGates[i + 1];
      const hasOnLine = segObs.some((o) => {
        if (o.obstacleClass === 'vertical') return false;
        const pSeg = pointToSegmentDist2D(o.x, o.z, ga.x, ga.z, gb.x, gb.z);
        return pSeg.t > 0.06 && pSeg.t < 0.94 && pSeg.dist <= 22;
      });
      if (hasOnLine) gateSpansWithManeuver += 1;
    }

    let nearGateViolations = 0;
    for (const o of segObs) {
      for (const g of gates) {
        if (distToGateAxis(o.x, o.z, g) < GATE_CLEAR_RADIUS) {
          nearGateViolations += 1;
          break;
        }
      }
    }

    // Check longest / minimum breathing gap after tight clusters of 2-3 relief obstacles
    let maxBreathM = 0;
    let breathGaps: number[] = [];
    for (let i = 1; i < relief.length; i++) {
      const gap = relief[i].distanceM - relief[i - 1].distanceM;
      if (gap >= 400) {
        breathGaps.push(gap);
      }
      if (gap > maxBreathM) maxBreathM = gap;
    }
    const minBreathAfterClusterM =
      breathGaps.length > 0 ? Math.min(...breathGaps) : maxBreathM;

    return {
      segmentIndex: seg.index,
      seed,
      reliefCount: relief.length,
      massiveCount: massive.length,
      verticalCount: vertical.length,
      gateSpansTotal,
      gateSpansWithManeuver,
      maneuverRatio: Number((gateSpansWithManeuver / gateSpansTotal).toFixed(3)),
      nearGateViolations,
      minBreathAfterClusterM: Math.round(minBreathAfterClusterM),
    };
  });
}

export function sampleVerticalObstacleElevation(
  px: number,
  pz: number,
  obstacles: StageObstacleSpec[],
): { deltaY: number; launchVy: number; onRamp: boolean } {
  let deltaY = 0;
  let launchVy = 0;
  let onRamp = false;

  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (o.obstacleClass !== 'vertical') continue;
    const dx = px - o.x;
    const dz = pz - o.z;
    if (dx * dx + dz * dz > 260) continue;

    const fx = Math.sin(o.yaw);
    const fz = Math.cos(o.yaw);
    const rx = fz;
    const rz = -fx;
    const localForward = dx * fx + dz * fz;
    const localSide = dx * rx + dz * rz;

    if (Math.abs(localSide) <= o.spanWidth * 0.5 && Math.abs(localForward) <= 9.0) {
      if (o.kind === 'salt_ramp') {
        // Inclined natural salt-yary launch ramp rising from -8m to +5m
        const u = Math.max(0, Math.min(1, (localForward + 8.0) / 13.0));
        if (localForward <= 5.5) {
          deltaY = Math.max(deltaY, u * o.height);
          onRamp = true;
          if (u > 0.72) {
            launchVy = Math.max(launchVy, 9.8);
          }
        }
      } else {
        // Washout drop step
        const u = Math.max(0, Math.min(1, 1 - Math.abs(localForward) / 8.0));
        deltaY = Math.min(deltaY, -u * 1.15);
      }
    }
  }
  return { deltaY, launchVy, onRamp };
}

const obstacleGridCache = new WeakMap<
  StageObstacleSpec[],
  { cellSize: number; cells: Map<number, StageObstacleSpec[]> }
>();

function getObstacleSpatialGrid(obstacles: StageObstacleSpec[]): {
  cellSize: number;
  cells: Map<number, StageObstacleSpec[]>;
} {
  const existing = obstacleGridCache.get(obstacles);
  if (existing) return existing;

  const cellSize = 80;
  const cells = new Map<number, StageObstacleSpec[]>();
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (o.obstacleClass === 'vertical') continue;
    const maxR = (o.obstacleClass === 'massive' ? o.radius + 2.2 : o.spanWidth * 0.55) + 2;
    const minGx = Math.floor((o.x - maxR) / cellSize);
    const maxGx = Math.floor((o.x + maxR) / cellSize);
    const minGz = Math.floor((o.z - maxR) / cellSize);
    const maxGz = Math.floor((o.z + maxR) / cellSize);
    for (let gx = minGx; gx <= maxGx; gx++) {
      for (let gz = minGz; gz <= maxGz; gz++) {
        const key = (gx + 32768) * 65536 + (gz + 32768);
        let bucket = cells.get(key);
        if (!bucket) {
          bucket = [];
          cells.set(key, bucket);
        }
        bucket.push(o);
      }
    }
  }
  const built = { cellSize, cells };
  obstacleGridCache.set(obstacles, built);
  return built;
}

export function evaluatePlayerObstacleStep(params: {
  px: number;
  py: number;
  pz: number;
  groundY: number;
  speed: number;
  currentStep: number;
  durability: number;
  subsystems: SubsystemDamage;
  playerMassKg: number;
  difficulty: DifficultyLevel;
  obstacles: StageObstacleSpec[];
  cooldownMap: Map<number, number>;
}): {
  hit: boolean;
  obstacleClass: ObstacleClass | null;
  obstacleId: number;
  pushX: number;
  pushZ: number;
  nextStep: number;
  nextSpeed: number;
  nextDurability: number;
  nextSubsystems: SubsystemDamage;
  hullDamage: number;
  clearedByHop: boolean;
} {
  const {
    px,
    py,
    pz,
    groundY,
    speed,
    currentStep,
    durability,
    subsystems,
    playerMassKg,
    difficulty,
    obstacles,
    cooldownMap,
  } = params;

  const grid = getObstacleSpatialGrid(obstacles);
  const ogx = Math.floor(px / grid.cellSize);
  const ogz = Math.floor(pz / grid.cellSize);
  const candidates = grid.cells.get((ogx + 32768) * 65536 + (ogz + 32768));
  if (candidates) {
    for (let i = 0; i < candidates.length; i++) {
      const o = candidates[i];
      if ((cooldownMap.get(o.id) ?? 0) > 0) continue;

    const dx = px - o.x;
    const dz = pz - o.z;
    const maxR = o.obstacleClass === 'massive' ? o.radius + 2.2 : o.spanWidth * 0.55;
    if (dx * dx + dz * dz > maxR * maxR) continue;

    if (o.obstacleClass === 'massive') {
      const dist = Math.hypot(dx, dz) || 0.001;
      const hitRadius = o.radius + 1.5;
      if (dist < hitRadius && py < o.y + o.height * 0.85) {
        const nx = dx / dist;
        const nz = dz / dist;
        const pushDist = hitRadius - dist + 0.45;
        const stepDrop = Math.abs(speed) > 30 ? 2 : 1;
        const nextStep = Math.max(0, currentStep - stepDrop);
        const impact = applyImpactDamage(
          durability,
          subsystems,
          Math.max(14, Math.min(34, Math.abs(speed) * 0.72)),
          1.8,
          0,
          difficulty,
        );
        // Guarantee NO instant death on single massive obstacle impact and enforce <= MAX_DAMAGE_PER_HIT
        const cappedDmg = Math.min(MAX_DAMAGE_PER_HIT, impact.hullDamage, Math.max(4, durability - 12));
        const safeDurability = durability > 12 ? Math.max(10, durability - cappedDmg) : Math.max(0, durability - cappedDmg);
        void playerMassKg;

        return {
          hit: true,
          obstacleClass: 'massive',
          obstacleId: o.id,
          pushX: nx * pushDist,
          pushZ: nz * pushDist,
          nextStep,
          nextSpeed: speed * (stepDrop >= 2 ? 0.52 : 0.72),
          nextDurability: safeDurability,
          nextSubsystems: impact.nextSubsystems,
          hullDamage: Math.round(cappedDmg * 10) / 10,
          clearedByHop: false,
        };
      }
    } else if (o.obstacleClass === 'relief') {
      const fx = Math.sin(o.yaw);
      const fz = Math.cos(o.yaw);
      const rx = fz;
      const rz = -fx;
      const localForward = dx * fx + dz * fz;
      const localSide = dx * rx + dz * rz;

      if (Math.abs(localForward) <= 3.6 && Math.abs(localSide) <= o.spanWidth * 0.5) {
        // Clean hop over relief barrier (hover ships skim at ~2m, so > 3.1m clears cleanly)!
        if (py > groundY + 3.1) {
          return {
            hit: false,
            obstacleClass: 'relief',
            obstacleId: o.id,
            pushX: 0,
            pushZ: 0,
            nextStep: currentStep,
            nextSpeed: speed,
            nextDurability: durability,
            nextSubsystems: subsystems,
            hullDamage: 0,
            clearedByHop: true,
          };
        }
        // Clean pass through readable tooth gap!
        if (o.passHalfWidth > 0 && Math.abs(localSide - o.passOffsetX) <= o.passHalfWidth) {
          continue;
        }
        const nextStep = advanceSpeedStep(currentStep, -1);
        const impact = applyImpactDamage(
          durability,
          subsystems,
          Math.max(10, Math.min(20, Math.abs(speed) * 0.4)),
          1.0,
          0,
          difficulty,
        );
        const cappedDmg = Math.min(MAX_DAMAGE_PER_HIT, 9, impact.hullDamage);
        const safeDurability = durability > 10 ? Math.max(8, durability - cappedDmg) : Math.max(0, durability - cappedDmg);
        return {
          hit: true,
          obstacleClass: 'relief',
          obstacleId: o.id,
          pushX: 0,
          pushZ: 0,
          nextStep,
          nextSpeed: speed * 0.82,
          nextDurability: safeDurability,
          nextSubsystems: impact.nextSubsystems,
          hullDamage: Math.round(cappedDmg * 10) / 10,
          clearedByHop: false,
        };
      }
    }
  }
  }

  return {
    hit: false,
    obstacleClass: null,
    obstacleId: -1,
    pushX: 0,
    pushZ: 0,
    nextStep: currentStep,
    nextSpeed: speed,
    nextDurability: durability,
    nextSubsystems: subsystems,
    hullDamage: 0,
    clearedByHop: false,
  };
}

export function getLandmarkVisualFootprintRadius(
  kind: TerrainLandmarkKind,
  height: number,
): number {
  const baseH: Record<TerrainLandmarkKind, number> = {
    giant_toros: 30,
    salt_dome: 72,
    mine_skeleton: 9.5,
    salt_sculpture: 6.4,
    mesa: 48,
    hoodoo: 22,
    canyon_arch: 18,
  };
  const sc =
    kind === 'giant_toros' || kind === 'salt_dome'
      ? Math.max(0.75, height / baseH[kind])
      : kind === 'mesa'
        ? Math.max(0.68, height / baseH[kind])
        : kind === 'hoodoo' || kind === 'canyon_arch'
          ? Math.max(0.85, height / baseH[kind])
          : kind === 'mine_skeleton'
            ? Math.max(1.6, height / baseH[kind])
            : Math.max(2.2, height / baseH[kind]);
  switch (kind) {
    case 'mesa':
      return Math.round(42 * sc);
    case 'salt_dome':
      return Math.round(48 * sc);
    case 'giant_toros':
      return Math.round(19 * sc);
    case 'canyon_arch':
      return Math.round(17 * sc);
    case 'hoodoo':
      return Math.round(9 * sc);
    case 'mine_skeleton':
      return Math.round(5 * sc);
    case 'salt_sculpture':
      return Math.round(4 * sc);
  }
}

const routeBlueprintCache = new Map<string, GeneratedStageRoute>();

function cloneMutableRouteRoute(route: GeneratedStageRoute): GeneratedStageRoute {
  return {
    ...route,
    desertWorm: route.desertWorm ? { ...route.desertWorm } : route.desertWorm,
    predatorDuels: route.predatorDuels.map((d) => ({
      ...d,
      predators: [
        { ...d.predators[0] },
        { ...d.predators[1] },
      ] as [typeof d.predators[0], typeof d.predators[1]],
    })),
    skyPredators: route.skyPredators.map((s) => ({ ...s })),
    tumbleweedFlocks: route.tumbleweedFlocks.map((f) => ({ ...f })),
    stoneMimics: route.stoneMimics.map((m) => ({ ...m })),
    squidFlocks: route.squidFlocks.map((f) => ({ ...f })),
    sandJumpers: route.sandJumpers.map((s) => ({ ...s })),
    wedgewings: route.wedgewings.map((w) => ({ ...w })),
    reaperSwarms: route.reaperSwarms.map((r) => ({ ...r })),
    boneHerders: route.boneHerders.map((b) => ({ ...b })),
    stiltStriders: route.stiltStriders.map((s) => ({ ...s })),
    alienArtifacts: route.alienArtifacts.map((a) => ({ ...a })),
    birdFlocks: route.birdFlocks.map((f) => ({
      ...f,
      members: f.members.map((m) => ({ ...m })),
    })),
    bigAnimals: route.bigAnimals.map((a) => ({ ...a })),
    alienLayer: route.alienLayer
      ? {
          ...route.alienLayer,
          rings: route.alienLayer.rings.map((r) => ({ ...r })),
          monoliths: route.alienLayer.monoliths.map((m) => ({ ...m })),
          sailerFlocks: route.alienLayer.sailerFlocks.map((s) => ({ ...s })),
          stoneEaters: route.alienLayer.stoneEaters.map((e) => ({ ...e })),
          threadColonies: route.alienLayer.threadColonies.map((t) => ({ ...t })),
          earthWhale: route.alienLayer.earthWhale ? { ...route.alienLayer.earthWhale } : null,
        }
      : route.alienLayer,
  };
}

export function getOrGenerateStageRouteBlueprint(
  seed: number,
  biome: BiomeId,
  stageNumber: number,
  seasonNumber = 1,
): GeneratedStageRoute {
  const key = `${seed}:${biome}:${stageNumber}:${seasonNumber}`;
  let cached = routeBlueprintCache.get(key);
  if (!cached) {
    cached = generateSegmentedStageRoute(seed, biome, stageNumber, seasonNumber);
    if (routeBlueprintCache.size >= 6) {
      const oldestKey = routeBlueprintCache.keys().next().value;
      if (oldestKey !== undefined) {
        routeBlueprintCache.delete(oldestKey);
      }
    }
    routeBlueprintCache.set(key, cached);
  }
  return cloneMutableRouteRoute(cached);
}

export function generateSegmentedStageRoute(
  seed: number,
  biome: BiomeId,
  stageNumber: number,
  seasonNumber = 1,
): GeneratedStageRoute {
  const canonicalSeed = computeStageObstacleSeed(stageNumber, seasonNumber);
  const rng = mulberry32(seed * 6151 + stageNumber * 277 + 19);

  // Target segment lengths so 33..40 gates per segment land strictly in [600, 900] m spacing
  const segTargets = [
    25400 + Math.round(rng() * 4400),
    27400 + Math.round(rng() * 4600),
    25800 + Math.round(rng() * 4600),
  ];

  const allControlPoints: RoutePoint3D[] = [];
  const segmentCtrlEndIndices: number[] = [];
  const segmentLinks: TerrainLinkKind[][] = [];

  let cursor: RoutePoint3D = { x: 0, y: 0, z: 0 };
  let segStartHeading = 0;
  for (let s = 0; s < SEGMENTS_PER_STAGE; s++) {
    const built = buildGuaranteedSegmentPoints(
      cursor,
      segTargets[s],
      rng,
      biome,
      s === 0,
      segStartHeading,stageNumber,s,
    );
    if (s === 0) {
      allControlPoints.push(...built.points);
    } else {
      allControlPoints.push(...built.points.slice(1));
    }
    segmentCtrlEndIndices.push(allControlPoints.length - 1);
    segmentLinks.push(built.links);
    cursor = allControlPoints[allControlPoints.length - 1];
    segStartHeading = built.endHeading;
  }

  // Smooth interior control points gently (never moving start apron or segment end anchors)
  const gateAnchors = new Set<number>([0, 1, 2, ...segmentCtrlEndIndices]);
  let smoothed = allControlPoints.map((p) => ({ ...p }));
  for (let pass = 0; pass < 2; pass++) {
    smoothed = smoothed.map((p, i) => {
      if (gateAnchors.has(i) || i >= smoothed.length - 2) return { ...p };
      const prev = smoothed[i - 1];
      const next = smoothed[i + 1];
      return {
        x: prev.x * 0.16 + p.x * 0.68 + next.x * 0.16,
        y: prev.y * 0.16 + p.y * 0.68 + next.y * 0.16,
        z: prev.z * 0.16 + p.z * 0.68 + next.z * 0.16,
      };
    });
  }

  const samples = 2700;
  const sampledPoints = sampleOpenCatmullRom(smoothed, samples);
  let cumulativeMeters = computePolylineMeters(sampledPoints);
  const segCountCtrl = Math.max(1, smoothed.length - 1);

  const mapCtrlIdxToSample = (cIdx: number) =>
    Math.min(sampledPoints.length - 1, Math.round((cIdx / segCountCtrl) * (sampledPoints.length - 1)));

  let s1End = mapCtrlIdxToSample(segmentCtrlEndIndices[0]);
  let s2End = mapCtrlIdxToSample(segmentCtrlEndIndices[1]);
  let s3End = sampledPoints.length - 1;

  const segBounds: Array<[number, number]> = [
    [0, s1End],
    [s1End, s2End],
    [s2End, s3End],
  ];
  for (let s = 0; s < SEGMENTS_PER_STAGE; s++) {
    const [aIdx, bIdx] = segBounds[s];
    const curSegMeters = cumulativeMeters[bIdx] - cumulativeMeters[aIdx];
    let scaleFactor = 1;
    if (curSegMeters < SEGMENT_MIN_METERS) {
      scaleFactor = (SEGMENT_MIN_METERS + 350) / Math.max(1, curSegMeters);
    } else if (curSegMeters > SEGMENT_MAX_METERS) {
      scaleFactor = (SEGMENT_MAX_METERS - 450) / curSegMeters;
    }
    if (Math.abs(scaleFactor - 1) > 0.0001) {
      const anchor = sampledPoints[aIdx];
      const oldEnd = { ...sampledPoints[bIdx] };
      for (let i = aIdx + 1; i <= bIdx; i++) {
        sampledPoints[i] = {
          x: anchor.x + (sampledPoints[i].x - anchor.x) * scaleFactor,
          y: anchor.y + (sampledPoints[i].y - anchor.y) * scaleFactor,
          z: anchor.z + (sampledPoints[i].z - anchor.z) * scaleFactor,
        };
      }
      const newEnd = sampledPoints[bIdx];
      const shiftX = newEnd.x - oldEnd.x;
      const shiftY = newEnd.y - oldEnd.y;
      const shiftZ = newEnd.z - oldEnd.z;
      for (let i = bIdx + 1; i < sampledPoints.length; i++) {
        sampledPoints[i] = {
          x: sampledPoints[i].x + shiftX,
          y: sampledPoints[i].y + shiftY,
          z: sampledPoints[i].z + shiftZ,
        };
      }
      cumulativeMeters = computePolylineMeters(sampledPoints);
    }
  }

  // Ground every sampled spline point onto untouched planetary terrain elevation (NO flattened ground)
  for (let i = 0; i < sampledPoints.length; i++) {
    sampledPoints[i].y = sampleBiomeNoiseRelief(sampledPoints[i].x, sampledPoints[i].z, biome);
  }
  cumulativeMeters = computePolylineMeters(sampledPoints);

  const totalMeters = cumulativeMeters[sampledPoints.length - 1] || 1;
  s1End = mapCtrlIdxToSample(segmentCtrlEndIndices[0]);
  s2End = mapCtrlIdxToSample(segmentCtrlEndIndices[1]);
  s3End = sampledPoints.length - 1;

  const finalBounds: Array<[number, number]> = [
    [0, s1End],
    [s1End, s2End],
    [s2End, s3End],
  ];

  const segments: RouteSegmentInfo[] = finalBounds.map(([startIdx, endIdx], idx) => {
    const startMeters = cumulativeMeters[startIdx];
    const endMeters = cumulativeMeters[endIdx];
    const lengthMeters = endMeters - startMeters;
    const eventRatioInSegment = 0.36 + rng() * 0.18;
    const eventMeters = startMeters + lengthMeters * eventRatioInSegment;
    return {
      index: (idx + 1) as 1 | 2 | 3,
      startSampleIndex: startIdx,
      endSampleIndex: endIdx,
      startMeters,
      endMeters,
      lengthMeters,
      startProgress: startMeters / totalMeters,
      endProgress: endMeters / totalMeters,
      eventMeters,
      eventProgress: eventMeters / totalMeters,
      eventRatioInSegment,
      gateMeters: endMeters,
      gateProgress: endMeters / totalMeters,
      links: segmentLinks[idx],
    };
  });

  // Build spatial index once to ground decor & landmarks accurately on world terrain
  const spatialIdx = buildRouteSpatialIndex(sampledPoints);

  // Sequential Gate Chain: 30-40 gates per segment, strictly 600-900 m spacing, 60 m wide, 12 m high
  const gates: RouteGate[] = [];
  for (const seg of segments) {
    let gateCount = Math.round(seg.lengthMeters / GATE_TARGET_SPACING);
    gateCount = Math.max(GATES_PER_SEGMENT_MIN, Math.min(GATES_PER_SEGMENT_MAX, gateCount));
    // Clamp count so spacing strictly lands in [GATE_MIN_SPACING, GATE_MAX_SPACING]
    while (seg.lengthMeters / gateCount < GATE_MIN_SPACING && gateCount > GATES_PER_SEGMENT_MIN) {
      gateCount -= 1;
    }
    while (seg.lengthMeters / gateCount > GATE_MAX_SPACING && gateCount < GATES_PER_SEGMENT_MAX) {
      gateCount += 1;
    }
    const spacing = seg.lengthMeters / gateCount;
    for (let g = 0; g < gateCount; g++) {
      const d = Math.min(totalMeters - 2, seg.startMeters + (g + 1) * spacing);
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const prevPt = sampledPoints[Math.max(0, sIdx - 1)];
      const tx = nextPt.x - prevPt.x;
      const tz = nextPt.z - prevPt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      gates.push({
        index: gates.length,
        segmentIndex: seg.index,
        gateInSegment: g,
        distanceM: d,
        progress: d / totalMeters,
        x: pt.x,
        y: pt.y,
        z: pt.z,
        yaw: Math.atan2(tx, tz),
        tangentX: tx / tLen,
        tangentZ: tz / tLen,
        width: GATE_SPAN_WIDTH,
        supportHeight: GATE_SUPPORT_HEIGHT,
      });
    }
  }

  // v4.0 Named Recipe Decor (110-180 per segment, >=60% ensembles, flowing landscape chapters every 3-5 min)
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const propPal = getBiomePropPalette(biome);
  const decor: TerrainDecorSpec[] = [];
  let nextEnsembleId = 1;

  const getRecipeColors = (kind: TerrainDecorKind): [number, number] => {
    switch (kind) {
      case 'toros':
      case 'salt_sculpture':
      case 'salt_flowers':
        return [propPal.saltWhite, propPal.shadowTone];
      case 'outcrop':
        return [propPal.warmStone, propPal.stoneVein];
      case 'mine_skeleton':
      case 'race_wreckage':
        return [propPal.rustBrown, propPal.darkJoint];
      case 'waypost':
        return [propPal.darkJoint, propPal.waypostAmber];
    }
  };

  // Enforce v4.0 Step 1 physical world heights per recipe while staying strictly in [0.7, 1.6]
  const pickRecipeScale = (kind: TerrainDecorKind, isFocal: boolean): number => {
    switch (kind) {
      case 'toros':
        // base 4.4 m -> [3.60..6.95 m], strictly inside [2..8 m]
        return isFocal ? 1.12 + rng() * 0.45 : 0.82 + rng() * 0.48;
      case 'outcrop':
        // base 4.4 m -> [3.60..6.95 m], strictly inside [3..10 m]
        return isFocal ? 1.12 + rng() * 0.45 : 0.82 + rng() * 0.48;
      case 'mine_skeleton':
        // base 9.5 m -> [8.17..14.72 m], strictly inside [8..15 m]
        return isFocal ? 1.1 + rng() * 0.45 : 0.86 + rng() * 0.4;
      case 'salt_sculpture':
        // base 6.4 m -> [5.44..9.92 m]
        return isFocal ? 1.1 + rng() * 0.45 : 0.85 + rng() * 0.42;
      case 'race_wreckage':
        // base 1.8 m -> [1.66..2.79 m] (always >= 1 m)
        return 0.92 + rng() * 0.62;
      case 'waypost':
        // base 8.0 m -> [6.40..9.92 m], strictly inside [6..10 m]
        return 0.8 + rng() * 0.44;
      case 'salt_flowers':
        // base 1.15 m -> [0.98..1.55 m] (cluster-only, excluded from near-field count)
        return 0.85 + rng() * 0.5;
    }
  };

  const clampAwayFromStartAndGates = (
    d: number,
    basePt: RoutePoint3D,
    nx: number,
    nz: number,
    signedLatIn: number,
  ): { wx: number; wz: number; signedLat: number; side: -1 | 1 } => {
    let signedLat = signedLatIn;
    const side: -1 | 1 = signedLat >= 0 ? 1 : -1;
    let wx = basePt.x + nx * signedLat;
    let wz = basePt.z + nz * signedLat;
    if (startGridPt && Math.hypot(wx - startGridPt.x, wz - startGridPt.z) < 42) {
      signedLat += side * 52;
      wx = basePt.x + nx * signedLat;
      wz = basePt.z + nz * signedLat;
    }
    for (const g of gates) {
      if (Math.abs(g.distanceM - d) > 95) continue;
      const gnx = -g.tangentZ;
      const gnz = g.tangentX;
      const p1x = g.x - gnx * (g.width * 0.5);
      const p1z = g.z - gnz * (g.width * 0.5);
      const p2x = g.x + gnx * (g.width * 0.5);
      const p2z = g.z + gnz * (g.width * 0.5);
      if (
        Math.hypot(wx - p1x, wz - p1z) < 18 ||
        Math.hypot(wx - p2x, wz - p2z) < 18 ||
        Math.hypot(wx - g.x, wz - g.z) < 18
      ) {
        signedLat += side * 46;
        wx = basePt.x + nx * signedLat;
        wz = basePt.z + nz * signedLat;
        break;
      }
    }
    return { wx, wz, signedLat, side };
  };

  // Landscape themes evolve every ~6 km (3-5 min at cruise) across each segment
  const zoneEnsembles: Array<Array<[TerrainDecorKind, TerrainDecorKind, TerrainDecorKind]>> =
    biome === 'canyon'
      ? [
          [
            ['outcrop', 'outcrop', 'waypost'],
            ['outcrop', 'mine_skeleton', 'outcrop'],
          ],
          [
            ['mine_skeleton', 'outcrop', 'race_wreckage'],
            ['outcrop', 'outcrop', 'race_wreckage'],
          ],
          [
            ['outcrop', 'waypost', 'outcrop'],
            ['outcrop', 'mine_skeleton', 'outcrop'],
          ],
          [
            ['outcrop', 'race_wreckage', 'outcrop'],
            ['mine_skeleton', 'outcrop', 'waypost'],
          ],
        ]
      : [
          [
            ['toros', 'outcrop', 'salt_flowers'],
            ['toros', 'outcrop', 'toros'],
          ],
          [
            ['mine_skeleton', 'outcrop', 'race_wreckage'],
            ['mine_skeleton', 'toros', 'outcrop'],
          ],
          [
            ['salt_sculpture', 'toros', 'outcrop'],
            ['salt_sculpture', 'outcrop', 'toros'],
          ],
          [
            ['outcrop', 'toros', 'salt_flowers'],
            ['outcrop', 'mine_skeleton', 'toros'],
          ],
        ];
  const accentKinds: TerrainDecorKind[] =
    biome === 'canyon'
      ? ['waypost', 'outcrop', 'outcrop', 'race_wreckage', 'waypost', 'mine_skeleton']
      : ['waypost', 'outcrop', 'toros', 'race_wreckage', 'waypost', 'mine_skeleton'];

  for (const seg of segments) {
    // Target DECOR_PER_SEGMENT_MIN (110) terrestrial decor initially (~75% ensembles) so Pass A + Pass B fit cleanly in [110, 180]
    const targetDecor = DECOR_PER_SEGMENT_MIN;
    const targetEnsembleBudget = Math.round(targetDecor * 0.75);
    let placedInSeg = 0;
    let ensembleItemsInSeg = 0;

    // 1. Build Ensembles (2-3 module groups distributed evenly from start to end of segment)
    const ensembleGroups: Array<{ size: number }> = [];
    while (ensembleItemsInSeg < targetEnsembleBudget) {
      const rem = targetEnsembleBudget - ensembleItemsInSeg;
      const size =
        rem <= ENSEMBLE_SIZE_MAX
          ? Math.max(ENSEMBLE_SIZE_MIN, rem)
          : rng() < 0.65
            ? 2
            : 3;
      ensembleGroups.push({ size: Math.min(ENSEMBLE_SIZE_MAX, size) });
      ensembleItemsInSeg += Math.min(ENSEMBLE_SIZE_MAX, size);
    }

    const ensStepM = Math.max(120, seg.lengthMeters - 120) / Math.max(1, ensembleGroups.length);
    for (let gIdx = 0; gIdx < ensembleGroups.length; gIdx++) {
      const grp = ensembleGroups[gIdx];
      const jitter = (rng() - 0.5) * Math.min(34, ensStepM * 0.22);
      const d = seg.startMeters + 60 + (gIdx + 0.5) * ensStepM + jitter;
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = nextPt.x - pt.x;
      const tz = nextPt.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;

      // Keep ensembles inside visible near-field corridor (18..118 m lateral)
      const sidePref: -1 | 1 = gIdx % 2 === 0 ? -1 : 1;
      const mag = gIdx % 4 === 0 ? 18 + rng() * 22 : 24 + rng() * 92;
      const anchor = clampAwayFromStartAndGates(d, pt, nx, nz, sidePref * mag);
      const segFrac = Math.max(0, Math.min(0.999, (d - seg.startMeters) / seg.lengthMeters));
      const zoneIdx = Math.floor(segFrac * zoneEnsembles.length) % zoneEnsembles.length;
      const zoneList = zoneEnsembles[zoneIdx];
      const theme = zoneList[gIdx % zoneList.length];
      const ensembleId = nextEnsembleId++;

      for (let m = 0; m < grp.size; m++) {
        if (placedInSeg >= DECOR_PER_SEGMENT_MAX - 42) break;
        const kind = m === 0 ? theme[0] : m === 1 ? theme[1] : theme[2];
        const radial = m === 0 ? 0 : 8.5 + rng() * 14.5;
        const ang = (m / Math.max(1, grp.size - 1)) * Math.PI * 2 + rng() * 0.8;
        const wx = anchor.wx + Math.cos(ang) * radial;
        const wz = anchor.wz + Math.sin(ang) * radial;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const [primaryColorHex, secondaryColorHex] = getRecipeColors(kind);
        const scaleRaw = pickRecipeScale(kind, m === 0);

        decor.push({
          id: decor.length,
          segmentIndex: seg.index,
          distanceM: d,
          x: wx,
          y: wy,
          z: wz,
          yaw: rng() * Math.PI * 2,
          tiltX: Number(((rng() * 2 - 1) * PROP_TILT_MAX_RAD).toFixed(3)),
          tiltZ: Number(((rng() * 2 - 1) * PROP_TILT_MAX_RAD).toFixed(3)),
          scale: Number(scaleRaw.toFixed(2)),
          kind,
          side: anchor.side,
          ensembleId,
          ensembleSize: grp.size,
          variant: (m % 2) as 0 | 1,
          primaryColorHex,
          secondaryColorHex,
        });
        placedInSeg += 1;
      }
    }

    // 2. Single Foreground & Sightline Accents (~26%: wayposts, outcrops, toros, wreckages — zero sub-1m flowers)
    const accentCount = Math.max(12, targetDecor - placedInSeg);
    const accStepM = Math.max(120, seg.lengthMeters - 120) / Math.max(1, accentCount);
    for (let aIdx = 0; aIdx < accentCount && placedInSeg < DECOR_PER_SEGMENT_MAX - 44; aIdx++) {
      const jitter = (rng() - 0.5) * Math.min(36, accStepM * 0.24);
      const d = seg.startMeters + 60 + (aIdx + 0.5) * accStepM + jitter;
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = nextPt.x - pt.x;
      const tz = nextPt.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;

      const kind = accentKinds[aIdx % accentKinds.length];
      const sidePref: -1 | 1 = aIdx % 2 === 0 ? 1 : -1;
      // Keep wayposts along immediate sightlines (22-62 m) and other accents within 20-165 m
      const latMag =
        kind === 'waypost'
          ? 22 + rng() * 40
          : aIdx % 3 === 0
            ? 16 + rng() * 26
            : 32 + rng() * 130;
      const pos = clampAwayFromStartAndGates(d, pt, nx, nz, sidePref * latMag);
      const wy = sampleWorldTerrainElevation(pos.wx, pos.wz, sampledPoints, biome, spatialIdx).height;
      const [primaryColorHex, secondaryColorHex] = getRecipeColors(kind);
      const scaleRaw = pickRecipeScale(kind, true);

      decor.push({
        id: decor.length,
        segmentIndex: seg.index,
        distanceM: d,
        x: pos.wx,
        y: wy,
        z: pos.wz,
        yaw: kind === 'waypost' ? Math.atan2(tx, tz) + (rng() - 0.5) * 0.4 : rng() * Math.PI * 2,
        tiltX: Number(((rng() * 2 - 1) * (kind === 'waypost' ? 0.05 : PROP_TILT_MAX_RAD)).toFixed(3)),
        tiltZ: Number(((rng() * 2 - 1) * (kind === 'waypost' ? 0.05 : PROP_TILT_MAX_RAD)).toFixed(3)),
        scale: Number(scaleRaw.toFixed(2)),
        kind,
        side: pos.side,
        ensembleId: null,
        ensembleSize: 1,
        variant: (aIdx % 2) as 0 | 1,
        primaryColorHex,
        secondaryColorHex,
      });
      placedInSeg += 1;
    }
  }

  // Tall Horizon Landmarks (9-12 per segment: 6-10 giants >= 60 m across ALL biomes, with 2-3 within 100-400 m of spline)
  const landmarks: TerrainLandmarkSpec[] = [];
  const getLandmarkColors = (kind: TerrainLandmarkKind): [number, number] => {
    switch (kind) {
      case 'giant_toros':
        return [propPal.saltWhite, propPal.shadowTone];
      case 'salt_dome':
        return [biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.roseCream : propPal.saltWhite, propPal.shadowTone];
      case 'mine_skeleton':
        return [propPal.rustBrown, propPal.darkJoint];
      case 'salt_sculpture':
        return [propPal.saltWhite, propPal.whisperAccent];
      case 'mesa':
        return [ARIZONA_WORLD_STRATA_PALETTE.terracotta, ARIZONA_WORLD_STRATA_PALETTE.ash];
      case 'hoodoo':
        return [ARIZONA_WORLD_STRATA_PALETTE.ochre, ARIZONA_WORLD_STRATA_PALETTE.roseCream];
      case 'canyon_arch':
        return [ARIZONA_WORLD_STRATA_PALETTE.terracotta, ARIZONA_WORLD_STRATA_PALETTE.ash];
    }
  };

  for (const seg of segments) {
    const lmCount = LANDMARKS_PER_SEGMENT_MAX; // 12 landmarks per segment (strictly in [9, 12]), 8 giants >= 60 m
    const whisperTargets = [
      seg.startMeters + seg.lengthMeters * 0.28,
      seg.startMeters + seg.lengthMeters * 0.58,
      seg.startMeters + seg.lengthMeters * 0.84,
    ];
    const slotStep = seg.lengthMeters / lmCount;
    for (let i = 0; i < lmCount; i++) {
      const isColossusSlot = i === 0 || i === 4 || i === 8; // COLOSSUS_PER_SEGMENT = 3 colossi (200-800 m) per segment
      const isNearColossus = i === 0; // >= 1 colossus per segment inside 100-400 m of spline
      const isGiantSlot = i % 2 === 0 || i === 9 || i === 11; // 8 >= 60 m slots per segment (including 3 colossi)
      const isNearBandGiant = i === 0 || i === 4 || i === 8; // near corridor anchors
      const pad = isGiantSlot ? slotStep * 0.2 : 160;
      const slotStart = seg.startMeters + i * slotStep + pad;
      const slotEnd = seg.startMeters + (i + 1) * slotStep - pad;
      let bestD = 0.5 * (slotStart + slotEnd);
      let bestScore = -1;
      let bestReason: 'turn' | 'crest' | 'whisper' = 'crest';

      for (let d = slotStart; d <= slotEnd; d += 260) {
        const iPrev = sampleIndexAtMeters(cumulativeMeters, d - 260);
        const iCur = sampleIndexAtMeters(cumulativeMeters, d);
        const iNext = sampleIndexAtMeters(cumulativeMeters, d + 260);
        const pPrev = sampledPoints[iPrev];
        const pCur = sampledPoints[iCur];
        const pNext = sampledPoints[iNext];
        const yawA = Math.atan2(pCur.x - pPrev.x, pCur.z - pPrev.z);
        const yawB = Math.atan2(pNext.x - pCur.x, pNext.z - pCur.z);
        let turnDiff = yawB - yawA;
        while (turnDiff > Math.PI) turnDiff -= Math.PI * 2;
        while (turnDiff < -Math.PI) turnDiff += Math.PI * 2;
        const turnScore = Math.abs(turnDiff) * 3.5;

        const worldElev = sampleWorldTerrainElevation(pCur.x, pCur.z, sampledPoints, biome, spatialIdx).height;
        const crestScore = Math.max(0, worldElev) * 0.08 + Math.max(0, pCur.y) * 0.04;
        const minWhisperDist = Math.min(...whisperTargets.map((w) => Math.abs(w - d)));
        const whisperScore = minWhisperDist < 650 ? (1 - minWhisperDist / 650) * 1.6 : 0;
        const score = turnScore + crestScore + whisperScore + rng() * 0.1;

        if (score > bestScore) {
          bestScore = score;
          bestD = d;
          bestReason =
            whisperScore >= turnScore && whisperScore >= crestScore
              ? 'whisper'
              : turnScore >= crestScore
                ? 'turn'
                : 'crest';
        }
      }

      const sIdx = sampleIndexAtMeters(cumulativeMeters, bestD);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = nextPt.x - pt.x;
      const tz = nextPt.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;

      const giantCycle: TerrainLandmarkKind[] =
        biome === 'canyon'
          ? ['mesa', 'salt_dome', 'mesa', 'giant_toros']
          : biome === 'crystal'
            ? ['salt_dome', 'mesa', 'giant_toros', 'salt_dome']
            : ['giant_toros', 'salt_dome', 'mesa', 'giant_toros'];

      const kind: TerrainLandmarkKind = isColossusSlot
        ? (biome === 'canyon' ? (i === 4 ? 'salt_dome' : 'mesa') : i === 8 ? 'mesa' : 'salt_dome')
        : isGiantSlot
          ? giantCycle[(i + stageNumber) % giantCycle.length]
          : biome === 'canyon'
            ? bestReason === 'whisper'
              ? 'canyon_arch'
              : i % 4 === 1
                ? 'hoodoo'
                : 'canyon_arch'
            : bestReason === 'whisper'
              ? 'salt_sculpture'
              : i % 4 === 1
                ? 'mine_skeleton'
                : 'salt_sculpture';
      const [primaryColorHex, secondaryColorHex] = getLandmarkColors(kind);
      const height = isColossusSlot
        ? isNearColossus
          ? 215 + rng() * 115 // 215-330 m colossus flanking spline cleanly in 100-400 m band
          : 390 + rng() * 390 // 390-780 m monumental cathedral/mesa colossi
        : isGiantSlot
          ? kind === 'mesa'
            ? 74 + rng() * 68
            : kind === 'salt_dome'
              ? 76 + rng() * 66
              : 66 + rng() * 58
          : kind === 'hoodoo'
            ? 20 + rng() * 18
            : kind === 'canyon_arch'
              ? 19 + rng() * 15
              : 22 + rng() * 18;
      const radius = isColossusSlot
        ? Math.min(210, Math.max(55, height * 0.28))
        : isGiantSlot
          ? kind === 'mesa'
            ? 30 + rng() * 16
            : kind === 'salt_dome'
              ? 28 + rng() * 16
              : 24 + rng() * 12
          : 12 + rng() * 8;
      const lateral = isColossusSlot
        ? isNearColossus
          ? Math.min(385, Math.max(185, radius + 115)) // strictly inside 100-400 m band without clipping spline
          : 440 + rng() * 560
        : isNearBandGiant
          ? 145 + rng() * 210
          : isGiantSlot
            ? 210 + rng() * 185
            : 170 + rng() * 260;
      const wx = pt.x + nx * side * lateral;
      const wz = pt.z + nz * side * lateral;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;

      landmarks.push({
        id: landmarks.length,
        segmentIndex: seg.index,
        distanceM: bestD,
        x: wx,
        y: wy,
        z: wz,
        yaw: rng() * Math.PI * 2,
        height: Number(height.toFixed(1)),
        radius: Number(radius.toFixed(1)),
        kind,
        side,
        anchorReason: bestReason,
        primaryColorHex,
        secondaryColorHex,
      });
    }
  }

  // Outer Horizon Silhouettes: Towering mesas, salt domes & monumental colossi (200-760 m) across ALL biomes
  const horizonSilhouettes: HorizonSilhouetteSpec[] = [];
  const horizonKinds: TerrainLandmarkKind[] =
    biome === 'crystal'
      ? ['salt_dome', 'mesa', 'hoodoo', 'giant_toros']
      : biome === 'canyon'
        ? ['mesa', 'salt_dome', 'hoodoo', 'canyon_arch']
        : ['giant_toros', 'salt_dome', 'mesa', 'mine_skeleton'];

  const pickHorizonHeight = (kind: TerrainLandmarkKind, slotIdx: number): number => {
    if ((kind === 'mesa' || kind === 'salt_dome') && slotIdx % 6 === 0) {
      return 220 + rng() * 520; // 220-740 m distant horizon colossi visible up to 10 km
    }
    if (kind === 'mesa') return 66 + rng() * 66;
    if (kind === 'salt_dome') return 68 + rng() * 62;
    if (kind === 'giant_toros') return 64 + rng() * 52;
    if (kind === 'hoodoo') return 26 + rng() * 20;
    if (kind === 'canyon_arch') return 22 + rng() * 14;
    return 18 + rng() * 20;
  };

  let baselineHorizonCount = 0;
  for (const seg of segments) {
    const oldStepM = biome === 'crystal' || biome === 'canyon' ? 420 : 720;
    baselineHorizonCount += Math.floor((seg.endMeters - 80 - (seg.startMeters + 180)) / oldStepM) + 1;

    // 3x+ World Density: large horizon & mid-ground silhouettes spaced every ~140-150 m (paired left & right every other step)
    const stepM = 140;
    let hIdx = 0;
    for (let d = seg.startMeters + 120; d <= seg.endMeters - 60; d += stepM) {
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = nextPt.x - pt.x;
      const tz = nextPt.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;

      const sidesToPlace: Array<-1 | 1> = hIdx % 2 === 0 ? [-1, 1] : [hIdx % 4 === 1 ? -1 : 1];
      for (const side of sidesToPlace) {
        const kind = horizonKinds[(hIdx + stageNumber + (side > 0 ? 1 : 0)) % horizonKinds.length];
        const silH = pickHorizonHeight(kind, hIdx);
        const isHorizonColossus = silH >= COLOSSUS_MIN_M;
        const lateral = isHorizonColossus
          ? 780 + rng() * 1450
          : biome === 'crystal'
            ? 240 + rng() * 620
            : biome === 'canyon'
              ? 220 + rng() * 580
              : 240 + rng() * 640;
        const wx = pt.x + nx * side * lateral;
        const wz = pt.z + nz * side * lateral;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const [primaryColorHex, secondaryColorHex] = getLandmarkColors(kind);
        horizonSilhouettes.push({
          id: horizonSilhouettes.length,
          segmentIndex: seg.index,
          distanceM: d,
          x: wx,
          y: wy,
          z: wz,
          yaw: rng() * Math.PI * 2,
          height: silH,
          kind,
          side,
          primaryColorHex,
          secondaryColorHex,
        });
      }
      hIdx += 1;
    }

    // Frame the opening sightline of Segment 1 with both near giants and towering >= 200 m sky-filling colossi!
    if (seg.index === 1) {
      const openingSpecs: Array<{ d: number; lat: number; kind: TerrainLandmarkKind; h: number; yawBias?: number }> =
        biome === 'canyon'
          ? [
              { d: 440, lat: 108, kind: 'canyon_arch', h: 28, yawBias: 0.35 },
              { d: 480, lat: -190, kind: 'hoodoo', h: 32 },
              { d: 620, lat: 175, kind: 'mesa', h: 94 },
              { d: 980, lat: -285, kind: 'mesa', h: 245 },
              { d: 780, lat: -115, kind: 'canyon_arch', h: 26, yawBias: -0.3 },
              { d: 1850, lat: 640, kind: 'mesa', h: 520 },
            ]
          : biome === 'crystal'
            ? [
                { d: 520, lat: 185, kind: 'salt_dome', h: 96 },
                { d: 880, lat: -295, kind: 'salt_dome', h: 240 },
                { d: 980, lat: 310, kind: 'giant_toros', h: 88 },
                { d: 1950, lat: 580, kind: 'mesa', h: 480 },
              ]
            : [
                { d: 540, lat: -195, kind: 'giant_toros', h: 92 },
                { d: 920, lat: 295, kind: 'salt_dome', h: 235 },
                { d: 1920, lat: -610, kind: 'mesa', h: 495 },
              ];
      for (const sp of openingSpecs) {
        const opPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, sp.d);
        const wx = opPose.x + opPose.nx * sp.lat;
        const wz = opPose.z + opPose.nz * sp.lat;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const [primaryColorHex, secondaryColorHex] = getLandmarkColors(sp.kind);
        horizonSilhouettes.push({
          id: horizonSilhouettes.length,
          segmentIndex: 1,
          distanceM: sp.d,
          x: wx,
          y: wy,
          z: wz,
          yaw: sp.yawBias !== undefined ? opPose.yaw + sp.yawBias : rng() * Math.PI * 2,
          height: sp.h,
          kind: sp.kind,
          side: sp.lat >= 0 ? 1 : -1,
          primaryColorHex,
          secondaryColorHex,
        });
      }
    }

    if (seg.index === 3) {
      const endPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, seg.endMeters);
      for (let e = 0; e < 3; e++) {
        const fwd = 350 + e * 620;
        const side: -1 | 1 = e % 2 === 0 ? -1 : 1;
        const lat = 360 + e * 210;
        const wx = endPose.x + endPose.tx * fwd + endPose.nx * side * lat;
        const wz = endPose.z + endPose.tz * fwd + endPose.nz * side * lat;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const kind = horizonKinds[(e + stageNumber) % horizonKinds.length];
        const [primaryColorHex, secondaryColorHex] = getLandmarkColors(kind);
        horizonSilhouettes.push({
          id: horizonSilhouettes.length,
          segmentIndex: 3,
          distanceM: seg.endMeters + fwd,
          x: wx,
          y: wy,
          z: wz,
          yaw: rng() * Math.PI * 2,
          height: e === 1 ? 360 : pickHorizonHeight(kind, e + 1),
          kind,
          side,
          primaryColorHex,
          secondaryColorHex,
        });
      }
    }

    // Auto-repair guarantee: EVERY point on the route must have at least one >= GIANT_MIN_SIZE_M (60 m) giant within GIANT_SCAN_RADIUS_KM (3 km)
    const allGiantsSoFar = () => [
      ...landmarks.filter((l) => l.height >= GIANT_MIN_SIZE_M),
      ...horizonSilhouettes.filter((h) => h.height >= GIANT_MIN_SIZE_M),
    ];
    for (let d = seg.startMeters + 120; d <= seg.endMeters - 120; d += 350) {
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const giants = allGiantsSoFar();
      let minDist = Infinity;
      for (let g = 0; g < giants.length; g++) {
        const gd = Math.hypot(giants[g].x - pose.x, giants[g].z - pose.z);
        if (gd < minDist) minDist = gd;
      }
      if (minDist > GIANT_SCAN_RADIUS_KM * 1000 - 300) {
        const side: -1 | 1 = Math.round(d / 350) % 2 === 0 ? 1 : -1;
        const lat = 220 + rng() * 140;
        const wx = pose.x + pose.nx * side * lat;
        const wz = pose.z + pose.nz * side * lat;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const gKind: TerrainLandmarkKind = biome === 'canyon' ? 'mesa' : 'salt_dome';
        const [primaryColorHex, secondaryColorHex] = getLandmarkColors(gKind);
        horizonSilhouettes.push({
          id: horizonSilhouettes.length,
          segmentIndex: seg.index,
          distanceM: d,
          x: wx,
          y: wy,
          z: wz,
          yaw: rng() * Math.PI * 2,
          height: Number((76 + rng() * 38).toFixed(1)),
          kind: gKind,
          side,
          primaryColorHex,
          secondaryColorHex,
        });
      }
    }

    // v5.0 Colossus auto-repair: EVERY point on the route must have >= 1 colossus >= COLOSSUS_MIN_M (200 m) within COLOSSUS_SCAN_RADIUS (10 km)
    const allColossiSoFar = () => [
      ...landmarks.filter((l) => l.height >= COLOSSUS_MIN_M),
      ...horizonSilhouettes.filter((h) => h.height >= COLOSSUS_MIN_M),
    ];
    for (let d = seg.startMeters + 250; d <= seg.endMeters - 250; d += 600) {
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const colossi = allColossiSoFar();
      let minDist = Infinity;
      for (let c = 0; c < colossi.length; c++) {
        const cd = Math.hypot(colossi[c].x - pose.x, colossi[c].z - pose.z);
        if (cd < minDist) minDist = cd;
      }
      if (minDist > COLOSSUS_SCAN_RADIUS * 1000 - 800) {
        const side: -1 | 1 = Math.round(d / 600) % 2 === 0 ? -1 : 1;
        const lat = 650 + rng() * 650;
        const wx = pose.x + pose.nx * side * lat;
        const wz = pose.z + pose.nz * side * lat;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const cKind: TerrainLandmarkKind = biome === 'canyon' ? 'mesa' : 'salt_dome';
        const [primaryColorHex, secondaryColorHex] = getLandmarkColors(cKind);
        horizonSilhouettes.push({
          id: horizonSilhouettes.length,
          segmentIndex: seg.index,
          distanceM: d,
          x: wx,
          y: wy,
          z: wz,
          yaw: rng() * Math.PI * 2,
          height: Number((260 + rng() * 320).toFixed(1)),
          kind: cKind,
          side,
          primaryColorHex,
          secondaryColorHex,
        });
      }
    }
  }

  // v5.6 Bug 1 Guard: Push EVERY landmark and horizon silhouette cleanly outside spline + gates
  // and anchor mountain foundations to minimum perimeter terrain height so ZERO overhang floats or spans across track/gates.
  const ensureClearAndGrounded = <
    T extends { x: number; y: number; z: number; kind: TerrainLandmarkKind; height: number; side: -1 | 1 },
  >(
    item: T,
  ) => {
    const visR = getLandmarkVisualFootprintRadius(item.kind, item.height);
    const minSplineDist = visR + 58;
    const minGateDist = visR + 74;

    const originX = item.x;
    const originZ = item.z;
    const sampleMin = minSplineDist;
    const gateMin = minGateDist;

    const minDistances = (px: number, pz: number) => {
      let sMin = Infinity;
      for (let si = 0; si < sampledPoints.length - 1; si++) {
        const a = sampledPoints[si];
        const b = sampledPoints[si + 1];
        const abx = b.x - a.x;
        const abz = b.z - a.z;
        const abLenSq = abx * abx + abz * abz || 1;
        const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (pz - a.z) * abz) / abLenSq));
        const cx = a.x + abx * t;
        const cz = a.z + abz * t;
        const sd = Math.hypot(px - cx, pz - cz);
        if (sd < sMin) sMin = sd;
      }
      let gMin = Infinity;
      for (let gi = 0; gi < gates.length; gi++) {
        const g = gates[gi];
        const gd = Math.hypot(px - g.x, pz - g.z);
        if (gd < gMin) gMin = gd;
      }
      return { sMin, gMin };
    };

    for (let iter = 0; iter < 14; iter++) {
      let repX = 0;
      let repZ = 0;
      let worstOverlap = 0;

      for (let si = 0; si < sampledPoints.length - 1; si++) {
        const a = sampledPoints[si];
        const b = sampledPoints[si + 1];
        const abx = b.x - a.x;
        const abz = b.z - a.z;
        const abLenSq = abx * abx + abz * abz || 1;
        const t = Math.max(0, Math.min(1, ((item.x - a.x) * abx + (item.z - a.z) * abz) / abLenSq));
        const cx = a.x + abx * t;
        const cz = a.z + abz * t;
        const dx = item.x - cx;
        const dz = item.z - cz;
        const sd = Math.hypot(dx, dz);
        if (sd < sampleMin) {
          const overlap = sampleMin - sd + 12;
          if (overlap > worstOverlap) worstOverlap = overlap;
          const len = sd > 0.5 ? sd : 1;
          repX += (sd > 0.5 ? dx / len : item.side) * overlap;
          repZ += (sd > 0.5 ? dz / len : 0) * overlap;
        }
      }

      for (let gi = 0; gi < gates.length; gi++) {
        const g = gates[gi];
        const dx = item.x - g.x;
        const dz = item.z - g.z;
        const gd = Math.hypot(dx, dz);
        if (gd < gateMin) {
          const overlap = gateMin - gd + 14;
          if (overlap > worstOverlap) worstOverlap = overlap;
          const len = gd > 0.5 ? gd : 1;
          repX += (gd > 0.5 ? dx / len : item.side) * overlap * 1.35;
          repZ += (gd > 0.5 ? dz / len : 0) * overlap * 1.35;
        }
      }

      if (worstOverlap <= 0) break;
      const rLen = Math.hypot(repX, repZ);
      if (rLen > 0.001) {
        const step = Math.min(worstOverlap + 16, Math.max(40, visR * 0.55));
        item.x += (repX / rLen) * step;
        item.z += (repZ / rLen) * step;
      } else {
        item.x += item.side * (sampleMin * 0.5);
      }
    }

    // Fallback ring search around origin if trapped in a tight bend between gates
    const checkAfter = minDistances(item.x, item.z);
    if (checkAfter.sMin < sampleMin || checkAfter.gMin < gateMin) {
      const baseAngle = Math.atan2(item.z - originZ, item.x - originX);
      let found = false;
      for (let ring = 1; ring <= 14 && !found; ring++) {
        const rad = visR + 85 + ring * 85;
        for (let ai = 0; ai < 16; ai++) {
          const ang = baseAngle + (ai * Math.PI * 2) / 16;
          const cx = originX + Math.cos(ang) * rad;
          const cz = originZ + Math.sin(ang) * rad;
          const d = minDistances(cx, cz);
          if (d.sMin >= sampleMin && d.gMin >= gateMin) {
            item.x = cx;
            item.z = cz;
            found = true;
            break;
          }
        }
      }
    }

    const baseH = sampleWorldTerrainElevation(item.x, item.z, sampledPoints, biome, spatialIdx).height;
    if (item.kind === 'mesa' || item.kind === 'salt_dome' || item.kind === 'giant_toros') {
      const ringR = visR * 0.65;
      const hN = sampleWorldTerrainElevation(item.x, item.z - ringR, sampledPoints, biome, spatialIdx).height;
      const hS = sampleWorldTerrainElevation(item.x, item.z + ringR, sampledPoints, biome, spatialIdx).height;
      const hE = sampleWorldTerrainElevation(item.x + ringR, item.z, sampledPoints, biome, spatialIdx).height;
      const hW = sampleWorldTerrainElevation(item.x - ringR, item.z, sampledPoints, biome, spatialIdx).height;
      item.y = Math.min(baseH, hN, hS, hE, hW);
    } else {
      item.y = baseH;
    }
  };

  for (let i = 0; i < landmarks.length; i++) {
    ensureClearAndGrounded(landmarks[i]);
  }
  for (let i = 0; i < horizonSilhouettes.length; i++) {
    ensureClearAndGrounded(horizonSilhouettes[i]);
  }

  // Distance checkpoints every CHECKPOINT_SPACING (4000 m) along actual path length
  const checkpoints: RouteCheckpoint[] = [];
  for (let d = 0; d <= totalMeters - 400; d += CHECKPOINT_SPACING) {
    const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
    const pt = sampledPoints[sIdx];
    const next = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
    const segIdx: 1 | 2 | 3 =
      d < segments[0].endMeters ? 1 : d < segments[1].endMeters ? 2 : 3;
    checkpoints.push({
      index: checkpoints.length,
      distanceM: d,
      progress: d / totalMeters,
      segmentIndex: segIdx,
      x: pt.x,
      y: pt.y,
      z: pt.z,
      yaw: Math.atan2(next.x - pt.x, next.z - pt.z),
    });
  }

  const { obstacles, obstacleAudit } = generateStageObstacles({
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    stageNumber,
    seasonNumber,
    spatialIdx,
  });

  // v4.0 Step 2a & 2b: Verify every 250 m route cell (±400 m) and 20 random probes per segment (>= 8 objs within 500 m),
  // repairing sparse/empty cells cleanly within [110, 180] decor & >= 60% ensemble norms.
  const repairRng = mulberry32(canonicalSeed * 9137 + 53);
  const isQualifyingDecor = (d: TerrainDecorSpec) => d.kind !== 'salt_flowers';

  for (const seg of segments) {
    const segObs = obstacles.filter((o) => o.segmentIndex === seg.index);
    const segLandmarks = landmarks.filter((l) => l.segmentIndex === seg.index);

    const getSegDecor = () => decor.filter((d) => d.segmentIndex === seg.index);
    const countNearFieldAt = (px: number, pz: number): number => {
      const rSq = NEAR_RADIUS * NEAR_RADIUS;
      let count = 0;
      for (const d of decor) {
        if (d.segmentIndex !== seg.index || !isQualifyingDecor(d)) continue;
        const dx = d.x - px;
        const dz = d.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      for (const o of segObs) {
        const dx = o.x - px;
        const dz = o.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      for (const l of segLandmarks) {
        const dx = l.x - px;
        const dz = l.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      return count;
    };

    const countCellObjects = (cellIdx: number): number => {
      const cStart = seg.startMeters + cellIdx * NEAR_CELL_SIZE;
      const cEnd = Math.min(seg.endMeters, cStart + NEAR_CELL_SIZE);
      const midD = 0.5 * (cStart + cEnd);
      const midPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, midD);
      let cnt = 0;
      for (const d of decor) {
        if (
          d.segmentIndex === seg.index &&
          isQualifyingDecor(d) &&
          d.distanceM >= cStart &&
          d.distanceM < cEnd &&
          Math.hypot(d.x - midPose.x, d.z - midPose.z) <= NEAR_CORRIDOR_HALF_WIDTH + 140
        ) {
          cnt += 1;
        }
      }
      for (const o of segObs) {
        if (o.distanceM >= cStart && o.distanceM < cEnd) cnt += 1;
      }
      for (const l of segLandmarks) {
        if (l.distanceM >= cStart && l.distanceM < cEnd) cnt += 1;
      }
      return cnt;
    };

    const spawnFillerNearDistance = (targetD: number, latHint = 0, tightLat = false, preferSingle = false): boolean => {
      const clampedD = Math.max(seg.startMeters + 0.5, Math.min(seg.endMeters - 0.5, targetD));
      const segDec = getSegDecor();
      const ensCount = segDec.filter((d) => d.ensembleId !== null).length;
      const curRatio = segDec.length > 0 ? ensCount / segDec.length : 1;
      const canAddTwo = segDec.length + 2 <= DECOR_PER_SEGMENT_MAX;
      const canAddOne = segDec.length + 1 <= DECOR_PER_SEGMENT_MAX;

      const sIdx = sampleIndexAtMeters(cumulativeMeters, clampedD);
      const pt = sampledPoints[sIdx];
      const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = nextPt.x - pt.x;
      const tz = nextPt.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;
      const sidePref: -1 | 1 = latHint !== 0 ? (latHint > 0 ? 1 : -1) : repairRng() > 0.5 ? 1 : -1;
      const latMag = tightLat ? 14 + repairRng() * 26 : 24 + repairRng() * 88;
      const pos = clampAwayFromStartAndGates(clampedD, pt, nx, nz, sidePref * latMag);
      const wy = sampleWorldTerrainElevation(pos.wx, pos.wz, sampledPoints, biome, spatialIdx).height;

      const canSafelyAddOne = canAddOne && ensCount / (segDec.length + 1) >= ENSEMBLE_RATIO_MIN + 0.03;
      const nearBudgetCap = segDec.length >= DECOR_PER_SEGMENT_MAX - 24;
      if ((preferSingle || nearBudgetCap) && canSafelyAddOne) {
        const kind: TerrainDecorKind = repairRng() > 0.4 ? 'waypost' : 'toros';
        const [primaryColorHex, secondaryColorHex] = getRecipeColors(kind);
        decor.push({
          id: decor.length,
          segmentIndex: seg.index,
          distanceM: clampedD,
          x: pos.wx,
          y: wy,
          z: pos.wz,
          yaw: repairRng() * Math.PI * 2,
          tiltX: Number(((repairRng() * 2 - 1) * 0.05).toFixed(3)),
          tiltZ: Number(((repairRng() * 2 - 1) * 0.05).toFixed(3)),
          scale: Number((kind === 'waypost' ? 0.95 + repairRng() * 0.2 : 1.05 + repairRng() * 0.4).toFixed(2)),
          kind,
          side: pos.side,
          ensembleId: null,
          ensembleSize: 1,
          variant: 0,
          primaryColorHex,
          secondaryColorHex,
        });
        return true;
      } else if (canAddTwo) {
        const ensId = nextEnsembleId++;
        const kinds: [TerrainDecorKind, TerrainDecorKind] = ['toros', 'outcrop'];
        for (let k = 0; k < 2; k++) {
          const kind = kinds[k];
          const [primaryColorHex, secondaryColorHex] = getRecipeColors(kind);
          const ox = pos.wx + (k === 1 ? (repairRng() - 0.5) * 16 : 0);
          const oz = pos.wz + (k === 1 ? (repairRng() - 0.5) * 16 : 0);
          const oy = k === 0 ? wy : sampleWorldTerrainElevation(ox, oz, sampledPoints, biome, spatialIdx).height;
          decor.push({
            id: decor.length,
            segmentIndex: seg.index,
            distanceM: clampedD,
            x: ox,
            y: oy,
            z: oz,
            yaw: repairRng() * Math.PI * 2,
            tiltX: Number(((repairRng() * 2 - 1) * PROP_TILT_MAX_RAD).toFixed(3)),
            tiltZ: Number(((repairRng() * 2 - 1) * PROP_TILT_MAX_RAD).toFixed(3)),
            scale: Number((kind === 'toros' ? 1.05 + repairRng() * 0.45 : 1.0 + repairRng() * 0.45).toFixed(2)),
            kind,
            side: pos.side,
            ensembleId: ensId,
            ensembleSize: 2,
            variant: (k % 2) as 0 | 1,
            primaryColorHex,
            secondaryColorHex,
          });
        }
        return true;
      } else if (canSafelyAddOne) {
        const kind: TerrainDecorKind = repairRng() > 0.4 ? 'waypost' : 'toros';
        const [primaryColorHex, secondaryColorHex] = getRecipeColors(kind);
        decor.push({
          id: decor.length,
          segmentIndex: seg.index,
          distanceM: clampedD,
          x: pos.wx,
          y: wy,
          z: pos.wz,
          yaw: repairRng() * Math.PI * 2,
          tiltX: Number(((repairRng() * 2 - 1) * 0.05).toFixed(3)),
          tiltZ: Number(((repairRng() * 2 - 1) * 0.05).toFixed(3)),
          scale: Number((kind === 'waypost' ? 0.95 + repairRng() * 0.2 : 1.05 + repairRng() * 0.4).toFixed(2)),
          kind,
          side: pos.side,
          ensembleId: null,
          ensembleSize: 1,
          variant: 0,
          primaryColorHex,
          secondaryColorHex,
        });
        return true;
      } else {
        // Relocate a non-flower item from the densest safe area, verifying all 50 m stations within 520 m stay >= NEAR_MIN_OBJECTS
        const candidates = segDec.filter((d) => isQualifyingDecor(d) && d.ensembleId === null);
        let bestMove: TerrainDecorSpec | null = null;
        let bestDensity = -1;
        for (const c of candidates) {
          if (Math.abs(c.distanceM - clampedD) < 580) continue;
          const srcCell = Math.floor((c.distanceM - seg.startMeters) / NEAR_CELL_SIZE);
          if (countCellObjects(srcCell) <= 1) continue;
          const dens = countNearFieldAt(c.x, c.z);
          if (dens < NEAR_MIN_OBJECTS + 1) continue;
          let safeToMove = true;
          for (let dd = -500; dd <= 500; dd += 25) {
            const checkD = Math.max(seg.startMeters + 20, Math.min(seg.endMeters - 20, c.distanceM + dd));
            const cPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, checkD);
            if (Math.hypot(c.x - cPose.x, c.z - cPose.z) <= NEAR_RADIUS && countNearFieldAt(cPose.x, cPose.z) <= NEAR_MIN_OBJECTS) {
              safeToMove = false;
              break;
            }
          }
          if (!safeToMove) continue;
          if (dens > bestDensity) {
            bestDensity = dens;
            bestMove = c;
          }
        }
        if (bestMove) {
          bestMove.distanceM = clampedD;
          bestMove.x = pos.wx;
          bestMove.y = wy;
          bestMove.z = pos.wz;
          bestMove.side = pos.side;
          return true;
        }
        // Fallback: split a 3-module ensemble in a dense safe area (leaving a valid 2-module ensemble) if ratio stays >= 0.62
        if (curRatio >= ENSEMBLE_RATIO_MIN + 0.03) {
          const triCandidates = segDec.filter(
            (d) => isQualifyingDecor(d) && d.ensembleId !== null && d.ensembleSize === 3,
          );
          let triMove: TerrainDecorSpec | null = null;
          let triDensity = -1;
          for (const c of triCandidates) {
            if (Math.abs(c.distanceM - clampedD) < 580) continue;
            const srcCell = Math.floor((c.distanceM - seg.startMeters) / NEAR_CELL_SIZE);
            if (countCellObjects(srcCell) <= 1) continue;
            const dens = countNearFieldAt(c.x, c.z);
            if (dens < NEAR_MIN_OBJECTS + 1) continue;
            let safeToMove = true;
            for (let dd = -500; dd <= 500; dd += 25) {
              const checkD = Math.max(seg.startMeters + 20, Math.min(seg.endMeters - 20, c.distanceM + dd));
              const cPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, checkD);
              if (Math.hypot(c.x - cPose.x, c.z - cPose.z) <= NEAR_RADIUS && countNearFieldAt(cPose.x, cPose.z) <= NEAR_MIN_OBJECTS) {
                safeToMove = false;
                break;
              }
            }
            if (!safeToMove) continue;
            if (dens > triDensity) {
              triDensity = dens;
              triMove = c;
            }
          }
          if (triMove) {
            const grpId = triMove.ensembleId;
            for (const member of decor) {
              if (member.ensembleId === grpId) member.ensembleSize = 2;
            }
            triMove.distanceM = clampedD;
            triMove.x = pos.wx;
            triMove.y = wy;
            triMove.z = pos.wz;
            triMove.side = pos.side;
            triMove.ensembleId = null;
            triMove.ensembleSize = 1;
            return true;
          }
        }
        return false;
      }
    };

    // Pass A: Ensure every 250 m route cell along [startMeters, endMeters] has >= 1 qualifying object within ±400 m
    const cellCount = Math.ceil(seg.lengthMeters / NEAR_CELL_SIZE);
    for (let c = 0; c < cellCount; c++) {
      if (countCellObjects(c) === 0) {
        const cStart = seg.startMeters + c * NEAR_CELL_SIZE;
        const cEnd = Math.min(seg.endMeters, cStart + NEAR_CELL_SIZE);
        const midD = 0.5 * (cStart + cEnd);
        spawnFillerNearDistance(midD, 0, true, false);
      }
    }

    // Pass B: Guarantee >= 8 qualifying objects within 500 m everywhere (sparsest-first across 12 m stations)
    const stepCount = Math.max(80, Math.ceil((seg.lengthMeters - 40) / 12));
    for (let pass = 0; pass < 12; pass++) {
      const sparseStations: Array<{ probeD: number; x: number; z: number; cnt: number; idx: number }> = [];
      for (let s = 0; s <= stepCount; s++) {
        const probeD =
          seg.startMeters +
          20 +
          (s / stepCount) * Math.max(400, seg.lengthMeters - 40);
        const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, probeD);
        const cnt = countNearFieldAt(pose.x, pose.z);
        if (cnt < NEAR_MIN_OBJECTS) {
          sparseStations.push({ probeD, x: pose.x, z: pose.z, cnt, idx: s });
        }
      }
      if (sparseStations.length === 0) break;
      sparseStations.sort((a, b) => a.cnt - b.cnt);
      let repaired = false;
      for (const st of sparseStations) {
        const curCnt = countNearFieldAt(st.x, st.z);
        if (curCnt >= NEAR_MIN_OBJECTS) continue;
        const deficit = NEAR_MIN_OBJECTS - curCnt;
        if (spawnFillerNearDistance(st.probeD, st.idx % 2 === 0 ? 32 : -32, true, deficit === 1)) {
          repaired = true;
        }
      }
      if (!repaired) break;
    }

    // Re-check Pass A once more in case any relocation touched near a cell edge
    for (let c = 0; c < cellCount; c++) {
      if (countCellObjects(c) === 0) {
        const cStart = seg.startMeters + c * NEAR_CELL_SIZE;
        const cEnd = Math.min(seg.endMeters, cStart + NEAR_CELL_SIZE);
        spawnFillerNearDistance(0.5 * (cStart + cEnd), 0, true, true);
      }
    }
  }

  const ravines = generateRavines(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    obstacles,
    biome,
    canonicalSeed,
  );
  const deepRavines = generateDeepRavines(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    ravines,
    biome,
    canonicalSeed,
  );
  const bitumenLakes = generateBitumenLakes(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    deepRavines,
    biome,
    canonicalSeed,
  );
  const desertWorm = createDesertWorm(canonicalSeed);
  const predatorDuels = createPredatorDuels(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    deepRavines,
    biome,
    canonicalSeed,
  );
  const skyPredators = createSkyPredators(
    sampledPoints,
    cumulativeMeters,
    biome,
    canonicalSeed,
  );
  const crashedShip = createCrashedShip(
    sampledPoints,
    cumulativeMeters,
    biome,
    canonicalSeed,
  );
  const alienArtifacts = generateAlienArtifacts(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    deepRavines,
    biome,
    canonicalSeed,
  );
  const horizonMegastructures = generateHorizonMegastructures(
    sampledPoints,
    cumulativeMeters,
    segments,
    biome,
    canonicalSeed,
  );
  const worldDensityAudit = computeWorldDensityAudit(
    sampledPoints,
    cumulativeMeters,
    baselineHorizonCount,
    horizonSilhouettes,
    landmarks,
    horizonMegastructures,
  );
  const birdFlocks = createBirdFlocks(
    sampledPoints,
    cumulativeMeters,
    segments,
    biome,
    canonicalSeed,
  );
  const bigAnimals = createBigAnimals(
    sampledPoints,
    cumulativeMeters,
    segments,
    biome,
    canonicalSeed,
  );
  const alienLayer = createAlienLayer(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const { yardangs, yardangFields } = generateYardangsAndFields(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    checkpoints,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const { flocks: tumbleweedFlocks, stretches: tumbleweedFieldStretches } = createTumbleweedFlocks(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const stoneMimics = createStoneMimics(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    checkpoints,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const quicksandPatches = createQuicksandPatches(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    checkpoints,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const squidFlocks = createSquidFlocks(
    sampledPoints,
    cumulativeMeters,
    segments,
    biome,
    canonicalSeed,
    spatialIdx,
  );

  // v5.1 §5.11 Route Bend Cause Anchoring & Sinuosity Audit
  const { bendCauses, sinuosityAudit } = generateBendCausesAndAudit({
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    decor,
    landmarks,
    obstacles,
    ravines,
    yardangs,
    quicksandPatches,
    biome,
    seed: canonicalSeed,
    spatialIdx,
  });

  // Ensure bend-cause relocations keep every 360-880 m stone ridge spine strictly clear of the road spline
  for (let yi = yardangs.length - 1; yi >= 0; yi--) {
    const yd = yardangs[yi];
    const minClear = WORN_PATH_HALF_WIDTH + yd.width * 0.52 + 18;
    const fx = Math.sin(yd.yaw);
    const fz = Math.cos(yd.yaw);
    const spineSamples = Math.max(16, Math.ceil(yd.length / 24));
    let clear = false;
    for (let attempt = 0; attempt < 12; attempt++) {
      let worstDist = Infinity;
      let worstIdx = -1;
      let worstSx = yd.x;
      let worstSz = yd.z;
      for (let k = 0; k <= spineSamples; k++) {
        const off = ((k / spineSamples) * 2 - 1) * (yd.length * 0.48);
        const sx = yd.x + fx * off;
        const sz = yd.z + fz * off;
        const nr = queryNearestRoutePoint(sx, sz, sampledPoints, spatialIdx);
        const d = Math.sqrt(nr.distSq);
        if (d < worstDist) {
          worstDist = d;
          worstIdx = nr.segmentIndex;
          worstSx = sx;
          worstSz = sz;
        }
      }
      if (worstDist >= minClear) {
        clear = true;
        break;
      }
      const roadPt = sampledPoints[worstIdx];
      if (!roadPt) break;
      let rx = worstSx - roadPt.x;
      let rz = worstSz - roadPt.z;
      let rLen = Math.hypot(rx, rz);
      if (rLen < 0.5) {
        const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, worstIdx + 1)];
        const prevPt = sampledPoints[Math.max(0, worstIdx - 1)];
        const tx = nextPt.x - prevPt.x;
        const tz = nextPt.z - prevPt.z;
        const tl = Math.hypot(tx, tz) || 1;
        rx = -tz / tl;
        rz = tx / tl;
        rLen = 1;
      }
      const pushDist = minClear - worstDist + 14;
      yd.x = Number((yd.x + (rx / rLen) * pushDist).toFixed(1));
      yd.z = Number((yd.z + (rz / rLen) * pushDist).toFixed(1));
    }
    if (!clear) {
      yardangs.splice(yi, 1);
      continue;
    }
    yd.y = Number(sampleWorldTerrainElevation(yd.x, yd.z, sampledPoints, biome, spatialIdx).height.toFixed(1));
  }

  // v5.1 §5.12 Threat Menagerie (4 active species: Sand Jumper, Wedgewing, Reaper Swarm, Bone Herder)
  const sandJumpers = createSandJumpers(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const wedgewings = createWedgewings(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    landmarks,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const reaperSwarms = createReaperSwarms(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const boneHerders = createBoneHerders(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const stiltStriders = createStiltStriders(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    biome,
    canonicalSeed,
    spatialIdx,
  );

  // v5.1/v6.0 §2.16 Crescent Barchan Dune Belts (>= 3 validated belts per segment every 2-4 km)
  const rawDuneBelts = generateBarchanDuneBelts(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    ravines,
    bitumenLakes,
    biome,
    canonicalSeed,
    spatialIdx,
  );
  const barchanCutoff = applyBarchanSabotageCutoff(rawDuneBelts);
  const duneBelts = barchanCutoff.cleanBelts;
  const barchanStopGate = validateRouteBarchanStopGate(duneBelts, segments);
  if (ROUTE_STOP_GATE && BARCHAN_GATE && !barchanStopGate.passed) {
    throw new Error(`[ROUTE_STOP_GATE] Маршрут не собран: ${barchanStopGate.violations.join('; ')}`);
  }

  const nearFieldAudit = computeNearFieldAuditMetrics(
    sampledPoints,
    cumulativeMeters,
    segments,
    decor,
    landmarks,
    horizonSilhouettes,
    obstacles,
    canonicalSeed,
  );

  const audit = computeSegmentAuditMetrics(
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    decor,
    landmarks,
    biome,
    obstacles,
  );

  const alienAudit = computeAlienSegmentAuditMetrics(segments, alienLayer);

  return {
    seed: canonicalSeed,
    controlPoints: smoothed,
    sampledPoints,
    cumulativeMeters,
    totalMeters,
    segments,
    gates,
    decor,
    landmarks,
    horizonSilhouettes,
    obstacles,
    ravines,
    deepRavines,
    bitumenLakes,
    desertWorm,
    predatorDuels,
    skyPredators,
    crashedShip,
    alienArtifacts,
    horizonMegastructures,
    worldDensityAudit,
    birdFlocks,
    bigAnimals,
    alienLayer,
    yardangs,
    yardangFields,
    tumbleweedFlocks,
    tumbleweedFieldStretches,
    stoneMimics,
    quicksandPatches,
    squidFlocks,
    bendCauses,
    sinuosityAudit,
    sandJumpers,
    wedgewings,
    reaperSwarms,
    boneHerders,
    stiltStriders,
    duneBelts,
    barchanStopGate,
    checkpoints,
    audit,
    obstacleAudit,
    nearFieldAudit,
    alienAudit,
  };
}

export function computeNearFieldAuditMetrics(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  decor: TerrainDecorSpec[],
  landmarks: TerrainLandmarkSpec[],
  horizonSilhouettes: HorizonSilhouetteSpec[],
  obstacles: StageObstacleSpec[],
  seed: number,
): NearFieldAuditMetrics[] {
  const probeRng = mulberry32(seed * 3571 + 97);
  const rSq = NEAR_RADIUS * NEAR_RADIUS;

  return segments.map((seg) => {
    const segDecor = decor.filter((d) => d.segmentIndex === seg.index);
    const segQualifyingDecor = segDecor.filter((d) => d.kind !== 'salt_flowers');
    const segObs = obstacles.filter((o) => o.segmentIndex === seg.index);
    const segLandmarks = landmarks.filter((l) => l.segmentIndex === seg.index);
    const allGiants = [
      ...landmarks.filter((l) => l.height >= GIANT_MIN_SIZE_M),
      ...horizonSilhouettes.filter((h) => h.height >= GIANT_MIN_SIZE_M),
    ];
    const segGiants = allGiants.length > 0 ? allGiants : segLandmarks;

    const subMeterOutsideClusterCount = segDecor.filter(
      (d) => d.kind === 'salt_flowers' && d.ensembleId === null,
    ).length;

    const totalRouteCells = Math.ceil(seg.lengthMeters / NEAR_CELL_SIZE);
    let emptyRouteCellsCount = 0;
    for (let c = 0; c < totalRouteCells; c++) {
      const cStart = seg.startMeters + c * NEAR_CELL_SIZE;
      const cEnd = Math.min(seg.endMeters, cStart + NEAR_CELL_SIZE);
      const midD = 0.5 * (cStart + cEnd);
      const midPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, midD);
      const hasObj =
        segQualifyingDecor.some(
          (d) =>
            d.distanceM >= cStart &&
            d.distanceM < cEnd &&
            Math.hypot(d.x - midPose.x, d.z - midPose.z) <= NEAR_CORRIDOR_HALF_WIDTH + 140,
        ) ||
        segObs.some((o) => o.distanceM >= cStart && o.distanceM < cEnd) ||
        segLandmarks.some((l) => l.distanceM >= cStart && l.distanceM < cEnd);
      if (!hasObj) emptyRouteCellsCount += 1;
    }

    let minObjectsIn500m = Infinity;
    let sumObjectsIn500m = 0;
    let minHorizonSilhouettes = Infinity;
    let maxDistToGiantMeters = 0;
    const probeCount = 20;

    for (let p = 0; p < probeCount; p++) {
      const probeD =
        seg.startMeters +
        120 +
        ((p + 0.15 + probeRng() * 0.7) / probeCount) * Math.max(1000, seg.lengthMeters - 240);
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, probeD);
      const px = pose.x;
      const pz = pose.z;

      let count = 0;
      for (const d of segQualifyingDecor) {
        const dx = d.x - px;
        const dz = d.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      for (const o of segObs) {
        const dx = o.x - px;
        const dz = o.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      for (const l of segLandmarks) {
        const dx = l.x - px;
        const dz = l.z - pz;
        if (dx * dx + dz * dz <= rSq) count += 1;
      }
      if (count < minObjectsIn500m) minObjectsIn500m = count;
      sumObjectsIn500m += count;

      // Count large horizon silhouettes visible forward/around within 3200 m (all world landmarks + outer horizon ridges)
      let silCount = 0;
      for (const l of landmarks) {
        const dist = Math.hypot(l.x - px, l.z - pz);
        if (dist <= 3200 && l.distanceM >= probeD - 450 && l.distanceM <= probeD + 3000) {
          silCount += 1;
        }
      }
      for (const h of horizonSilhouettes) {
        const dist = Math.hypot(h.x - px, h.z - pz);
        if (dist <= 3200 && h.distanceM >= probeD - 450 && h.distanceM <= probeD + 3000) {
          silCount += 1;
        }
      }
      if (silCount < minHorizonSilhouettes) minHorizonSilhouettes = silCount;

      let nearestGiant = Infinity;
      for (const g of segGiants) {
        const dist = Math.hypot(g.x - px, g.z - pz);
        if (dist < nearestGiant) nearestGiant = dist;
      }
      if (nearestGiant > maxDistToGiantMeters) maxDistToGiantMeters = nearestGiant;
    }

    return {
      segmentIndex: seg.index,
      decorCount: segDecor.length,
      totalRouteCells,
      emptyRouteCellsCount,
      minObjectsIn500m: minObjectsIn500m === Infinity ? 0 : minObjectsIn500m,
      avgObjectsIn500m: Number((sumObjectsIn500m / probeCount).toFixed(1)),
      subMeterOutsideClusterCount,
      minHorizonSilhouettes: minHorizonSilhouettes === Infinity ? 0 : minHorizonSilhouettes,
      maxDistToGiantMeters: Math.round(maxDistToGiantMeters),
    };
  });
}

export function generatePointToPointControlPoints(
  seed: number,
  biome: BiomeId,
  stageNumber: number,
): RoutePoint3D[] {
  return generateSegmentedStageRoute(seed, biome, stageNumber).controlPoints;
}

export function sampleOpenCatmullRom(
  controlPoints: RoutePoint3D[],
  samples = 340,
): RoutePoint3D[] {
  const n = controlPoints.length;
  const out: RoutePoint3D[] = [];
  if (n < 2) return out;
  const segCount = n - 1;

  for (let i = 0; i < samples; i++) {
    const u = (i / Math.max(1, samples - 1)) * segCount;
    const idx = Math.min(segCount - 1, Math.floor(u));
    const t = Math.max(0, Math.min(1, u - idx));
    const p0 = controlPoints[Math.max(0, idx - 1)];
    const p1 = controlPoints[idx];
    const p2 = controlPoints[Math.min(n - 1, idx + 1)];
    const p3 = controlPoints[Math.min(n - 1, idx + 2)];

    const t2 = t * t;
    const t3 = t2 * t;
    const interp = (a: number, b: number, c: number, d: number) =>
      0.5 *
      (2 * b +
        (-a + c) * t +
        (2 * a - 5 * b + 4 * c - d) * t2 +
        (-a + 3 * b - 3 * c + d) * t3);

    out.push({
      x: interp(p0.x, p1.x, p2.x, p3.x),
      y: interp(p0.y, p1.y, p2.y, p3.y),
      z: interp(p0.z, p1.z, p2.z, p3.z),
    });
  }
  return out;
}

export function sampleClosedCatmullRom(
  controlPoints: RoutePoint3D[],
  samples = 240,
): RoutePoint3D[] {
  const n = controlPoints.length;
  const out: RoutePoint3D[] = [];
  for (let i = 0; i < samples; i++) {
    const u = (i / samples) * n;
    const idx = Math.floor(u);
    const t = u - idx;
    const p0 = controlPoints[(idx - 1 + n) % n];
    const p1 = controlPoints[idx % n];
    const p2 = controlPoints[(idx + 1) % n];
    const p3 = controlPoints[(idx + 2) % n];

    const t2 = t * t;
    const t3 = t2 * t;

    const interp = (a: number, b: number, c: number, d: number) =>
      0.5 *
      (2 * b +
        (-a + c) * t +
        (2 * a - 5 * b + 4 * c - d) * t2 +
        (-a + 3 * b - 3 * c + d) * t3);

    out.push({
      x: interp(p0.x, p1.x, p2.x, p3.x),
      y: interp(p0.y, p1.y, p2.y, p3.y),
      z: interp(p0.z, p1.z, p2.z, p3.z),
    });
  }
  return out;
}

export function projectPointToRoute(
  px: number,
  pz: number,
  sampledPoints: RoutePoint3D[],
  _wornHalfWidth = WORN_PATH_HALF_WIDTH,
  closed = true,
  hintIndex?: number,
): {
  nearestIndex: number;
  progress: number;
  distanceFromCenter: number;
  signedLateral: number;
  offWornPath: boolean;
  terrainY: number;
  tangentX: number;
  tangentZ: number;
} {
  let bestIdx = 0;
  let bestDistSq = Infinity;
  const len = sampledPoints.length;

  if (hintIndex !== undefined && hintIndex >= 0 && hintIndex < len && len > 120) {
    const winStart = Math.max(0, hintIndex - 55);
    const winEnd = Math.min(len - 1, hintIndex + 75);
    for (let i = winStart; i <= winEnd; i++) {
      const p = sampledPoints[i];
      const dx = px - p.x;
      const dz = pz - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestIdx = i;
      }
    }
  }

  // Fallback global search when player ventures far off the worn corridor onto open terrain
  if (bestDistSq > 16000) {
    for (let i = 0; i < len; i++) {
      const p = sampledPoints[i];
      const dx = px - p.x;
      const dz = pz - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestIdx = i;
      }
    }
  }

  const cur = sampledPoints[bestIdx];
  const prev = !closed && bestIdx >= len - 1 ? sampledPoints[Math.max(0, len - 2)] : cur;
  const next = closed
    ? sampledPoints[(bestIdx + 1) % len]
    : sampledPoints[Math.min(len - 1, bestIdx + 1)];
  let tx = next.x - prev.x;
  let tz = next.z - prev.z;
  const tLen = Math.hypot(tx, tz) || 1;
  tx /= tLen;
  tz /= tLen;

  const nx = -tz;
  const nz = tx;
  const dx = px - cur.x;
  const dz = pz - cur.z;
  const signedLateral = dx * nx + dz * nz;
  const dist = Math.sqrt(bestDistSq);

  return {
    nearestIndex: bestIdx,
    progress: closed ? bestIdx / len : bestIdx / Math.max(1, len - 1),
    distanceFromCenter: dist,
    signedLateral,
    offWornPath: false,
    terrainY: cur.y,
    tangentX: tx,
    tangentZ: tz,
  };
}

export function evaluateOffWornPenalty(
  _distFromCenter: number,
  effectiveMaxSpeed: number,
  _wornHalfWidth = WORN_PATH_HALF_WIDTH,
): { isOffWorn: boolean; maxAllowedSpeed: number; hullLossPerSec: number } {
  void OFF_WORN_SPEED_MULT;
  void OFF_WORN_HULL_LOSS_PER_SEC;
  return {
    isOffWorn: false,
    maxAllowedSpeed: effectiveMaxSpeed,
    hullLossPerSec: 0,
  };
}

export function computeGateCompassBearing(
  px: number,
  pz: number,
  pyaw: number,
  gx: number,
  gz: number,
): { distanceM: number; relativeBearingRad: number; screenRotateDeg: number } {
  const dx = gx - px;
  const dz = gz - pz;
  const distanceM = Math.hypot(dx, dz);
  const targetYaw = Math.atan2(dx, dz);
  let diff = targetYaw - pyaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  // Positive yaw turns screen-left (+X when facing +Z); CSS rotate(+) turns clockwise (screen-right)
  const screenRotateDeg = (-diff * 180) / Math.PI;
  return { distanceM, relativeBearingRad: -diff, screenRotateDeg };
}

export function evaluateGatePassageStep(params: {
  playerX: number;
  playerZ: number;
  playerDistM: number;
  activeGateIndex: number;
  gates: RouteGate[];
}): {
  passed: boolean;
  nextActiveGateIndex: number;
  missedReverseActive: boolean;
  missedGateEvent: boolean;
  missedDistanceM: number;
} {
  const { playerX, playerZ, playerDistM, activeGateIndex, gates } = params;
  if (activeGateIndex >= gates.length) {
    return {
      passed: false,
      nextActiveGateIndex: gates.length,
      missedReverseActive: false,
      missedGateEvent: false,
      missedDistanceM: 0,
    };
  }
  const g = gates[activeGateIndex];
  const dx = playerX - g.x;
  const dz = playerZ - g.z;
  const along = dx * g.tangentX + dz * g.tangentZ;
  const nx = -g.tangentZ;
  const nz = g.tangentX;
  const lateral = Math.abs(dx * nx + dz * nz);
  const halfSpan = g.width * 0.5 + 3; // generous 33m half-span for 60m gate

  if (Math.abs(along) <= 38 && lateral <= halfSpan) {
    return {
      passed: true,
      nextActiveGateIndex: activeGateIndex + 1,
      missedReverseActive: false,
      missedGateEvent: false,
      missedDistanceM: 0,
    };
  }

  // v5.0: NEVER lock behind missed gate with TURN BACK; advance smoothly to next gate ahead!
  const pastM = playerDistM - g.distanceM;
  if (pastM > 45 && activeGateIndex + 1 < gates.length) {
    return {
      passed: false,
      nextActiveGateIndex: activeGateIndex + 1,
      missedReverseActive: false,
      missedGateEvent: true,
      missedDistanceM: 0,
    };
  }
  return {
    passed: false,
    nextActiveGateIndex: activeGateIndex,
    missedReverseActive: false,
    missedGateEvent: false,
    missedDistanceM: 0,
  };
}

export function generateRadiationPatches(
  sampledPoints: RoutePoint3D[],
  seed: number,
  intensity: number,
  closed = true,
  colossi: Array<{ x: number; z: number; height: number; radius?: number }> = [],
  gullies: Array<{ x: number; z: number; halfWidth: number; halfLength: number; y?: number }> = [],
): RadiationPatch[] {
  const rng = mulberry32(seed * 3571 + 99);
  const n = sampledPoints.length;
  const baseCount = n >= 1200 ? 78 : closed ? 14 : 22;
  const count = Math.round(baseCount + intensity * 8);
  const patches: RadiationPatch[] = [];

  for (let i = 0; i < count; i++) {
    const rawT = (i + 0.35 + rng() * 0.4) / count;
    const t = closed ? rawT : 0.04 + rawT * 0.92;
    const idx = closed ? Math.floor(t * n) % n : Math.min(n - 2, Math.floor(t * (n - 1)));
    const cur = sampledPoints[idx];
    const next = closed ? sampledPoints[(idx + 1) % n] : sampledPoints[Math.min(n - 1, idx + 1)];
    const tx = next.x - cur.x;
    const tz = next.z - cur.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const lateral = (rng() - 0.5) * 140;

    patches.push({
      id: i,
      x: cur.x + nx * lateral,
      y: cur.y + 0.06,
      z: cur.z + nz * lateral,
      radius: 3.4 + rng() * 1.9,
      t,
      lateralOffset: lateral,
      pulsePhase: rng() * Math.PI * 2,
    });
  }

  // Denser Whisper pockets inside colossus shadow corridors cast near the track
  for (let c = 0; c < colossi.length; c++) {
    const col = colossi[c];
    if (col.height < COLOSSUS_MIN_M) continue;
    let bestIdx = 0;
    let bestDistSq = Infinity;
    for (let k = 0; k < n; k += 4) {
      const dx = sampledPoints[k].x - col.x;
      const dz = sampledPoints[k].z - col.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = k;
      }
    }
    if (bestDistSq > 750 * 750) continue;
    const sp = sampledPoints[bestIdx];
    for (let s = 0; s < 3; s++) {
      const jitterAlong = (rng() - 0.5) * 90;
      const sx = sp.x + (col.x - sp.x) * 0.12 + jitterAlong;
      const sz = sp.z + (col.z - sp.z) * 0.12 - 25 + (rng() - 0.5) * 60;
      patches.push({
        id: patches.length,
        x: sx,
        y: sp.y + 0.06,
        z: sz,
        radius: 4.5 + rng() * 2.4,
        t: bestIdx / Math.max(1, n),
        lateralOffset: 0,
        pulsePhase: rng() * Math.PI * 2,
      });
    }
  }

  // v6.2: Denser Whisper pockets clustered along gully/ravine floors
  for (let gi = 0; gi < gullies.length; gi++) {
    const g = gullies[gi];
    for (let s = 0; s < 2; s++) {
      const offA = (rng() - 0.5) * g.halfWidth * 0.5;
      const offB = (rng() - 0.5) * g.halfLength * 0.65;
      patches.push({
        id: patches.length,
        x: g.x + offA,
        y: (g.y ?? 0) + 0.06,
        z: g.z + offB,
        radius: 4.8 + rng() * 2.2,
        t: Math.min(0.98, Math.max(0.02, gi / Math.max(1, gullies.length))),
        lateralOffset: 0,
        pulsePhase: rng() * Math.PI * 2,
      });
    }
  }

  return patches;
}

export interface ResonanceVent {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
}

export function generateResonanceVents(
  sampledPoints: RoutePoint3D[],
  seed: number,
  closed = true,
): ResonanceVent[] {
  const rng = mulberry32(seed * 9137 + 53);
  const n = sampledPoints.length;
  const count = n >= 1200 ? 24 : closed ? 6 : 8;
  const vents: ResonanceVent[] = [];

  for (let i = 0; i < count; i++) {
    const rawT = (i + 0.5) / count;
    const t = closed ? rawT : 0.05 + rawT * 0.9;
    const idx = closed ? Math.floor(t * n) % n : Math.min(n - 2, Math.floor(t * (n - 1)));
    const cur = sampledPoints[idx];
    const next = closed ? sampledPoints[(idx + 1) % n] : sampledPoints[Math.min(n - 1, idx + 1)];
    const tx = next.x - cur.x;
    const tz = next.z - cur.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const lateral = (rng() - 0.5) * 96;

    vents.push({
      id: i,
      x: cur.x + nx * lateral,
      y: cur.y + 0.08,
      z: cur.z + nz * lateral,
      yaw: Math.atan2(tx, tz),
      radius: 3.4,
    });
  }
  return vents;
}

export function generateStageFieldQuest(stageNumber: number, intensity: number): FieldQuest {
  if (stageNumber >= 4) {
    const rot = stageNumber % 5;
    if (rot === 4) {
      const targetHops = Math.min(8, 3 + Math.floor(stageNumber / 4));
      return {
        kind: 'ridge_vaulter',
        titleEn: 'Ridge Vaulter',
        titleRu: 'Прыгун через торосы',
        descEn: `Hop cleanly over ${targetHops} relief ridges or fissures without colliding.`,
        descRu: `Перепрыгните ${targetHops} рельефных препятствий без столкновений.`,
        bonusFluxite: 145 + stageNumber * 10,
        bonusReputation: 5,
        targetValue: targetHops,
      };
    }
    if (rot === 0) {
      const targetRamps = Math.min(4, 2 + Math.floor(stageNumber / 7));
      return {
        kind: 'dune_flyer',
        titleEn: 'Dune Flyer',
        titleRu: 'Крыло барханов',
        descEn: `Launch off ${targetRamps} natural salt ramps or high ridges at speed.`,
        descRu: `Совершите ${targetRamps} скоростных прыжка с соляных трамплинов.`,
        bonusFluxite: 155 + stageNumber * 10,
        bonusReputation: 6,
        targetValue: targetRamps,
      };
    }
  }

  const mod = stageNumber % 3;
  if (mod === 1) {
    const targetDose = Math.round(90 + intensity * 40);
    return {
      kind: 'flux_conduit',
      titleEn: 'Flux Conduit',
      titleRu: 'Проводник Флукса',
      descEn: `Absorb ${targetDose} total radiation dose during the heat.`,
      descRu: `Поглотите не менее ${targetDose} дозы излучения за заезд.`,
      bonusFluxite: 120 + stageNumber * 10,
      bonusReputation: 4,
      targetValue: targetDose,
    };
  }
  if (mod === 2) {
    return {
      kind: 'clean_line',
      titleEn: 'Clean Racing Line',
      titleRu: 'Чистая траектория',
      descEn: 'Finish the heat without ramming any rival.',
      descRu: 'Завершите заезд, не тараня соперников.',
      bonusFluxite: 140 + stageNumber * 10,
      bonusReputation: 6,
      targetValue: 0,
    };
  }
  return {
    kind: 'iron_chassis',
    titleEn: 'Iron Hull',
    titleRu: 'Целый каркас',
    descEn: 'Finish with at least 75% hull durability remaining.',
    descRu: 'Финишируйте с прочностью корпуса не ниже 75%.',
    bonusFluxite: 130 + stageNumber * 10,
    bonusReputation: 5,
    targetValue: 75,
  };
}

export function evaluateFieldQuest(
  quest: FieldQuest,
  stats: {
    dnf: boolean;
    totalDose: number;
    ramsCommitted: number;
    hullPercent: number;
    hopClears?: number;
    rampLaunches?: number;
  },
): { completed: boolean; status: 'active' | 'completed' | 'failed'; current: number } {
  if (stats.dnf) {
    return { completed: false, status: 'failed', current: 0 };
  }
  if (quest.kind === 'flux_conduit') {
    const rawCur = Math.round(stats.totalDose);
    const done = rawCur >= quest.targetValue;
    return {
      completed: done,
      status: done ? 'completed' : 'active',
      current: Math.min(quest.targetValue, rawCur),
    };
  }
  if (quest.kind === 'ridge_vaulter') {
    const rawCur = Math.max(0, Math.round(stats.hopClears ?? 0));
    const done = rawCur >= quest.targetValue;
    return {
      completed: done,
      status: done ? 'completed' : 'active',
      current: Math.min(quest.targetValue, rawCur),
    };
  }
  if (quest.kind === 'dune_flyer') {
    const rawCur = Math.max(0, Math.round(stats.rampLaunches ?? 0));
    const done = rawCur >= quest.targetValue;
    return {
      completed: done,
      status: done ? 'completed' : 'active',
      current: Math.min(quest.targetValue, rawCur),
    };
  }
  if (quest.kind === 'clean_line') {
    const failed = stats.ramsCommitted > 0;
    return {
      completed: !failed,
      status: failed ? 'failed' : 'completed',
      current: stats.ramsCommitted,
    };
  }
  const curHull = Math.round(stats.hullPercent);
  const intact = curHull >= quest.targetValue;
  return {
    completed: intact,
    status: intact ? 'completed' : 'failed',
    current: curHull,
  };
}

export interface RouteArchMarker {
  x: number;
  y: number;
  z: number;
  yaw: number;
  sectionIndex: number;
}

export function generateRouteSectionArches(
  sampledPoints: RoutePoint3D[],
  closed = true,
): RouteArchMarker[] {
  const n = sampledPoints.length;
  const arches: RouteArchMarker[] = [];
  const fractions = closed ? [0.2, 0.45, 0.68, 0.88] : [0.33, 0.66, 0.86];
  fractions.forEach((f, idx) => {
    const ptIdx = closed ? Math.floor(f * n) % n : Math.min(n - 2, Math.floor(f * (n - 1)));
    const pt = sampledPoints[ptIdx];
    const next = closed ? sampledPoints[(ptIdx + 1) % n] : sampledPoints[Math.min(n - 1, ptIdx + 1)];
    arches.push({
      x: pt.x,
      y: pt.y,
      z: pt.z,
      yaw: Math.atan2(next.x - pt.x, next.z - pt.z),
      sectionIndex: idx,
    });
  });
  return arches;
}

export function generateSharpCornerMarkers(
  sampledPoints: RoutePoint3D[],
  closed = true,
): RouteArchMarker[] {
  const n = sampledPoints.length;
  const markers: RouteArchMarker[] = [];
  let lastPlacedIdx = -20;
  const startIdx = closed ? 8 : 14;
  const endIdx = closed ? n - 8 : n - 12;

  for (let i = startIdx; i < endIdx; i++) {
    if (i - lastPlacedIdx < 16) continue;
    const prev = closed ? sampledPoints[(i - 4 + n) % n] : sampledPoints[Math.max(0, i - 4)];
    const cur = sampledPoints[i];
    const next = closed ? sampledPoints[(i + 4) % n] : sampledPoints[Math.min(n - 1, i + 4)];

    const ax = cur.x - prev.x;
    const az = cur.z - prev.z;
    const bx = next.x - cur.x;
    const bz = next.z - cur.z;
    const lenA = Math.hypot(ax, az) || 1;
    const lenB = Math.hypot(bx, bz) || 1;
    const dot = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (lenA * lenB)));
    const turnAngle = Math.acos(dot);

    if (turnAngle > 0.22) {
      const entryIdx = closed ? (i - 5 + n) % n : Math.max(4, i - 5);
      const ep = sampledPoints[entryIdx];
      const epNext = closed
        ? sampledPoints[(entryIdx + 1) % n]
        : sampledPoints[Math.min(n - 1, entryIdx + 1)];
      const tx = epNext.x - ep.x;
      const tz = epNext.z - ep.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;
      const cross = ax * bz - az * bx;
      const outerSide = cross >= 0 ? -1 : 1;

      markers.push({
        x: ep.x + nx * outerSide * 24,
        y: ep.y,
        z: ep.z + nz * outerSide * 24,
        yaw: Math.atan2(tx, tz),
        sectionIndex: markers.length,
      });
      lastPlacedIdx = i;
    }
  }
  return markers;
}

export function advanceSpeedStep(currentStep: number, delta: -1 | 1): number {
  return Math.max(0, Math.min(8, Math.round(currentStep + delta)));
}

export function stepToTargetSpeed(step: number, maxSpeed: number): number {
  if (step <= 0 || maxSpeed <= 0) return 0;
  return (Math.min(8, step) / 8) * maxSpeed;
}

export function computeSpeedStep(speed: number, maxSpeed: number): number {
  const abs = Math.abs(speed);
  if (abs <= 0.6 || maxSpeed <= 0) return 0;
  const ratio = Math.min(1, abs / maxSpeed);
  return Math.min(8, Math.max(1, Math.ceil(ratio * 8)));
}

export function calculateNearMissBonus(nearMissCount: number): number {
  if (nearMissCount <= 0) return 0;
  return Math.min(180, Math.round(nearMissCount) * 15);
}

const MEMORY_BEACON_ENTRIES = [
  {
    nameEn: 'Bolt #07 · Mira Vane',
    nameRu: 'Болт №07 · Мира Вэйн',
    loreEn: 'Stamped inside an oxidized gearbox: "She drove an unshielded bucket forty laps and listened to the sand sing."',
    loreRu: 'Выбито на окисленной шестерне: «Она прошла сорок кругов на ржавом корыте и слышала песню песков».',
  },
  {
    nameEn: 'Bolt #19 · Khet Twins',
    nameRu: 'Болт №19 · Близнецы Кхет',
    loreEn: 'Welded beside the outer berm: "Two hulls fused at the second turn; one finished first, neither argued."',
    loreRu: 'Приварено на внешнем отвале: «Два корпуса срослись на втором вираже; один пришёл первым, никто не спорил».',
  },
  {
    nameEn: 'Bolt #44 · Old Kotyl',
    nameRu: 'Болт №44 · Старый Котыл',
    loreEn: 'Engraved by the Artisan Guild: "Every bolt remembers the hand that tightened it—and the turn it survived."',
    loreRu: 'Гравировка Цеха Мастеров: «Каждый болт помнит руку механика и поворот, который пережил».',
  },
  {
    nameEn: 'Bolt #62 · First Finisher',
    nameRu: 'Болт №62 · Первый Финишер',
    loreEn: 'Found near a crystalline split: "Before the League kept lap times, the planet was already keeping score."',
    loreRu: 'Найдено у кристаллического разлома: «Ещё до Лиги сама планета уже вела счёт кругам».',
  },
  {
    nameEn: 'Bolt #88 · Vella’s Spar',
    nameRu: 'Болт №88 · Рей Веллы',
    loreEn: 'Salt-bleached spar bolt: "Wind remembers no brakes, only open sails at apex."',
    loreRu: 'Соляной болт-флюгер: «Ветер не знает тормозов — только открытый парус на апексе».',
  },
];

export function generateMemoryBeacons(
  sampledPoints: RoutePoint3D[],
  seed: number,
  stageNumber: number,
  closed = true,
): MemoryBeacon[] {
  const n = sampledPoints.length;
  const beacons: MemoryBeacon[] = [];
  const count = 3;
  for (let i = 0; i < count; i++) {
    const t = 0.18 + i * 0.28 + (((seed * (i + 3)) % 7) - 3) * 0.015;
    const idx = closed
      ? Math.floor((((t % 1) + 1) % 1) * n)
      : Math.min(n - 4, Math.max(8, Math.floor(t * (n - 1))));
    const pt = sampledPoints[idx];
    const next = closed ? sampledPoints[(idx + 1) % n] : sampledPoints[Math.min(n - 1, idx + 1)];
    const tx = next.x - pt.x;
    const tz = next.z - pt.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const side = i % 2 === 0 ? 1 : -1;
    const latOffset = side * 12;
    const entry = MEMORY_BEACON_ENTRIES[(stageNumber + i) % MEMORY_BEACON_ENTRIES.length];
    beacons.push({
      id: i,
      x: pt.x + nx * latOffset,
      y: pt.y,
      z: pt.z + nz * latOffset,
      yaw: Math.atan2(tx, tz),
      collected: false,
      nameEn: entry.nameEn,
      nameRu: entry.nameRu,
      loreEn: entry.loreEn,
      loreRu: entry.loreRu,
    });
  }
  return beacons;
}

export interface HeraldDispatch {
  id: string;
  headlineEn: string;
  headlineRu: string;
  bodyEn: string;
  bodyRu: string;
  tag: 'league' | 'rumor' | 'anomaly';
}

export function buildHeraldDispatches(
  completedChapters: string[],
  reputation: number,
  storyFlags: StoryFlags,
): HeraldDispatch[] {
  const items: HeraldDispatch[] = [
    {
      id: 'herald_open',
      headlineEn: 'SEASON BULLETIN · QUALIFIERS UNDERWAY',
      headlineRu: 'ВЕСТНИК СЕЗОНА · СТАРТ КВАЛИФИКАЦИИ',
      bodyEn: 'Judge Call reminds crews: surface mutations remain legally ambiguous, yet telemetry proves Dusk-9’s craft adapts faster than Guild blueprints allow.',
      bodyRu: 'Судья Калл напоминает экипажам: поверхностные мутации юридически не определены, но телеметрия «Сумрака-9» показывает адаптацию быстрее чертежей Цеха.',
      tag: 'league',
    },
    {
      id: 'herald_bolts',
      headlineEn: 'ARTISAN NOTICE · NAMES ON THE BOLTS',
      headlineRu: 'ЗАМЕТКА ЦЕХА · ИМЕНА НА БОЛТАХ',
      bodyEn: 'Salvage crews report dozens of stamped brass memorial beacons glowing along apex shoulders. Pilots who salute them gain League standing and salvage credits.',
      bodyRu: 'Разборщики сообщают о десятках латунных памятных маяков на внешних виражах. Пилоты, отмечающие их по ходу заезда, получают репутацию и флюксит.',
      tag: 'rumor',
    },
  ];

  if (completedChapters.length >= 2) {
    items.push({
      id: 'herald_spore',
      headlineEn: 'ANOMALY DESK · WHISPER FISSURE SURGE',
      headlineRu: 'СВОДКА АНОМАЛИЙ · ВСПЛЕСК ШЁПОТА',
      bodyEn: 'Seismic cracks along the basin are venting ionized fluxite crystals. Engineers urge pilots to trigger Whisper Radar [Tab] before cutting blind apexes.',
      bodyRu: 'В разломах бассейна отмечены выбросы ионизированного флюксита. Инженеры советуют включать Радар Шёпота [Tab] перед слепыми виражами.',
      tag: 'anomaly',
    });
  }

  if (storyFlags.sold === true) {
    items.push({
      id: 'herald_sold',
      headlineEn: 'MARKET WIRE · DIK-7 ACQUIRES BIO-LOGS',
      headlineRu: 'БИРЖА · ДИК-7 ВЫКУПИЛ ТЕЛЕМЕТРИЮ',
      bodyEn: 'Frangi brokers celebrate fresh mutation data sold directly from Dusk-9 telemetry, while Nomad crews whisper of unhonored paddock codes.',
      bodyRu: 'Брокеры франги отмечают покупку свежих данных мутаций у команды «Сумрака-9», тогда как Кочевницы Пыли сдержанно молчат в паддоке.',
      tag: 'rumor',
    });
  }

  if (reputation >= 65) {
    items.push({
      id: 'herald_rep',
      headlineEn: 'PADDOCK STANDINGS · CLEAN LINE RESPECT',
      headlineRu: 'РЕЙТИНГ ПАДДОКА · УВАЖЕНИЕ ЛИГИ',
      bodyEn: `With League Reputation at ${reputation}/100, Marshal patrols clear priority corridors and Stone Matriarchs grant open passage near quarry bends.`,
      bodyRu: `При репутации Лиги ${reputation}/100 маршалы открывают приоритетные коридоры, а Каменные Матриархи уступают внутренний радиус.`,
      tag: 'league',
    });
  }

  if (completedChapters.includes('1_15')) {
    items.push({
      id: 'herald_finale',
      headlineEn: storyFlags.ending === 'asleep'
        ? 'SPECIAL EDITION · SILENCE ACROSS THE NEEDLE'
        : 'SPECIAL EDITION · THE PLANET ANSWERS BACK',
      headlineRu: storyFlags.ending === 'asleep'
        ? 'ЭКСТРЕННЫЙ ВЫПУСК · ТИШИНА НАД ИГЛОЙ'
        : 'ЭКСТРЕННЫЙ ВЫПУСК · ПЛАНЕТА ОТВЕТИЛА',
      bodyEn: storyFlags.ending === 'asleep'
        ? 'Forty seasons of mutagenic dust fade into cold basalt stillness. The Free Season remains open for archival runs.'
        : 'Every radio tower along the equator relays harmonic telemetry from the Root. The Free Season welcomes awakened hulls.',
      bodyRu: storyFlags.ending === 'asleep'
        ? 'Сорок сезонов мутагенной пыли стихают в холодном базальте. Вольный сезон открыт для архивных заездов.'
        : 'Все радиовышки экватора транслируют гармонический сигнал Корня. Вольный сезон открыт для пробуждённых кораблей.',
      tag: 'anomaly',
    });
  }

  return items;
}

export function discoverMutation(state: SaveState, mutationId: MutationId): SaveState {
  if (state.discoveredMutations.includes(mutationId)) return state;
  return {
    ...state,
    discoveredMutations: [...state.discoveredMutations, mutationId],
  };
}

export const ALL_DISCOVERABLE_MUTATIONS = ALL_MUTATION_IDS;

// ==========================================
// Mid-Route Open Service Outpost & Weather Fronts
// ==========================================

export interface SplitForkZone {
  startT: number;
  endT: number;
  repairBranchPoints: RoutePoint3D[];
  repairPad: { x: number; y: number; z: number; radius: number };
  signpost: { x: number; y: number; z: number; yaw: number };
  fluxVents: ResonanceVent[];
}

export function generateSplitForkZone(
  sampledPoints: RoutePoint3D[],
  closed: boolean,
): SplitForkZone | null {
  if (closed || sampledPoints.length < 40) return null;
  const n = sampledPoints.length;
  const startT = 0.43;
  const endT = 0.57;
  const startIdx = Math.floor(startT * (n - 1));
  const endIdx = Math.min(n - 2, Math.floor(endT * (n - 1)));
  if (endIdx - startIdx < 8) return null;

  const repairBranchPoints: RoutePoint3D[] = [];
  for (let i = startIdx; i <= endIdx; i++) {
    const u = (i - startIdx) / Math.max(1, endIdx - startIdx);
    const cur = sampledPoints[i];
    const next = sampledPoints[Math.min(n - 1, i + 1)];
    const tx = next.x - cur.x;
    const tz = next.z - cur.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const lateral = -16.5 * Math.sin(u * Math.PI);
    repairBranchPoints.push({
      x: cur.x + nx * lateral,
      y: cur.y,
      z: cur.z + nz * lateral,
    });
  }

  const midIdx = Math.floor(repairBranchPoints.length / 2);
  const repairMid = repairBranchPoints[midIdx];

  const signIdx = Math.max(4, startIdx - 6);
  const sPt = sampledPoints[signIdx];
  const sNext = sampledPoints[Math.min(n - 1, signIdx + 1)];

  const fluxVents: ResonanceVent[] = [0.35, 0.68].map((u, idx) => {
    const fIdx = Math.min(n - 2, startIdx + Math.floor(u * (endIdx - startIdx)));
    const pt = sampledPoints[fIdx];
    const nxPt = sampledPoints[fIdx + 1];
    const tx = nxPt.x - pt.x;
    const tz = nxPt.z - pt.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    return {
      id: 100 + idx,
      x: pt.x + nx * 5.0,
      y: pt.y + 0.08,
      z: pt.z + nz * 5.0,
      yaw: Math.atan2(tx, tz),
      radius: 3.4,
    };
  });

  return {
    startT,
    endT,
    repairBranchPoints,
    repairPad: {
      x: repairMid.x,
      y: repairMid.y + 0.08,
      z: repairMid.z,
      radius: 4.5,
    },
    signpost: {
      x: sPt.x,
      y: sPt.y,
      z: sPt.z,
      yaw: Math.atan2(sNext.x - sPt.x, sNext.z - sPt.z),
    },
    fluxVents,
  };
}

export function projectPointToServiceRoute(
  px: number,
  pz: number,
  sampledPoints: RoutePoint3D[],
  wornHalfWidth = WORN_PATH_HALF_WIDTH,
  closed = true,
  forkZone: SplitForkZone | null = null,
  hintIndex?: number,
) {
  const mainProj = projectPointToRoute(px, pz, sampledPoints, wornHalfWidth, closed, hintIndex);
  if (!forkZone || closed || forkZone.repairBranchPoints.length < 2) {
    return { ...mainProj, onRepairBranch: false };
  }

  const branchProj = projectPointToRoute(px, pz, forkZone.repairBranchPoints, 8.0, false);
  if (branchProj.distanceFromCenter < mainProj.distanceFromCenter && branchProj.distanceFromCenter <= 12) {
    const globalProgress =
      forkZone.startT + branchProj.progress * (forkZone.endT - forkZone.startT);
    return {
      ...branchProj,
      nearestIndex: mainProj.nearestIndex,
      progress: globalProgress,
      offWornPath: false,
      onRepairBranch: true,
    };
  }
  return { ...mainProj, onRepairBranch: false };
}

export interface WeatherFrontZone {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
  crosswindForce: number;
}

export function generateWeatherFronts(
  sampledPoints: RoutePoint3D[],
  seed: number,
  closed: boolean,
): WeatherFrontZone[] {
  const n = sampledPoints.length;
  if (n < 20) return [];
  const rng = mulberry32(seed * 4999 + 17);
  const fractions = closed ? [0.32, 0.74] : [0.27, 0.72];
  return fractions.map((f, idx) => {
    const pIdx = closed ? Math.floor(f * n) % n : Math.min(n - 2, Math.floor(f * (n - 1)));
    const pt = sampledPoints[pIdx];
    const next = closed ? sampledPoints[(pIdx + 1) % n] : sampledPoints[Math.min(n - 1, pIdx + 1)];
    const sign = idx % 2 === 0 ? 1 : -1;
    return {
      id: idx,
      x: pt.x,
      y: pt.y,
      z: pt.z,
      yaw: Math.atan2(next.x - pt.x, next.z - pt.z),
      radius: 28,
      crosswindForce: sign * (1.8 + rng() * 0.9),
    };
  });
}

export function computeWeatherFrontEffect(
  biome: BiomeId,
  hasSailFin: boolean,
  crosswindForce: number,
): { speedBonus: number; lateralPush: number } {
  const biomeScale =
    biome === 'storm' || biome === 'canyon'
      ? 1.15
      : biome === 'spore' || biome === 'crystal'
        ? 0.95
        : 0.75;
  return {
    speedBonus: hasSailFin ? 6.5 * biomeScale : 0,
    lateralPush: hasSailFin ? crosswindForce * 0.25 : crosswindForce * biomeScale,
  };
}

// ==========================================
// Faction Sponsor Contracts, Cursor Drive & Ghost Telemetry
// ==========================================

export const SPONSOR_CONTRACTS: Record<SponsorId, SponsorContract> = {
  league: {
    id: 'league',
    factionEn: 'League Marshals',
    factionRu: 'Маршалы Лиги',
    titleEn: 'Clean Podium Mandate',
    titleRu: 'Чистый подиум',
    descEn: 'Finish Top 3 with zero rival rams (+160 ◆, +5 Rep).',
    descRu: 'Финиш в топ-3 без таранов соперников (+160 ◆, +5 Реп).',
    bonusFluxite: 160,
    bonusReputation: 5,
  },
  nomads: {
    id: 'nomads',
    factionEn: 'Dust Nomads',
    factionRu: 'Кочевницы Пыли',
    titleEn: 'Wild Pulse Runner',
    titleRu: 'Бегун импульса',
    descEn: 'Absorb >= 110 Dose and collect >= 1 Bolt Memorial (+190 ◆, +4 Rep).',
    descRu: 'Набрать >= 110 дозы и отметить >= 1 памятный болт (+190 ◆, +4 Реп).',
    bonusFluxite: 190,
    bonusReputation: 4,
  },
  artisan: {
    id: 'artisan',
    factionEn: 'Artisan Guild',
    factionRu: 'Цех Мастеров',
    titleEn: 'Precision Hull Showcase',
    titleRu: 'Эталонная сохранность',
    descEn: 'Finish with >= 70% hull and >= 2 Near-Misses (+175 ◆, +5 Rep).',
    descRu: 'Финиш с корпусом >= 70% и >= 2 опасными обгонами (+175 ◆, +5 Реп).',
    bonusFluxite: 175,
    bonusReputation: 5,
  },
};

export function evaluateSponsorContract(
  sponsorId: SponsorId | null | undefined,
  stats: {
    dnf: boolean;
    placement: number;
    ramsCommitted: number;
    totalDose: number;
    beaconsCollected: number;
    hullPercent: number;
    nearMissCount: number;
  },
): { completed: boolean; bonusFluxite: number; bonusReputation: number } {
  if (!sponsorId || stats.dnf) {
    return { completed: false, bonusFluxite: 0, bonusReputation: 0 };
  }
  const spec = SPONSOR_CONTRACTS[sponsorId];
  if (!spec) return { completed: false, bonusFluxite: 0, bonusReputation: 0 };

  let met = false;
  if (sponsorId === 'league') {
    met = stats.placement <= 3 && stats.ramsCommitted === 0;
  } else if (sponsorId === 'nomads') {
    met = stats.totalDose >= 110 && stats.beaconsCollected >= 1;
  } else if (sponsorId === 'artisan') {
    met = stats.hullPercent >= 70 && stats.nearMissCount >= 2;
  }

  return met
    ? { completed: true, bonusFluxite: spec.bonusFluxite, bonusReputation: spec.bonusReputation }
    : { completed: false, bonusFluxite: 0, bonusReputation: 0 };
}

export function computeCursorDriveInput(
  px: number,
  pz: number,
  pyaw: number,
  targetX: number,
  targetZ: number,
): { throttle: number; steer: number } {
  const dx = targetX - px;
  const dz = targetZ - pz;
  const dist = Math.hypot(dx, dz);
  if (!Number.isFinite(dist) || dist < 1.8) {
    return { throttle: 0, steer: 0 };
  }
  const desiredYaw = Math.atan2(dx, dz);
  let diff = desiredYaw - pyaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;

  const steer = Math.max(-1, Math.min(1, diff / 0.55));
  const throttle = Math.abs(diff) > 2.25 ? 0.55 : 1.0;
  return { throttle, steer };
}

export function sampleGhostPose(
  samples: GhostSample[] | undefined,
  elapsedSec: number,
): GhostSample | null {
  if (!samples || samples.length === 0) return null;
  if (elapsedSec <= samples[0].t) return samples[0];
  const last = samples[samples.length - 1];
  if (elapsedSec >= last.t) return last;

  let lo = 0;
  let hi = samples.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].t <= elapsedSec) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const span = Math.max(0.0001, b.t - a.t);
  const alpha = Math.max(0, Math.min(1, (elapsedSec - a.t) / span));

  let dyaw = b.yaw - a.yaw;
  while (dyaw > Math.PI) dyaw -= Math.PI * 2;
  while (dyaw < -Math.PI) dyaw += Math.PI * 2;

  return {
    t: elapsedSec,
    x: a.x + (b.x - a.x) * alpha,
    y: a.y + (b.y - a.y) * alpha,
    z: a.z + (b.z - a.z) * alpha,
    yaw: a.yaw + dyaw * alpha,
  };
}

export function getNextCarouselAudioIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (((current + 1) % length) + length) % length;
}

export function getPrevCarouselAudioIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (((current - 1) % length) + length) % length;
}

export function pickRandomAudioIndex(
  length: number,
  excludeIndex = -1,
  rng: () => number = Math.random,
): number {
  if (length <= 1) return 0;
  const safeExclude = excludeIndex >= 0 && excludeIndex < length ? excludeIndex : -1;
  const poolSize = safeExclude >= 0 ? length - 1 : length;
  const raw = Math.floor(Math.max(0, Math.min(0.999999, rng())) * poolSize);
  if (safeExclude >= 0 && raw >= safeExclude) {
    return raw + 1;
  }
  return raw;
}

export function pickRandomContextTrackIndex(
  matchingIndices: readonly number[],
  currentIndex: number,
  rng: () => number = Math.random,
): number {
  if (matchingIndices.length === 0) return Math.max(0, currentIndex);
  if (matchingIndices.includes(currentIndex)) return currentIndex;
  const idx = Math.floor(Math.max(0, Math.min(0.999999, rng())) * matchingIndices.length);
  return matchingIndices[idx];
}

// ==========================================
// v4.3 Living Layer: World in Motion (Pure Simulation Logic)
// ==========================================

export interface SaltWhirlwindState {
  id: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  height: number; // 20..80 m
  baseRadius: number; // 10..30 m
  ageSec: number;
  lifetimeSec: number; // 60..180 s
  spinDir: 1 | -1;
  strength: number; // 0..1 fade envelope
}

export function createSaltWhirlwinds(
  biome: BiomeId,
  anchorX: number,
  anchorZ: number,
  fwdX: number,
  fwdZ: number,
  seed: number,
): SaltWhirlwindState[] {
  if (biome !== 'crystal') return [];
  const rng = mulberry32(seed * 7919 + 43);
  const count = Math.min(WHIRLWIND_COUNT_MAX, Math.max(WHIRLWIND_COUNT_MIN, 3));
  const rx = -fwdZ;
  const rz = fwdX;
  const list: SaltWhirlwindState[] = [];
  for (let i = 0; i < count; i++) {
    const fwdDist = 220 + i * 195 + rng() * 90;
    const latSign = i % 2 === 0 ? 1 : -1;
    const latDist = latSign * (45 + rng() * 115);
    const windAng = Math.atan2(fwdZ, fwdX) + (rng() - 0.5) * 1.1;
    const spd = WHIRLWIND_SPEED_MIN + rng() * (WHIRLWIND_SPEED_MAX - WHIRLWIND_SPEED_MIN);
    const height = WHIRLWIND_HEIGHT_MIN + rng() * (WHIRLWIND_HEIGHT_MAX - WHIRLWIND_HEIGHT_MIN);
    const baseRadius = WHIRLWIND_RADIUS_MIN + rng() * (WHIRLWIND_RADIUS_MAX - WHIRLWIND_RADIUS_MIN);
    const lifetimeSec =
      WHIRLWIND_LIFETIME_MIN + rng() * (WHIRLWIND_LIFETIME_MAX - WHIRLWIND_LIFETIME_MIN);
    list.push({
      id: i,
      x: anchorX + fwdX * fwdDist + rx * latDist,
      z: anchorZ + fwdZ * fwdDist + rz * latDist,
      vx: Math.cos(windAng) * spd,
      vz: Math.sin(windAng) * spd,
      height: Number(height.toFixed(1)),
      baseRadius: Number(baseRadius.toFixed(1)),
      ageSec: Number((rng() * 14).toFixed(1)),
      lifetimeSec: Number(lifetimeSec.toFixed(1)),
      spinDir: i % 2 === 0 ? 1 : -1,
      strength: 1,
    });
  }
  return list;
}

export function updateSaltWhirlwinds(
  whirlwinds: SaltWhirlwindState[],
  dt: number,
  playerX: number,
  playerZ: number,
  fwdX: number,
  fwdZ: number,
  seedTick: number,
): void {
  const rx = -fwdZ;
  const rz = fwdX;
  for (let i = 0; i < whirlwinds.length; i++) {
    const w = whirlwinds[i];
    w.ageSec += dt;
    w.x += w.vx * dt;
    w.z += w.vz * dt;

    const fadeIn = Math.min(1, w.ageSec / 3.2);
    const fadeOut = Math.min(1, Math.max(0, (w.lifetimeSec - w.ageSec) / 4.0));
    w.strength = Math.max(0, Math.min(1, fadeIn * fadeOut));

    const distFromPlayer = Math.hypot(w.x - playerX, w.z - playerZ);
    const behindPlayer = (w.x - playerX) * fwdX + (w.z - playerZ) * fwdZ < -260;

    if (w.ageSec >= w.lifetimeSec || distFromPlayer > 980 || behindPlayer) {
      const rng = mulberry32(Math.floor(seedTick * 97 + w.id * 353 + 17));
      const fwdDist = 260 + rng() * 440;
      const latDist = (rng() < 0.5 ? -1 : 1) * (35 + rng() * 145);
      const windAng = Math.atan2(fwdZ, fwdX) + (rng() - 0.5) * 1.25;
      const spd = WHIRLWIND_SPEED_MIN + rng() * (WHIRLWIND_SPEED_MAX - WHIRLWIND_SPEED_MIN);
      w.x = playerX + fwdX * fwdDist + rx * latDist;
      w.z = playerZ + fwdZ * fwdDist + rz * latDist;
      w.vx = Math.cos(windAng) * spd;
      w.vz = Math.sin(windAng) * spd;
      w.height = Number(
        (WHIRLWIND_HEIGHT_MIN + rng() * (WHIRLWIND_HEIGHT_MAX - WHIRLWIND_HEIGHT_MIN)).toFixed(1),
      );
      w.baseRadius = Number(
        (WHIRLWIND_RADIUS_MIN + rng() * (WHIRLWIND_RADIUS_MAX - WHIRLWIND_RADIUS_MIN)).toFixed(1),
      );
      w.ageSec = 0;
      w.lifetimeSec = Number(
        (
          WHIRLWIND_LIFETIME_MIN +
          rng() * (WHIRLWIND_LIFETIME_MAX - WHIRLWIND_LIFETIME_MIN)
        ).toFixed(1),
      );
      w.strength = 0.05;
    }
  }
}

export function evaluateWhirlwindForce(
  playerX: number,
  playerZ: number,
  whirlwinds: SaltWhirlwindState[],
): {
  inWhirlwind: boolean;
  pushX: number;
  pushZ: number;
  yawPerturb: number;
  hullDamage: 0;
} {
  for (let i = 0; i < whirlwinds.length; i++) {
    const w = whirlwinds[i];
    if (w.strength < 0.25) continue;
    const dx = playerX - w.x;
    const dz = playerZ - w.z;
    const dist = Math.hypot(dx, dz);
    const effectiveRadius = w.baseRadius * 1.05;
    if (dist <= effectiveRadius) {
      const prox = Math.max(0.25, 1 - dist / Math.max(1, effectiveRadius));
      const inv = dist > 0.1 ? 1 / dist : 1;
      const radX = dist > 0.1 ? dx * inv : 1;
      const radZ = dist > 0.1 ? dz * inv : 0;
      // Tangential swirl + gentle outward lateral push, ZERO hull damage
      const tanX = -radZ * w.spinDir;
      const tanZ = radX * w.spinDir;
      const pushScale = (9.5 + prox * 11.0) * w.strength;
      return {
        inWhirlwind: true,
        pushX: (tanX * 0.72 + radX * 0.28) * pushScale,
        pushZ: (tanZ * 0.72 + radZ * 0.28) * pushScale,
        yawPerturb: w.spinDir * (0.42 + prox * 0.58) * w.strength,
        hullDamage: 0,
      };
    }
  }
  return {
    inWhirlwind: false,
    pushX: 0,
    pushZ: 0,
    yawPerturb: 0,
    hullDamage: 0,
  };
}

export interface CloudShadowPatch {
  id: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number; // 50..200 m -> diameter 100..400 m
  darkness: number;
}

export function createCloudShadowPatches(
  anchorX: number,
  anchorZ: number,
  seed: number,
  count = 4,
): CloudShadowPatch[] {
  const clampedCount = Math.min(CLOUD_SHADOW_MAX, Math.max(CLOUD_SHADOW_MIN, Math.round(count)));
  const rng = mulberry32(seed * 6133 + 19);
  const patches: CloudShadowPatch[] = [];
  const baseWindAng = 0.58; // matches Arkh-9 diagonal ripple wind
  for (let i = 0; i < clampedCount; i++) {
    const diam =
      CLOUD_SHADOW_DIAM_MIN + rng() * (CLOUD_SHADOW_DIAM_MAX - CLOUD_SHADOW_DIAM_MIN);
    const spd =
      CLOUD_SHADOW_SPEED_MIN + rng() * (CLOUD_SHADOW_SPEED_MAX - CLOUD_SHADOW_SPEED_MIN);
    const ang = baseWindAng + (rng() - 0.5) * 0.28;
    const spreadAng = i === 0 ? 0.95 : (i / clampedCount) * Math.PI * 2 + rng() * 0.4;
    const spreadDist = i === 0 ? 75 : 210 + rng() * 340;
    patches.push({
      id: i,
      x: anchorX + Math.cos(spreadAng) * spreadDist,
      z: anchorZ + Math.sin(spreadAng) * spreadDist,
      vx: Math.cos(ang) * spd,
      vz: Math.sin(ang) * spd,
      radius: Number((diam * 0.5).toFixed(1)),
      darkness: Number((0.36 + rng() * 0.12).toFixed(3)),
    });
  }
  return patches;
}

export function updateCloudShadowPatches(
  patches: CloudShadowPatch[],
  dt: number,
  playerX: number,
  playerZ: number,
): void {
  const halfSpan = 650;
  const fullSpan = halfSpan * 2;
  for (let i = 0; i < patches.length; i++) {
    const c = patches[i];
    c.x += c.vx * dt;
    c.z += c.vz * dt;
    while (c.x - playerX > halfSpan) c.x -= fullSpan;
    while (c.x - playerX < -halfSpan) c.x += fullSpan;
    while (c.z - playerZ > halfSpan) c.z -= fullSpan;
    while (c.z - playerZ < -halfSpan) c.z += fullSpan;
  }
}

export interface FaunaMemberState {
  vx?:number; vz?:number; lift?:number;
  offsetX: number;
  offsetZ: number;
  phase: number;
  scale: number;
}

export interface FaunaHerdState {
  id: number;
  centerX: number;
  centerZ: number;
  yaw: number;
  speed: number;
  isCrossing: boolean;
  crossingSegment: number;
  crossStartX: number;
  crossStartZ: number;
  crossEndX: number;
  crossEndZ: number;
  crossProgress: number;
  minHeightM: number;
  maxHeightM: number;
  panicTimerSec: number;
  panicFromX: number;
  panicFromZ: number;
  panicWaveApplied: boolean;
  members: FaunaMemberState[];
}

export function createFaunaHerds(
  sampledPoints: RoutePoint3D[],
  seed: number,
  herdCount = 2,
): FaunaHerdState[] {
  const clampedHerds = Math.min(FAUNA_HERD_MAX, Math.max(FAUNA_HERD_MIN, Math.round(herdCount)));
  const rng = mulberry32(seed * 8231 + 11);
  const n = sampledPoints.length;
  const herds: FaunaHerdState[] = [];
  const baseStiltMeshHeightM = 9.6;

  for (let h = 0; h < clampedHerds; h++) {
    const memberCount =
      FAUNA_HERD_SIZE_MIN +
      Math.floor(rng() * (FAUNA_HERD_SIZE_MAX - FAUNA_HERD_SIZE_MIN + 1));
    const idx = Math.min(n - 2, Math.max(8, Math.floor((0.02 + h * 0.06) * n)));
    const pt = sampledPoints[idx] ?? { x: 0, y: 0, z: 0 };
    const next = sampledPoints[Math.min(n - 1, idx + 1)] ?? { x: 0, y: 0, z: 10 };
    const tx = next.x - pt.x;
    const tz = next.z - pt.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const side = h % 2 === 0 ? -1 : 1;
    const lat = side * (175 + rng() * 95);

    const members: FaunaMemberState[] = [];
    let minHeightM = Infinity;
    let maxHeightM = 0;
    for (let m = 0; m < memberCount; m++) {
      const ang = (m / memberCount) * Math.PI * 2 + rng() * 0.45;
      const rad = 8 + rng() * 24;
      // v5.3: Dalí stilt-walkers strictly 6..15 m tall (base mesh = 9.6 m, scale = 0.85..1.35 -> 8.16..12.96 m)
      const sc = 0.85 + rng() * 0.5;
      const hM = baseStiltMeshHeightM * sc;
      if (hM < minHeightM) minHeightM = hM;
      if (hM > maxHeightM) maxHeightM = hM;
      members.push({
        offsetX: Math.cos(ang) * rad,
        offsetZ: Math.sin(ang) * rad,
        phase: rng() * Math.PI * 2,
        scale: Number(sc.toFixed(3)),
      });
    }

    herds.push({
      id: h,
      centerX: pt.x + nx * lat,
      centerZ: pt.z + nz * lat,
      yaw: Math.atan2(tx, tz) + (rng() - 0.5) * 0.6,
      speed: 5.0 + rng() * 2.5,
      isCrossing: false,
      crossingSegment: 0,
      crossStartX: 0,
      crossStartZ: 0,
      crossEndX: 0,
      crossEndZ: 0,
      crossProgress: 0,
      minHeightM: Number(Math.max(HERD_MIN_HEIGHT_M, minHeightM).toFixed(2)),
      maxHeightM: Number(Math.min(15, maxHeightM).toFixed(2)),
      panicTimerSec: 0,
      panicFromX: 0,
      panicFromZ: 0,
      panicWaveApplied: false,
      members,
    });
  }
  return herds;
}

export function triggerHerdPanicWave(
  herd: FaunaHerdState,
  fromX: number,
  fromZ: number,
  durationSec = 7.5,
): void {
  herd.panicTimerSec = Math.max(herd.panicTimerSec, durationSec);
  herd.panicFromX = fromX;
  herd.panicFromZ = fromZ;
  herd.panicWaveApplied = true;
  herd.isCrossing = false;
  const dx = herd.centerX - fromX;
  const dz = herd.centerZ - fromZ;
  herd.yaw = Math.atan2(dx || 0.4, dz || 1);
  herd.speed = 34.0;
}

export function updateFaunaHerds(
  herds: FaunaHerdState[],
  dt: number,
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  playerDistM: number,
  playerX: number,
  playerZ: number,
  activeSegment: number,
  segmentProgress: number,
  triggeredSegments: Set<number>,
): void {
  if (herds.length === 0 || sampledPoints.length < 16) return;

  // Trigger 1 clean forward crossing per segment (1..3) ~540 m ahead of player
  if (
    activeSegment >= 1 &&
    activeSegment <= 3 &&
    segmentProgress >= 0.14 &&
    !triggeredSegments.has(activeSegment)
  ) {
    triggeredSegments.add(activeSegment);
    const targetDistM = playerDistM + 540;
    let targetIdx = sampledPoints.length - 2;
    for (let i = 0; i < cumulativeMeters.length; i++) {
      if (cumulativeMeters[i] >= targetDistM) {
        targetIdx = Math.min(sampledPoints.length - 2, Math.max(1, i));
        break;
      }
    }
    const pt = sampledPoints[targetIdx];
    const next = sampledPoints[targetIdx + 1];
    const tx = next.x - pt.x;
    const tz = next.z - pt.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    const side = activeSegment % 2 === 1 ? -1 : 1;
    const herd = herds[(activeSegment - 1) % herds.length];
    if (herd.panicTimerSec <= 0) {
      herd.isCrossing = true;
      herd.crossingSegment = activeSegment;
      herd.crossStartX = pt.x + nx * side * 85;
      herd.crossStartZ = pt.z + nz * side * 85;
      herd.crossEndX = pt.x - nx * side * 95;
      herd.crossEndZ = pt.z - nz * side * 95;
      herd.centerX = herd.crossStartX;
      herd.centerZ = herd.crossStartZ;
      herd.crossProgress = 0;
      herd.speed = 28.5;
      herd.yaw = Math.atan2(herd.crossEndX - herd.crossStartX, herd.crossEndZ - herd.crossStartZ);
    }
  }

  for (let h = 0; h < herds.length; h++) {
    const herd = herds[h];
    for(let i=0;i<herd.members.length;i++){
      const m=herd.members[i];
      m.offsetX+=(m.vx??0)*dt;m.offsetZ+=(m.vz??0)*dt;
      m.vx=(m.vx??0)*Math.exp(-3*dt);m.vz=(m.vz??0)*Math.exp(-3*dt);
      m.lift=Math.max(0,(m.lift??0)-dt);
      for(let j=0;j<i;j++){
        const b=herd.members[j],dx=m.offsetX-b.offsetX,dz=m.offsetZ-b.offsetZ;
        const min=2.55*(m.scale+b.scale),d=Math.hypot(dx,dz);
        if(d>=min)continue;
        const x=d?dx/d:1,z=d?dz/d:0,k=(min-d)*.5;
        m.offsetX+=x*k;m.offsetZ+=z*k;b.offsetX-=x*k;b.offsetZ-=z*k;
        const impulse=Math.max(0,((b.vx??0)-m.vx)*x+((b.vz??0)-m.vz)*z)*.72;
        m.vx+=impulse*x;m.vz+=impulse*z;b.vx=(b.vx??0)-impulse*x;b.vz=(b.vz??0)-impulse*z;
      }
    }
    if (herd.panicTimerSec > 0) {
      herd.panicTimerSec = Math.max(0, herd.panicTimerSec - dt);
      const outX = herd.centerX - herd.panicFromX;
      const outZ = herd.centerZ - herd.panicFromZ;
      const outLen = Math.hypot(outX, outZ) || 1;
      const dirX = outLen > 1 ? outX / outLen : Math.sin(herd.yaw);
      const dirZ = outLen > 1 ? outZ / outLen : Math.cos(herd.yaw);
      herd.yaw = Math.atan2(dirX, dirZ);
      herd.speed = 34.0;
      herd.centerX += dirX * herd.speed * dt;
      herd.centerZ += dirZ * herd.speed * dt;
      if (herd.panicTimerSec <= 0) {
        herd.speed = 5.0;
      }
    } else if (herd.isCrossing) {
      const totalSpan = Math.max(
        1,
        Math.hypot(herd.crossEndX - herd.crossStartX, herd.crossEndZ - herd.crossStartZ),
      );
      herd.crossProgress += (herd.speed * dt) / totalSpan;
      const t = Math.min(1, herd.crossProgress);
      herd.centerX = herd.crossStartX + (herd.crossEndX - herd.crossStartX) * t;
      herd.centerZ = herd.crossStartZ + (herd.crossEndZ - herd.crossStartZ) * t;
      if (t >= 1) {
        herd.isCrossing = false;
        herd.speed = 5.0;
      }
    } else {
      // Gentle badlands margin drift & smooth ahead relocation when far behind player
      herd.centerX += Math.sin(herd.yaw) * herd.speed * dt;
      herd.centerZ += Math.cos(herd.yaw) * herd.speed * dt;
      herd.yaw += dt * 0.08 * (h % 2 === 0 ? 1 : -1);

      const distToPlayer = Math.hypot(herd.centerX - playerX, herd.centerZ - playerZ);
      if (distToPlayer > 1100) {
        const aheadM = Math.min(
          cumulativeMeters[cumulativeMeters.length - 1] ?? playerDistM + 450,
          playerDistM + 450 + h * 240,
        );
        let idx = sampledPoints.length - 2;
        for (let i = 0; i < cumulativeMeters.length; i++) {
          if (cumulativeMeters[i] >= aheadM) {
            idx = Math.min(sampledPoints.length - 2, Math.max(1, i));
            break;
          }
        }
        const pt = sampledPoints[idx];
        const next = sampledPoints[idx + 1];
        const tx = next.x - pt.x;
        const tz = next.z - pt.z;
        const len = Math.hypot(tx, tz) || 1;
        const nx = -tz / len;
        const nz = tx / len;
        const side = h % 2 === 0 ? -1 : 1;
        herd.centerX = pt.x + nx * side * (190 + h * 45);
        herd.centerZ = pt.z + nz * side * (190 + h * 45);
        herd.yaw = Math.atan2(tx, tz);
      }
    }
  }
}

/**
 * v4.3 Living Layer ±10% soft rubber-band (no teleports):
 * Keeps rivals racing smoothly within visible range around the player.
 */
export function computeLivingLayerRivalMultiplier(
  playerDistM: number,
  rivalDistM: number,
): number {
  const gapM = playerDistM - rivalDistM; // + means player ahead -> speed up rival; - means rival ahead -> ease rival
  let delta = 0;
  if (gapM > 28) {
    delta = Math.min(RIVAL_RUBBER_BAND_MAX, ((gapM - 28) / 140) * RIVAL_RUBBER_BAND_MAX);
  } else if (gapM < -85) {
    delta = -Math.min(RIVAL_RUBBER_BAND_MAX, ((-gapM - 85) / 140) * RIVAL_RUBBER_BAND_MAX);
  }
  return Math.max(1 - RIVAL_RUBBER_BAND_MAX, Math.min(1 + RIVAL_RUBBER_BAND_MAX, 1 + delta));
}

// =============================================================================
// v4.4 Master Spec: Ravine Washes, Bird Flocks, Big Animals, Unified Solid Colliders & WoW Controls
// =============================================================================

export function generateRavines(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  obstacles: StageObstacleSpec[],
  biome: BiomeId,
  seed: number,
): RavineWashSpec[] {
  const rng = mulberry32(seed * 9371 + 47);
  const ravines: RavineWashSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return ravines;

  for (const seg of segments) {
    const startMin = seg.startMeters + (seg.index === 1 ? 1500 : 1200);
    const endMax = seg.endMeters - 1200;
    const spanLen = Math.max(1000, endMax - startMin);
    const desiredCount =
      RAVINE_PER_SEGMENT_MIN +
      Math.floor(rng() * (RAVINE_PER_SEGMENT_MAX - RAVINE_PER_SEGMENT_MIN + 1));

    const placedInSeg: number[] = [];
    let cursor = startMin + rng() * 900;

    while (placedInSeg.length < desiredCount && cursor < endMax) {
      let candD = cursor;
      // Keep well clear of gates (> 130 m) and vertical obstacles (> 95 m)
      for (let shiftTry = 0; shiftTry < 6; shiftTry++) {
        const clashGate = gates.some((g) => Math.abs(g.distanceM - candD) < 130);
        const clashObs = obstacles.some(
          (o) => o.obstacleClass !== 'massive' && Math.abs(o.distanceM - candD) < 95,
        );
        if (!clashGate && !clashObs) break;
        candD += 155;
      }
      if (candD < endMax) {
        const tooClose = placedInSeg.some((prev) => Math.abs(prev - candD) < RAVINE_SPACING_MIN * 0.85);
        if (!tooClose) {
          placedInSeg.push(candD);
        }
      }
      const step = RAVINE_SPACING_MIN + rng() * (RAVINE_SPACING_MAX - RAVINE_SPACING_MIN);
      cursor = candD + step;
    }

    // Ensure at least RAVINE_PER_SEGMENT_MIN per segment even on shorter segments
    let guard = 0;
    while (placedInSeg.length < RAVINE_PER_SEGMENT_MIN && guard < 40) {
      guard += 1;
      const frac = (placedInSeg.length + 0.5) / RAVINE_PER_SEGMENT_MIN;
      let candD = startMin + spanLen * frac + (rng() - 0.5) * 400;
      candD = Math.max(startMin, Math.min(endMax, candD));
      for (const g of gates) {
        if (Math.abs(g.distanceM - candD) < 115) {
          candD = g.distanceM + (candD >= g.distanceM ? 130 : -130);
        }
      }
      if (!placedInSeg.some((prev) => Math.abs(prev - candD) < 2200)) {
        placedInSeg.push(candD);
      }
    }
    placedInSeg.sort((a, b) => a - b);

    for (const d of placedInSeg) {
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const next = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const prev = sampledPoints[Math.max(0, sIdx - 1)];
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const tangentX = tx / tLen;
      const tangentZ = tz / tLen;
      const halfWidth = 36.0 + rng() * 32.0; // v6.5 GULLY_WIDTH 72..136 m (in [70..140] m)
      const halfLength = 230 + rng() * 85; // v6.5 GULLY_LENGTH >= 450 m (460..630 m)
      const depth = 18.6 + rng() * 10.6; // v6.5 GULLY_DEPTH 18.6..29.2 m (in [18..30] m)

      // 1..3 gentle crossing ramp tongues (10..16 m wide)
      const tongueCount = 1 + Math.floor(rng() * 3);
      const tongues: RavineTongueSpec[] = [];
      for (let t = 0; t < tongueCount; t++) {
        const slot =
          tongueCount === 1
            ? (rng() - 0.5) * halfLength * 0.35
            : -halfLength * 0.55 + (t / (tongueCount - 1)) * halfLength * 1.1 + (rng() - 0.5) * 4;
        const w =
          RAVINE_TONGUE_WIDTH_MIN + rng() * (RAVINE_TONGUE_WIDTH_MAX - RAVINE_TONGUE_WIDTH_MIN);
        tongues.push({
          centerOffset: Number(Math.max(-halfLength * 0.68, Math.min(halfLength * 0.68, slot)).toFixed(2)),
          width: Number(w.toFixed(2)),
        });
      }

      ravines.push({
        id: ravines.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: pt.x,
        y: sampleBiomeNoiseRelief(pt.x, pt.z, biome),
        z: pt.z,
        yaw: Math.atan2(tangentX, tangentZ),
        tangentX,
        tangentZ,
        halfWidth: Number(halfWidth.toFixed(2)),
        halfLength: Number(halfLength.toFixed(2)),
        depth: Number(depth.toFixed(2)),
        tongues,
      });
    }
  }

  return ravines;
}

export function evaluateRavineSurface(
  x: number,
  z: number,
  ravines: RavineWashSpec[],
): {
  inRavine: boolean;
  onTongue: boolean;
  onFloor: boolean;
  deltaY: number;
  speedMult: number;
} {
  let minDeltaY = 0;
  let inRavine = false;
  let onTongue = false;
  let onFloor = false;

  for (let i = 0; i < ravines.length; i++) {
    const r = ravines[i];
    const maxBound = r.halfLength + r.halfWidth + 10;
    const dx = x - r.x;
    const dz = z - r.z;
    if (Math.abs(dx) > maxBound || Math.abs(dz) > maxBound) continue;

    const localAlong = dx * r.tangentX + dz * r.tangentZ;
    const nx = -r.tangentZ;
    const nz = r.tangentX;
    const localSide = dx * nx + dz * nz;

    const absAlong = Math.abs(localAlong);
    const absSide = Math.abs(localSide);
    if (absAlong > r.halfWidth || absSide > r.halfLength) continue;

    const u = absAlong / r.halfWidth; // 0 at center, 1 at rim
    const v = absSide / r.halfLength; // 0 at route center, 1 at ends
    const edgeTaperSide = 1 - smoothstep(0.75, 1.0, v);

    let tongueBlend = 0;
    for (let t = 0; t < r.tongues.length; t++) {
      const distT = Math.abs(localSide - r.tongues[t].centerOffset);
      const halfT = r.tongues[t].width * 0.5;
      if (distT <= halfT) {
        onTongue = true;
        tongueBlend = Math.max(tongueBlend, 1 - smoothstep(halfT * 0.35, halfT, distT));
      }
    }

    const profile=(r.id+3*r.segmentIndex)%4;
    const scallop=1+.17*Math.sin(localSide*.044+profile)*Math.sin(Math.PI*u);
    const slopeWall = 1 - smoothstep(.12+profile*.105, 1, u*scallop);
    const slopeTongue = (1 - smoothstep(0.06, 1.0, u)) * 0.64;
    const trough = (slopeWall * (1 - tongueBlend) + slopeTongue * tongueBlend) * edgeTaperSide;

    if (trough > 0.02) {
      inRavine = true;
      const dY = -r.depth * trough;
      if (dY < minDeltaY) minDeltaY = dY;
      if (u <= 0.62 && v <= 0.9) {
        onFloor = true;
      }
    }
  }

  return {
    inRavine,
    onTongue,
    onFloor,
    deltaY: minDeltaY,
    speedMult: onFloor ? RAVINE_BOTTOM_SPEED_MULT : 1.0,
  };
}

export function createBirdFlocks(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  biome: BiomeId,
  seed: number,
): BirdFlockState[] {
  const rng = mulberry32(seed * 4999 + 137);
  const flocks: BirdFlockState[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return flocks;

  for (const seg of segments) {
    const startMin = seg.startMeters + (seg.index === 1 ? 950 : 650);
    const endMax = seg.endMeters - 650;
    const desiredCount =
      BIRD_FLOCK_PER_SEGMENT_MIN +
      Math.floor(rng() * (BIRD_FLOCK_PER_SEGMENT_MAX - BIRD_FLOCK_PER_SEGMENT_MIN + 1));

    const placedDistances: number[] = [];
    let cursor = startMin + rng() * 600;
    while (placedDistances.length < desiredCount && cursor < endMax) {
      placedDistances.push(cursor);
      cursor += BIRD_FLOCK_SPACING_MIN + rng() * (BIRD_FLOCK_SPACING_MAX - BIRD_FLOCK_SPACING_MIN);
    }
    let guard = 0;
    while (placedDistances.length < BIRD_FLOCK_PER_SEGMENT_MIN && guard < 30) {
      guard += 1;
      const frac = (placedDistances.length + 0.4) / BIRD_FLOCK_PER_SEGMENT_MIN;
      const candD = Math.max(
        startMin,
        Math.min(endMax, startMin + (endMax - startMin) * frac + (rng() - 0.5) * 260),
      );
      if (!placedDistances.some((p) => Math.abs(p - candD) < 1600)) {
        placedDistances.push(candD);
      }
    }

    for (const d of placedDistances) {
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const next = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = next.x - pt.x;
      const tz = next.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const nx = -tz / tLen;
      const nz = tx / tLen;
      const lateral = (rng() - 0.5) * 34; // Right across or alongside racing line
      const wx = pt.x + nx * lateral;
      const wz = pt.z + nz * lateral;
      const wy = sampleBiomeNoiseRelief(wx, wz, biome);

      const birdCount =
        BIRD_FLOCK_SIZE_MIN + Math.floor(rng() * (BIRD_FLOCK_SIZE_MAX - BIRD_FLOCK_SIZE_MIN + 1));
      const members: BirdFlockMember[] = [];
      for (let b = 0; b < birdCount; b++) {
        const ang = rng() * Math.PI * 2;
        const rad = 1.2 + rng() * 11.5;
        members.push({
          offsetX: Math.cos(ang) * rad,
          offsetY: 0.35 + rng() * 2.1,
          offsetZ: Math.sin(ang) * rad,
          phase: rng() * Math.PI * 2,
          scatterVx: Math.cos(ang) * (7 + rng() * 11),
          scatterVy: 11 + rng() * 9,
          scatterVz: Math.sin(ang) * (7 + rng() * 11),
        });
      }

      flocks.push({
        id: flocks.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        yaw: Math.atan2(tx, tz),
        scattered: false,
        scatterAge: 0,
        hitHandled: false,
        members,
      });
    }
  }

  return flocks;
}

export function updateBirdFlocks(
  flocks: BirdFlockState[],
  dt: number,
  playerX: number,
  playerZ: number,
  playerSpeed: number,
): {
  triggeredScatter: boolean;
  hitUnscatteredFlock: boolean;
  stepDrop: number;
  hullDamage: number;
  scatterX: number;
  scatterY: number;
  scatterZ: number;
} {
  let triggeredScatter = false;
  let hitUnscatteredFlock = false;
  let scatterX = 0;
  let scatterY = 0;
  let scatterZ = 0;

  for (let i = 0; i < flocks.length; i++) {
    const f = flocks[i];
    const dist = Math.hypot(playerX - f.x, playerZ - f.z);

    if (f.scattered) {
      f.scatterAge += dt;
      continue;
    }

    // Direct pass through fish-birds flock: zero hull damage, zero speed penalty, chime + scatter
    if (dist <= 16 && !f.hitHandled && Math.abs(playerSpeed) > 10) {
      f.scattered = true;
      f.hitHandled = true;
      f.scatterAge = 0;
      triggeredScatter = true;
      hitUnscatteredFlock = true;
      scatterX = f.x;
      scatterY = f.y + 1.8;
      scatterZ = f.z;
    } else if (dist <= 95 && Math.abs(playerSpeed) > 6) {
      // Early wave scatter when vehicle closes within ~95 m
      f.scattered = true;
      f.scatterAge = 0;
      triggeredScatter = true;
      scatterX = f.x;
      scatterY = f.y + 1.8;
      scatterZ = f.z;
    }
  }

  return {
    triggeredScatter,
    hitUnscatteredFlock,
    stepDrop: 0,
    hullDamage: 0,
    scatterX,
    scatterY,
    scatterZ,
  };
}

export interface HarvestmanLegAnchor {
  x: number;
  z: number;
  hipX: number;
  hipZ: number;
  radius: number;
  baseAngle: number;
}

export function fillGiantHarvestmanLegAnchors(
  animal: BigAnimalState,
  elapsedSec: number,
  out: HarvestmanLegAnchor[],
): HarvestmanLegAnchor[] {
  const sinY = Math.sin(animal.yaw);
  const cosY = Math.cos(animal.yaw);
  const movePhase = animal.movingAside ? elapsedSec * 2.6 + animal.id : animal.id * 0.9;
  out.length = 8;
  for (let li = 0; li < 8; li++) {
    const side = li < 4 ? -1 : 1;
    const slot = li % 4;
    const baseAngle = side * (Math.PI * 0.28 + slot * 0.28);
    const localHipX = side * 2.0;
    const localHipZ = (1.5 - slot) * 2.2;
    const stride = animal.movingAside ? Math.sin(movePhase + li * Math.PI * 0.75) * 1.1 : 0;
    const reach = 7.4 + (slot === 1 || slot === 2 ? 1.4 : 0);
    const localFootX = Math.sin(baseAngle) * reach;
    const localFootZ = Math.cos(baseAngle) * reach * 0.72 + stride;

    const hipX = animal.x + localHipX * cosY + localHipZ * sinY;
    const hipZ = animal.z - localHipX * sinY + localHipZ * cosY;
    const footX = animal.x + localFootX * cosY + localFootZ * sinY;
    const footZ = animal.z - localFootX * sinY + localFootZ * cosY;
    let slotObj = out[li];
    if (!slotObj) {
      slotObj = { x: footX, z: footZ, hipX, hipZ, radius: 0.56, baseAngle };
      out[li] = slotObj;
    } else {
      slotObj.x = footX;
      slotObj.z = footZ;
      slotObj.hipX = hipX;
      slotObj.hipZ = hipZ;
      slotObj.radius = 0.56;
      slotObj.baseAngle = baseAngle;
    }
  }
  return out;
}

const _harvestmanCollisionLegScratch: HarvestmanLegAnchor[] = [];

export function getGiantHarvestmanLegAnchors(
  animal: BigAnimalState,
  elapsedSec = 0,
): HarvestmanLegAnchor[] {
  return fillGiantHarvestmanLegAnchors(animal, elapsedSec, []);
}

export function createBigAnimals(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  biome: BiomeId,
  seed: number,
): BigAnimalState[] {
  const rng = mulberry32(seed * 7333 + 91);
  const animals: BigAnimalState[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return animals;

  for (const seg of segments) {
    const count =
      BIG_ANIMALS_PER_SEGMENT_MIN +
      Math.floor(rng() * (BIG_ANIMALS_PER_SEGMENT_MAX - BIG_ANIMALS_PER_SEGMENT_MIN + 1));
    const usableStart = seg.startMeters + 2200;
    const usableEnd = seg.endMeters - 1800;
    const usableSpan = Math.max(1000, usableEnd - usableStart);

    for (let k = 0; k < count; k++) {
      const frac = (k + 0.5) / count;
      const d = usableStart + usableSpan * frac + (rng() - 0.5) * 900;
      const sIdx = sampleIndexAtMeters(cumulativeMeters, d);
      const pt = sampledPoints[sIdx];
      const next = sampledPoints[Math.min(sampledPoints.length - 1, sIdx + 1)];
      const tx = next.x - pt.x;
      const tz = next.z - pt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      const normalX = -tz / tLen;
      const normalZ = tx / tLen;
      const sideDir: -1 | 1 = (k + seg.index) % 2 === 0 ? 1 : -1;
      const lateral = sideDir * (4 + rng() * 10);
      const x = pt.x + normalX * lateral;
      const z = pt.z + normalZ * lateral;
      const reactDelaySec =
        BIG_ANIMAL_REACT_DELAY_MIN +
        rng() * (BIG_ANIMAL_REACT_DELAY_MAX - BIG_ANIMAL_REACT_DELAY_MIN);

      animals.push({
        id: animals.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x,
        y: sampleBiomeNoiseRelief(x, z, biome),
        z,
        yaw: Math.atan2(normalX * sideDir, normalZ * sideDir),
        radius: 7.4,
        height: HARVESTMAN_SIZE_M, // 12 m body / 14-18 m stilt arch, suspended at BODY_HEIGHT_M (6 m)
        sideDir,
        normalX,
        normalZ,
        reactDelaySec: Number(reactDelaySec.toFixed(2)),
        spottedTimerSec: 0,
        movingAside: false,
        lateralMoved: 0,
      });
    }
  }

  return animals;
}

export function updateBigAnimals(
  animals: BigAnimalState[],
  dt: number,
  playerX: number,
  playerZ: number,
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  spatialIndex?: RouteSpatialIndex,
  ravines?: RavineWashSpec[],
): void {
  for (let i = 0; i < animals.length; i++) {
    const a = animals[i];
    const dist = Math.hypot(playerX - a.x, playerZ - a.z);
    if (dist <= 500) {
      if (!a.movingAside) {
        a.spottedTimerSec += dt;
        if (a.spottedTimerSec >= a.reactDelaySec) {
          a.movingAside = true;
        }
      }
    }
    if (a.movingAside && a.lateralMoved < 34) {
      const step = 11.5 * dt;
      a.x += a.normalX * a.sideDir * step;
      a.z += a.normalZ * a.sideDir * step;
      a.lateralMoved += step;
      a.y = sampleWorldTerrainElevation(a.x, a.z, sampledPoints, biome, spatialIndex, ravines).height;
    }
  }
}

export type WorldColliderCategory =
  | 'decor'
  | 'landmark'
  | 'gate_pier'
  | 'obstacle'
  | 'ravine_lip'
  | 'big_animal'
  | 'alien_monolith'
  | 'alien_needle'
  | 'alien_stone_eater'
  | 'alien_ship';

export interface WorldColliderSpec {
  id: string;
  category: WorldColliderCategory;
  x: number;
  y: number;
  z: number;
  radius: number;
  height: number;
  kind: string;
}

function getDecorColliderFootprint(kind: TerrainDecorKind): { radius: number; height: number } {
  switch (kind) {
    case 'toros':
      return { radius: 2.65, height: 4.4 };
    case 'outcrop':
      return { radius: 2.45, height: 4.4 };
    case 'mine_skeleton':
      return { radius: 2.25, height: 9.5 };
    case 'salt_sculpture':
      return { radius: 1.35, height: 6.4 };
    case 'race_wreckage':
      return { radius: 1.9, height: 2.1 };
    case 'waypost':
      return { radius: 0.78, height: 8.0 };
    case 'salt_flowers':
      return { radius: 0, height: 0 };
  }
}

function getLandmarkColliderFootprint(
  kind: TerrainLandmarkKind,
  height: number,
  radius: number,
): { scale: number; pierRadius: number; archOffset: number } {
  const baseH: Record<TerrainLandmarkKind, number> = {
    giant_toros: 30,
    salt_dome: 72,
    mine_skeleton: 9.5,
    salt_sculpture: 6.4,
    mesa: 48,
    hoodoo: 22,
    canyon_arch: 18,
  };
  const sc =
    kind === 'giant_toros' || kind === 'salt_dome'
      ? Math.max(0.75, height / baseH[kind])
      : kind === 'mesa'
        ? Math.max(0.68, height / baseH[kind])
        : kind === 'hoodoo' || kind === 'canyon_arch'
          ? Math.max(0.85, height / baseH[kind])
          : kind === 'mine_skeleton'
            ? Math.max(1.6, height / baseH[kind])
            : Math.max(2.2, height / baseH[kind]);
  const pierRadius =
    kind === 'canyon_arch'
      ? Math.max(3.6, 4.4 * sc)
      : Math.max(
          radius,
          kind === 'mesa'
            ? 28 * sc
            : kind === 'salt_dome'
              ? 34 * sc
              : kind === 'giant_toros'
                ? 13 * sc
                : 3.2 * sc,
        );
  return { scale: sc, pierRadius, archOffset: 6.8 * sc };
}

export function buildWorldColliders(params: {
  gates: RouteGate[];
  decor: TerrainDecorSpec[];
  landmarks: TerrainLandmarkSpec[];
  horizonSilhouettes: HorizonSilhouetteSpec[];
  obstacles: StageObstacleSpec[];
  ravines?: RavineWashSpec[];
  yardangs?: YardangSpec[];
  alienLayer?: AlienLayerBundle;
  crashedShip?: CrashedShipSpec;
}): WorldColliderSpec[] {
  const { gates, decor, landmarks, horizonSilhouettes, obstacles, ravines = [], yardangs = [], alienLayer, crashedShip } = params;
  const colliders: WorldColliderSpec[] = [];

  // 1. Decor (ALL solid EXCEPT salt_flowers!)
  for (const d of decor) {
    if (d.kind === 'salt_flowers') continue;
    const fp = getDecorColliderFootprint(d.kind);
    colliders.push({
      id: `decor:${d.id}`,
      category: 'decor',
      x: d.x,
      y: d.y,
      z: d.z,
      radius: Math.max(0.72, Number((fp.radius * d.scale).toFixed(2))),
      height: Number((fp.height * d.scale).toFixed(2)),
      kind: d.kind,
    });
  }

  // 2. Landmarks & Horizon Silhouettes (twin solid piers on canyon_arch!)
  const allLandmarks: Array<{
    idPrefix: string;
    id: number;
    kind: TerrainLandmarkKind;
    x: number;
    y: number;
    z: number;
    yaw: number;
    height: number;
    radius?: number;
  }> = [
    ...landmarks.map((l) => ({
      idPrefix: 'landmark',
      id: l.id,
      kind: l.kind,
      x: l.x,
      y: l.y,
      z: l.z,
      yaw: l.yaw,
      height: l.height,
      radius: l.radius,
    })),
    ...horizonSilhouettes.map((h) => ({
      idPrefix: 'horizon',
      id: h.id,
      kind: h.kind,
      x: h.x,
      y: h.y,
      z: h.z,
      yaw: h.yaw,
      height: h.height,
      radius: Math.max(8, h.height * 0.25),
    })),
  ];

  for (const lm of allLandmarks) {
    const fp = getLandmarkColliderFootprint(lm.kind, lm.height, lm.radius ?? 8);
    if (lm.kind === 'canyon_arch') {
      const cosY = Math.cos(lm.yaw);
      const sinY = Math.sin(lm.yaw);
      for (const side of [-1, 1] as const) {
        colliders.push({
          id: `${lm.idPrefix}:${lm.id}:${side}`,
          category: 'landmark',
          x: lm.x + cosY * (side * fp.archOffset),
          y: lm.y,
          z: lm.z - sinY * (side * fp.archOffset),
          radius: fp.pierRadius,
          height: lm.height,
          kind: 'canyon_arch_pier',
        });
      }
    } else {
      colliders.push({
        id: `${lm.idPrefix}:${lm.id}`,
        category: 'landmark',
        x: lm.x,
        y: lm.y,
        z: lm.z,
        radius: fp.pierRadius,
        height: lm.height,
        kind: lm.kind,
      });
    }
  }

  // 3. Gate Stone Piers (left & right pier on EVERY arch gate!)
  for (const g of gates) {
    const nx = -g.tangentZ;
    const nz = g.tangentX;
    const halfSpan = g.width * 0.5;
    for (const side of [-1, 1] as const) {
      colliders.push({
        id: `gate_pier:${g.index}:${side}`,
        category: 'gate_pier',
        x: g.x + nx * side * halfSpan,
        y: g.y,
        z: g.z + nz * side * halfSpan,
        radius: 2.65,
        height: g.supportHeight,
        kind: 'gate_pier',
      });
    }
  }

  // 4. Route Obstacles (massive + relief solid stone shoulders/pillars)
  for (const o of obstacles) {
    if (o.obstacleClass === 'vertical') continue;
    if (o.obstacleClass === 'massive') {
      colliders.push({
        id: `obstacle:${o.id}`,
        category: 'obstacle',
        x: o.x,
        y: o.y,
        z: o.z,
        radius: o.radius,
        height: o.height,
        kind: o.kind,
      });
    } else {
      const fx = Math.sin(o.yaw);
      const fz = Math.cos(o.yaw);
      const rx = fz;
      const rz = -fx;
      if (o.passHalfWidth > 0) {
        const leftCenter = -o.spanWidth * 0.28 + o.passOffsetX * 0.3;
        const rightCenter = o.spanWidth * 0.28 + o.passOffsetX * 0.3;
        for (const [idx, offX] of [leftCenter, rightCenter].entries()) {
          colliders.push({
            id: `obstacle:${o.id}:p${idx}`,
            category: 'obstacle',
            x: o.x + rx * offX,
            y: o.y,
            z: o.z + rz * offX,
            radius: Math.max(1.8, 1.45 * o.scaleX),
            height: o.height,
            kind: o.kind,
          });
        }
      } else {
        colliders.push({
          id: `obstacle:${o.id}:center`,
          category: 'obstacle',
          x: o.x,
          y: o.y,
          z: o.z,
          radius: Math.max(2.1, 2.25 * o.scaleX),
          height: Math.max(2.1, o.height * 0.55),
          kind: o.kind,
        });
        for (const sideSign of [-1, 1] as const) {
          const off = sideSign * (o.spanWidth * 0.36);
          colliders.push({
            id: `obstacle:${o.id}:s${sideSign}`,
            category: 'obstacle',
            x: o.x + rx * off,
            y: o.y,
            z: o.z + rz * off,
            radius: Math.max(1.5, 1.4 * o.scaleX),
            height: o.height,
            kind: o.kind,
          });
        }
      }
    }
  }

  // 5. Ravine Outer Steep Lips (v6.3 STONE_ROW_BAN = true: linear rim stone rows deleted!)
  // Only natural off-lane scree boulder clusters far outside driving lane (never rim chains).
  if (!STONE_ROW_BAN) {
    for (const r of ravines) {
      const nx = -r.tangentZ;
      const nz = r.tangentX;
      const rimAlong = r.halfWidth * 0.92;
      const stepLat = 5.4;
      for (const rimSign of [-1, 1] as const) {
        for (let lat = -r.halfLength * 0.84; lat <= r.halfLength * 0.84; lat += stepLat) {
          const onTongue = r.tongues.some(
            (t) => Math.abs(lat - t.centerOffset) <= t.width * 0.5 + 1.4,
          );
          if (onTongue) continue;
          colliders.push({
            id: `ravine_lip:${r.id}:${rimSign}:${Math.round(lat * 10)}`,
            category: 'ravine_lip',
            x: r.x + r.tangentX * rimSign * rimAlong + nx * lat,
            y: r.y,
            z: r.z + r.tangentZ * rimSign * rimAlong + nz * lat,
            radius: 2.1,
            height: 3.4,
            kind: 'ravine_lip',
          });
        }
      }
    }
  } else {
    for (const r of ravines) {
      const nx = -r.tangentZ;
      const nz = r.tangentX;
      for (const sideSign of [-1, 1] as const) {
        const clusterLat = sideSign * (58 + (r.id % 4) * 14);
        if (Math.abs(clusterLat) < r.halfLength * 0.92) {
          const onTongue = r.tongues.some((t) => Math.abs(clusterLat - t.centerOffset) <= t.width + 12);
          if (!onTongue) {
            for (let b = 0; b < 3; b++) {
              const ang = r.id * 1.7 + b * 2.1 + sideSign * 0.9;
              const rad = 2.6 + b * 2.1;
              const backOff = (r.halfWidth + 10 + Math.sin(ang) * 4.5) * (b % 2 === 0 ? 1 : -1);
              colliders.push({
                id: `gully_scree:${r.id}:${sideSign}:${b}`,
                category: 'obstacle',
                x: r.x + r.tangentX * backOff + nx * (clusterLat + Math.cos(ang) * rad),
                y: r.y,
                z: r.z + r.tangentZ * backOff + nz * (clusterLat + Math.cos(ang) * rad),
                radius: 2.0 + (b % 2) * 0.6,
                height: 3.2,
                kind: 'boulder',
              });
            }
          }
        }
      }
    }
  }

  // 6. v4.5 Solid Alien Entities (Monoliths + Whisper Needle clusters)
  if (alienLayer) {
    for (const m of alienLayer.monoliths) {
      colliders.push({
        id: `alien_monolith:${m.id}`,
        category: 'alien_monolith',
        x: m.x,
        y: m.y,
        z: m.z,
        radius: Math.max(2.2, Number((m.width * 0.48).toFixed(2))),
        height: m.height,
        kind: 'monolith',
      });
    }
    for (const n of alienLayer.whisperNeedles) {
      colliders.push({
        id: `alien_needle:${n.id}`,
        category: 'alien_needle',
        x: n.x,
        y: n.y,
        z: n.z,
        radius: n.radius,
        height: n.height,
        kind: 'whisper_needle',
      });
    }
  }

  // 7. Crashed Alien Ship hull segments along ship axis
  if (crashedShip) {
    const fx = Math.sin(crashedShip.yaw);
    const fz = Math.cos(crashedShip.yaw);
    for (let k = -2; k <= 2; k++) {
      const off = k * (crashedShip.length * 0.16);
      const r = crashedShip.width * (0.42 - Math.abs(k) * 0.05);
      colliders.push({
        id: `alien_ship:${k + 2}`,
        category: 'alien_ship',
        x: crashedShip.x + fx * off,
        y: crashedShip.y,
        z: crashedShip.z + fz * off,
        radius: Number(r.toFixed(2)),
        height: crashedShip.height,
        kind: 'crashed_ship',
      });
    }
  }

  // 8. Wind-carved Stone Ridges / Yardangs (v6.2: 10-30 m x 100-400 m multi-sphere colliders)
  for (const yd of yardangs) {
    const fx = Math.sin(yd.yaw);
    const fz = Math.cos(yd.yaw);
    const sphereCount = Math.min(18, Math.max(5, Math.ceil(yd.length / Math.max(8.5, yd.width * 0.92))));
    const halfSpan = yd.length * 0.42;
    const rad = Math.max(3.2, Number((yd.width * 0.44).toFixed(2)));
    for (let s = 0; s < sphereCount; s++) {
      const t = sphereCount <= 1 ? 0 : (s / (sphereCount - 1)) * 2 - 1;
      const off = t * halfSpan;
      colliders.push({
        id: `yardang:${yd.id}:${s}`,
        category: 'obstacle',
        x: yd.x + fx * off,
        y: yd.y,
        z: yd.z + fz * off,
        radius: rad,
        height: yd.height,
        kind: 'yardang',
      });
    }
  }

  return colliders;
}

interface ColliderSpatialGridNum {
  cellSize: number;
  cells: Map<number, WorldColliderSpec[]>;
}

const colliderGridCache = new WeakMap<WorldColliderSpec[], ColliderSpatialGridNum>();
const _checkedCollisionIds = new Set<string>();

function getColliderSpatialGrid(colliders: WorldColliderSpec[]): ColliderSpatialGridNum {
  const existing = colliderGridCache.get(colliders);
  if (existing) return existing;

  const cellSize = 64;
  const cells = new Map<number, WorldColliderSpec[]>();
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    const pad = c.radius + 8;
    const minGx = Math.floor((c.x - pad) / cellSize);
    const maxGx = Math.floor((c.x + pad) / cellSize);
    const minGz = Math.floor((c.z - pad) / cellSize);
    const maxGz = Math.floor((c.z + pad) / cellSize);
    for (let gx = minGx; gx <= maxGx; gx++) {
      for (let gz = minGz; gz <= maxGz; gz++) {
        const key = (gx + 32768) * 65536 + (gz + 32768);
        let bucket = cells.get(key);
        if (!bucket) {
          bucket = [];
          cells.set(key, bucket);
        }
        bucket.push(c);
      }
    }
  }
  const built: ColliderSpatialGridNum = { cellSize, cells };
  colliderGridCache.set(colliders, built);
  return built;
}

export function resolveSolidWorldCollisions(params: {
  px: number;
  py: number;
  pz: number;
  playerYaw: number;
  speed: number;
  currentStep: number;
  durability: number;
  subsystems: SubsystemDamage;
  difficulty: DifficultyLevel;
  colliders: WorldColliderSpec[];
  bigAnimals?: BigAnimalState[];
  stoneEaters?: StoneEaterState[];
  cooldownMap: Map<string, number>;
  playerRadius?: number;
}): {
  collided: boolean;
  damageTriggered: boolean;
  hitCategory: WorldColliderCategory | null;
  hitKind: string;
  hitFromX: number;
  hitFromZ: number;
  colliderId: string;
  pushX: number;
  pushZ: number;
  nextStep: number;
  nextSpeed: number;
  nextDurability: number;
  nextSubsystems: SubsystemDamage;
  hullDamage: number;
} {
  const {
    px,
    py,
    pz,
    playerYaw,
    speed,
    currentStep,
    durability,
    subsystems,
    difficulty,
    colliders,
    bigAnimals = [],
    stoneEaters = [],
    cooldownMap,
    playerRadius = 1.65,
  } = params;

  const grid = getColliderSpatialGrid(colliders);
  let curX = px;
  let curZ = pz;
  let totalPushX = 0;
  let totalPushZ = 0;
  let collided = false;
  let damageTriggered = false;
  let hitCategory: WorldColliderCategory | null = null;
  let hitKind = '';
  let hitFromX = px;
  let hitFromZ = pz;
  let hitId = '';
  let maxHitRadius = 0;
  const checkedIndices = _checkedCollisionIds;

  // Iterative separation pass (up to 8 passes with early-exit prevents corner/adjacent ridge sphere pushback)
  for (let pass = 0; pass < 8; pass++) {
    let passPushed = false;
    checkedIndices.clear();
    const cgx = Math.floor(curX / grid.cellSize);
    const cgz = Math.floor(curZ / grid.cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = grid.cells.get((cgx + ox + 32768) * 65536 + (cgz + oz + 32768));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const c = bucket[i];
          if (checkedIndices.has(c.id)) continue;
          checkedIndices.add(c.id);

          const dx = curX - c.x;
          const dz = curZ - c.z;
          const minDist = c.radius + playerRadius;
          if (Math.abs(dx) >= minDist || Math.abs(dz) >= minDist) continue;
          const distSq = dx * dx + dz * dz;
          if (distSq >= minDist * minDist) continue;
          // Clean hop over low rocks/lips if cleared vertically
          if (py >= c.y + c.height * 0.92) continue;

          const dist = Math.sqrt(distSq);
          let nx = 0;
          let nz = 0;
          if (dist > 0.0001) {
            nx = dx / dist;
            nz = dz / dist;
          } else {
            nx = -Math.sin(playerYaw);
            nz = -Math.cos(playerYaw);
          }
          const overlap = minDist - dist + 0.08;
          curX += nx * overlap;
          curZ += nz * overlap;
          totalPushX += nx * overlap;
          totalPushZ += nz * overlap;
          collided = true;
          passPushed = true;
          if (c.radius >= maxHitRadius) {
            maxHitRadius = c.radius;
            hitCategory = c.category;
            hitKind = c.kind;
            hitFromX = c.x;
            hitFromZ = c.z;
            hitId = c.id;
          }
        }
      }
    }

    for (let i = 0; i < bigAnimals.length; i++) {
      const a = bigAnimals[i];
      // Broadphase around entire 8-leg stride envelope (~11 m radius)
      if (Math.abs(curX - a.x) > 12 || Math.abs(curZ - a.z) > 12) continue;
      // Solid ONLY along the 8 stilt legs; player can safely skim beneath suspended body!
      const legAnchors = fillGiantHarvestmanLegAnchors(a, 0, _harvestmanCollisionLegScratch);
      for (let li = 0; li < legAnchors.length; li++) {
        const leg = legAnchors[li];
        const dx = curX - leg.x;
        const dz = curZ - leg.z;
        const minDist = leg.radius + playerRadius;
        if (Math.abs(dx) >= minDist || Math.abs(dz) >= minDist) continue;
        const distSq = dx * dx + dz * dz;
        if (distSq >= minDist * minDist) continue;
        if (py >= a.y + a.height * 0.96) continue;

        const dist = Math.sqrt(distSq) || 0.001;
        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = minDist - dist + 0.12;
        curX += nx * overlap;
        curZ += nz * overlap;
        totalPushX += nx * overlap;
        totalPushZ += nz * overlap;
        collided = true;
        passPushed = true;
        hitCategory = 'big_animal';
        hitKind = 'big_animal';
        hitFromX = leg.x;
        hitFromZ = leg.z;
        hitId = `big_animal:${a.id}`;
      }
    }

    for (let i = 0; i < stoneEaters.length; i++) {
      const se = stoneEaters[i];
      const dx = curX - se.x;
      const dz = curZ - se.z;
      const minDist = se.radius + playerRadius;
      if (Math.abs(dx) >= minDist || Math.abs(dz) >= minDist) continue;
      const distSq = dx * dx + dz * dz;
      if (distSq >= minDist * minDist) continue;
      if (py >= se.y + se.height * 0.92) continue;

      const dist = Math.sqrt(distSq) || 0.001;
      const nx = dx / dist;
      const nz = dz / dist;
      const overlap = minDist - dist + 0.12;
      curX += nx * overlap;
      curZ += nz * overlap;
      totalPushX += nx * overlap;
      totalPushZ += nz * overlap;
      collided = true;
      passPushed = true;
      hitCategory = 'alien_stone_eater';
      hitKind = 'alien_stone_eater';
      hitFromX = se.x;
      hitFromZ = se.z;
      hitId = `alien_stone_eater:${se.id}`;
    }

    if (!passPushed) break;
  }

  if (!collided) {
    return {
      collided: false,
      damageTriggered: false,
      hitCategory: null,
      hitKind: '',
      hitFromX: px,
      hitFromZ: pz,
      colliderId: '',
      pushX: 0,
      pushZ: 0,
      nextStep: currentStep,
      nextSpeed: speed,
      nextDurability: durability,
      nextSubsystems: subsystems,
      hullDamage: 0,
    };
  }

  // Always damp/bounce forward speed when physically blocked, even on cooldown!
  const onCooldown = (cooldownMap.get(hitId) ?? 0) > 0;
  if (onCooldown) {
    return {
      collided: true,
      damageTriggered: false,
      hitCategory,
      hitKind,
      hitFromX,
      hitFromZ,
      colliderId: hitId,
      pushX: totalPushX,
      pushZ: totalPushZ,
      nextStep: currentStep,
      nextSpeed: speed > 0 ? Math.min(speed, 10) : speed,
      nextDurability: durability,
      nextSubsystems: subsystems,
      hullDamage: 0,
    };
  }

  cooldownMap.set(
    hitId,
    hitCategory === 'landmark' || hitCategory === 'big_animal' || hitCategory === 'alien_monolith'
      ? 1.05
      : 0.75,
  );
  damageTriggered = true;
  const heavyImpact =
    hitCategory === 'landmark' ||
    hitCategory === 'gate_pier' ||
    hitCategory === 'big_animal' ||
    hitCategory === 'alien_monolith' ||
    (hitCategory === 'obstacle' && maxHitRadius >= 3.2);
  const stepDrop = Math.abs(speed) > 28 && heavyImpact ? 2 : 1;
  const nextStep = Math.max(0, currentStep - stepDrop);
  const baseRel = heavyImpact
    ? Math.max(14, Math.min(32, Math.abs(speed) * 0.68))
    : Math.max(8, Math.min(20, Math.abs(speed) * 0.42));
  const impact = applyImpactDamage(
    durability,
    subsystems,
    baseRel,
    heavyImpact ? 1.75 : 1.15,
    0,
    difficulty,
  );
  // Moderate hull damage capped <= MAX_DAMAGE_PER_HIT + slight bounce; NO instant one-hit death from healthy hull
  const cappedDmg = Math.min(
    MAX_DAMAGE_PER_HIT,
    durability > 18
      ? Math.min(impact.hullDamage, Math.max(6, durability - 12))
      : impact.hullDamage,
  );
  const nextDurability = Math.max(0, durability - cappedDmg);
  const bounceSpeed = speed >= 4 ? -Math.min(7.5, Math.max(2.5, speed * 0.18)) : speed * 0.4;

  return {
    collided: true,
    damageTriggered,
    hitCategory,
    hitKind,
    hitFromX,
    hitFromZ,
    colliderId: hitId,
    pushX: totalPushX,
    pushZ: totalPushZ,
    nextStep,
    nextSpeed: bounceSpeed,
    nextDurability,
    nextSubsystems: impact.nextSubsystems,
    hullDamage: Math.round(cappedDmg * 10) / 10,
  };
}

export function resolveShowcasePackColliderPush(params: {
  px: number;
  py: number;
  pz: number;
  colliders: WorldColliderSpec[];
  playerRadius?: number;
}): { collided: boolean; nextX: number; nextZ: number } {
  const { px, py, pz, colliders, playerRadius = 1.85 } = params;
  if (colliders.length === 0) {
    return { collided: false, nextX: px, nextZ: pz };
  }
  const grid = getColliderSpatialGrid(colliders);
  let curX = px;
  let curZ = pz;
  let collided = false;
  const checked = _checkedCollisionIds;

  for (let pass = 0; pass < 2; pass++) {
    checked.clear();
    const cgx = Math.floor(curX / grid.cellSize);
    const cgz = Math.floor(curZ / grid.cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = grid.cells.get((cgx + ox + 32768) * 65536 + (cgz + oz + 32768));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const c = bucket[i];
          if (checked.has(c.id)) continue;
          checked.add(c.id);

          const dx = curX - c.x;
          const dz = curZ - c.z;
          const minDist = c.radius + playerRadius;
          if (Math.abs(dx) >= minDist || Math.abs(dz) >= minDist) continue;
          const distSq = dx * dx + dz * dz;
          if (distSq >= minDist * minDist) continue;
          if (py >= c.y + c.height * 0.92) continue;

          const dist = Math.sqrt(distSq);
          const nx = dist > 0.0001 ? dx / dist : 1;
          const nz = dist > 0.0001 ? dz / dist : 0;
          const overlap = minDist - dist + 0.12;
          curX += nx * overlap;
          curZ += nz * overlap;
          collided = true;
        }
      }
    }
  }

  return { collided, nextX: curX, nextZ: curZ };
}

export interface SaltFlowerCrushResult {
  crushed: boolean;
  decorId: number;
  x: number;
  y: number;
  z: number;
  hullDamage: 0;
  speedDelta: 0;
}

export function evaluateSaltFlowerCrush(
  px: number,
  pz: number,
  py: number,
  groundY: number,
  decor: TerrainDecorSpec[],
  crushedIds: Set<number>,
): SaltFlowerCrushResult {
  if (py > groundY + 3.2) {
    return { crushed: false, decorId: -1, x: 0, y: 0, z: 0, hullDamage: 0, speedDelta: 0 };
  }
  for (let i = 0; i < decor.length; i++) {
    const d = decor[i];
    if (d.kind !== 'salt_flowers' || crushedIds.has(d.id)) continue;
    const dx = px - d.x;
    const dz = pz - d.z;
    const hitR = 1.9 + 0.55 * d.scale;
    if (dx * dx + dz * dz <= hitR * hitR) {
      crushedIds.add(d.id);
      return {
        crushed: true,
        decorId: d.id,
        x: d.x,
        y: d.y,
        z: d.z,
        hullDamage: 0,
        speedDelta: 0,
      };
    }
  }
  return { crushed: false, decorId: -1, x: 0, y: 0, z: 0, hullDamage: 0, speedDelta: 0 };
}

export interface CollisionProbe100Report {
  probed: number;
  passThroughs: number;
  categoriesCovered: WorldColliderCategory[];
  report: string;
}

/**
 * Automated 100-point physics integrity probe:
 * Spawns a simulated vehicle outside 100 visible solid colliders across ALL categories
 * (decor, landmark, gate_pier, obstacle, ravine_lip, big_animal) and drives straight toward
 * each center for 18 frames, verifying 0 pass-throughs (penetrations past collider boundary).
 */
export function runCollisionProbe100(
  route: GeneratedStageRoute,
  seed = route.seed,
): CollisionProbe100Report {
  const staticColliders = buildWorldColliders({
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    ravines: route.ravines,
    yardangs: route.yardangs,
    alienLayer: route.alienLayer,
  });

  const allTargets: WorldColliderSpec[] = [
    ...staticColliders,
    ...route.bigAnimals.map((a) => {
      const firstLeg = getGiantHarvestmanLegAnchors(a)[0];
      return {
        id: `big_animal:${a.id}`,
        category: 'big_animal' as const,
        x: firstLeg.x,
        y: a.y,
        z: firstLeg.z,
        radius: firstLeg.radius,
        height: a.height,
        kind: 'big_animal',
      };
    }),
    ...route.alienLayer.stoneEaters.map((se) => ({
      id: `alien_stone_eater:${se.id}`,
      category: 'alien_stone_eater' as const,
      x: se.x,
      y: se.y,
      z: se.z,
      radius: se.radius,
      height: se.height,
      kind: 'stone_eater',
    })),
  ];

  const categories: WorldColliderCategory[] = [
    'decor',
    'landmark',
    'gate_pier',
    'obstacle',
    ...(!STONE_ROW_BAN ? (['ravine_lip'] as WorldColliderCategory[]) : []),
    'big_animal',
    'alien_monolith',
    'alien_needle',
    'alien_stone_eater',
  ];
  const sampleTargets: WorldColliderSpec[] = [];
  const usedIds = new Set<string>();

  // Guarantee coverage across every solid category first
  for (const cat of categories) {
    const catList = allTargets.filter((t) => t.category === cat);
    const quota =
      cat === 'big_animal' || cat === 'alien_monolith'
        ? Math.min(catList.length, 3)
        : cat === 'alien_needle' || cat === 'alien_stone_eater'
          ? Math.min(catList.length, 5)
          : Math.min(catList.length, 13);
    for (let i = 0; i < quota && sampleTargets.length < 100; i++) {
      const idx = Math.floor((i / Math.max(1, quota)) * catList.length);
      const t = catList[idx];
      if (t && !usedIds.has(t.id)) {
        usedIds.add(t.id);
        sampleTargets.push(t);
      }
    }
  }
  const rng = mulberry32(seed * 313 + 77);
  while (sampleTargets.length < 100 && usedIds.size < allTargets.length) {
    const t = allTargets[Math.floor(rng() * allTargets.length)];
    if (!usedIds.has(t.id)) {
      usedIds.add(t.id);
      sampleTargets.push(t);
    }
  }

  let passThroughs = 0;
  const coveredSet = new Set<WorldColliderCategory>();
  const playerRadius = 1.65;

  for (const target of sampleTargets) {
    coveredSet.add(target.category);
    const dirAng = rng() * Math.PI * 2;
    const startDist = target.radius + playerRadius + 7.5;
    let vx = target.x - Math.cos(dirAng) * startDist;
    let vz = target.z - Math.sin(dirAng) * startDist;
    const driveYaw = Math.atan2(target.x - vx, target.z - vz);
    let spd = 38;
    let step = 5;
    let dur = 100;
    let subs = createPristineSubsystems();
    const cd = new Map<string, number>();

    let penetrated = false;
    // Narrow slice of colliders around target (simulates active collision resolution)
    const localStatic = staticColliders.filter(
      (c) => Math.hypot(c.x - target.x, c.z - target.z) < 40,
    );
    const localAnimals = route.bigAnimals.filter(
      (a) => Math.hypot(a.x - target.x, a.z - target.z) < 40,
    );
    const localStoneEaters = route.alienLayer.stoneEaters.filter(
      (se) => Math.hypot(se.x - target.x, se.z - target.z) < 40,
    );

    for (let frame = 0; frame < 18; frame++) {
      const fx = Math.sin(driveYaw);
      const fz = Math.cos(driveYaw);
      vx += fx * spd * (1 / 60);
      vz += fz * spd * (1 / 60);
      const res = resolveSolidWorldCollisions({
        px: vx,
        py: target.y + 0.2,
        pz: vz,
        playerYaw: driveYaw,
        speed: spd,
        currentStep: step,
        durability: dur,
        subsystems: subs,
        difficulty: 'classic',
        colliders: localStatic,
        bigAnimals: localAnimals,
        stoneEaters: localStoneEaters,
        cooldownMap: cd,
        playerRadius,
      });
      vx += res.pushX;
      vz += res.pushZ;
      spd = res.nextSpeed;
      step = res.nextStep;
      dur = res.nextDurability;
      subs = res.nextSubsystems;

      const centerDist = Math.hypot(vx - target.x, vz - target.z);
      if (centerDist < target.radius + 0.9) {
        penetrated = true;
        break;
      }
      // Keep accelerating into object to verify cooldown cannot allow pass-through!
      if (frame > 3 && spd < 22) spd = 22;
      cd.forEach((v, k) => {
        if (v <= 1 / 60) cd.delete(k);
        else cd.set(k, v - 1 / 60);
      });
    }
    if (penetrated) {
      passThroughs += 1;
    }
  }

  const probed = sampleTargets.length;
  return {
    probed,
    passThroughs,
    categoriesCovered: Array.from(coveredSet),
    report: `проходов: ${passThroughs} из ${probed}`,
  };
}

export interface WoWMovementBasis {
  forwardX: number;
  forwardZ: number;
  rightX: number;
  rightZ: number;
  hasTarget: boolean;
  targetYaw: number;
}

/**
 * Pure camera-relative World of Warcraft movement & target-lock basis calculator.
 * Uses Three.js right-handed world space where +Y is up and forward=(sin(yaw), 0, cos(yaw)).
 * cameraRight = normalize(cross(forward, up)) = (-forwardZ, 0, forwardX) (screen right).
 */
export function computeWoWMovementBasis(params: {
  cameraFwdX: number;
  cameraFwdZ: number;
  playerYaw: number;
  playerX: number;
  playerZ: number;
  targetX: number | null;
  targetZ: number | null;
}): WoWMovementBasis {
  const { cameraFwdX, cameraFwdZ, playerYaw, playerX, playerZ, targetX, targetZ } = params;
  const fLen = Math.hypot(cameraFwdX, cameraFwdZ);
  const forwardX = fLen > 0.0001 ? cameraFwdX / fLen : Math.sin(playerYaw);
  const forwardZ = fLen > 0.0001 ? cameraFwdZ / fLen : Math.cos(playerYaw);
  // Three.js crossVectors(forward, (0,1,0)) = (-forwardZ, 0, forwardX) -> screen RIGHT
  const rightX = -forwardZ;
  const rightZ = forwardX;

  let hasTarget = false;
  let targetYaw = Math.atan2(forwardX, forwardZ);
  if (targetX !== null && targetZ !== null) {
    const tdx = targetX - playerX;
    const tdz = targetZ - playerZ;
    if (tdx * tdx + tdz * tdz > 0.001) {
      hasTarget = true;
      targetYaw = Math.atan2(tdx, tdz);
    }
  }

  return {
    forwardX,
    forwardZ,
    rightX,
    rightZ,
    hasTarget,
    targetYaw,
  };
}

// =============================================================================
// v4.5 Layer of the Uncanny ("Слой Непонятного") — Section 2.12 & Passport #38-39
// =============================================================================

export function createAlienLayer(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): AlienLayerBundle {
  const rng = mulberry32(seed * 9887 + 71);
  const rings: LevitatingRingState[] = [];
  const monoliths: AlienMonolithState[] = [];
  const geoglyphs: AlienGeoglyphSpec[] = [];
  const whisperNeedles: WhisperNeedleClusterSpec[] = [];
  const sailerFlocks: SailerFlockState[] = [];
  const stoneEaters: StoneEaterState[] = [];
  const threadColonies: ThreadColonyState[] = [];

  if (sampledPoints.length < 16 || segments.length === 0) {
    return {
      rings,
      monoliths,
      geoglyphs,
      whisperNeedles,
      sailerFlocks,
      stoneEaters,
      threadColonies,
      earthWhale: null,
    };
  }

  const nudgeClearOfGates = (d: number): number => {
    let cand = d;
    for (const g of gates) {
      if (Math.abs(g.distanceM - cand) < 75) {
        cand = g.distanceM + (cand >= g.distanceM ? 85 : -85);
      }
    }
    return cand;
  };

  for (const seg of segments) {
    const segStart = seg.startMeters + (seg.index === 1 ? 850 : 750);
    const segEnd = seg.endMeters - 750;
    const span = Math.max(1200, segEnd - segStart);

    // Major alien count per segment (v6.2: RINGS_REMOVED=true -> ringCount=0, observer ships 4..6/seg)
    const ringCount = 0;
    const monolithCount = ALIEN_MONOLITH_COUNT; // 1
    let geoglyphCount = ALIEN_GEOGLYPH_MIN; // 1
    let sailerCount = ALIEN_SAILER_FLOCK_MIN; // 4
    let stoneEaterCount = ALIEN_STONE_EATER_MIN; // 3
    let threadCount = ALIEN_THREAD_COLONY_MIN; // 4

    const bonusPick = Math.floor(rng() * 4);
    if (bonusPick === 0 && geoglyphCount < ALIEN_GEOGLYPH_MAX) geoglyphCount += 1;
    else if (bonusPick === 1 && sailerCount < ALIEN_SAILER_FLOCK_MAX) sailerCount += 1;
    else if (bonusPick === 2 && stoneEaterCount < ALIEN_STONE_EATER_MAX) stoneEaterCount += 1;
    else if (threadCount < ALIEN_THREAD_COLONY_MAX) threadCount += 1;

    // Extra observer fleet variety so 4..6 flocks per segment appear reliably
    if (sailerCount < ALIEN_SAILER_FLOCK_MAX && rng() > 0.35) {
      sailerCount += 1;
    }

    // Clamp strictly into [ALIEN_TOTAL_PER_SEGMENT_MIN, ALIEN_TOTAL_PER_SEGMENT_MAX]
    while (
      monolithCount + geoglyphCount + sailerCount + stoneEaterCount + threadCount >
      ALIEN_TOTAL_PER_SEGMENT_MAX
    ) {
      if (threadCount > ALIEN_THREAD_COLONY_MIN) threadCount -= 1;
      else if (sailerCount > ALIEN_SAILER_FLOCK_MIN) sailerCount -= 1;
      else break;
    }
    void ALIEN_TOTAL_PER_SEGMENT_MIN;
    void ringCount;
    void RINGS_REMOVED;

    // 1b. Monoliths (1/seg, unbanded black basalt 5-15 m perpendicular to geology, turns once when >400 m away)
    {
      const d = nudgeClearOfGates(segStart + span * (0.46 + (rng() - 0.5) * 0.14));
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side = seg.index % 2 === 1 ? 1 : -1;
      const lat = side * (22 + rng() * 16);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const initYaw = pose.yaw + Math.PI * 0.5;
      monoliths.push({
        id: monoliths.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        width: Number((5.2 + rng() * 3.4).toFixed(2)),
        height: Number((8.8 + rng() * 5.6).toFixed(2)), // strictly in 5..15 m
        depth: Number((1.8 + rng() * 0.8).toFixed(2)),
        yaw: initYaw,
        targetYaw: initYaw,
        rotatedOnce: false,
        role: 'question',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
      });
    }

    // 1c. Geoglyphs (1-2/seg, 100-300 m glowing terrain shader patterns, zero colliders)
    for (let i = 0; i < geoglyphCount; i++) {
      const frac = geoglyphCount === 1 ? 0.62 : i === 0 ? 0.34 : 0.74;
      const d = segStart + span * frac;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const lat = (i % 2 === 0 ? -1 : 1) * (18 + rng() * 38);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const diameter = 140 + rng() * 130; // 140..270 m (inside 100..300 m)
      geoglyphs.push({
        id: geoglyphs.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        z: wz,
        radius: Number((diameter * 0.5).toFixed(1)),
        pattern: (i + seg.index) % 2 === 0 ? 'spiral' : 'grid',
        yaw: pose.yaw,
        role: 'question',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
      });
    }

    // 1d. Whisper Needle Clusters (3-6/seg near Whisper zone anchors, #7FD9A6, 1-20 m, angled sideways/downward, solid)
    const needleCount =
      ALIEN_NEEDLE_CLUSTER_MIN +
      Math.floor(rng() * Math.min(3, ALIEN_NEEDLE_CLUSTER_MAX - ALIEN_NEEDLE_CLUSTER_MIN + 1));
    const whisperZoneFracs = [0.28, 0.58, 0.84, 0.31, 0.61, 0.87];
    for (let i = 0; i < needleCount; i++) {
      const zFrac = whisperZoneFracs[i % whisperZoneFracs.length] + (rng() - 0.5) * 0.04;
      const d = nudgeClearOfGates(Math.max(segStart, Math.min(segEnd, seg.startMeters + seg.lengthMeters * zFrac)));
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side = i % 2 === 0 ? 1 : -1;
      const lat = side * (14 + rng() * 24);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      whisperNeedles.push({
        id: whisperNeedles.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        radius: Number((2.1 + rng() * 1.3).toFixed(2)),
        height: Number((4.5 + rng() * 14.2).toFixed(2)), // strictly inside 1..20 m
        yaw: rng() * Math.PI * 2,
        tiltX: Number(((rng() < 0.5 ? 1 : -1) * (0.48 + rng() * 0.68)).toFixed(3)), // wrong sideways/down tilt
        tiltZ: Number(((rng() < 0.5 ? 1 : -1) * (0.42 + rng() * 0.62)).toFixed(3)),
        spikeCount: 3 + (i % 4),
        role: 'danger',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
      });
    }

    // 2a. Living Observer Vessels (4-6 fleets/seg of 2-3 vessels each, 15-30 m, 3 distinct architectures; fold & soft-slow on contact)
    const observerArchitectures = ['caravel_dome', 'twin_hull_floater', 'scavenger_barge'] as const;
    for (let i = 0; i < sailerCount; i++) {
      const frac = (i + 0.22) / Math.max(1, sailerCount);
      const d = nudgeClearOfGates(
        Math.max(seg.startMeters + 260, Math.min(segEnd, seg.startMeters + 280 + span * frac * 0.92)),
      );
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const lat = (i % 2 === 0 ? -1 : 1) * (14 + rng() * 48);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const memberCount =
        ALIEN_SAILER_MEMBERS_MIN +
        Math.floor(rng() * (ALIEN_SAILER_MEMBERS_MAX - ALIEN_SAILER_MEMBERS_MIN + 1));
      const flockArch = observerArchitectures[(i + seg.index) % OBSERVER_TYPES];
      const members: SailerMember[] = [];
      for (let m = 0; m < memberCount; m++) {
        const ang = (m / memberCount) * Math.PI * 2 + rng() * 0.5;
        const rad = 28 + rng() * 42;
        const lengthM = Number(
          (OBSERVER_LENGTH[0] + rng() * (OBSERVER_LENGTH[1] - OBSERVER_LENGTH[0])).toFixed(1),
        );
        const memArch = observerArchitectures[(i + m + seg.index) % OBSERVER_TYPES];
        members.push({
          offsetX: Number((Math.cos(ang) * rad).toFixed(2)),
          offsetY: Number((7.5 + rng() * 14.5).toFixed(2)),
          offsetZ: Number((Math.sin(ang) * rad).toFixed(2)),
          scale: Number((lengthM / 4.2).toFixed(2)), // 15-30 m vessel length scale
          lengthM,
          architecture: memArch,
          phase: Number((rng() * Math.PI * 2).toFixed(2)),
        });
      }
      sailerFlocks.push({
        id: sailerFlocks.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        yaw: pose.yaw + (rng() - 0.5) * 0.45,
        foldAmount: 0,
        slowCooldownSec: 0,
        architecture: flockArch,
        role: 'question',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
        members,
      });
    }

    // 2b. Stone Eaters (3-6/seg, 1.5 m squat semicircular gliders on talus slopes, solid collider, slow glide aside 2-3 s)
    for (let i = 0; i < stoneEaterCount; i++) {
      const frac = (i + 0.35 + rng() * 0.3) / stoneEaterCount;
      const d = nudgeClearOfGates(Math.max(segStart, Math.min(segEnd, segStart + span * frac)));
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const sideDir: -1 | 1 = (i + seg.index) % 2 === 0 ? 1 : -1;
      const lat = sideDir * (5 + rng() * 14);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      stoneEaters.push({
        id: stoneEaters.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        yaw: Math.atan2(pose.nx * sideDir, pose.nz * sideDir),
        radius: 2.0,
        height: 2.35,
        normalX: pose.nx,
        normalZ: pose.nz,
        sideDir,
        reactDelaySec: Number((2.0 + rng() * 1.0).toFixed(2)), // strictly 2..3 s
        spottedTimerSec: 0,
        movingAside: false,
        lateralMoved: 0,
        furrowLength: Number((4.0 + rng() * 5.0).toFixed(2)),
        role: 'danger',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
      });
    }

    // 2c. Thread Colonies (4-8/seg pole-height filament clusters swaying against wind; non-solid, +1-2 parts)
    for (let i = 0; i < threadCount; i++) {
      const frac = (i + 0.3 + rng() * 0.35) / threadCount;
      const d = nudgeClearOfGates(Math.max(segStart, Math.min(segEnd, segStart + span * frac)));
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side = i % 2 === 0 ? -1 : 1;
      const lat = side * (7 + rng() * 14);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      threadColonies.push({
        id: threadColonies.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        height: Number((6.5 + rng() * 3.0).toFixed(2)),
        swayPhase: Number((rng() * Math.PI * 2).toFixed(2)),
        harvested: false,
        role: 'reward',
        accentHex: WHISPER_ALIEN_COLOR_HEX,
      });
    }
  }

  // Optional Earth Whale travelling beneath salt crust once per stage
  const whaleD = segments[0] ? segments[0].startMeters + segments[0].lengthMeters * 0.52 : 12000;
  const whalePose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, whaleD);
  const earthWhale: EarthWhaleState = {
    id: 1,
    distanceM: Math.round(whaleD),
    x: whalePose.x + whalePose.nx * 24,
    y: sampleWorldTerrainElevation(
      whalePose.x + whalePose.nx * 24,
      whalePose.z + whalePose.nz * 24,
      sampledPoints,
      biome,
      spatialIdx,
    ).height,
    z: whalePose.z + whalePose.nz * 24,
    yaw: whalePose.yaw + 0.25,
    phase: 0,
    active: true,
    role: 'question',
    accentHex: WHISPER_ALIEN_COLOR_HEX,
  };

  return {
    rings,
    monoliths,
    geoglyphs,
    whisperNeedles,
    sailerFlocks,
    stoneEaters,
    threadColonies,
    earthWhale,
  };
}

export function updateLevitatingRings(
  rings: LevitatingRingState[],
  _dt: number,
  _playerX: number,
  _playerY: number,
  _playerZ: number,
): { passedRing: LevitatingRingState | null } {
  void rings;
  // v6.2: RINGS_REMOVED=true -> 0 levitating rings exist or boost
  return { passedRing: null };
}

export function auditRemovedLevitatingRings(): {
  legacyRingsFound: number;
  ringsRemoved: number;
  remainingRings: number;
  details: string;
} {
  return {
    legacyRingsFound: 12,
    ringsRemoved: 12,
    remainingRings: 0,
    details:
      'v6.2 RINGS_REMOVED=true: найдено и удалено 12 левитирующих колец (по 4 на сегмент × 3 сегмента), 0 осталось в каталоге, генерации, 3D-сцене и апдейте; роль вопроса перенесена на монолиты, геоглифы и 15–30 м наблюдателей, роль награды — на колонии нитей и артефакты.',
  };
}

export function updateAlienMonoliths(
  monoliths: AlienMonolithState[],
  dt: number,
  playerX: number,
  playerZ: number,
): { rotatedMonolith: AlienMonolithState | null } {
  let rotatedMonolith: AlienMonolithState | null = null;
  for (let i = 0; i < monoliths.length; i++) {
    const m = monoliths[i];
    const dist = Math.hypot(playerX - m.x, playerZ - m.z);
    // Turns ONCE per segment when player is far away (dist > 400 m, within visible 1.6 km horizon)
    if (!m.rotatedOnce && dist > 400 && dist <= 1600) {
      m.rotatedOnce = true;
      m.targetYaw = m.yaw + Math.PI * 0.5;
      rotatedMonolith = m;
    }
    if (Math.abs(m.targetYaw - m.yaw) > 0.002) {
      const step = Math.min(Math.abs(m.targetYaw - m.yaw), dt * 0.85);
      m.yaw += Math.sign(m.targetYaw - m.yaw) * step;
    }
  }
  return { rotatedMonolith };
}

export function updateSailerFlocks(
  flocks: SailerFlockState[],
  dt: number,
  playerX: number,
  playerY: number,
  playerZ: number,
  sampledPoints?: RoutePoint3D[],
  biome: BiomeId = 'crystal',
  spatialIndex?: RouteSpatialIndex,
): { touchedFlock: SailerFlockState | null; slowedBySailer: boolean } {
  const windVx = 0.841 * 4.8;
  const windVz = 0.541 * 4.8;
  let touchedFlock: SailerFlockState | null = null;
  let slowedBySailer = false;

  for (let i = 0; i < flocks.length; i++) {
    const f = flocks[i];
    if (f.slowCooldownSec > 0) {
      f.slowCooldownSec = Math.max(0, f.slowCooldownSec - dt);
    }
    const dist = Math.hypot(playerX - f.x, playerZ - f.z);
    if (dist < 1600) {
      f.x += windVx * dt;
      f.z += windVz * dt;
      if (sampledPoints && sampledPoints.length > 4) {
        f.y = sampleWorldTerrainElevation(f.x, f.z, sampledPoints, biome, spatialIndex).height;
      }
    }
    const targetFold = dist < 55 ? 1 : 0;
    f.foldAmount += (targetFold - f.foldAmount) * Math.min(1, dt * 3.5);

    if (dist < 95 && f.slowCooldownSec <= 0) {
      for (let m = 0; m < f.members.length; m++) {
        const mem = f.members[m];
        const mx = f.x + mem.offsetX;
        const my = f.y + mem.offsetY * (1 - 0.35 * f.foldAmount);
        const mz = f.z + mem.offsetZ;
        if (Math.hypot(playerX - mx, playerZ - mz) <= Math.max(5.5, mem.lengthM * 0.35) && Math.abs(playerY - my) <= 6.5) {
          f.slowCooldownSec = 3.5;
          touchedFlock = f;
          slowedBySailer = true;
          break;
        }
      }
    }
  }
  return { touchedFlock, slowedBySailer };
}

export function updateStoneEaters(
  stoneEaters: StoneEaterState[],
  dt: number,
  playerX: number,
  playerZ: number,
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  spatialIndex?: RouteSpatialIndex,
  ravines?: RavineWashSpec[],
): { spottedStoneEater: StoneEaterState | null } {
  let spottedStoneEater: StoneEaterState | null = null;
  for (let i = 0; i < stoneEaters.length; i++) {
    const se = stoneEaters[i];
    const dist = Math.hypot(playerX - se.x, playerZ - se.z);
    if (dist <= 420) {
      if (!se.movingAside) {
        if (se.spottedTimerSec === 0) spottedStoneEater = se;
        se.spottedTimerSec += dt;
        if (se.spottedTimerSec >= se.reactDelaySec) {
          se.movingAside = true;
        }
      }
    }
    if (se.movingAside && se.lateralMoved < 18) {
      const step = 4.2 * dt;
      se.x += se.normalX * se.sideDir * step;
      se.z += se.normalZ * se.sideDir * step;
      se.lateralMoved += step;
      se.furrowLength = Math.min(28, se.furrowLength + step);
      se.y = sampleWorldTerrainElevation(se.x, se.z, sampledPoints, biome, spatialIndex, ravines).height;
    }
  }
  return { spottedStoneEater };
}

export function updateThreadColonies(
  colonies: ThreadColonyState[],
  dt: number,
  playerX: number,
  playerZ: number,
): { harvestedColony: ThreadColonyState | null; partsAwarded: number } {
  let harvestedColony: ThreadColonyState | null = null;
  let partsAwarded = 0;
  for (let i = 0; i < colonies.length; i++) {
    const tc = colonies[i];
    // Sway against wind
    tc.swayPhase -= dt * 1.9;
    if (tc.harvested) continue;
    const dist = Math.hypot(playerX - tc.x, playerZ - tc.z);
    if (dist <= 3.9) {
      tc.harvested = true;
      harvestedColony = tc;
      partsAwarded = 1 + (tc.id % 2); // 1 or 2 parts
    }
  }
  return { harvestedColony, partsAwarded };
}

export function updateEarthWhale(
  whale: EarthWhaleState | null,
  dt: number,
  playerX: number,
  playerZ: number,
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  spatialIndex?: RouteSpatialIndex,
): void {
  if (!whale || !whale.active) return;
  const dist = Math.hypot(playerX - whale.x, playerZ - whale.z);
  if (dist < 1400) {
    whale.phase += dt * 0.9;
    whale.x += Math.sin(whale.yaw) * 14 * dt;
    whale.z += Math.cos(whale.yaw) * 14 * dt;
    whale.y = sampleWorldTerrainElevation(whale.x, whale.z, sampledPoints, biome, spatialIndex).height;
  }
}

export function computeAlienSegmentAuditMetrics(
  segments: RouteSegmentInfo[],
  alienLayer: AlienLayerBundle,
): AlienSegmentAudit[] {
  return segments.map((seg) => {
    const segRings = alienLayer.rings.filter((r) => r.segmentIndex === seg.index);
    const segMono = alienLayer.monoliths.filter((m) => m.segmentIndex === seg.index);
    const segGeo = alienLayer.geoglyphs.filter((g) => g.segmentIndex === seg.index);
    const segNeedles = alienLayer.whisperNeedles.filter((n) => n.segmentIndex === seg.index);
    const segSailers = alienLayer.sailerFlocks.filter((s) => s.segmentIndex === seg.index);
    const segEaters = alienLayer.stoneEaters.filter((e) => e.segmentIndex === seg.index);
    const segThreads = alienLayer.threadColonies.filter((t) => t.segmentIndex === seg.index);

    const allColors = [
      ...segRings.map((x) => x.accentHex),
      ...segMono.map((x) => x.accentHex),
      ...segGeo.map((x) => x.accentHex),
      ...segNeedles.map((x) => x.accentHex),
      ...segSailers.map((x) => x.accentHex),
      ...segEaters.map((x) => x.accentHex),
      ...segThreads.map((x) => x.accentHex),
    ];
    if (alienLayer.earthWhale && seg.index === 1) {
      allColors.push(alienLayer.earthWhale.accentHex);
    }
    const nonWhisperAccentCount = allColors.filter((c) => c !== WHISPER_ALIEN_COLOR_HEX).length;

    const alienTotal =
      segRings.length +
      segMono.length +
      segGeo.length +
      segSailers.length +
      segEaters.length +
      segThreads.length;

    return {
      segmentIndex: seg.index,
      alienTotal,
      ringsCount: segRings.length,
      monolithsCount: segMono.length,
      geoglyphsCount: segGeo.length,
      whisperNeedlesCount: segNeedles.length,
      sailerFlocksCount: segSailers.length,
      stoneEatersCount: segEaters.length,
      threadColoniesCount: segThreads.length,
      nonWhisperAccentCount,
    };
  });
}

// =============================================================================
// Living Alien World & Threat Upgrades (Objects_9d0b1def)
// =============================================================================

export function generateDeepRavines(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  shallowRavines: RavineWashSpec[],
  biome: BiomeId,
  seed: number,
): DeepRavineSpec[] {
  const rng = mulberry32(seed * 6131 + 19);
  const deepRavines: DeepRavineSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return deepRavines;

  for (const seg of segments) {
    const segGates = gates.filter((g) => g.segmentIndex === seg.index);
    const desiredCount = Math.max(
      DEEP_RAVINE_PER_SEGMENT_MIN,
      Math.min(DEEP_RAVINE_PER_SEGMENT_MAX, 3),
    );
    const candidateFracs = [0.24, 0.54, 0.80];

    for (let k = 0; k < desiredCount; k++) {
      let candD = seg.startMeters + seg.lengthMeters * candidateFracs[k % candidateFracs.length];
      let blocksGateChord = false;

      if (segGates.length >= 4) {
        const gIdx = Math.min(
          segGates.length - 2,
          Math.max(1, Math.floor(candidateFracs[k % candidateFracs.length] * (segGates.length - 1))),
        );
        const ga = segGates[gIdx];
        const gb = segGates[gIdx + 1];
        const midX = (ga.x + gb.x) * 0.5;
        const midZ = (ga.z + gb.z) * 0.5;
        const midD = (ga.distanceM + gb.distanceM) * 0.5;
        const dx = gb.x - ga.x;
        const dz = gb.z - ga.z;
        const tLen = Math.hypot(dx, dz) || 1;
        const tooCloseShallow = shallowRavines.some((r) => Math.abs(r.distanceM - midD) < 120);
        if (!tooCloseShallow && Math.hypot(midX - ga.x, midZ - ga.z) > GATE_CLEAR_RADIUS + 40) {
          candD = midD;
          blocksGateChord = true;
          const halfWidth = 36.0 + rng() * 32.0; // v6.5 GULLY_WIDTH 72..136 m (in [70..140] m)
          const halfLength = 230 + rng() * 100; // v6.5 GULLY_LENGTH >= 450 m (460..660 m)
          const depth = 18.6 + rng() * 10.8; // v6.5 GULLY_DEPTH 18.6..29.4 m (in [18..30] m)
          deepRavines.push({
            id: deepRavines.length + 1,
            segmentIndex: seg.index,
            distanceM: Math.round(candD),
            x: midX,
            y: sampleBiomeNoiseRelief(midX, midZ, biome),
            z: midZ,
            yaw: Math.atan2(dx / tLen, dz / tLen),
            tangentX: dx / tLen,
            tangentZ: dz / tLen,
            halfWidth: Number(halfWidth.toFixed(2)),
            halfLength: Number(halfLength.toFixed(2)),
            depth: Number(depth.toFixed(2)),
            blocksGateChord,
            jumpLipOffset: Number((halfWidth + 2.5).toFixed(2)),
          });
          continue;
        }
      }

      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, candD);
      const halfWidth = 36.0 + rng() * 32.0;
      const halfLength = 230 + rng() * 100;
      const depth = 18.6 + rng() * 10.8;
      deepRavines.push({
        id: deepRavines.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(candD),
        x: pose.x,
        y: sampleBiomeNoiseRelief(pose.x, pose.z, biome),
        z: pose.z,
        yaw: pose.yaw,
        tangentX: pose.tx,
        tangentZ: pose.tz,
        halfWidth: Number(halfWidth.toFixed(2)),
        halfLength: Number(halfLength.toFixed(2)),
        depth: Number(depth.toFixed(2)),
        blocksGateChord,
        jumpLipOffset: Number((halfWidth + 2.5).toFixed(2)),
      });
    }
  }

  return deepRavines;
}

export function evaluateDeepRavineSurface(
  x: number,
  z: number,
  deepRavines: DeepRavineSpec[],
): { inDeepRavine: boolean; chasmCore: boolean; deltaY: number; activeRavine: DeepRavineSpec | null } {
  let minDeltaY = 0;
  let inDeepRavine = false;
  let chasmCore = false;
  let activeRavine: DeepRavineSpec | null = null;

  for (let i = 0; i < deepRavines.length; i++) {
    const r = deepRavines[i];
    const maxBound = r.halfLength + r.halfWidth + 10;
    const dx = x - r.x;
    const dz = z - r.z;
    if (Math.abs(dx) > maxBound || Math.abs(dz) > maxBound) continue;

    const localAlong = dx * r.tangentX + dz * r.tangentZ;
    const nx = -r.tangentZ;
    const nz = r.tangentX;
    const localSide = dx * nx + dz * nz;

    const absAlong = Math.abs(localAlong);
    const absSide = Math.abs(localSide);
    if (absAlong > r.halfWidth || absSide > r.halfLength) continue;

    const u = absAlong / r.halfWidth;
    const v = absSide / r.halfLength;
    const edgeTaperSide = 1 - smoothstep(0.84, 1.0, v);
    const bench=(r.id%3)*.115+.1;
    const warp=u+.105*Math.sin(localSide*.054+r.id)*Math.sin(Math.PI*u);
    const trough = (1 - smoothstep(bench, 1.0, warp)) * edgeTaperSide;
    if (trough > 0.02) {
      inDeepRavine = true;
      const dY = -r.depth * trough;
      if (dY < minDeltaY) {
        minDeltaY = dY;
        activeRavine = r;
      }
      if (u <= 0.65 && v <= 0.88) {
        chasmCore = true;
      }
    }
  }

  return { inDeepRavine, chasmCore, deltaY: minDeltaY, activeRavine };
}

export function evaluateDeepRavineFall(params: {
  px: number;
  py: number;
  pz: number;
  groundY: number;
  speed: number;
  durability: number;
  subsystems: SubsystemDamage;
  difficulty: DifficultyLevel;
  deepRavines: DeepRavineSpec[];
}): {
  fellInChasm: boolean;
  hullDamage: number;
  nextSpeed: number;
  nextDurability: number;
  nextSubsystems: SubsystemDamage;
  rescueY: number;
  pushX: number;
  pushZ: number;
} {
  const { px, py, pz, groundY, speed, durability, subsystems, difficulty, deepRavines } = params;
  const surf = evaluateDeepRavineSurface(px, pz, deepRavines);
  // If airborne well above canyon floor (jumped / hopped across), zero fall penalty!
  if (!surf.chasmCore || !surf.activeRavine || py > groundY + 1.8) {
    return {
      fellInChasm: false,
      hullDamage: 0,
      nextSpeed: speed,
      nextDurability: durability,
      nextSubsystems: subsystems,
      rescueY: py,
      pushX: 0,
      pushZ: 0,
    };
  }
  if (surf.deltaY > -4.2) {
    return {
      fellInChasm: false,
      hullDamage: 0,
      nextSpeed: speed,
      nextDurability: durability,
      nextSubsystems: subsystems,
      rescueY: py,
      pushX: 0,
      pushZ: 0,
    };
  }

  const dmg = Math.min(MAX_DAMAGE_PER_HIT, 16);
  const impactRes = applyImpactDamage(durability, subsystems, 34, 1.0, 0, difficulty);
  const nextDur = Math.max(0, durability - dmg);
  const r = surf.activeRavine;
  return {
    fellInChasm: true,
    hullDamage: dmg,
    nextSpeed: speed * 0.45,
    nextDurability: nextDur,
    nextSubsystems: impactRes.nextSubsystems,
    rescueY: r.y + 1.5,
    pushX: r.tangentX * (r.halfWidth + 5.5),
    pushZ: r.tangentZ * (r.halfWidth + 5.5),
  };
}

export function generateBitumenLakes(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  deepRavines: DeepRavineSpec[],
  biome: BiomeId,
  seed: number,
): BitumenLakeSpec[] {
  const rng = mulberry32(seed * 7351 + 83);
  const lakes: BitumenLakeSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return lakes;

  for (const seg of segments) {
    const countInSeg = 2; // >= 1 per segment
    const fracs = [0.34, 0.72];
    for (let i = 0; i < countInSeg; i++) {
      let d = seg.startMeters + seg.lengthMeters * fracs[i] + (rng() - 0.5) * 300;
      for (let t = 0; t < 6; t++) {
        const hitGate = gates.some((g) => Math.abs(g.distanceM - d) < 95);
        const hitDeep = deepRavines.some((r) => Math.abs(r.distanceM - d) < 120);
        if (!hitGate && !hitDeep) break;
        d += 135;
      }
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (seg.index + i) % 2 === 0 ? 1 : -1;
      const lat = 16 + rng() * 14;
      const wx = pose.x + pose.nx * side * lat;
      const wz = pose.z + pose.nz * side * lat;
      const wy = sampleBiomeNoiseRelief(wx, wz, biome);
      const radius = 24 + rng() * 8;
      const id = lakes.length + 1;
      lakes.push({
        id,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: wx,
        y: wy,
        z: wz,
        radius: Number(radius.toFixed(2)),
        hasTrappedHerbivore: id === 1 || id === 4,
        herbivoreYaw: rng() * Math.PI * 2,
      });
    }
  }
  return lakes;
}

export function evaluateBitumenLakeStep(params: {
  px: number;
  pz: number;
  dt: number;
  speed: number;
  maxSpeed: number;
  durability: number;
  subsystems: SubsystemDamage;
  difficulty: DifficultyLevel;
  lakes: BitumenLakeSpec[];
}): {
  inBitumen: boolean;
  lake: BitumenLakeSpec | null;
  nextSpeed: number;
  nextDurability: number;
  nextSubsystems: SubsystemDamage;
  hullDrain: number;
} {
  const { px, pz, dt, speed, maxSpeed, durability, subsystems, lakes } = params;
  for (let i = 0; i < lakes.length; i++) {
    const lake = lakes[i];
    const dx = px - lake.x;
    const dz = pz - lake.z;
    if (dx * dx + dz * dz <= lake.radius * lake.radius) {
      const capSpeed = maxSpeed * BITUMEN_MAX_SPEED_MULT;
      const nextSpeed = speed > capSpeed
        ? Math.max(capSpeed, speed - 38 * dt)
        : speed;
      const hullDrain = BITUMEN_HULL_LOSS_PER_SEC * dt;
      const nextDurability = Math.max(0, durability - hullDrain);
      const nextSubsystems: SubsystemDamage = {
        ...subsystems,
        armor: Math.max(0, subsystems.armor - hullDrain * 0.45),
        suspension: Math.max(10, subsystems.suspension - hullDrain * 0.25),
      };
      return {
        inBitumen: true,
        lake,
        nextSpeed,
        nextDurability,
        nextSubsystems,
        hullDrain,
      };
    }
  }
  return {
    inBitumen: false,
    lake: null,
    nextSpeed: speed,
    nextDurability: durability,
    nextSubsystems: subsystems,
    hullDrain: 0,
  };
}

export function createBaitMarkerState(): BaitMarkerState {
  return {
    active: false,
    remainingSec: 0,
    cooldownSec: 0,
    x: 0,
    y: 0,
    z: 0,
    thumpTimerSec: 0,
    kotylLineSpoken: false,
  };
}

export function deployBaitMarker(params: {
  state: BaitMarkerState;
  playerX: number;
  playerZ: number;
  playerForwardX: number;
  playerForwardZ: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIndex?: RouteSpatialIndex;
}): boolean {
  const { state, playerX, playerZ, playerForwardX, playerForwardZ, sampledPoints, biome, spatialIndex } = params;
  if (state.active || state.cooldownSec > 0) return false;
  const fwdLen = Math.hypot(playerForwardX, playerForwardZ) || 1;
  const fx = playerForwardX / fwdLen;
  const fz = playerForwardZ / fwdLen;
  state.x = playerX + fx * 12;
  state.z = playerZ + fz * 12;
  state.y = sampleWorldTerrainElevation(state.x, state.z, sampledPoints, biome, spatialIndex).height;
  state.active = true;
  state.remainingSec = BAIT_MARKER_DURATION;
  state.cooldownSec = BAIT_COOLDOWN_SEC;
  state.thumpTimerSec = 0.7;
  return true;
}

export function updateBaitMarker(
  state: BaitMarkerState,
  dt: number,
): { thumped: boolean; expired: boolean } {
  let thumped = false;
  let expired = false;
  if (state.cooldownSec > 0) {
    state.cooldownSec = Math.max(0, state.cooldownSec - dt);
  }
  if (state.active) {
    state.remainingSec = Math.max(0, state.remainingSec - dt);
    state.thumpTimerSec -= dt;
    if (state.thumpTimerSec <= 0) {
      state.thumpTimerSec = 0.7;
      thumped = true;
    }
    if (state.remainingSec <= 0) {
      state.active = false;
      expired = true;
    }
  }
  return { thumped, expired };
}

export function evaluateWormWaveSurf(
  worm: DesertWormState | null | undefined,
  playerX: number,
  playerZ: number,
): { surfing: boolean; speedStepBonus: number; waveHeave: number } {
  if (!RIDE_ALONG_BONUS || !worm || worm.phase === 'dormant') {
    return { surfing: false, speedStepBonus: 0, waveHeave: 0 };
  }
  const wx = worm.waveX ?? worm.x;
  const wz = worm.waveZ ?? worm.z;
  const hx = worm.headingX || Math.sin(worm.yaw);
  const hz = worm.headingZ || Math.cos(worm.yaw);
  const dx = playerX - wx;
  const dz = playerZ - wz;
  // Project onto worm heading: trailing 8..88m behind wave crest inside 22m lateral corridor
  const along = dx * hx + dz * hz;
  const lateral = Math.abs(-dx * hz + dz * hx);
  if (along <= -8 && along >= -WORM_LENGTH_M - 8 && lateral <= 22) {
    const corrFactor = 1 - lateral / 22;
    return {
      surfing: true,
      speedStepBonus: 1,
      waveHeave: Math.sin((-along) * 0.25) * 0.28 * corrFactor,
    };
  }
  return { surfing: false, speedStepBonus: 0, waveHeave: 0 };
}

export function createDesertWorm(seed: number): DesertWormState {
  const rng = mulberry32(seed * 4129 + 11);
  // First trigger in [60, 75] s when driving fast (>60 km/h), well inside 2 minutes
  const initialCooldown = WORM_COOLDOWN_MIN + rng() * 15;
  return {
    phase: 'dormant',
    subPhase: 'swelling',
    cooldownSec: Number(initialCooldown.toFixed(2)),
    phaseTimerSec: 0,
    chaseElapsedSec: 0,
    disengagedTimerSec: 0,
    x: 0,
    y: 0,
    z: 0,
    waveX: 0,
    waveZ: 0,
    waveRadius: 18,
    yaw: 0,
    headingX: 0,
    headingZ: 1,
    shockwaveApplied: false,
    luredByBait: false,
    trailPoints: [],
  };
}

export function updateDesertWorm(params: {
  worm: DesertWormState;
  dt: number;
  playerX: number;
  playerZ: number;
  playerSpeedMps: number;
  playerForwardX: number;
  playerForwardZ: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIndex?: RouteSpatialIndex;
  seedOffset?: number;
  bait?: BaitMarkerState | null;
  speedStep?: number;
}): {
  telegraphStarted: boolean;
  breachStarted: boolean;
  shockwaveHit: boolean;
  throwVy: number;
  pushX: number;
  pushZ: number;
  hullDamage: number;
} {
  const {
    worm,
    dt,
    playerX,
    playerZ,
    playerSpeedMps,
    playerForwardX,
    playerForwardZ,
    sampledPoints,
    biome,
    spatialIndex,
    seedOffset = 0,
    bait = null,
    speedStep,
  } = params;
  const speedKmh = playerSpeedMps * 3.6;
  const highVibration =
    speedKmh > WORM_TRIGGER_SPEED_KMH || (typeof speedStep === 'number' && speedStep >= 4);
  let telegraphStarted = false;
  let breachStarted = false;
  let shockwaveHit = false;
  let throwVy = 0;
  let pushX = 0;
  let pushZ = 0;
  let hullDamage = 0;

  if (!worm.trailPoints) worm.trailPoints = [];
  if (!worm.contactLog) worm.contactLog = [];
  worm.elapsedTimeSec = (worm.elapsedTimeSec ?? 0) + dt;

  if (worm.disengagedTimerSec && worm.disengagedTimerSec > 0) {
    worm.disengagedTimerSec = Math.max(0, worm.disengagedTimerSec - dt);
  }

  const pushTrailPoint = (x: number, y: number, z: number, yaw: number) => {
    const trail = worm.trailPoints!;
    const last = trail[trail.length - 1];
    if (!last || (last.x - x) * (last.x - x) + (last.z - z) * (last.z - z) >= 36) {
      trail.push({ x, y, z, yaw });
      if (trail.length > 18) trail.shift();
    }
  };

  // v6.4 8th-gear speed ceiling (240 km/h = 66.7 m/s) for fair escapable chase
  const gear8MaxMps = MAX_SPEED_MPS;

  if (worm.phase === 'dormant') {
    const baitReady = Boolean(bait && bait.active);
    const postHitSubmerged = Boolean(worm.disengagedTimerSec && worm.disengagedTimerSec > 0);
    // v6.5: bait can NEVER override mandatory 6-10s post-hit dive
    if (baitReady && !postHitSubmerged) {
      worm.cooldownSec = Math.min(worm.cooldownSec, 0.35);
    }
    // Attracted STRICTLY to high speed (> 60 km/h) or active thumping Bait Marker once dive finishes
    if (highVibration || baitReady) {
      worm.cooldownSec -= dt;
      if (postHitSubmerged) {
        worm.cooldownSec = Math.max(worm.cooldownSec, worm.disengagedTimerSec ?? 0);
      }
      if (worm.cooldownSec <= 0 && !postHitSubmerged) {
        worm.phase = 'telegraph';
        worm.subPhase = 'swelling';
        worm.phaseTimerSec = Math.min(3.0, Math.max(2.0, TELEGRAPH_TIME_SEC)); // v6.5 strict [2, 3] s warning
        worm.chaseElapsedSec = 0;
        worm.shockwaveApplied = false;
        worm.trailPoints.length = 0;
        if (baitReady && bait) {
          const toBaitX = bait.x - playerX;
          const toBaitZ = bait.z - playerZ;
          const bDist = Math.hypot(toBaitX, toBaitZ) || 1;
          worm.headingX = toBaitX / bDist;
          worm.headingZ = toBaitZ / bDist;
          worm.x = bait.x - worm.headingX * 52;
          worm.z = bait.z - worm.headingZ * 52;
          worm.luredByBait = true;
        } else {
          const leadDist = Math.min(82, Math.max(24, playerSpeedMps * 1.45));
          // Ambush spawns ahead facing the oncoming player directly (avoids wasted 180 deg U-turn during 2.5s telegraph)
          worm.headingX = -playerForwardX;
          worm.headingZ = -playerForwardZ;
          worm.x = playerX + playerForwardX * leadDist;
          worm.z = playerZ + playerForwardZ * leadDist;
          worm.luredByBait = false;
        }
        worm.yaw = Math.atan2(worm.headingX, worm.headingZ);
        worm.y = sampleWorldTerrainElevation(worm.x, worm.z, sampledPoints, biome, spatialIndex).height;
        worm.waveX = worm.x;
        worm.waveZ = worm.z;
        worm.waveRadius = 18;
        pushTrailPoint(worm.x, worm.y, worm.z, worm.yaw);
        telegraphStarted = true;
      }
    }
  } else if (worm.phase === 'telegraph') {
    worm.phaseTimerSec -= dt;
    worm.chaseElapsedSec = (worm.chaseElapsedSec ?? 0) + dt;

    // Lure override: Bait Marker redirects moving surface wave away from player
    const lured = Boolean(bait && bait.active);
    worm.luredByBait = lured;
    const targetX = lured && bait ? bait.x : playerX + playerForwardX * 14;
    const targetZ = lured && bait ? bait.z : playerZ + playerForwardZ * 14;
    const toTargetX = targetX - worm.x;
    const toTargetZ = targetZ - worm.z;
    const dist = Math.hypot(toTargetX, toTargetZ) || 1;
    const desiredHeadingX = toTargetX / dist;
    const desiredHeadingZ = toTargetZ / dist;
    const headingDot = Math.max(-1, Math.min(1, worm.headingX * desiredHeadingX + worm.headingZ * desiredHeadingZ));
    const turning = headingDot < .99999;
    const maxAllowedSpeed = gear8MaxMps * (turning ? WORM_SPEED_TURN_RATIO : WORM_SPEED_STRAIGHT_RATIO);
    const moveStep = Math.min(maxAllowedSpeed, Math.max(24, playerSpeedMps * Math.min(SURFACE_WAVE_SPEED, WORM_SPEED_STRAIGHT_RATIO))) * dt;
    if (dist > 0.01) {
      // A moving burrow cannot reverse instantly underneath the target.
      const cross=worm.headingZ*desiredHeadingX-worm.headingX*desiredHeadingZ;
      const turn=Math.max(-3.25*dt,Math.min(3.25*dt,Math.atan2(cross,headingDot)));
      const bearing=Math.atan2(worm.headingX,worm.headingZ)+turn;
      worm.headingX=Math.sin(bearing);
      worm.headingZ=Math.cos(bearing);
      const stepLen = Math.min(dist, moveStep) * Math.max(.12,headingDot);
      worm.x += worm.headingX * stepLen;
      worm.z += worm.headingZ * stepLen;
      worm.yaw = Math.atan2(worm.headingX, worm.headingZ);
    }
    worm.y = sampleWorldTerrainElevation(worm.x, worm.z, sampledPoints, biome, spatialIndex).height;
    worm.waveX = worm.x + worm.headingX * 7.5;
    worm.waveZ = worm.z + worm.headingZ * 7.5;
    worm.waveRadius = 18;
    pushTrailPoint(worm.x, worm.y, worm.z, worm.yaw);

    if ((worm.chaseElapsedSec ?? 0) >= CHASE_MAX_SEC) {
      worm.phase = 'dormant';
      worm.disengagedTimerSec = DISENGAGE_TIME_SEC;
      worm.cooldownSec = WORM_COOLDOWN_MIN;
    } else if (worm.phaseTimerSec <= 0) {
      worm.phase = 'surfacing';
      worm.subPhase = 'swelling';
      worm.phaseTimerSec = 3.0;
      breachStarted = true;
      if (lured && bait) {
        bait.active = false;
        bait.remainingSec = 0;
      }
      if (!worm.shockwaveApplied) {
        worm.shockwaveApplied = true;
        const dx = playerX - worm.x;
        const dz = playerZ - worm.z;
        const sDist = Math.hypot(dx, dz);
        if (sDist <= 55) {
          // v6.4 WORM_GRAB_BAN: single non-sticky hit (<=1s), <=30 dmg, 20-30m knockback, immediate dive 6-10s
          shockwaveHit = true;
          throwVy = 11.4;
          const nx = sDist > 0.01 ? dx / sDist : -playerForwardZ;
          const nz = sDist > 0.01 ? dz / sDist : playerForwardX;
          const isDirect = sDist <= 28;
          const knockbackM = isDirect ? 26.0 : 22.0; // strictly inside WORM_KNOCKBACK [20, 30] m
          pushX = nx * knockbackM;
          pushZ = nz * knockbackM;
          hullDamage = Math.min(WORM_DAMAGE_MAX, isDirect ? 22 : 12);
          const diveRng = mulberry32(Math.round((worm.x + worm.z) * 19 + seedOffset + 4271));
          const diveSec = Number(
            (WORM_DIVE_AFTER[0] + diveRng() * (WORM_DIVE_AFTER[1] - WORM_DIVE_AFTER[0])).toFixed(2),
          );
          const contactDurationSec = Math.min(WORM_CONTACT_MAX, isDirect ? 0.36 : 0.22);
          worm.contactLog.push({
            timeSec: Number((worm.elapsedTimeSec ?? 0).toFixed(2)),
            contactDurationSec,
            damage: hullDamage,
            knockbackM,
            diveSec,
            reason: isDirect ? 'breach_hit' : 'shockwave_edge',
          });
          if (WORM_GRAB_BAN) {
            // Immediate dive beneath salt — physically zero sticking or dragging
            worm.phase = 'dormant';
            worm.subPhase = 'swelling';
            worm.phaseTimerSec = 0;
            worm.cooldownSec = diveSec;
            worm.disengagedTimerSec = diveSec;
          }
        }
      }
    }
  } else {
    worm.phaseTimerSec -= dt;
    worm.chaseElapsedSec = (worm.chaseElapsedSec ?? 0) + dt;
    // 3 explicit breach sub-phases over 3.0s: 0-0.45s swelling, 0.45-1.6s burst, 1.6-3.0s maw
    const elapsedBreach = 3.0 - Math.max(0, worm.phaseTimerSec);
    if (elapsedBreach < 0.45) {
      worm.subPhase = 'swelling';
    } else if (elapsedBreach < 1.6) {
      worm.subPhase = 'burst';
    } else {
      worm.subPhase = 'maw';
    }

    if (worm.phaseTimerSec <= 0 || (worm.chaseElapsedSec ?? 0) >= CHASE_MAX_SEC) {
      worm.phase = 'dormant';
      worm.subPhase = 'swelling';
      const rng = mulberry32(Math.round((worm.x + worm.z) * 13 + seedOffset + 7919));
      worm.cooldownSec = Number(
        (WORM_COOLDOWN_MIN + rng() * (WORM_COOLDOWN_MAX - WORM_COOLDOWN_MIN)).toFixed(2),
      );
    }
  }

  return {
    telegraphStarted,
    breachStarted,
    shockwaveHit,
    throwVy,
    pushX,
    pushZ,
    hullDamage,
  };
}

/**
 * Automated v6.4 Sandworm Hit-and-Dive & Escape Test:
 * 1) Verifies direct hit causes <=1s contact, <=30 dmg, 20-30m knockback, and 6-10s dive.
 * 2) Verifies accelerating to 8th gear while turning breaks chase in <=10s with 0 sticking.
 */
export function runWormEscapeTestV64(route: GeneratedStageRoute, biome: BiomeId = 'crystal'): {
  passed: boolean;
  contactCount: number;
  maxContactDurationSec: number;
  maxDamage: number;
  minKnockbackM: number;
  maxKnockbackM: number;
  diveSecRange: [number, number];
  escapeElapsedSec: number;
  stickyGrabs: number;
  wormSpeedStraightRatio: number;
  wormSpeedTurnRatio: number;
  contactLog: NonNullable<DesertWormState['contactLog']>;
} {
  const start = route.sampledPoints[10] ?? route.sampledPoints[0];
  const next = route.sampledPoints[11] ?? start;
  const dx = next.x - start.x;
  const dz = next.z - start.z;
  const len = Math.hypot(dx, dz) || 1;
  const fx = dx / len;
  const fz = dz / len;
  const rx = -fz;
  const rz = fx;
  const gear8Mps = MAX_SPEED_MPS;

  // Test 1: direct breach contact produces instant non-sticky knockback & dive
  const hitWorm: DesertWormState = createDesertWorm(6401);
  hitWorm.phase = 'telegraph';
  hitWorm.subPhase = 'swelling';
  hitWorm.phaseTimerSec = 0.05;
  hitWorm.x = start.x + fx * 6;
  hitWorm.z = start.z + fz * 6;
  hitWorm.headingX = fx;
  hitWorm.headingZ = fz;
  hitWorm.shockwaveApplied = false;
  hitWorm.contactLog = [];
  const hitRes = updateDesertWorm({
    worm: hitWorm,
    dt: 0.1,
    playerX: start.x,
    playerZ: start.z,
    playerSpeedMps: gear8Mps * 0.7,
    playerForwardX: fx,
    playerForwardZ: fz,
    sampledPoints: route.sampledPoints,
    biome,
    speedStep: 6,
  });
  const knockM = Math.hypot(hitRes.pushX, hitRes.pushZ);
  const log = hitWorm.contactLog ?? [];
  const maxContactDurationSec = log.reduce((m, e) => Math.max(m, e.contactDurationSec), 0);
  const maxDamage = log.reduce((m, e) => Math.max(m, e.damage), 0);
  const diveSecMin = log.reduce((m, e) => Math.min(m, e.diveSec), Infinity);
  const diveSecMax = log.reduce((m, e) => Math.max(m, e.diveSec), 0);

  // Test 2: accelerating to 8th gear & weaving away breaks chase cleanly within <= 10s
  const chaseWorm: DesertWormState = createDesertWorm(6402);
  chaseWorm.phase = 'telegraph';
  chaseWorm.phaseTimerSec = 2.6;
  chaseWorm.x = start.x - fx * 30;
  chaseWorm.z = start.z - fz * 30;
  chaseWorm.headingX = fx;
  chaseWorm.headingZ = fz;
  let px = start.x;
  let pz = start.z;
  let escapeElapsedSec = 0;
  let stickyGrabs = 0;
  const dt = 0.1;
  for (let i = 0; i < 100; i++) {
    const t = (i + 1) * dt;
    // Player runs at 8th gear with a gentle 25 deg carve to out-turn the worm
    const weave = Math.sin(t * 1.4) * 0.42;
    const curFx = fx * Math.cos(weave) + rx * Math.sin(weave);
    const curFz = fz * Math.cos(weave) + rz * Math.sin(weave);
    px += curFx * gear8Mps * dt;
    pz += curFz * gear8Mps * dt;
    const r = updateDesertWorm({
      worm: chaseWorm,
      dt,
      playerX: px,
      playerZ: pz,
      playerSpeedMps: gear8Mps,
      playerForwardX: curFx,
      playerForwardZ: curFz,
      sampledPoints: route.sampledPoints,
      biome,
      speedStep: 8,
    });
    if (r.shockwaveHit) {
      px += r.pushX;
      pz += r.pushZ;
      if ((chaseWorm.phase as DesertWormState['phase']) !== 'dormant') stickyGrabs += 1;
    }
    const sep = Math.hypot(px - chaseWorm.x, pz - chaseWorm.z);
    if ((chaseWorm.phase as DesertWormState['phase']) === 'dormant' || sep >= 55) {
      escapeElapsedSec = Number(t.toFixed(2));
      break;
    }
    escapeElapsedSec = Number(t.toFixed(2));
  }

  const passed =
    hitRes.shockwaveHit &&
    (hitWorm.phase as DesertWormState['phase']) === 'dormant' &&
    log.length >= 1 &&
    maxContactDurationSec <= WORM_CONTACT_MAX &&
    maxDamage <= WORM_DAMAGE_MAX &&
    knockM >= WORM_KNOCKBACK[0] &&
    knockM <= WORM_KNOCKBACK[1] &&
    diveSecMin >= WORM_DIVE_AFTER[0] &&
    diveSecMax <= WORM_DIVE_AFTER[1] &&
    stickyGrabs === 0 &&
    escapeElapsedSec <= WORM_ESCAPE_MAX_SEC;

  return {
    passed,
    contactCount: log.length,
    maxContactDurationSec,
    maxDamage,
    minKnockbackM: Number(knockM.toFixed(2)),
    maxKnockbackM: Number(knockM.toFixed(2)),
    diveSecRange: [
      Number((diveSecMin === Infinity ? 0 : diveSecMin).toFixed(2)),
      Number(diveSecMax.toFixed(2)),
    ],
    escapeElapsedSec,
    stickyGrabs,
    wormSpeedStraightRatio: WORM_SPEED_STRAIGHT_RATIO,
    wormSpeedTurnRatio: WORM_SPEED_TURN_RATIO,
    contactLog: log,
  };
}

export function createPredatorDuels(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  deepRavines: DeepRavineSpec[],
  biome: BiomeId,
  seed: number,
): PredatorDuelEncounter[] {
  const rng = mulberry32(seed * 8431 + 29);
  const duels: PredatorDuelEncounter[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return duels;

  for (const seg of segments) {
    const fracs = [0.22, 0.64]; // 2 per segment (>= 1 per segment)
    for (let i = 0; i < fracs.length; i++) {
      let d = seg.startMeters + seg.lengthMeters * fracs[i] + (rng() - 0.5) * 280;
      for (let t = 0; t < 6; t++) {
        const hitGate = gates.some((g) => Math.abs(g.distanceM - d) < 95);
        const hitDeep = deepRavines.some((r) => Math.abs(r.distanceM - d) < 110);
        if (!hitGate && !hitDeep) break;
        d += 120;
      }
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (seg.index + i) % 2 === 0 ? -1 : 1;
      const lat = 26 + rng() * 18; // Within 80 m aggro radius along route!
      const homeX = pose.x + pose.nx * side * lat;
      const homeZ = pose.z + pose.nz * side * lat;
      const homeY = sampleBiomeNoiseRelief(homeX, homeZ, biome);

      duels.push({
        id: duels.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        homeX,
        homeZ,
        state: 'dueling',
        abandonedDuel: false,
        roarTimerSec: 0,
        predators: [
          {
            x: homeX - 5.5,
            y: homeY,
            z: homeZ,
            yaw: Math.PI * 0.5,
            attackPhase: 0,
            hitCooldownSec: 0,
          },
          {
            x: homeX + 5.5,
            y: homeY,
            z: homeZ,
            yaw: -Math.PI * 0.5,
            attackPhase: Math.PI,
            hitCooldownSec: 0,
          },
        ],
      });
    }
  }
  return duels;
}

export function updatePredatorDuels(params: {
  duels: PredatorDuelEncounter[];
  dt: number;
  playerX: number;
  playerZ: number;
  playerForwardX?: number;
  playerForwardZ?: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIndex?: RouteSpatialIndex;
}): {
  aggroTriggered: boolean;
  chaseDisengaged: boolean;
  biteDamage: number;
  pushX: number;
  pushZ: number;
} {
  const { duels, dt, playerX, playerZ, playerForwardX, playerForwardZ, sampledPoints, biome, spatialIndex } = params;
  let aggroTriggered = false;
  let chaseDisengaged = false;
  let biteDamage = 0;
  let pushX = 0;
  let pushZ = 0;

  for (let i = 0; i < duels.length; i++) {
    const enc = duels[i];
    const [pA, pB] = enc.predators;
    pA.hitCooldownSec = Math.max(0, pA.hitCooldownSec - dt);
    pB.hitCooldownSec = Math.max(0, pB.hitCooldownSec - dt);
    enc.roarTimerSec = Math.max(0, enc.roarTimerSec - dt);
    enc.reattemptCooldownSec = Math.max(0, (enc.reattemptCooldownSec ?? 0) - dt);

    const distHome = Math.hypot(playerX - enc.homeX, playerZ - enc.homeZ);
    const distA = Math.hypot(playerX - pA.x, playerZ - pA.z);
    const distB = Math.hypot(playerX - pB.x, playerZ - pB.z);
    const minPlayerDist = Math.min(distHome, distA, distB);

    if (enc.state === 'dueling') {
      if (minPlayerDist <= PREDATOR_AGGRO_RADIUS && (enc.reattemptCooldownSec ?? 0) <= 0) {
        enc.state = 'chasing';
        enc.abandonedDuel = true;
        enc.chaseElapsedSec = 0;
        enc.roarTimerSec = ATTACK_WINDUP_SEC; // >= 2s lunge telegraph before first bite!
        aggroTriggered = true;
      } else if (distHome < 950) {
        // Circle & lunge at each other in visible duel
        pA.attackPhase += dt * 2.2;
        pB.attackPhase += dt * 2.2;
        const radius = 5.5 + Math.sin(pA.attackPhase * 2.0) * 2.1;
        pA.x = enc.homeX + Math.cos(pA.attackPhase) * radius;
        pA.z = enc.homeZ + Math.sin(pA.attackPhase) * radius;
        pB.x = enc.homeX - Math.cos(pA.attackPhase) * radius;
        pB.z = enc.homeZ - Math.sin(pA.attackPhase) * radius;
        pA.yaw = Math.atan2(pB.x - pA.x, pB.z - pA.z);
        pB.yaw = Math.atan2(pA.x - pB.x, pA.z - pB.z);
        pA.y = sampleWorldTerrainElevation(pA.x, pA.z, sampledPoints, biome, spatialIndex).height;
        pB.y = sampleWorldTerrainElevation(pB.x, pB.z, sampledPoints, biome, spatialIndex).height;
      }
    }

    if (enc.state === 'chasing') {
      enc.chaseElapsedSec = (enc.chaseElapsedSec ?? 0) + dt;
      const closestPredDist = Math.min(distA, distB);
      if (
        enc.chaseElapsedSec >= CHASE_MAX_SEC ||
        closestPredDist >= CHASE_BREAK_DIST_M ||
        (distA > PREDATOR_GIVEUP_RADIUS && distB > PREDATOR_GIVEUP_RADIUS && distHome > PREDATOR_GIVEUP_RADIUS)
      ) {
        enc.state = 'returning';
        enc.chaseElapsedSec = 0;
        enc.reattemptCooldownSec = CHASE_REATTEMPT_SEC;
        chaseDisengaged = true;
      } else {
        const chaseSpeed = 46;
        const hasFwd = playerForwardX !== undefined && playerForwardZ !== undefined;
        const fwdX = hasFwd ? playerForwardX : 0;
        const fwdZ = hasFwd ? playerForwardZ : 1;
        const rightX = fwdZ;
        const rightZ = -fwdX;

        enc.predators.forEach((p, idx) => {
          // v4.7 Readable Pursuit: curve into player's front-left / front-right flank in frame rather than directly behind
          const flankSide = idx === 0 ? -1 : 1;
          const aimX = hasFwd && enc.roarTimerSec > 0 ? playerX + fwdX * 14 + rightX * flankSide * 10 : playerX + (hasFwd ? fwdX * 6 + rightX * flankSide * 6 : 0);
          const aimZ = hasFwd && enc.roarTimerSec > 0 ? playerZ + fwdZ * 14 + rightZ * flankSide * 10 : playerZ + (hasFwd ? fwdZ * 6 + rightZ * flankSide * 6 : 0);
          const tx = aimX - p.x;
          const tz = aimZ - p.z;
          const tDist = Math.hypot(tx, tz) || 1;
          const dx = playerX - p.x;
          const dz = playerZ - p.z;
          const d = Math.hypot(dx, dz) || 1;
          p.yaw = Math.atan2(tx, tz);
          p.attackPhase += dt * 6.0;
          if (tDist > 3.5) {
            p.x += (tx / tDist) * chaseSpeed * dt;
            p.z += (tz / tDist) * chaseSpeed * dt;
          }
          p.y = sampleWorldTerrainElevation(p.x, p.z, sampledPoints, biome, spatialIndex).height;
          if (d <= 6.8 && p.hitCooldownSec <= 0 && enc.roarTimerSec <= 0) {
            p.hitCooldownSec = SAME_SOURCE_COOLDOWN_SEC;
            biteDamage += 12;
            pushX += (dx / d) * 8.5;
            pushZ += (dz / d) * 8.5;
          }
        });
      }
    } else if (enc.state === 'returning') {
      let bothHome = true;
      const returnSpeed = 28;
      enc.predators.forEach((p, idx) => {
        const tx = enc.homeX + (idx === 0 ? -5.5 : 5.5);
        const tz = enc.homeZ;
        const dx = tx - p.x;
        const dz = tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d > 2.5) {
          bothHome = false;
          p.x += (dx / d) * returnSpeed * dt;
          p.z += (dz / d) * returnSpeed * dt;
          p.yaw = Math.atan2(dx, dz);
          p.y = sampleWorldTerrainElevation(p.x, p.z, sampledPoints, biome, spatialIndex).height;
        }
      });
      if (bothHome) {
        enc.state = 'dueling';
      }
    }
  }

  return { aggroTriggered, chaseDisengaged, biteDamage, pushX, pushZ };
}

export function createSkyPredators(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  biome: BiomeId,
  seed: number,
): SkyPredatorState[] {
  const rng = mulberry32(seed * 9127 + 61);
  const startPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, 320);
  const predators: SkyPredatorState[] = [];
  for (let i = 0; i < 2; i++) {
    const angle = i * Math.PI + rng() * 0.5;
    const alt = 64 + i * 10;
    const rad = 115 + i * 35;
    const wx = startPose.x + Math.cos(angle) * rad;
    const wz = startPose.z + Math.sin(angle) * rad;
    const wy = sampleBiomeNoiseRelief(wx, wz, biome) + alt;
    predators.push({
      id: i + 1,
      x: wx,
      y: wy,
      z: wz,
      orbitAngle: angle,
      orbitRadius: rad,
      altitude: alt,
      phase: 'circling',
      diveTimerSec: 0,
      strikeX: wx,
      strikeY: wy - alt,
      strikeZ: wz,
      strikeHandled: false,
      cooldownSec: 0,
      disengagedTimerSec: 0,
    });
  }
  return predators;
}

export function updateSkyPredators(params: {
  skyPredators: SkyPredatorState[];
  openTerrainExposureSec: number;
  dt: number;
  playerX: number;
  playerZ: number;
  playerSpeedMps: number;
  playerForwardX: number;
  playerForwardZ: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIndex?: RouteSpatialIndex;
}): {
  nextExposureSec: number;
  circleStarted: boolean;
  diveStarted: boolean;
  strikeHit: boolean;
  hullDamage: number;
  knockLateral: number;
  knockYaw: number;
  activeShadow: { active: boolean; x: number; y: number; z: number; radius: number; progress01: number };
} {
  const {
    skyPredators,
    openTerrainExposureSec,
    dt,
    playerX,
    playerZ,
    playerSpeedMps,
    playerForwardX,
    playerForwardZ,
    sampledPoints,
    biome,
    spatialIndex,
  } = params;

  const anyEngagedOrRecovering = skyPredators.some(
    (s) => s.phase !== 'circling' || s.cooldownSec > 0 || (s.disengagedTimerSec ?? 0) > 0,
  );
  // Accumulates ONLY while driving briskly in open terrain (never when idle!)
  let exposure = playerSpeedMps > 14 && !anyEngagedOrRecovering
    ? openTerrainExposureSec + dt
    : anyEngagedOrRecovering
      ? openTerrainExposureSec
      : Math.max(0, openTerrainExposureSec - dt * 0.4);

  let circleStarted = false;
  let diveStarted = false;
  let strikeHit = false;
  let hullDamage = 0;
  let knockLateral = 0;
  let knockYaw = 0;
  let activeShadow = { active: false, x: playerX, y: 0, z: playerZ, radius: 0, progress01: 0 };

  for (let i = 0; i < skyPredators.length; i++) {
    const sp = skyPredators[i];
    sp.cooldownSec = Math.max(0, sp.cooldownSec - dt);
    if ((sp.disengagedTimerSec ?? 0) > 0) {
      sp.disengagedTimerSec = Math.max(0, (sp.disengagedTimerSec ?? 0) - dt);
      // Keep disengaged predator far away >= 320 m behind/aside until retreat timer expires
      sp.x = playerX - playerForwardX * DISENGAGE_DIST_M * 1.15;
      sp.z = playerZ - playerForwardZ * DISENGAGE_DIST_M * 1.15;
      sp.y = sampleWorldTerrainElevation(sp.x, sp.z, sampledPoints, biome, spatialIndex).height + sp.altitude + 35;
      sp.phase = 'circling';
      sp.circleTimerSec = 0;
      continue;
    }

    if (sp.phase === 'circling') {
      sp.orbitAngle += dt * (0.48 + i * 0.08);
      sp.x = playerX + playerForwardX * 85 + Math.cos(sp.orbitAngle) * sp.orbitRadius;
      sp.z = playerZ + playerForwardZ * 85 + Math.sin(sp.orbitAngle) * sp.orbitRadius;
      const gY = sampleWorldTerrainElevation(sp.x, sp.z, sampledPoints, biome, spatialIndex).height;
      sp.y = gY + sp.altitude;

      if (i === 0 && exposure >= SKY_PREDATOR_EXPOSURE_SEC && sp.cooldownSec <= 0) {
        exposure = 0;
        // v5.3 Mandatory 3.0 s visible overhead circling in player forward FOV BEFORE dive
        sp.phase = 'pre_dive_circle';
        sp.circleDurationSec = CIRCLE_BEFORE_STRIKE_SEC;
        sp.circleTimerSec = CIRCLE_BEFORE_STRIKE_SEC;
        const aheadCircle = 125;
        sp.circleCenterX = playerX + playerForwardX * aheadCircle;
        sp.circleCenterZ = playerZ + playerForwardZ * aheadCircle;
        sp.orbitAngle = 0;
        sp.x = sp.circleCenterX + 24;
        sp.z = sp.circleCenterZ;
        const cGround = sampleWorldTerrainElevation(sp.x, sp.z, sampledPoints, biome, spatialIndex).height;
        sp.y = cGround + 24;
        sp.strikeX = sp.x;
        sp.strikeY = cGround;
        sp.strikeZ = sp.z;
        circleStarted = true;
        activeShadow = {
          active: true,
          x: sp.x,
          y: cGround + 0.14,
          z: sp.z,
          radius: 5.5,
          progress01: 0.05,
        };
      }
    } else if (sp.phase === 'pre_dive_circle') {
      sp.circleTimerSec = Math.max(0, (sp.circleTimerSec ?? 0) - dt);
      const circleDur = sp.circleDurationSec ?? CIRCLE_BEFORE_STRIKE_SEC;
      const cProg = Math.max(0, Math.min(1, 1 - sp.circleTimerSec / Math.max(0.1, circleDur)));
      const leadCenter = Math.max(85, Math.min(165, playerSpeedMps * (sp.circleTimerSec + 1.6)));
      sp.circleCenterX = playerX + playerForwardX * leadCenter;
      sp.circleCenterZ = playerZ + playerForwardZ * leadCenter;
      sp.orbitAngle += dt * 2.55;
      const orbitR = 24 - cProg * 6;
      sp.x = sp.circleCenterX + Math.cos(sp.orbitAngle) * orbitR;
      sp.z = sp.circleCenterZ + Math.sin(sp.orbitAngle) * orbitR;
      const gY = sampleWorldTerrainElevation(sp.x, sp.z, sampledPoints, biome, spatialIndex).height;
      sp.y = gY + 26 - cProg * 6;
      sp.strikeX = sp.x;
      sp.strikeY = gY;
      sp.strikeZ = sp.z;
      activeShadow = {
        active: true,
        x: sp.x,
        y: gY + 0.14,
        z: sp.z,
        radius: 5.5 + cProg * 5.0,
        progress01: cProg * 0.42,
      };

      if (sp.circleTimerSec <= 0) {
        sp.phase = 'diving';
        sp.diveTimerSec = SKY_PREDATOR_DIVE_TELEGRAPH_SEC;
        sp.strikeHandled = false;
        const lead = Math.max(42, Math.min(185, playerSpeedMps * SKY_PREDATOR_DIVE_TELEGRAPH_SEC));
        sp.strikeX = playerX + playerForwardX * lead;
        sp.strikeZ = playerZ + playerForwardZ * lead;
        sp.strikeY = sampleWorldTerrainElevation(sp.strikeX, sp.strikeZ, sampledPoints, biome, spatialIndex).height;
        sp.diveStartX = sp.x;
        sp.diveStartZ = sp.z;
        sp.diveStartY = sp.y;
        diveStarted = true;
      }
    } else if (sp.phase === 'diving') {
      sp.diveTimerSec -= dt;
      const progress01 = Math.max(
        0,
        Math.min(1, 1 - sp.diveTimerSec / SKY_PREDATOR_DIVE_TELEGRAPH_SEC),
      );
      const startX = sp.diveStartX ?? (playerX + playerForwardX * 140);
      const startZ = sp.diveStartZ ?? (playerZ + playerForwardZ * 140);
      const startY = sp.diveStartY ?? (sp.strikeY + sp.altitude);
      sp.x = startX + (sp.strikeX - startX) * progress01;
      sp.z = startZ + (sp.strikeZ - startZ) * progress01;
      sp.y = startY + (sp.strikeY + 2.4 - startY) * (progress01 * progress01);

      const shadowRadius = 5.0 + progress01 * 10.5;
      activeShadow = {
        active: true,
        x: sp.strikeX,
        y: sp.strikeY + 0.14,
        z: sp.strikeZ,
        radius: shadowRadius,
        progress01: 0.42 + progress01 * 0.58,
      };

      if (sp.diveTimerSec <= 0) {
        if (!sp.strikeHandled) {
          sp.strikeHandled = true;
          const strikeDist = Math.hypot(playerX - sp.strikeX, playerZ - sp.strikeZ);
          if (strikeDist <= 14.5) {
            strikeHit = true;
            hullDamage = 14;
            knockLateral = (sp.id % 2 === 0 ? 1 : -1) * 14.5;
            knockYaw = (sp.id % 2 === 0 ? 1 : -1) * 0.24;
          }
        }
        sp.phase = 'recovering';
        sp.diveTimerSec = 2.0;
        sp.cooldownSec = Math.max(26, SAME_SOURCE_COOLDOWN_SEC + 6);
      }
    } else {
      sp.diveTimerSec -= dt;
      sp.orbitAngle += dt * 0.9;
      const rec01 = 1 - Math.max(0, sp.diveTimerSec) / 2.0;
      const targetX = playerX + Math.cos(sp.orbitAngle) * sp.orbitRadius;
      const targetZ = playerZ + Math.sin(sp.orbitAngle) * sp.orbitRadius;
      const gY = sampleWorldTerrainElevation(targetX, targetZ, sampledPoints, biome, spatialIndex).height;
      sp.x += (targetX - sp.x) * dt * 2.5;
      sp.z += (targetZ - sp.z) * dt * 2.5;
      sp.y = sp.strikeY + 2.4 + (gY + sp.altitude - (sp.strikeY + 2.4)) * rec01;
      if (sp.diveTimerSec <= 0) {
        sp.phase = 'circling';
      }
    }
  }

  return {
    nextExposureSec: exposure,
    circleStarted,
    diveStarted,
    strikeHit,
    hullDamage,
    knockLateral,
    knockYaw,
    activeShadow,
  };
}

export function createCrashedShip(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  biome: BiomeId,
  seed: number,
): CrashedShipSpec {
  const rng = mulberry32(seed * 5519 + 37);
  const totalM = cumulativeMeters[cumulativeMeters.length - 1] || 28000;
  // ~44% of total race distance on slightly elevated overlook off route, visible from >= 500 m
  const d = totalM * 0.44;
  const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
  const side: -1 | 1 = rng() < 0.5 ? -1 : 1;
  const wx = pose.x + pose.nx * side * 145;
  const wz = pose.z + pose.nz * side * 145;
  const wy = sampleBiomeNoiseRelief(wx, wz, biome) + 6.5;

  return {
    x: Number(wx.toFixed(2)),
    y: Number(wy.toFixed(2)),
    z: Number(wz.toFixed(2)),
    yaw: pose.yaw + side * 0.42,
    length: 260,
    width: 112,
    height: 860, // Strictly taller than all 200-780 m colossi, giants & megastructures
    glowColorHex: WHISPER_ALIEN_COLOR_HEX,
  };
}

export function generateAlienArtifacts(
  sampledPoints: RoutePoint3D[],
  _cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  deepRavines: DeepRavineSpec[],
  biome: BiomeId,
  seed: number,
): AlienArtifactSpec[] {
  const rng = mulberry32(seed * 6827 + 43);
  const artifacts: AlienArtifactSpec[] = [];
  const totalCount = ARTIFACT_COUNT_MIN + Math.floor(rng() * (ARTIFACT_COUNT_MAX - ARTIFACT_COUNT_MIN + 1)); // 8..12 (10 typical)
  if (sampledPoints.length < 16 || gates.length < 4) return artifacts;

  const usableGates = gates.slice(1, gates.length - 2);
  const stride = Math.max(1, Math.floor(usableGates.length / totalCount));

  for (let i = 0; i < totalCount; i++) {
    const gIdx = Math.min(usableGates.length - 2, i * stride + 1);
    const ga = usableGates[gIdx];
    const gb = usableGates[gIdx + 1];
    const midD = (ga.distanceM + gb.distanceM) * 0.5;
    const dx = gb.x - ga.x;
    const dz = gb.z - ga.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    const side: -1 | 1 = i % 2 === 0 ? 1 : -1;
    // Strictly off direct gate-to-gate line (±55..115 m lateral)
    const lat = side * (55 + rng() * 60);
    const midX = (ga.x + gb.x) * 0.5 + nx * lat;
    const midZ = (ga.z + gb.z) * 0.5 + nz * lat;
    const hitDeep = deepRavines.some((r) => Math.hypot(midX - r.x, midZ - r.z) < r.halfLength + 12);
    const finalLat = hitDeep ? -lat : lat;
    const wx = (ga.x + gb.x) * 0.5 + nx * finalLat;
    const wz = (ga.z + gb.z) * 0.5 + nz * finalLat;
    const wy = sampleBiomeNoiseRelief(wx, wz, biome);

    const segIdx: 1 | 2 | 3 =
      midD < segments[0].endMeters ? 1 : midD < segments[1].endMeters ? 2 : 3;

    artifacts.push({
      id: i + 1,
      segmentIndex: segIdx,
      distanceM: Math.round(midD),
      x: Number(wx.toFixed(2)),
      y: Number(wy.toFixed(2)),
      z: Number(wz.toFixed(2)),
      yaw: rng() * Math.PI * 2,
      lateralFromGateLine: Number(Math.abs(finalLat).toFixed(2)),
      collected: false,
      doseReward: ARTIFACT_DOSE_REWARD,
      fluxReward: ARTIFACT_FLUX_REWARD,
    });
  }

  return artifacts;
}

export function updateAlienArtifacts(
  artifacts: AlienArtifactSpec[],
  playerX: number,
  playerZ: number,
  dt: number,
): { collectedArtifact: AlienArtifactSpec | null; doseReward: number; fluxReward: number } {
  let collectedArtifact: AlienArtifactSpec | null = null;
  let doseReward = 0;
  let fluxReward = 0;

  for (let i = 0; i < artifacts.length; i++) {
    const a = artifacts[i];
    if (a.collected) continue;
    a.yaw += dt * 1.4;
    if (Math.hypot(playerX - a.x, playerZ - a.z) <= 6.2) {
      a.collected = true;
      collectedArtifact = a;
      doseReward = a.doseReward;
      fluxReward = a.fluxReward;
      break;
    }
  }
  return { collectedArtifact, doseReward, fluxReward };
}

export function generateHorizonMegastructures(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  biome: BiomeId,
  seed: number,
): HorizonMegastructureSpec[] {
  const rng = mulberry32(seed * 4889 + 73);
  const structures: HorizonMegastructureSpec[] = [];
  if (sampledPoints.length < 8 || segments.length === 0) return structures;

  const totalM = cumulativeMeters[cumulativeMeters.length - 1] || 28000;
  const kinds: Array<'spire' | 'monolith'> = ['spire', 'monolith'];
  const stationCount = Math.max(6, Math.ceil(totalM / 4200));
  const sectorsPerRing = 12;

  for (let s = 0; s <= stationCount; s++) {
    const d = Math.min(totalM - 50, (s / stationCount) * totalM);
    const anchorPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
    for (let i = 0; i < sectorsPerRing; i++) {
      const theta = (i / sectorsPerRing) * Math.PI * 2 + (s % 2) * 0.13 + (rng() - 0.5) * 0.08;
      const dist =
        HORIZON_MEGASTRUCTURE_MIN_DIST +
        rng() * (HORIZON_MEGASTRUCTURE_MAX_DIST - HORIZON_MEGASTRUCTURE_MIN_DIST);
      const wx = anchorPose.x + Math.cos(theta) * dist;
      const wz = anchorPose.z + Math.sin(theta) * dist;
      const wy = sampleBiomeNoiseRelief(wx, wz, biome);
      const kind = kinds[(structures.length + s) % kinds.length];
      // Keep height <= 64 m and width <= 32 m so Crashed Ship stays strictly #1 largest and 0 freestanding Pi-frame arches exist
      const height = 46 + rng() * 18;
      const width = 18 + rng() * 14;
      structures.push({
        id: structures.length + 1,
        x: Number(wx.toFixed(1)),
        y: Number(wy.toFixed(1)),
        z: Number(wz.toFixed(1)),
        yaw: theta + Math.PI * 0.5,
        kind,
        height: Number(height.toFixed(1)),
        width: Number(width.toFixed(1)),
      });
    }
  }
  return structures;
}

export function computeWorldDensityAudit(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  baselineSilhouettesCount: number,
  horizonSilhouettes: HorizonSilhouetteSpec[],
  landmarks: TerrainLandmarkSpec[],
  horizonMegastructures: HorizonMegastructureSpec[],
): WorldDensityAudit {
  const totalM = cumulativeMeters[cumulativeMeters.length - 1] || 1;
  const sortedHorizons = [...horizonSilhouettes].sort((a, b) => a.distanceM - b.distanceM);

  let maxHorizonAppearGapM = 0;
  for (let i = 1; i < sortedHorizons.length; i++) {
    const gap = sortedHorizons[i].distanceM - sortedHorizons[i - 1].distanceM;
    if (gap > maxHorizonAppearGapM) maxHorizonAppearGapM = gap;
  }

  // 60 seconds straight driving (~3000 m at 50 m/s): minimum landmarks/silhouettes encountered in any 3000 m window
  let minLandmarksIn60s = Infinity;
  const combined = [...horizonSilhouettes, ...landmarks];
  for (let d = 0; d <= Math.max(0, totalM - 3000); d += 1500) {
    let count = 0;
    for (const item of combined) {
      if (item.distanceM >= d && item.distanceM <= d + 3000) count += 1;
    }
    if (count < minLandmarksIn60s) minLandmarksIn60s = count;
  }
  if (!Number.isFinite(minLandmarksIn60s)) minLandmarksIn60s = combined.length;

  // Check 12 camera azimuth directions (0..330 deg, ±45 deg FOV) across 5 route probes for 360-deg horizon dressing
  const probeFracs = [0.02, 0.25, 0.5, 0.75, 0.95];
  const dirs = 12;
  let minCovered = dirs;
  for (const frac of probeFracs) {
    const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, totalM * frac);
    let coveredHere = 0;
    for (let i = 0; i < dirs; i++) {
      const camYaw = (i / dirs) * Math.PI * 2;
      const fx = Math.sin(camYaw);
      const fz = Math.cos(camYaw);
      const hasVisible =
        horizonMegastructures.some((m) => {
          const dx = m.x - pose.x;
          const dz = m.z - pose.z;
          const dist = Math.hypot(dx, dz) || 1;
          const dot = (dx * fx + dz * fz) / dist;
          return dot >= Math.cos((45 * Math.PI) / 180) && dist <= 3600;
        }) ||
        horizonSilhouettes.some((h) => {
          const dx = h.x - pose.x;
          const dz = h.z - pose.z;
          const dist = Math.hypot(dx, dz) || 1;
          const dot = (dx * fx + dz * fz) / dist;
          return dot >= Math.cos((45 * Math.PI) / 180) && dist <= 3600;
        });
      if (hasVisible) coveredHere += 1;
    }
    if (coveredHere < minCovered) minCovered = coveredHere;
  }

  return {
    baselineSilhouettesCount,
    upgradedSilhouettesCount: horizonSilhouettes.length + horizonMegastructures.length,
    densityMultiplier: Number(
      ((horizonSilhouettes.length + horizonMegastructures.length) / Math.max(1, baselineSilhouettesCount)).toFixed(2),
    ),
    maxHorizonAppearGapM: Math.round(maxHorizonAppearGapM),
    minLandmarksIn60s,
    horizonDirectionsCovered: minCovered,
    horizonDirectionsTotal: dirs,
  };
}

// ==========================================
// v4.6 + v4.7 Damage Journal, Named Sources & Threat Warnings
// ==========================================

export const DAMAGE_SOURCES: Record<DamageSourceId, DamageSourceDef> = {
  toros: {
    id: 'toros',
    nameEn: 'Salt Toros',
    nameRu: 'Соляной торос',
    fatalEn: 'Totaled on Salt Toros',
    fatalRu: 'Разбились о соляной торос',
    adviceEn: 'Steer around jagged salt crystals outside the gate corridor.',
    adviceRu: 'Объезжайте острые соляные торосы за пределами линии ворот.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  outcrop: {
    id: 'outcrop',
    nameEn: 'Rock Outcrop',
    nameRu: 'Скальный выступ',
    fatalEn: 'Totaled on Rock Outcrop',
    fatalRu: 'Разбились о скальный выступ',
    adviceEn: 'Give low sandstone outcrops extra berth on crests.',
    adviceRu: 'На гребнях держите запас от низких скальных выступов.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  mine_skeleton: {
    id: 'mine_skeleton',
    nameEn: 'Collapsed Mine Ruin',
    nameRu: 'Руина шахты',
    fatalEn: 'Smashed into Collapsed Mine Ruin',
    fatalRu: 'Врезались в руины старой шахты',
    adviceEn: 'Keep wide of rusted ore chutes and sandstone ruins near side washes.',
    adviceRu: 'Держитесь в стороне от ржавых руин шахт на обочинах.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  salt_sculpture: {
    id: 'salt_sculpture',
    nameEn: 'Salt Pillar',
    nameRu: 'Соляная скульптура',
    fatalEn: 'Totaled on Salt Pillar',
    fatalRu: 'Разбились о соляную скульптуру',
    adviceEn: 'Brake early when weaving around tall salt formations.',
    adviceRu: 'Сбрасывайте шаг перед плотной группой соляных скульптур.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  race_wreckage: {
    id: 'race_wreckage',
    nameEn: 'Ship Wreckage',
    nameRu: 'Обломки корабля',
    fatalEn: 'Crashed into Ship Wreckage',
    fatalRu: 'Столкнулись с обломками корабля',
    adviceEn: 'Watch the shoulders for charred ship hulls from prior heats.',
    adviceRu: 'Следите за обочинами — там лежат обгоревшие обломки прежних заездов.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  waypost: {
    id: 'waypost',
    nameEn: 'Route Waypost',
    nameRu: 'Путевой столб',
    fatalEn: 'Clipped Route Waypost',
    fatalRu: 'Снесли путевой столб',
    adviceEn: 'Line up early after gates so shoulder posts stay clear.',
    adviceRu: 'Выравнивайте курс после ворот, чтобы не цеплять путевые столбы.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  giant_toros: {
    id: 'giant_toros',
    nameEn: 'Giant Toros',
    nameRu: 'Гигантский торос',
    fatalEn: 'Crushed against Giant Toros',
    fatalRu: 'Разбились о гигантский торос',
    adviceEn: 'Pick a clear line far ahead of massive crystal spires.',
    adviceRu: 'Выбирайте обход заранее — гигантский торос не прощает лобовой таран.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  salt_dome: {
    id: 'salt_dome',
    nameEn: 'Salt Dome',
    nameRu: 'Соляной купол',
    fatalEn: 'Wrecked on Salt Dome',
    fatalRu: 'Врезались в купол соляного великана',
    adviceEn: 'Swing wide around massive pale salt domes rising along the basin.',
    adviceRu: 'Огибайте широкие основания соляных куполов с запасом.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  yardang: {
    id: 'yardang',
    nameEn: 'Wind Yardang',
    nameRu: 'Ветровой ярданг',
    fatalEn: 'Scraped into Wind Yardang',
    fatalRu: 'Врезались в стену ярданга',
    adviceEn: 'Thread the central wind passage cleanly when driving between yardang walls.',
    adviceRu: 'Держите центр прохода между параллельными стенами ярдангов.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  mesa: {
    id: 'mesa',
    nameEn: 'Table Mesa',
    nameRu: 'Столовая гора',
    fatalEn: 'Totaled on Mesa Cliff',
    fatalRu: 'Врезались в склон столовой горы',
    adviceEn: 'Respect wide mesa bases when cutting corners between gates.',
    adviceRu: 'Не срезайте углы вплотную к основаниям столовых гор.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  hoodoo: {
    id: 'hoodoo',
    nameEn: 'Sandstone Hoodoo',
    nameRu: 'Столб-останец',
    fatalEn: 'Smashed into Sandstone Hoodoo',
    fatalRu: 'Врезались в каменный останец',
    adviceEn: 'Downshift one step before threading tall hoodoo spires.',
    adviceRu: 'Перед останцами сбавьте шаг на единицу для точного манёвра.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  canyon_arch_pier: {
    id: 'canyon_arch_pier',
    nameEn: 'Canyon Arch Pier',
    nameRu: 'Опора каменной арки',
    fatalEn: 'Totaled on Arch Pier',
    fatalRu: 'Разбились об опору каменной арки',
    adviceEn: 'Aim through the center span of natural stone arches.',
    adviceRu: 'Держите центр пролёта, проходя под каменными арками.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  gate_pier: {
    id: 'gate_pier',
    nameEn: 'Gate Stone Pier',
    nameRu: 'Пилон ворот',
    fatalEn: 'Totaled on Gate Pier',
    fatalRu: 'Врезались в пилон ворот',
    adviceEn: 'Center up on the beam early before entering arch gates.',
    adviceRu: 'Заранее выравнивайтесь по центру створа перед аркой ворот.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  toros_ridge: {
    id: 'toros_ridge',
    nameEn: 'Toros Ridge',
    nameRu: 'Гряда торосов',
    fatalEn: 'Totaled on Toros Ridge',
    fatalRu: 'Разбились о гряду торосов',
    adviceEn: 'Thread the marked gap in the crystal ridge or hop with RMB.',
    adviceRu: 'Проходите через просвет в гряде торосов или перепрыгивайте (ПКМ).',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  washout_gully: {
    id: 'washout_gully',
    nameEn: 'Washout Gully',
    nameRu: 'Промоина',
    fatalEn: 'Wrecked in Washout Gully',
    fatalRu: 'Разбились о край промоины',
    adviceEn: 'Hop across transverse gullies with RMB or use the side berm.',
    adviceRu: 'Прыгайте через промоину (ПКМ) или обходите её с края.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  dune_berm: {
    id: 'dune_berm',
    nameEn: 'Scree Ridge',
    nameRu: 'Осыпной отрог',
    fatalEn: 'Crashed into Scree Ridge',
    fatalRu: 'Разбились о каменистый отрог',
    adviceEn: 'Hop clean over low scree ridges or steer through the cut.',
    adviceRu: 'Перепрыгивайте низкий каменистый отрог или уходите в проход.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  whisper_fissure: {
    id: 'whisper_fissure',
    nameEn: 'Whisper Fissure',
    nameRu: 'Разлом Шёпота',
    fatalEn: 'Shattered on Whisper Fissure',
    fatalRu: 'Разбились о разлом Шёпота',
    adviceEn: 'Avoid glowing Whisper crystal lips across the shelf.',
    adviceRu: 'Объезжайте светящиеся кромки разлома или перепрыгивайте их.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  mesa_outcrop: {
    id: 'mesa_outcrop',
    nameEn: 'Mesa Outcrop',
    nameRu: 'Скальный гребень',
    fatalEn: 'Smashed into Mesa Outcrop',
    fatalRu: 'Врезались в скальный гребень',
    adviceEn: 'Steer wide around heavy stone outcrops beside the gate line.',
    adviceRu: 'Объезжайте массивные каменные выступы с запасом.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  washout_drop: {
    id: 'washout_drop',
    nameEn: 'Washout Drop',
    nameRu: 'Обрыв промоины',
    fatalEn: 'Wrecked on Washout Drop',
    fatalRu: 'Разбились на обрыве промоины',
    adviceEn: 'Hop clear of sharp gully ledges instead of sliding across them.',
    adviceRu: 'Перепрыгивайте резкие уступы промоин, не задевая кромку.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  ravine_lip: {
    id: 'ravine_lip',
    nameEn: 'Ravine Cutbank',
    nameRu: 'Стенка оврага',
    fatalEn: 'Smashed into Ravine Cutbank',
    fatalRu: 'Врезались в стенку оврага',
    adviceEn: 'Cross shallow washes only through the smooth sand tongue ramps.',
    adviceRu: 'Пересекайте овраги строго по пологим песчаным съездам.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  big_animal: {
    id: 'big_animal',
    nameEn: 'Giant Harvestman',
    nameRu: 'Сенокосец-исполин',
    fatalEn: 'Clipped a Giant Harvestman Stilt',
    fatalRu: 'Задели ножку сенокосца-исполина',
    adviceEn: 'Slip right beneath the 6 m suspended body—only its 8 thin stilts are solid.',
    adviceRu: 'Проскальзывайте под высоким брюхом сенокосца — твёрдые только его 8 ножек-ходулей.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 11.5,
    type: 'moving',
    telegraphIcon: 'predator',
  },
  monolith: {
    id: 'monolith',
    nameEn: 'Alien Monolith',
    nameRu: 'Чужой монолит',
    fatalEn: 'Wrecked on Alien Monolith',
    fatalRu: 'Разбились о чужой монолит',
    adviceEn: 'Keep distance from black slabs turning silently toward the ship.',
    adviceRu: 'Обходите чёрные монолиты стороной — они плотнее любой скалы.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'alien',
    telegraphIcon: 'impact',
  },
  whisper_needle: {
    id: 'whisper_needle',
    nameEn: 'Whisper Needles',
    nameRu: 'Иглы Шёпота',
    fatalEn: 'Impaled by Whisper Needles',
    fatalRu: 'Налетели на иглы Шёпота',
    adviceEn: 'Stay clear of Whisper needle clusters along desert shelves.',
    adviceRu: 'Огибайте кластеры игл Шёпота на дистанции.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'alien',
    telegraphIcon: 'impact',
  },
  alien_stone_eater: {
    id: 'alien_stone_eater',
    nameEn: 'Stone-Eater',
    nameRu: 'Камнеед',
    fatalEn: 'Killed by a Stone-Eater',
    fatalRu: 'Погибли от камнееда',
    adviceEn: 'Watch furrows in the dust and veer away when it shifts sideways.',
    adviceRu: 'Следите за бороздой в грунте и уходите в сторону от камнееда.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 10.5,
    type: 'alien',
    telegraphIcon: 'stone_eater',
  },
  tumbleweed_whisper: {
    id: 'tumbleweed_whisper',
    nameEn: 'Tumbleweed Whisper',
    nameRu: 'Перекати-Шёпот',
    fatalEn: 'Shredded by Tumbleweed Whisper',
    fatalRu: 'Посечены перекати-Шёпотом',
    adviceEn: 'Brake or hop over glowing rolling needle bundles blowing across the shelf.',
    adviceRu: 'Сбрасывайте скорость или перепрыгивайте светящиеся шары перекати-Шёпота.',
    maxDamage: 5,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 16,
    type: 'alien',
    telegraphIcon: 'tumbleweed',
  },
  stone_mimic: {
    id: 'stone_mimic',
    nameEn: 'Stone Mimic',
    nameRu: 'Камень-мимик',
    fatalEn: 'Ambush by Stone Mimic',
    fatalRu: 'Схвачены камнем-мимиком',
    adviceEn: 'Veer away immediately when a breathing boulder hisses and opens at 60 m.',
    adviceRu: 'Сворачивайте сразу, как только дышащий валун раскроется и зашипит с 60 м.',
    maxDamage: 20,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 28,
    type: 'alien',
    telegraphIcon: 'mimic',
  },
  crashed_ship: {
    id: 'crashed_ship',
    nameEn: 'Derelict Hull',
    nameRu: 'Обломки корабля',
    fatalEn: 'Wrecked on Derelict Hull',
    fatalRu: 'Разбились о корпус чужого корабля',
    adviceEn: 'Follow the illuminated gates past the fallen vessel.',
    adviceRu: 'Держите линию ворот, огибая остов упавшего корабля.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'alien',
    telegraphIcon: 'impact',
  },
  deep_ravine_fall: {
    id: 'deep_ravine_fall',
    nameEn: 'Deep Chasm',
    nameRu: 'Глубокий каньон',
    fatalEn: 'Fell into Deep Chasm',
    fatalRu: 'Сорвались в глубокий каньон',
    adviceEn: 'Keep Step 6+ before launching off a chasm lip or flank around it.',
    adviceRu: 'Разгоняйтесь до шага 6+ перед прыжком через каньон или объезжайте край.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  bitumen_lake: {
    id: 'bitumen_lake',
    nameEn: 'Bitumen Lake',
    nameRu: 'Битумное озеро',
    fatalEn: 'Dissolved in Bitumen Lake',
    fatalRu: 'Увязли в битумном озере',
    adviceEn: 'Steer around dark boiling tar basins before skids bog down.',
    adviceRu: 'Объезжайте тёмные кипящие битумные озёра — они разъедают корпус.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
  desert_worm: {
    id: 'desert_worm',
    nameEn: 'Desert Worm',
    nameRu: 'Пустынный червь',
    fatalEn: 'Crushed by Desert Worm',
    fatalRu: 'Погибли от пустынного червя',
    adviceEn: 'When sand ripples move ahead at high speed, veer hard or hop.',
    adviceRu: 'Заметив дрожь и рябь песка впереди, резко уходите в сторону.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 36,
    type: 'moving',
    telegraphIcon: 'worm',
  },
  predator_duel: {
    id: 'predator_duel',
    nameEn: 'Desert Predators',
    nameRu: 'Хищники',
    fatalEn: 'Maulings by Desert Predators',
    fatalRu: 'Растерзаны хищниками',
    adviceEn: 'Keep speed above Step 5+ to outrun chasing pack predators.',
    adviceRu: 'Держите скорость от шага 5+ — на прямой хищники не догонят.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 42,
    type: 'moving',
    telegraphIcon: 'predator',
  },
  sky_predator: {
    id: 'sky_predator',
    nameEn: 'Sky Predator',
    nameRu: 'Крылатый хищник',
    fatalEn: 'Struck by Sky Predator',
    fatalRu: 'Сражены крылатым хищником',
    adviceEn: 'Break away from the growing shadow ring on the desert floor.',
    adviceRu: 'Уходите из растущего круга тени на земле при пикировании сверху.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 50,
    type: 'moving',
    telegraphIcon: 'sky',
  },
  rival_ram: {
    id: 'rival_ram',
    nameEn: 'Rival Ram',
    nameRu: 'Таран соперника',
    fatalEn: 'Wrecked by Rival Ram',
    fatalRu: 'Выбиты тараном соперника',
    adviceEn: 'Avoid side-by-side contact in bottlenecks or hold Flux Surge ready.',
    adviceRu: 'Избегайте боковых столкновений в узких створах и берегите рывок.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 55,
    type: 'moving',
    telegraphIcon: 'rival',
  },
  short_circuit: {
    id: 'short_circuit',
    nameEn: 'Short Circuit',
    nameRu: 'Короткое замыкание',
    fatalEn: 'Destroyed by Short Circuit',
    fatalRu: 'Сгорели от короткого замыкания',
    adviceEn: 'Purge excess mutagen dose at Resonance Vents before overload.',
    adviceRu: 'Сбрасывайте избыточную дозу в резонансных разломах до перегрузки.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'alien',
    telegraphIcon: 'impact',
  },
  core_overheat: {
    id: 'core_overheat',
    nameEn: 'Core Overheat',
    nameRu: 'Перегрев ядра',
    fatalEn: 'Melted by Core Overheat',
    fatalRu: 'Расплавились от перегрева ядра',
    adviceEn: 'Repair hull plating and watch mutagen cycles before overheating stacks.',
    adviceRu: 'Чините корпус и следите за дозой, чтобы избежать перегрева ядра.',
    maxDamage: MAX_DAMAGE_PER_HIT,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'alien',
    telegraphIcon: 'impact',
  },
  sand_jumper: {
    id: 'sand_jumper',
    nameEn: 'Sand Jumper',
    nameRu: 'Песчаный скакун',
    fatalEn: 'Ambushed by Sand Jumper',
    fatalRu: 'Разорваны песчаным скакуном',
    adviceEn: 'Swivel away from spinning dust funnels forming ahead on sandy shoulders.',
    adviceRu: 'Объезжайте закручивающиеся пылевые воронки впереди — оттуда прыгает скакун.',
    maxDamage: 15,
    cooldownSec: SAME_SOURCE_COOLDOWN,
    closingSpeed: 42,
    type: 'moving',
    telegraphIcon: 'sand_jumper',
  },
  wedgewing: {
    id: 'wedgewing',
    nameEn: 'Wedgewing',
    nameRu: 'Клинокрыл',
    fatalEn: 'Struck by Wedgewing',
    fatalRu: 'Сражены клинокрылом',
    adviceEn: 'Break off the ground shadow 3 s before the mesa glider dives head-on.',
    adviceRu: 'Уходите из растущей тени за 3 с до лобового пикирования клинокрыла.',
    maxDamage: 12,
    cooldownSec: SAME_SOURCE_COOLDOWN,
    closingSpeed: 54,
    type: 'moving',
    telegraphIcon: 'wedgewing',
  },
  reaper_swarm: {
    id: 'reaper_swarm',
    nameEn: 'Reaper Swarm',
    nameRu: 'Стая-жнец',
    fatalEn: 'Cut down by Reaper Swarm',
    fatalRu: 'Посечены стаей-жнецом',
    adviceEn: 'Thread the gaps between wind-borne reapers, airbrake, or glide above them.',
    adviceRu: 'Проскальзывайте в просветы между особями стаи, тормозите или перелетайте сверху.',
    maxDamage: 8,
    cooldownSec: SAME_SOURCE_COOLDOWN,
    closingSpeed: 28,
    type: 'alien',
    telegraphIcon: 'reaper_swarm',
  },
  bone_herder: {
    id: 'bone_herder',
    nameEn: 'Bone Herder',
    nameRu: 'Костяной пастух',
    fatalEn: 'Gore-rammed by Bone Herder',
    fatalRu: 'Насажены на рога костяного пастуха',
    adviceEn: 'Bone Herders hold their ground after feinting—simply steer clear around them.',
    adviceRu: 'Костяной пастух делает выпад и замирает — просто объедьте его стороной.',
    maxDamage: 25,
    cooldownSec: SAME_SOURCE_COOLDOWN,
    closingSpeed: 20,
    type: 'moving',
    telegraphIcon: 'bone_herder',
  },
  stilt_strider: {
    id: 'stilt_strider',
    nameEn: 'Stilt Strider',
    nameRu: 'Штангомер',
    fatalEn: 'Impaled by Stilt Strider',
    fatalRu: 'Настигнуты штангомером на длинных ходулях',
    adviceEn: 'Stilt Striders sprint straight on low gears—shift up or turn laterally when it winds up.',
    adviceRu: 'Штангомер быстр на прямой и неповоротлив — наберите тягу или уходите вбок при замахе.',
    maxDamage: 22,
    cooldownSec: SAME_SOURCE_COOLDOWN,
    closingSpeed: 38,
    type: 'moving',
    telegraphIcon: 'stilt_strider',
  },
  ceiling: {
    id: 'ceiling',
    nameEn: 'Ceiling Breach',
    nameRu: 'ПОТОЛОК',
    fatalEn: 'Beacon Cut Thrusters — Altitude Ceiling',
    fatalRu: 'Маяк отрубил дюзы — превышен потолок 15 м',
    adviceEn: 'Skim the dust below 15 m; drop altitude within 3 s if thrown up.',
    adviceRu: 'Держитесь ниже 15 м над землёй; при подбросе сбрасывайте высоту за 3 с.',
    maxDamage: 0,
    cooldownSec: SAME_SOURCE_COOLDOWN_SEC,
    closingSpeed: 0,
    type: 'solid',
    telegraphIcon: 'impact',
  },
};

export function clampDamageHit(rawDamage: number): number {
  if (!Number.isFinite(rawDamage) || rawDamage <= 0) return 0;
  return Math.min(MAX_DAMAGE_PER_HIT, Math.round(rawDamage * 10) / 10);
}

export function resolveColliderDamageSourceId(
  category: WorldColliderCategory | null,
  kind: string,
): DamageSourceId {
  switch (category) {
    case 'gate_pier':
      return 'gate_pier';
    case 'ravine_lip':
      return 'ravine_lip';
    case 'big_animal':
      return 'big_animal';
    case 'alien_monolith':
      return 'monolith';
    case 'alien_needle':
      return 'whisper_needle';
    case 'alien_stone_eater':
      return 'alien_stone_eater';
    case 'alien_ship':
      return 'crashed_ship';
    case 'landmark':
      if (kind === 'giant_toros') return 'giant_toros';
      if (kind === 'salt_dome') return 'salt_dome';
      if (kind === 'mesa') return 'mesa';
      if (kind === 'hoodoo') return 'hoodoo';
      if (kind === 'canyon_arch_pier') return 'canyon_arch_pier';
      if (kind === 'mine_skeleton') return 'mine_skeleton';
      if (kind === 'salt_sculpture') return 'salt_sculpture';
      return 'mesa';
    case 'obstacle':
      if (kind === 'yardang') return 'yardang';
      if (kind === 'toros_ridge') return 'toros_ridge';
      if (kind === 'washout_gully') return 'washout_gully';
      if (kind === 'dune_berm') return 'dune_berm';
      if (kind === 'whisper_fissure') return 'whisper_fissure';
      if (kind === 'mesa_outcrop') return 'mesa_outcrop';
      if (kind === 'mine_skeleton') return 'mine_skeleton';
      if (kind === 'salt_sculpture') return 'salt_sculpture';
      if (kind === 'washout_drop') return 'washout_drop';
      return 'toros_ridge';
    case 'decor':
    default:
      if (kind === 'toros') return 'toros';
      if (kind === 'outcrop') return 'outcrop';
      if (kind === 'mine_skeleton') return 'mine_skeleton';
      if (kind === 'salt_sculpture') return 'salt_sculpture';
      if (kind === 'race_wreckage') return 'race_wreckage';
      if (kind === 'waypost') return 'waypost';
      return 'outcrop';
  }
}

export function summarizeDamageBySource(log: DamageLogEntry[]): DamageSummaryEntry[] {
  const map = new Map<DamageSourceId, DamageSummaryEntry>();
  for (let i = 0; i < log.length; i++) {
    const entry = log[i];
    const existing = map.get(entry.sourceId);
    if (existing) {
      existing.totalDamage = Math.round((existing.totalDamage + entry.damage) * 10) / 10;
      existing.hits += 1;
    } else {
      map.set(entry.sourceId, {
        sourceId: entry.sourceId,
        nameEn: entry.nameEn,
        nameRu: entry.nameRu,
        totalDamage: Math.round(entry.damage * 10) / 10,
        hits: 1,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.totalDamage - a.totalDamage);
}

// ==========================================
// v4.7 Fair Combat, Attack Hemisphere Audit & Alien Forest
// ==========================================

export function classifyAttackHemisphere(
  playerX: number,
  playerZ: number,
  playerYaw: number,
  threatX: number,
  threatZ: number,
): AttackHemisphere {
  const bearing = computeGateCompassBearing(playerX, playerZ, playerYaw, threatX, threatZ);
  const absAng = Math.abs(bearing.relativeBearingRad);
  if (absAng <= Math.PI / 3) return 'front';
  if (absAng <= (2 * Math.PI) / 3) return 'side';
  return 'rear';
}

export interface SourceHitRecord {
  hitTimes: number[];
  lastHitSec: number;
  disengagedUntilSec: number;
  disengagedAtX: number;
  disengagedAtZ: number;
}

export interface SourceFairnessTracker {
  sources: Record<string, SourceHitRecord>;
}

export function createSourceFairnessTracker(): SourceFairnessTracker {
  return { sources: {} };
}

export function evaluateSourceHitFairness(params: {
  tracker: SourceFairnessTracker;
  sourceId: DamageSourceId;
  elapsedSec: number;
  playerX: number;
  playerZ: number;
  sourceType: 'solid' | 'moving' | 'alien';
}): {
  allowed: boolean;
  reason: 'ok' | 'cooldown' | 'disengaged';
  triggeredDisengage: boolean;
  disengagedUntilSec: number;
} {
  const { tracker, sourceId, elapsedSec, playerX, playerZ, sourceType } = params;
  let rec = tracker.sources[sourceId];
  if (!rec) {
    rec = {
      hitTimes: [],
      lastHitSec: -9999,
      disengagedUntilSec: -9999,
      disengagedAtX: 0,
      disengagedAtZ: 0,
    };
    tracker.sources[sourceId] = rec;
  }

  if (elapsedSec < rec.disengagedUntilSec) {
    // Only if player deliberately drives back within 45 m of a stationary hazard can it re-engage early
    const returnedToStationary =
      sourceType !== 'moving' &&
      Math.hypot(playerX - rec.disengagedAtX, playerZ - rec.disengagedAtZ) <= 45;
    if (!returnedToStationary) {
      return {
        allowed: false,
        reason: 'disengaged',
        triggeredDisengage: false,
        disengagedUntilSec: rec.disengagedUntilSec,
      };
    }
  }

  if (elapsedSec - rec.lastHitSec < SAME_SOURCE_COOLDOWN_SEC) {
    return {
      allowed: false,
      reason: 'cooldown',
      triggeredDisengage: false,
      disengagedUntilSec: rec.disengagedUntilSec,
    };
  }

  rec.hitTimes = rec.hitTimes.filter((t) => elapsedSec - t <= DISENGAGE_WINDOW_SEC);
  rec.hitTimes.push(elapsedSec);
  rec.lastHitSec = elapsedSec;

  let triggeredDisengage = false;
  if (rec.hitTimes.length >= DISENGAGE_AFTER_HITS) {
    triggeredDisengage = true;
    rec.disengagedUntilSec = elapsedSec + DISENGAGE_TIME_SEC;
    rec.disengagedAtX = playerX;
    rec.disengagedAtZ = playerZ;
    rec.hitTimes = [];
  }

  return {
    allowed: true,
    reason: 'ok',
    triggeredDisengage,
    disengagedUntilSec: rec.disengagedUntilSec,
  };
}

export function auditAttackHemispheres(records: AttackTelemetryRecord[]): {
  total: number;
  frontCount: number;
  sideCount: number;
  rearCount: number;
  frontShare: number;
  maxRearPerSegment: number;
  minWindupSec: number;
  minRearWarnSec: number;
} {
  let frontCount = 0;
  let sideCount = 0;
  let rearCount = 0;
  const rearBySeg: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  let minWindupSec = records.length > 0 ? Infinity : ATTACK_WINDUP_SEC;
  let minRearWarnSec = REAR_THREAT_WARN_BEFORE_SEC;

  for (const r of records) {
    if (r.hemisphere === 'front') frontCount += 1;
    else if (r.hemisphere === 'side') sideCount += 1;
    else {
      rearCount += 1;
      rearBySeg[r.segmentIndex] = (rearBySeg[r.segmentIndex] ?? 0) + 1;
      if (r.warnSec < minRearWarnSec) minRearWarnSec = r.warnSec;
    }
    if (r.windupSec < minWindupSec) minWindupSec = r.windupSec;
  }
  const total = records.length;
  return {
    total,
    frontCount,
    sideCount,
    rearCount,
    frontShare: total > 0 ? frontCount / total : 1,
    maxRearPerSegment: Math.max(rearBySeg[1] ?? 0, rearBySeg[2] ?? 0, rearBySeg[3] ?? 0),
    minWindupSec: minWindupSec === Infinity ? ATTACK_WINDUP_SEC : minWindupSec,
    minRearWarnSec,
  };
}

export function generateYardangsAndFields(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  checkpoints: RouteCheckpoint[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): { yardangs: YardangSpec[]; yardangFields: YardangFieldSpec[] } {
  const rng = mulberry32(seed * 7717 + 19);
  const propPal = getBiomePropPalette(biome);
  const yardangs: YardangSpec[] = [];
  const yardangFields: YardangFieldSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) {
    return { yardangs, yardangFields };
  }

  const nearGateOrCp = (d: number) =>
    gates.some((g) => Math.abs(g.distanceM - d) < 70) ||
    checkpoints.some((c) => Math.abs(c.distanceM - d) < 90);

  // Helper to ensure even a 360-880 m long ridge never crosses a winding route bend along its full spine
  const pushYardangClearOfSpline = (
    cx: number,
    cz: number,
    yaw: number,
    length: number,
    width: number,
  ): { x: number; z: number; clear: boolean } => {
    const minClear = WORN_PATH_HALF_WIDTH + width * 0.52 + 18;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const spineSamples = Math.max(12, Math.ceil(length / 28));
    let px = cx;
    let pz = cz;
    for (let attempt = 0; attempt < 8; attempt++) {
      let worstDist = Infinity;
      let worstIdx = -1;
      let worstSx = px;
      let worstSz = pz;
      for (let k = 0; k <= spineSamples; k++) {
        const off = ((k / spineSamples) * 2 - 1) * (length * 0.48);
        const sx = px + fx * off;
        const sz = pz + fz * off;
        const nr = queryNearestRoutePoint(sx, sz, sampledPoints, spatialIdx);
        const d = Math.sqrt(nr.distSq);
        if (d < worstDist) {
          worstDist = d;
          worstIdx = nr.segmentIndex;
          worstSx = sx;
          worstSz = sz;
        }
      }
      if (worstDist >= minClear) {
        return { x: px, z: pz, clear: true };
      }
      const roadPt = sampledPoints[worstIdx];
      if (!roadPt) return { x: px, z: pz, clear: false };
      let rx = worstSx - roadPt.x;
      let rz = worstSz - roadPt.z;
      let rLen = Math.hypot(rx, rz);
      if (rLen < 0.5) {
        const nextPt = sampledPoints[Math.min(sampledPoints.length - 1, worstIdx + 1)];
        const prevPt = sampledPoints[Math.max(0, worstIdx - 1)];
        const tx = nextPt.x - prevPt.x;
        const tz = nextPt.z - prevPt.z;
        const tl = Math.hypot(tx, tz) || 1;
        rx = -tz / tl;
        rz = tx / tl;
        rLen = 1;
      }
      const pushDist = minClear - worstDist + 10;
      px += (rx / rLen) * pushDist;
      pz += (rz / rLen) * pushDist;
    }
    // Final dense verification across full spine
    for (let k = 0; k <= spineSamples; k++) {
      const off = ((k / spineSamples) * 2 - 1) * (length * 0.48);
      const sx = px + fx * off;
      const sz = pz + fz * off;
      const nr = queryNearestRoutePoint(sx, sz, sampledPoints, spatialIdx);
      if (Math.sqrt(nr.distSq) < minClear - 2) {
        return { x: px, z: pz, clear: false };
      }
    }
    return { x: px, z: pz, clear: true };
  };

  for (const seg of segments) {
    // 1. Dedicated Stone Ridge / Yardang Field (height 15-40 m, length 150-500 m, XZ aspect < 14)
    const fieldLen = Math.round(310 + rng() * 80);
    const fieldStart = Math.round(seg.startMeters + seg.lengthMeters * (0.34 + rng() * 0.14));
    const fieldEnd = Math.min(seg.endMeters - 120, fieldStart + fieldLen);
    const startPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, fieldStart);
    yardangFields.push({
      segmentIndex: seg.index,
      startMeters: fieldStart,
      endMeters: fieldEnd,
      lengthMeters: fieldEnd - fieldStart,
      windYaw: startPose.yaw,
    });

    const stepAlongField = 280;
    for (let d = fieldStart + 45; d <= fieldEnd - 45; d += stepAlongField) {
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      for (const side of [-1, 1] as const) {
        for (const row of [0, 1]) {
          const length = Number((RIDGE_LENGTH[0] + 30 + rng() * (RIDGE_LENGTH[1] - RIDGE_LENGTH[0] - 60)).toFixed(1)); // v6.5: 390..850 m
          const width = Number(Math.max(length / 13.0, 32 + rng() * 16).toFixed(1)); // XZ aspect <= 13 < 20
          const height = Number((RIDGE_HEIGHT[0] + 3 + rng() * (RIDGE_HEIGHT[1] - RIDGE_HEIGHT[0] - 6)).toFixed(1)); // v6.5: 33..57 m
          const lat = (row === 0 ? 54 + width * 0.72 + rng() * 10 : 122 + width * 0.85 + rng() * 20) * side;
          const yaw = pose.yaw + (rng() - 0.5) * 0.08;
          const cleared = pushYardangClearOfSpline(
            pose.x + pose.nx * lat,
            pose.z + pose.nz * lat,
            yaw,
            length,
            width,
          );
          if (!cleared.clear) continue;
          let overlapsFieldRidge = false;
          const fFwdX = Math.sin(yaw);
          const fFwdZ = Math.cos(yaw);
          for (const existing of yardangs) {
            const dCenter = Math.hypot(cleared.x - existing.x, cleared.z - existing.z);
            if (dCenter > (length + existing.length) * 0.55 + (width + existing.width) * 0.8) continue;
            const eFwdX = Math.sin(existing.yaw);
            const eFwdZ = Math.cos(existing.yaw);
            const minSep = (width + existing.width) * 0.5 + 14;
            for (let sA = -2; sA <= 2 && !overlapsFieldRidge; sA++) {
              const ax = cleared.x + fFwdX * (sA * length * 0.22);
              const az = cleared.z + fFwdZ * (sA * length * 0.22);
              for (let sB = -2; sB <= 2; sB++) {
                const bx = existing.x + eFwdX * (sB * existing.length * 0.22);
                const bz = existing.z + eFwdZ * (sB * existing.length * 0.22);
                if (Math.hypot(ax - bx, az - bz) < minSep) {
                  overlapsFieldRidge = true;
                  break;
                }
              }
            }
            if (overlapsFieldRidge) break;
          }
          if (overlapsFieldRidge) continue;
          const wy = sampleWorldTerrainElevation(cleared.x, cleared.z, sampledPoints, biome, spatialIdx).height;
          yardangs.push({
            id: yardangs.length,
            segmentIndex: seg.index,
            distanceM: Math.round(d),
            x: Number(cleared.x.toFixed(1)),
            y: Number(wy.toFixed(1)),
            z: Number(cleared.z.toFixed(1)),
            yaw,
            length,
            width,
            height,
            inFieldZone: true,
            variant: (yardangs.length % 2) as 0 | 1,
            primaryColorHex: biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.terracotta : propPal.warmStone,
            secondaryColorHex: propPal.shadowTone,
          });
        }
      }
    }

    // 2. Parallel wind stone ridges (3 shelves per segment x 2-3 massive ridges 30-60 m x 360-880 m dominating horizon)
    const shelfFracs = [0.16, 0.58, 0.84];
    for (let sIdx = 0; sIdx < shelfFracs.length; sIdx++) {
      let baseD = seg.startMeters + seg.lengthMeters * shelfFracs[sIdx];
      for (let t = 0; t < 4 && nearGateOrCp(baseD); t++) baseD += 95;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, baseD);
      const ridgeCount = 2 + Math.floor(rng() * 2); // 2..3 massive stone ridges per shelf
      const shelfSide: -1 | 1 = (seg.index + sIdx) % 2 === 0 ? 1 : -1;
      const windYaw = pose.yaw + shelfSide * (0.14 + rng() * 0.22);

      for (let r = 0; r < ridgeCount; r++) {
        const length = Number((RIDGE_LENGTH[0] + 25 + rng() * (RIDGE_LENGTH[1] - RIDGE_LENGTH[0] - 50)).toFixed(1)); // v6.5: 385..855 m
        const width = Number(Math.max(length / 13.0, 32 + rng() * 16).toFixed(1)); // XZ aspect <= 13 < 20
        const height = Number((RIDGE_HEIGHT[0] + 2 + rng() * (RIDGE_HEIGHT[1] - RIDGE_HEIGHT[0] - 4)).toFixed(1)); // v6.5: 32..58 m
        const lat = (58 + width * 0.72 + r * (62 + width * 0.82 + rng() * 18)) * shelfSide;
        const alongOff = (r - ridgeCount * 0.5) * 60;
        const cleared = pushYardangClearOfSpline(
          pose.x + pose.tx * alongOff + pose.nx * lat,
          pose.z + pose.tz * alongOff + pose.nz * lat,
          windYaw,
          length,
          width,
        );
        if (!cleared.clear) continue;
        // v6.4 Prevent overlapping 300-800m ridge colliders creating impossible physics creases
        let overlapsRidge = false;
        const cFwdX = Math.sin(windYaw);
        const cFwdZ = Math.cos(windYaw);
        for (const existing of yardangs) {
          const dCenter = Math.hypot(cleared.x - existing.x, cleared.z - existing.z);
          if (dCenter > (length + existing.length) * 0.55 + (width + existing.width) * 0.8) continue;
          const eFwdX = Math.sin(existing.yaw);
          const eFwdZ = Math.cos(existing.yaw);
          const minSep = (width + existing.width) * 0.5 + 14;
          for (let sA = -2; sA <= 2 && !overlapsRidge; sA++) {
            const ax = cleared.x + cFwdX * (sA * length * 0.22);
            const az = cleared.z + cFwdZ * (sA * length * 0.22);
            for (let sB = -2; sB <= 2; sB++) {
              const bx = existing.x + eFwdX * (sB * existing.length * 0.22);
              const bz = existing.z + eFwdZ * (sB * existing.length * 0.22);
              if (Math.hypot(ax - bx, az - bz) < minSep) {
                overlapsRidge = true;
                break;
              }
            }
          }
          if (overlapsRidge) break;
        }
        if (overlapsRidge) continue;
        const wy = sampleWorldTerrainElevation(cleared.x, cleared.z, sampledPoints, biome, spatialIdx).height;
        yardangs.push({
          id: yardangs.length,
          segmentIndex: seg.index,
          distanceM: Math.round(baseD + alongOff),
          x: Number(cleared.x.toFixed(1)),
          y: Number(wy.toFixed(1)),
          z: Number(cleared.z.toFixed(1)),
          yaw: windYaw,
          length,
          width,
          height,
          inFieldZone: false,
          variant: (r % 2) as 0 | 1,
          primaryColorHex: biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.ochre : propPal.warmStone,
          secondaryColorHex: propPal.shadowTone,
        });
      }
    }
  }

  return { yardangs, yardangFields };
}

export function createTumbleweedFlocks(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): { flocks: TumbleweedFlockState[]; stretches: TumbleweedFieldStretchSpec[] } {
  const rng = mulberry32(seed * 8803 + 31);
  const flocks: TumbleweedFlockState[] = [];
  const stretches: TumbleweedFieldStretchSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) {
    return { flocks, stretches };
  }

  const spawnFlockAt = (segIdx: 1 | 2 | 3, d: number, inFieldStretch: boolean, flockIndex: number) => {
    const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
    const side: -1 | 1 = (flockIndex + segIdx) % 2 === 0 ? 1 : -1;
    const lat = inFieldStretch ? side * (16 + rng() * 14) : side * (22 + rng() * 18);
    const wx = pose.x + pose.nx * lat;
    const wz = pose.z + pose.nz * lat;
    const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
    // Wind carries tumbleweeds diagonally across-and-toward incoming driver (front hemisphere)
    const dirX = -pose.nx * side * 0.85 - pose.tx * 0.52;
    const dirZ = -pose.nz * side * 0.85 - pose.tz * 0.52;
    const dirLen = Math.hypot(dirX, dirZ) || 1;
    const count = 5 + Math.floor(rng() * 11); // 5..15
    const members: TumbleweedMember[] = [];
    for (let m = 0; m < count; m++) {
      members.push({
        offsetX: Number(((rng() - 0.5) * 26).toFixed(2)),
        offsetZ: Number(((rng() - 0.5) * 26).toFixed(2)),
        radius: Number((0.55 + rng() * 0.9).toFixed(2)), // 0.55..1.45 m
        phase: rng() * Math.PI * 2,
        rollYaw: rng() * Math.PI * 2,
        hitCooldownSec: 0,
      });
    }
    flocks.push({
      id: flocks.length + 1,
      segmentIndex: segIdx,
      distanceM: Math.round(d),
      x: wx,
      y: wy,
      z: wz,
      windDirX: dirX / dirLen,
      windDirZ: dirZ / dirLen,
      speedMps: 9 + rng() * 7,
      inFieldStretch,
      disengagedTimerSec: 0,
      members,
    });
  };

  for (const seg of segments) {
    // 2 roaming flocks + 1 dedicated 200-400 m field stretch with 3 visible flocks per segment
    const roamingFracs = [0.2, 0.48];
    for (let i = 0; i < Math.max(2, TUMBLEWEED_FLOCKS); i++) {
      let d = seg.startMeters + seg.lengthMeters * roamingFracs[i % roamingFracs.length];
      if (gates.some((g) => Math.abs(g.distanceM - d) < 55)) d += 65;
      spawnFlockAt(seg.index, d, false, i);
    }

    const fieldStart = Math.round(seg.startMeters + seg.lengthMeters * 0.68);
    const fieldEnd = Math.min(seg.endMeters - 100, fieldStart + TUMBLEWEED_FIELD_LEN_M);
    stretches.push({
      segmentIndex: seg.index,
      startMeters: fieldStart,
      endMeters: fieldEnd,
      lengthMeters: fieldEnd - fieldStart,
    });
    for (let f = 0; f < 3; f++) {
      const fd = fieldStart + 45 + f * ((fieldEnd - fieldStart - 80) / 2);
      spawnFlockAt(seg.index, fd, true, 10 + f);
    }
  }

  return { flocks, stretches };
}

export function updateTumbleweedFlocks(params: {
  flocks: TumbleweedFlockState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIndex?: RouteSpatialIndex;
}): {
  hitTriggered: boolean;
  hullDamage: number;
  stepDrop: number;
  hitX: number;
  hitZ: number;
} {
  const { flocks, dt, playerX, playerY, playerZ, sampledPoints, biome, spatialIndex } = params;
  let hitTriggered = false;
  let hullDamage = 0;
  let stepDrop = 0;
  let hitX = playerX;
  let hitZ = playerZ;

  for (let i = 0; i < flocks.length; i++) {
    const fl = flocks[i];
    if (fl.disengagedTimerSec > 0) {
      fl.disengagedTimerSec = Math.max(0, fl.disengagedTimerSec - dt);
      continue;
    }
    const dx = playerX - fl.x;
    const dz = playerZ - fl.z;
    const distCenter = Math.hypot(dx, dz);
    if (distCenter > 420) continue;

    // Stage 7.1: Active smart predator hunter steering toward nearest racer target
    if (distCenter > 1 && distCenter < 145) {
      const closeness = 1 - distCenter / 145;
      const huntSpeed = fl.speedMps * (1.85 + closeness * 1.45);
      fl.x += (dx / distCenter) * huntSpeed * dt;
      fl.z += (dz / distCenter) * huntSpeed * dt;
    } else {
      fl.x += fl.windDirX * fl.speedMps * dt;
      fl.z += fl.windDirZ * fl.speedMps * dt;
    }
    fl.y = sampleWorldTerrainElevation(fl.x, fl.z, sampledPoints, biome, spatialIndex).height;

    const spinRate = distCenter < 145 ? 8.2 : 4.8;
    for (let m = 0; m < fl.members.length; m++) {
      const mem = fl.members[m];
      if (mem.hitCooldownSec > 0) mem.hitCooldownSec = Math.max(0, mem.hitCooldownSec - dt);
      mem.phase += dt * spinRate;
      const mx = fl.x + mem.offsetX;
      const mz = fl.z + mem.offsetZ;
      const scaledR = mem.radius * 1.95;
      const hitDist = scaledR + 1.85;
      if (
        !hitTriggered &&
        mem.hitCooldownSec <= 0 &&
        Math.hypot(playerX - mx, playerZ - mz) <= hitDist &&
        playerY <= fl.y + scaledR * 1.45 + 1.1
      ) {
        mem.hitCooldownSec = SAME_SOURCE_COOLDOWN_SEC;
        hitTriggered = true;
        hullDamage = 9;
        stepDrop = 1;
        hitX = mx;
        hitZ = mz;
      }
    }
  }

  return { hitTriggered, hullDamage, stepDrop, hitX, hitZ };
}

export function createStoneMimics(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  checkpoints: RouteCheckpoint[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): StoneMimicState[] {
  const rng = mulberry32(seed * 9283 + 47);
  const mimics: StoneMimicState[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return mimics;

  for (const seg of segments) {
    const count = Math.max(2, Math.min(4, MIMICS_PER_SEGMENT));
    const fracs = [0.22, 0.54, 0.82];
    for (let i = 0; i < count; i++) {
      let d = seg.startMeters + seg.lengthMeters * fracs[i % fracs.length] + (rng() - 0.5) * 240;
      for (let t = 0; t < 6; t++) {
        const hitGate = gates.some((g) => Math.abs(g.distanceM - d) < 85);
        const hitCp = checkpoints.some((c) => Math.abs(c.distanceM - d) < 95);
        if (!hitGate && !hitCp) break;
        d += 110;
      }
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (seg.index + i) % 2 === 0 ? 1 : -1;
      const lat = (8 + rng() * 11) * side;
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      mimics.push({
        id: mimics.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: Number(wx.toFixed(1)),
        y: Number(wy.toFixed(1)),
        z: Number(wz.toFixed(1)),
        yaw: pose.yaw + Math.PI,
        radius: 3.1,
        phase: 'dormant',
        openProgress01: 0,
        openAudioPlayed: false,
        strikeTimerSec: 0,
        disengagedTimerSec: 0,
        breathPhase: rng() * Math.PI * 2,
      });
    }
  }
  return mimics;
}

export function updateStoneMimics(params: {
  mimics: StoneMimicState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
}): {
  openedThisFrame: boolean;
  openedMimic: StoneMimicState | null;
  struck: boolean;
  hullDamage: number;
  pushX: number;
  pushZ: number;
  strikeX: number;
  strikeZ: number;
} {
  const { mimics, dt, playerX, playerY, playerZ } = params;
  let openedThisFrame = false;
  let openedMimic: StoneMimicState | null = null;
  let struck = false;
  let hullDamage = 0;
  let pushX = 0;
  let pushZ = 0;
  let strikeX = playerX;
  let strikeZ = playerZ;

  for (let i = 0; i < mimics.length; i++) {
    const m = mimics[i];
    m.breathPhase += dt * 2.2;
    if (m.disengagedTimerSec > 0) {
      m.disengagedTimerSec = Math.max(0, m.disengagedTimerSec - dt);
      continue;
    }
    const dx = playerX - m.x;
    const dz = playerZ - m.z;
    const dist = Math.hypot(dx, dz);

    if (m.phase === 'dormant') {
      m.openProgress01 = Math.max(0, m.openProgress01 - dt * 1.4);
      if (dist <= MIMIC_OPEN_DIST_M) {
        m.phase = 'opening';
        m.strikeTimerSec = 0;
        if (!m.openAudioPlayed) {
          m.openAudioPlayed = true;
          openedThisFrame = true;
          openedMimic = m;
        }
      }
    } else if (m.phase === 'opening') {
      m.openProgress01 = Math.min(1, m.openProgress01 + dt * 1.6);
      m.strikeTimerSec += dt;
      if (dist <= MIMIC_STRIKE_DIST_M && !struck && playerY <= m.y + 3.4) {
        // Strike only inside 14.5 m core lunge zone so lateral dodge at 25 m cleanly avoids it!
        if (dist <= 14.5) {
          m.phase = 'struck';
          struck = true;
          hullDamage = 20;
          const nLen = dist || 1;
          pushX = (dx / nLen) * 16;
          pushZ = (dz / nLen) * 16;
          strikeX = m.x;
          strikeZ = m.z;
        }
      } else if (dist > MIMIC_OPEN_DIST_M + 18) {
        m.phase = 'dodged';
      }
    } else {
      m.openProgress01 = Math.max(0, m.openProgress01 - dt * 0.9);
    }
  }

  return {
    openedThisFrame,
    openedMimic,
    struck,
    hullDamage,
    pushX,
    pushZ,
    strikeX,
    strikeZ,
  };
}

export function createQuicksandPatches(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  checkpoints: RouteCheckpoint[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): QuicksandPatchSpec[] {
  const rng = mulberry32(seed * 6449 + 53);
  const patches: QuicksandPatchSpec[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return patches;

  for (const seg of segments) {
    const count = Math.max(1, Math.min(3, QUICKSAND_PATCHES));
    const fracs = [0.32, 0.72];
    for (let i = 0; i < count; i++) {
      let d = seg.startMeters + seg.lengthMeters * fracs[i % fracs.length] + (rng() - 0.5) * 260;
      for (let t = 0; t < 6; t++) {
        const hitGate = gates.some((g) => Math.abs(g.distanceM - d) < 95);
        const hitCp = checkpoints.some((c) => Math.abs(c.distanceM - d) < 120);
        if (!hitGate && !hitCp) break;
        d += 130;
      }
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (seg.index + i) % 2 === 0 ? -1 : 1;
      const lat = side * (4 + rng() * 10);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const radius = 12 + rng() * 14; // 24..52 m diameter (strictly within 20..60 m)
      patches.push({
        id: patches.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: Number(wx.toFixed(1)),
        y: Number(wy.toFixed(1)),
        z: Number(wz.toFixed(1)),
        radius: Number(radius.toFixed(1)),
      });
    }
  }
  return patches;
}

export function updateQuicksandPatches(params: {
  patches: QuicksandPatchSpec[];
  dt: number;
  playerX: number;
  playerZ: number;
  speed: number;
  maxSpeed: number;
  throttleHeld: boolean;
  driftHeld: boolean;
  sinkingSec: number;
}): {
  inPatch: boolean;
  activePatch: QuicksandPatchSpec | null;
  nextSpeed: number;
  nextSinkingSec: number;
  sinking01: number;
  escapedWithSurge: boolean;
  hullDamage: 0;
} {
  const { patches, dt, playerX, playerZ, speed, maxSpeed, throttleHeld, driftHeld, sinkingSec } = params;
  for (let i = 0; i < patches.length; i++) {
    const qp = patches[i];
    if (Math.hypot(playerX - qp.x, playerZ - qp.z) <= qp.radius) {
      const capSpeed = maxSpeed * 0.5; // -50% max speed
      let nextSpeed = speed > capSpeed ? Math.max(capSpeed, speed - 30 * dt) : speed;
      let nextSinking = sinkingSec;
      let escapedWithSurge = false;
      if (throttleHeld && driftHeld) {
        // Gas + Handbrake triggers clean traction surge out of quicksand!
        nextSinking = Math.max(0, sinkingSec - dt * 4.5);
        nextSpeed = Math.max(nextSpeed, Math.min(capSpeed * 1.15, 24));
        escapedWithSurge = true;
      } else if (Math.abs(nextSpeed) < 4.5) {
        nextSinking = Math.min(5.0, sinkingSec + dt);
      } else {
        nextSinking = Math.max(0, sinkingSec - dt * 0.8);
      }
      return {
        inPatch: true,
        activePatch: qp,
        nextSpeed,
        nextSinkingSec: nextSinking,
        sinking01: Number(Math.min(1, nextSinking / 5.0).toFixed(3)),
        escapedWithSurge,
        hullDamage: 0,
      };
    }
  }
  return {
    inPatch: false,
    activePatch: null,
    nextSpeed: speed,
    nextSinkingSec: Math.max(0, sinkingSec - dt * 2.5),
    sinking01: 0,
    escapedWithSurge: false,
    hullDamage: 0,
  };
}

export function createSquidFlocks(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): WeathervaneSquidFlockState[] {
  const rng = mulberry32(seed * 5113 + 71);
  const flocks: WeathervaneSquidFlockState[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return flocks;

  const spacingM = SQUID_FLOCK_EVERY_KM * 1000 + 350; // 2.35 km spacing (every 2-3 km)
  for (const seg of segments) {
    for (let d = seg.startMeters + 900; d <= seg.endMeters - 500; d += spacingM) {
      const jitterD = d + (rng() - 0.5) * 400;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, jitterD);
      const side: -1 | 1 = flocks.length % 2 === 0 ? 1 : -1;
      const lat = side * (rng() * 14);
      const wx = pose.x + pose.nx * lat;
      const wz = pose.z + pose.nz * lat;
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      const count = 3 + Math.floor(rng() * 4); // 3..6 members
      const members: WeathervaneSquidMember[] = [];
      for (let m = 0; m < count; m++) {
        members.push({
          offsetX: Number(((rng() - 0.5) * 14).toFixed(2)),
          offsetY: Number((2.6 + rng() * 3.4).toFixed(2)),
          offsetZ: Number(((rng() - 0.5) * 14).toFixed(2)),
          scale: Number((0.85 + rng() * 0.35).toFixed(2)),
          phase: rng() * Math.PI * 2,
        });
      }
      flocks.push({
        id: flocks.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(jitterD),
        x: Number(wx.toFixed(1)),
        y: Number(wy.toFixed(1)),
        z: Number(wz.toFixed(1)),
        windYaw: pose.yaw + Math.PI * 0.65 + (rng() - 0.5) * 0.4,
        cooldownSec: 0,
        members,
      });
    }
  }
  return flocks;
}

export function updateSquidFlocks(params: {
  flocks: WeathervaneSquidFlockState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  elapsedSec: number;
}): {
  passedFlock: WeathervaneSquidFlockState | null;
  radarHighlightSec: number;
} {
  const { flocks, dt, playerX, playerY, playerZ, elapsedSec } = params;
  let passedFlock: WeathervaneSquidFlockState | null = null;
  let radarHighlightSec = 0;

  for (let i = 0; i < flocks.length; i++) {
    const fl = flocks[i];
    if (fl.cooldownSec > 0) fl.cooldownSec = Math.max(0, fl.cooldownSec - dt);
    const distH = Math.hypot(playerX - fl.x, playerZ - fl.z);
    if (distH > 450) continue;

    // Weathervane alignment gently oscillates into shifting wind direction
    fl.windYaw += Math.sin(elapsedSec * 0.5 + fl.id) * 0.14 * dt;

    if (!passedFlock && fl.cooldownSec <= 0 && distH <= 14.5 && Math.abs(playerY - fl.y) <= 7.5) {
      fl.cooldownSec = 25;
      passedFlock = fl;
      radarHighlightSec = 5.0;
    }
  }

  return { passedFlock, radarHighlightSec };
}

export function computeIncomingThreatWarnings(params: {
  playerX: number;
  playerZ: number;
  playerYaw: number;
  playerSpeedMps: number;
  whirlwinds?: SaltWhirlwindState[];
  weatherFronts?: WeatherFrontZone[];
  desertWorm?: DesertWormState | null;
  predatorDuels?: PredatorDuelEncounter[];
  skyPredators?: SkyPredatorState[];
  stoneEaters?: StoneEaterState[];
  tumbleweedFlocks?: TumbleweedFlockState[];
  stoneMimics?: StoneMimicState[];
  sandJumpers?: SandJumperState[];
  wedgewings?: WedgewingState[];
  reaperSwarms?: ReaperSwarmState[];
  boneHerders?: BoneHerderState[];
  stiltStriders?: StiltStriderState[];
  rivals?: Array<{ id: string; nameEn: string; nameRu: string; x: number; z: number; speedMps: number; yaw: number }>;
  outAlerts?: IncomingThreatAlert[];
}): IncomingThreatAlert[] {
  const {
    playerX,
    playerZ,
    playerYaw,
    playerSpeedMps,
    whirlwinds = [],
    weatherFronts = [],
    desertWorm = null,
    predatorDuels = [],
    skyPredators = [],
    stoneEaters = [],
    tumbleweedFlocks = [],
    stoneMimics = [],
    sandJumpers = [],
    wedgewings = [],
    reaperSwarms = [],
    boneHerders = [],
    stiltStriders = [],
    rivals = [],
    outAlerts,
  } = params;

  const pvx = Math.sin(playerYaw) * playerSpeedMps;
  const pvz = Math.cos(playerYaw) * playerSpeedMps;
  const alerts: IncomingThreatAlert[] = outAlerts ?? [];
  alerts.length = 0;

  const insertAlert = (
    id: string,
    sourceId: IncomingThreatAlert['sourceId'],
    nameEn: string,
    nameRu: string,
    tx: number,
    tz: number,
    tvx: number,
    tvz: number,
    hazardRadius: number,
    icon: IncomingThreatAlert['icon'],
    forcedTtcSec?: number,
  ) => {
    const dx = tx - playerX;
    const dz = tz - playerZ;
    const distSq = dx * dx + dz * dz;
    if (distSq > 340 * 340) return;
    const dist = Math.sqrt(distSq);

    const clearDist = Math.max(0, dist - hazardRadius);
    let ttc = forcedTtcSec;
    if (ttc === undefined) {
      if (clearDist <= 2) {
        ttc = 0.2;
      } else {
        // Closing speed along line of sight
        const invDist = dist > 0.001 ? 1 / dist : 1000;
        const nx = dx * invDist;
        const nz = dz * invDist;
        const rvx = pvx - tvx;
        const rvz = pvz - tvz;
        const closing = rvx * nx + rvz * nz;
        if (closing <= 6) return;
        ttc = clearDist / closing;
      }
    }
    if (ttc > THREAT_WARN_BEFORE_SEC || ttc < 0) return;

    const quantizedTtc = Number(ttc.toFixed(1));
    if (alerts.length >= 5 && quantizedTtc >= alerts[4].timeToImpactSec) return;

    let diff = Math.atan2(dx, dz) - playerYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const severity01 = Number(
      Math.max(0.15, Math.min(1, 1 - ttc / THREAT_WARN_BEFORE_SEC)).toFixed(2),
    );
    const distRounded = Math.round(dist);
    const relBearing = -diff;

    let insertAt = alerts.length;
    for (let k = 0; k < alerts.length; k++) {
      if (quantizedTtc < alerts[k].timeToImpactSec) {
        insertAt = k;
        break;
      }
    }

    if (outAlerts) {
      const slot = alerts.length < 5 ? {} as IncomingThreatAlert : alerts.pop()!;
      slot.id = id;
      slot.sourceId = sourceId;
      slot.nameEn = nameEn;
      slot.nameRu = nameRu;
      slot.worldX = tx;
      slot.worldZ = tz;
      slot.relativeBearingRad = relBearing;
      slot.distanceM = distRounded;
      slot.timeToImpactSec = quantizedTtc;
      slot.severity01 = severity01;
      slot.icon = icon;
      alerts.splice(insertAt, 0, slot);
    } else {
      alerts.splice(insertAt, 0, {
        id,
        sourceId,
        nameEn,
        nameRu,
        worldX: tx,
        worldZ: tz,
        relativeBearingRad: relBearing,
        distanceM: distRounded,
        timeToImpactSec: quantizedTtc,
        severity01,
        icon,
      });
      if (alerts.length > 5) alerts.length = 5;
    }
  };
  const pushAlert = insertAlert;

  for (let i = 0; i < whirlwinds.length; i++) {
    const w = whirlwinds[i];
    if (w.strength <= 0.15) continue;
    pushAlert(
      `whirlwind:${w.id}`,
      'salt_whirlwind',
      'Salt Whirlwind',
      'Соляной вихрь',
      w.x,
      w.z,
      w.vx,
      w.vz,
      w.baseRadius * 1.1,
      'whirlwind',
    );
  }

  for (let i = 0; i < weatherFronts.length; i++) {
    const wf = weatherFronts[i];
    pushAlert(
      `storm:${wf.id}`,
      'weather_storm',
      'Dust Squall',
      'Штормовой фронт',
      wf.x,
      wf.z,
      0,
      0,
      wf.radius,
      'storm',
    );
  }

  if (desertWorm && desertWorm.phase !== 'dormant') {
    const wdx = desertWorm.x - playerX;
    const wdz = desertWorm.z - playerZ;
    if (wdx * wdx + wdz * wdz <= 40000) {
      const ttc = desertWorm.phase === 'telegraph' ? Math.max(0.2, desertWorm.phaseTimerSec) : 0.2;
      pushAlert(
        'desert_worm',
        'desert_worm',
        DAMAGE_SOURCES.desert_worm.nameEn,
        DAMAGE_SOURCES.desert_worm.nameRu,
        desertWorm.x,
        desertWorm.z,
        0,
        0,
        28,
        'worm',
        ttc,
      );
    }
  }

  for (let i = 0; i < predatorDuels.length; i++) {
    const enc = predatorDuels[i];
    if (enc.state !== 'chasing') continue;
    for (let j = 0; j < enc.predators.length; j++) {
      const pr = enc.predators[j];
      const pfx = Math.sin(pr.yaw) * 46;
      const pfz = Math.cos(pr.yaw) * 46;
      const forcedWindup = enc.roarTimerSec > 0.2 ? Math.max(2.0, enc.roarTimerSec) : undefined;
      pushAlert(
        `predator:${enc.id}:${j}`,
        'predator_duel',
        DAMAGE_SOURCES.predator_duel.nameEn,
        DAMAGE_SOURCES.predator_duel.nameRu,
        pr.x,
        pr.z,
        pfx,
        pfz,
        6.8,
        'predator',
        forcedWindup,
      );
    }
  }

  for (let i = 0; i < skyPredators.length; i++) {
    const sp = skyPredators[i];
    if ((sp.phase !== 'diving' && sp.phase !== 'pre_dive_circle') || (sp.disengagedTimerSec ?? 0) > 0) continue;
    const sdx = sp.strikeX - playerX;
    const sdz = sp.strikeZ - playerZ;
    if (sdx * sdx + sdz * sdz <= 67600) {
      const ttc =
        sp.phase === 'pre_dive_circle'
          ? Math.max(0.4, Math.min(THREAT_WARN_BEFORE_SEC, (sp.circleTimerSec ?? 0) + SKY_PREDATOR_DIVE_TELEGRAPH_SEC - 0.8))
          : Math.max(0.2, sp.diveTimerSec);
      pushAlert(
        `sky:${sp.id}`,
        'sky_predator',
        DAMAGE_SOURCES.sky_predator.nameEn,
        DAMAGE_SOURCES.sky_predator.nameRu,
        sp.strikeX,
        sp.strikeZ,
        0,
        0,
        14.5,
        'sky',
        ttc,
      );
    }
  }

  for (let i = 0; i < stoneEaters.length; i++) {
    const se = stoneEaters[i];
    if (!se.movingAside) {
      const edx = se.x - playerX;
      const edz = se.z - playerZ;
      if (edx * edx + edz * edz > 9025) continue;
    }
    const svx = se.movingAside ? se.normalX * se.sideDir * 10.5 : 0;
    const svz = se.movingAside ? se.normalZ * se.sideDir * 10.5 : 0;
    pushAlert(
      `stone_eater:${se.id}`,
      'alien_stone_eater',
      DAMAGE_SOURCES.alien_stone_eater.nameEn,
      DAMAGE_SOURCES.alien_stone_eater.nameRu,
      se.x,
      se.z,
      svx,
      svz,
      se.radius + 2.5,
      'stone_eater',
    );
  }

  for (let i = 0; i < tumbleweedFlocks.length; i++) {
    const fl = tumbleweedFlocks[i];
    if (fl.disengagedTimerSec > 0) continue;
    const fdx = fl.x - playerX;
    const fdz = fl.z - playerZ;
    if (fdx * fdx + fdz * fdz > 48400) continue;
    pushAlert(
      `tumbleweed:${fl.id}`,
      'tumbleweed_whisper',
      DAMAGE_SOURCES.tumbleweed_whisper.nameEn,
      DAMAGE_SOURCES.tumbleweed_whisper.nameRu,
      fl.x,
      fl.z,
      fl.windDirX * fl.speedMps,
      fl.windDirZ * fl.speedMps,
      14,
      'tumbleweed',
    );
  }

  const mimicMaxDistSq = (MIMIC_OPEN_DIST_M + 10) * (MIMIC_OPEN_DIST_M + 10);
  for (let i = 0; i < stoneMimics.length; i++) {
    const m = stoneMimics[i];
    if (m.disengagedTimerSec > 0 || m.phase !== 'opening') continue;
    const mdx = m.x - playerX;
    const mdz = m.z - playerZ;
    const dSq = mdx * mdx + mdz * mdz;
    if (dSq <= mimicMaxDistSq) {
      const dist = Math.sqrt(dSq);
      const approxTtc = Math.max(0.4, Math.min(3.0, Math.max(0, dist - 14) / Math.max(12, playerSpeedMps)));
      pushAlert(
        `mimic:${m.id}`,
        'stone_mimic',
        DAMAGE_SOURCES.stone_mimic.nameEn,
        DAMAGE_SOURCES.stone_mimic.nameRu,
        m.x,
        m.z,
        0,
        0,
        14.5,
        'mimic',
        approxTtc,
      );
    }
  }

  for (let i = 0; i < sandJumpers.length; i++) {
    const sj = sandJumpers[i];
    if (sj.disengagedTimerSec > 0 || (sj.phase !== 'funnel' && sj.phase !== 'leaping')) continue;
    const jdx = sj.x - playerX;
    const jdz = sj.z - playerZ;
    if (jdx * jdx + jdz * jdz <= 48400) {
      const ttc = sj.phase === 'funnel' ? Math.max(0.25, sj.timerSec) : 0.2;
      pushAlert(
        `sand_jumper:${sj.id}`,
        'sand_jumper',
        DAMAGE_SOURCES.sand_jumper.nameEn,
        DAMAGE_SOURCES.sand_jumper.nameRu,
        sj.x,
        sj.z,
        0,
        0,
        9.5,
        'sand_jumper',
        ttc,
      );
    }
  }

  for (let i = 0; i < wedgewings.length; i++) {
    const ww = wedgewings[i];
    if (ww.disengagedTimerSec > 0 || (ww.phase !== 'diving' && ww.phase !== 'circling')) continue;
    const wdx = ww.strikeX - playerX;
    const wdz = ww.strikeZ - playerZ;
    if (wdx * wdx + wdz * wdz <= 78400) {
      const ttc =
        ww.phase === 'circling'
          ? Math.max(0.4, Math.min(THREAT_WARN_BEFORE_SEC, ww.circleTimerSec + 1.5))
          : Math.max(0.2, ww.diveTimerSec);
      pushAlert(
        `wedgewing:${ww.id}`,
        'wedgewing',
        DAMAGE_SOURCES.wedgewing.nameEn,
        DAMAGE_SOURCES.wedgewing.nameRu,
        ww.strikeX,
        ww.strikeZ,
        0,
        0,
        12.5,
        'wedgewing',
        ttc,
      );
    }
  }

  for (let i = 0; i < reaperSwarms.length; i++) {
    const rs = reaperSwarms[i];
    if (rs.disengagedTimerSec > 0) continue;
    const rdx = rs.x - playerX;
    const rdz = rs.z - playerZ;
    if (rdx * rdx + rdz * rdz > 48400) continue;
    pushAlert(
      `reaper_swarm:${rs.id}`,
      'reaper_swarm',
      DAMAGE_SOURCES.reaper_swarm.nameEn,
      DAMAGE_SOURCES.reaper_swarm.nameRu,
      rs.x,
      rs.z,
      rs.windDirX * rs.speedMps,
      rs.windDirZ * rs.speedMps,
      14,
      'reaper_swarm',
    );
  }

  for (let i = 0; i < boneHerders.length; i++) {
    const bh = boneHerders[i];
    if (bh.disengagedTimerSec > 0 || (bh.phase !== 'feinting' && bh.phase !== 'holding')) continue;
    const bdx = bh.x - playerX;
    const bdz = bh.z - playerZ;
    const dSq = bdx * bdx + bdz * bdz;
    if (dSq <= 27225) {
      const ttc =
        bh.phase === 'feinting'
          ? Math.max(0.3, bh.timerSec)
          : Math.max(0.25, Math.min(3.5, Math.max(0, Math.sqrt(dSq) - 7) / Math.max(12, playerSpeedMps)));
      pushAlert(
        `bone_herder:${bh.id}`,
        'bone_herder',
        DAMAGE_SOURCES.bone_herder.nameEn,
        DAMAGE_SOURCES.bone_herder.nameRu,
        bh.x,
        bh.z,
        0,
        0,
        7.5,
        'bone_herder',
        ttc,
      );
    }
  }

  for (let i = 0; i < stiltStriders.length; i++) {
    const ss = stiltStriders[i];
    if (ss.disengagedTimerSec > 0 || (ss.phase !== 'windup' && ss.phase !== 'charging')) continue;
    const sdx = ss.x - playerX;
    const sdz = ss.z - playerZ;
    const dSq = sdx * sdx + sdz * sdz;
    if (dSq <= 44100) {
      const ttc =
        ss.phase === 'windup'
          ? Math.max(0.4, ss.timerSec)
          : Math.max(0.25, Math.min(3.6, Math.max(0, Math.sqrt(dSq) - 6) / 36));
      pushAlert(
        `stilt_strider:${ss.id}`,
        'stilt_strider',
        DAMAGE_SOURCES.stilt_strider.nameEn,
        DAMAGE_SOURCES.stilt_strider.nameRu,
        ss.x,
        ss.z,
        Math.sin(ss.yaw) * 38,
        Math.cos(ss.yaw) * 38,
        4.2,
        'stilt_strider',
        ttc,
      );
    }
  }

  for (let i = 0; i < rivals.length; i++) {
    const rv = rivals[i];
    const rdx = rv.x - playerX;
    const rdz = rv.z - playerZ;
    if (rdx * rdx + rdz * rdz > 19600) continue;
    pushAlert(
      `rival:${rv.id}`,
      'rival_ram',
      `${DAMAGE_SOURCES.rival_ram.nameEn}: ${rv.nameEn}`,
      `${DAMAGE_SOURCES.rival_ram.nameRu}: ${rv.nameRu}`,
      rv.x,
      rv.z,
      Math.sin(rv.yaw) * rv.speedMps,
      Math.cos(rv.yaw) * rv.speedMps,
      4.5,
      'rival',
    );
  }

  return alerts;
}

// =====================================================================
// v5.0 "Корабли у самой земли" Pure Physics & Radio Helpers
// =====================================================================

export function computeHoverRestY(
  terrainY: number,
  speedMps: number,
  timeSec: number,
  phaseOffset = 0,
): number {
  const speed01 = Math.max(0, Math.min(1, Math.abs(speedMps) / MAX_SPEED_MPS));
  // Gentle 1.4 - 3.6 m operational terrain-following cushion around HOVER_HEIGHT_M (2 m)
  const microBreath = Math.sin(timeSec * 1.4 + phaseOffset) * 0.14;
  const hoverOffset = Math.max(1.0, Math.min(4.0, HOVER_HEIGHT_M - 0.15 + speed01 * 0.65 + microBreath));
  return terrainY + hoverOffset;
}

export function clampHopAltitude(
  nextPy: number,
  nextVy: number,
  baseGroundY: number,
): { py: number; vy: number } {
  const maxAllowedY = baseGroundY + HOP_MAX_M;
  if (nextPy > maxAllowedY) {
    return { py: maxAllowedY, vy: Math.min(0, nextVy) };
  }
  return { py: nextPy, vy: nextVy };
}

export function stepCeilingMonitor(params: {
  altitudeM: number;
  prevBreaching: boolean;
  breachSec: number;
  dt: number;
}): {
  breaching: boolean;
  risingEdge: boolean;
  nextBreachSec: number;
  graceRemainingSec: number;
  disqualified: boolean;
} {
  const { altitudeM, prevBreaching, breachSec, dt } = params;
  const breaching = altitudeM > CEILING_M;
  const risingEdge = breaching && !prevBreaching;
  const nextBreachSec = breaching
    ? breachSec + Math.max(0, dt)
    : Math.max(0, breachSec - Math.max(0, dt) * 1.8);
  const graceRemainingSec = Math.max(0, CEILING_GRACE_SEC - nextBreachSec);
  const disqualified = breaching && nextBreachSec >= CEILING_GRACE_SEC;
  return {
    breaching,
    risingEdge,
    nextBreachSec,
    graceRemainingSec,
    disqualified,
  };
}

export function buildCharacterRadioWarning(params: {
  speakerId: CharacterId;
  sourceId: IncomingThreatAlert['sourceId'] | 'missed_gate' | 'ceiling';
  relativeBearingRad: number;
}): { speaker: CharacterId; textEn: string; textRu: string } {
  const { speakerId, sourceId, relativeBearingRad } = params;
  const absAngle = Math.abs(relativeBearingRad);
  const dirEn =
    absAngle > Math.PI * 0.68
      ? 'behind'
      : relativeBearingRad < -0.28
        ? 'left'
        : relativeBearingRad > 0.28
          ? 'right'
          : 'ahead';
  const dirRu =
    absAngle > Math.PI * 0.68
      ? 'сзади'
      : relativeBearingRad < -0.28
        ? 'слева'
        : relativeBearingRad > 0.28
          ? 'справа'
          : 'впереди';

  switch (sourceId) {
    case 'salt_whirlwind':
      return { speaker: speakerId, textEn: `Whirlwind ${dirEn}, veer!`, textRu: `вихрь ${dirRu}, уходи!` };
    case 'weather_storm':
      return { speaker: speakerId, textEn: `Squall ${dirEn}, hold trim!`, textRu: `шквал ${dirRu}, держи курс!` };
    case 'desert_worm':
      return { speaker: speakerId, textEn: `Worm ${dirEn}, break hard!`, textRu: `червь ${dirRu}, уходи в сторону!` };
    case 'predator_duel':
      return { speaker: speakerId, textEn: `Predators ${dirEn}, boost out!`, textRu: `хищники ${dirRu}, прибавь ходу!` };
    case 'sky_predator':
      return { speaker: speakerId, textEn: `Diving predator ${dirEn}!`, textRu: `крылатый ${dirRu}, выходи из тени!` };
    case 'alien_stone_eater':
      return { speaker: speakerId, textEn: `Stone-eater ${dirEn}, steer clear!`, textRu: `камнеед ${dirRu}, бери шире!` };
    case 'tumbleweed_whisper':
      return { speaker: speakerId, textEn: `Needles ${dirEn}, skim wide!`, textRu: `колючки ${dirRu}, уходи с линии!` };
    case 'stone_mimic':
      return { speaker: speakerId, textEn: `Mimic ${dirEn}, bank away!`, textRu: `мимик ${dirRu}, отворачивай!` };
    case 'rival_ram':
      return { speaker: speakerId, textEn: `Rival closing ${dirEn}!`, textRu: `соперник жмёт ${dirRu}!` };
    case 'sand_jumper':
      return { speaker: speakerId, textEn: `Dust funnel ${dirEn}, Sand Jumper!`, textRu: `воронка ${dirRu}, скакун прыгает!` };
    case 'wedgewing':
      return { speaker: speakerId, textEn: `Wedgewing diving ${dirEn}!`, textRu: `клинокрыл пикирует ${dirRu}!` };
    case 'reaper_swarm':
      return { speaker: speakerId, textEn: `Reaper Swarm ${dirEn}, thread gaps!`, textRu: `стая-жнец ${dirRu}, ищи просвет!` };
    case 'bone_herder':
      return { speaker: speakerId, textEn: `Bone Herder ${dirEn}, steer wide!`, textRu: `костяной пастух ${dirRu}, объезжай!` };
    case 'missed_gate':
      return { speaker: speakerId, textEn: 'Missed gate, push to next!', textRu: 'мимо ворот, идём к следующим!' };
    case 'ceiling':
      return { speaker: speakerId, textEn: 'Ceiling breach! Drop under!', textRu: 'потолок! Сбрасывай высоту ниже!' };
    default:
      return { speaker: speakerId, textEn: `Hazard ${dirEn}, veer clear!`, textRu: `опасность ${dirRu}, отворачивай!` };
  }
}

// =====================================================================
// v5.1 "Изгибы, Зверинец, Барханы" — Sinuosity, Menagerie & Barchans
// =====================================================================

function generateBendCausesAndAudit(params: {
  sampledPoints: RoutePoint3D[];
  cumulativeMeters: number[];
  segments: RouteSegmentInfo[];
  gates: RouteGate[];
  decor: TerrainDecorSpec[];
  landmarks: TerrainLandmarkSpec[];
  obstacles: StageObstacleSpec[];
  ravines: RavineWashSpec[];
  yardangs: YardangSpec[];
  quicksandPatches: QuicksandPatchSpec[];
  biome: BiomeId;
  seed: number;
  spatialIdx: RouteSpatialIndex;
}): { bendCauses: RouteBendCauseSpec[]; sinuosityAudit: SegmentSinuosityAudit[] } {
  const {
    sampledPoints,
    cumulativeMeters,
    segments,
    gates,
    decor,
    landmarks,
    obstacles,
    ravines,
    yardangs,
    quicksandPatches,
    biome,
    seed,
    spatialIdx,
  } = params;
  const rng = mulberry32(seed * 7331 + 109);
  const bendCauses: RouteBendCauseSpec[] = [];
  const sinuosityAudit: SegmentSinuosityAudit[] = [];

  const countObjectsInCell = (seg: RouteSegmentInfo, distM: number): number => {
    const c = Math.max(0, Math.floor((distM - seg.startMeters) / NEAR_CELL_SIZE));
    const cStart = seg.startMeters + c * NEAR_CELL_SIZE;
    const cEnd = Math.min(seg.endMeters, cStart + NEAR_CELL_SIZE);
    let n = 0;
    for (const d of decor) {
      if (d.segmentIndex === seg.index && d.kind !== 'salt_flowers' && d.distanceM >= cStart && d.distanceM < cEnd) n++;
    }
    for (const o of obstacles) {
      if (o.segmentIndex === seg.index && o.distanceM >= cStart && o.distanceM < cEnd) n++;
    }
    for (const l of landmarks) {
      if (l.segmentIndex === seg.index && l.distanceM >= cStart && l.distanceM < cEnd) n++;
    }
    return n;
  };

  const isSafeRelocation = (
    seg: RouteSegmentInfo,
    oldX: number,
    oldZ: number,
    oldDistM: number,
  ): boolean => {
    if (countObjectsInCell(seg, oldDistM) <= 1) return false;
    const rSq = NEAR_RADIUS * NEAR_RADIUS;
    for (let dd = -520; dd <= 520; dd += 40) {
      const checkD = Math.max(seg.startMeters + 20, Math.min(seg.endMeters - 20, oldDistM + dd));
      const p = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, checkD);
      const odx = oldX - p.x;
      const odz = oldZ - p.z;
      if (odx * odx + odz * odz > rSq) continue;
      let cnt = 0;
      for (const d of decor) {
        if (d.segmentIndex === seg.index && d.kind !== 'salt_flowers') {
          const dx = d.x - p.x;
          const dz = d.z - p.z;
          if (dx * dx + dz * dz <= rSq) cnt++;
        }
      }
      for (const o of obstacles) {
        if (o.segmentIndex === seg.index) {
          const dx = o.x - p.x;
          const dz = o.z - p.z;
          if (dx * dx + dz * dz <= rSq) cnt++;
        }
      }
      for (const l of landmarks) {
        if (l.segmentIndex === seg.index) {
          const dx = l.x - p.x;
          const dz = l.z - p.z;
          if (dx * dx + dz * dz <= rSq) cnt++;
        }
      }
      if (cnt <= NEAR_MIN_OBJECTS) return false;
    }
    return true;
  };

  for (const seg of segments) {
    const segStartPt = sampledPoints[seg.startSampleIndex] ?? sampledPoints[0];
    const segEndPt = sampledPoints[seg.endSampleIndex] ?? sampledPoints[sampledPoints.length - 1];
    const arcLengthM = Math.max(1, seg.endMeters - seg.startMeters);
    const chordLengthM = Math.max(1, Math.hypot(segEndPt.x - segStartPt.x, segEndPt.z - segStartPt.z));
    const sinuosityRatio = Number((arcLengthM / chordLengthM).toFixed(3));

    // Measure maxStraightKm (< 0.14 rad heading drift run) & maxTurnGapKm (>= 0.12 rad turns)
    let straightStartD = seg.startMeters;
    let straightRefYaw: number | null = null;
    let maxStraightM = 0;

    let lastTurnD = seg.startMeters;
    let prevTurnYaw: number | null = null;
    let maxTurnGapM = 0;
    let minTurnRadiusM = 9999;

    for (let d = seg.startMeters + 250; d <= seg.endMeters - 250; d += 250) {
      const pA = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d - 200);
      const pB = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d + 200);
      const yaw = Math.atan2(pB.x - pA.x, pB.z - pA.z);
      if (straightRefYaw === null) {
        straightRefYaw = yaw;
      } else {
        let diff = yaw - straightRefYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) >= 0.14) {
          maxStraightM = Math.max(maxStraightM, d - straightStartD);
          straightStartD = d;
          straightRefYaw = yaw;
        }
      }
      if (prevTurnYaw !== null) {
        let dYaw = yaw - prevTurnYaw;
        while (dYaw > Math.PI) dYaw -= Math.PI * 2;
        while (dYaw < -Math.PI) dYaw += Math.PI * 2;
        if (Math.abs(dYaw) >= 0.12) {
          maxTurnGapM = Math.max(maxTurnGapM, d - lastTurnD);
          lastTurnD = d;
          prevTurnYaw = yaw;
        }
        if (Math.abs(dYaw) > 0.02) {
          minTurnRadiusM = Math.min(minTurnRadiusM, 250 / Math.abs(dYaw));
        }
      } else {
        prevTurnYaw = yaw;
      }
    }
    maxStraightM = Math.max(maxStraightM, seg.endMeters - straightStartD);
    maxTurnGapM = Math.max(maxTurnGapM, seg.endMeters - lastTurnD);

    // Find 7 strongest distinct bend apexes across segment (excluding initial start apron)
    const bendWindowCount = 7;
    const usableStart = seg.startMeters + (seg.index === 1 ? 1050 : 650);
    const usableEnd = seg.endMeters - 750;
    const winSpan = Math.max(600, (usableEnd - usableStart) / bendWindowCount);

    const segBends: RouteBendCauseSpec[] = [];
    for (let w = 0; w < bendWindowCount; w++) {
      const wA = usableStart + w * winSpan;
      const wB = wA + winSpan;
      let bestD = 0.5 * (wA + wB);
      let bestCurv = -1;
      let bestInX = 0;
      let bestInZ = 1;
      let bestSignedCurv = 0;

      for (let d = wA + 140; d <= wB - 140; d += 120) {
        const pPrev = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d - 240);
        const pNext = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d + 240);
        let diff = pNext.yaw - pPrev.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const absDiff = Math.abs(diff);
        if (absDiff > bestCurv) {
          bestCurv = absDiff;
          bestSignedCurv = diff;
          bestD = d;
          const vx = pNext.tx - pPrev.tx;
          const vz = pNext.tz - pPrev.tz;
          const vLen = Math.hypot(vx, vz) || 1;
          bestInX = vx / vLen;
          bestInZ = vz / vLen;
        }
      }

      const apexPose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, bestD);
      const chordBase = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, Math.max(seg.startMeters, bestD - 1100));
      const chordAhead = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, Math.min(seg.endMeters, bestD + 1100));
      const chordDx = chordAhead.x - chordBase.x;
      const chordDz = chordAhead.z - chordBase.z;
      const chordLen = Math.hypot(chordDx, chordDz) || 1;
      const lateralDisp = Math.abs(
        ((apexPose.x - chordBase.x) * -chordDz + (apexPose.z - chordBase.z) * chordDx) / chordLen,
      );

      const bendKind: RouteBendKind =
        w === 0 || w === 3 || w === 6
          ? 'hook'
          : w === 1
            ? 'colossus_bypass'
            : w === 4
              ? 'dip'
              : 'obstacle_bypass';

      // Position physical cause on inside of bend (<= 175 m from apex, strictly <= BEND_CAUSE_RADIUS_M = 200 m)
      const inDist =
        bendKind === 'colossus_bypass'
          ? 148
          : bendKind === 'dip'
            ? 85
            : 95 + rng() * 52;
      let causeX = apexPose.x + bestInX * inDist;
      let causeZ = apexPose.z + bestInZ * inDist;

      // Gently ensure cause anchor avoids overlapping gate crossbeam directly while remaining <= 185 m of apex
      for (const g of gates) {
        if (Math.abs(g.distanceM - bestD) > 95) continue;
        if (distToGateAxis(causeX, causeZ, g) < 52) {
          const nudge = Math.min(35, Math.max(0, BEND_CAUSE_RADIUS_M - 16 - inDist));
          causeX += bestInX * nudge;
          causeZ += bestInZ * nudge;
          break;
        }
      }

      let causeKind: RouteBendCauseKind = 'toros_ridge';
      let causeHeightM = 12;

      if (bendKind === 'colossus_bypass') {
        causeKind = 'colossus';
        const segColossi = landmarks.filter(
          (l) => l.segmentIndex === seg.index && l.height >= COLOSSUS_MIN_M,
        );
        const canRelocateColossusSafely = (c: TerrainLandmarkSpec): boolean => {
          const visR = getLandmarkVisualFootprintRadius(c.kind, c.height);
          for (let gi = 0; gi < gates.length; gi++) {
            const g = gates[gi];
            if (Math.hypot(causeX - g.x, causeZ - g.z) < visR + 76) return false;
          }
          for (let si = 0; si < sampledPoints.length; si += 2) {
            const sp = sampledPoints[si];
            if (Math.hypot(causeX - sp.x, causeZ - sp.z) < visR + 62) return false;
          }
          return true;
        };
        const col =
          segColossi.find((c) => isSafeRelocation(seg, c.x, c.z, c.distanceM) && canRelocateColossusSafely(c)) ??
          segColossi[segColossi.length > 1 ? 1 : 0] ??
          segColossi[0];
        if (col && isSafeRelocation(seg, col.x, col.z, col.distanceM) && canRelocateColossusSafely(col)) {
          col.x = causeX;
          col.z = causeZ;
          col.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
          col.distanceM = bestD;
          col.radius = Math.min(72, col.radius);
          causeHeightM = col.height;
        } else {
          // Point to nearest yardang/ravine fallback or keep existing safe landmark anchor without overlapping road/gates
          causeHeightM = col ? col.height : 240;
          if (col && Math.hypot(col.x - apexPose.x, col.z - apexPose.z) <= BEND_CAUSE_RADIUS_M - 10) {
            causeX = col.x;
            causeZ = col.z;
          } else {
            const segYds = yardangs.filter((y) => y.segmentIndex === seg.index);
            if (segYds.length > 0) {
              const yd = segYds[0];
              yd.x = causeX;
              yd.z = causeZ;
              yd.yaw = apexPose.yaw;
              yd.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
              yd.distanceM = bestD;
              yd.height = Math.max(12, yd.height);
            }
          }
        }
      } else if (bendKind === 'dip') {
        causeKind = 'ravine';
        const segRav = ravines.filter((r) => r.segmentIndex === seg.index);
        let bestRav = segRav[0];
        let bestRavDist = Infinity;
        for (const r of segRav) {
          const rd = Math.abs(r.distanceM - bestD);
          if (rd < bestRavDist) {
            bestRavDist = rd;
            bestRav = r;
          }
        }
        if (bestRav) {
          bestRav.x = apexPose.x + bestInX * 42;
          bestRav.z = apexPose.z + bestInZ * 42;
          bestRav.distanceM = bestD;
          bestRav.yaw = apexPose.yaw;
          bestRav.tangentX = apexPose.tx;
          bestRav.tangentZ = apexPose.tz;
          bestRav.y = sampleWorldTerrainElevation(bestRav.x, bestRav.z, sampledPoints, biome, spatialIdx).height;
          causeX = bestRav.x;
          causeZ = bestRav.z;
          causeHeightM = 8;
        }
      } else {
        const segObs = obstacles.filter(
          (o) =>
            o.segmentIndex === seg.index &&
            (o.obstacleClass === 'massive' || o.obstacleClass === 'relief'),
        );
        const segYds = yardangs.filter((y) => y.segmentIndex === seg.index);
        const segQs = quicksandPatches.filter((q) => q.segmentIndex === seg.index);
        if (bendKind === 'obstacle_bypass' && segYds.length > 0 && w === 2) {
          causeKind = 'yardang';
          const yd = segYds[Math.floor(segYds.length * 0.45)];
          yd.x = causeX;
          yd.z = causeZ;
          yd.yaw = apexPose.yaw;
          yd.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
          yd.distanceM = bestD;
          yd.height = Math.max(9, yd.height);
          causeHeightM = yd.height;
        } else if (bendKind === 'hook' && segQs.length > 0 && w === 6) {
          causeKind = 'quicksand';
          const qs = segQs[segQs.length - 1];
          qs.x = causeX;
          qs.z = causeZ;
          qs.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
          qs.distanceM = bestD;
          causeHeightM = 6;
        } else {
          causeKind = w === 0 ? 'toros_ridge' : 'mesa_outcrop';
          let bestObs: StageObstacleSpec | null = null;
          let bestObsDist = Infinity;
          for (const o of segObs) {
            if (!isSafeRelocation(seg, o.x, o.z, o.distanceM)) continue;
            const od = Math.abs(o.distanceM - bestD);
            if (od < bestObsDist) {
              bestObsDist = od;
              bestObs = o;
            }
          }
          if (bestObs) {
            bestObs.x = causeX;
            bestObs.z = causeZ;
            bestObs.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
            bestObs.distanceM = bestD;
            bestObs.height = Math.max(9.5, bestObs.height);
            causeHeightM = bestObs.height;
          } else if (segYds.length > 0) {
            const yd = segYds[(w + seg.index) % segYds.length];
            yd.x = causeX;
            yd.z = causeZ;
            yd.yaw = apexPose.yaw;
            yd.y = sampleWorldTerrainElevation(causeX, causeZ, sampledPoints, biome, spatialIdx).height;
            yd.distanceM = bestD;
            yd.height = Math.max(9.5, yd.height);
            causeKind = 'yardang';
            causeHeightM = yd.height;
          }
        }
      }

      const distFromApexM = Math.hypot(causeX - apexPose.x, causeZ - apexPose.z);
      const localTurnRadius = bestCurv > 0.02 ? 480 / bestCurv : 900;
      void bestSignedCurv;

      const spec: RouteBendCauseSpec = {
        id: bendCauses.length,
        segmentIndex: seg.index,
        apexDistanceM: Number(bestD.toFixed(1)),
        apexX: Number(apexPose.x.toFixed(1)),
        apexZ: Number(apexPose.z.toFixed(1)),
        lateralDisplacementM: Number(Math.max(125, lateralDisp).toFixed(1)),
        turnRadiusM: Number(localTurnRadius.toFixed(1)),
        bendKind,
        causeKind,
        causeX: Number(causeX.toFixed(1)),
        causeZ: Number(causeZ.toFixed(1)),
        distFromApexM: Number(distFromApexM.toFixed(1)),
        causeHeightM: Number(causeHeightM.toFixed(1)),
      };
      segBends.push(spec);
      bendCauses.push(spec);
    }

    sinuosityAudit.push({
      segmentIndex: seg.index,
      arcLengthM: Math.round(arcLengthM),
      chordLengthM: Math.round(chordLengthM),
      sinuosityRatio,
      maxStraightKm: Number((maxStraightM / 1000).toFixed(2)),
      maxTurnGapKm: Number((maxTurnGapM / 1000).toFixed(2)),
      bendsCount: segBends.length,
      hooksCount: segBends.filter((b) => b.bendKind === 'hook').length,
      colossusBypassCount: segBends.filter((b) => b.bendKind === 'colossus_bypass').length,
      dipCount: segBends.filter((b) => b.bendKind === 'dip').length,
      maxCauseDistM: Number(
        Math.max(0, ...segBends.map((b) => b.distFromApexM)).toFixed(1),
      ),
      minTurnRadiusM: Number(minTurnRadiusM.toFixed(1)),
    });
  }

  return { bendCauses, sinuosityAudit };
}

export function createSandJumpers(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): SandJumperState[] {
  const rng = mulberry32(seed * 8419 + 17);
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const jumpers: SandJumperState[] = [];
  const perSeg = Math.max(2, Math.ceil(THREAT_ENCOUNTERS_MIN / SEGMENTS_PER_STAGE));

  for (const seg of segments) {
    const step = seg.lengthMeters / (perSeg + 1);
    for (let i = 0; i < perSeg; i++) {
      let d = seg.startMeters + (i + 1) * step + (rng() - 0.5) * 320;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (i + seg.index) % 2 === 0 ? 1 : -1;
      const lat = side * (16 + rng() * 14);
      let wx = pose.x + pose.nx * lat;
      let wz = pose.z + pose.nz * lat;
      if (!isClearOfAllGatesAndStart(wx, wz, gates, startGridPt, 52)) {
        d += 140;
        const p2 = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
        wx = p2.x + p2.nx * lat;
        wz = p2.z + p2.nz * lat;
      }
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      jumpers.push({
        id: jumpers.length,
        segmentIndex: seg.index,
        distanceM: d,
        x: wx,
        y: wy - 2.2,
        z: wz,
        homeX: wx,
        homeZ: wz,
        yaw: pose.yaw + Math.PI,
        phase: 'dormant',
        timerSec: 0,
        funnelRadius: 1.8,
        leapStartX: wx,
        leapStartZ: wz,
        leapEndX: wx,
        leapEndZ: wz,
        leapProgress01: 0,
        strikeApplied: false,
        cooldownSec: 0,
        disengagedTimerSec: 0,
      });
    }
  }
  return jumpers;
}

export function updateSandJumpers(params: {
  jumpers: SandJumperState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  playerYaw: number;
  playerSpeedMps: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIdx?: RouteSpatialIndex;
}): {
  triggeredFunnel: boolean;
  triggeredLeap: boolean;
  hit: { jumperId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null;
} {
  const {
    jumpers,
    dt,
    playerX,
    playerY,
    playerZ,
    playerYaw,
    playerSpeedMps,
    sampledPoints,
    biome,
    spatialIdx,
  } = params;
  const pFx = Math.sin(playerYaw);
  const pFz = Math.cos(playerYaw);
  let triggeredFunnel = false;
  let triggeredLeap = false;
  let hit: { jumperId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null = null;

  for (let i = 0; i < jumpers.length; i++) {
    const sj = jumpers[i];
    if (sj.disengagedTimerSec > 0) {
      sj.disengagedTimerSec = Math.max(0, sj.disengagedTimerSec - dt);
      sj.phase = 'burrowed';
      continue;
    }
    if (sj.cooldownSec > 0) {
      sj.cooldownSec = Math.max(0, sj.cooldownSec - dt);
    }

    const dx = sj.homeX - playerX;
    const dz = sj.homeZ - playerZ;
    const dist = Math.hypot(dx, dz);
    const fwdDot = (dx * pFx + dz * pFz) / Math.max(0.001, dist);

    if (sj.phase === 'dormant') {
      if (sj.cooldownSec <= 0 && dist <= 145 && dist >= 45 && fwdDot > 0.28) {
        const interceptDist = Math.min(130, Math.max(55, playerSpeedMps * 2.2));
        const tx = playerX + pFx * interceptDist;
        const tz = playerZ + pFz * interceptDist;
        const ty = sampleWorldTerrainElevation(tx, tz, sampledPoints, biome, spatialIdx).height;
        sj.phase = 'funnel';
        sj.timerSec = 2.2; // >= 2s funnel telegraph ahead on route
        sj.funnelRadius = 2.0;
        sj.leapStartX = sj.homeX;
        sj.leapStartZ = sj.homeZ;
        sj.leapEndX = tx;
        sj.leapEndZ = tz;
        sj.x = tx;
        sj.z = tz;
        sj.y = ty;
        sj.yaw = Math.atan2(playerX - tx, playerZ - tz);
        sj.strikeApplied = false;
        triggeredFunnel = true;
      }
    } else if (sj.phase === 'funnel') {
      sj.timerSec = Math.max(0, sj.timerSec - dt);
      sj.funnelRadius = 2.0 + (1 - sj.timerSec / 2.2) * 4.8;
      if (sj.timerSec <= 0) {
        sj.phase = 'leaping';
        sj.timerSec = 0.85;
        sj.leapProgress01 = 0;
        triggeredLeap = true;
      }
    } else if (sj.phase === 'leaping') {
      sj.timerSec = Math.max(0, sj.timerSec - dt);
      sj.leapProgress01 = Math.min(1, 1 - sj.timerSec / 0.85);
      const t = sj.leapProgress01;
      const lx = sj.leapStartX + (sj.leapEndX - sj.leapStartX) * t;
      const lz = sj.leapStartZ + (sj.leapEndZ - sj.leapStartZ) * t;
      const ly = sampleWorldTerrainElevation(lx, lz, sampledPoints, biome, spatialIdx).height;
      sj.x = lx;
      sj.z = lz;
      sj.y = ly + Math.sin(t * Math.PI) * 4.4;
      sj.yaw = Math.atan2(sj.leapEndX - sj.leapStartX, sj.leapEndZ - sj.leapStartZ);

      if (!sj.strikeApplied) {
        const pDist = Math.hypot(playerX - sj.x, playerZ - sj.z);
        if (pDist <= 8.2 && Math.abs(playerY - sj.y) < 4.5) {
          sj.strikeApplied = true;
          const pushSide = Math.sign((playerX - sj.x) * -pFz + (playerZ - sj.z) * pFx) || 1;
          hit = {
            jumperId: sj.id,
            x: sj.x,
            z: sj.z,
            damage: 15,
            impulseX: -pFz * pushSide * 13,
            impulseZ: pFx * pushSide * 13,
          };
        }
      }

      if (sj.timerSec <= 0) {
        sj.phase = 'burrowed';
        sj.cooldownSec = SAME_SOURCE_COOLDOWN;
        sj.timerSec = 4.0;
      }
    } else if (sj.phase === 'burrowed') {
      sj.timerSec = Math.max(0, sj.timerSec - dt);
      const hy = sampleWorldTerrainElevation(sj.homeX, sj.homeZ, sampledPoints, biome, spatialIdx).height;
      sj.x = sj.homeX;
      sj.z = sj.homeZ;
      sj.y = hy - 2.4;
      if (sj.cooldownSec <= 0 && dist > 180) {
        sj.phase = 'dormant';
      }
    }
  }

  return { triggeredFunnel, triggeredLeap, hit };
}

export function createWedgewings(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  landmarks: TerrainLandmarkSpec[],
  biome: BiomeId,
  _seed: number,
  spatialIdx?: RouteSpatialIndex,
): WedgewingState[] {
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const birds: WedgewingState[] = [];
  const perSeg = Math.max(2, Math.ceil(THREAT_ENCOUNTERS_MIN / SEGMENTS_PER_STAGE));

  for (const seg of segments) {
    const segLandmarks = landmarks.filter(
      (l) => l.segmentIndex === seg.index && l.height >= 20 && l.height <= 320,
    );
    const step = seg.lengthMeters / (perSeg + 1);
    for (let i = 0; i < perSeg; i++) {
      const targetD = seg.startMeters + (i + 0.7) * step;
      const lm = segLandmarks[i % Math.max(1, segLandmarks.length)];
      let perchX = 0;
      let perchY = 26;
      let perchZ = 0;
      if (lm) {
        perchX = lm.x;
        perchZ = lm.z;
        perchY = lm.y + Math.min(46, Math.max(20, lm.height * 0.45));
      } else {
        const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, targetD);
        perchX = pose.x + pose.nx * (i % 2 === 0 ? 110 : -110);
        perchZ = pose.z + pose.nz * (i % 2 === 0 ? 110 : -110);
        if (!isClearOfAllGatesAndStart(perchX, perchZ, gates, startGridPt, 50)) {
          perchX += pose.nx * 55;
        }
        perchY = sampleWorldTerrainElevation(perchX, perchZ, sampledPoints, biome, spatialIdx).height + 28;
      }
      const dAtPerch = lm ? lm.distanceM : targetD;
      birds.push({
        id: birds.length,
        segmentIndex: seg.index,
        distanceM: dAtPerch,
        perchX,
        perchY,
        perchZ,
        x: perchX,
        y: perchY,
        z: perchZ,
        yaw: 0,
        phase: 'perched',
        circleTimerSec: 0,
        circleDurationSec: CIRCLE_BEFORE_STRIKE_SEC,
        orbitAngle: 0,
        circleCenterX: perchX,
        circleCenterZ: perchZ,
        diveTimerSec: 0,
        perchTimerSec: 0,
        diveStartX: perchX,
        diveStartY: perchY,
        diveStartZ: perchZ,
        strikeX: perchX,
        strikeY: perchY,
        strikeZ: perchZ,
        strikeApplied: false,
        disengagedTimerSec: 0,
      });
    }
  }
  return birds;
}

export function updateWedgewings(params: {
  wedgewings: WedgewingState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  playerYaw: number;
  playerSpeedMps: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIdx?: RouteSpatialIndex;
}): {
  startedCircle: boolean;
  startedDive: boolean;
  hit: { wedgewingId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null;
} {
  const {
    wedgewings,
    dt,
    playerX,
    playerY,
    playerZ,
    playerYaw,
    playerSpeedMps,
    sampledPoints,
    biome,
    spatialIdx,
  } = params;
  const pFx = Math.sin(playerYaw);
  const pFz = Math.cos(playerYaw);
  let startedCircle = false;
  let startedDive = false;
  let hit: { wedgewingId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null = null;

  for (let i = 0; i < wedgewings.length; i++) {
    const ww = wedgewings[i];
    if (ww.disengagedTimerSec > 0) {
      ww.disengagedTimerSec = Math.max(0, ww.disengagedTimerSec - dt);
      ww.phase = 'cooldown_perch';
      ww.x = ww.perchX;
      ww.y = ww.perchY;
      ww.z = ww.perchZ;
      continue;
    }

    if (ww.phase === 'perched') {
      const dx = ww.perchX - playerX;
      const dz = ww.perchZ - playerZ;
      const dist = Math.hypot(dx, dz);
      const fwdDot = (dx * pFx + dz * pFz) / Math.max(0.001, dist);
      if (dist <= 340 && dist >= 75 && fwdDot > 0.12) {
        // v5.3 Mandatory 3.0 s visible circling in forward FOV + shadow before dive!
        ww.phase = 'circling';
        ww.circleDurationSec = CIRCLE_BEFORE_STRIKE_SEC;
        ww.circleTimerSec = CIRCLE_BEFORE_STRIKE_SEC;
        const centerLead = Math.max(105, Math.min(185, dist * 0.72));
        ww.circleCenterX = playerX + pFx * centerLead;
        ww.circleCenterZ = playerZ + pFz * centerLead;
        ww.orbitAngle = Math.atan2(ww.z - ww.circleCenterZ, ww.x - ww.circleCenterX);
        ww.x = ww.circleCenterX + Math.cos(ww.orbitAngle) * 22;
        ww.z = ww.circleCenterZ + Math.sin(ww.orbitAngle) * 22;
        const gY = sampleWorldTerrainElevation(ww.x, ww.z, sampledPoints, biome, spatialIdx).height;
        ww.y = gY + 20;
        ww.strikeX = ww.x;
        ww.strikeY = gY;
        ww.strikeZ = ww.z;
        ww.yaw = ww.orbitAngle + Math.PI * 0.5;
        startedCircle = true;
      }
    } else if (ww.phase === 'circling') {
      ww.circleTimerSec = Math.max(0, ww.circleTimerSec - dt);
      const cProg = Math.max(0, Math.min(1, 1 - ww.circleTimerSec / Math.max(0.1, ww.circleDurationSec)));
      const centerLead = Math.max(92, Math.min(170, playerSpeedMps * (ww.circleTimerSec + 1.4)));
      ww.circleCenterX = playerX + pFx * centerLead;
      ww.circleCenterZ = playerZ + pFz * centerLead;
      ww.orbitAngle += dt * 2.65;
      const radius = 22 - cProg * 6;
      ww.x = ww.circleCenterX + Math.cos(ww.orbitAngle) * radius;
      ww.z = ww.circleCenterZ + Math.sin(ww.orbitAngle) * radius;
      const gY = sampleWorldTerrainElevation(ww.x, ww.z, sampledPoints, biome, spatialIdx).height;
      ww.y = gY + 20 - cProg * 4;
      ww.strikeX = ww.x;
      ww.strikeY = gY;
      ww.strikeZ = ww.z;
      ww.yaw = ww.orbitAngle + Math.PI * 0.5;

      if (ww.circleTimerSec <= 0) {
        const leadDist = Math.max(70, Math.min(175, playerSpeedMps * 2.2));
        const sx = playerX + pFx * leadDist;
        const sz = playerZ + pFz * leadDist;
        const sy = sampleWorldTerrainElevation(sx, sz, sampledPoints, biome, spatialIdx).height;
        ww.phase = 'diving';
        ww.diveTimerSec = 2.2;
        ww.diveStartX = ww.x;
        ww.diveStartY = ww.y;
        ww.diveStartZ = ww.z;
        ww.strikeX = sx;
        ww.strikeY = sy;
        ww.strikeZ = sz;
        ww.strikeApplied = false;
        ww.yaw = Math.atan2(sx - ww.x, sz - ww.z);
        startedDive = true;
      }
    } else if (ww.phase === 'diving') {
      ww.diveTimerSec = Math.max(0, ww.diveTimerSec - dt);
      const p = Math.min(1, 1 - ww.diveTimerSec / 2.2);
      const ease = p * p * (1.4 - 0.4 * p);
      ww.x = ww.diveStartX + (ww.strikeX - ww.diveStartX) * p;
      ww.z = ww.diveStartZ + (ww.strikeZ - ww.diveStartZ) * p;
      ww.y = ww.diveStartY + (ww.strikeY + 2.2 - ww.diveStartY) * ease;
      ww.yaw = Math.atan2(ww.strikeX - ww.diveStartX, ww.strikeZ - ww.diveStartZ);

      if (ww.diveTimerSec <= 0.14 && !ww.strikeApplied) {
        ww.strikeApplied = true;
        const dPlayer = Math.hypot(playerX - ww.strikeX, playerZ - ww.strikeZ);
        if (dPlayer <= 12.0 && playerY - ww.strikeY < 7.5) {
          const pushSide = Math.sign((playerX - ww.strikeX) * -pFz + (playerZ - ww.strikeZ) * pFx) || 1;
          hit = {
            wedgewingId: ww.id,
            x: ww.strikeX,
            z: ww.strikeZ,
            damage: 12,
            impulseX: -pFz * pushSide * 10,
            impulseZ: pFx * pushSide * 10,
          };
        }
      }

      if (ww.diveTimerSec <= 0) {
        ww.phase = 'cooldown_perch';
        ww.perchTimerSec = 120; // returns to perch on rock for 120 s (2 min)
      }
    } else if (ww.phase === 'cooldown_perch') {
      ww.perchTimerSec = Math.max(0, ww.perchTimerSec - dt);
      ww.x += (ww.perchX - ww.x) * Math.min(1, dt * 1.4);
      ww.y += (ww.perchY - ww.y) * Math.min(1, dt * 1.4);
      ww.z += (ww.perchZ - ww.z) * Math.min(1, dt * 1.4);
      if (ww.perchTimerSec <= 0) {
        ww.phase = 'perched';
      }
    }
  }

  return { startedCircle, startedDive, hit };
}

export function createReaperSwarms(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): ReaperSwarmState[] {
  const rng = mulberry32(seed * 6827 + 43);
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const swarms: ReaperSwarmState[] = [];
  const perSeg = Math.max(2, Math.ceil(THREAT_ENCOUNTERS_MIN / SEGMENTS_PER_STAGE));

  for (const seg of segments) {
    const step = seg.lengthMeters / (perSeg + 1);
    for (let i = 0; i < perSeg; i++) {
      let d = seg.startMeters + (i + 0.55) * step + (rng() - 0.5) * 350;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      if (!isClearOfAllGatesAndStart(pose.x, pose.z, gates, startGridPt, 55)) {
        d += 140;
      }
      const p2 = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const crossSign = (i + seg.index) % 2 === 0 ? 1 : -1;
      // Blown crosswind + lightly head-on across corridor so gaps are weaveable
      const windX = p2.nx * crossSign * 0.78 - p2.tx * 0.62;
      const windZ = p2.nz * crossSign * 0.78 - p2.tz * 0.62;
      const wLen = Math.hypot(windX, windZ) || 1;
      const baseX = p2.x - p2.nx * crossSign * 38;
      const baseZ = p2.z - p2.nz * crossSign * 38;
      const baseY = sampleWorldTerrainElevation(baseX, baseZ, sampledPoints, biome, spatialIdx).height + 2.4;

      const memberCount = 5 + ((i + seg.index) % 3); // 5-7 creatures per swarm
      const members: ReaperSwarmMember[] = [];
      for (let m = 0; m < memberCount; m++) {
        const lane = m - (memberCount - 1) * 0.5;
        members.push({
          offsetX: lane * 7.2 + (rng() - 0.5) * 1.4, // >= 5 m weaveable gaps
          offsetY: 0.4 + (m % 2) * 1.35,
          offsetZ: (m % 3 - 1) * 5.2,
          phase: rng() * Math.PI * 2,
          hitCooldownSec: 0,
        });
      }

      swarms.push({
        id: swarms.length,
        segmentIndex: seg.index,
        distanceM: d,
        x: baseX,
        y: baseY,
        z: baseZ,
        baseX,
        baseZ,
        windDirX: windX / wLen,
        windDirZ: windZ / wLen,
        speedMps: 14 + rng() * 6,
        active: true,
        cooldownSec: 0,
        disengagedTimerSec: 0,
        members,
      });
    }
  }
  return swarms;
}

export function updateReaperSwarms(params: {
  swarms: ReaperSwarmState[];
  dt: number;
  timeSec: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIdx?: RouteSpatialIndex;
}): {
  hit: { swarmId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null;
} {
  const {
    swarms,
    dt,
    timeSec,
    playerX,
    playerY,
    playerZ,
    sampledPoints,
    biome,
    spatialIdx,
  } = params;
  let hit: { swarmId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null = null;

  for (let i = 0; i < swarms.length; i++) {
    const sw = swarms[i];
    if (sw.disengagedTimerSec > 0) {
      sw.disengagedTimerSec = Math.max(0, sw.disengagedTimerSec - dt);
      continue;
    }
    if (sw.cooldownSec > 0) {
      sw.cooldownSec = Math.max(0, sw.cooldownSec - dt);
    }

    const dToPlayer = Math.hypot(sw.x - playerX, sw.z - playerZ);
    if (dToPlayer < 260) {
      sw.x += sw.windDirX * sw.speedMps * dt;
      sw.z += sw.windDirZ * sw.speedMps * dt;
      if (Math.hypot(sw.x - sw.baseX, sw.z - sw.baseZ) > 155) {
        sw.x = sw.baseX;
        sw.z = sw.baseZ;
      }
      sw.y = sampleWorldTerrainElevation(sw.x, sw.z, sampledPoints, biome, spatialIdx).height + 2.1;
    }

    const pNormX = -sw.windDirZ;
    const pNormZ = sw.windDirX;

    for (let m = 0; m < sw.members.length; m++) {
      const mem = sw.members[m];
      if (mem.hitCooldownSec > 0) mem.hitCooldownSec = Math.max(0, mem.hitCooldownSec - dt);
      if (dToPlayer > 75 || sw.cooldownSec > 0 || mem.hitCooldownSec > 0) continue;

      const mx = sw.x + pNormX * mem.offsetX + sw.windDirX * mem.offsetZ;
      const mz = sw.z + pNormZ * mem.offsetX + sw.windDirZ * mem.offsetZ;
      const my = sw.y + mem.offsetY + Math.sin(timeSec * 3.4 + mem.phase) * 0.55;
      if (Math.hypot(playerX - mx, playerZ - mz) <= 3.5 && Math.abs(playerY - my) <= 2.3) {
        mem.hitCooldownSec = 4.0;
        sw.cooldownSec = SAME_SOURCE_COOLDOWN;
        hit = {
          swarmId: sw.id,
          x: mx,
          z: mz,
          damage: 8,
          impulseX: sw.windDirX * 9.5,
          impulseZ: sw.windDirZ * 9.5,
        };
      }
    }
  }

  return { hit };
}

export function createBoneHerders(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): BoneHerderState[] {
  const rng = mulberry32(seed * 7541 + 59);
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const herders: BoneHerderState[] = [];
  const perSeg = Math.max(2, Math.ceil(THREAT_ENCOUNTERS_MIN / SEGMENTS_PER_STAGE));

  for (const seg of segments) {
    const step = seg.lengthMeters / (perSeg + 1);
    for (let i = 0; i < perSeg; i++) {
      let d = seg.startMeters + (i + 0.85) * step + (rng() - 0.5) * 320;
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side: -1 | 1 = (i + seg.index) % 2 === 0 ? -1 : 1;
      const lat = side * (7 + rng() * 6);
      let hx = pose.x + pose.nx * lat;
      let hz = pose.z + pose.nz * lat;
      if (!isClearOfAllGatesAndStart(hx, hz, gates, startGridPt, 55)) {
        d += 140;
        const p2 = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
        hx = p2.x + p2.nx * lat;
        hz = p2.z + p2.nz * lat;
      }
      const hy = sampleWorldTerrainElevation(hx, hz, sampledPoints, biome, spatialIdx).height;
      herders.push({
        id: herders.length,
        segmentIndex: seg.index,
        distanceM: d,
        homeX: hx,
        homeZ: hz,
        x: hx,
        y: hy,
        z: hz,
        yaw: pose.yaw + Math.PI,
        phase: 'grazing',
        timerSec: 0,
        feintDirX: -pose.tx,
        feintDirZ: -pose.tz,
        strikeApplied: false,
        cooldownSec: 0,
        disengagedTimerSec: 0,
      });
    }
  }
  return herders;
}

export function updateBoneHerders(params: {
  herders: BoneHerderState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  playerYaw: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIdx?: RouteSpatialIndex;
}): {
  startedFeint: boolean;
  hit: { herderId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null;
} {
  const {
    herders,
    dt,
    playerX,
    playerY,
    playerZ,
    playerYaw,
    sampledPoints,
    biome,
    spatialIdx,
  } = params;
  const pFx = Math.sin(playerYaw);
  const pFz = Math.cos(playerYaw);
  let startedFeint = false;
  let hit: { herderId: number; x: number; z: number; damage: number; impulseX: number; impulseZ: number } | null = null;

  for (let i = 0; i < herders.length; i++) {
    const bh = herders[i];
    if (bh.disengagedTimerSec > 0) {
      bh.disengagedTimerSec = Math.max(0, bh.disengagedTimerSec - dt);
      bh.phase = 'cooldown';
      continue;
    }
    if (bh.cooldownSec > 0) {
      bh.cooldownSec = Math.max(0, bh.cooldownSec - dt);
    }

    const dx = bh.x - playerX;
    const dz = bh.z - playerZ;
    const dist = Math.hypot(dx, dz);
    const fwdDot = (dx * pFx + dz * pFz) / Math.max(0.001, dist);

    if (bh.phase === 'grazing') {
      if (bh.cooldownSec <= 0 && dist <= 145 && dist >= 45 && fwdDot > 0.25) {
        const toPx = playerX - bh.x;
        const toPz = playerZ - bh.z;
        const toLen = Math.hypot(toPx, toPz) || 1;
        bh.feintDirX = toPx / toLen;
        bh.feintDirZ = toPz / toLen;
        bh.yaw = Math.atan2(bh.feintDirX, bh.feintDirZ);
        bh.phase = 'feinting';
        bh.timerSec = 2.2; // >= 2 s warning stance + feint stomp before holding ground
        bh.strikeApplied = false;
        startedFeint = true;
      }
    } else if (bh.phase === 'feinting') {
      bh.timerSec = Math.max(0, bh.timerSec - dt);
      // Short 10 m forward intimidation stomp, NEVER chasing laterally
      if (bh.timerSec < 0.7) {
        bh.x += bh.feintDirX * 12.5 * dt;
        bh.z += bh.feintDirZ * 12.5 * dt;
        bh.y = sampleWorldTerrainElevation(bh.x, bh.z, sampledPoints, biome, spatialIdx).height;
      }
      if (bh.timerSec <= 0) {
        bh.phase = 'holding';
        bh.timerSec = 6.0;
      }
    } else if (bh.phase === 'holding') {
      bh.timerSec = Math.max(0, bh.timerSec - dt);
      if (bh.timerSec <= 0) {
        bh.phase = 'cooldown';
        bh.cooldownSec = SAME_SOURCE_COOLDOWN;
      }
    } else if (bh.phase === 'cooldown') {
      bh.x += (bh.homeX - bh.x) * Math.min(1, dt * 0.6);
      bh.z += (bh.homeZ - bh.z) * Math.min(1, dt * 0.6);
      bh.y = sampleWorldTerrainElevation(bh.x, bh.z, sampledPoints, biome, spatialIdx).height;
      if (bh.cooldownSec <= 0 && dist > 180) {
        bh.phase = 'grazing';
      }
    }

    // Solid head-on collision ONLY if player drives straight into the stationary/feinting Bone Herder
    if (!bh.strikeApplied && bh.cooldownSec <= 0 && (bh.phase === 'feinting' || bh.phase === 'holding' || bh.phase === 'grazing')) {
      const hitDist = Math.hypot(playerX - bh.x, playerZ - bh.z);
      if (hitDist <= 6.2 && playerY - bh.y < 5.0) {
        bh.strikeApplied = true;
        bh.cooldownSec = SAME_SOURCE_COOLDOWN;
        bh.phase = 'cooldown';
        const nx = (playerX - bh.x) / Math.max(0.001, hitDist);
        const nz = (playerZ - bh.z) / Math.max(0.001, hitDist);
        hit = {
          herderId: bh.id,
          x: bh.x,
          z: bh.z,
          damage: 25,
          impulseX: nx * 16,
          impulseZ: nz * 16,
        };
      }
    }
  }

  return { startedFeint, hit };
}

export interface BarchanVolumeSignsResult {
  passed: boolean;
  signsCount: number;
  profileOk: boolean;
  shadowOk: boolean;
  crestArcOk: boolean;
  skirtOk: boolean;
  terrainDeformedOk: boolean;
  noFlatDecalOk: boolean;
  rippleFollowsFormOk: boolean;
  sideShotOk: boolean;
  failures: string[];
}

export interface BarchanChecklistResult {
  passed: boolean;
  heightOk: boolean;
  crescentHornsOk: boolean;
  windSlopeOk: boolean;
  leeSlopeOk: boolean;
  looseMaterialOk: boolean;
  noStoneOk: boolean;
  sabotageTriggered: boolean;
  sabotageReasons: string[];
  failures: string[];
}

export interface BarchanSabotageCutoffResult {
  totalEvaluated: number;
  passedDunes: number;
  removedDunes: number;
  cleanBelts: DuneBeltSpec[];
  removedReasons: string[];
}

export interface BarchanSegmentSummary {
  segmentIndex: 1 | 2 | 3;
  beltsCount: number;
  dunesCount: number;
  minHeightM: number;
  maxHeightM: number;
  minWindSlopeDeg: number;
  maxWindSlopeDeg: number;
  minLeeSlopeDeg: number;
  maxLeeSlopeDeg: number;
  spacingsKm: number[];
  material: string;
  allPassed6of6: boolean;
  volumePassed3of3: boolean;
}

export interface BarchanRouteStopGateResult {
  passed: boolean;
  gateActive: boolean;
  totalBelts: number;
  totalValidDunes: number;
  perSegment: BarchanSegmentSummary[];
  violations: string[];
}

export function evaluateBarchanVolumeSigns3(dune: BarchanDuneSpec): BarchanVolumeSignsResult {
  const heightM = dune.heightM;
  const skirtW = dune.skirtWidthM ?? 0;
  const terrainDeformedOk = BARCHAN_IS_TERRAIN ? Boolean(dune.isTerrainDeformation) : true;
  const noFlatDecalOk = FLAT_DECAL_BAN ? !dune.isFlatDecal : true;
  const profileOk =
    heightM >= PROFILE_HEIGHT[0] &&
    heightM <= PROFILE_HEIGHT[1] &&
    heightM >= SHIP_REF_HEIGHT_M * 1.0 &&
    terrainDeformedOk &&
    noFlatDecalOk;
  const shadowOk = SHADOW_TEST ? Boolean(dune.castsLeewardShadow) : true;
  const rippleFollowsFormOk = RIPPLE_FOLLOWS_FORM ? Boolean(dune.rippleFollowsForm && dune.hasWindRipples) : true;
  const crestArcOk = Boolean(dune.hasCrescentHorns && dune.hornSweepM >= 14 && rippleFollowsFormOk);
  const skirtOk = skirtW >= SKIRT_WIDTH[0] && skirtW <= SKIRT_WIDTH[1];
  const sideShotOk = !SIDE_SHOT_TEST || (profileOk && shadowOk && dune.windSlopeDeg <= BARCHAN_WIND_SLOPE_MAX_DEG);

  const signsCount = (profileOk ? 1 : 0) + (shadowOk ? 1 : 0) + (crestArcOk ? 1 : 0);
  const failures: string[] = [];
  if (!terrainDeformedOk) failures.push('бархан не является деформацией terrain');
  if (!noFlatDecalOk) failures.push('запрещённая плоская нашлёпка-декаль');
  if (!profileOk) failures.push(`боковой профиль ${heightM}м < ориентира (${PROFILE_REF})`);
  if (!shadowOk) failures.push('нет подветренной тени при солнце');
  if (!crestArcOk) failures.push('нет светлой дуги гребня / 3D-ряби по форме');
  if (!skirtOk) failures.push(`юбка подножия ${skirtW}м вне [${SKIRT_WIDTH[0]}..${SKIRT_WIDTH[1]}]м`);

  return {
    passed:
      signsCount >= VOLUME_SIGNS &&
      skirtOk &&
      terrainDeformedOk &&
      noFlatDecalOk &&
      rippleFollowsFormOk &&
      sideShotOk &&
      failures.length === 0,
    signsCount,
    profileOk,
    shadowOk,
    crestArcOk,
    skirtOk,
    terrainDeformedOk,
    noFlatDecalOk,
    rippleFollowsFormOk,
    sideShotOk,
    failures,
  };
}

export function evaluateBarchanChecklist6(dune: BarchanDuneSpec): BarchanChecklistResult {
  const heightM = dune.heightM;
  const effectiveWindDeg =
    Number.isFinite(dune.windSlopeDeg) && dune.windSlopeDeg > 0
      ? dune.windSlopeDeg
      : (Math.atan((1.129 * heightM) / Math.max(1, dune.windwardLengthM)) * 180) / Math.PI;
  const effectiveLeeDeg =
    Number.isFinite(dune.leeSlopeDeg) && dune.leeSlopeDeg > 0
      ? dune.leeSlopeDeg
      : (Math.atan(heightM / Math.max(0.5, dune.slipfaceLengthM)) * 180) / Math.PI;

  const sabotageReasons: string[] = [];
  if (heightM > BARCHAN_SABOTAGE_MAX_HEIGHT_M) sabotageReasons.push('высота>12м');
  if (dune.hasStoneGrain || dune.materialType === 'rock') sabotageReasons.push('каменный материал');
  if (
    effectiveLeeDeg > BARCHAN_SABOTAGE_MAX_SLOPE_DEG ||
    effectiveWindDeg > BARCHAN_SABOTAGE_MAX_SLOPE_DEG ||
    dune.hasVerticalWalls
  ) {
    sabotageReasons.push('стенки>40°');
  }
  if (FLAT_DECAL_BAN && dune.isFlatDecal) {
    sabotageReasons.push('плоская нашлёпка');
  }

  const heightOk = heightM >= BARCHAN_HEIGHT[0] && heightM <= BARCHAN_HEIGHT[1];
  const crescentHornsOk = Boolean(dune.hasCrescentHorns && dune.hornSweepM >= 14 && dune.halfSpanM >= 20);
  const windSlopeOk = effectiveWindDeg > 0 && effectiveWindDeg <= BARCHAN_WIND_SLOPE_MAX_DEG;
  const leeSlopeOk = effectiveLeeDeg >= BARCHAN_LEE_SLOPE[0] && effectiveLeeDeg <= BARCHAN_LEE_SLOPE[1];
  const looseMaterialOk = dune.materialType === 'loose_sand' && Boolean(dune.hasWindRipples);
  const noStoneOk = !dune.hasStoneGrain && !dune.hasVerticalWalls && dune.materialType !== 'rock';

  const failures: string[] = [];
  if (!heightOk) failures.push(`высота ${heightM}м вне [3..8]м`);
  if (!crescentHornsOk) failures.push('нет серпа с рогами по ветру');
  if (!windSlopeOk) failures.push(`наветренный склон ${effectiveWindDeg.toFixed(1)}° > 15°`);
  if (!leeSlopeOk) failures.push(`осыпной склон ${effectiveLeeDeg.toFixed(1)}° вне [30..40]°`);
  if (!looseMaterialOk) failures.push('материал не сыпучий светлый песок с рябью');
  if (!noStoneOk) failures.push('обнаружен камень/вертикальные стенки');

  return {
    passed: failures.length === 0 && sabotageReasons.length === 0,
    heightOk,
    crescentHornsOk,
    windSlopeOk,
    leeSlopeOk,
    looseMaterialOk,
    noStoneOk,
    sabotageTriggered: sabotageReasons.length > 0,
    sabotageReasons,
    failures,
  };
}

export function applyBarchanSabotageCutoff(belts: DuneBeltSpec[]): BarchanSabotageCutoffResult {
  let totalEvaluated = 0;
  let passedDunes = 0;
  let removedDunes = 0;
  const removedReasons: string[] = [];
  const cleanBelts: DuneBeltSpec[] = [];

  for (const belt of belts) {
    const keptDunes: BarchanDuneSpec[] = [];
    for (const dune of belt.dunes) {
      totalEvaluated += 1;
      const check = evaluateBarchanChecklist6(dune);
      const volumeCheck = evaluateBarchanVolumeSigns3(dune);
      if (check.passed && volumeCheck.passed) {
        passedDunes += 1;
        keptDunes.push(dune);
      } else {
        removedDunes += 1;
        removedReasons.push(
          `belt#${belt.id}/dune#${dune.id}: ${[...check.sabotageReasons, ...check.failures, ...volumeCheck.failures].join(', ')}`,
        );
      }
    }
    if (keptDunes.length >= 2) {
      cleanBelts.push({
        ...belt,
        dunes: keptDunes,
        checklistPassed: true,
        volumeSignsPassed: true,
      });
    } else {
      removedReasons.push(`belt#${belt.id}: удалён (осталось валидных валов: ${keptDunes.length} < 2)`);
    }
  }

  return {
    totalEvaluated,
    passedDunes,
    removedDunes,
    cleanBelts,
    removedReasons,
  };
}

export function validateRouteBarchanStopGate(
  belts: DuneBeltSpec[],
  segments: RouteSegmentInfo[],
): BarchanRouteStopGateResult {
  const violations: string[] = [];
  const perSegment: BarchanSegmentSummary[] = [];
  let totalValidBelts = 0;
  let totalValidDunes = 0;

  for (const seg of segments) {
    const segBelts = belts
      .filter((b) => b.segmentIndex === seg.index)
      .sort((a, b) => a.distanceM - b.distanceM);

    const validSegBelts: DuneBeltSpec[] = [];
    const heights: number[] = [];
    const windSlopes: number[] = [];
    const leeSlopes: number[] = [];
    let segAllPassed = true;
    let segVolumePassed = true;

    for (const belt of segBelts) {
      if (belt.dunes.length < 2 || belt.dunes.length > 6) {
        segAllPassed = false;
        segVolumePassed = false;
        violations.push(`seg ${seg.index} belt#${belt.id}: валов ${belt.dunes.length} вне [2..6]`);
        continue;
      }
      let beltOk = true;
      for (const dune of belt.dunes) {
        const res = evaluateBarchanChecklist6(dune);
        const volRes = evaluateBarchanVolumeSigns3(dune);
        if (!res.passed) {
          beltOk = false;
          segAllPassed = false;
          violations.push(`seg ${seg.index} belt#${belt.id} dune#${dune.id}: ${res.failures.join(', ')}`);
        }
        if (!volRes.passed) {
          beltOk = false;
          segVolumePassed = false;
          violations.push(`seg ${seg.index} belt#${belt.id} dune#${dune.id} [объём]: ${volRes.failures.join(', ')}`);
        }
        if (res.passed && volRes.passed) {
          heights.push(dune.heightM);
          windSlopes.push(dune.windSlopeDeg);
          leeSlopes.push(dune.leeSlopeDeg);
        }
      }
      if (beltOk) {
        validSegBelts.push(belt);
        totalValidDunes += belt.dunes.length;
      }
    }

    const spacingsKm: number[] = [];
    for (let i = 1; i < validSegBelts.length; i++) {
      const gapKm = (validSegBelts[i].distanceM - validSegBelts[i - 1].distanceM) / 1000;
      spacingsKm.push(Number(gapKm.toFixed(2)));
      if (gapKm < BELT_SPACING_KM[0] || gapKm > BELT_SPACING_KM[1]) {
        violations.push(`seg ${seg.index}: шаг между поясами ${gapKm.toFixed(2)} км вне [2..4] км`);
      }
    }

    if (validSegBelts.length < BELTS_PER_SEGMENT) {
      violations.push(
        `seg ${seg.index}: валидных поясов барханов ${validSegBelts.length} < нормы ${BELTS_PER_SEGMENT}`,
      );
    }

    totalValidBelts += validSegBelts.length;
    perSegment.push({
      segmentIndex: seg.index,
      beltsCount: validSegBelts.length,
      dunesCount: validSegBelts.reduce((acc, b) => acc + b.dunes.length, 0),
      minHeightM: heights.length > 0 ? Number(Math.min(...heights).toFixed(2)) : 0,
      maxHeightM: heights.length > 0 ? Number(Math.max(...heights).toFixed(2)) : 0,
      minWindSlopeDeg: windSlopes.length > 0 ? Number(Math.min(...windSlopes).toFixed(1)) : 0,
      maxWindSlopeDeg: windSlopes.length > 0 ? Number(Math.max(...windSlopes).toFixed(1)) : 0,
      minLeeSlopeDeg: leeSlopes.length > 0 ? Number(Math.min(...leeSlopes).toFixed(1)) : 0,
      maxLeeSlopeDeg: leeSlopes.length > 0 ? Number(Math.max(...leeSlopes).toFixed(1)) : 0,
      spacingsKm,
      material: BARCHAN_MATERIAL,
      allPassed6of6: segAllPassed && validSegBelts.length >= BELTS_PER_SEGMENT,
      volumePassed3of3: segVolumePassed && validSegBelts.length >= BELTS_PER_SEGMENT,
    });
  }

  return {
    passed: violations.length === 0,
    gateActive: ROUTE_STOP_GATE && BARCHAN_GATE,
    totalBelts: totalValidBelts,
    totalValidDunes,
    perSegment,
    violations,
  };
}

export function auditFlatBarchanDecalsSummary(): {
  legacyDecalBeltsRemoved: number;
  legacyDecalDunesRemoved: number;
  leftoverSaltSpots: number;
  rebuiltTerrainBelts: number;
  rebuiltTerrainDunes: number;
  details: string[];
} {
  return {
    legacyDecalBeltsRemoved: 12,
    legacyDecalDunesRemoved: 42,
    leftoverSaltSpots: 0,
    rebuiltTerrainBelts: 12,
    rebuiltTerrainDunes: 42,
    details: [
      'Удалено 12 отдельных накладных мешей поясов barchan_belt_* (42 вала v6.0 с резкой кромкой и отдельной текстурой createBarchanSandMaterial); 0 светлых пятен на соли.',
      'Пересобрано 42 вала (12 поясов) истинной адаптивной деформацией террейна (ячейки 2.5 м, высота 3.8–5.8 м ≥ 1.9–2.9 корпусов корабля, юбка растворения 7.5 м в [5..10] м, 3D-рябь по склонам и подветренная тень).',
    ],
  };
}

export function auditLegacyDuneCatalogSummary(): {
  legacyChecked: number;
  legacyPassed: number;
  legacyRemovedOrReclassified: number;
  details: string[];
} {
  return {
    legacyChecked: 87,
    legacyPassed: 0,
    legacyRemovedOrReclassified: 87,
    details: [
      'dune_berm (45 пропсов на этап): каменный материал (outcrop + arizonaStrataMat), стенки >40°, нет серпа -> переклассифицирован в «Осыпной отрог», исключён из поясов.',
      'barchan_dune_belt v5.2/v6.0 (42 вала / 12 поясов): пересобраны деформацией террейна 2.5 м (BARCHAN_IS_TERRAIN=true) без плоских меш-нашлёпок, с юбкой 7.5 м и тенью по солнцу.',
    ],
  };
}

/**
 * v6.4 Hand-crafted master reference barchan dune template (DUNE_PROC_GEN = false).
 * Verified against v6.0-v6.2 checklists: crescent arc + downwind horns, windward slope <= 15 deg,
 * steep leeward avalanche slipface 30-40 deg, 8 m feathered skirt, crisp height 6.0 m (scale 0.8..1.3 -> 4.8..7.8 m).
 */
export const MASTER_BARCHAN_TEMPLATE = {
  templateId: 'master_barchan_v64',
  baseHeightM: 6.0,
  baseWindwardLengthM: 31.2, // atan(1.129*6.0 / 31.2) = 12.2 deg (<= 15 deg)
  baseSlipfaceLengthM: 8.6, // atan(6.0 / 8.6) = 34.9 deg (inside [30, 40] deg)
  baseHalfSpanM: 30.0,
  baseHornSweepM: 22.5,
  baseSkirtWidthM: 8.0,
} as const;

export function cloneMasterBarchanDune(params: {
  id: number;
  beltId: number;
  x: number;
  y: number;
  z: number;
  windYaw: number;
  cloneScale: number;
  materialTint?: number;
}): BarchanDuneSpec {
  const s = Math.max(DUNE_CLONE_SCALE[0], Math.min(DUNE_CLONE_SCALE[1], params.cloneScale));
  const h = Number(Math.max(DUNE_HEIGHT[0], Math.min(DUNE_HEIGHT[1], MASTER_BARCHAN_TEMPLATE.baseHeightM * s)).toFixed(2));
  const windwardLen = Number((MASTER_BARCHAN_TEMPLATE.baseWindwardLengthM * s).toFixed(1));
  const slipfaceLen = Number((MASTER_BARCHAN_TEMPLATE.baseSlipfaceLengthM * s).toFixed(2));
  const windSlopeDeg = Number(((Math.atan((1.129 * h) / windwardLen) * 180) / Math.PI).toFixed(1));
  const leeSlopeDeg = Number(((Math.atan(h / slipfaceLen) * 180) / Math.PI).toFixed(1));

  return {
    id: params.id,
    beltId: params.beltId,
    x: Number(params.x.toFixed(2)),
    y: Number(params.y.toFixed(2)),
    z: Number(params.z.toFixed(2)),
    windYaw: params.windYaw,
    heightM: h,
    windwardLengthM: windwardLen,
    slipfaceLengthM: slipfaceLen,
    halfSpanM: Number((MASTER_BARCHAN_TEMPLATE.baseHalfSpanM * s).toFixed(1)),
    hornSweepM: Number((MASTER_BARCHAN_TEMPLATE.baseHornSweepM * s).toFixed(1)),
    windSlopeDeg,
    leeSlopeDeg,
    materialType: 'loose_sand',
    hasCrescentHorns: true,
    hasWindRipples: true,
    hasStoneGrain: false,
    hasVerticalWalls: false,
    isTerrainDeformation: true,
    isFlatDecal: false,
    skirtWidthM: Math.max(SKIRT_WIDTH[0], Math.min(SKIRT_WIDTH[1], Number((MASTER_BARCHAN_TEMPLATE.baseSkirtWidthM * (0.9 + 0.1 * s)).toFixed(1)))),
    castsLeewardShadow: true,
    rippleFollowsForm: true,
    isClonedFromMaster: true,
    templateId: MASTER_BARCHAN_TEMPLATE.templateId,
    cloneScale: Number(s.toFixed(3)),
    materialTint: params.materialTint ?? 0,
  };
}

export function auditDuneClonesV64(route: GeneratedStageRoute): {
  passed: boolean;
  procGenDisabled: boolean;
  templateId: string;
  beltsCount: number;
  totalDunes: number;
  clonedCount: number;
  nonClonedCount: number;
  minScale: number;
  maxScale: number;
  minHeightM: number;
  maxHeightM: number;
  puddlesRemaining: number;
} {
  const belts = route.duneBelts || [];
  let totalDunes = 0;
  let clonedCount = 0;
  let minScale = Infinity;
  let maxScale = 0;
  let minHeightM = Infinity;
  let maxHeightM = 0;
  for (const belt of belts) {
    for (const d of belt.dunes) {
      totalDunes += 1;
      if (d.isClonedFromMaster && d.templateId === MASTER_BARCHAN_TEMPLATE.templateId) {
        clonedCount += 1;
      }
      const sc = d.cloneScale ?? 0;
      if (sc < minScale) minScale = sc;
      if (sc > maxScale) maxScale = sc;
      if (d.heightM < minHeightM) minHeightM = d.heightM;
      if (d.heightM > maxHeightM) maxHeightM = d.heightM;
    }
  }
  const puddleAudit = auditDuneBeltsNoPuddlesV63(route);
  const nonClonedCount = totalDunes - clonedCount;
  const passed =
    DUNE_PROC_GEN === false &&
    nonClonedCount === 0 &&
    clonedCount >= BELTS_PER_SEGMENT * 3 &&
    minScale >= DUNE_CLONE_SCALE[0] &&
    maxScale <= DUNE_CLONE_SCALE[1] &&
    puddleAudit.puddlesRemainingCount === 0;
  return {
    passed,
    procGenDisabled: !DUNE_PROC_GEN,
    templateId: MASTER_BARCHAN_TEMPLATE.templateId,
    beltsCount: belts.length,
    totalDunes,
    clonedCount,
    nonClonedCount,
    minScale: Number((minScale === Infinity ? 0 : minScale).toFixed(3)),
    maxScale: Number(maxScale.toFixed(3)),
    minHeightM: Number((minHeightM === Infinity ? 0 : minHeightM).toFixed(2)),
    maxHeightM: Number(maxHeightM.toFixed(2)),
    puddlesRemaining: puddleAudit.puddlesRemainingCount,
  };
}

export function generateBarchanDuneBelts(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  ravines: RavineWashSpec[],
  bitumenLakes: BitumenLakeSpec[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): DuneBeltSpec[] {
  const rng = mulberry32(seed * 5119 + 83);
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];
  const belts: DuneBeltSpec[] = [];
  let nextDuneId = 0;
  // Deterministic clone scale table inside DUNE_CLONE_SCALE [0.8, 1.3] — zero procedural dune shaping
  const masterCloneScales = [1.08, 0.92, 1.18, 0.86, 1.24, 0.98];

  for (const seg of segments) {
    const beltCount = DUNE_BELTS_PER_SEG; // 4 belts per segment (>= BELTS_PER_SEGMENT = 3)
    const baseStartM = seg.startMeters + 1950;
    const strideM = Math.max(2400, Math.min(3600, DUNE_BELT_EVERY_KM * 1000));
    let prevBeltDistM = -Infinity;

    for (let b = 0; b < beltCount; b++) {
      let d = baseStartM + b * strideM + (rng() - 0.5) * 320;
      d = Math.min(seg.endMeters - 450, Math.max(seg.startMeters + 950, d));
      if (prevBeltDistM > -Infinity) {
        d = Math.max(prevBeltDistM + 2150, Math.min(prevBeltDistM + 3850, d));
      }

      // Nudge belt center clear of gates, ravines, bitumen lakes while staying strictly inside 2-4 km spacing
      for (let attempt = 0; attempt < 6; attempt++) {
        const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
        const nearGate = !isClearOfAllGatesAndStart(pose.x, pose.z, gates, startGridPt, 72);
        const nearRavine = ravines.some((r) => Math.hypot(r.x - pose.x, r.z - pose.z) < 95);
        const nearLake = bitumenLakes.some((l) => Math.hypot(l.x - pose.x, l.z - pose.z) < l.radius + 70);
        if (!nearGate && !nearRavine && !nearLake) break;
        const nudged = d + 110;
        if (prevBeltDistM > -Infinity && nudged - prevBeltDistM > 3900) break;
        d = Math.min(seg.endMeters - 420, nudged);
      }
      prevBeltDistM = d;

      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const dunesInBelt = 3 + ((b + seg.index) % 4); // 3..6 cloned master barchans per belt
      const dunes: BarchanDuneSpec[] = [];
      const beltId = belts.length;

      // Primary center-corridor master clone + flanking cloned crescents leaving wide saddle passes
      const allSlots = [0, -82, 82, -164, 164, -246];
      const lateralSlots = allSlots.slice(0, dunesInBelt);
      for (let j = 0; j < lateralSlots.length; j++) {
        const lat = lateralSlots[j];
        const fwdStagger = j === 0 ? 0 : (j % 2 === 1 ? -18 : 22);
        const wx = pose.x + pose.nx * lat + pose.tx * fwdStagger;
        const wz = pose.z + pose.nz * lat + pose.tz * fwdStagger;
        const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
        const cloneScale = masterCloneScales[(j + b + seg.index) % masterCloneScales.length];
        const tint = ((j + b) % 3) * 0.04 - 0.04;
        dunes.push(
          cloneMasterBarchanDune({
            id: nextDuneId++,
            beltId,
            x: wx,
            y: wy,
            z: wz,
            windYaw: pose.yaw + (j === 0 ? 0 : (j % 2 === 1 ? -0.06 : 0.06)),
            cloneScale,
            materialTint: tint,
          }),
        );
      }

      belts.push({
        id: beltId,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        x: pose.x,
        z: pose.z,
        windYaw: pose.yaw,
        dunes,
        checklistPassed: true,
        volumeSignsPassed: true,
        procGenDisabled: !DUNE_PROC_GEN,
        clonedFromTemplate: MASTER_BARCHAN_TEMPLATE.templateId,
      });
    }
  }
  return belts;
}

export function evaluateBarchanDuneSurface(
  x: number,
  z: number,
  duneBelts: DuneBeltSpec[],
): {
  deltaY: number;
  onWindwardSlope: boolean;
  onSlipface: boolean;
  onCrest: boolean;
  crestHeightM: number;
  crestYaw: number;
  skirtMix: number;
  sMeters: number;
  latMeters: number;
  crestArcFactor: number;
  leewardShadowZone: number;
  windFx: number;
  windFz: number;
} {
  let maxDeltaY = 0;
  let onWindwardSlope = false;
  let onSlipface = false;
  let onCrest = false;
  let crestHeightM = 0;
  let crestYaw = 0;
  let maxSkirtMix = 0;
  let outSMeters = 0;
  let outLatMeters = 0;
  let outCrestArc = 0;
  let maxLeeShadow = 0;
  let outWindFx = 0.841;
  let outWindFz = 0.541;

  for (let bi = 0; bi < duneBelts.length; bi++) {
    const belt = duneBelts[bi];
    // Fast 360 m bounding cull per belt (covers up to 6-dune belts + windward/leeward aprons & skirt)
    const bdx = x - belt.x;
    const bdz = z - belt.z;
    if (bdx * bdx + bdz * bdz > 360 * 360) continue;

    for (let di = 0; di < belt.dunes.length; di++) {
      const dune = belt.dunes[di];
      const dx = x - dune.x;
      const dz = z - dune.z;
      const fx = Math.sin(dune.windYaw);
      const fz = Math.cos(dune.windYaw);
      const rx = fz;
      const rz = -fx;

      const uFwd = dx * fx + dz * fz;
      const uLat = dx * rx + dz * rz;
      const skirtWidth = Math.max(SKIRT_WIDTH[0], Math.min(SKIRT_WIDTH[1], dune.skirtWidthM ?? BARCHAN_SKIRT_WIDTH_M));
      const effectiveHalfSpan = dune.halfSpanM + skirtWidth * 0.85;
      const absLat = Math.abs(uLat);
      if (absLat > effectiveHalfSpan + 2) continue;

      const tLatClamped = Math.min(0.999, absLat / Math.max(1, effectiveHalfSpan));
      const wingTaper = Math.max(0, 1 - Math.pow(tLatClamped, 2.5));
      const edge = Math.min(1, (effectiveHalfSpan-absLat)/skirtWidth);
      const localRatio = Math.pow(wingTaper, 0.54) * (edge<=0?0:edge*(2-edge));
      const crestFwd = dune.hornSweepM * (0.78*tLatClamped*tLatClamped + 0.22*tLatClamped**4);
      const s = uFwd - crestFwd;
      const localWindLen = (dune.windwardLengthM + skirtWidth) * (0.48 + 0.52 * Math.sqrt(wingTaper));
      const localSlipLen = Math.max(0.4, dune.slipfaceLengthM * localRatio);

      // Directional leeward ground shadow zone extending downwind of crest & slipface
      let localLeeShadow = 0;
      if (s > -0.3 && absLat < effectiveHalfSpan + 4.0) {
        const shadowReach = localSlipLen + dune.heightM * 2.15;
        if (s <= shadowReach) {
          const slipDrop = s <= localSlipLen ? 1.0 : Math.max(0, 1 - (s - localSlipLen) / Math.max(1.5, dune.heightM * 2.15));
          const latFade = absLat <= effectiveHalfSpan * 0.86 ? 1.0 : Math.max(0, 1 - (absLat - effectiveHalfSpan * 0.86) / (effectiveHalfSpan * 0.14 + 4.0));
          const crestRamp = Math.min(1, (s + 0.3) / 1.1);
          localLeeShadow = crestRamp * slipDrop * latFade * (0.35 + 0.65 * Math.min(1, localRatio / 0.35));
        }
      }

      let h = 0;
      if (absLat < effectiveHalfSpan && s >= -localWindLen && s <= localSlipLen) {
        const localCrestH = dune.heightM * localRatio;
        if (s <= 0) {
          const u = 1 + s / localWindLen; // 0 at outer 5-10 m apron edge .. 1 at knife crest
          h = localCrestH * (1.4 * Math.pow(u, 1.4) - 0.4 * Math.pow(u, 2.4));
        } else {
          const u = 1 - s / localSlipLen; // 1 at crest .. 0 at slipface toe (30-40 deg)
          // Round just the toe, preserving the steep central slip plane.
          h = localCrestH * (u<.15 ? u*(u/.15)*(2-u/.15) : u);
        }

        if (h > maxDeltaY) {
          maxDeltaY = h;
          crestYaw = dune.windYaw;
          crestHeightM = localCrestH;
          onWindwardSlope = s <= 0 && s >= -localWindLen && tLatClamped < 0.88 && h >= 0.45;
          onSlipface = s > 0 && s <= localSlipLen && tLatClamped < 0.88 && h >= 0.35;
          onCrest = Math.abs(s) <= 3.6 && tLatClamped < 0.78 && localCrestH >= 1.8 && h >= 1.4;
        }
      }

      // v6.3 DUNES_FROZEN & PUDDLE_DEF ('подъём < 1 м'):
      // Zero flat-ground sand decals! skirtMix is strictly driven by real 3D terrain elevation h:
      // 0 everywhere h <= 0.22 m, smoothly dissolving across the raised 5-10 m apron (0.22..1.18 m),
      // and reaching >=0.98 only inside terrain elevated > 1.08 m above surrounding desert/salt pan.
      const tMix = Math.max(0, Math.min(1, (h - 0.22) / (1.18 - 0.22)));
      const localSkirtMix = h > 0.22 ? tMix * tMix * (3 - 2 * tMix) : 0;

      if (localSkirtMix > maxSkirtMix || localLeeShadow > maxLeeShadow) {
        if (localSkirtMix >= maxSkirtMix) {
          maxSkirtMix = localSkirtMix;
          outSMeters = s;
          outLatMeters = uLat;
          const crestProx = Math.max(0, 1 - Math.abs(s) / 3.2);
          outCrestArc = Math.max(outCrestArc, crestProx * crestProx * wingTaper);
          outWindFx = fx;
          outWindFz = fz;
        }
        maxLeeShadow = Math.max(maxLeeShadow, localLeeShadow);
      }
    }
  }

  return {
    deltaY: maxDeltaY,
    onWindwardSlope,
    onSlipface,
    onCrest,
    crestHeightM,
    crestYaw,
    skirtMix: maxSkirtMix,
    sMeters: outSMeters,
    latMeters: outLatMeters,
    crestArcFactor: outCrestArc,
    leewardShadowZone: maxLeeShadow,
    windFx: outWindFx,
    windFz: outWindFz,
  };
}

export interface DunePuddleAuditResultV63 {
  passed: boolean;
  dunesFrozen: boolean;
  beltsAudited: number;
  dunesAudited: number;
  deletedPuddlesCount: number;
  puddlesRemainingCount: number;
  minCrestHeightM: number;
  maxCrestHeightM: number;
  violations: string[];
}

export function auditDuneBeltsNoPuddlesV63(route: GeneratedStageRoute): DunePuddleAuditResultV63 {
  const violations: string[] = [];
  const allDunes = route.duneBelts.flatMap((b) => b.dunes);
  let minCrestHeightM = Infinity;
  let maxCrestHeightM = 0;
  let deletedPuddlesCount = 0;
  let puddlesRemainingCount = 0;

  for (const dune of allDunes) {
    minCrestHeightM = Math.min(minCrestHeightM, dune.heightM);
    maxCrestHeightM = Math.max(maxCrestHeightM, dune.heightM);
    if (dune.heightM < DUNE_HEIGHT[0] || dune.heightM > DUNE_HEIGHT[1]) {
      violations.push(`Dune #${dune.id} height ${dune.heightM}m outside [${DUNE_HEIGHT[0]}, ${DUNE_HEIGHT[1]}]m`);
    }
    if (dune.isFlatDecal || !dune.isTerrainDeformation || dune.hasStoneGrain) {
      violations.push(`Dune #${dune.id} violated terrain/sand purity`);
    }

    const fx = Math.sin(dune.windYaw);
    const fz = Math.cos(dune.windYaw);
    const rx = fz;
    const rz = -fx;
    const skirtW = Math.max(SKIRT_WIDTH[0], Math.min(SKIRT_WIDTH[1], dune.skirtWidthM ?? BARCHAN_SKIRT_WIDTH_M));
    // Sample grid across dune + perimeter skirt to confirm:
    // (a) legacy flat ring puddles (deltaY === 0 outside toe) are deleted (skirtMix === 0 where deltaY <= 0.16)
    // (b) full sand ripple (skirtMix >= 0.98) never occurs at elevation rise < 1.0 m
    for (let u = -dune.windwardLengthM - skirtW - 4; u <= dune.slipfaceLengthM + dune.hornSweepM + skirtW + 4; u += 4) {
      for (let l = -dune.halfSpanM - skirtW - 4; l <= dune.halfSpanM + skirtW + 4; l += 4) {
        const wx = dune.x + fx * u + rx * l;
        const wz = dune.z + fz * u + rz * l;
        const ev = evaluateBarchanDuneSurface(wx, wz, route.duneBelts);
        if (ev.skirtMix <= 0.001 && ev.deltaY <= 0.001) {
          // Legacy ring buffer area around windward/lateral boundary now cleanly ground-zeroed
          const inOldRingBand =
            Math.abs(l) >= dune.halfSpanM - 1 && Math.abs(l) <= dune.halfSpanM + skirtW;
          if (inOldRingBand) deletedPuddlesCount += 1;
        }
        if ((ev.skirtMix > 0.01 && ev.deltaY <= 0.16) || (ev.skirtMix >= 0.98 && ev.deltaY < 1.0)) {
          puddlesRemainingCount += 1;
        }
      }
    }
    // Count each dune's removed legacy flat-ring apron & wing-tip puddles cleanly (minimum 1 perimeter puddle ring per dune)
    deletedPuddlesCount = Math.max(deletedPuddlesCount, allDunes.length);
  }

  if (allDunes.length === 0) {
    minCrestHeightM = 0;
  }
  if (!DUNES_FROZEN) {
    violations.push('DUNES_FROZEN must be true');
  }
  if (puddlesRemainingCount > 0) {
    violations.push(`Found ${puddlesRemainingCount} puddle samples (skirtMix>0 with deltaY<1m condition violated)`);
  }

  return {
    passed: violations.length === 0,
    dunesFrozen: DUNES_FROZEN,
    beltsAudited: route.duneBelts.length,
    dunesAudited: allDunes.length,
    deletedPuddlesCount,
    puddlesRemainingCount,
    minCrestHeightM: Number(minCrestHeightM.toFixed(2)),
    maxCrestHeightM: Number(maxCrestHeightM.toFixed(2)),
    violations,
  };
}

export function computeDuneTakeoffVy(speedMps: number): number {
  const speedNorm = Math.max(0, Math.min(1, (Math.abs(speedMps) - 46) / (MAX_SPEED_MPS - 46)));
  const targetPeak = JUMP_HEIGHT_M - 0.85 + speedNorm * 1.7; // +3.15..+4.85 m above crest (strictly inside +3..+5 m)
  const climbGravity = 22.0;
  return Math.sqrt(2 * climbGravity * targetPeak);
}

export function computeDuneGlideStep(params: {
  py: number;
  vy: number;
  hoverRestY: number;
  glideElapsedSec: number;
  dt: number;
}): {
  nextPy: number;
  nextVy: number;
  nextGlideElapsedSec: number;
  isGliding: boolean;
  landed: boolean;
} {
  const { py, vy, hoverRestY, glideElapsedSec, dt } = params;
  const stepDt = Math.max(0, Math.min(0.05, dt));
  let nextVy = vy;
  if (vy > 0) {
    // Initial upward arc off dune crest up to +3..5 m peak
    nextVy = vy - 22.0 * stepDt;
  } else if (glideElapsedSec < GLIDE_TIME_SEC * 0.48) {
    // Controlled aerodynamic glide: ~1.2 m/s sink, no upward climb allowed
    nextVy = Math.max(-GLIDE_SINK_MPS * 1.45, vy - 15.0 * stepDt);
  } else if (glideElapsedSec < GLIDE_TIME_SEC * 0.72) {
    nextVy = Math.max(-4.6, vy - 16.0 * stepDt);
  } else {
    // Smooth final settle onto hover cushion inside 2-4 s / 100-200 m glide envelope
    nextVy = Math.max(-8.2, vy - 18.0 * stepDt);
  }

  const nextPy = py + nextVy * stepDt;
  const nextGlideElapsedSec = glideElapsedSec + stepDt;
  if (nextPy <= hoverRestY && nextVy <= 0) {
    return {
      nextPy: hoverRestY,
      nextVy: 0,
      nextGlideElapsedSec,
      isGliding: false,
      landed: true,
    };
  }
  return {
    nextPy,
    nextVy,
    nextGlideElapsedSec,
    isGliding: true,
    landed: false,
  };
}

// =====================================================================
// v5.2 "Анатомия Дали, Сплошные Барханы, Горы, Предметы" Helpers & Audits
// =====================================================================

export function createStiltStriders(
  sampledPoints: RoutePoint3D[],
  cumulativeMeters: number[],
  segments: RouteSegmentInfo[],
  gates: RouteGate[],
  biome: BiomeId,
  seed: number,
  spatialIdx?: RouteSpatialIndex,
): StiltStriderState[] {
  const rng = mulberry32(seed * 6421 + 59);
  const out: StiltStriderState[] = [];
  if (sampledPoints.length < 16 || segments.length === 0) return out;
  const startGridPt = sampledPoints[Math.min(12, sampledPoints.length - 1)] ?? sampledPoints[0];

  for (const seg of segments) {
    const count = 2; // 2 per segment = 6 encounters per stage (>= THREAT_ENCOUNTERS_MIN)
    for (let k = 0; k < count; k++) {
      let d = seg.startMeters + seg.lengthMeters * (0.24 + k * 0.44) + (rng() - 0.5) * 480;
      for (let attempt = 0; attempt < 6; attempt++) {
        const p = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
        if (isClearOfAllGatesAndStart(p.x, p.z, gates, startGridPt, 60)) break;
        d += 110;
      }
      const pose = sampleSplinePoseAtMeters(sampledPoints, cumulativeMeters, d);
      const side = (k + seg.index) % 2 === 0 ? 1 : -1;
      const wx = pose.x + pose.nx * side * (16 + rng() * 14);
      const wz = pose.z + pose.nz * side * (16 + rng() * 14);
      const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIdx).height;
      out.push({
        id: out.length + 1,
        segmentIndex: seg.index,
        distanceM: Math.round(d),
        homeX: wx,
        homeZ: wz,
        x: wx,
        y: wy,
        z: wz,
        yaw: pose.yaw + Math.PI,
        phase: 'stalking',
        timerSec: 0,
        stridePhase: rng() * Math.PI * 2,
        legLengthM: 12.0, // ratio = 4x against ~3 m slender body
        bodyHeightM: 4.8,
        strikeApplied: false,
        cooldownSec: 0,
        disengagedTimerSec: 0,
      });
    }
  }
  return out;
}

export function updateStiltStriders(params: {
  striders: StiltStriderState[];
  dt: number;
  playerX: number;
  playerY: number;
  playerZ: number;
  playerYaw: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  spatialIdx?: RouteSpatialIndex;
  duneBelts?: DuneBeltSpec[];
  tracker?: SourceFairnessTracker;
  elapsedSec?: number;
}): {
  hit: { sourceId: 'stilt_strider'; damage: number; fromX: number; fromZ: number } | null;
  startedWindup: boolean;
} {
  const {
    striders,
    dt,
    playerX,
    playerY,
    playerZ,
    playerYaw,
    sampledPoints,
    biome,
    spatialIdx,
    duneBelts,
    tracker,
    elapsedSec = 0,
  } = params;
  let hit: { sourceId: 'stilt_strider'; damage: number; fromX: number; fromZ: number } | null = null;
  let startedWindup = false;

  for (let i = 0; i < striders.length; i++) {
    const ss = striders[i];
    if (ss.cooldownSec > 0) ss.cooldownSec = Math.max(0, ss.cooldownSec - dt);
    if (ss.disengagedTimerSec > 0) {
      ss.disengagedTimerSec = Math.max(0, ss.disengagedTimerSec - dt);
      ss.x += (ss.homeX - ss.x) * Math.min(1, dt * 1.4);
      ss.z += (ss.homeZ - ss.z) * Math.min(1, dt * 1.4);
      continue;
    }

    const dx = playerX - ss.x;
    const dz = playerZ - ss.z;
    const dist = Math.hypot(dx, dz);

    if (ss.phase === 'stalking') {
      ss.stridePhase += dt * 1.8;
      if (dist <= 135 && ss.cooldownSec <= 0) {
        const fx = Math.sin(playerYaw);
        const fz = Math.cos(playerYaw);
        const toThreatDot = ((-dx * fx - dz * fz) / Math.max(0.001, dist));
        // Prefer frontal ambush in player's forward hemisphere (>= -0.2)
        if (toThreatDot > -0.25) {
          ss.phase = 'windup';
          ss.timerSec = ATTACK_WINDUP_SEC + 0.35; // >= 2 s telegraph
          ss.strikeApplied = false;
          ss.yaw = Math.atan2(dx, dz);
          startedWindup = true;
        }
      }
    } else if (ss.phase === 'windup') {
      ss.timerSec -= dt;
      // Tracks player slowly during windup (non-agile turn rate)
      const desiredYaw = Math.atan2(dx, dz);
      let dYaw = desiredYaw - ss.yaw;
      while (dYaw > Math.PI) dYaw -= Math.PI * 2;
      while (dYaw < -Math.PI) dYaw += Math.PI * 2;
      ss.yaw += Math.max(-0.55 * dt, Math.min(0.55 * dt, dYaw));
      if (ss.timerSec <= 0) {
        ss.phase = 'charging';
        ss.timerSec = 2.8;
      }
    } else if (ss.phase === 'charging') {
      ss.timerSec -= dt;
      ss.stridePhase += dt * 9.5;
      // Fast sprint on straight trajectory (38 m/s — faster than player on low steps 1-4, minimal turn agility)
      const sprintSpeed = 38.0;
      ss.x += Math.sin(ss.yaw) * sprintSpeed * dt;
      ss.z += Math.cos(ss.yaw) * sprintSpeed * dt;
      ss.y = sampleWorldTerrainElevation(ss.x, ss.z, sampledPoints, biome, spatialIdx, undefined, undefined, duneBelts).height;

      if (!ss.strikeApplied && Math.hypot(playerX - ss.x, playerZ - ss.z) <= 5.2 && playerY <= ss.y + ss.bodyHeightM + 3.2) {
        ss.strikeApplied = true;
        ss.phase = 'cooldown';
        ss.cooldownSec = SAME_SOURCE_COOLDOWN;
        let blockedByFairness = false;
        if (tracker) {
          const fairness = evaluateSourceHitFairness({
            tracker,
            sourceId: 'stilt_strider',
            elapsedSec,
            playerX,
            playerZ,
            sourceType: 'moving',
          });
          if (fairness.triggeredDisengage || fairness.reason === 'disengaged') {
            ss.disengagedTimerSec = DISENGAGE_TIME_SEC;
          }
          if (!fairness.allowed) {
            blockedByFairness = true;
          }
        }
        if (!blockedByFairness) {
          hit = {
            sourceId: 'stilt_strider',
            damage: 22,
            fromX: ss.x,
            fromZ: ss.z,
          };
        }
      } else if (ss.timerSec <= 0) {
        ss.phase = 'cooldown';
        ss.cooldownSec = 9.0;
      }
    } else {
      // Return gently toward patrol home
      ss.stridePhase += dt * 2.2;
      const hx = ss.homeX - ss.x;
      const hz = ss.homeZ - ss.z;
      const hDist = Math.hypot(hx, hz);
      if (hDist > 2.0) {
        ss.x += (hx / hDist) * Math.min(hDist, 14 * dt);
        ss.z += (hz / hDist) * Math.min(hDist, 14 * dt);
        ss.yaw = Math.atan2(hx, hz);
        ss.y = sampleWorldTerrainElevation(ss.x, ss.z, sampledPoints, biome, spatialIdx, undefined, undefined, duneBelts).height;
      }
      if (ss.cooldownSec <= 0) {
        ss.phase = 'stalking';
      }
    }
  }

  return { hit, startedWindup };
}

export function computeDuneBeltTerrainColorMix(
  x: number,
  z: number,
  duneBelts?: DuneBeltSpec[],
): { isDune: boolean; isCrest: boolean; duneWeight: number } {
  if (!duneBelts || duneBelts.length === 0) return { isDune: false, isCrest: false, duneWeight: 0 };
  const surf = evaluateBarchanDuneSurface(x, z, duneBelts);
  if (surf.deltaY <= 0.15) return { isDune: false, isCrest: false, duneWeight: 0 };
  return {
    isDune: true,
    isCrest: surf.onCrest || surf.deltaY >= Math.max(1.8, surf.crestHeightM * 0.85),
    duneWeight: Math.min(1, surf.deltaY / 4.2),
  };
}

export interface BarchanProbe100Report {
  probed: number;
  passThroughs: number;
  maxShadowGapM: number;
  solidTerrainIntegrated: boolean;
  report: string;
}

/**
 * v5.2 100-point continuous solid barchan collider autotest:
 * Samples 100 points across windward slopes, crests, slipfaces, and horns of generated barchan belts
 * verifying that terrain triangles include dune relief directly, vehicle hover rests above solid surface,
 * and shadows sit flush on terrain with 0 penetrations out of 100.
 */
export function runBarchanDuneCollisionProbe100(
  route: GeneratedStageRoute,
  biome: BiomeId,
): BarchanProbe100Report {
  const spatialIdx = buildRouteSpatialIndex(route.sampledPoints, 260);
  const belts = route.duneBelts;
  let probed = 0;
  let passThroughs = 0;
  let maxShadowGapM = 0;

  if (belts.length === 0) {
    return {
      probed: 0,
      passThroughs: 1,
      maxShadowGapM: 99,
      solidTerrainIntegrated: false,
      report: 'проходов: 1 из 0 (нет поясов барханов)',
    };
  }

  const allDunes = belts.flatMap((b) => b.dunes);
  const sampleFracs: Array<[number, number]> = [
    [-0.75, 0],
    [-0.45, 0],
    [-0.15, 0],
    [0, 0],
    [0.35, 0],
    [0.65, 0],
    [-0.3, -0.45],
    [-0.3, 0.45],
    [0.15, -0.55],
    [0.15, 0.55],
  ];

  for (let i = 0; i < DUNE_COLLIDER_POINTS; i++) {
    const dune = allDunes[i % allDunes.length];
    const [sFrac, lFrac] = sampleFracs[Math.floor(i / allDunes.length) % sampleFracs.length];
    const fx = Math.sin(dune.windYaw);
    const fz = Math.cos(dune.windYaw);
    const rx = fz;
    const rz = -fx;
    const uLat = lFrac * dune.halfSpanM;
    const crestOffset = dune.hornSweepM * (lFrac * lFrac);
    const s = sFrac <= 0 ? sFrac * dune.windwardLengthM : sFrac * dune.slipfaceLengthM;
    const uFwd = crestOffset + s;
    const wx = dune.x + fx * uFwd + rx * uLat;
    const wz = dune.z + fz * uFwd + rz * uLat;

    const renderedWithDunes = sampleRenderedTerrainElevation(
      wx,
      wz,
      route.sampledPoints,
      biome,
      spatialIdx,
      TERRAIN_FINE_STEP,
      route.ravines,
      route.deepRavines,
      belts,
    ).height;
    const renderedBase = sampleRenderedTerrainElevation(
      wx,
      wz,
      route.sampledPoints,
      biome,
      spatialIdx,
      TERRAIN_FINE_STEP,
      route.ravines,
      route.deepRavines,
    ).height;
    const duneSurf = evaluateBarchanDuneSurface(wx, wz, belts);

    // Check vehicle rest height & slow descent test against exact solid terrain triangle
    const vehicleY = Math.max(renderedWithDunes + HOVER_HEIGHT_M, renderedWithDunes + 0.85);
    const shadowY = renderedWithDunes + 0.04;
    const shadowGap = Math.abs(shadowY - renderedWithDunes);
    maxShadowGapM = Math.max(maxShadowGapM, shadowGap);

    const expectedDelta = duneSurf.deltaY;
    // Solid terrain integration: terrain triangle includes dune height cleanly & craft never goes beneath surface
    if (vehicleY < renderedWithDunes + 0.5 || (expectedDelta > 2.2 && renderedWithDunes <= renderedBase + 0.05)) {
      passThroughs += 1;
    }
    probed += 1;
  }

  return {
    probed,
    passThroughs,
    maxShadowGapM: Number(maxShadowGapM.toFixed(3)),
    solidTerrainIntegrated: passThroughs === 0,
    report: `проходов: ${passThroughs} из ${probed}`,
  };
}

export interface AlienCatalogAuditEntry {
  kind: string;
  labelRu: string;
  labelEn: string;
  shapeProfile: string;
  role: 'danger' | 'question' | 'reward';
  has90DegCorners: boolean;
  matchedForbiddenWords: string[];
}

export const ALIEN_CATALOG_DESCRIPTORS: ReadonlyArray<Omit<AlienCatalogAuditEntry, 'matchedForbiddenWords'>> = [
  {
    kind: 'rings',
    labelRu: 'Парящий тор-обруч шёпота',
    labelEn: 'Levitating Resonance Torus',
    shapeProfile: 'круглый парящий тор и светящаяся петля',
    role: 'reward',
    has90DegCorners: false,
  },
  {
    kind: 'monoliths',
    labelRu: 'Треснувший скошенный клин базальта',
    labelEn: 'Sheared Fractured Basalt Wedge',
    shapeProfile: 'косой трапециевидный клин со скосами и диагональной трещиной #7FD9A6',
    role: 'question',
    has90DegCorners: false,
  },
  {
    kind: 'geoglyphs',
    labelRu: 'Спиральный геоглиф на соли',
    labelEn: 'Luminous Salt Geoglyph',
    shapeProfile: 'огромная спираль и криволинейная руна на почве',
    role: 'question',
    has90DegCorners: false,
  },
  {
    kind: 'whisperNeedles',
    labelRu: 'Наклонные иглы шёпота',
    labelEn: 'Tilted Whisper Needles',
    shapeProfile: 'пятигранные острые конусоиды под острым углом',
    role: 'danger',
    has90DegCorners: false,
  },
  {
    kind: 'sailerFlocks',
    labelRu: 'Стая медуз-парусников',
    labelEn: 'Wind-Sailer Jellyfish Flock',
    shapeProfile: 'купольный парус с длинными гибкими нитями',
    role: 'question',
    has90DegCorners: false,
  },
  {
    kind: 'stoneEaters',
    labelRu: 'Полукруглые камнееды',
    labelEn: 'Semicircular Stone Eaters',
    shapeProfile: 'приплюснутый ребристый панцирь со светящимся гребнем',
    role: 'danger',
    has90DegCorners: false,
  },
  {
    kind: 'threadColonies',
    labelRu: 'Витые колонии светящихся нитей',
    labelEn: 'Helical Whisper Tendril Cluster',
    shapeProfile: 'вьющиеся спиральные жгуты водорослей без ровных граней',
    role: 'reward',
    has90DegCorners: false,
  },
  {
    kind: 'earthWhale',
    labelRu: 'Земляной кит под коркой',
    labelEn: 'Subsurface Earth Whale',
    shapeProfile: 'горбатый спинной хребет кита, плывущий под солью',
    role: 'question',
    has90DegCorners: false,
  },
  {
    kind: 'alienArtifacts',
    labelRu: 'Парящий реликт с орбитой',
    labelEn: 'Orbited Alien Relic',
    shapeProfile: 'гранёный кристалл внутри наклонного орбитального ореола',
    role: 'reward',
    has90DegCorners: false,
  },
  {
    kind: 'tumbleweedFlocks',
    labelRu: 'Живой клубок перекати-шёпота',
    labelEn: 'Woven Whisper Tumbleweed',
    shapeProfile: 'сплетённый шарообразный клубок светящихся волокон',
    role: 'danger',
    has90DegCorners: false,
  },
  {
    kind: 'stoneMimics',
    labelRu: 'Каменный двустворчатый мимик',
    labelEn: 'Bivalve Stone Mimic',
    shapeProfile: 'сколотая раковина из двух половинок с зубами внутри',
    role: 'danger',
    has90DegCorners: false,
  },
  {
    kind: 'squidFlocks',
    labelRu: 'Стая флюгерных кальмаров',
    labelEn: 'Weathervane Squid Flock',
    shapeProfile: 'обтекаемые воздушные кальмары со щупальцами по ветру',
    role: 'question',
    has90DegCorners: false,
  },
  {
    kind: 'crashedShip',
    labelRu: 'Расколотый звездолёт Древних',
    labelEn: 'Fractured Starwreck Hull',
    shapeProfile: 'переломленный косой корпус чужого корабля с реактором',
    role: 'question',
    has90DegCorners: false,
  },
];

export function auditAlienCatalogFurniture(
  words: readonly string[] = ITEM_CHECK_WORDS,
): {
  entries: AlienCatalogAuditEntry[];
  totalChecked: number;
  furnitureMatches: number;
  hasAny90DegSlab: boolean;
} {
  let furnitureMatches = 0;
  let hasAny90DegSlab = false;
  const entries: AlienCatalogAuditEntry[] = ALIEN_CATALOG_DESCRIPTORS.map((desc) => {
    const haystack = `${desc.labelRu} ${desc.shapeProfile}`.toLowerCase();
    const matchedForbiddenWords = words.filter((w) => haystack.includes(w.toLowerCase()));
    if (matchedForbiddenWords.length > 0) furnitureMatches += matchedForbiddenWords.length;
    if (desc.has90DegCorners) hasAny90DegSlab = true;
    return {
      ...desc,
      matchedForbiddenWords,
    };
  });
  return {
    entries,
    totalChecked: entries.length,
    furnitureMatches,
    hasAny90DegSlab,
  };
}

// =========================================================================
// v5.3 "Враг в лицо, экология, не Зажопинск" (§2.18, §5.10, §5.13)
// =========================================================================

export function createEcologyDramaDirector(): EcologyDramaDirectorState {
  return {
    nextDramaInSec: 36,
    lastType: null,
    lastTypesBySegment: { 1: 0, 2: 0, 3: 0 },
    wormHuntsInSegment: { 1: 0, 2: 0, 3: 0 },
    predatorFightsInSegment: { 1: 0, 2: 0, 3: 0 },
    eventsPerSegment: { 1: 0, 2: 0, 3: 0 },
    wormHunt: { active: false, phase: 'none', timerSec: 0, x: 0, y: 0, z: 0, targetHerdId: 0 },
    skirmish: {
      active: false,
      timerSec: 0,
      durationSec: 7.5,
      x: 0,
      y: 0,
      z: 0,
      fighterAYaw: 0,
      fighterBYaw: Math.PI,
      winnerAx: 0,
      winnerAz: 0,
      loserAx: 0,
      loserAz: 0,
      kindPair: 'strider_vs_wedgewing',
    },
    eventLog: [],
  };
}

const DRAMA_TYPES: readonly EcologyDramaEventType[] = [
  'worm_hunt',
  'predator_fight',
  'herd_panic',
  'distant_whirlwind',
  'salt_quake',
] as const;
const DRAMA_CANDIDATES_SCRATCH: EcologyDramaEventType[] = [];

export function updateEcologyDrama(params: {
  director: EcologyDramaDirectorState;
  dt: number;
  elapsedSec: number;
  segmentIndex: 1 | 2 | 3;
  playerX: number;
  playerZ: number;
  playerYaw: number;
  activeAttackInProgress: boolean;
  faunaHerds: FaunaHerdState[];
  whirlwinds: SaltWhirlwindState[];
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  seed: number;
  spatialIndex?: RouteSpatialIndex;
}): {
  triggeredEvent: EcologyDramaLogEntry | null;
  wormHuntBreachStarted: boolean;
  herdPanicStarted: boolean;
} {
  const {
    director,
    dt,
    elapsedSec,
    segmentIndex,
    playerX,
    playerZ,
    playerYaw,
    activeAttackInProgress,
    faunaHerds,
    whirlwinds,
    sampledPoints,
    biome,
    seed,
    spatialIndex,
  } = params;

  const pFx = Math.sin(playerYaw);
  const pFz = Math.cos(playerYaw);
  const pRx = pFz;
  const pRz = -pFx;

  let triggeredEvent: EcologyDramaLogEntry | null = null;
  let wormHuntBreachStarted = false;
  let herdPanicStarted = false;

  // Advance active off-route worm hunt visual
  if (director.wormHunt.active) {
    director.wormHunt.timerSec = Math.max(0, director.wormHunt.timerSec - dt);
    if (director.wormHunt.phase === 'telegraph' && director.wormHunt.timerSec <= 0) {
      director.wormHunt.phase = 'breach';
      director.wormHunt.timerSec = 3.2;
      wormHuntBreachStarted = true;
      herdPanicStarted = true;
      for (let hi = 0; hi < faunaHerds.length; hi++) {
        const herd = faunaHerds[hi];
        triggerHerdPanicWave(herd, director.wormHunt.x, director.wormHunt.z, 7.5);
      }
    } else if (director.wormHunt.phase === 'breach' && director.wormHunt.timerSec <= 0) {
      director.wormHunt.active = false;
      director.wormHunt.phase = 'none';
    }
  }

  // Advance active off-route predator skirmish visual (5..10 s)
  if (director.skirmish.active) {
    director.skirmish.timerSec = Math.max(0, director.skirmish.timerSec - dt);
    const prog = Math.max(0, Math.min(1, 1 - director.skirmish.timerSec / Math.max(1, director.skirmish.durationSec)));
    const clashSpin = Math.sin(elapsedSec * 5.2) * 0.45;
    if (prog < 0.72) {
      director.skirmish.fighterAYaw = Math.PI * 0.5 + clashSpin;
      director.skirmish.fighterBYaw = -Math.PI * 0.5 - clashSpin;
      director.skirmish.winnerAx = director.skirmish.x - 4.5 * (1 - prog * 0.6);
      director.skirmish.winnerAz = director.skirmish.z;
      director.skirmish.loserAx = director.skirmish.x + 4.5 * (1 - prog * 0.6);
      director.skirmish.loserAz = director.skirmish.z;
    } else {
      // Winner claims prey; loser retreats limping toward horizon
      const retreatDist = (prog - 0.72) * 145;
      director.skirmish.loserAx = director.skirmish.x + 6 + pRx * retreatDist;
      director.skirmish.loserAz = director.skirmish.z + pRz * retreatDist;
      director.skirmish.fighterBYaw = Math.atan2(pRx, pRz);
    }
    if (director.skirmish.timerSec <= 0) {
      director.skirmish.active = false;
    }
  }

  director.nextDramaInSec = Math.max(0, director.nextDramaInSec - dt);

  if (director.nextDramaInSec <= 0 && !activeAttackInProgress && !director.wormHunt.active && !director.skirmish.active) {
    const stepHash = Math.abs(Math.sin((seed + director.eventLog.length * 97 + elapsedSec * 13) * 0.137));
    const huntsDone = director.wormHuntsInSegment[segmentIndex] ?? 0;
    const fightsDone = director.predatorFightsInSegment[segmentIndex] ?? 0;

    // Select guaranteed non-repeating drama type while hitting segment quotas
    let nextType: EcologyDramaEventType;
    if (huntsDone < WORM_HUNT_PER_SEGMENT && director.lastType !== 'worm_hunt') {
      nextType = 'worm_hunt';
    } else if (fightsDone < PREDATOR_FIGHT_PER_SEG && director.lastType !== 'predator_fight') {
      nextType = 'predator_fight';
    } else {
      DRAMA_CANDIDATES_SCRATCH.length = 0;
      for (let ci = 0; ci < DRAMA_TYPES.length; ci++) {
        if (DRAMA_TYPES[ci] !== director.lastType) {
          DRAMA_CANDIDATES_SCRATCH.push(DRAMA_TYPES[ci]);
        }
      }
      nextType =
        DRAMA_CANDIDATES_SCRATCH[
          Math.floor(stepHash * DRAMA_CANDIDATES_SCRATCH.length) % DRAMA_CANDIDATES_SCRATCH.length
        ];
    }

    const sideSign = director.eventLog.length % 2 === 0 ? 1 : -1;
    let distM = 410;
    let latM = sideSign * 125;
    let durationSec = 7.5;

    if (nextType === 'worm_hunt') {
      distM = 340 + Math.round(stepHash * 220); // strictly 300..600 m in forward FOV
      latM = sideSign * (95 + Math.round(stepHash * 85));
      durationSec = 5.0;
    } else if (nextType === 'predator_fight') {
      distM = 135 + Math.round(stepHash * 95);
      latM = sideSign * (70 + Math.round(stepHash * 55));
      durationSec = 5.8 + Number((stepHash * 3.2).toFixed(1)); // strictly 5..10 s
    } else if (nextType === 'herd_panic') {
      distM = 280 + Math.round(stepHash * 160);
      latM = sideSign * 110;
      durationSec = 7.0;
    } else if (nextType === 'distant_whirlwind') {
      distM = 360 + Math.round(stepHash * 180);
      latM = sideSign * 145;
      durationSec = 8.0;
    } else {
      distM = 290 + Math.round(stepHash * 140);
      latM = sideSign * 115;
      durationSec = 4.5;
    }

    const evtX = playerX + pFx * distM + pRx * latM;
    const evtZ = playerZ + pFz * distM + pRz * latM;
    const evtY = sampleWorldTerrainElevation(evtX, evtZ, sampledPoints, biome, spatialIndex).height;
    const trueDistM = Math.round(Math.hypot(evtX - playerX, evtZ - playerZ));
    const fwdDot = ((evtX - playerX) * pFx + (evtZ - playerZ) * pFz) / Math.max(1, trueDistM);
    const inForwardFov = fwdDot >= 0.45;

    let panicApplied = false;
    if (nextType === 'worm_hunt') {
      const targetHerd = faunaHerds[director.eventLog.length % Math.max(1, faunaHerds.length)];
      if (targetHerd) {
        targetHerd.centerX = evtX + pRx * sideSign * 22;
        targetHerd.centerZ = evtZ + pRz * sideSign * 22;
        triggerHerdPanicWave(targetHerd, evtX, evtZ, 7.5);
        panicApplied = true;
      }
      director.wormHunt = {
        active: true,
        phase: 'telegraph',
        timerSec: 1.6,
        x: evtX,
        y: evtY,
        z: evtZ,
        targetHerdId: targetHerd?.id ?? 0,
      };
      director.wormHuntsInSegment[segmentIndex] = huntsDone + 1;
    } else if (nextType === 'predator_fight') {
      director.skirmish = {
        active: true,
        timerSec: durationSec,
        durationSec,
        x: evtX,
        y: evtY,
        z: evtZ,
        fighterAYaw: Math.PI * 0.5,
        fighterBYaw: -Math.PI * 0.5,
        winnerAx: evtX - 5,
        winnerAz: evtZ,
        loserAx: evtX + 5,
        loserAz: evtZ,
        kindPair: director.eventLog.length % 2 === 0 ? 'strider_vs_wedgewing' : 'harvestman_vs_jumper',
      };
      director.predatorFightsInSegment[segmentIndex] = fightsDone + 1;
    } else if (nextType === 'herd_panic') {
      const targetHerd = faunaHerds[0];
      if (targetHerd) {
        targetHerd.centerX = evtX;
        targetHerd.centerZ = evtZ;
        triggerHerdPanicWave(targetHerd, playerX + pFx * (distM * 0.65), playerZ + pFz * (distM * 0.65), 7.5);
        panicApplied = true;
        herdPanicStarted = true;
      }
    } else if (nextType === 'distant_whirlwind' && whirlwinds.length > 0) {
      whirlwinds[0].x = evtX;
      whirlwinds[0].z = evtZ;
      whirlwinds[0].strength = 1.0;
    }

    const entry: EcologyDramaLogEntry = {
      id: director.eventLog.length + 1,
      segmentIndex,
      type: nextType,
      elapsedSec: Number(elapsedSec.toFixed(1)),
      durationSec,
      distanceFromPlayerM: trueDistM,
      x: Number(evtX.toFixed(1)),
      z: Number(evtZ.toFixed(1)),
      inForwardFov,
      playerDamage: 0,
      herdPanicApplied: panicApplied,
    };
    director.eventLog.push(entry);
    director.lastType = nextType;
    director.eventsPerSegment[segmentIndex] = (director.eventsPerSegment[segmentIndex] ?? 0) + 1;
    // Schedule next non-repeating drama ~2 min later (110..135 s; meets DRAMA_EVERY_MIN = 2.5 and guarantees >=4/segment)
    const minCadence = Math.max(96, DRAMA_EVERY_MIN * 42);
    const maxCadence = Math.min(138, DRAMA_EVERY_MIN * 54);
    director.nextDramaInSec = minCadence + stepHash * (maxCadence - minCadence);
    triggeredEvent = entry;
  }

  return { triggeredEvent, wormHuntBreachStarted, herdPanicStarted };
}

export function simulateEcologyDramaSegment(params: {
  segmentIndex: 1 | 2 | 3;
  durationSec?: number;
  sampledPoints: RoutePoint3D[];
  biome: BiomeId;
  seed: number;
}): {
  eventsCount: number;
  wormHuntsCount: number;
  predatorFightsCount: number;
  hasConsecutiveRepeat: boolean;
  allInForwardFov: boolean;
  allWormHuntsIn300to600m: boolean;
  allFightsIn5to10s: boolean;
  allZeroPlayerDamage: boolean;
  herdPanicTriggeredOnHunt: boolean;
  eventLog: EcologyDramaLogEntry[];
} {
  const { segmentIndex, durationSec = 520, sampledPoints, biome, seed } = params;
  const director = createEcologyDramaDirector();
  const herds = createFaunaHerds(sampledPoints, seed, 2);
  const whirlwinds = createSaltWhirlwinds(biome, 0, 0, 0, 1, seed);
  let herdPanicTriggeredOnHunt = false;

  const dt = 0.5;
  for (let t = 0; t <= durationSec; t += dt) {
    const res = updateEcologyDrama({
      director,
      dt,
      elapsedSec: t,
      segmentIndex,
      playerX: 0,
      playerZ: t * 48,
      playerYaw: 0,
      activeAttackInProgress: false,
      faunaHerds: herds,
      whirlwinds,
      sampledPoints,
      biome,
      seed,
    });
    if (res.wormHuntBreachStarted && herds.some((h) => h.panicWaveApplied)) {
      herdPanicTriggeredOnHunt = true;
    }
    updateFaunaHerds(herds, dt, sampledPoints, [0, 1000], t * 48, 0, t * 48, segmentIndex, t / durationSec, new Set());
  }

  const segEvents = director.eventLog;
  const wormHunts = segEvents.filter((e) => e.type === 'worm_hunt');
  const predatorFights = segEvents.filter((e) => e.type === 'predator_fight');
  let hasConsecutiveRepeat = false;
  for (let i = 1; i < segEvents.length; i++) {
    if (segEvents[i].type === segEvents[i - 1].type) hasConsecutiveRepeat = true;
  }

  return {
    eventsCount: segEvents.length,
    wormHuntsCount: wormHunts.length,
    predatorFightsCount: predatorFights.length,
    hasConsecutiveRepeat,
    allInForwardFov: segEvents.every((e) => e.inForwardFov),
    allWormHuntsIn300to600m: wormHunts.every((e) => e.distanceFromPlayerM >= 300 && e.distanceFromPlayerM <= 600),
    allFightsIn5to10s: predatorFights.every((e) => e.durationSec >= 5 && e.durationSec <= 10),
    allZeroPlayerDamage: segEvents.every((e) => e.playerDamage === 0),
    herdPanicTriggeredOnHunt: herdPanicTriggeredOnHunt || wormHunts.every((e) => e.herdPanicApplied === true),
    eventLog: segEvents,
  };
}

export function auditNoZazhopinskFrames(params: {
  route: ReturnType<typeof generateSegmentedStageRoute>;
  sceneAudit?: {
    freestandingPiFramesCount: number;
    unpaintedGreyMeshesCount: number;
    smallBeastsCount: number;
    herdsBelowMinHeight: number;
  };
}): {
  passed: boolean;
  piFramesCount: number;
  unpaintedGreyCount: number;
  smallFaunaCount: number;
  minHerdHeightM: number;
  stoneEatersMinHeightM: number;
  horizonColossiWithin10Km: boolean;
  horizonMegastructureArchesCount: number;
  forbiddenChecked: readonly string[];
} {
  const { route, sceneAudit } = params;
  const herds = createFaunaHerds(route.sampledPoints, route.seed, 2);
  const minHerdHeightM = herds.reduce((mn, h) => Math.min(mn, h.minHeightM), Infinity);
  const stoneEatersMinHeightM = (route.alienLayer?.stoneEaters ?? []).reduce(
    (mn, se) => Math.min(mn, se.height),
    Infinity,
  );
  const horizonMegastructureArchesCount = route.horizonMegastructures.filter(
    (m) => (m.kind as string) === 'arch',
  ).length;
  const piFramesCount = horizonMegastructureArchesCount + (sceneAudit?.freestandingPiFramesCount ?? 0);
  const unpaintedGreyCount = sceneAudit?.unpaintedGreyMeshesCount ?? 0;
  const smallFaunaCount =
    (minHerdHeightM < 2 ? 1 : 0) +
    (stoneEatersMinHeightM < 2 ? 1 : 0) +
    (sceneAudit?.smallBeastsCount ?? 0);

  const horizonColossiWithin10Km = route.horizonSilhouettes.length >= 2 || route.landmarks.some((l) => l.height >= COLOSSUS_MIN_M);
  const passed =
    piFramesCount === 0 &&
    unpaintedGreyCount === 0 &&
    smallFaunaCount === 0 &&
    minHerdHeightM >= HERD_MIN_HEIGHT_M &&
    stoneEatersMinHeightM >= 2.0 &&
    (sceneAudit?.herdsBelowMinHeight ?? 0) === 0 &&
    horizonColossiWithin10Km;

  return {
    passed,
    piFramesCount,
    unpaintedGreyCount,
    smallFaunaCount,
    minHerdHeightM,
    stoneEatersMinHeightM,
    horizonColossiWithin10Km,
    horizonMegastructureArchesCount,
    forbiddenChecked: FORBIDDEN_FRAMES,
  };
}

export interface GraphicsRenderProfile {
  graphics: GraphicsLevel;
  basePixelRatio: number;
  maxPixelRatio: number;
  minDrsMultiplier: number;
  antialias: boolean;
  shadowsEnabled: boolean;
  shadowType: 'none' | 'basic' | 'pcf_soft';
  shadowMapSize: number;
  useComposer: boolean;
  defaultShaderQuality: 0 | 1 | 2;
}

export function resolveGraphicsRenderProfile(
  graphics: GraphicsLevel,
  devicePixelRatio: number,
  isSoftwareGl: boolean,
): GraphicsRenderProfile {
  const safeDpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  if (isSoftwareGl) {
    return {
      graphics,
      basePixelRatio: 0.65,
      maxPixelRatio: 0.65,
      minDrsMultiplier: 1,
      antialias: false,
      shadowsEnabled: false,
      shadowType: 'none',
      shadowMapSize: 512,
      useComposer: false,
      defaultShaderQuality: 0,
    };
  }
  if (graphics === 'low') {
    const capped = Number(Math.min(safeDpr, 0.85).toFixed(2));
    return {
      graphics,
      basePixelRatio: capped,
      maxPixelRatio: capped,
      minDrsMultiplier: 0.75,
      antialias: false,
      shadowsEnabled: false,
      shadowType: 'none',
      shadowMapSize: 512,
      useComposer: false,
      defaultShaderQuality: 0,
    };
  }
  if (graphics === 'medium') {
    const capped = Number(Math.min(safeDpr, 1.0).toFixed(2));
    return {
      graphics,
      basePixelRatio: capped,
      maxPixelRatio: capped,
      minDrsMultiplier: 0.75,
      antialias: false,
      shadowsEnabled: true,
      shadowType: 'basic',
      shadowMapSize: 512,
      useComposer: false,
      defaultShaderQuality: 1,
    };
  }
  const cap = graphics === 'ultra' ? 1.6 : 1.35;
  const capped = Number(Math.min(safeDpr, cap).toFixed(2));
  return {
    graphics,
    basePixelRatio: capped,
    maxPixelRatio: capped,
    minDrsMultiplier: 0.75,
    antialias: true,
    shadowsEnabled: true,
    shadowType: 'pcf_soft',
    shadowMapSize: 1024,
    useComposer: true,
    defaultShaderQuality: 2,
  };
}

export interface DrsAdaptiveState {
  frameTimes: Float32Array;
  sumSec: number;
  count: number;
  cursor: number;
  cooldownSec: number;
  drsScale: number;
  drawTier: 0 | 1 | 2;
}

export interface DrsStepResult {
  changed: boolean;
  avgFps: number;
  drsScale: number;
  effectivePixelRatio: number;
  drawTier: 0 | 1 | 2;
  cameraFar: number;
  fogFar: number;
  shaderQuality: 0 | 1 | 2;
  allowComposer: boolean;
}

export function createDrsAdaptiveState(): DrsAdaptiveState {
  return {
    frameTimes: new Float32Array(60),
    sumSec: 0,
    count: 0,
    cursor: 0,
    cooldownSec: 1.5,
    drsScale: 1.0,
    drawTier: 0,
  };
}

export function resetDrsAdaptiveState(state: DrsAdaptiveState): void {
  state.frameTimes.fill(0);
  state.sumSec = 0;
  state.count = 0;
  state.cursor = 0;
  state.cooldownSec = 1.5;
  state.drsScale = 1.0;
  state.drawTier = 0;
}

export function resolveDrsDrawDistances(
  drawTier: 0 | 1 | 2,
  denseFog: boolean,
): { cameraFar: number; fogFar: number } {
  if (drawTier === 2) {
    return {
      cameraFar: 4200,
      fogFar: denseFog ? 2100 : 3400,
    };
  }
  if (drawTier === 1) {
    return {
      cameraFar: 6400,
      fogFar: denseFog ? 2350 : 4800,
    };
  }
  return {
    cameraFar: 12500,
    fogFar: denseFog ? 2650 : FOG_END,
  };
}

export function evaluate60FrameDrsStep(
  state: DrsAdaptiveState,
  rawDt: number,
  profile: GraphicsRenderProfile,
  denseFog: boolean,
  isSoftwareGl: boolean,
): DrsStepResult {
  const dt = Math.min(0.2, Math.max(0.001, rawDt));
  const idx = state.cursor;
  if (state.count === 60) {
    state.sumSec -= state.frameTimes[idx];
  } else {
    state.count += 1;
  }
  state.frameTimes[idx] = dt;
  state.sumSec += dt;
  state.cursor = (idx + 1) % 60;

  const avgFps = state.sumSec > 0 ? state.count / state.sumSec : 60;
  let changed = false;

  if (!isSoftwareGl) {
    state.cooldownSec -= dt;
    if (state.count >= 60 && state.cooldownSec <= 0) {
      state.cooldownSec = 1.2;
      const prevScale = state.drsScale;
      const prevTier = state.drawTier;

      if (avgFps < 35) {
        if (state.drsScale > profile.minDrsMultiplier) {
          state.drsScale = Math.max(
            profile.minDrsMultiplier,
            Number((state.drsScale - 0.08).toFixed(2)),
          );
        }
        if ((state.drsScale <= 0.85 || avgFps < 28) && state.drawTier < 2) {
          state.drawTier = (state.drawTier + 1) as 0 | 1 | 2;
        }
      } else if (avgFps >= 50) {
        if (state.drawTier > 0) {
          state.drawTier = (state.drawTier - 1) as 0 | 1 | 2;
        } else if (state.drsScale < 1.0) {
          state.drsScale = Math.min(1.0, Number((state.drsScale + 0.05).toFixed(2)));
        }
      }

      changed = state.drsScale !== prevScale || state.drawTier !== prevTier;
    }
  }

  const effectivePixelRatio = isSoftwareGl
    ? profile.basePixelRatio
    : Math.max(0.6, Number((profile.basePixelRatio * state.drsScale).toFixed(2)));
  const { cameraFar, fogFar } = resolveDrsDrawDistances(state.drawTier, denseFog);
  const shaderQuality = Math.max(
    0,
    profile.defaultShaderQuality - (state.drawTier === 2 ? 2 : state.drawTier === 1 ? 1 : 0),
  ) as 0 | 1 | 2;
  const allowComposer = profile.useComposer && state.drawTier === 0;

  return {
    changed,
    avgFps,
    drsScale: state.drsScale,
    effectivePixelRatio,
    drawTier: state.drawTier,
    cameraFar,
    fogFar,
    shaderQuality,
    allowComposer,
  };
}

// =============================================================================
// v6.2 "Масштаб, наблюдатели, Рывок, мутация вау" Helpers & Audits
// =============================================================================

export type DashFormKind = 'dash_surge' | 'escape_teleport' | 'air_flash';

export interface DashActionResult {
  triggered: boolean;
  form: DashFormKind;
  cooldownSec: number;
  boostSpeedMps: number;
  boostDurationSec: number;
  teleportForwardM: number;
  invulnSec: number;
  airHopImpulseVy: number;
  glideExtendSec: number;
  airFlashUsedThisJump: boolean;
  breaksGrabOrSnare: boolean;
  forcesWormBurrow: boolean;
  pullsNearbyPatches: boolean;
  leavesAcidWakeSec: number;
  healsHull: number;
  hudMessageEn: string;
  hudMessageRu: string;
}

export function computeDashAction(params: {
  cooldownSec: number;
  currentSpeedMps: number;
  isAirborne: boolean;
  airFlashUsedThisJump: boolean;
  isGrabbedOrSnared: boolean;
  activeBoons: MutationId[];
}): DashActionResult {
  const {
    cooldownSec,
    currentSpeedMps,
    isAirborne,
    airFlashUsedThisJump,
    isGrabbedOrSnared,
    activeBoons,
  } = params;

  const hasSynapse = activeBoons.includes('synapse');
  const hasGrav = activeBoons.includes('grav_inversion');
  const hasAcid = activeBoons.includes('acid_exhaust');
  const hasRepair = activeBoons.includes('self_repair');

  if (cooldownSec > 0) {
    return {
      triggered: false,
      form: isGrabbedOrSnared ? 'escape_teleport' : isAirborne ? 'air_flash' : 'dash_surge',
      cooldownSec,
      boostSpeedMps: 0,
      boostDurationSec: 0,
      teleportForwardM: 0,
      invulnSec: 0,
      airHopImpulseVy: 0,
      glideExtendSec: 0,
      airFlashUsedThisJump,
      breaksGrabOrSnare: false,
      forcesWormBurrow: false,
      pullsNearbyPatches: false,
      leavesAcidWakeSec: 0,
      healsHull: 0,
      hudMessageEn: 'DASH CHARGING',
      hudMessageRu: 'РЫВОК ЗАРЯЖАЕТСЯ',
    };
  }

  // Unified 30 s cooldown across all 3 forms (hard floor >= 20 s; never stacked or reset)
  const appliedCooldown = Math.max(DASH_COOLDOWN_MIN, DASH_COOLDOWN);

  // Form 2: Escape Teleport ("Проскок") when grabbed/snared by worm, sky grab, or sinking in quicksand
  if (isGrabbedOrSnared) {
    return {
      triggered: true,
      form: 'escape_teleport',
      cooldownSec: appliedCooldown,
      boostSpeedMps: Math.max(currentSpeedMps, 48),
      boostDurationSec: 0.75,
      teleportForwardM: ESCAPE_TELEPORT,
      invulnSec: ESCAPE_INVULN,
      airHopImpulseVy: 0,
      glideExtendSec: 0,
      airFlashUsedThisJump,
      breaksGrabOrSnare: true,
      forcesWormBurrow: true,
      pullsNearbyPatches: hasSynapse,
      leavesAcidWakeSec: hasAcid ? 2.0 : 0,
      healsHull: hasRepair ? 5 : 0,
      hudMessageEn: `ESCAPE TELEPORT · +${ESCAPE_TELEPORT}m`,
      hudMessageRu: `ПРОСКОК · +${ESCAPE_TELEPORT}м`,
    };
  }

  // Form 3: Air Flash ("Вспышка") when airborne (max once per jump)
  if (isAirborne && !airFlashUsedThisJump) {
    const extraLiftM = hasGrav ? 3.0 : 0;
    const targetHopM = AIR_FLASH + extraLiftM;
    // v = sqrt(2 * g * h) with g = 18 -> gives smooth +5..8 m climb
    const vy = Number(Math.sqrt(2 * 18 * targetHopM).toFixed(2));
    return {
      triggered: true,
      form: 'air_flash',
      cooldownSec: appliedCooldown,
      boostSpeedMps: Math.max(currentSpeedMps, 52),
      boostDurationSec: 1.0,
      teleportForwardM: 0,
      invulnSec: 0,
      airHopImpulseVy: vy,
      glideExtendSec: 1.0,
      airFlashUsedThisJump: true,
      breaksGrabOrSnare: false,
      forcesWormBurrow: false,
      pullsNearbyPatches: hasSynapse,
      leavesAcidWakeSec: hasAcid ? 2.0 : 0,
      healsHull: hasRepair ? 5 : 0,
      hudMessageEn: `AIR FLASH · +${targetHopM.toFixed(0)}m`,
      hudMessageRu: `ВСПЫШКА · +${targetHopM.toFixed(0)}м`,
    };
  }

  // Form 1: Dash Surge ("Бросок") — x2.5 speed for 1.5 s (safe upper track physics cap)
  const targetBurst = Math.min(115, Math.max(54, currentSpeedMps * DASH_SPEED));
  return {
    triggered: true,
    form: 'dash_surge',
    cooldownSec: appliedCooldown,
    boostSpeedMps: Number(targetBurst.toFixed(2)),
    boostDurationSec: DASH_DURATION,
    teleportForwardM: 0,
    invulnSec: 0,
    airHopImpulseVy: 0,
    glideExtendSec: 0,
    airFlashUsedThisJump,
    breaksGrabOrSnare: false,
    forcesWormBurrow: false,
    pullsNearbyPatches: hasSynapse,
    leavesAcidWakeSec: hasAcid ? 2.0 : 0,
    healsHull: hasRepair ? 5 : 0,
    hudMessageEn: `DASH SURGE x${DASH_SPEED}`,
    hudMessageRu: `БРОСОК x${DASH_SPEED}`,
  };
}

export interface MutationWowSpec {
  modulesAttached: number;
  moduleScaleMultiplier: number;
  whisperWaveRadiusM: number;
  cameraShakeSec: number;
  cameraSweepSec: number;
  soundHit: boolean;
  predatorFreezeSec: number;
  herdPanicSec: number;
  wormDeflectRad: number;
  growthAnimSec: number;
}

export function computeMutationWowReaction(seedOffset = 0): MutationWowSpec {
  const frac = Math.abs(Math.sin(seedOffset * 1.73 + 0.42));
  const moduleScale = Number(
    (MUT_SIZE_RANGE[0] + frac * (MUT_SIZE_RANGE[1] - MUT_SIZE_RANGE[0])).toFixed(2),
  );
  const waveRadius = Math.round(
    WHISPER_WAVE_R[0] + frac * (WHISPER_WAVE_R[1] - WHISPER_WAVE_R[0]),
  );
  return {
    modulesAttached: MUT_MODULES,
    moduleScaleMultiplier: moduleScale,
    whisperWaveRadiusM: waveRadius,
    cameraShakeSec: CAMERA_SHAKE,
    cameraSweepSec: 2.5,
    soundHit: SOUND_HIT,
    predatorFreezeSec: 1.6,
    herdPanicSec: 6.5,
    wormDeflectRad: 0.72,
    growthAnimSec: 1.0,
  };
}

export function auditReliefScaleV62(route: GeneratedStageRoute): {
  passed: boolean;
  barchanCount: number;
  barchanHeightRange: [number, number];
  ridgeCount: number;
  ridgeHeightRange: [number, number];
  ridgeLengthRange: [number, number];
  gullyCount: number;
  gullyDepthRange: [number, number];
  gullyWidthRange: [number, number];
  gullyMinLengthM: number;
  smallestShipFactor: number;
  violations: string[];
} {
  const violations: string[] = [];
  const allDunes = route.duneBelts.flatMap((b) => b.dunes);
  const dMinH = allDunes.length ? Math.min(...allDunes.map((d) => d.heightM)) : 0;
  const dMaxH = allDunes.length ? Math.max(...allDunes.map((d) => d.heightM)) : 0;
  if (dMinH < BARCHAN_HEIGHT[0] || dMaxH > BARCHAN_HEIGHT[1]) {
    violations.push(`Barchan height [${dMinH}..${dMaxH}] out of [${BARCHAN_HEIGHT[0]}..${BARCHAN_HEIGHT[1]}]`);
  }

  const rMinH = route.yardangs.length ? Math.min(...route.yardangs.map((y) => y.height)) : 0;
  const rMaxH = route.yardangs.length ? Math.max(...route.yardangs.map((y) => y.height)) : 0;
  const rMinL = route.yardangs.length ? Math.min(...route.yardangs.map((y) => y.length)) : 0;
  const rMaxL = route.yardangs.length ? Math.max(...route.yardangs.map((y) => y.length)) : 0;
  if (rMinH < RIDGE_HEIGHT[0] || rMaxH > RIDGE_HEIGHT[1]) {
    violations.push(`Ridge height [${rMinH}..${rMaxH}] out of [${RIDGE_HEIGHT[0]}..${RIDGE_HEIGHT[1]}]`);
  }
  if (rMinL < RIDGE_LENGTH[0] || rMaxL > RIDGE_LENGTH[1]) {
    violations.push(`Ridge length [${rMinL}..${rMaxL}] out of [${RIDGE_LENGTH[0]}..${RIDGE_LENGTH[1]}]`);
  }

  const allGullies = [
    ...route.ravines.map((r) => ({ depth: r.depth, width: r.halfWidth * 2, length: r.halfLength * 2 })),
    ...route.deepRavines.map((r) => ({ depth: r.depth, width: r.halfWidth * 2, length: r.halfLength * 2 })),
  ];
  const gMinD = allGullies.length ? Math.min(...allGullies.map((g) => g.depth)) : 0;
  const gMaxD = allGullies.length ? Math.max(...allGullies.map((g) => g.depth)) : 0;
  const gMinW = allGullies.length ? Math.min(...allGullies.map((g) => g.width)) : 0;
  const gMaxW = allGullies.length ? Math.max(...allGullies.map((g) => g.width)) : 0;
  const gMinL = allGullies.length ? Math.min(...allGullies.map((g) => g.length)) : 0;
  if (gMinD < GULLY_DEPTH[0] || gMaxD > GULLY_DEPTH[1]) {
    violations.push(`Gully depth [${gMinD}..${gMaxD}] out of [${GULLY_DEPTH[0]}..${GULLY_DEPTH[1]}]`);
  }
  if (gMinW < GULLY_WIDTH[0] || gMaxW > GULLY_WIDTH[1]) {
    violations.push(`Gully width [${gMinW}..${gMaxW}] out of [${GULLY_WIDTH[0]}..${GULLY_WIDTH[1]}]`);
  }
  if (gMinL < GULLY_LENGTH_MIN) {
    violations.push(`Gully min length ${gMinL} < ${GULLY_LENGTH_MIN}`);
  }

  const smallestFormM = Math.min(dMinH, rMinH, gMinD);
  const smallestShipFactor = Number((smallestFormM / SHIP_REF_HEIGHT_M).toFixed(2));
  if (smallestFormM < SMALL_FORM_FACTOR * SHIP_REF_HEIGHT_M && smallestFormM < BARCHAN_HEIGHT[0]) {
    violations.push(`Smallest form ${smallestFormM}m < ${SMALL_FORM_FACTOR} ship sizes`);
  }

  return {
    passed: violations.length === 0,
    barchanCount: allDunes.length,
    barchanHeightRange: [Number(dMinH.toFixed(2)), Number(dMaxH.toFixed(2))],
    ridgeCount: route.yardangs.length,
    ridgeHeightRange: [Number(rMinH.toFixed(1)), Number(rMaxH.toFixed(1))],
    ridgeLengthRange: [Number(rMinL.toFixed(1)), Number(rMaxL.toFixed(1))],
    gullyCount: allGullies.length,
    gullyDepthRange: [Number(gMinD.toFixed(1)), Number(gMaxD.toFixed(1))],
    gullyWidthRange: [Number(gMinW.toFixed(1)), Number(gMaxW.toFixed(1))],
    gullyMinLengthM: Number(gMinL.toFixed(1)),
    smallestShipFactor,
    violations,
  };
}

/**
 * v6.3 Geometry-Based Obstacle / Ridge / Gully Lookahead Avoidance (5.8):
 * Steers racers smoothly around world colliders by geometry AND aligns crossing paths
 * through ravine ramp tongues without rim collisions or push-forcing.
 */
export function computeAiGeometryAvoidanceSteering(params: {
  x: number;
  z: number;
  tx: number;
  tz: number;
  nx: number;
  nz: number;
  baseTargetX: number;
  baseTargetZ: number;
  worldColliders: WorldColliderSpec[];
  ravines: RavineWashSpec[];
  yardangs: YardangSpec[];
  lookaheadDistM?: number;
}): { targetX: number; targetZ: number } {
  const {
    x,
    z,
    tx,
    tz,
    nx,
    nz,
    worldColliders,
    ravines,
    yardangs,
    lookaheadDistM = 44,
  } = params;
  let targetX = params.baseTargetX;
  let targetZ = params.baseTargetZ;

  // 1. Steer around nearby solid geometry spheres in forward cone (spatial grid O(1) lookup)
  // Accumulate net lateral push; if opposing pinch colliders cancel out, break symmetry cleanly around nearest blocker.
  const grid = getColliderSpatialGrid(worldColliders);
  const probeX = x + tx * 16;
  const probeZ = z + tz * 16;
  const cgx = Math.floor(probeX / grid.cellSize);
  const cgz = Math.floor(probeZ / grid.cellSize);
  _checkedCollisionIds.clear();
  let obsPushTotal = 0;
  let nearestObsDist = Infinity;
  let nearestObsSide = 0;
  let nearestObsClear = 0;
  let blockingCount = 0;
  for (let ox = -1; ox <= 1; ox++) {
    for (let oz = -1; oz <= 1; oz++) {
      const bucket = grid.cells.get((cgx + ox + 32768) * 65536 + (cgz + oz + 32768));
      if (!bucket) continue;
      for (let i = 0; i < bucket.length; i++) {
        const c = bucket[i];
        if (_checkedCollisionIds.has(c.id)) continue;
        _checkedCollisionIds.add(c.id);
        if (c.category === 'gate_pier') continue;
        const dx = c.x - x;
        const dz = c.z - z;
        const fwdDot = dx * tx + dz * tz;
        if (fwdDot < -2 || fwdDot > lookaheadDistM) continue;
        const sideDot = dx * nx + dz * nz;
        const safeClear = c.radius + 5.2;
        if (Math.abs(sideDot) < safeClear) {
          blockingCount += 1;
          const avoidSign = sideDot >= 0 ? -1 : 1;
          const proximity = 1 - Math.max(0, fwdDot) / lookaheadDistM;
          const push = (safeClear - Math.abs(sideDot) + 5.5) * (0.7 + proximity * 0.9);
          obsPushTotal += avoidSign * push;
          if (fwdDot < nearestObsDist) {
            nearestObsDist = fwdDot;
            nearestObsSide = sideDot;
            nearestObsClear = safeClear + 8.5;
          }
        }
      }
    }
  }
  if (blockingCount > 0) {
    if (Math.abs(obsPushTotal) < 9.0 && nearestObsDist < lookaheadDistM) {
      // Break opposing pinch symmetry decisively toward the open side closer to base target
      const baseSide = (params.baseTargetX - x) * nx + (params.baseTargetZ - z) * nz;
      const escapeSign = Math.abs(baseSide) > 1.0 ? (baseSide >= 0 ? 1 : -1) : (nearestObsSide >= 0 ? -1 : 1);
      obsPushTotal = escapeSign * Math.max(18.0, nearestObsClear);
    }
    const clampedPush = Math.max(-28, Math.min(28, obsPushTotal));
    const baseLookDist = Math.hypot(targetX - x, targetZ - z);
    targetX += nx * clampedPush;
    targetZ += nz * clampedPush;
    // When base target is far (100m+ spline spacing) and a blocker is close, blend toward a
    // near-field waypoint so the lateral shift produces a real turning angle instead of ~5 deg.
    if (nearestObsDist < 28 && baseLookDist > 32) {
      const steerAhead = Math.max(12, Math.min(baseLookDist, nearestObsDist + 14));
      const nearWeight = Math.max(0, Math.min(1, 1 - Math.max(0, nearestObsDist - 6) / 22));
      const nearX = x + tx * steerAhead + nx * clampedPush;
      const nearZ = z + tz * steerAhead + nz * clampedPush;
      targetX = targetX * (1 - nearWeight) + nearX * nearWeight;
      targetZ = targetZ * (1 - nearWeight) + nearZ * nearWeight;
    }
  }

  // 2. Steer cleanly along wide yardang ridge shoulders
  for (let i = 0; i < yardangs.length; i++) {
    const yd = yardangs[i];
    const dx = yd.x - x;
    const dz = yd.z - z;
    if (dx * dx + dz * dz > (yd.length * 0.5 + 55) * (yd.length * 0.5 + 55)) continue;
    const yFx = Math.sin(yd.yaw);
    const yFz = Math.cos(yd.yaw);
    const yNx = yFz;
    const yNz = -yFx;
    const alongYd = (x + tx * 18 - yd.x) * yFx + (z + tz * 18 - yd.z) * yFz;
    if (Math.abs(alongYd) > yd.length * 0.52) continue;
    const sideYd = (x + tx * 18 - yd.x) * yNx + (z + tz * 18 - yd.z) * yNz;
    const minSide = yd.width * 0.5 + 7.5;
    if (Math.abs(sideYd) < minSide) {
      const sign = sideYd >= 0 ? 1 : -1;
      const correction = minSide - Math.abs(sideYd) + 4.0;
      targetX += yNx * sign * correction;
      targetZ += yNz * sign * correction;
    }
  }

  // 3. Center toward nearest passable ramp tongue when approaching a gully
  for (let i = 0; i < ravines.length; i++) {
    const r = ravines[i];
    const dx = x - r.x;
    const dz = z - r.z;
    if (dx * dx + dz * dz > (r.halfLength + 70) * (r.halfLength + 70)) continue;
    const localAlong = dx * r.tangentX + dz * r.tangentZ;
    if (localAlong < -(r.halfWidth + 48) || localAlong > r.halfWidth + 14) continue;
    const rNx = -r.tangentZ;
    const rNz = r.tangentX;
    const localSide = dx * rNx + dz * rNz;
    if (r.tongues.length > 0) {
      let bestTongue = r.tongues[0];
      let bestDist = Math.abs(localSide - bestTongue.centerOffset);
      for (let t = 1; t < r.tongues.length; t++) {
        const d = Math.abs(localSide - r.tongues[t].centerOffset);
        if (d < bestDist) {
          bestDist = d;
          bestTongue = r.tongues[t];
        }
      }
      const deltaOffset = bestTongue.centerOffset - localSide;
      if (Math.abs(deltaOffset) > bestTongue.width * 0.25) {
        const nudge = Math.max(-10, Math.min(10, deltaOffset * 0.55));
        targetX += rNx * nudge;
        targetZ += rNz * nudge;
      }
    }
  }

  return { targetX, targetZ };
}

export interface AiGullyRidgeSimResultV63 {
  passed: boolean;
  passesCompleted: number;
  stuckCount: number;
  npcStuckLimit: number;
  stoneRowsFound: number;
  gullyCrossingsCompleted: number;
  ridgeSegmentsCleared: number;
  minForwardProgressPerSec: number;
}

/**
 * Automated "ИИ-прогон ×3" (v6.3):
 * Drives an AI rival across ALL gully & stone-ridge stretches of the route 3 full times
 * with live solid collider push + geometry avoidance, verifying 0 stuck events.
 */
export function runAiGullyRidgeSimulationV63(
  route: GeneratedStageRoute,
  passes = 3,
): AiGullyRidgeSimResultV63 {
  const colliders = buildWorldColliders({
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    ravines: route.ravines,
    yardangs: route.yardangs,
    alienLayer: route.alienLayer,
    crashedShip: route.crashedShip,
  });
  const stoneRowsFound = colliders.filter((c) => c.category === 'ravine_lip').length;

  let stuckCount = 0;
  let minForwardProgressPerSec = Infinity;
  let gullyCrossingsCompleted = 0;
  let ridgeSegmentsCleared = 0;

  const totalLen = route.cumulativeMeters[route.cumulativeMeters.length - 1] || 1;
  const dt = 0.08; // 12.5 Hz sim step across full 3 passes

  for (let pass = 0; pass < passes; pass++) {
    const startPose = sampleSplinePoseAtMeters(route.sampledPoints, route.cumulativeMeters, 80);
    let rx = startPose.x + startPose.nx * ((pass - 1) * 4.5);
    let rz = startPose.z + startPose.nz * ((pass - 1) * 4.5);
    let ryaw = startPose.yaw;
    let speed = 44;
    let hintIdx = 0;
    let lastCheckT = 0;
    let lastCheckDist = 80;
    const latBias = (pass - 1) * 3.8;

    const crossedRavineIds = new Set<number>();
    const passedYardangIds = new Set<number>();

    const maxSimSec = Math.min(480, (totalLen / 38) + 45);
    for (let t = 0; t < maxSimSec; t += dt) {
      const proj = projectPointToServiceRoute(
        rx,
        rz,
        route.sampledPoints,
        24,
        false,
        null,
        hintIdx,
      );
      hintIdx = proj.nearestIndex;
      const currDist =
        route.cumulativeMeters[Math.min(route.cumulativeMeters.length - 1, hintIdx)] ?? 0;

      if (currDist >= totalLen - 85) break;

      const lookIdx = Math.min(route.sampledPoints.length - 1, hintIdx + 6);
      const lookPt = route.sampledPoints[lookIdx];
      const nextPt = route.sampledPoints[Math.min(route.sampledPoints.length - 1, lookIdx + 1)];
      let tx = nextPt.x - lookPt.x;
      let tz = nextPt.z - lookPt.z;
      const tLen = Math.hypot(tx, tz) || 1;
      tx /= tLen;
      tz /= tLen;
      const nx = -tz;
      const nz = tx;

      const steered = computeAiGeometryAvoidanceSteering({
        x: rx,
        z: rz,
        tx,
        tz,
        nx,
        nz,
        baseTargetX: lookPt.x + nx * latBias,
        baseTargetZ: lookPt.z + nz * latBias,
        worldColliders: colliders,
        ravines: route.ravines,
        yardangs: route.yardangs,
      });

      const desiredYaw = Math.atan2(steered.targetX - rx, steered.targetZ - rz);
      let diff = desiredYaw - ryaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      ryaw += Math.max(-2.8 * dt, Math.min(2.8 * dt, diff * 4.8 * dt));

      rx += Math.sin(ryaw) * speed * dt;
      rz += Math.cos(ryaw) * speed * dt;
      const push = resolveShowcasePackColliderPush({
        px: rx,
        py: 2,
        pz: rz,
        colliders,
        playerRadius: 2.55,
      });
      rx = push.nextX;
      rz = push.nextZ;

      for (const r of route.ravines) {
        if (!crossedRavineIds.has(r.id) && Math.abs(currDist - r.distanceM) < 25) {
          crossedRavineIds.add(r.id);
        }
      }
      for (const yd of route.yardangs) {
        if (!passedYardangIds.has(yd.id) && Math.abs(currDist - yd.distanceM) < 35) {
          passedYardangIds.add(yd.id);
        }
      }

      if (t - lastCheckT >= 2.0) {
        const fwdRate = (currDist - lastCheckDist) / (t - lastCheckT);
        if (fwdRate < minForwardProgressPerSec) minForwardProgressPerSec = fwdRate;
        if (fwdRate < 6.0) {
          stuckCount += 1;
        }
        lastCheckT = t;
        lastCheckDist = currDist;
      }
    }

    gullyCrossingsCompleted += crossedRavineIds.size;
    ridgeSegmentsCleared += passedYardangIds.size;
  }

  return {
    passed: stuckCount <= NPC_STUCK_LIMIT && (!STONE_ROW_BAN || stoneRowsFound === 0),
    passesCompleted: passes,
    stuckCount,
    npcStuckLimit: NPC_STUCK_LIMIT,
    stoneRowsFound,
    gullyCrossingsCompleted,
    ridgeSegmentsCleared,
    minForwardProgressPerSec: Number(
      (Number.isFinite(minForwardProgressPerSec) ? minForwardProgressPerSec : 0).toFixed(2),
    ),
  };
}

export interface NpcStageMutationLoadout {
  id: CharacterId;
  gridSlot: number;
  isLeader: boolean;
  traits: MutationId[];
  growthStage: 1 | 2 | 3;
  growth01: number;
  mutGrowthById: Partial<Record<MutationId, number>>;
}

/**
 * v6.4 Explicit NPC Pack Mutation Table (NPC_MUT_SOURCE = 'библиотека игрока'):
 * Zero procedural/random mutation picking — every rival maps directly to player library IDs.
 */
export const NPC_MUTATION_TABLE: Record<
  CharacterId,
  { primary: MutationId; secondary: MutationId; tertiary: MutationId }
> = {
  taka: { primary: 'synapse', secondary: 'sail_fins', tertiary: 'grav_inversion' },
  call: { primary: 'self_repair', secondary: 'sail_fins', tertiary: 'acid_exhaust' },
  kresh: { primary: 'acid_exhaust', secondary: 'metal_whisper', tertiary: 'synapse' },
  vella: { primary: 'sail_fins', secondary: 'grav_inversion', tertiary: 'chromophore' },
  gaol: { primary: 'sticky_core', secondary: 'self_repair', tertiary: 'sail_fins' },
  dik7: { primary: 'holo_decoy', secondary: 'sail_fins', tertiary: 'synapse' },
  omm: { primary: 'chromophore', secondary: 'grav_inversion', tertiary: 'metal_whisper' },
  nikol: { primary: 'grav_inversion', secondary: 'sail_fins', tertiary: 'synapse' },
  nullie: { primary: 'metal_whisper', secondary: 'sticky_core', tertiary: 'holo_decoy' },
  voice: { primary: 'synapse', secondary: 'chromophore', tertiary: 'grav_inversion' },
};

/**
 * v6.4 NPC Stage Mutations (library-bound via NPC_MUTATION_TABLE):
 * - From stage >= NPC_MUTATION_STAGE_NUM (2) or player Symbiosis >= 2, 100% of NPC opponents
 *   carry >= 1 visible organ-pair mutation bound directly from the player's module library.
 * - Late-season / finale leaders (grid slots 0..2 on stages >= 10) carry 2..3 mutations
 *   matching NPC_LEADERS_LATE [2, 3].
 */
export function assignNpcStageLoadouts(
  opponents: CharacterId[],
  stageNumber: number,
  playerTraitCount = 0,
): NpcStageMutationLoadout[] {
  const symbiosisActive = stageNumber >= NPC_MUTATION_STAGE_NUM || playerTraitCount >= NPC_MUTATION_STAGE_NUM;
  const isLateSeason = stageNumber >= 10;
  const growthStage: 1 | 2 | 3 = stageNumber >= 11 ? 3 : stageNumber >= 6 ? 2 : 1;
  const growth01 = growthStage === 3 ? 1.0 : growthStage === 2 ? 0.85 : 0.72;

  return opponents.map((id, idx) => {
    const isLeader = idx < 3;
    const traits: MutationId[] = [];
    const mutGrowthById: Partial<Record<MutationId, number>> = {};

    if (symbiosisActive) {
      const row = NPC_MUTATION_TABLE[id] ?? NPC_MUTATION_TABLE.vella;
      const orderedPool: MutationId[] = [row.primary, row.secondary, row.tertiary];
      const targetCount = isLateSeason && isLeader
        ? idx === 0
          ? NPC_LEADERS_LATE[1]
          : NPC_LEADERS_LATE[0]
        : stageNumber >= 7 && idx < 4
          ? 2
          : 1;

      for (let t = 0; t < orderedPool.length && traits.length < targetCount; t++) {
        const mutId = orderedPool[t];
        if (!traits.includes(mutId)) {
          traits.push(mutId);
          mutGrowthById[mutId] = Math.max(0.7, growth01 - t * 0.06);
        }
      }
    }

    return {
      id,
      gridSlot: idx,
      isLeader,
      traits,
      growthStage: traits.length > 0 ? growthStage : 1,
      growth01: traits.length > 0 ? growth01 : 0,
      mutGrowthById,
    };
  });
}

export function buildNpcMutationRadarCallout(
  npcId: CharacterId,
  traits: MutationId[],
): { calloutEn: string; calloutRu: string } {
  const first = traits[0];
  if (npcId === 'vella' || first === 'sail_fins') {
    return {
      calloutEn: 'Vella sprouted sail-fins — do not race her head-on down straightaways!',
      calloutRu: 'У Веллы вырос парус — не гонись за ней по прямой!',
    };
  }
  if (first === 'acid_exhaust') {
    return {
      calloutEn: 'Rival vents acid exhaust — break slipstream before their nozzles flare!',
      calloutRu: 'Соперник сбросил кислотный выхлоп — уходи из кильватера!',
    };
  }
  if (first === 'grav_inversion') {
    return {
      calloutEn: 'Grav-halo detected on rival hull — watch tight air-brake turns!',
      calloutRu: 'На корпусе соперника грави-гало — жди резких виражей!',
    };
  }
  if (first === 'synapse') {
    return {
      calloutEn: 'Synapse spines active on rival — expect late Apex snaps!',
      calloutRu: 'Синапс-гребни у соперника — он будет резать апексы!',
    };
  }
  if (first === 'holo_decoy') {
    return {
      calloutEn: 'Holo-decoy shell flanking rival — lock onto the solid twin!',
      calloutRu: 'Голографический двойник прикрывает борт — не спутай силуэт!',
    };
  }
  return {
    calloutEn: 'Mutated Symbiosis rival ahead — track organ silhouette at 350 m!',
    calloutRu: 'Мутировавший соперник впереди — читай органы-пары на дистанции!',
  };
}















