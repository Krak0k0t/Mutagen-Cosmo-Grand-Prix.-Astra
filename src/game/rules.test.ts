import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  advanceSpeedStep,
  applyImpactDamage,
  buildCharacterRadioWarning,
  buildHeraldDispatches,
  buildWorldColliders,
  calculateModuleCost,
  calculateNearMissBonus,
  calculateRaceRewards,
  clampDamageHit,
  clampHopAltitude,
  completeChapterProgression,
  computeAiTargetSpeed,
  computeCursorDriveInput,
  computeGateCompassBearing,
  computeHoverRestY,
  computeIncomingThreatWarnings,
  computeLivingLayerRivalMultiplier,
  DAMAGE_SOURCES,
  computeSpeedStep,
  computeStageObstacleSeed,
  computeVehicleStats,
  computeWeatherFrontEffect,
  computeWoWMovementBasis,
  createBigAnimals,
  createBirdFlocks,
  createCloudShadowPatches,
  createDesertWorm,
  createDrsAdaptiveState,
  createFaunaHerds,
  createInitialSaveState,
  createPristineSubsystems,
  createSaltWhirlwinds,
  distToGateAxis,
  evaluate60FrameDrsStep,
  evaluateBitumenLakeStep,
  evaluateDeepRavineFall,
  evaluateDeepRavineSurface,
  evaluateFieldQuest,
  evaluateGatePassageStep,
  evaluateOffWornPenalty,
  evaluatePlayerObstacleStep,
  evaluateRavineSurface,
  evaluateSaltFlowerCrush,
  evaluateSponsorContract,
  evaluateWhirlwindForce,
  exciseTrait,
  generateCircuitControlPoints,
  generateMemoryBeacons,
  generatePointToPointControlPoints,
  generateRadiationPatches,
  generateResonanceVents,
  generateRouteSectionArches,
  generateSegmentedStageRoute,
  generateSplitForkZone,
  generateStageFieldQuest,
  generateWeatherFronts,
  getNextCarouselAudioIndex,
  getPrevCarouselAudioIndex,
  projectPointToRoute,
  projectPointToServiceRoute,
  queryNearestRoutePoint,
  resetDrsAdaptiveState,
  resolveColliderDamageSourceId,
  resolveGraphicsRenderProfile,
  resolveSolidWorldCollisions,
  rollMutationFromDose,
  rollPermanentTraits,
  runCollisionProbe100,
  summarizeDamageBySource,
  sampleClosedCatmullRom,
  sampleGhostPose,
  sampleOpenCatmullRom,
  sampleShowcaseTerrainElevation,
  sampleVerticalObstacleElevation,
  sampleWorldTerrainElevation,
  stepCeilingMonitor,
  stepToTargetSpeed,
  updateAlienArtifacts,
  updateAlienMonoliths,
  updateBigAnimals,
  updateBirdFlocks,
  updateCloudShadowPatches,
  updateDesertWorm,
  updateEarthWhale,
  updateFaunaHerds,
  updateLevitatingRings,
  updatePredatorDuels,
  updateSailerFlocks,
  updateSaltWhirlwinds,
  updateSkyPredators,
  updateStoneEaters,
  updateThreadColonies,
  upgradeModule,
  auditAttackHemispheres,
  classifyAttackHemisphere,
  createSourceFairnessTracker,
  evaluateSourceHitFairness,
  updateTumbleweedFlocks,
  updateStoneMimics,
  updateQuicksandPatches,
  updateSquidFlocks,
  updateSandJumpers,
  updateWedgewings,
  updateReaperSwarms,
  updateBoneHerders,
  evaluateBarchanDuneSurface,
  computeDuneTakeoffVy,
  computeDuneGlideStep,
  getGiantHarvestmanLegAnchors,
  fillGiantHarvestmanLegAnchors,
  updateStiltStriders,
  runBarchanDuneCollisionProbe100,
  auditAlienCatalogFurniture,
  computeDuneBeltTerrainColorMix,
  simulateEcologyDramaSegment,
  auditNoZazhopinskFrames,
  triggerHerdPanicWave,
  getLandmarkVisualFootprintRadius,
  getOrGenerateStageRouteBlueprint,
  pickRandomAudioIndex,
  pickRandomContextTrackIndex,
  createBaitMarkerState,
  deployBaitMarker,
  updateBaitMarker,
  evaluateWormWaveSurf,
  WORM_LENGTH_M,
  SURFACE_WAVE_SPEED,
  TELEGRAPH_TIME_SEC,
  MAW_TEETH,
  BAIT_MARKER_DURATION,
  BAIT_COOLDOWN_SEC,
  RIDE_ALONG_BONUS,
  HUNT_DRAMA_PER_SEGMENT,
  BARCHAN_HEIGHT,
  BARCHAN_WIND_SLOPE,
  BARCHAN_WIND_SLOPE_MAX_DEG,
  BARCHAN_LEE_SLOPE,
  BARCHAN_MATERIAL,
  BARCHAN_GATE,
  SABOTAGE_CUTOFF,
  BELTS_PER_SEGMENT,
  BELT_SPACING_KM,
  ROUTE_STOP_GATE,
  evaluateBarchanChecklist6,
  applyBarchanSabotageCutoff,
  validateRouteBarchanStopGate,
  auditLegacyDuneCatalogSummary,
  sampleRenderedTerrainElevation,
  BARCHAN_IS_TERRAIN,
  VOLUME_SIGNS,
  PROFILE_HEIGHT,
  PROFILE_REF,
  SHADOW_TEST,
  SKIRT_WIDTH,
  RIPPLE_FOLLOWS_FORM,
  FLAT_DECAL_BAN,
  SIDE_SHOT_TEST,
  evaluateBarchanVolumeSigns3,
  auditFlatBarchanDecalsSummary,
  auditRemovedLevitatingRings,
  computeDashAction,
  computeMutationWowReaction,
  auditReliefScaleV62,
  auditDuneBeltsNoPuddlesV63,
  runAiGullyRidgeSimulationV63,
  assignNpcStageLoadouts,
  buildNpcMutationRadarCallout,
  MASTER_BARCHAN_TEMPLATE,
  NPC_MUTATION_TABLE,
  auditDuneClonesV64,
  runWormEscapeTestV64,
} from './rules';
import { CAMPAIGN_STAGES } from './data/campaign';
import { MUTATIONS } from './data/mutations';
import {
  IMPROVE_PER_RUN,
  CHASE_MAX_SEC,
  CHASE_BREAK_DIST_M,
  CHASE_REATTEMPT_SEC,
  SOLID_COLOR_BAN,
  CATALOG_STORED,
  FAIL_LIMIT,
  COLOR_GATE,
  MUTATION_MODULE_GATE,
  FPS_FLOOR,
  FROZEN,
  VISUAL_MUTATION_MODULE_IDS,
  GAME_OBJECT_CATALOG,
  computeSceneInventory,
  auditCatalogColorsAndMaterials,
  auditMutationsChecklist220,
  auditBannedConstructionObjects,
  runPaletteColorStopGate,
  isObjectFrozen,
  canWaveModifyObject,
  registerCatalogCheckFailure,
  resetCatalogFailureTracker,
} from './data/objectCatalog';
import { getPlanetaryLegMeta, isPointToPointStage } from './data/planetaryRoutes';
import {
  AVG_SPEED_MPS,
  BREATH_METERS,
  CEILING_GRACE_SEC,
  CEILING_M,
  CHECKPOINT_SPACING,
  CLOUD_SHADOW_DIAM_MAX,
  CLOUD_SHADOW_DIAM_MIN,
  CLOUD_SHADOW_MAX,
  CLOUD_SHADOW_MIN,
  CLOUD_SHADOW_SPEED_MAX,
  CLOUD_SHADOW_SPEED_MIN,
  COLOSSUS_MIN_M,
  COLOSSUS_PER_SEGMENT,
  DECOR_PER_SEGMENT_MAX,
  DECOR_PER_SEGMENT_MIN,
  ELEVATION_SHIFT_MAX_METERS,
  ENSEMBLE_RATIO_MIN,
  ENSEMBLE_SIZE_MAX,
  ENSEMBLE_SIZE_MIN,
  FAUNA_HERD_MAX,
  FAUNA_HERD_MIN,
  FAUNA_HERD_SIZE_MAX,
  FAUNA_HERD_SIZE_MIN,
  FOG_END,
  FOG_START,
  HOP_MAX_M,
  HOVER_HEIGHT_M,
  GATE_CLEAR_RADIUS,
  GATE_MAX_SPACING,
  GATE_MIN_SPACING,
  GATES_PER_SEGMENT_MAX,
  GATES_PER_SEGMENT_MIN,
  GIANT_MAX_DIST_METERS,
  HORIZON_MIN_SILHOUETTES,
  LANDMARKS_PER_SEGMENT_MAX,
  LANDMARKS_PER_SEGMENT_MIN,
  MANEUVER_RATE,
  MAX_SEGMENT_TIME_SEC,
  MAX_SPEED_MPS,
  MIN_SEGMENT_TIME_SEC,
  MIN_SIZES,
  MPS_TO_KMH,
  NEAR_MIN_OBJECTS,
  NEAR_RADIUS,
  OBST_MASSIVE_OFFSET_MAX,
  OBST_MASSIVE_OFFSET_MIN,
  OBST_MASSIVE_PER_SEGMENT_MAX,
  OBST_MASSIVE_PER_SEGMENT_MIN,
  OBST_MASSIVE_SPACING_MAX,
  OBST_MASSIVE_SPACING_MIN,
  OBST_RELIEF_PER_SEGMENT_MAX,
  OBST_RELIEF_PER_SEGMENT_MIN,
  OBST_RELIEF_SPACING_MAX,
  OBST_RELIEF_SPACING_MIN,
  OBST_VERTICAL_PER_SEGMENT_MAX,
  OBST_VERTICAL_PER_SEGMENT_MIN,
  RIVAL_RUBBER_BAND_MAX,
  SKY_WHALE_MAX,
  SKY_WHALE_MIN,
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
  OBST_VERTICAL_SPACING_MAX,
  OBST_VERTICAL_SPACING_MIN,
  PROP_SCALE_MAX,
  PROP_SCALE_MIN,
  SEGMENT_MAX_METERS,
  SEGMENT_MIN_METERS,
  SEGMENTS_PER_STAGE,
  TURNS_PER_SEGMENT_MIN,
  UNITS_PER_METER,
  BIG_ANIMAL_REACT_DELAY_MAX,
  BIG_ANIMAL_REACT_DELAY_MIN,
  BIG_ANIMALS_PER_SEGMENT_MAX,
  BIG_ANIMALS_PER_SEGMENT_MIN,
  BIRD_FLOCK_PER_SEGMENT_MAX,
  BIRD_FLOCK_PER_SEGMENT_MIN,
  BIRD_FLOCK_SIZE_MAX,
  BIRD_FLOCK_SIZE_MIN,
  RAVINE_BOTTOM_SPEED_MULT,
  RAVINE_DEPTH_MAX,
  RAVINE_DEPTH_MIN,
  RAVINE_PER_SEGMENT_MAX,
  RAVINE_PER_SEGMENT_MIN,
  RAVINE_TONGUE_WIDTH_MAX,
  RAVINE_TONGUE_WIDTH_MIN,
  VIEW_LANDMARK,
  VISIBILITY_METERS,
  WORN_PATH_HALF_WIDTH,
  WHISPER_ALIEN_COLOR_HEX,
  ALIEN_TOTAL_PER_SEGMENT_MIN,
  ALIEN_TOTAL_PER_SEGMENT_MAX,
  ALIEN_RING_MIN,
  ALIEN_RING_MAX,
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
  BITUMEN_LAKE_MIN_PER_SEGMENT,
  BITUMEN_MAX_SPEED_MULT,
  PREDATOR_AGGRO_RADIUS,
  PREDATOR_GIVEUP_RADIUS,
  ARTIFACT_COUNT_MIN,
  ARTIFACT_COUNT_MAX,
  ARTIFACT_DOSE_REWARD,
  ARTIFACT_FLUX_REWARD,
  WORM_TELEGRAPH_SEC,
  DAMAGE_LOG_LINES_VISIBLE,
  DAMAGE_LOG_FADE_SEC,
  JOURNAL_FULL_KEY,
  THREAT_WARN_BEFORE_SEC,
  MAX_DAMAGE_PER_HIT,
  INVULN_AFTER_HIT_SEC,
  CHECKPOINT_INTERVAL_KM,
  ADVICE_LINES_ON_DEATH,
  GIANTS_PER_SEGMENT,
  GIANT_MIN_SIZE_M,
  GIANT_SCAN_RADIUS_KM,
  FRONTAL_ATTACK_SHARE,
  REAR_ATTACKS_PER_SEGMENT,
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
  SKY_PREDATOR_DIVE_TELEGRAPH_SEC,
  COLOSSUS_SCAN_RADIUS,
  COLOSSUS_NEAR_SPLINE,
  SINUOSITY_MIN,
  STRAIGHT_MAX_KM,
  TURN_EVERY_KM,
  BENDS_PER_SEGMENT,
  BEND_CAUSE_RADIUS_M,
  THREAT_SPECIES_MIN,
  THREAT_ENCOUNTERS_MIN,
  ATTACK_EVERY_SEC,
  ATTACKS_PER_SEGMENT,
  FRONTAL_SHARE,
  SAME_SOURCE_COOLDOWN,
  DUNE_BELTS_PER_SEG,
  DUNE_BELT_EVERY_KM,
  DUNE_HEIGHT_M,
  JUMP_HEIGHT_M,
  GLIDE_TIME_SEC,
  GLIDE_SINK_MPS,
  GLIDE_DISTANCE_M,
  LEG_LENGTH_BODY_RATIO,
  BODY_HEIGHT_M,
  HARVESTMAN_SIZE_M,
  DUNE_COLLIDER_POINTS,
  ITEM_CHECK_WORDS,
  CIRCLE_BEFORE_STRIKE_SEC,
  DRAMA_EVERY_MIN,
  WORM_HUNT_PER_SEGMENT,
  PREDATOR_FIGHT_PER_SEG,
  HERD_MIN_HEIGHT_M,
  FORBIDDEN_FRAMES,
  RINGS_REMOVED,
  OBSERVER_LENGTH,
  OBSERVER_TYPES,
  OBSERVER_ON_SCREEN,
  OBSERVER_PER_SEG,
  RIDGE_HEIGHT,
  RIDGE_LENGTH,
  GULLY_DEPTH,
  GULLY_WIDTH,
  GULLY_LENGTH_MIN,
  RELIEF_SCALE_REF,
  SMALL_FORM_FACTOR,
  DASH_KEY,
  DASH_SPEED,
  DASH_DURATION,
  ESCAPE_TELEPORT,
  ESCAPE_INVULN,
  AIR_FLASH,
  DASH_COOLDOWN,
  DASH_COOLDOWN_MIN,
  CHASE_AFTER_DASH,
  MUT_MODULES,
  MUT_SIZE_RANGE,
  WHISPER_WAVE_R,
  WORLD_REACTION,
  CAMERA_SHAKE,
  SOUND_HIT,
  WOW_TEST,
  SHIP_LENGTH,
  TECH_ZONES,
  ENGINE_PODS,
  TOY_BAN,
  FACET_BAN_SHIPS,
  MUTATION_KEEP,
  DUNES_FROZEN,
  PUDDLE_DEF,
  DUNE_REBUILD,
  DUNE_HEIGHT,
  STONE_ROW_BAN,
  NPC_STUCK_LIMIT,
  NPC_MUTATION_STAGE,
  NPC_MUT_MODULES,
  NPC_LEADERS_LATE,
  FLAT_FACE_LIMIT,
  GRAIN_AND_FIBER,
  EYES_RULE,
  MODULE_MIN_SIZE_RATIO,
  MODULE_FRAME_MIN_RATIO,
  DUNE_PROC_GEN,
  DUNE_CLONE_SCALE,
  REBUILD_FROM_SCRATCH,
  POLY_FLOOR_BIG,
  POLY_FLOOR_SMALL,
  POLY_FLOOR_PLANT,
  REBUILD_PER_RUN,
  WORM_GRAB_BAN,
  WORM_CONTACT_MAX,
  WORM_DAMAGE_MAX,
  WORM_KNOCKBACK,
  WORM_DIVE_AFTER,
  WORM_SPEED_STRAIGHT_RATIO,
  WORM_SPEED_TURN_RATIO,
  WORM_ESCAPE_MAX_SEC,
} from './pacingConfig';
import {
  ARIZONA_WORLD_STRATA_PALETTE,
  CRYSTAL_SALT_PALETTE,
  FORBIDDEN_UNIVERSAL_GREY,
  isColorInBiomePalette,
} from './data/biomePalettes';
import {
  buildPropRecipeById,
  buildSaltRampRecipe,
  buildWashoutRimRecipe,
  createPropRecipeGroup,
  RECIPE_BASE_HEIGHT_M,
  type PropRecipeId,
} from './scene/propRecipes';
import {
  auditBarchanTerrainIntegration,
  auditBuiltSceneInventory,
  auditSceneColorStopGate,
  buildOpenTerrainEnvironment,
  countOctahedronGeometries,
  countRibbonMeshes,
  createArizonaStrataMaterial,
  createOpenTerrainMaterial,
  getBiomeSkyPalette,
  sculptBiomeFormation,
} from './scene/terrainBuilder';
import {
  applyMutationVisualsToRig,
  createVehicleGeometryPool,
  createVehicleMesh,
  disposeVehicleGeometryPool,
  measureVehicleMutationSpanRatio,
} from './scene/vehicleBuilder';
import { CHARACTERS } from './data/characters';
import type { CharacterId } from './types';
import type { ProceduralTextureSet } from './scene/textures';

function makeDummyTextureSet(): ProceduralTextureSet {
  const mkTex = () =>
    new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1) as unknown as THREE.CanvasTexture;
  return {
    terrainAlbedo: mkTex(),
    terrainNormal: mkTex(),
    metalBump: mkTex(),
    hullNormal: mkTex(),
    hullMicroScratchRoughness: mkTex(),
    carbonAlbedo: mkTex(),
    pilotSuitNormal: mkTex(),
    cockpitHudTexture: mkTex(),
    brakeDiscRoughness: mkTex(),
    tireNormal: mkTex(),
    tireRoughness: mkTex(),
    contactShadow: mkTex(),
    sparkSprite: mkTex(),
    beamAlphaMap: mkTex(),
    organicGrainBump: mkTex(),
    organicFiberRoughness: mkTex(),
  };
}

test('module upgrade costs follow 260 * (level + 1) and deduct fluxite', () => {
  assert.equal(calculateModuleCost(0), 260);
  assert.equal(calculateModuleCost(1), 520);
  assert.equal(calculateModuleCost(4), 1300);

  const state = createInitialSaveState();
  assert.equal(state.fluxite, 350);
  const res1 = upgradeModule(state, 'engine');
  assert.equal(res1.upgraded, true);
  assert.equal(res1.nextState.fluxite, 90);
  assert.equal(res1.nextState.modules.engine, 1);

  const res2 = upgradeModule(res1.nextState, 'engine');
  assert.equal(res2.upgraded, false);
});

test('permanent trait fixation caps at 6 traits and excision costs 150 fluxite', () => {
  const existing = ['chromophore', 'synapse', 'sticky_core', 'sail_fins', 'acid_exhaust', 'self_repair'] as const;
  const roll = rollPermanentTraits(['holo_decoy'], [...existing], false, () => 0.1);
  assert.equal(roll.nextTraits.length, 6);
  assert.deepEqual(roll.newlyFixated, ['holo_decoy']);
  assert.deepEqual(roll.displaced, ['chromophore']);

  let state = createInitialSaveState();
  state = { ...state, fluxite: 200, permanentTraits: [...roll.nextTraits] };
  const excised = exciseTrait(state, 0);
  assert.equal(excised.excised, true);
  assert.equal(excised.nextState.fluxite, 50);
  assert.equal(excised.nextState.permanentTraits.length, 5);
});

test('subsystem impact damage reduces durability, armor, engine, and creates steering bias', () => {
  const subs = createPristineSubsystems();
  const res = applyImpactDamage(100, subs, 32, 2.0, 0.8, 'classic');
  assert.ok(res.hullDamage > 0);
  assert.ok(res.nextDurability < 100);
  assert.ok(res.nextSubsystems.armor < 100);
  assert.ok(res.nextSubsystems.steering < 100);
  assert.ok(res.nextSubsystems.steeringBias > 0);

  const statsDamaged = computeVehicleStats(
    { engine: 0, chassis: 0, grip: 0, armor: 0 },
    [],
    [],
    res.nextSubsystems,
  );
  const statsPristine = computeVehicleStats(
    { engine: 0, chassis: 0, grip: 0, armor: 0 },
    [],
    [],
    subs,
  );
  assert.ok(statsDamaged.maxSpeed < statsPristine.maxSpeed);
  assert.ok(statsDamaged.handling < statsPristine.handling);
});

test('race rewards compute placement + capped dose bonus (doubled on stage 7)', () => {
  const normal = calculateRaceRewards({
    stageBaseReward: 380,
    placement: 1,
    dose: 250,
    doubleDoseBonus: false,
    dnf: false,
    difficulty: 'classic',
  });
  assert.equal(normal.placementReward, 500);
  assert.equal(normal.doseReward, 400);
  assert.equal(normal.totalFluxiteEarned, 1280);

  const doubled = calculateRaceRewards({
    stageBaseReward: 380,
    placement: 1,
    dose: 250,
    doubleDoseBonus: true,
    dnf: false,
    difficulty: 'classic',
  });
  assert.equal(doubled.doseReward, 800);
  assert.equal(doubled.totalFluxiteEarned, 1680);

  const dnf = calculateRaceRewards({
    stageBaseReward: 380,
    placement: 1,
    dose: 100,
    dnf: true,
    difficulty: 'classic',
  });
  assert.equal(dnf.totalFluxiteEarned, 0);
});

test('chapter completion never regresses unlocked chapters or artifacts', () => {
  let state = createInitialSaveState();
  state = completeChapterProgression(state, '1_1', '1_2', 'art_1_1');
  state = completeChapterProgression(state, '1_2', '1_3', 'art_1_2');
  state = completeChapterProgression(state, '1_1', '1_2', 'art_1_1');
  assert.ok(state.unlockedChapters.includes('1_1'));
  assert.ok(state.unlockedChapters.includes('1_2'));
  assert.ok(state.unlockedChapters.includes('1_3'));
  assert.equal(state.artifacts.length, 2);
});

test('procedural circuit spline, radiation patches, and resonance vents generate valid route', () => {
  const ctrl = generateCircuitControlPoints(42, 'crystal', 1);
  const sampled = sampleClosedCatmullRom(ctrl, 180);
  assert.equal(sampled.length, 180);

  const p0 = sampled[0];
  const proj = projectPointToRoute(p0.x, p0.z, sampled);
  assert.equal(proj.offWornPath, false);
  assert.ok(proj.distanceFromCenter < 0.01);

  const patches = generateRadiationPatches(sampled, 42, 1.2);
  assert.ok(patches.length >= 16);

  const vents = generateResonanceVents(sampled, 42);
  assert.equal(vents.length, 6);
});

test('AI rubber-band, mutation roll, and field quests obey rules', () => {
  const fastAi = computeAiTargetSpeed(0.8, 0.9, 0.5, 'classic', false);
  const slowAi = computeAiTargetSpeed(0.8, 0.5, 0.9, 'classic', false);
  assert.ok(fastAi > slowAi);

  const m = rollMutationFromDose(8, 1.5, () => 0.65);
  assert.ok(m === 'grav_inversion' || m === 'metal_whisper');

  const q1 = generateStageFieldQuest(1, 0.6);
  assert.equal(q1.kind, 'flux_conduit');
  assert.equal(
    evaluateFieldQuest(q1, { dnf: false, totalDose: 150, ramsCommitted: 0, hullPercent: 90 }).completed,
    true,
  );
  const q2 = generateStageFieldQuest(2, 0.8);
  assert.equal(q2.kind, 'clean_line');
  assert.equal(
    evaluateFieldQuest(q2, { dnf: false, totalDose: 50, ramsCommitted: 1, hullPercent: 90 }).completed,
    false,
  );
});

test('memory beacons, section arches, and herald dispatches scale cleanly', () => {
  const ctrl = generateCircuitControlPoints(101, 'canyon', 3);
  const sampled = sampleClosedCatmullRom(ctrl, 180);

  const arches = generateRouteSectionArches(sampled);
  assert.equal(arches.length, 4);

  const beacons = generateMemoryBeacons(sampled, 101, 3);
  assert.equal(beacons.length, 3);
  assert.ok(beacons.every((b) => !b.collected && b.nameEn.length > 0));

  const baseHerald = buildHeraldDispatches([], 50, { sold: null, collider: null, ending: null });
  const richHerald = buildHeraldDispatches(['1_1', '1_2', '1_15'], 75, {
    sold: true,
    collider: null,
    ending: 'awake',
  });
  assert.ok(richHerald.length > baseHerald.length);
  assert.ok(richHerald.some((d) => d.id === 'herald_finale'));
});

test('v3.2 speed steps, stepped cruise helpers, and near-miss bonus work accurately', () => {
  assert.equal(computeSpeedStep(0, 50), 0);
  assert.equal(computeSpeedStep(5, 50), 1);
  assert.equal(computeSpeedStep(25, 50), 4);
  assert.equal(computeSpeedStep(60, 50), 8);

  let step = 0;
  step = advanceSpeedStep(step, 1);
  assert.equal(step, 1);
  assert.equal(stepToTargetSpeed(step, 48), 6);
  for (let i = 0; i < 10; i++) step = advanceSpeedStep(step, 1);
  assert.equal(step, 8);
  assert.equal(stepToTargetSpeed(step, 48), 48);
  step = advanceSpeedStep(step, -1);
  assert.equal(step, 7);
  for (let i = 0; i < 10; i++) step = advanceSpeedStep(step, -1);
  assert.equal(step, 0);
  assert.equal(stepToTargetSpeed(step, 48), 0);

  assert.equal(calculateNearMissBonus(0), 0);
  assert.equal(calculateNearMissBonus(4), 60);
  assert.equal(calculateNearMissBonus(99), 180);
});

test('v3.3+ planetary point-to-point overland routes keep 1_1..1_15 and free_season open A->B', () => {
  assert.equal(isPointToPointStage('1_1', 1), true);
  assert.equal(isPointToPointStage('1_2', 2), true);
  assert.equal(isPointToPointStage('1_15', 15), true);
  assert.equal(isPointToPointStage('free_season', 16), true);

  const leg1 = getPlanetaryLegMeta(1, 'crystal');
  assert.equal(leg1.isPointToPoint, true);

  const leg3 = getPlanetaryLegMeta(3, 'canyon');
  assert.equal(leg3.isPointToPoint, true);

  const openCtrl = generatePointToPointControlPoints(560, 'canyon', 3);
  const openSampled = sampleOpenCatmullRom(openCtrl, 2700);
  assert.equal(openSampled.length, 2700);

  const first = openSampled[0];
  const last = openSampled[openSampled.length - 1];
  const endpointDist = Math.hypot(last.x - first.x, last.z - first.z);
  assert.ok(endpointDist > 40000, 'Overland point-to-point route should span > 40 km A->B');

  const projStart = projectPointToRoute(first.x, first.z, openSampled, WORN_PATH_HALF_WIDTH, false);
  const projEnd = projectPointToRoute(last.x, last.z, openSampled, WORN_PATH_HALF_WIDTH, false);
  assert.equal(projStart.progress, 0);
  assert.equal(projEnd.progress, 1);

  const openArches = generateRouteSectionArches(openSampled, false);
  assert.equal(openArches.length, 3);

  const openVents = generateResonanceVents(openSampled, 560, false);
  assert.ok(openVents.length >= 8);

  const openBeacons = generateMemoryBeacons(openSampled, 560, 3, false);
  assert.equal(openBeacons.length, 3);
});

test('v3.3+ mid-route repair outpost keeps player on-corridor and weather fronts reward sail_fins', () => {
  const closedCtrl = generateCircuitControlPoints(42, 'crystal', 1);
  const closedSampled = sampleClosedCatmullRom(closedCtrl, 180);
  assert.equal(generateSplitForkZone(closedSampled, true), null);

  const openCtrl = generatePointToPointControlPoints(560, 'storm', 6);
  const openSampled = sampleOpenCatmullRom(openCtrl, 340);
  const fork = generateSplitForkZone(openSampled, false);
  assert.ok(fork !== null);
  assert.ok(fork.repairBranchPoints.length > 10);
  assert.equal(fork.fluxVents.length, 2);

  const projRepair = projectPointToServiceRoute(
    fork.repairPad.x,
    fork.repairPad.z,
    openSampled,
    WORN_PATH_HALF_WIDTH,
    false,
    fork,
  );
  assert.equal(projRepair.onRepairBranch, true);
  assert.equal(projRepair.offWornPath, false);
  assert.ok(projRepair.progress >= fork.startT && projRepair.progress <= fork.endT);

  const fronts = generateWeatherFronts(openSampled, 560, false);
  assert.equal(fronts.length, 2);
  const noSail = computeWeatherFrontEffect('storm', false, 2.0);
  const withSail = computeWeatherFrontEffect('storm', true, 2.0);
  assert.equal(noSail.speedBonus, 0);
  assert.ok(withSail.speedBonus > 5);
  assert.ok(Math.abs(withSail.lateralPush) < Math.abs(noSail.lateralPush));
});

test('RMB+LMB cursor drive steers left/right toward target and stops in deadzone', () => {
  const straight = computeCursorDriveInput(0, 0, 0, 0, 20);
  assert.equal(straight.throttle, 1);
  assert.ok(Math.abs(straight.steer) < 0.01);

  const leftTurn = computeCursorDriveInput(0, 0, 0, 10, 10);
  assert.equal(leftTurn.throttle, 1);
  assert.ok(leftTurn.steer > 0.7);

  const rightTurn = computeCursorDriveInput(0, 0, 0, -10, 10);
  assert.equal(rightTurn.throttle, 1);
  assert.ok(rightTurn.steer < -0.7);

  const deadzone = computeCursorDriveInput(0, 0, 0, 0.5, 0.5);
  assert.equal(deadzone.throttle, 0);
  assert.equal(deadzone.steer, 0);
});

test('faction sponsor contracts evaluate conditions accurately and ghost interpolation wraps yaw', () => {
  const leaguePass = evaluateSponsorContract('league', {
    dnf: false,
    placement: 2,
    ramsCommitted: 0,
    totalDose: 50,
    beaconsCollected: 0,
    hullPercent: 80,
    nearMissCount: 0,
  });
  assert.equal(leaguePass.completed, true);
  assert.equal(leaguePass.bonusFluxite, 160);

  const leagueFail = evaluateSponsorContract('league', {
    dnf: false,
    placement: 1,
    ramsCommitted: 1,
    totalDose: 50,
    beaconsCollected: 0,
    hullPercent: 80,
    nearMissCount: 0,
  });
  assert.equal(leagueFail.completed, false);

  const artisanPass = evaluateSponsorContract('artisan', {
    dnf: false,
    placement: 4,
    ramsCommitted: 0,
    totalDose: 40,
    beaconsCollected: 0,
    hullPercent: 78,
    nearMissCount: 2,
  });
  assert.equal(artisanPass.completed, true);
  assert.equal(artisanPass.bonusFluxite, 175);

  const ghost = sampleGhostPose(
    [
      { t: 0, x: 0, y: 0, z: 0, yaw: Math.PI - 0.1 },
      { t: 2, x: 10, y: 2, z: 20, yaw: -Math.PI + 0.1 },
    ],
    1.0,
  );
  assert.ok(ghost !== null);
  assert.ok(Math.abs(ghost.x - 5) < 0.01);
  assert.ok(Math.abs(ghost.z - 10) < 0.01);
  assert.ok(Math.abs(Math.abs(ghost.yaw) - Math.PI) < 0.05);
});

test('carousel audio navigation wraps cleanly and initial save defaults support subdued audio & accessibility', () => {
  const init = createInitialSaveState();
  assert.equal(init.audioVolume, 0.42);
  assert.equal(init.uiScale, 1);
  assert.equal(init.reducedEffects, false);
  assert.equal(init.colorblindMode, false);
  assert.equal(init.isHighContrast, false);

  assert.equal(getNextCarouselAudioIndex(0, 8), 1);
  assert.equal(getNextCarouselAudioIndex(7, 8), 0);
  assert.equal(getPrevCarouselAudioIndex(0, 8), 7);
  assert.equal(getPrevCarouselAudioIndex(3, 8), 2);
});

test('v3.5/v3.7 pacingConfig constants, 24-36km segments, 30-40 sequential gates (600-900m), 110-180 decor, 9-12 landmarks & >=9 turns hold across all stages', () => {
  assert.equal(AVG_SPEED_MPS, 50);
  assert.equal(MAX_SPEED_MPS, 66.7);
  assert.equal(SEGMENT_MIN_METERS, 24000);
  assert.equal(SEGMENT_MAX_METERS, 36000);
  assert.equal(CHECKPOINT_SPACING, 4000);
  assert.equal(UNITS_PER_METER, 1);
  assert.equal(MPS_TO_KMH, 3.6);

  const maxedStats = computeVehicleStats(
    { engine: 5, chassis: 5, grip: 5, armor: 5 },
    ['synapse'],
    ['grav_inversion'],
    createPristineSubsystems(),
  );
  assert.ok(maxedStats.maxSpeed <= MAX_SPEED_MPS);
  assert.ok(Math.round(stepToTargetSpeed(6, MAX_SPEED_MPS) * MPS_TO_KMH) === 180);
  assert.ok(Math.round(stepToTargetSpeed(8, MAX_SPEED_MPS) * MPS_TO_KMH) === 240);

  const apexAi = computeAiTargetSpeed(1.2, 1.0, 0.0, 'apex', false);
  assert.ok(apexAi <= MAX_SPEED_MPS);

  const stageSpecs = [
    ...CAMPAIGN_STAGES.map((s) => ({ id: s.id, stageNumber: s.stageNumber, biome: s.biome })),
    { id: 'free_season', stageNumber: 16, biome: 'canyon' as const },
  ];

  for (const st of stageSpecs) {
    const seed = st.stageNumber * 173 + 41;
    const route = generateSegmentedStageRoute(seed, st.biome, st.stageNumber);
    assert.equal(route.segments.length, SEGMENTS_PER_STAGE, `Stage ${st.id} must have 3 segments`);
    for (const seg of route.segments) {
      assert.ok(
        seg.lengthMeters >= SEGMENT_MIN_METERS && seg.lengthMeters <= SEGMENT_MAX_METERS,
        `Stage ${st.id} seg ${seg.index} length ${seg.lengthMeters} out of [24000, 36000]`,
      );
      const estSec = seg.lengthMeters / AVG_SPEED_MPS;
      assert.ok(
        estSec >= MIN_SEGMENT_TIME_SEC && estSec <= MAX_SEGMENT_TIME_SEC,
        `Stage ${st.id} seg ${seg.index} est time ${estSec}s out of [480, 720]`,
      );
      assert.ok(
        seg.eventRatioInSegment >= 0.3 && seg.eventRatioInSegment <= 0.6,
        `Stage ${st.id} seg ${seg.index} eventRatio ${seg.eventRatioInSegment} out of [0.3, 0.6]`,
      );
    }

    assert.equal(route.audit.length, SEGMENTS_PER_STAGE);
    for (const a of route.audit) {
      assert.ok(
        a.gatesCount >= GATES_PER_SEGMENT_MIN && a.gatesCount <= GATES_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${a.segmentIndex} gatesCount=${a.gatesCount} out of [30,40]`,
      );
      assert.ok(
        a.minGateSpacingM >= GATE_MIN_SPACING && a.maxGateSpacingM <= GATE_MAX_SPACING,
        `Stage ${st.id} seg ${a.segmentIndex} gate spacing [${a.minGateSpacingM}, ${a.maxGateSpacingM}] out of [600, 900]`,
      );
      assert.ok(
        a.decorCount >= DECOR_PER_SEGMENT_MIN && a.decorCount <= DECOR_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${a.segmentIndex} decorCount=${a.decorCount} out of [110,180]`,
      );
      assert.ok(
        a.landmarksCount >= LANDMARKS_PER_SEGMENT_MIN && a.landmarksCount <= LANDMARKS_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${a.segmentIndex} landmarksCount=${a.landmarksCount} out of [9,12]`,
      );
      assert.ok(
        a.turnCount >= TURNS_PER_SEGMENT_MIN,
        `Stage ${st.id} seg ${a.segmentIndex} turnCount=${a.turnCount} < 9`,
      );
      assert.ok(
        a.maxElevationGapM <= ELEVATION_SHIFT_MAX_METERS,
        `Stage ${st.id} seg ${a.segmentIndex} maxElevationGapM=${a.maxElevationGapM} > 7000`,
      );
    }

    assert.ok(route.checkpoints.length >= 18);
    route.checkpoints.forEach((cp, idx) => {
      assert.equal(cp.distanceM, idx * CHECKPOINT_SPACING);
    });
  }
});

test('untouched terrain has zero corridor penalty, zero ground flattening, organic decor scatter, and strict sequential gates', () => {
  const onCenter = evaluateOffWornPenalty(12, 60);
  assert.equal(onCenter.isOffWorn, false);
  assert.equal(onCenter.maxAllowedSpeed, 60);
  assert.equal(onCenter.hullLossPerSec, 0);

  const farFromSpline = evaluateOffWornPenalty(250, 60);
  assert.equal(farFromSpline.isOffWorn, false);
  assert.equal(farFromSpline.maxAllowedSpeed, 60);
  assert.equal(farFromSpline.hullLossPerSec, 0);

  const route = generateSegmentedStageRoute(214, 'crystal', 1);

  // Terrain elevation must be 100% independent of any spline (NO flattened corridor)
  const ptMid = route.sampledPoints[Math.floor(route.sampledPoints.length * 0.37)];
  const withRoute = sampleWorldTerrainElevation(ptMid.x, ptMid.z, route.sampledPoints, 'crystal').height;
  const pureNoise = sampleWorldTerrainElevation(ptMid.x, ptMid.z, [], 'crystal').height;
  assert.equal(withRoute, pureNoise);

  // Showcase terrain near x=0 must also have natural non-flat relief
  const showSamples: number[] = [];
  for (let z = -40; z <= 20; z += 15) {
    for (let x = -15; x <= 15; x += 15) {
      showSamples.push(sampleShowcaseTerrainElevation(x, z));
    }
  }
  const showSpread = Math.max(...showSamples) - Math.min(...showSamples);
  assert.ok(showSpread > 0.35, `Showcase ground around x=0 must have natural relief (spread=${showSpread})`);

  // Decor must scatter organically across center and flanks (no cleared highway / parallel walls)
  const nearCenterDecor = route.decor.filter((d) => {
    const q = queryNearestRoutePoint(d.x, d.z, route.sampledPoints);
    return Math.sqrt(q.distSq) < 40;
  });
  assert.ok(nearCenterDecor.length >= 10, 'Decor should also appear inside central expanse rather than forming parallel side walls');

  const g0 = route.gates[0];
  const g1 = route.gates[1];

  // Passing through Gate 1 while Gate 0 is active triggers forward missed-gate recovery cleanly (never reverse)
  const skipAttempt = evaluateGatePassageStep({
    playerX: g1.x,
    playerZ: g1.z,
    playerDistM: g1.distanceM,
    activeGateIndex: 0,
    gates: route.gates,
  });
  assert.equal(skipAttempt.passed, false);
  assert.equal(skipAttempt.missedReverseActive, false);
  assert.equal(skipAttempt.missedGateEvent, true);
  assert.equal(skipAttempt.nextActiveGateIndex, 1);

  // Passing through Gate 0 advances sequentially to Gate 1
  const pass0 = evaluateGatePassageStep({
    playerX: g0.x,
    playerZ: g0.z,
    playerDistM: g0.distanceM,
    activeGateIndex: 0,
    gates: route.gates,
  });
  assert.equal(pass0.passed, true);
  assert.equal(pass0.nextActiveGateIndex, 1);
  assert.equal(pass0.missedReverseActive, false);

  // Compass bearing: car facing +Z (yaw = 0); screen-left is +X -> negative CSS rotation (CCW)
  const leftGate = computeGateCompassBearing(0, 0, 0, 100, 100);
  assert.ok(leftGate.screenRotateDeg < 0);
  const rightGate = computeGateCompassBearing(0, 0, 0, -100, 100);
  assert.ok(rightGate.screenRotateDeg > 0);
});

test('built Three.js open terrain scene has 0 ribbon meshes, 0 OctahedronGeometries, and 0 road attributes', () => {
  const route = generateSegmentedStageRoute(214, 'crystal', 1);
  const scene = new THREE.Scene();
  const textures = makeDummyTextureSet();

  const mat = createOpenTerrainMaterial(textures, getBiomeSkyPalette('crystal', false));
  assert.ok(mat.customProgramCacheKey().startsWith('open-terrain-untouched-'));
  mat.dispose();

  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    obstacles: route.obstacles,
    checkpoints: route.checkpoints,
    patches: generateRadiationPatches(route.sampledPoints, 214, 1, false),
    vents: generateResonanceVents(route.sampledPoints, 214, false),
    beacons: generateMemoryBeacons(route.sampledPoints, 214, 1, false),
    forkZone: generateSplitForkZone(route.sampledPoints, false),
    weatherFronts: generateWeatherFronts(route.sampledPoints, 214, false),
    textures,
    graphics: 'low',
    isSoftwareGl: true,
    denseFog: false,
    orderDrones: true,
  });

  // Verify zero terrain meshes carry route-distance / route-lateral road shading attributes
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    assert.equal(mesh.geometry.getAttribute('aRouteDist'), undefined);
    assert.equal(mesh.geometry.getAttribute('aRouteLat'), undefined);
  });

  // Also test sculpted biome formations explicitly
  const biomes = ['crystal', 'canyon', 'spore', 'storm', 'needle', 'epicenter'] as const;
  for (const b of biomes) {
    const g = sculptBiomeFormation(b, 0);
    assert.notEqual(g.type, 'OctahedronGeometry');
    g.dispose();
  }

  assert.equal(countRibbonMeshes(scene), 0, 'Scene must contain ZERO ribbon meshes (XZ aspect > 20)');
  assert.equal(countOctahedronGeometries(scene), 0, 'Scene must contain ZERO OctahedronGeometry');

  built.dispose();
});

test('v3.8 procedural obstacle grammar norms, gate clearance, breathing stretches, and reproducible seed hold across all 48 segments', () => {
  assert.equal(OBST_RELIEF_SPACING_MIN, 400);
  assert.equal(OBST_RELIEF_SPACING_MAX, 700);
  assert.equal(OBST_MASSIVE_SPACING_MIN, 300);
  assert.equal(OBST_MASSIVE_SPACING_MAX, 500);
  assert.equal(OBST_MASSIVE_OFFSET_MIN, 80);
  assert.equal(OBST_MASSIVE_OFFSET_MAX, 300);
  assert.equal(OBST_VERTICAL_SPACING_MIN, 5000);
  assert.equal(OBST_VERTICAL_SPACING_MAX, 7000);
  assert.equal(MANEUVER_RATE, 0.5);
  assert.equal(GATE_CLEAR_RADIUS, 60);
  assert.equal(VISIBILITY_METERS, 350);
  assert.equal(BREATH_METERS, 800);

  assert.equal(computeStageObstacleSeed(1, 1), 1001);
  assert.equal(computeStageObstacleSeed(7, 3), 7003);

  const stageSpecs = [
    ...CAMPAIGN_STAGES.map((s) => ({ id: s.id, stageNumber: s.stageNumber, biome: s.biome })),
    { id: 'free_season', stageNumber: 16, biome: 'canyon' as const },
  ];

  for (const st of stageSpecs) {
    const seed = computeStageObstacleSeed(st.stageNumber, 1);
    const route = generateSegmentedStageRoute(seed, st.biome, st.stageNumber, 1);
    assert.equal(route.seed, seed);
    assert.equal(route.obstacleAudit.length, SEGMENTS_PER_STAGE);

    for (const oa of route.obstacleAudit) {
      assert.ok(
        oa.reliefCount >= OBST_RELIEF_PER_SEGMENT_MIN &&
          oa.reliefCount <= OBST_RELIEF_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${oa.segmentIndex} reliefCount=${oa.reliefCount} out of [40,70]`,
      );
      assert.ok(
        oa.massiveCount >= OBST_MASSIVE_PER_SEGMENT_MIN &&
          oa.massiveCount <= OBST_MASSIVE_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${oa.segmentIndex} massiveCount=${oa.massiveCount} out of [56,93]`,
      );
      assert.ok(
        oa.verticalCount >= OBST_VERTICAL_PER_SEGMENT_MIN &&
          oa.verticalCount <= OBST_VERTICAL_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${oa.segmentIndex} verticalCount=${oa.verticalCount} out of [4,6]`,
      );
      assert.ok(
        oa.maneuverRatio >= MANEUVER_RATE,
        `Stage ${st.id} seg ${oa.segmentIndex} maneuverRatio=${oa.maneuverRatio} < 0.5`,
      );
      assert.equal(
        oa.nearGateViolations,
        0,
        `Stage ${st.id} seg ${oa.segmentIndex} has ${oa.nearGateViolations} obstacles < 60m to gates`,
      );
      assert.ok(
        oa.minBreathAfterClusterM >= BREATH_METERS,
        `Stage ${st.id} seg ${oa.segmentIndex} minBreathAfterClusterM=${oa.minBreathAfterClusterM} < 800m`,
      );
    }

    // Verify zero obstacles within 60m of any gate axis directly
    for (const obs of route.obstacles) {
      for (const g of route.gates) {
        assert.ok(
          distToGateAxis(obs.x, obs.z, g) >= GATE_CLEAR_RADIUS,
          `Obstacle ${obs.id} too close to gate ${g.index}`,
        );
      }
    }
  }

  // Reproducibility across identical (stage, season) vs distinct (stage, season+1)
  const r1a = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const r1b = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const r2 = generateSegmentedStageRoute(1002, 'crystal', 1, 2);
  assert.deepEqual(
    r1a.obstacles.map((o) => [o.kind, o.x, o.z]),
    r1b.obstacles.map((o) => [o.kind, o.x, o.z]),
  );
  assert.notEqual(r1a.obstacles[0].x, r2.obstacles[0].x);
});

test('v3.8 obstacle collisions drop 1-2 speed steps without instant death, hop clears relief, and vertical ramps launch cleanly', () => {
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const massiveObs = route.obstacles.find((o) => o.obstacleClass === 'massive')!;
  const reliefObs = route.obstacles.find((o) => o.obstacleClass === 'relief')!;
  const rampObs = route.obstacles.find((o) => o.kind === 'salt_ramp')!;
  assert.ok(massiveObs && reliefObs && rampObs);

  // Massive hit at high speed drops 2 steps & deals non-lethal damage
  const cd = new Map<number, number>();
  const mHit = evaluatePlayerObstacleStep({
    px: massiveObs.x + 1,
    py: massiveObs.y + 0.2,
    pz: massiveObs.z + 1,
    groundY: massiveObs.y,
    speed: 55,
    currentStep: 7,
    durability: 100,
    subsystems: createPristineSubsystems(),
    playerMassKg: 1000,
    difficulty: 'classic',
    obstacles: route.obstacles,
    cooldownMap: cd,
  });
  assert.equal(mHit.hit, true);
  assert.equal(mHit.obstacleClass, 'massive');
  assert.equal(mHit.nextStep, 5);
  assert.ok(mHit.nextDurability > 0 && mHit.nextDurability < 100);
  assert.ok(Math.hypot(mHit.pushX, mHit.pushZ) > 0.1);

  // Hop above relief obstacle clears cleanly (above 2 m hover cushion + relief height)
  const hopClear = evaluatePlayerObstacleStep({
    px: reliefObs.x,
    py: reliefObs.y + 3.4,
    pz: reliefObs.z,
    groundY: reliefObs.y,
    speed: 48,
    currentStep: 6,
    durability: 100,
    subsystems: createPristineSubsystems(),
    playerMassKg: 1000,
    difficulty: 'classic',
    obstacles: route.obstacles,
    cooldownMap: new Map(),
  });
  assert.equal(hopClear.hit, false);
  assert.equal(hopClear.clearedByHop, true);

  // Vertical salt ramp elevates & launches vehicle
  const fx = Math.sin(rampObs.yaw);
  const fz = Math.cos(rampObs.yaw);
  const rampRes = sampleVerticalObstacleElevation(
    rampObs.x + fx * 3.0,
    rampObs.z + fz * 3.0,
    route.obstacles,
  );
  assert.equal(rampRes.onRamp, true);
  assert.ok(rampRes.deltaY > 1.5);
  assert.ok(rampRes.launchVy > 8);
});

test('Hero and all NPC 3D models build cleanly with custom pilots, LOD, InstancedMesh bolts, and zero forbidden geometry', () => {
  const textures = makeDummyTextureSet();
  const pool = createVehicleGeometryPool(true);
  const ids = Object.keys(CHARACTERS) as CharacterId[];

  for (const id of ids) {
    const rig = createVehicleMesh(id, textures, false, pool);
    assert.ok(rig.root instanceof THREE.Group);
    assert.ok(rig.heroHeadGroup instanceof THREE.Group, `${id} must have a 3D pilot head/helmet group`);
    assert.ok(rig.exhaustPlumes.length >= 2, `${id} must have dual thruster exhaust plumes`);
    assert.equal(rig.wheels.length, 0, `${id} v5.0 hover ship must have ZERO wheels`);
    assert.equal(rig.struts.length, 4, `${id} must have 4 ventral vectoring repulsor pads`);
    assert.ok(rig.thrusters.length >= 6, `${id} must have rear + underside hover thrusters`);
    assert.ok(rig.shadowPlane instanceof THREE.Mesh, `${id} must expose ground shadowPlane`);
    if (id === 'taka') {
      assert.ok(rig.steeringWheelGroup instanceof THREE.Group, 'Hero must have flight yoke group');
      assert.equal(rig.lod, undefined);
    } else {
      assert.ok(rig.lod instanceof THREE.LOD, `NPC ${id} must include a THREE.LOD`);
      assert.equal(rig.lod.levels.length, 2);
    }

    let instancedCount = 0;
    rig.root.traverse((obj) => {
      if ((obj as THREE.InstancedMesh).isInstancedMesh) {
        instancedCount += 1;
      }
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh && mesh.geometry) {
        assert.notEqual(mesh.geometry.type, 'OctahedronGeometry');
      }
    });
    assert.ok(
      id === 'taka' ? instancedCount >= 1 : true,
      `${id} hull rivet hardware should use InstancedMesh`,
    );
    assert.ok(rig.nozzleMaterial !== undefined, `${id} should expose thermal nozzleMaterial`);
    applyMutationVisualsToRig(rig, [], 1.0, 0.05);
    const idleHeat = rig.nozzleMaterial!.emissiveIntensity;
    applyMutationVisualsToRig(rig, [], 1.0, 1.0);
    const maxHeat = rig.nozzleMaterial!.emissiveIntensity;
    assert.ok(maxHeat > idleHeat, `${id} thermal nozzle glow should increase with speed`);
    if (id === 'taka') {
      assert.ok(rig.fluxCoreMaterial !== undefined, 'Hero should expose fluxCoreMaterial');
    }
    assert.equal(countRibbonMeshes(rig.root), 0, `${id} must have 0 ribbon meshes`);
    assert.equal(countOctahedronGeometries(rig.root), 0, `${id} must have 0 OctahedronGeometry`);

    // Cleanup per-rig non-pooled resources cleanly
    rig.root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        if (m.geometry && !m.geometry.userData?.sharedPool) {
          m.geometry.dispose();
        }
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });
  }

  disposeVehicleGeometryPool(pool);
});

test('expanded field quests ridge_vaulter and dune_flyer evaluate hop clears and ramp launches', () => {
  const q4 = generateStageFieldQuest(4, 1.0);
  assert.equal(q4.kind, 'ridge_vaulter');
  assert.equal(
    evaluateFieldQuest(q4, {
      dnf: false,
      totalDose: 50,
      ramsCommitted: 0,
      hullPercent: 80,
      hopClears: q4.targetValue,
    }).completed,
    true,
  );
  assert.equal(
    evaluateFieldQuest(q4, {
      dnf: false,
      totalDose: 50,
      ramsCommitted: 0,
      hullPercent: 80,
      hopClears: 1,
    }).status,
    'active',
  );

  const q5 = generateStageFieldQuest(5, 1.1);
  assert.equal(q5.kind, 'dune_flyer');
  assert.equal(
    evaluateFieldQuest(q5, {
      dnf: false,
      totalDose: 50,
      ramsCommitted: 0,
      hullPercent: 80,
      rampLaunches: q5.targetValue,
    }).completed,
    true,
  );
});

test('v3.9 named prop recipes, >=60% ensembles, landmarks, and locked hex palette hold across all segments', () => {
  assert.equal(CRYSTAL_SALT_PALETTE.saltWhite, 0xf2efe6);
  assert.equal(CRYSTAL_SALT_PALETTE.shadowBlueGrey, 0xa9b4be);
  assert.equal(CRYSTAL_SALT_PALETTE.waypostAmber, 0xe8a33d);
  assert.equal(CRYSTAL_SALT_PALETTE.rustBrown, 0x8c4a32);
  assert.equal(CRYSTAL_SALT_PALETTE.darkJoint, 0x2a2622);
  assert.equal(isColorInBiomePalette('crystal', FORBIDDEN_UNIVERSAL_GREY), false);

  const recipeIds: PropRecipeId[] = [
    'toros',
    'giant_toros',
    'outcrop',
    'mine_skeleton',
    'salt_sculpture',
    'race_wreckage',
    'waypost',
    'salt_flowers',
  ];

  for (const id of recipeIds) {
    const rec = buildPropRecipeById(id, 'crystal', 0);
    assert.ok(rec.partCount >= 4, `Recipe ${id} must compose >= 4 parts`);
    assert.notEqual(rec.primaryHex, rec.secondaryHex, `Recipe ${id} must have >= 2 distinct colors`);
    assert.ok(isColorInBiomePalette('crystal', rec.primaryHex));
    assert.ok(isColorInBiomePalette('crystal', rec.secondaryHex));
    if (rec.accentHex !== undefined) {
      assert.ok(isColorInBiomePalette('crystal', rec.accentHex));
    }
    rec.primary.dispose();
    rec.secondary.dispose();
    rec.accent?.dispose();

    const grp = createPropRecipeGroup(id, 'crystal', 1);
    assert.equal(countRibbonMeshes(grp), 0, `Recipe ${id} must have 0 ribbon meshes`);
    assert.equal(countOctahedronGeometries(grp), 0, `Recipe ${id} must have 0 OctahedronGeometry`);
    grp.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        (m.material as THREE.Material)?.dispose();
      }
    });
  }

  const stageSpecs = [
    ...CAMPAIGN_STAGES.map((s) => ({ id: s.id, stageNumber: s.stageNumber, biome: s.biome })),
    { id: 'free_season', stageNumber: 16, biome: 'canyon' as const },
  ];

  for (const st of stageSpecs) {
    const seed = computeStageObstacleSeed(st.stageNumber, 1);
    const route = generateSegmentedStageRoute(seed, st.biome, st.stageNumber, 1);
    for (const a of route.audit) {
      assert.ok(
        a.decorCount >= DECOR_PER_SEGMENT_MIN && a.decorCount <= DECOR_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${a.segmentIndex} decor=${a.decorCount} out of [110,180]`,
      );
      assert.ok(
        a.ensembleRatio >= ENSEMBLE_RATIO_MIN,
        `Stage ${st.id} seg ${a.segmentIndex} ensembleRatio=${a.ensembleRatio.toFixed(2)} < 0.60`,
      );
      assert.ok(
        a.landmarksCount >= LANDMARKS_PER_SEGMENT_MIN && a.landmarksCount <= LANDMARKS_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${a.segmentIndex} landmarks=${a.landmarksCount} out of [9,12]`,
      );
      assert.equal(a.rawPrimitivesCount, 0, `Stage ${st.id} has raw primitives outside recipes`);
      assert.equal(a.colorsOutsidePaletteCount, 0, `Stage ${st.id} has colors outside biome palette`);
    }

    // Verify all decor items obey scale [0.7, 1.6] and ensemble sizes [2, 5]
    for (const d of route.decor) {
      assert.ok(d.scale >= PROP_SCALE_MIN && d.scale <= PROP_SCALE_MAX);
      if (d.ensembleId !== null) {
        assert.ok(d.ensembleSize >= ENSEMBLE_SIZE_MIN && d.ensembleSize <= ENSEMBLE_SIZE_MAX);
      }
    }
  }
});

test('v4.0 near-field density (>=8 in 500m), zero empty 250m cells, >=1500m fog start, min sizes, and >=2 horizon silhouettes hold across all stages', () => {
  assert.equal(NEAR_RADIUS, 500);
  assert.equal(NEAR_MIN_OBJECTS, 8);
  assert.equal(FOG_START, 1800);
  assert.equal(VIEW_LANDMARK, 1500);

  const stageSpecs = [
    ...CAMPAIGN_STAGES.map((s) => ({ id: s.id, stageNumber: s.stageNumber, biome: s.biome })),
    { id: 'free_season', stageNumber: 16, biome: 'canyon' as const },
  ];

  for (const st of stageSpecs) {
    const seed = computeStageObstacleSeed(st.stageNumber, 1);
    const route = generateSegmentedStageRoute(seed, st.biome, st.stageNumber, 1);
    assert.equal(route.nearFieldAudit.length, SEGMENTS_PER_STAGE);

    for (const nf of route.nearFieldAudit) {
      assert.ok(
        nf.decorCount >= DECOR_PER_SEGMENT_MIN && nf.decorCount <= DECOR_PER_SEGMENT_MAX,
        `Stage ${st.id} seg ${nf.segmentIndex} decor=${nf.decorCount} out of [110,180]`,
      );
      assert.equal(
        nf.emptyRouteCellsCount,
        0,
        `Stage ${st.id} seg ${nf.segmentIndex} has ${nf.emptyRouteCellsCount} empty 250m cells`,
      );
      assert.ok(
        nf.minObjectsIn500m >= NEAR_MIN_OBJECTS,
        `Stage ${st.id} seg ${nf.segmentIndex} minObjectsIn500m=${nf.minObjectsIn500m} < ${NEAR_MIN_OBJECTS}`,
      );
      assert.equal(
        nf.subMeterOutsideClusterCount,
        0,
        `Stage ${st.id} seg ${nf.segmentIndex} has ${nf.subMeterOutsideClusterCount} sub-1m items outside clusters`,
      );
      assert.ok(
        nf.minHorizonSilhouettes >= HORIZON_MIN_SILHOUETTES,
        `Stage ${st.id} seg ${nf.segmentIndex} minHorizonSilhouettes=${nf.minHorizonSilhouettes} < 2`,
      );
      assert.ok(
        nf.maxDistToGiantMeters <= GIANT_MAX_DIST_METERS,
        `Stage ${st.id} seg ${nf.segmentIndex} maxDistToGiantMeters=${nf.maxDistToGiantMeters} > 3000m`,
      );
    }

    // Verify physical recipe heights obey Step 1 MIN_SIZES
    for (const d of route.decor) {
      const h = d.scale * RECIPE_BASE_HEIGHT_M[d.kind];
      if (d.kind === 'toros') {
        assert.ok(h >= MIN_SIZES.toros[0] && h <= MIN_SIZES.toros[1], `toros height ${h} out of [2,8]`);
      } else if (d.kind === 'outcrop') {
        assert.ok(h >= MIN_SIZES.outcrop[0] && h <= MIN_SIZES.outcrop[1], `outcrop height ${h} out of [3,10]`);
      } else if (d.kind === 'mine_skeleton') {
        assert.ok(h >= MIN_SIZES.mine_skeleton[0] && h <= MIN_SIZES.mine_skeleton[1], `mine_skeleton height ${h} out of [8,15]`);
      } else if (d.kind === 'waypost') {
        assert.ok(h >= MIN_SIZES.waypost[0] && h <= MIN_SIZES.waypost[1], `waypost height ${h} out of [6,10]`);
      } else if (d.kind === 'salt_flowers') {
        assert.ok(d.ensembleId !== null, 'salt_flowers must always stand inside an ensemble');
      }
    }
    for (const lm of route.landmarks) {
      if (lm.kind === 'giant_toros') {
        assert.ok(lm.height >= MIN_SIZES.giant_toros[0] && lm.height <= MIN_SIZES.giant_toros[1]);
      }
    }
  }

  // Verify Three.js scene uses linear Fog starting >= 1500m and expanded sky dome
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const scene = new THREE.Scene();
  const textures = makeDummyTextureSet();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.ok(scene.fog instanceof THREE.Fog, 'Scene fog must be linear THREE.Fog starting at >=1500m');
  assert.ok((scene.fog as THREE.Fog).near >= FOG_START);
  assert.equal(countRibbonMeshes(scene), 0);
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('v4.1 salt surface recipes shader (Voronoi crust, wind ripples, bare patches, low-sun sheen, horizon mirage) & zero ribbon meshes', () => {
  const textures = makeDummyTextureSet();
  const crystalMat = createOpenTerrainMaterial(textures, getBiomeSkyPalette('crystal', false), 0.92, 'crystal');
  assert.ok(crystalMat.customProgramCacheKey().startsWith('open-terrain-untouched-v61-crystal-'));

  const tu = crystalMat.userData.terrainUniforms;
  assert.ok(tu, 'Terrain material must expose terrainUniforms');
  assert.equal(tu.uBiomeMode.value, 0);
  assert.ok(tu.uLowSunFactor.value >= 0.1 && tu.uLowSunFactor.value <= 0.35);

  // Simulate Three.js onBeforeCompile hook directly to inspect injected GLSL surface recipes & mirage
  const mockShader = {
    uniforms: {} as Record<string, { value: unknown }>,
    vertexShader: `#include <common>\n#include <begin_vertex>`,
    fragmentShader: `#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>\n#include <opaque_fragment>`,
  };
  crystalMat.onBeforeCompile(mockShader as never, {} as never);
  assert.ok(mockShader.fragmentShader.includes('terrVoronoiEdge'), 'Missing Voronoi 2-6m polygon crust shader');
  assert.ok(mockShader.fragmentShader.includes('rippleH'), 'Missing wind-carved furrows shader');
  assert.ok(mockShader.fragmentShader.includes('bareMask'), 'Missing dark bare soil patch shader');
  assert.ok(mockShader.fragmentShader.includes('dripMask'), 'Missing crust drip/swell shader');
  assert.ok(mockShader.fragmentShader.includes('uLowSunFactor'), 'Missing low-sun salt specular sheen');
  assert.ok(mockShader.fragmentShader.includes('mirageAlpha'), 'Missing horizon mirage shader');
  assert.ok(mockShader.fragmentShader.includes('dhdx'), 'Missing analytical/finite-diff normal perturbation');
  crystalMat.dispose();

  // Verify built scene exposes terrainUniforms & skyDome mirage with 0 ribbon meshes
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const scene = new THREE.Scene();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });

  assert.ok(built.terrainUniforms);
  assert.equal(built.skyDome.uniforms.uBiomeMode.value, 0);
  const skyMat = built.skyDome.mesh.material as THREE.ShaderMaterial;
  assert.ok(skyMat.fragmentShader.includes('mirageBand'), 'Sky dome must include horizon mirage refraction band');
  assert.equal(countRibbonMeshes(scene), 0, 'Horizon mirage must use shaders ONLY (0 ribbon meshes)');
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('v4.2 Arizona visual anchor (strata palette, mesa/hoodoo/canyon_arch recipes, dry washes, cumulus sky & Painted Desert rim)', () => {
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.terracotta, 0xc1603f);
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.ochre, 0xd89a4a);
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.roseCream, 0xe3c6a8);
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.greyLavender, 0x9c8fa8);
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.ash, 0xb7aea4);
  assert.equal(ARIZONA_WORLD_STRATA_PALETTE.skyBlue, 0x4a7fb5);

  const azRecipes: PropRecipeId[] = ['mesa', 'hoodoo', 'canyon_arch'];
  for (const id of azRecipes) {
    const rec = buildPropRecipeById(id, 'canyon', 0);
    assert.ok(rec.partCount >= 4, `Arizona recipe ${id} must compose >= 4 parts`);
    assert.ok(isColorInBiomePalette('canyon', rec.primaryHex));
    assert.ok(isColorInBiomePalette('canyon', rec.secondaryHex));
    rec.primary.dispose();
    rec.secondary.dispose();
    rec.accent?.dispose();

    const grp = createPropRecipeGroup(id, 'canyon', 1);
    assert.equal(countRibbonMeshes(grp), 0, `Arizona recipe ${id} must have 0 ribbon meshes`);
    assert.equal(countOctahedronGeometries(grp), 0, `Arizona recipe ${id} must have 0 OctahedronGeometry`);
    grp.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        (m.material as THREE.Material)?.dispose();
      }
    });
  }

  // Verify world-space sedimentary strata shader & canyon terrain dry-wash shader
  const strataMat = createArizonaStrataMaterial();
  const mockStrataShader = {
    uniforms: {} as Record<string, { value: unknown }>,
    vertexShader: `#include <common>\n#include <begin_vertex>`,
    fragmentShader: `#include <common>\n#include <color_fragment>`,
  };
  strataMat.onBeforeCompile(mockStrataShader as never, {} as never);
  assert.ok(mockStrataShader.vertexShader.includes('USE_INSTANCING'));
  assert.ok(mockStrataShader.fragmentShader.includes('strataCol'), 'Strata material must render multi-band strata');
  strataMat.dispose();

  const textures = makeDummyTextureSet();
  const canyonMat = createOpenTerrainMaterial(textures, getBiomeSkyPalette('canyon', false), 0.92, 'canyon');
  const mockTerrainShader = {
    uniforms: {} as Record<string, { value: unknown }>,
    vertexShader: `#include <common>\n#include <begin_vertex>`,
    fragmentShader: `#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>\n#include <opaque_fragment>`,
  };
  canyonMat.onBeforeCompile(mockTerrainShader as never, {} as never);
  assert.ok(mockTerrainShader.fragmentShader.includes('azStrataCol'), 'Terrain shader must render Arizona strata');
  assert.ok(mockTerrainShader.fragmentShader.includes('washBedCol'), 'Canyon terrain must render dry wash pebble bed');
  canyonMat.dispose();

  // Salt flats horizon must feature Painted Desert mesas & hoodoos
  const crystalRoute = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  assert.ok(
    crystalRoute.horizonSilhouettes.some((h) => h.kind === 'mesa' || h.kind === 'hoodoo'),
    'Salt flats horizon must feature Painted Desert mesas & hoodoos',
  );

  // Canyon stage must generate mesas, hoodoos, canyon_arch landmarks & deep #4A7FB5 cumulus sky
  const canyonRoute = generateSegmentedStageRoute(3001, 'canyon', 3, 1);
  assert.ok(canyonRoute.landmarks.some((l) => l.kind === 'mesa'));
  assert.ok(canyonRoute.landmarks.some((l) => l.kind === 'hoodoo'));
  assert.ok(canyonRoute.landmarks.some((l) => l.kind === 'canyon_arch'));

  const canyonScene = new THREE.Scene();
  const canyonBuilt = buildOpenTerrainEnvironment({
    scene: canyonScene,
    biome: 'canyon',
    sampledPoints: canyonRoute.sampledPoints,
    cumulativeMeters: canyonRoute.cumulativeMeters,
    segments: canyonRoute.segments,
    gates: canyonRoute.gates,
    decor: canyonRoute.decor,
    landmarks: canyonRoute.landmarks,
    horizonSilhouettes: canyonRoute.horizonSilhouettes,
    obstacles: canyonRoute.obstacles,
    checkpoints: canyonRoute.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });

  assert.equal(canyonBuilt.skyBaseHex, ARIZONA_WORLD_STRATA_PALETTE.skyBlue);
  const canyonSkyMat = canyonBuilt.skyDome.mesh.material as THREE.ShaderMaterial;
  assert.ok(canyonSkyMat.fragmentShader.includes('cumulusTop'), 'Sky dome must render large cumulus clouds');
  assert.equal(countRibbonMeshes(canyonScene), 0);
  assert.equal(countOctahedronGeometries(canyonScene), 0);
  canyonBuilt.dispose();
});

test('v4.3 Living Layer (salt whirlwinds, cloud shadows, fauna herds, 3 sky whales, Whisper aurora, ±10% rubber-band, arch gates)', () => {
  const crystalRoute = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const p0 = crystalRoute.sampledPoints[12];
  const p1 = crystalRoute.sampledPoints[13];
  const fwdLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1;
  const fx = (p1.x - p0.x) / fwdLen;
  const fz = (p1.z - p0.z) / fwdLen;

  // 1. Salt whirlwinds on crystal (1-3 active, 20-80m high, 10-30m base radius, 3-8 m/s wind, 60-180s lifetime, 0 hull damage)
  const whirlwinds = createSaltWhirlwinds('crystal', p0.x, p0.z, fx, fz, 1001);
  assert.ok(whirlwinds.length >= WHIRLWIND_COUNT_MIN && whirlwinds.length <= WHIRLWIND_COUNT_MAX);
  for (const w of whirlwinds) {
    assert.ok(w.height >= WHIRLWIND_HEIGHT_MIN && w.height <= WHIRLWIND_HEIGHT_MAX);
    assert.ok(w.baseRadius >= WHIRLWIND_RADIUS_MIN && w.baseRadius <= WHIRLWIND_RADIUS_MAX);
    const spd = Math.hypot(w.vx, w.vz);
    assert.ok(spd >= WHIRLWIND_SPEED_MIN - 0.05 && spd <= WHIRLWIND_SPEED_MAX + 0.05);
    assert.ok(w.lifetimeSec >= WHIRLWIND_LIFETIME_MIN && w.lifetimeSec <= WHIRLWIND_LIFETIME_MAX);
  }
  const canyonWhirlwinds = createSaltWhirlwinds('canyon', p0.x, p0.z, fx, fz, 1001);
  assert.equal(canyonWhirlwinds.length, 0);

  // Inside whirlwind -> lateral push + yaw perturb, zero hull damage; outside -> zero push
  const w0 = whirlwinds[0];
  const insideForce = evaluateWhirlwindForce(w0.x + w0.baseRadius * 0.4, w0.z, whirlwinds);
  assert.equal(insideForce.inWhirlwind, true);
  assert.equal(insideForce.hullDamage, 0);
  assert.ok(Math.hypot(insideForce.pushX, insideForce.pushZ) > 1);
  assert.ok(Math.abs(insideForce.yawPerturb) > 0.1);
  const outsideForce = evaluateWhirlwindForce(w0.x + 5000, w0.z + 5000, whirlwinds);
  assert.equal(outsideForce.inWhirlwind, false);
  assert.equal(outsideForce.hullDamage, 0);

  // Lifetime expiration triggers clean respawn
  w0.ageSec = w0.lifetimeSec + 1;
  updateSaltWhirlwinds(whirlwinds, 0.5, p0.x, p0.z, fx, fz, 55);
  assert.ok(w0.ageSec < 1, 'Expired whirlwind must respawn with fresh lifetime');

  // 2. Moving Cloud Shadows (3-5 patches, 100-400m diameter, 2-5 m/s)
  const clouds = createCloudShadowPatches(p0.x, p0.z, 1001, 4);
  assert.ok(clouds.length >= CLOUD_SHADOW_MIN && clouds.length <= CLOUD_SHADOW_MAX);
  for (const c of clouds) {
    const diam = c.radius * 2;
    assert.ok(diam >= CLOUD_SHADOW_DIAM_MIN && diam <= CLOUD_SHADOW_DIAM_MAX);
    const spd = Math.hypot(c.vx, c.vz);
    assert.ok(spd >= CLOUD_SHADOW_SPEED_MIN - 0.05 && spd <= CLOUD_SHADOW_SPEED_MAX + 0.05);
  }
  const oldX = clouds[0].x;
  updateCloudShadowPatches(clouds, 10, p0.x, p0.z);
  assert.notEqual(clouds[0].x, oldX, 'Cloud shadows must drift across ground');

  // 3. Planetary Fauna Herds (1-2 herds, 8-20 creatures each, 1 crossing per segment clearing cleanly ahead)
  const herds = createFaunaHerds(crystalRoute.sampledPoints, 1001, 2);
  assert.ok(herds.length >= FAUNA_HERD_MIN && herds.length <= FAUNA_HERD_MAX);
  for (const h of herds) {
    assert.ok(h.members.length >= FAUNA_HERD_SIZE_MIN && h.members.length <= FAUNA_HERD_SIZE_MAX);
  }
  const triggeredSegs = new Set<number>();
  updateFaunaHerds(
    herds,
    0.1,
    crystalRoute.sampledPoints,
    crystalRoute.cumulativeMeters,
    3000,
    p0.x,
    p0.z,
    1,
    0.2,
    triggeredSegs,
  );
  assert.equal(triggeredSegs.has(1), true);
  assert.equal(herds[0].isCrossing, true);
  // Advance 7.5 s -> crossing finishes cleanly while player at 50 m/s covered 375 m (< 540 m spawn lead)
  for (let s = 0; s < 15; s++) {
    updateFaunaHerds(
      herds,
      0.5,
      crystalRoute.sampledPoints,
      crystalRoute.cumulativeMeters,
      3000 + s * 25,
      p0.x,
      p0.z,
      1,
      0.22,
      triggeredSegs,
    );
  }
  assert.equal(herds[0].isCrossing, false, 'Fauna herd must clear crossing well before player arrival');

  // 4. Rivals ±10% soft rubber-band bounds
  for (let gap = -500; gap <= 500; gap += 25) {
    const mult = computeLivingLayerRivalMultiplier(1000 + gap, 1000);
    assert.ok(
      mult >= 1 - RIVAL_RUBBER_BAND_MAX - 1e-6 && mult <= 1 + RIVAL_RUBBER_BAND_MAX + 1e-6,
      `Living layer rival multiplier ${mult} exceeded ±10%`,
    );
  }
  assert.ok(computeLivingLayerRivalMultiplier(1200, 1000) > 1.05, 'Lagging rival must smoothly catch up (+10%)');
  assert.ok(computeLivingLayerRivalMultiplier(800, 1000) < 0.95, 'Far-ahead rival must gently ease (-10%)');

  // 5. Terrain Shader Cloud Shadows + 3D Scene (3 sky whales, Whisper Aurora, Arch Gates, 0 ribbon meshes)
  const textures = makeDummyTextureSet();
  const crystalMat = createOpenTerrainMaterial(textures, getBiomeSkyPalette('crystal', false), 0.92, 'crystal');
  const mockTerrainShader = {
    uniforms: {} as Record<string, { value: unknown }>,
    vertexShader: `#include <common>\n#include <begin_vertex>`,
    fragmentShader: `#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>\n#include <opaque_fragment>`,
  };
  crystalMat.onBeforeCompile(mockTerrainShader as never, {} as never);
  assert.ok(mockTerrainShader.fragmentShader.includes('uCloudShadows'), 'Terrain shader must render moving cloud shadows');
  crystalMat.dispose();

  const vents = generateResonanceVents(crystalRoute.sampledPoints, 1001, false);
  const scene = new THREE.Scene();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: crystalRoute.sampledPoints,
    cumulativeMeters: crystalRoute.cumulativeMeters,
    segments: crystalRoute.segments,
    gates: crystalRoute.gates,
    decor: crystalRoute.decor,
    landmarks: crystalRoute.landmarks,
    horizonSilhouettes: crystalRoute.horizonSilhouettes,
    obstacles: crystalRoute.obstacles,
    checkpoints: crystalRoute.checkpoints,
    patches: [],
    vents,
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });

  assert.ok(built.whaleShips.length >= SKY_WHALE_MIN && built.whaleShips.length <= SKY_WHALE_MAX);
  assert.equal(built.whaleShips.length, 3);
  assert.equal(built.whirlwindGroups.length, 3);
  assert.ok(built.auroraUniforms.length >= 1, 'Whisper Aurora curtains must spawn above Whisper vent zones');
  assert.ok(built.faunaInstanced !== null, 'Fauna InstancedMesh must exist');
  built.setGateAlert(true);
  built.setGateAlert(false);
  assert.equal(countRibbonMeshes(scene), 0, 'Arch gates, aurora & whirlwinds must produce ZERO ribbon meshes');
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('27. Master Rebuild v4.4 & WoW Controls: solid collisions 0/100 pass-throughs, salt flowers, ravines, birds, big animals, WoW basis', () => {
  // 1. Unified Solid Collisions + 100-Point Integrity Probe across both Crystal & Canyon stages
  for (const stageId of ['1_1', '1_3'] as const) {
    const stage = CAMPAIGN_STAGES.find((s) => s.id === stageId)!;
    const route = generateSegmentedStageRoute(4100 + (stageId === '1_3' ? 7 : 0), stage.biome, stage.stageNumber, stage.laps);

    const probe = runCollisionProbe100(route, route.seed);
    assert.equal(probe.probed, 100, `Expected 100 probes for ${stageId}`);
    assert.equal(probe.passThroughs, 0, `Expected 0 pass-throughs for ${stageId}, got ${probe.passThroughs}`);
    assert.equal(probe.report, 'проходов: 0 из 100');
    for (const cat of ['decor', 'landmark', 'gate_pier', 'obstacle', 'big_animal'] as const) {
      assert.ok(probe.categoriesCovered.includes(cat), `Probe must cover category ${cat}`);
    }

    // Verify cooldown NEVER allows pass-through (still pushes player outside & clamps forward speed)
    const staticColliders = buildWorldColliders({
      gates: route.gates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      obstacles: route.obstacles,
      ravines: route.ravines,
    });
    const gatePier = staticColliders.find((c) => c.category === 'gate_pier')!;
    const cd = new Map<string, number>();
    cd.set(gatePier.id, 0.9);
    const cdHit = resolveSolidWorldCollisions({
      px: gatePier.x + 1.0,
      py: gatePier.y + 0.1,
      pz: gatePier.z,
      playerYaw: 0,
      speed: 45,
      currentStep: 6,
      durability: 100,
      subsystems: createPristineSubsystems(),
      difficulty: 'classic',
      colliders: [gatePier],
      cooldownMap: cd,
    });
    assert.equal(cdHit.collided, true);
    assert.equal(cdHit.damageTriggered, false);
    assert.equal(cdHit.hullDamage, 0);
    assert.ok(cdHit.pushX > 1.5, 'Even on damage cooldown, collider must physically push player out');
    assert.ok(cdHit.nextSpeed <= 10, 'Even on damage cooldown, forward speed must be blocked');

    // Verify Salt Flowers are excluded from solid colliders and crush cleanly with 0 damage / 0 speed loss
    assert.equal(
      staticColliders.some((c) => c.kind === 'salt_flowers'),
      false,
      'salt_flowers must NOT generate solid colliders',
    );
    const flower = route.decor.find((d) => d.kind === 'salt_flowers');
    if (flower) {
      const crushedIds = new Set<number>();
      const crushRes = evaluateSaltFlowerCrush(flower.x, flower.z, flower.y, flower.y, route.decor, crushedIds);
      assert.equal(crushRes.crushed, true);
      assert.equal(crushRes.decorId, flower.id);
      assert.equal(crushRes.hullDamage, 0);
      assert.equal(crushRes.speedDelta, 0);
      // Second pass over same crushed flower returns false
      const secondCrush = evaluateSaltFlowerCrush(flower.x, flower.z, flower.y, flower.y, route.decor, crushedIds);
      assert.equal(secondCrush.crushed, false);
    }

    // 2. Ravine Washes: 5..9 per segment, 2..5 m deep, 1..3 tongues (5..8 m wide), -20% floor speed
    for (const seg of route.segments) {
      const segRavines = route.ravines.filter((r) => r.segmentIndex === seg.index);
      assert.ok(
        segRavines.length >= RAVINE_PER_SEGMENT_MIN && segRavines.length <= RAVINE_PER_SEGMENT_MAX,
        `Segment ${seg.index} ravine count ${segRavines.length} out of [5, 9]`,
      );
    }
    const sampleRavine = route.ravines[0];
    assert.ok(sampleRavine.depth >= RAVINE_DEPTH_MIN && sampleRavine.depth <= RAVINE_DEPTH_MAX);
    assert.ok(sampleRavine.tongues.length >= 1 && sampleRavine.tongues.length <= 3);
    for (const t of sampleRavine.tongues) {
      assert.ok(t.width >= RAVINE_TONGUE_WIDTH_MIN && t.width <= RAVINE_TONGUE_WIDTH_MAX);
    }
    const floorSample = evaluateRavineSurface(sampleRavine.x, sampleRavine.z, route.ravines);
    assert.equal(floorSample.inRavine, true);
    assert.equal(floorSample.onFloor, true);
    assert.ok(floorSample.deltaY < -1.5);
    assert.equal(floorSample.speedMult, RAVINE_BOTTOM_SPEED_MULT);

    // Terrain height sampler reflects ravine carve when ravines array is passed
    const baseTerrain = sampleWorldTerrainElevation(sampleRavine.x, sampleRavine.z, route.sampledPoints, stage.biome);
    const carvedTerrain = sampleWorldTerrainElevation(
      sampleRavine.x,
      sampleRavine.z,
      route.sampledPoints,
      stage.biome,
      undefined,
      route.ravines,
    );
    assert.ok(carvedTerrain.height < baseTerrain.height - 1.5, 'Ravine must physically depress sampled terrain height');

    // 3. Bird Flocks: 9..14 per segment, 10..30 members, <95 m scatter & direct hit -1 step / 0 hull damage
    for (const seg of route.segments) {
      const segFlocks = route.birdFlocks.filter((f) => f.segmentIndex === seg.index);
      assert.ok(
        segFlocks.length >= BIRD_FLOCK_PER_SEGMENT_MIN && segFlocks.length <= BIRD_FLOCK_PER_SEGMENT_MAX,
        `Segment ${seg.index} bird flock count ${segFlocks.length} out of [9, 14]`,
      );
      for (const f of segFlocks) {
        assert.ok(f.members.length >= BIRD_FLOCK_SIZE_MIN && f.members.length <= BIRD_FLOCK_SIZE_MAX);
      }
    }

    const testFlocks = createBirdFlocks(route.sampledPoints, route.cumulativeMeters, route.segments, stage.biome, route.seed);
    const f0 = testFlocks[0];
    const farScatter = updateBirdFlocks(testFlocks, 0.016, f0.x + 80, f0.z, 25);
    assert.equal(farScatter.triggeredScatter, true);
    assert.equal(farScatter.hitUnscatteredFlock, false);
    assert.equal(farScatter.hullDamage, 0);

    const f1 = testFlocks[1];
    const directHit = updateBirdFlocks(testFlocks, 0.016, f1.x + 3, f1.z, 32);
    assert.equal(directHit.triggeredScatter, true);
    assert.equal(directHit.hitUnscatteredFlock, true);
    assert.equal(directHit.stepDrop, 0);
    assert.equal(directHit.hullDamage, 0);

    // 4. Big Planetary Animals: 1..2 per segment, 1.5..2.5 s react delay within 500 m
    for (const seg of route.segments) {
      const segAnimals = route.bigAnimals.filter((a) => a.segmentIndex === seg.index);
      assert.ok(
        segAnimals.length >= BIG_ANIMALS_PER_SEGMENT_MIN && segAnimals.length <= BIG_ANIMALS_PER_SEGMENT_MAX,
        `Segment ${seg.index} big animal count ${segAnimals.length} out of [1, 2]`,
      );
      for (const a of segAnimals) {
        assert.ok(a.reactDelaySec >= BIG_ANIMAL_REACT_DELAY_MIN && a.reactDelaySec <= BIG_ANIMAL_REACT_DELAY_MAX);
      }
    }
    const testAnimals = createBigAnimals(route.sampledPoints, route.cumulativeMeters, route.segments, stage.biome, route.seed);
    const a0 = testAnimals[0];
    updateBigAnimals(testAnimals, 1.0, a0.x + 120, a0.z, route.sampledPoints, stage.biome, undefined, route.ravines);
    assert.equal(a0.movingAside, false, 'Big animal must wait reactDelaySec (1.5..2.5s) before moving aside');
    updateBigAnimals(testAnimals, 1.6, a0.x + 120, a0.z, route.sampledPoints, stage.biome, undefined, route.ravines);
    assert.equal(a0.movingAside, true, 'Big animal must begin moving aside after reactDelaySec elapsed');
    assert.ok(a0.lateralMoved > 0);
  }

  // 5. WoW Camera & Movement Basis (orthogonal rightVector + target-lock yaw)
  const basis = computeWoWMovementBasis({
    cameraFwdX: 0,
    cameraFwdZ: 1,
    playerYaw: 0,
    playerX: 0,
    playerZ: 0,
    targetX: 40,
    targetZ: 0,
  });
  assert.ok(Math.abs(basis.forwardX * basis.rightX + basis.forwardZ * basis.rightZ) < 1e-6, 'rightVector must be perpendicular to forwardVector');
  assert.equal(basis.rightX, -1); // screen right when camera looks toward +Z in Three.js
  assert.equal(basis.hasTarget, true);
  assert.ok(Math.abs(basis.targetYaw - Math.PI / 2) < 1e-5, 'targetYaw must point toward (+40, 0)');

  // 6. 3D Scene Integration: ravines, birdInstanced, harvestmanGroups, stiltStriderGroups, hideCrushedSaltFlower, 0 ribbons/octahedra
  const crystalStage = CAMPAIGN_STAGES.find((s) => s.id === '1_1')!;
  const crystalRoute = generateSegmentedStageRoute(4100, crystalStage.biome, crystalStage.stageNumber, crystalStage.laps);
  const textures = makeDummyTextureSet();
  const scene = new THREE.Scene();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: crystalRoute.sampledPoints,
    cumulativeMeters: crystalRoute.cumulativeMeters,
    segments: crystalRoute.segments,
    gates: crystalRoute.gates,
    decor: crystalRoute.decor,
    landmarks: crystalRoute.landmarks,
    horizonSilhouettes: crystalRoute.horizonSilhouettes,
    obstacles: crystalRoute.obstacles,
    checkpoints: crystalRoute.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    ravines: crystalRoute.ravines,
    bigAnimals: crystalRoute.bigAnimals,
    stiltStriders: crystalRoute.stiltStriders,
    duneBelts: crystalRoute.duneBelts,
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.ok(built.birdInstanced !== null, 'birdInstanced mesh must be created');
  assert.ok(built.harvestmanGroups.length >= 6, 'harvestmanGroups articulated stilt walkers must be created');
  assert.ok(built.stiltStriderGroups.length >= 6, 'stiltStriderGroups must be created');
  const saltFlower = crystalRoute.decor.find((d) => d.kind === 'salt_flowers');
  if (saltFlower) {
    built.hideCrushedSaltFlower(saltFlower.id);
  }
  assert.equal(countRibbonMeshes(scene), 0);
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('28. Layer of the Uncanny v4.5: alien counts, #7FD9A6 color discipline, behaviors, geoglyphs shader, 9-category 0/100 probe', () => {
  assert.equal(WHISPER_ALIEN_COLOR_HEX, 0x7fd9a6);

  // 1. Audit all stages in campaign
  for (const stage of CAMPAIGN_STAGES) {
    const route = generateSegmentedStageRoute(
      computeStageObstacleSeed(stage.stageNumber, 1),
      stage.biome,
      stage.stageNumber,
      1,
    );
    assert.equal(route.alienAudit.length, 3);
    for (const segAudit of route.alienAudit) {
      assert.ok(
        segAudit.alienTotal >= ALIEN_TOTAL_PER_SEGMENT_MIN &&
          segAudit.alienTotal <= ALIEN_TOTAL_PER_SEGMENT_MAX,
        `Stage ${stage.id} seg ${segAudit.segmentIndex} alienTotal=${segAudit.alienTotal} out of [10, 15]`,
      );
      assert.ok(
        segAudit.ringsCount >= ALIEN_RING_MIN && segAudit.ringsCount <= ALIEN_RING_MAX,
        `ringsCount ${segAudit.ringsCount} must be 0 in v6.2`,
      );
      assert.equal(segAudit.monolithsCount, ALIEN_MONOLITH_COUNT);
      assert.ok(
        segAudit.geoglyphsCount >= ALIEN_GEOGLYPH_MIN &&
          segAudit.geoglyphsCount <= ALIEN_GEOGLYPH_MAX,
        `geoglyphsCount ${segAudit.geoglyphsCount} out of [1, 2]`,
      );
      assert.ok(
        segAudit.whisperNeedlesCount >= ALIEN_NEEDLE_CLUSTER_MIN &&
          segAudit.whisperNeedlesCount <= ALIEN_NEEDLE_CLUSTER_MAX,
        `whisperNeedlesCount ${segAudit.whisperNeedlesCount} out of [3, 6]`,
      );
      assert.ok(
        segAudit.sailerFlocksCount >= ALIEN_SAILER_FLOCK_MIN &&
          segAudit.sailerFlocksCount <= ALIEN_SAILER_FLOCK_MAX,
        `sailerFlocksCount ${segAudit.sailerFlocksCount} out of [4, 6]`,
      );
      assert.ok(
        segAudit.stoneEatersCount >= ALIEN_STONE_EATER_MIN &&
          segAudit.stoneEatersCount <= ALIEN_STONE_EATER_MAX,
        `stoneEatersCount ${segAudit.stoneEatersCount} out of [3, 6]`,
      );
      assert.ok(
        segAudit.threadColoniesCount >= ALIEN_THREAD_COLONY_MIN &&
          segAudit.threadColoniesCount <= ALIEN_THREAD_COLONY_MAX,
        `threadColoniesCount ${segAudit.threadColoniesCount} out of [4, 8]`,
      );
      assert.equal(
        segAudit.nonWhisperAccentCount,
        0,
        `Stage ${stage.id} has non-#7FD9A6 Whisper accent`,
      );
    }

    assert.equal(route.alienLayer.rings.length, 0);
    for (const flock of route.alienLayer.sailerFlocks) {
      assert.ok(
        flock.members.length >= ALIEN_SAILER_MEMBERS_MIN &&
          flock.members.length <= ALIEN_SAILER_MEMBERS_MAX,
      );
      for (const mem of flock.members) {
        assert.ok(mem.lengthM >= OBSERVER_LENGTH[0] && mem.lengthM <= OBSERVER_LENGTH[1]);
        assert.ok(
          mem.architecture === 'caravel_dome' ||
            mem.architecture === 'twin_hull_floater' ||
            mem.architecture === 'scavenger_barge',
        );
      }
    }
  }

  // 2. Behavioral checks + 9-category 100-point collision integrity on crystal & canyon
  for (const stageId of ['1_1', '1_3'] as const) {
    const stage = CAMPAIGN_STAGES.find((s) => s.id === stageId)!;
    const route = generateSegmentedStageRoute(4500 + (stageId === '1_3' ? 3 : 0), stage.biome, stage.stageNumber, 1);

    // 2a. Probe covers all 9 solid categories with 0/100 pass-throughs
    const probe = runCollisionProbe100(route, route.seed);
    assert.equal(probe.probed, 100);
    assert.equal(probe.passThroughs, 0);
    assert.equal(probe.report, 'проходов: 0 из 100');
    for (const cat of [
      'decor',
      'landmark',
      'gate_pier',
      'obstacle',
      'big_animal',
      'alien_monolith',
      'alien_needle',
      'alien_stone_eater',
    ] as const) {
      assert.ok(probe.categoriesCovered.includes(cat), `Probe must cover ${cat}`);
    }

    // 2b. v6.2: Levitating rings fully removed (0 rings, 12 removed across 3 segments)
    assert.equal(route.alienLayer.rings.length, 0);
    const ringAudit = auditRemovedLevitatingRings();
    assert.equal(ringAudit.ringsRemoved, 12);
    assert.equal(ringAudit.remainingRings, 0);
    const emptyRings: typeof route.alienLayer.rings = [];
    const emptyPass = updateLevitatingRings(emptyRings, 0.016, 0, 0, 0);
    assert.equal(emptyPass.passedRing, null);

    // 2c. Monolith does NOT rotate at 200 m, rotates ONCE when 400 < dist <= 1600 m
    const monos = route.alienLayer.monoliths.map((m) => ({ ...m }));
    const m0 = monos[0];
    const closeMono = updateAlienMonoliths(monos, 0.5, m0.x + 200, m0.z);
    assert.equal(closeMono.rotatedMonolith, null);
    assert.equal(m0.rotatedOnce, false);
    const farMono = updateAlienMonoliths(monos, 0.5, m0.x + 550, m0.z);
    assert.ok(farMono.rotatedMonolith !== null);
    assert.equal(m0.rotatedOnce, true);
    const secondFarMono = updateAlienMonoliths(monos, 0.5, m0.x + 600, m0.z);
    assert.equal(secondFarMono.rotatedMonolith, null, 'Monolith must rotate only once per segment');

    // 2d. Sailer folds when <45 m, soft contact slows without hull damage
    const flocks = route.alienLayer.sailerFlocks.map((f) => ({
      ...f,
      members: f.members.map((m) => ({ ...m })),
    }));
    const fl0 = flocks[0];
    const mem0 = fl0.members[0];
    updateSailerFlocks(flocks, 0.5, fl0.x + 30, fl0.y, fl0.z, route.sampledPoints, stage.biome);
    assert.ok(fl0.foldAmount > 0.2, 'Sailer must fold on <45 m approach');
    const sailContact = updateSailerFlocks(
      flocks,
      0.016,
      fl0.x + mem0.offsetX,
      fl0.y + mem0.offsetY * (1 - 0.35 * fl0.foldAmount),
      fl0.z + mem0.offsetZ,
      route.sampledPoints,
      stage.biome,
    );
    assert.equal(sailContact.slowedBySailer, true);

    // 2e. Stone eater waits reactDelaySec (2-3 s), then glides aside extending furrow
    const eaters = route.alienLayer.stoneEaters.map((e) => ({ ...e }));
    const se0 = eaters[0];
    assert.ok(se0.reactDelaySec >= 2 && se0.reactDelaySec <= 3);
    const initFurrow = se0.furrowLength;
    updateStoneEaters(eaters, 1.0, se0.x + 120, se0.z, route.sampledPoints, stage.biome);
    assert.equal(se0.movingAside, false);
    updateStoneEaters(eaters, 2.3, se0.x + 120, se0.z, route.sampledPoints, stage.biome);
    assert.equal(se0.movingAside, true);
    assert.ok(se0.furrowLength > initFurrow);

    // 2f. Thread colony is non-solid & awards 1..2 parts
    const staticCols = buildWorldColliders({
      gates: route.gates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      obstacles: route.obstacles,
      ravines: route.ravines,
      alienLayer: route.alienLayer,
    });
    assert.equal(staticCols.some((c) => c.kind === 'thread_colony'), false);
    const colonies = route.alienLayer.threadColonies.map((t) => ({ ...t }));
    const tc0 = colonies[0];
    const harvestRes = updateThreadColonies(colonies, 0.016, tc0.x, tc0.z);
    assert.ok(harvestRes.harvestedColony !== null);
    assert.ok(harvestRes.partsAwarded >= 1 && harvestRes.partsAwarded <= 2);
    assert.equal(tc0.harvested, true);

    // 2g. Earth whale moves slowly beneath crust
    const ew = route.alienLayer.earthWhale ? { ...route.alienLayer.earthWhale } : null;
    assert.ok(ew !== null);
    const oldX = ew.x;
    const oldZ = ew.z;
    updateEarthWhale(ew, 1.0, ew.x + 150, ew.z, route.sampledPoints, stage.biome);
    assert.ok(Math.hypot(ew.x - oldX, ew.z - oldZ) > 5);

    // 2h. Terrain shader injects uGeoglyphs + #7FD9A6 (0.498, 0.851, 0.651) & 3D scene has 0 ribbons / 0 octahedra
    const textures = makeDummyTextureSet();
    const tMat = createOpenTerrainMaterial(textures, getBiomeSkyPalette(stage.biome, false), 0.9, stage.biome);
    const mockShader = {
      uniforms: {} as Record<string, { value: unknown }>,
      vertexShader: `#include <common>\n#include <begin_vertex>`,
      fragmentShader: `#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>\n#include <opaque_fragment>`,
    };
    tMat.onBeforeCompile(mockShader as never, {} as never);
    assert.ok(mockShader.fragmentShader.includes('uGeoglyphs'));
    assert.ok(mockShader.fragmentShader.includes('0.498, 0.851, 0.651'));
    tMat.dispose();

    const scene = new THREE.Scene();
    const built = buildOpenTerrainEnvironment({
      scene,
      biome: stage.biome,
      sampledPoints: route.sampledPoints,
      cumulativeMeters: route.cumulativeMeters,
      segments: route.segments,
      gates: route.gates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      obstacles: route.obstacles,
      ravines: route.ravines,
      alienLayer: route.alienLayer,
      checkpoints: route.checkpoints,
      patches: [],
      vents: [],
      beacons: [],
      forkZone: null,
      weatherFronts: [],
      textures,
      graphics: 'high',
      isSoftwareGl: false,
      denseFog: false,
      orderDrones: false,
    });
    assert.equal(built.alienRingGroups.length, 0);
    assert.equal(built.alienMonolithGroups.length, 3);
    assert.ok(built.sailerDomeInstanced !== null);
    assert.ok(built.observerTwinHullInstanced !== null);
    assert.ok(built.observerBargeInstanced !== null);
    assert.ok(built.observerSailInstanced !== null);
    assert.ok(built.stoneEaterInstanced !== null);
    assert.ok(built.threadColonyInstanced !== null);
    assert.ok(built.earthWhaleGroup !== null);
    assert.equal(countRibbonMeshes(scene), 0);
    assert.equal(countOctahedronGeometries(scene), 0);
    built.dispose();
  }
});

test('29. Objects_9d0b1def: 3x world density, deep ravines, bitumen lakes, desert worm, predator duels, sky predators, crashed ship, off-route artifacts, 360 horizon dressing, no idle-only threats', () => {
  const stage = CAMPAIGN_STAGES[0];
  const route = generateSegmentedStageRoute(4100, stage.biome, stage.stageNumber, 1);

  // 1. World Density >= 3x, horizon silhouette appears every <= 1500m (20-30s), >= 2 landmarks per 60s
  assert.ok(
    route.worldDensityAudit.densityMultiplier >= 3.0,
    `Expected >= 3x world density, got ${route.worldDensityAudit.densityMultiplier}x`,
  );
  assert.ok(route.worldDensityAudit.maxHorizonAppearGapM <= 1500);
  assert.ok(route.worldDensityAudit.minLandmarksIn60s >= 2);

  // 2. Deep Ravines: 2-4 per segment, >=1 blocking direct gate-to-gate chord, fall damages hull, jump clears
  for (const seg of route.segments) {
    const segDeep = route.deepRavines.filter((r) => r.segmentIndex === seg.index);
    assert.ok(
      segDeep.length >= DEEP_RAVINE_PER_SEGMENT_MIN &&
        segDeep.length <= DEEP_RAVINE_PER_SEGMENT_MAX,
      `Segment ${seg.index} deep ravines count=${segDeep.length} out of [2, 4]`,
    );
    assert.ok(
      segDeep.some((r) => r.blocksGateChord),
      `Segment ${seg.index} must have >=1 deep ravine blocking a direct gate-to-gate chord`,
    );
  }
  const dr0 = route.deepRavines[0];
  const drSurf = evaluateDeepRavineSurface(dr0.x, dr0.z, route.deepRavines);
  assert.equal(drSurf.inDeepRavine, true);
  assert.ok(drSurf.deltaY <= -7.0, 'Deep ravine must carve a deep chasm');
  const carvedY = sampleWorldTerrainElevation(
    dr0.x,
    dr0.z,
    route.sampledPoints,
    stage.biome,
    undefined,
    route.ravines,
    route.deepRavines,
  ).height;
  const fallHit = evaluateDeepRavineFall({
    px: dr0.x,
    py: carvedY + 0.1,
    pz: dr0.z,
    groundY: carvedY,
    speed: 45,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'classic',
    deepRavines: route.deepRavines,
  });
  assert.equal(fallHit.fellInChasm, true);
  assert.ok(fallHit.hullDamage >= 12);
  assert.ok(fallHit.nextDurability < 100);
  const jumpOver = evaluateDeepRavineFall({
    px: dr0.x,
    py: carvedY + 5.5,
    pz: dr0.z,
    groundY: carvedY,
    speed: 45,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'classic',
    deepRavines: route.deepRavines,
  });
  assert.equal(jumpOver.fellInChasm, false);
  assert.equal(jumpOver.hullDamage, 0);

  // 3. Bitumen Lakes: >= 1 per segment, >=1 trapped herbivore, heavy slow + visible hull drain in 2s
  for (const seg of route.segments) {
    const segLakes = route.bitumenLakes.filter((l) => l.segmentIndex === seg.index);
    assert.ok(segLakes.length >= BITUMEN_LAKE_MIN_PER_SEGMENT);
  }
  assert.ok(
    route.bitumenLakes.some((l) => l.hasTrappedHerbivore),
    'At least one bitumen lake must contain a half-sunken giant herbivore',
  );
  const lake0 = route.bitumenLakes[0];
  let lakeSpeed = 55;
  let lakeDur = 100;
  let lakeSubs = createPristineSubsystems();
  for (let t = 0; t < 20; t++) {
    const step = evaluateBitumenLakeStep({
      px: lake0.x,
      pz: lake0.z,
      dt: 0.1,
      speed: lakeSpeed,
      maxSpeed: 60,
      durability: lakeDur,
      subsystems: lakeSubs,
      difficulty: 'classic',
      lakes: route.bitumenLakes,
    });
    assert.equal(step.inBitumen, true);
    lakeSpeed = step.nextSpeed;
    lakeDur = step.nextDurability;
    lakeSubs = step.nextSubsystems;
  }
  assert.ok(lakeSpeed <= 60 * BITUMEN_MAX_SPEED_MULT + 0.5, 'Bitumen must clamp speed sharply');
  assert.ok(100 - lakeDur >= 15, '2 seconds in bitumen must visibly punish hull');

  // 4. Desert Worm: slow (<=60 km/h) never triggers in 150s; fast (>60 km/h) triggers 2s telegraph & breach throw in <120s
  const slowWorm = createDesertWorm(4100);
  let slowTriggered = false;
  for (let s = 0; s < 150; s++) {
    const res = updateDesertWorm({
      worm: slowWorm,
      dt: 1.0,
      playerX: route.sampledPoints[20].x + s * 14,
      playerZ: route.sampledPoints[20].z,
      playerSpeedMps: 50 / 3.6, // 50 km/h <= 60 km/h
      playerForwardX: 1,
      playerForwardZ: 0,
      sampledPoints: route.sampledPoints,
      biome: stage.biome,
    });
    if (res.telegraphStarted || res.breachStarted) slowTriggered = true;
  }
  assert.equal(slowTriggered, false, 'Driving <= 60 km/h must NEVER trigger the desert worm');

  // 5. Predator Duels: >=1 per segment, <=80m causes BOTH to chase, >200m causes return
  for (const seg of route.segments) {
    const segDuels = route.predatorDuels.filter((d) => d.segmentIndex === seg.index);
    assert.ok(segDuels.length >= 1, `Segment ${seg.index} must have >=1 predator duel`);
  }
  const duelsCopy = route.predatorDuels.map((d) => ({
    ...d,
    predators: [{ ...d.predators[0] }, { ...d.predators[1] }] as [
      typeof d.predators[0],
      typeof d.predators[1],
    ],
  }));
  const enc0 = duelsCopy[0];
  assert.equal(enc0.state, 'dueling');
  const aggroStep = updatePredatorDuels({
    duels: duelsCopy,
    dt: 0.1,
    playerX: enc0.homeX + PREDATOR_AGGRO_RADIUS * 0.6,
    playerZ: enc0.homeZ,
    sampledPoints: route.sampledPoints,
    biome: stage.biome,
  });
  assert.equal(aggroStep.aggroTriggered, true);
  assert.equal(enc0.state, 'chasing');
  assert.equal(enc0.abandonedDuel, true);
  updatePredatorDuels({
    duels: duelsCopy,
    dt: 0.1,
    playerX: enc0.homeX + PREDATOR_GIVEUP_RADIUS + 80,
    playerZ: enc0.homeZ,
    sampledPoints: route.sampledPoints,
    biome: stage.biome,
  });
  assert.equal(enc0.state, 'returning');

  // 6. Sky Predators: 1-2 circling, >10s continuous brisk driving triggers 1.5s growing dive shadow & strike
  assert.ok(route.skyPredators.length >= 1 && route.skyPredators.length <= 2);

  // 7. Crashed Alien Ship: strictly largest object on the map + solid collider
  const maxLandmarkHeight = Math.max(...route.landmarks.map((l) => l.height));
  const maxHorizonHeight = Math.max(...route.horizonSilhouettes.map((h) => h.height));
  const maxMegaHeight = Math.max(...route.horizonMegastructures.map((m) => m.height));
  assert.ok(
    route.crashedShip.height > maxLandmarkHeight &&
      route.crashedShip.height > maxHorizonHeight &&
      route.crashedShip.height > maxMegaHeight,
    'Crashed alien ship must be strictly the largest landmark on the map',
  );
  const collidersWithShip = buildWorldColliders({
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    ravines: route.ravines,
    alienLayer: route.alienLayer,
    crashedShip: route.crashedShip,
  });
  assert.ok(collidersWithShip.some((c) => c.category === 'alien_ship'));

  // 8. Alien Artifacts: 8-12 total, >= 3 off gate-to-gate line, +Dose & +Fluxite
  assert.ok(
    route.alienArtifacts.length >= ARTIFACT_COUNT_MIN &&
      route.alienArtifacts.length <= ARTIFACT_COUNT_MAX,
  );
  assert.ok(
    route.alienArtifacts.filter((a) => a.lateralFromGateLine >= 40).length >= 3,
    'At least 3 alien artifacts must lie well off the gate-to-gate chord',
  );
  const arts = route.alienArtifacts.map((a) => ({ ...a }));
  const colArt = updateAlienArtifacts(arts, arts[0].x + 1.0, arts[0].z, 0.016);
  assert.ok(colArt.collectedArtifact !== null);
  assert.equal(colArt.doseReward, ARTIFACT_DOSE_REWARD);
  assert.equal(colArt.fluxReward, ARTIFACT_FLUX_REWARD);

  // 9. Horizon Dressing: 100% of 360-degree camera directions covered
  assert.equal(
    route.worldDensityAudit.horizonDirectionsCovered,
    route.worldDensityAudit.horizonDirectionsTotal,
    'Every 360-degree camera azimuth must show at least 1 horizon silhouette',
  );

  // 10. Continuous Moving Integration Check (no idle-only threats!):
  // Drive nonstop at 50 m/s (180 km/h) across open terrain & past predator duel 0 for 120 s
  const fastWorm = createDesertWorm(4100);
  const liveSky = route.skyPredators.map((s) => ({ ...s }));
  const liveDuels = route.predatorDuels.map((d) => ({
    ...d,
    predators: [{ ...d.predators[0] }, { ...d.predators[1] }] as [
      typeof d.predators[0],
      typeof d.predators[1],
    ],
  }));
  let wormTelegraphedWhileMoving = false;
  let wormBreachedWhileMoving = false;
  let wormThrewCar = false;
  let skyDiveStarted = false;
  let skyShadowGrew = false;
  let maxShadowSeen = 0;
  let skyStuckOrHit = false;
  let exposure = 0;

  let carX = route.predatorDuels[0].homeX - 150;
  const carZ = route.predatorDuels[0].homeZ;
  const dt = 0.25;
  for (let step = 0; step < 480; step++) {
    // 480 * 0.25 s = 120 s nonstop driving at 50 m/s
    carX += 50 * dt;
    const wRes = updateDesertWorm({
      worm: fastWorm,
      dt,
      playerX: carX,
      playerZ: carZ,
      playerSpeedMps: 50,
      playerForwardX: 1,
      playerForwardZ: 0,
      sampledPoints: route.sampledPoints,
      biome: stage.biome,
    });
    if (wRes.telegraphStarted) {
      wormTelegraphedWhileMoving = true;
      assert.ok(Math.abs(fastWorm.phaseTimerSec - WORM_TELEGRAPH_SEC) < 0.3);
    }
    if (wRes.breachStarted) wormBreachedWhileMoving = true;
    if (wRes.shockwaveHit && wRes.throwVy > 8) wormThrewCar = true;

    updatePredatorDuels({
      duels: liveDuels,
      dt,
      playerX: carX,
      playerZ: carZ,
      sampledPoints: route.sampledPoints,
      biome: stage.biome,
    });

    const sRes = updateSkyPredators({
      skyPredators: liveSky,
      openTerrainExposureSec: exposure,
      dt,
      playerX: carX,
      playerZ: carZ,
      playerSpeedMps: 50,
      playerForwardX: 1,
      playerForwardZ: 0,
      sampledPoints: route.sampledPoints,
      biome: stage.biome,
    });
    exposure = sRes.nextExposureSec;
    if (sRes.diveStarted) skyDiveStarted = true;
    if (sRes.activeShadow.active) {
      if (sRes.activeShadow.radius > maxShadowSeen && maxShadowSeen > 0) skyShadowGrew = true;
      maxShadowSeen = Math.max(maxShadowSeen, sRes.activeShadow.radius);
    }
    if (sRes.strikeHit) skyStuckOrHit = true;
  }

  assert.equal(wormTelegraphedWhileMoving, true, 'Sandworm telegraph must trigger while moving fast');
  assert.equal(wormBreachedWhileMoving, true, 'Sandworm breach must trigger after 2s telegraph');
  assert.equal(wormThrewCar, true, 'Sandworm breach shockwave must throw moving car');
  assert.equal(liveDuels[0].abandonedDuel, true, 'Dueling predators must abandon duel and chase moving driver passing <= 80m');
  assert.equal(skyDiveStarted, true, 'Sky predator must dive after >10s continuous driving');
  assert.equal(skyShadowGrew, true, 'Sky predator dive shadow must visibly grow during 1.5s telegraph');
  assert.equal(skyStuckOrHit, true, 'Sky predator strike must hit player on predicted course if undodged');

  // Verify 3D scene build includes all new meshes with 0 ribbons and 0 octahedra
  const textures = makeDummyTextureSet();
  const scene = new THREE.Scene();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: stage.biome,
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    ravines: route.ravines,
    deepRavines: route.deepRavines,
    bitumenLakes: route.bitumenLakes,
    predatorDuels: route.predatorDuels,
    skyPredators: route.skyPredators,
    crashedShip: route.crashedShip,
    alienArtifacts: route.alienArtifacts,
    horizonMegastructures: route.horizonMegastructures,
    alienLayer: route.alienLayer,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.ok(built.duelPredatorInstanced !== null);
  assert.equal(built.skyPredatorGroups.length, route.skyPredators.length);
  assert.equal(built.artifactMeshes.length, route.alienArtifacts.length);
  assert.ok(built.crashedShipCoreMesh !== null);
  assert.equal(countRibbonMeshes(scene), 0);
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('v4.6 Damage Journal, 31 named DAMAGE_SOURCES, <=30 hit cap, 3s invuln, 5s incoming threat warnings, and spatial collision integrity', () => {
  // 1. Exported v4.6 pacing constants
  assert.equal(DAMAGE_LOG_LINES_VISIBLE, 3);
  assert.equal(DAMAGE_LOG_FADE_SEC, 5);
  assert.equal(JOURNAL_FULL_KEY, 'Tab');
  assert.equal(THREAT_WARN_BEFORE_SEC, 5);
  assert.equal(MAX_DAMAGE_PER_HIT, 30);
  assert.equal(INVULN_AFTER_HIT_SEC, 3);
  assert.equal(CHECKPOINT_INTERVAL_KM, 4);
  assert.equal(ADVICE_LINES_ON_DEATH, 1);

  // 2. All 41 damage sources exist with localized titles, fatal headlines, cooldown >= 20s, and 1-line advice
  const keys = Object.keys(DAMAGE_SOURCES);
  assert.equal(keys.length, 41);
  assert.equal(keys.includes('collision'), false);
  assert.equal(keys.includes('unknown'), false);
  for (const k of keys) {
    const def = DAMAGE_SOURCES[k as keyof typeof DAMAGE_SOURCES];
    assert.ok(def.nameEn.length > 0 && def.nameRu.length > 0, `Missing name on ${k}`);
    assert.ok(def.fatalEn.length > 0 && def.fatalRu.length > 0, `Missing fatal headline on ${k}`);
    assert.ok(def.adviceEn.length > 0 && def.adviceRu.length > 0, `Missing advice on ${k}`);
    assert.ok(
      k === 'ceiling' ? def.maxDamage === 0 : def.maxDamage > 0 && def.maxDamage <= MAX_DAMAGE_PER_HIT,
      `Invalid maxDamage on ${k}`,
    );
    assert.ok(def.cooldownSec >= SAME_SOURCE_COOLDOWN_SEC, `cooldownSec < 20s on ${k}`);
  }

  // 3. Single-hit damage cap <= 30 enforced across clampDamageHit, applyImpactDamage, obstacle & deep ravine hits
  assert.equal(clampDamageHit(88), MAX_DAMAGE_PER_HIT);
  assert.equal(clampDamageHit(14.34), 14.3);
  const sub = createPristineSubsystems();
  const cappedImpact = applyImpactDamage(100, sub, 250, 2.4, 0, 'apex');
  assert.ok(cappedImpact.hullDamage > 0 && cappedImpact.hullDamage <= MAX_DAMAGE_PER_HIT);
  assert.ok(100 - cappedImpact.nextDurability <= MAX_DAMAGE_PER_HIT);

  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const dr0 = route.deepRavines[0];
  const carvedY = sampleWorldTerrainElevation(
    dr0.x,
    dr0.z,
    route.sampledPoints,
    'crystal',
    undefined,
    route.ravines,
    route.deepRavines,
  ).height;
  const ravineHit = evaluateDeepRavineFall({
    px: dr0.x,
    py: carvedY + 0.05,
    pz: dr0.z,
    groundY: carvedY,
    speed: 140,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'apex',
    deepRavines: route.deepRavines,
  });
  assert.equal(ravineHit.fellInChasm, true);
  assert.ok(ravineHit.hullDamage <= MAX_DAMAGE_PER_HIT);

  // 4. Collider spatial grid resolves concrete named sources with zero pass-throughs
  const colliders = buildWorldColliders({
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    ravines: route.ravines,
    alienLayer: route.alienLayer,
    crashedShip: route.crashedShip,
  });
  const solid = resolveSolidWorldCollisions({
    px: route.crashedShip.x + 1,
    pz: route.crashedShip.z + 1,
    py: route.crashedShip.y + 0.5,
    playerYaw: 0,
    speed: 75,
    currentStep: 7,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'apex',
    colliders,
    cooldownMap: new Map(),
  });
  assert.equal(solid.collided, true);
  assert.ok(solid.hullDamage <= MAX_DAMAGE_PER_HIT);
  assert.equal(resolveColliderDamageSourceId(solid.hitCategory, solid.hitKind), 'crashed_ship');

  // 5. Damage summary grouping
  const summary = summarizeDamageBySource([
    {
      id: 1,
      elapsedSec: 12,
      sourceId: 'toros',
      nameEn: DAMAGE_SOURCES.toros.nameEn,
      nameRu: DAMAGE_SOURCES.toros.nameRu,
      damage: 14,
      fromX: 10,
      fromZ: 20,
      fromAngleRad: 0.2,
    },
    {
      id: 2,
      elapsedSec: 25,
      sourceId: 'toros',
      nameEn: DAMAGE_SOURCES.toros.nameEn,
      nameRu: DAMAGE_SOURCES.toros.nameRu,
      damage: 12,
      fromX: 12,
      fromZ: 24,
      fromAngleRad: -0.4,
    },
    {
      id: 3,
      elapsedSec: 38,
      sourceId: 'sky_predator',
      nameEn: DAMAGE_SOURCES.sky_predator.nameEn,
      nameRu: DAMAGE_SOURCES.sky_predator.nameRu,
      damage: 30,
      fromX: 15,
      fromZ: 30,
      fromAngleRad: 0,
    },
  ]);
  assert.equal(summary.length, 2);
  assert.equal(summary[0].sourceId, 'sky_predator');
  assert.equal(summary[0].totalDamage, 30);
  assert.equal(summary[1].sourceId, 'toros');
  assert.equal(summary[1].hits, 2);
  assert.equal(summary[1].totalDamage, 26);

  // 6. 5s pre-contact threat warnings
  const threats = computeIncomingThreatWarnings({
    playerX: 0,
    playerZ: 0,
    playerYaw: 0,
    playerSpeedMps: 45,
    whirlwinds: [
      {
        id: 1,
        x: 0,
        z: 140,
        vx: 0,
        vz: -5,
        height: 40,
        baseRadius: 18,
        spinDir: 1,
        ageSec: 1,
        lifetimeSec: 90,
        strength: 1,
      },
      {
        id: 2,
        x: 800,
        z: 800,
        vx: 0,
        vz: 0,
        height: 40,
        baseRadius: 15,
        spinDir: 1,
        ageSec: 1,
        lifetimeSec: 90,
        strength: 1,
      },
    ],
  });
  assert.equal(threats.length, 1);
  assert.equal(threats[0].sourceId, 'salt_whirlwind');
  assert.ok(threats[0].timeToImpactSec > 0 && threats[0].timeToImpactSec <= THREAT_WARN_BEFORE_SEC);
});

test('v4.7 Scale (60-140m giants <=3km, yardangs, crashed ship tallest), Frontal Threats (>=70%, windup >=2s, cooldown >=20s, disengage 300m/120s), and Alien Forest', () => {
  // 1. Pacing constants exported
  assert.equal(GIANTS_PER_SEGMENT, 6);
  assert.equal(GIANT_MIN_SIZE_M, 60);
  assert.equal(GIANT_SCAN_RADIUS_KM, 3);
  assert.equal(FRONTAL_ATTACK_SHARE, 0.7);
  assert.equal(REAR_ATTACKS_PER_SEGMENT, 1);
  assert.equal(REAR_THREAT_WARN_BEFORE_SEC, 3);
  assert.equal(ATTACK_WINDUP_SEC, 2);
  assert.equal(SAME_SOURCE_COOLDOWN_SEC, 20);
  assert.equal(DISENGAGE_AFTER_HITS, 3);
  assert.equal(DISENGAGE_WINDOW_SEC, 60);
  assert.equal(DISENGAGE_DIST_M, 300);
  assert.equal(DISENGAGE_TIME_SEC, 120);
  assert.equal(TUMBLEWEED_FLOCKS, 2);
  assert.equal(TUMBLEWEED_FIELD_LEN_M, 300);
  assert.equal(MIMICS_PER_SEGMENT, 3);
  assert.equal(MIMIC_OPEN_DIST_M, 60);
  assert.equal(MIMIC_STRIKE_DIST_M, 25);
  assert.equal(QUICKSAND_PATCHES, 2);
  assert.equal(SQUID_FLOCK_EVERY_KM, 2);
  assert.ok(WORM_TELEGRAPH_SEC >= 2.0);
  assert.ok(SKY_PREDATOR_DIVE_TELEGRAPH_SEC >= 2.0);

  // 2. Giants, Yardangs, Crashed Ship & Alien Forest verified across crystal, canyon, and epicenter
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 3],
    ['epicenter', 15],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    for (const nf of route.nearFieldAudit) {
      assert.ok(
        nf.maxDistToGiantMeters <= GIANT_SCAN_RADIUS_KM * 1000,
        `${biome} seg ${nf.segmentIndex} maxDistToGiant ${nf.maxDistToGiantMeters} > 3000 m`,
      );
    }

    const allGiants = [...route.landmarks, ...route.horizonSilhouettes].filter(
      (g) => g.height >= GIANT_MIN_SIZE_M,
    );
    assert.ok(allGiants.length >= GIANTS_PER_SEGMENT * 3, `${biome} giant count too low`);

    // Crashed Ship strictly taller than every other generated mountain/giant/megastructure
    const maxNonShipHeight = Math.max(
      ...route.landmarks.map((l) => l.height),
      ...route.horizonSilhouettes.map((h) => h.height),
      ...route.horizonMegastructures.map((m) => m.height),
    );
    assert.ok(
      route.crashedShip.height > maxNonShipHeight,
      `${biome} crashedShip ${route.crashedShip.height} not > ${maxNonShipHeight}`,
    );

    // Yardangs + dedicated 200-400 m field stretch per segment + solid collision integrity (0/100)
    assert.equal(route.yardangFields.length, 3);
    for (const yf of route.yardangFields) {
      assert.ok(yf.lengthMeters >= 200 && yf.lengthMeters <= 400);
    }
    for (const yd of route.yardangs) {
      assert.ok(yd.length / Math.max(0.5, yd.width) < 20, `Yardang XZ aspect >= 20`);
    }
    const probe = runCollisionProbe100(route);
    assert.equal(probe.passThroughs, 0);

    // Alien Forest norms: Tumbleweed, Stone Mimic, Quicksand, Weathervane Squid
    assert.equal(route.tumbleweedFieldStretches.length, 3);
    for (const twf of route.tumbleweedFieldStretches) {
      assert.ok(twf.lengthMeters >= 200 && twf.lengthMeters <= 400);
    }
    assert.ok(route.tumbleweedFlocks.length >= TUMBLEWEED_FLOCKS * 3);
    assert.ok(route.stoneMimics.length >= 6 && route.stoneMimics.length <= 12);
    assert.ok(route.quicksandPatches.length >= 3 && route.quicksandPatches.length <= 9);
    for (const qp of route.quicksandPatches) {
      const diam = qp.radius * 2;
      assert.ok(diam >= 20 && diam <= 60, `Quicksand diam ${diam} outside 20..60m`);
    }
    assert.ok(route.squidFlocks.length >= 3);
  }

  // 3. Sky Predator circles in FRONT hemisphere >= 3.0s BEFORE diving with >= 2.0s windup & ZERO pop-in warnings
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const startPose = sampleOpenCatmullRom(route.controlPoints, 240)[12];
  const sp = route.skyPredators[0];
  sp.cooldownSec = 0;
  sp.disengagedTimerSec = 0;
  const skyCircle = updateSkyPredators({
    skyPredators: [sp],
    openTerrainExposureSec: 25,
    dt: 0.1,
    playerX: startPose.x,
    playerZ: startPose.z,
    playerSpeedMps: 50,
    playerForwardX: 0,
    playerForwardZ: 1,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(skyCircle.circleStarted, true);
  assert.equal(sp.phase, 'pre_dive_circle');
  assert.ok((sp.circleTimerSec ?? 0) >= CIRCLE_BEFORE_STRIKE_SEC - 0.1);
  assert.equal(skyCircle.activeShadow.active, true);

  let skyStart = skyCircle;
  for (let c = 0; c < 31; c++) {
    skyStart = updateSkyPredators({
      skyPredators: [sp],
      openTerrainExposureSec: 0,
      dt: 0.1,
      playerX: startPose.x,
      playerZ: startPose.z + (c + 1) * 5,
      playerSpeedMps: 50,
      playerForwardX: 0,
      playerForwardZ: 1,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
    });
    if (skyStart.diveStarted) break;
  }
  const pFinalZ = startPose.z + 150;
  assert.equal(skyStart.diveStarted, true);
  assert.equal(sp.phase, 'diving');
  assert.equal(classifyAttackHemisphere(startPose.x, pFinalZ, 0, sp.strikeX, sp.strikeZ), 'front');
  assert.ok(sp.diveTimerSec >= ATTACK_WINDUP_SEC);
  const skyAlerts = computeIncomingThreatWarnings({
    playerX: startPose.x,
    playerZ: pFinalZ,
    playerYaw: 0,
    playerSpeedMps: 50,
    skyPredators: [sp],
  });
  assert.equal(skyAlerts.length, 1);
  assert.ok(skyAlerts[0].timeToImpactSec >= 2.0, `Expected >=2.0s warning, got ${skyAlerts[0].timeToImpactSec}`);

  // 4. Attack Hemisphere Audit: >= 70% front, <= 1 rear per segment, windup >= 2s
  const sampleTelemetry = [
    { sourceId: 'sky_predator' as const, hemisphere: 'front' as const, windupSec: 2.6, warnSec: 2.6, segmentIndex: 1 as const, elapsedSec: 12 },
    { sourceId: 'desert_worm' as const, hemisphere: 'front' as const, windupSec: 2.4, warnSec: 2.4, segmentIndex: 1 as const, elapsedSec: 28 },
    { sourceId: 'tumbleweed_whisper' as const, hemisphere: 'front' as const, windupSec: 2.2, warnSec: 3.5, segmentIndex: 2 as const, elapsedSec: 48 },
    { sourceId: 'stone_mimic' as const, hemisphere: 'front' as const, windupSec: 2.0, warnSec: 3.0, segmentIndex: 2 as const, elapsedSec: 72 },
    { sourceId: 'predator_duel' as const, hemisphere: 'side' as const, windupSec: 2.0, warnSec: 4.0, segmentIndex: 3 as const, elapsedSec: 94 },
    { sourceId: 'sky_predator' as const, hemisphere: 'front' as const, windupSec: 2.6, warnSec: 2.6, segmentIndex: 3 as const, elapsedSec: 120 },
    { sourceId: 'predator_duel' as const, hemisphere: 'front' as const, windupSec: 2.0, warnSec: 4.0, segmentIndex: 1 as const, elapsedSec: 145 },
    { sourceId: 'desert_worm' as const, hemisphere: 'front' as const, windupSec: 2.4, warnSec: 2.4, segmentIndex: 2 as const, elapsedSec: 170 },
    { sourceId: 'tumbleweed_whisper' as const, hemisphere: 'front' as const, windupSec: 2.1, warnSec: 3.2, segmentIndex: 3 as const, elapsedSec: 195 },
    { sourceId: 'predator_duel' as const, hemisphere: 'rear' as const, windupSec: 2.0, warnSec: 3.2, segmentIndex: 2 as const, elapsedSec: 220 },
  ];
  const hemiAudit = auditAttackHemispheres(sampleTelemetry);
  assert.ok(hemiAudit.frontShare >= FRONTAL_ATTACK_SHARE);
  assert.ok(hemiAudit.maxRearPerSegment <= REAR_ATTACKS_PER_SEGMENT);
  assert.ok(hemiAudit.minWindupSec >= ATTACK_WINDUP_SEC);
  assert.ok(hemiAudit.minRearWarnSec >= REAR_THREAT_WARN_BEFORE_SEC);

  // 5. Same-source >= 20s cooldown + 3 hits in 60s -> 120s disengage
  const tracker = createSourceFairnessTracker();
  const h1 = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 10, playerX: 0, playerZ: 0, sourceType: 'moving' });
  assert.equal(h1.allowed, true);
  assert.equal(h1.triggeredDisengage, false);
  const blockedCooldown = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 25, playerX: 0, playerZ: 100, sourceType: 'moving' });
  assert.equal(blockedCooldown.allowed, false);
  assert.equal(blockedCooldown.reason, 'cooldown');
  const h2 = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 31, playerX: 0, playerZ: 200, sourceType: 'moving' });
  assert.equal(h2.allowed, true);
  const h3 = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 52, playerX: 0, playerZ: 400, sourceType: 'moving' });
  assert.equal(h3.allowed, true);
  assert.equal(h3.triggeredDisengage, true);
  const whileDisengaged = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 95, playerX: 0, playerZ: 800, sourceType: 'moving' });
  assert.equal(whileDisengaged.allowed, false);
  assert.equal(whileDisengaged.reason, 'disengaged');
  const afterDisengage = evaluateSourceHitFairness({ tracker, sourceId: 'sky_predator', elapsedSec: 175, playerX: 0, playerZ: 1500, sourceType: 'moving' });
  assert.equal(afterDisengage.allowed, true);

  // 6. Alien Forest interactive physics tests (Tumbleweed, Mimic, Quicksand, Squids)
  const fl0 = route.tumbleweedFlocks[0];
  const twHit = updateTumbleweedFlocks({
    flocks: [fl0],
    dt: 0.016,
    playerX: fl0.x + fl0.members[0].offsetX,
    playerY: fl0.y + 0.5,
    playerZ: fl0.z + fl0.members[0].offsetZ,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(twHit.hitTriggered, true);
  assert.equal(twHit.hullDamage, 9);
  assert.equal(twHit.stepDrop, 1);

  const sm0 = route.stoneMimics[0];
  const smOpen = updateStoneMimics({
    mimics: [sm0],
    dt: 0.1,
    playerX: sm0.x + 50,
    playerY: sm0.y,
    playerZ: sm0.z,
  });
  assert.equal(smOpen.openedThisFrame, true);
  assert.equal(sm0.phase, 'opening');

  const qp0 = route.quicksandPatches[0];
  const qsRes = updateQuicksandPatches({
    patches: [qp0],
    dt: 0.1,
    playerX: qp0.x,
    playerZ: qp0.z,
    speed: 30,
    maxSpeed: 60,
    throttleHeld: true,
    driftHeld: true,
    sinkingSec: 2.0,
  });
  assert.equal(qsRes.inPatch, true);
  assert.equal(qsRes.escapedWithSurge, true);
  assert.equal(qsRes.hullDamage, 0);

  const sq0 = route.squidFlocks[0];
  const sqRes = updateSquidFlocks({
    flocks: [sq0],
    dt: 0.1,
    playerX: sq0.x,
    playerY: sq0.y + 1,
    playerZ: sq0.z,
    elapsedSec: 10,
  });
  assert.ok(sqRes.passedFlock !== null);
  assert.equal(sqRes.radarHighlightSec, 5.0);

  // 7. 3D Scene build check for all v4.7 geometry (0 ribbons, 0 OctahedronGeometry)
  const scene = new THREE.Scene();
  const textures = makeDummyTextureSet();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'canyon',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    yardangs: route.yardangs,
    obstacles: route.obstacles,
    ravines: route.ravines,
    deepRavines: route.deepRavines,
    bitumenLakes: route.bitumenLakes,
    predatorDuels: route.predatorDuels,
    skyPredators: route.skyPredators,
    tumbleweedFlocks: route.tumbleweedFlocks,
    stoneMimics: route.stoneMimics,
    quicksandPatches: route.quicksandPatches,
    squidFlocks: route.squidFlocks,
    crashedShip: route.crashedShip,
    alienArtifacts: route.alienArtifacts,
    horizonMegastructures: route.horizonMegastructures,
    alienLayer: route.alienLayer,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.ok(built.tumbleweedInstanced !== null);
  assert.equal(built.stoneMimicMeshes.length, route.stoneMimics.length);
  assert.equal(built.quicksandUniforms.length, route.quicksandPatches.length);
  assert.ok(built.squidInstanced !== null);
  assert.equal(countRibbonMeshes(scene), 0);
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('v5.0 low-altitude hover ships, 15m ceiling monitor, 200-800m colossi, and zero-pill radio rules', () => {
  // 1. Hover glide keeps ship 1-4 m above terrain across speeds and turns
  assert.equal(HOVER_HEIGHT_M, 2);
  assert.equal(HOP_MAX_M, 12);
  assert.equal(CEILING_M, 15);
  assert.equal(CEILING_GRACE_SEC, 3);
  assert.ok(FOG_END >= 10000 && FOG_START >= 1800);

  const hoverSlow = computeHoverRestY(10, 0, 0);
  const hoverFast = computeHoverRestY(10, 1.5, 45);
  assert.ok(hoverSlow - 10 >= 1 && hoverSlow - 10 <= 4);
  assert.ok(hoverFast - 10 >= 1 && hoverFast - 10 <= 4);

  // 2. Hop and ramps stay clamped <= 12 m (< 15 m ceiling)
  const clamped = clampHopAltitude(28, 12, 10);
  assert.ok(clamped.py <= 10 + HOP_MAX_M + 0.001);
  assert.equal(clamped.vy, 0);

  // 3. Ceiling monitor (> 15 m): alert immediately, thruster cutoff + DQ after 3 s
  const below = stepCeilingMonitor({ altitudeM: 14.5, prevBreaching: false, breachSec: 0, dt: 1.0 });
  assert.equal(below.breaching, false);
  assert.equal(below.nextBreachSec, 0);
  assert.equal(below.disqualified, false);

  const enter = stepCeilingMonitor({ altitudeM: 16.2, prevBreaching: false, breachSec: 0, dt: 0.5 });
  assert.equal(enter.breaching, true);
  assert.equal(enter.risingEdge, true);
  assert.equal(enter.nextBreachSec, 0.5);
  assert.equal(enter.disqualified, false);

  const dq = stepCeilingMonitor({ altitudeM: 18.0, prevBreaching: true, breachSec: 2.7, dt: 0.5 });
  assert.equal(dq.breaching, true);
  assert.equal(dq.disqualified, true);
  assert.equal(DAMAGE_SOURCES.ceiling.nameRu, 'ПОТОЛОК');

  // 4. Colossi: 3 per segment, 200-800 m tall, >=1 near spline per segment across biomes
  for (const biome of ['crystal', 'canyon', 'spore', 'storm', 'needle', 'epicenter'] as const) {
    const route = generateSegmentedStageRoute(1001, biome, 1, 1);
    const tallColossi = [...route.landmarks, ...route.horizonSilhouettes].filter(
      (m) => m.height >= COLOSSUS_MIN_M,
    );
    assert.ok(
      tallColossi.length >= COLOSSUS_PER_SEGMENT * SEGMENTS_PER_STAGE,
      `Biome ${biome} expected >= 9 colossi >=200m, got ${tallColossi.length}`,
    );
    const maxHeight = Math.max(...tallColossi.map((m) => m.height));
    assert.ok(maxHeight >= 280 && maxHeight <= 850, `Biome ${biome} maxHeight=${maxHeight}`);
    assert.ok(route.crashedShip && route.crashedShip.height >= 800);
    assert.equal(COLOSSUS_SCAN_RADIUS, 10);
    assert.equal(COLOSSUS_NEAR_SPLINE, 1);
  }

  // 5. Character radio warnings are concise (<= 8 words) and non-empty
  for (const sourceId of ['salt_whirlwind', 'desert_worm', 'missed_gate', 'ceiling'] as const) {
    const line = buildCharacterRadioWarning({
      speakerId: 'taka',
      sourceId,
      relativeBearingRad: 0.4,
    });
    assert.ok(line.textEn.split(/\s+/).length <= 8);
    assert.ok(line.textRu.split(/\s+/).length <= 8);
  }
});

test('v5.1 Motivated Sinuosity (>=1.3, <=1.5km straight, <=2km turn, >=6 bends, cause <=200m), 4-Species Threat Menagerie & Barchan Glide', () => {
  // 1. Exported v5.1 constants
  assert.equal(SINUOSITY_MIN, 1.3);
  assert.equal(STRAIGHT_MAX_KM, 1.5);
  assert.equal(TURN_EVERY_KM, 2);
  assert.equal(BENDS_PER_SEGMENT, 6);
  assert.equal(BEND_CAUSE_RADIUS_M, 200);
  assert.equal(THREAT_SPECIES_MIN, 4);
  assert.equal(THREAT_ENCOUNTERS_MIN, 3);
  assert.equal(ATTACK_EVERY_SEC, 75);
  assert.equal(ATTACKS_PER_SEGMENT, 8);
  assert.equal(FRONTAL_SHARE, 0.7);
  assert.equal(SAME_SOURCE_COOLDOWN, 20);
  assert.equal(DUNE_BELTS_PER_SEG, 4);
  assert.equal(DUNE_BELT_EVERY_KM, 3);
  assert.equal(DUNE_HEIGHT_M, 5.5);
  assert.equal(JUMP_HEIGHT_M, 4);
  assert.equal(GLIDE_TIME_SEC, 3);
  assert.equal(GLIDE_SINK_MPS, 1);
  assert.equal(GLIDE_DISTANCE_M, 150);

  // 2. Route sinuosity, motivated bends, threat menagerie counts, and barchan belts across stages
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 3],
    ['epicenter', 15],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    assert.equal(route.sinuosityAudit.length, SEGMENTS_PER_STAGE);
    for (const sa of route.sinuosityAudit) {
      assert.ok(sa.sinuosityRatio >= SINUOSITY_MIN, `${biome} seg ${sa.segmentIndex} sinuosity ${sa.sinuosityRatio} < 1.3`);
      assert.ok(sa.maxStraightKm <= STRAIGHT_MAX_KM, `${biome} seg ${sa.segmentIndex} maxStraight ${sa.maxStraightKm}km > 1.5`);
      assert.ok(sa.maxTurnGapKm <= TURN_EVERY_KM, `${biome} seg ${sa.segmentIndex} maxTurnGap ${sa.maxTurnGapKm}km > 2.0`);
      assert.ok(sa.bendsCount >= BENDS_PER_SEGMENT, `${biome} seg ${sa.segmentIndex} bends ${sa.bendsCount} < 6`);
      assert.ok(sa.hooksCount >= 2, `${biome} seg ${sa.segmentIndex} hooks ${sa.hooksCount} < 2`);
      assert.ok(sa.colossusBypassCount >= 1, `${biome} seg ${sa.segmentIndex} colossus bypass < 1`);
      assert.ok(sa.dipCount >= 1, `${biome} seg ${sa.segmentIndex} dip < 1`);
      assert.ok(sa.maxCauseDistM <= BEND_CAUSE_RADIUS_M, `${biome} seg ${sa.segmentIndex} maxCauseDist ${sa.maxCauseDistM}m > 200`);
      assert.ok(sa.minTurnRadiusM >= 66, `${biome} seg ${sa.segmentIndex} turn radius ${sa.minTurnRadiusM}m < 3x car turn radius`);
    }

    assert.ok(route.sandJumpers.length >= THREAT_ENCOUNTERS_MIN, `${biome} sandJumpers < 3`);
    assert.ok(route.wedgewings.length >= THREAT_ENCOUNTERS_MIN, `${biome} wedgewings < 3`);
    assert.ok(route.reaperSwarms.length >= THREAT_ENCOUNTERS_MIN, `${biome} reaperSwarms < 3`);
    assert.ok(route.boneHerders.length >= THREAT_ENCOUNTERS_MIN, `${biome} boneHerders < 3`);

    assert.equal(route.duneBelts.length, DUNE_BELTS_PER_SEG * SEGMENTS_PER_STAGE);
    for (const belt of route.duneBelts) {
      assert.ok(belt.dunes.length >= 2, `${biome} belt ${belt.id} < 2 dunes`);
      for (const dune of belt.dunes) {
        assert.ok(dune.heightM >= 3 && dune.heightM <= 8, `${biome} dune height ${dune.heightM} outside 3..8m`);
      }
    }
  }

  // 3. Threat Menagerie damage specs & behavior loops
  assert.equal(DAMAGE_SOURCES.sand_jumper.maxDamage, 15);
  assert.equal(DAMAGE_SOURCES.wedgewing.maxDamage, 12);
  assert.equal(DAMAGE_SOURCES.reaper_swarm.maxDamage, 8);
  assert.equal(DAMAGE_SOURCES.bone_herder.maxDamage, 25);

  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);

  // 3a. Sand Jumper: dormant -> funnel (>=2s) -> leaping -> hit (15) & cooldown 20s
  const sj = { ...route.sandJumpers[0], cooldownSec: 0, disengagedTimerSec: 0, phase: 'dormant' as const };
  const sjFunnel = updateSandJumpers({
    jumpers: [sj],
    dt: 0.1,
    playerX: sj.homeX,
    playerY: sj.y + 4,
    playerZ: sj.homeZ - 110,
    playerYaw: 0,
    playerSpeedMps: 50,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(sjFunnel.triggeredFunnel, true);
  assert.equal(sj.phase, 'funnel');
  assert.ok(sj.timerSec >= ATTACK_WINDUP_SEC);

  for (let s = 0; s < 25; s++) {
    updateSandJumpers({
      jumpers: [sj],
      dt: 0.1,
      playerX: sj.leapEndX,
      playerY: sj.y + 2,
      playerZ: sj.leapEndZ,
      playerYaw: 0,
      playerSpeedMps: 50,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
    });
  }
  assert.ok(sj.phase === 'leaping' || sj.phase === 'burrowed');

  // 3b. Wedgewing: perched -> circling (>= 3.0 s) -> diving (2.2s) -> strike (12) & cooldown_perch (120s)
  const ww = { ...route.wedgewings[0], disengagedTimerSec: 0, phase: 'perched' as const };
  const wwCircle = updateWedgewings({
    wedgewings: [ww],
    dt: 0.1,
    playerX: ww.perchX,
    playerY: 12,
    playerZ: ww.perchZ - 160,
    playerYaw: 0,
    playerSpeedMps: 50,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(wwCircle.startedCircle, true);
  assert.equal(ww.phase, 'circling');
  assert.ok(ww.circleTimerSec >= CIRCLE_BEFORE_STRIKE_SEC - 0.1);

  let wwDiveStarted = false;
  for (let c = 0; c < 32; c++) {
    const cStep = updateWedgewings({
      wedgewings: [ww],
      dt: 0.1,
      playerX: ww.perchX,
      playerY: 12,
      playerZ: ww.perchZ - 160 + (c + 1) * 4,
      playerYaw: 0,
      playerSpeedMps: 50,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
    });
    if (cStep.startedDive) {
      wwDiveStarted = true;
      break;
    }
  }
  assert.equal(wwDiveStarted, true);
  assert.equal(ww.phase, 'diving');
  assert.ok(ww.diveTimerSec >= 2.0);

  let wwHit = null;
  for (let s = 0; s < 28; s++) {
    const step = updateWedgewings({
      wedgewings: [ww],
      dt: 0.1,
      playerX: ww.strikeX,
      playerY: ww.strikeY + 2,
      playerZ: ww.strikeZ,
      playerYaw: 0,
      playerSpeedMps: 50,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
    });
    if (step.hit) wwHit = step.hit;
  }
  assert.ok(wwHit !== null && wwHit.damage === 12);
  assert.equal(ww.phase, 'cooldown_perch');

  // 3c. Reaper Swarm: blade contact deals 8 & sets 20s cooldown
  const rs = route.reaperSwarms[0];
  const m0 = rs.members[0];
  const pNormX = -rs.windDirZ;
  const pNormZ = rs.windDirX;
  const hitMx = rs.x + pNormX * m0.offsetX + rs.windDirX * m0.offsetZ;
  const hitMz = rs.z + pNormZ * m0.offsetX + rs.windDirZ * m0.offsetZ;
  const rsRes = updateReaperSwarms({
    swarms: [rs],
    dt: 0.016,
    timeSec: 0,
    playerX: hitMx,
    playerY: rs.y + m0.offsetY,
    playerZ: hitMz,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.ok(rsRes.hit !== null && rsRes.hit.damage === 8);
  assert.equal(rs.cooldownSec, SAME_SOURCE_COOLDOWN);

  // 3d. Bone Herder: grazing -> feinting (>=2s windup) -> head-on ram deals 25
  const bh = { ...route.boneHerders[0], cooldownSec: 0, disengagedTimerSec: 0, phase: 'grazing' as const };
  const bhFeint = updateBoneHerders({
    herders: [bh],
    dt: 0.1,
    playerX: bh.x,
    playerY: bh.y + 2,
    playerZ: bh.z - 90,
    playerYaw: 0,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(bhFeint.startedFeint, true);
  assert.equal(bh.phase, 'feinting');
  assert.ok(bh.timerSec >= ATTACK_WINDUP_SEC);
  const bhRam = updateBoneHerders({
    herders: [bh],
    dt: 0.1,
    playerX: bh.x,
    playerY: bh.y + 2,
    playerZ: bh.z,
    playerYaw: 0,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.ok(bhRam.hit !== null && bhRam.hit.damage === 25);

  // 4. Barchan Dune geometry evaluation & Aerodynamic Glide physics
  const testBelt = route.duneBelts[0];
  const primaryDune = testBelt.dunes[0];
  const crestEval = evaluateBarchanDuneSurface(primaryDune.x, primaryDune.z, [testBelt]);
  assert.equal(crestEval.onCrest, true);
  assert.ok(crestEval.deltaY >= 2 && crestEval.deltaY <= 6);

  const launchVy = computeDuneTakeoffVy(60);
  const baseTerrainY = primaryDune.y + HOVER_HEIGHT_M;
  let py = primaryDune.y + crestEval.deltaY + HOVER_HEIGHT_M;
  let vy = launchVy;
  let glideElapsed = 0;
  let maxPeakAboveCrest = 0;
  let distM = 0;
  let landedCleanly = false;
  for (let tick = 0; tick < 260; tick++) {
    const dt = 0.02;
    const step = computeDuneGlideStep({
      py,
      vy,
      hoverRestY: baseTerrainY,
      glideElapsedSec: glideElapsed,
      dt,
    });
    py = step.nextPy;
    vy = step.nextVy;
    glideElapsed = step.nextGlideElapsedSec;
    distM += 52 * dt;
    maxPeakAboveCrest = Math.max(maxPeakAboveCrest, py - (primaryDune.y + crestEval.deltaY + HOVER_HEIGHT_M));
    if (step.landed) {
      landedCleanly = true;
      break;
    }
  }
  assert.equal(landedCleanly, true);
  assert.ok(maxPeakAboveCrest >= 3.0 && maxPeakAboveCrest <= 5.2, `Peak above crest ${maxPeakAboveCrest}m outside 3..5m`);
  assert.ok(glideElapsed >= 2.0 && glideElapsed <= 4.0, `Glide time ${glideElapsed}s outside 2..4s`);
  assert.ok(distM >= 100 && distM <= 200, `Glide dist ${distM}m outside 100..200m`);
  assert.ok(py - baseTerrainY < CEILING_M);

  // 5. 3D scene build verification for v5.1 meshes (0 ribbons, 0 OctahedronGeometry)
  const scene = new THREE.Scene();
  const textures = makeDummyTextureSet();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: 'crystal',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    yardangs: route.yardangs,
    obstacles: route.obstacles,
    ravines: route.ravines,
    deepRavines: route.deepRavines,
    bitumenLakes: route.bitumenLakes,
    predatorDuels: route.predatorDuels,
    skyPredators: route.skyPredators,
    tumbleweedFlocks: route.tumbleweedFlocks,
    stoneMimics: route.stoneMimics,
    quicksandPatches: route.quicksandPatches,
    squidFlocks: route.squidFlocks,
    sandJumpers: route.sandJumpers,
    wedgewings: route.wedgewings,
    reaperSwarms: route.reaperSwarms,
    boneHerders: route.boneHerders,
    duneBelts: route.duneBelts,
    crashedShip: route.crashedShip,
    alienArtifacts: route.alienArtifacts,
    horizonMegastructures: route.horizonMegastructures,
    alienLayer: route.alienLayer,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.equal(built.sandJumperGroups.length, route.sandJumpers.length);
  assert.equal(built.wedgewingGroups.length, route.wedgewings.length);
  assert.ok(built.reaperSwarmInstanced !== null);
  assert.equal(built.boneHerderGroups.length, route.boneHerders.length);
  assert.equal(countRibbonMeshes(scene), 0);
  assert.equal(countOctahedronGeometries(scene), 0);
  built.dispose();
});

test('31. v5.2 Dali Anatomy, Solid Continuous Barchans (100-pt), Eroded Strata Mountains, and Non-Furniture Alien Catalog', () => {
  // 1. Pacing & anatomy invariants
  assert.ok(LEG_LENGTH_BODY_RATIO >= 3);
  assert.ok(BODY_HEIGHT_M >= 3 && BODY_HEIGHT_M <= 10);
  assert.ok(HARVESTMAN_SIZE_M >= 8 && HARVESTMAN_SIZE_M <= 15);
  assert.equal(DUNE_COLLIDER_POINTS, 100);
  assert.equal(DAMAGE_SOURCES.stilt_strider.maxDamage, 22);

  // 2. 100-point continuous solid barchan probe across Crystal, Canyon, Epicenter
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 4],
    ['epicenter', 15],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    const probe = runBarchanDuneCollisionProbe100(route, biome);
    assert.equal(probe.probed, 100, `${biome} probed=${probe.probed}`);
    assert.equal(probe.passThroughs, 0, `${biome} barchan probe failed: ${probe.report}`);
    assert.equal(probe.solidTerrainIntegrated, true);
    assert.ok(probe.maxShadowGapM <= 0.1, `shadow gap ${probe.maxShadowGapM}m > 0.1m`);

    // Dune terrain color mix identifies slope/crest zones smoothly
    const d0 = route.duneBelts[0].dunes[0];
    const mix = computeDuneBeltTerrainColorMix(d0.x, d0.z, route.duneBelts);
    assert.equal(mix.isDune, true);
    assert.ok(mix.duneWeight > 0.35);

    // Stilt striders spawned per stage (>= 6)
    assert.ok(route.stiltStriders.length >= 6, `${biome} expected >= 6 stiltStriders`);
  }

  // 3. Giant Harvestman fly-under clearance vs stilt-leg solid collision
  const crystalRoute = generateSegmentedStageRoute(4100, 'crystal', 1, 1);
  const harvestman = crystalRoute.bigAnimals[0];
  assert.ok(harvestman, 'bigAnimals (giant_harvestman) must exist');
  const legAnchors = getGiantHarvestmanLegAnchors(harvestman, 0);
  assert.equal(legAnchors.length, 8);

  // Center under suspended belly (at y + HOVER_HEIGHT_M) is pass-through (no collision!)
  const underBelly = resolveSolidWorldCollisions({
    px: harvestman.x,
    pz: harvestman.z,
    py: harvestman.y + HOVER_HEIGHT_M,
    playerYaw: 0,
    speed: 30,
    currentStep: 4,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'classic',
    playerRadius: 1.8,
    colliders: [],
    bigAnimals: [harvestman],
    cooldownMap: new Map(),
  });
  assert.equal(underBelly.collided, false, 'Craft must pass cleanly beneath Giant Harvestman torso');

  // Direct hit on one of the 8 stilt legs collides cleanly and stays within <= 30 cap
  const hitLeg = resolveSolidWorldCollisions({
    px: legAnchors[0].x + 0.4,
    pz: legAnchors[0].z,
    py: harvestman.y + HOVER_HEIGHT_M,
    playerYaw: 0,
    speed: 30,
    currentStep: 4,
    durability: 100,
    subsystems: createPristineSubsystems(),
    difficulty: 'classic',
    playerRadius: 1.8,
    colliders: [],
    bigAnimals: [harvestman],
    cooldownMap: new Map(),
  });
  assert.equal(hitLeg.collided, true);
  assert.equal(hitLeg.hitKind, 'big_animal');

  // 4. Stilt Strider state machine: stalking -> windup -> charging -> hit (22 dmg)
  const ss = { ...crystalRoute.stiltStriders[0], cooldownSec: 0, disengagedTimerSec: 0, phase: 'stalking' as const };
  const windupRes = updateStiltStriders({
    striders: [ss],
    dt: 0.1,
    playerX: ss.x,
    playerY: ss.y + 1.5,
    playerZ: ss.z - 100,
    playerYaw: 0,
    sampledPoints: crystalRoute.sampledPoints,
    biome: 'crystal',
    duneBelts: crystalRoute.duneBelts,
  });
  assert.equal(windupRes.startedWindup, true);
  assert.equal(ss.phase, 'windup');
  assert.ok(ss.timerSec >= ATTACK_WINDUP_SEC);

  let ssHit = null;
  for (let tick = 0; tick < 35; tick++) {
    const res = updateStiltStriders({
      striders: [ss],
      dt: 0.1,
      playerX: ss.x,
      playerY: ss.y + 1.5,
      playerZ: ss.z,
      playerYaw: 0,
      sampledPoints: crystalRoute.sampledPoints,
      biome: 'crystal',
      duneBelts: crystalRoute.duneBelts,
    });
    if (res.hit) {
      ssHit = res.hit;
      break;
    }
  }
  assert.ok(ssHit !== null && ssHit.sourceId === 'stilt_strider' && ssHit.damage === 22);

  // 5. Eroded Strata & Talus propRecipes verification
  const mountainIds: PropRecipeId[] = ['mesa', 'hoodoo', 'canyon_arch', 'salt_dome', 'giant_toros'];
  for (const id of mountainIds) {
    const rec = buildPropRecipeById(id, 'canyon', 0);
    assert.ok(rec.partCount >= 4, `Mountain recipe ${id} expected >= 4 eroded strata/talus parts`);
    const group = createPropRecipeGroup(id, 'canyon', 0);
    assert.ok(group.children.length >= 2 && rec.partCount >= 4);
  }

  // 6. Alien Catalog Furniture & 90-deg slab audit (must match 0 forbidden words & 0 90-deg slabs)
  const audit = auditAlienCatalogFurniture(ITEM_CHECK_WORDS);
  assert.ok(audit.totalChecked >= 13);
  assert.equal(audit.furnitureMatches, 0, `Forbidden furniture words matched: ${JSON.stringify(audit.entries.filter((e) => e.matchedForbiddenWords.length > 0))}`);
  assert.equal(audit.hasAny90DegSlab, false);
});

test('32. v5.3 Enemy in Face, Living Ecology Drama & Zero Pi-Frames / Zero Grey Concrete / >=6m Dalí Herds (Passports #54-56)', () => {
  assert.equal(CIRCLE_BEFORE_STRIKE_SEC, 3);
  assert.equal(DRAMA_EVERY_MIN, 2.5);
  assert.equal(WORM_HUNT_PER_SEGMENT, 1);
  assert.equal(PREDATOR_FIGHT_PER_SEG, 1);
  assert.equal(HERD_MIN_HEIGHT_M, 6);
  assert.equal(FORBIDDEN_FRAMES.length, 4);

  const stage = CAMPAIGN_STAGES[0];
  const route = generateSegmentedStageRoute(1001, stage.biome, stage.stageNumber, stage.intensity);
  const canyonRoute = generateSegmentedStageRoute(2002, 'canyon', 2, 1.3);

  // 1. No horizon Pi-frame arches; zero monochrome grey concrete; zero <2m fauna; Dalí stilt herds 6..15 m
  const texSet = makeDummyTextureSet();
  const scene = new THREE.Scene();
  const built = buildOpenTerrainEnvironment({
    scene,
    biome: stage.biome,
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    yardangs: route.yardangs,
    obstacles: route.obstacles,
    ravines: route.ravines,
    deepRavines: route.deepRavines,
    bitumenLakes: route.bitumenLakes,
    predatorDuels: route.predatorDuels,
    skyPredators: route.skyPredators,
    tumbleweedFlocks: route.tumbleweedFlocks,
    stoneMimics: route.stoneMimics,
    quicksandPatches: route.quicksandPatches,
    squidFlocks: route.squidFlocks,
    sandJumpers: route.sandJumpers,
    wedgewings: route.wedgewings,
    reaperSwarms: route.reaperSwarms,
    boneHerders: route.boneHerders,
    bigAnimals: route.bigAnimals,
    stiltStriders: route.stiltStriders,
    duneBelts: route.duneBelts,
    crashedShip: route.crashedShip,
    alienArtifacts: route.alienArtifacts,
    horizonMegastructures: route.horizonMegastructures,
    alienLayer: route.alienLayer,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures: texSet,
    graphics: 'medium',
    isSoftwareGl: true,
    denseFog: false,
  });

  const sceneAudit = auditBuiltSceneInventory(built.group);
  assert.equal(sceneAudit.freestandingPiFramesCount, 0, 'Must have 0 freestanding Pi-frame portals outside pennant gates');
  assert.equal(sceneAudit.unpaintedGreyMeshesCount, 0, 'Must have 0 unpainted monochrome grey concrete meshes');
  assert.equal(sceneAudit.smallBeastsCount, 0, 'Must have 0 beasts smaller than 2m');
  assert.equal(sceneAudit.herdsBelowMinHeight, 0, 'Must have 0 stilt herds below 6m');
  assert.equal(countRibbonMeshes(built.group), 0);
  assert.equal(countOctahedronGeometries(built.group), 0);

  const zazAudit = auditNoZazhopinskFrames({ route, sceneAudit });
  assert.equal(zazAudit.passed, true, `Anti-Zazhopinsk audit failed: ${JSON.stringify(zazAudit)}`);
  assert.equal(zazAudit.horizonMegastructureArchesCount, 0);
  assert.ok(zazAudit.minHerdHeightM >= HERD_MIN_HEIGHT_M && zazAudit.minHerdHeightM <= 15);
  assert.ok(zazAudit.stoneEatersMinHeightM >= 2.0);
  assert.equal(auditNoZazhopinskFrames({ route: canyonRoute }).passed, true);

  // 2. Dalí stilt herd panic wave accelerates toward horizon when worm hunt triggers
  const herds = createFaunaHerds(route.sampledPoints, 1001, 2);
  const preX = herds[0].centerX;
  const preZ = herds[0].centerZ;
  triggerHerdPanicWave(herds[0], preX - 20, preZ - 20, 7.5);
  for (let i = 0; i < 15; i++) {
    updateFaunaHerds(herds, 0.2, route.sampledPoints, route.cumulativeMeters, 500, 0, 0, 1, 0.2, new Set());
  }
  assert.equal(herds[0].panicWaveApplied, true);
  assert.ok(Math.hypot(herds[0].centerX - preX, herds[0].centerZ - preZ) > 60, 'Panic herd must sprint away toward horizon');

  // 3. Living Ecology Drama Director: >= 4 events/segment, zero repeating types, 1-2 worm hunts (300-600m + panic), >=1 fight (5-10s), 0 player damage
  for (const segIdx of [1, 2, 3] as const) {
    const sim = simulateEcologyDramaSegment({
      segmentIndex: segIdx,
      durationSec: 540,
      sampledPoints: route.sampledPoints,
      biome: stage.biome,
      seed: 1001 + segIdx,
    });
    assert.ok(sim.eventsCount >= 4, `Segment ${segIdx} expected >= 4 drama events, got ${sim.eventsCount}`);
    assert.ok(sim.wormHuntsCount >= 1 && sim.wormHuntsCount <= 3, `Segment ${segIdx} worm hunts = ${sim.wormHuntsCount}`);
    assert.ok(sim.predatorFightsCount >= PREDATOR_FIGHT_PER_SEG, `Segment ${segIdx} fights = ${sim.predatorFightsCount}`);
    assert.equal(sim.hasConsecutiveRepeat, false, 'Drama events must never repeat back-to-back');
    assert.equal(sim.allInForwardFov, true, 'All drama events must occur in player forward FOV');
    assert.equal(sim.allWormHuntsIn300to600m, true, 'All worm hunts must occur 300-600 m off-route');
    assert.equal(sim.allFightsIn5to10s, true, 'All predator skirmishes must last 5-10 s');
    assert.equal(sim.allZeroPlayerDamage, true, 'Ecology drama must deal 0 player damage');
    assert.equal(sim.herdPanicTriggeredOnHunt, true, 'Worm hunt must trigger herd panic wave');
  }

  // 4. v5.2 regressions remain green: 100-pt solid barchan collision probe (0/100) + Alien catalog (0 hits)
  const barchanProbe = runBarchanDuneCollisionProbe100(route, stage.biome);
  assert.equal(barchanProbe.passThroughs, 0);
  const alienCheck = auditAlienCatalogFurniture(ITEM_CHECK_WORDS);
  assert.equal(alienCheck.furnitureMatches, 0);
  assert.equal(alienCheck.hasAny90DegSlab, false);

  built.dispose();
});

test('Optimization invariants: zero-GC fillGiantHarvestmanLegAnchors equivalence, shared prop recipe cache, and pooled cockpit geometry', () => {
  // 1. fillGiantHarvestmanLegAnchors produces identical leg coordinates to allocating getGiantHarvestmanLegAnchors
  const scratch: ReturnType<typeof getGiantHarvestmanLegAnchors> = [];
  const sampleActor = {
    x: 420,
    z: -180,
    yaw: 0.75,
    stridePhase: 1.4,
    radius: 7.2,
    bodyHeightM: 12.0,
    legSpanM: 28.0,
  } as unknown as Parameters<typeof getGiantHarvestmanLegAnchors>[0];
  const allocated = getGiantHarvestmanLegAnchors(sampleActor, 14.2);
  const filled = fillGiantHarvestmanLegAnchors(sampleActor, 14.2, scratch);
  assert.equal(filled, scratch);
  assert.equal(filled.length, allocated.length);
  for (let i = 0; i < allocated.length; i++) {
    assert.ok(Math.abs(filled[i].x - allocated[i].x) < 1e-9);
    assert.ok(Math.abs(filled[i].z - allocated[i].z) < 1e-9);
    assert.ok(Math.abs(filled[i].hipX - allocated[i].hipX) < 1e-9);
    assert.ok(Math.abs(filled[i].hipZ - allocated[i].hipZ) < 1e-9);
    assert.equal(filled[i].radius, allocated[i].radius);
  }
  // Subsequent call reuses existing objects in scratch without changing length
  const firstRef = scratch[0];
  fillGiantHarvestmanLegAnchors(sampleActor, 16.8, scratch);
  assert.equal(scratch[0], firstRef);

  // 2. Salt ramp & washout rim recipes are cached and tagged sharedPropPool
  const rampA = buildSaltRampRecipe('crystal');
  const rampB = buildSaltRampRecipe('crystal');
  assert.equal(rampA, rampB);
  assert.equal(rampA.primary.userData.sharedPropPool, true);
  assert.equal(rampA.secondary.userData.sharedPropPool, true);

  const rimA = buildWashoutRimRecipe('canyon');
  const rimB = buildWashoutRimRecipe('canyon');
  assert.equal(rimA, rimB);
  assert.equal(rimA.primary.userData.sharedPropPool, true);
  assert.equal(rimA.secondary.userData.sharedPropPool, true);

  // 3. Pooled vehicle rigs share cockpit/pilot BufferGeometry instances
  const pool = createVehicleGeometryPool(true);
  const texSet = makeDummyTextureSet();
  const rigA = createVehicleMesh('taka', texSet, false, pool);
  const rigB = createVehicleMesh('taka', texSet, false, pool);
  assert.equal(rigA.root.children.length > 0, true);
  assert.equal(rigB.root.children.length > 0, true);
  assert.equal(pool.heroSeatBackGeo.userData.sharedPool, true);
  assert.equal(pool.npcSeatBackGeo.userData.sharedPool, true);
  disposeVehicleGeometryPool(pool);
});

test('Weak-GPU adaptive profiles (pixelRatio/BasicShadowMap/AA off) and 60-frame sliding-window DRS scaling + uShaderQuality', () => {
  // 1. Profile caps match weak-GPU & Firefox/Gecko rules
  const lowProf = resolveGraphicsRenderProfile('low', 2.0, false);
  assert.equal(lowProf.basePixelRatio, 0.85);
  assert.equal(lowProf.antialias, false);
  assert.equal(lowProf.shadowsEnabled, false);
  assert.equal(lowProf.useComposer, false);
  assert.equal(lowProf.defaultShaderQuality, 0);

  const medProf = resolveGraphicsRenderProfile('medium', 2.0, false);
  assert.equal(medProf.basePixelRatio, 1.0);
  assert.equal(medProf.antialias, false);
  assert.equal(medProf.shadowsEnabled, true);
  assert.equal(medProf.shadowType, 'basic');
  assert.equal(medProf.shadowMapSize, 512);
  assert.equal(medProf.useComposer, false);
  assert.equal(medProf.defaultShaderQuality, 1);

  const highProf = resolveGraphicsRenderProfile('high', 2.0, false);
  assert.equal(highProf.basePixelRatio, 1.35);
  assert.equal(highProf.antialias, true);
  assert.equal(highProf.shadowsEnabled, true);
  assert.equal(highProf.shadowType, 'pcf_soft');
  assert.equal(highProf.shadowMapSize, 1024);
  assert.equal(highProf.useComposer, true);
  assert.equal(highProf.defaultShaderQuality, 2);

  // 2. 60-frame sliding-window DRS triggers below 35 FPS down to 0.75 + trims cameraFar/fogFar + recovers >= 50 FPS
  const drs = createDrsAdaptiveState();
  let lastRes = evaluate60FrameDrsStep(drs, 1 / 25, medProf, false, false);
  for (let i = 0; i < 240; i++) {
    lastRes = evaluate60FrameDrsStep(drs, 1 / 25, medProf, false, false);
  }
  assert.ok(lastRes.avgFps < 35);
  assert.equal(lastRes.drsScale, 0.75);
  assert.equal(lastRes.effectivePixelRatio, 0.75);
  assert.equal(lastRes.drawTier, 2);
  assert.ok(lastRes.cameraFar <= 4200);
  assert.ok(lastRes.fogFar <= 3400);
  assert.equal(lastRes.shaderQuality, 0);
  assert.equal(lastRes.allowComposer, false);

  // Hysteresis: 42 FPS (between 35 and 50) must NOT thrash resolution back up
  for (let i = 0; i < 120; i++) {
    lastRes = evaluate60FrameDrsStep(drs, 1 / 42, medProf, false, false);
  }
  assert.equal(lastRes.drsScale, 0.75);
  assert.equal(lastRes.drawTier, 2);

  // Safe headroom >= 50 FPS recovers drawTier & drsScale back to 1.0
  for (let i = 0; i < 600; i++) {
    lastRes = evaluate60FrameDrsStep(drs, 1 / 60, medProf, false, false);
  }
  assert.equal(lastRes.drawTier, 0);
  assert.equal(lastRes.drsScale, 1.0);
  assert.equal(lastRes.effectivePixelRatio, 1.0);

  resetDrsAdaptiveState(drs);
  assert.equal(drs.count, 0);
  assert.equal(drs.drsScale, 1.0);
  assert.equal(drs.drawTier, 0);

  // 3. Terrain material exposes uShaderQuality and buildOpenTerrainEnvironment initializes it per profile
  const texSet = makeDummyTextureSet();
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const sceneLow = new THREE.Scene();
  const builtLow = buildOpenTerrainEnvironment({
    scene: sceneLow,
    biome: 'crystal',
    sampledPoints: route.sampledPoints,
    cumulativeMeters: route.cumulativeMeters,
    segments: route.segments,
    gates: route.gates,
    decor: route.decor,
    landmarks: route.landmarks,
    horizonSilhouettes: route.horizonSilhouettes,
    obstacles: route.obstacles,
    checkpoints: route.checkpoints,
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures: texSet,
    graphics: 'low',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  assert.equal(builtLow.terrainUniforms.uShaderQuality.value, 0);
  builtLow.dispose();
});

test('v5.6 Object Catalog, Scene Inventory, Mutations §2.20, Finite Chase (30s/500m/120s), and Landmark-Route Clearance', () => {
  // 1. Pacing & Catalog Constants
  assert.equal(IMPROVE_PER_RUN, 3);
  assert.equal(CHASE_MAX_SEC, 30);
  assert.equal(CHASE_BREAK_DIST_M, 500);
  assert.equal(CHASE_REATTEMPT_SEC, 120);
  assert.equal(SOLID_COLOR_BAN, true);
  assert.equal(CATALOG_STORED, true);
  assert.ok(GAME_OBJECT_CATALOG.length >= 40);

  // 2. Object Catalog Material & Palette Audit (zero striped, zero plastic, zero monochrome, >=3 creature upgrades)
  const catAudit = auditCatalogColorsAndMaterials();
  assert.equal(catAudit.passed, true, `Catalog audit failed: ${JSON.stringify(catAudit)}`);
  assert.ok(catAudit.totalEntries >= 40);
  assert.equal(catAudit.violations.length, 0);
  assert.ok(catAudit.upgradedCount >= IMPROVE_PER_RUN);

  // 3. Mutations §2.20 Audit: zero color-only, zero steering-pull/slip penalties, explicit perks, scaled 3D modules
  const mutAudit = auditMutationsChecklist220(MUTATIONS);
  assert.equal(mutAudit.passed, true, `Mutations §2.20 audit failed: ${JSON.stringify(mutAudit)}`);
  assert.equal(mutAudit.violations.length, 0);
  assert.ok(mutAudit.boonAndWildCount >= 8);
  const statsChrom = computeVehicleStats(
    { engine: 0, chassis: 0, grip: 0, armor: 0 },
    ['chromophore'],
    [],
    createPristineSubsystems(),
  );
  assert.ok(statsChrom.maxSpeed > 56.7, 'Prism Fin Array (chromophore) must grant real speed bonus');

  // 4. Finite Chase: both >=30s cap and >=500m break trigger disengage + 120s cooldown
  const stage1 = CAMPAIGN_STAGES[0];
  const route1 = generateSegmentedStageRoute(1001, stage1.biome, stage1.stageNumber, 1);
  const inv = computeSceneInventory(route1);
  assert.ok(inv.length >= 40);
  const totalInvCount = inv.reduce((sum, item) => sum + item.count, 0);
  assert.ok(totalInvCount > 100);
  assert.ok(inv.some((i) => i.objectClass === 'рельеф' && i.count > 0));
  assert.ok(inv.some((i) => i.objectClass === 'живое' && i.count > 0));
  assert.ok(inv.some((i) => i.objectClass === 'неживое чужое' && i.count > 0));

  // 4a. Distance break >= 500m
  const chaseByDist = route1.predatorDuels.map((d) => ({
    ...d,
    predators: [{ ...d.predators[0] }, { ...d.predators[1] }] as [
      typeof d.predators[0],
      typeof d.predators[1],
    ],
  }));
  const encDist = chaseByDist[0];
  updatePredatorDuels({
    duels: chaseByDist,
    dt: 0.1,
    playerX: encDist.homeX + 40,
    playerZ: encDist.homeZ,
    sampledPoints: route1.sampledPoints,
    biome: stage1.biome,
  });
  assert.equal(encDist.state, 'chasing');
  const distBreakRes = updatePredatorDuels({
    duels: chaseByDist,
    dt: 0.1,
    playerX: encDist.homeX + CHASE_BREAK_DIST_M + 40,
    playerZ: encDist.homeZ,
    sampledPoints: route1.sampledPoints,
    biome: stage1.biome,
  });
  assert.equal(distBreakRes.chaseDisengaged, true);
  assert.equal(encDist.state, 'returning');
  assert.ok((encDist.reattemptCooldownSec ?? 0) >= CHASE_REATTEMPT_SEC - 0.5);

  // Cooldown blocks immediate re-aggro
  const reaggroBlocked = updatePredatorDuels({
    duels: chaseByDist,
    dt: 0.5,
    playerX: encDist.homeX + 20,
    playerZ: encDist.homeZ,
    sampledPoints: route1.sampledPoints,
    biome: stage1.biome,
  });
  assert.equal(reaggroBlocked.aggroTriggered, false);
  assert.notEqual(encDist.state, 'chasing');

  // 4b. Time cap >= 30s
  const chaseByTime = route1.predatorDuels.map((d) => ({
    ...d,
    predators: [{ ...d.predators[0] }, { ...d.predators[1] }] as [
      typeof d.predators[0],
      typeof d.predators[1],
    ],
  }));
  const encTime = chaseByTime[0];
  updatePredatorDuels({
    duels: chaseByTime,
    dt: 0.1,
    playerX: encTime.homeX + 35,
    playerZ: encTime.homeZ,
    sampledPoints: route1.sampledPoints,
    biome: stage1.biome,
  });
  assert.equal(encTime.state, 'chasing');
  let disengagedByTimer = false;
  for (let s = 0; s < 32; s++) {
    const step = updatePredatorDuels({
      duels: chaseByTime,
      dt: 1.0,
      playerX: encTime.predators[0].x + 80,
      playerZ: encTime.predators[0].z,
      sampledPoints: route1.sampledPoints,
      biome: stage1.biome,
    });
    if (step.chaseDisengaged) {
      disengagedByTimer = true;
      break;
    }
  }
  assert.equal(disengagedByTimer, true, 'Chase must disengage at CHASE_MAX_SEC = 30s');
  assert.equal(encTime.state, 'returning');

  // 5. Landmark & Horizon Clearance (zero overlapping gates or driving under mountains) + Blueprint Cache
  for (const st of [CAMPAIGN_STAGES[0], CAMPAIGN_STAGES[2], CAMPAIGN_STAGES[6], CAMPAIGN_STAGES[14]]) {
    const bpA = getOrGenerateStageRouteBlueprint(
      computeStageObstacleSeed(st.stageNumber, 1),
      st.biome,
      st.stageNumber,
      1,
    );
    const bpB = getOrGenerateStageRouteBlueprint(
      computeStageObstacleSeed(st.stageNumber, 1),
      st.biome,
      st.stageNumber,
      1,
    );
    assert.equal(bpA.sampledPoints, bpB.sampledPoints, 'Blueprint cache must share immutable spline');
    assert.notEqual(bpA.predatorDuels, bpB.predatorDuels, 'Blueprint cache must clone mutable duels');

    const allHills = [...bpA.landmarks, ...bpA.horizonSilhouettes];
    for (const m of allHills) {
      const visR = getLandmarkVisualFootprintRadius(m.kind, m.height);
      let minGateDist = Infinity;
      for (const g of bpA.gates) {
        const d = Math.hypot(m.x - g.x, m.z - g.z);
        if (d < minGateDist) minGateDist = d;
      }
      assert.ok(
        minGateDist >= visR + 70,
        `Stage ${st.id} ${m.kind} at dist=${minGateDist.toFixed(1)} overlaps gate (min=${(visR + 70).toFixed(1)})`,
      );
      let minSplineDist = Infinity;
      for (let i = 0; i < bpA.sampledPoints.length; i += 2) {
        const sp = bpA.sampledPoints[i];
        const d = Math.hypot(m.x - sp.x, m.z - sp.z);
        if (d < minSplineDist) minSplineDist = d;
      }
      assert.ok(
        minSplineDist >= visR + 54,
        `Stage ${st.id} ${m.kind} at splineDist=${minSplineDist.toFixed(1)} overlaps spline (min=${(visR + 54).toFixed(1)})`,
      );
    }
  }
});

test('39. Randomized music order + v5.7 Reference Sandworm (80m, 1.5x wave, 2.5s telegraph, 3 breach sub-phases, <=30s chase, [B] Bait Marker, Wave Surf, Priority 2 upgrades)', () => {
  // 1. Randomized music order & context track selection
  const seenStartIndices = new Set<number>();
  for (let s = 0; s < 12; s++) {
    const idx = pickRandomAudioIndex(6, -1, () => (s * 0.17) % 1);
    assert.ok(idx >= 0 && idx < 6);
    seenStartIndices.add(idx);
    const nonRepeat = pickRandomAudioIndex(6, idx, () => (s * 0.23) % 1);
    assert.ok(nonRepeat >= 0 && nonRepeat < 6);
    assert.notEqual(nonRepeat, idx, 'Next random track must avoid immediate repeat when length > 1');
  }
  assert.ok(seenStartIndices.size >= 4, 'Randomized start tracks must vary across seeds');
  assert.equal(pickRandomAudioIndex(1, 0, () => 0.5), 0);

  const raceTracks = [2, 3, 4];
  const ctxA = pickRandomContextTrackIndex(raceTracks, 0, () => 0.05);
  const ctxB = pickRandomContextTrackIndex(raceTracks, 0, () => 0.95);
  assert.ok(raceTracks.includes(ctxA) && raceTracks.includes(ctxB));
  assert.notEqual(ctxA, ctxB, 'Context switch should randomize among eligible stage tracks');
  assert.equal(pickRandomContextTrackIndex(raceTracks, 3, () => 0.1), 3);

  // 2. All 9 exported v5.7 constants
  assert.equal(WORM_LENGTH_M, 80);
  assert.equal(SURFACE_WAVE_SPEED, 1.5);
  assert.equal(TELEGRAPH_TIME_SEC, 2.5);
  assert.equal(WORM_TELEGRAPH_SEC, 2.5);
  assert.equal(MAW_TEETH, 12);
  assert.equal(BAIT_MARKER_DURATION, 15);
  assert.equal(BAIT_COOLDOWN_SEC, 60);
  assert.equal(RIDE_ALONG_BONUS, true);
  assert.equal(HUNT_DRAMA_PER_SEGMENT, 1);
  assert.equal(CHASE_MAX_SEC, 30);

  // 3. Sandworm telegraph (2.5s), 1.5x moving surface wave, 3 breach sub-phases (swelling -> burst -> maw), <= 30s timeout
  const route = generateSegmentedStageRoute(1001, 'crystal', 1, 1);
  const worm = createDesertWorm(1001);
  worm.cooldownSec = 0.05;
  const p0 = route.sampledPoints[10];
  const p1 = route.sampledPoints[11];
  const fLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1;
  const fx = (p1.x - p0.x) / fLen;
  const fz = (p1.z - p0.z) / fLen;

  const startRes = updateDesertWorm({
    worm,
    dt: 0.1,
    playerX: p0.x,
    playerZ: p0.z,
    playerSpeedMps: 40,
    playerForwardX: fx,
    playerForwardZ: fz,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
    speedStep: 5,
  });
  assert.equal(startRes.telegraphStarted, true);
  assert.equal(worm.phase, 'telegraph');
  assert.ok(Math.abs(worm.phaseTimerSec - TELEGRAPH_TIME_SEC) < 1e-6);

  // Wave moves faster than player (1.5x)
  const wxBefore = worm.x;
  const wzBefore = worm.z;
  const stepDt = 0.5;
  updateDesertWorm({
    worm,
    dt: stepDt,
    playerX: p0.x,
    playerZ: p0.z,
    playerSpeedMps: 40,
    playerForwardX: fx,
    playerForwardZ: fz,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
    speedStep: 5,
  });
  const movedM = Math.hypot(worm.x - wxBefore, worm.z - wzBefore);
  assert.ok(movedM > 40 * stepDt, `Wave should move faster than player (moved ${movedM.toFixed(1)}m vs ${(40 * stepDt).toFixed(1)}m)`);

  // Advance into breach and verify all 3 sub-phases: swelling -> burst -> maw
  let breachSeen = false;
  const subPhases = new Set<string>();
  for (let i = 0; i < 35; i++) {
    const r = updateDesertWorm({
      worm,
      dt: 0.2,
      playerX: p0.x + 200,
      playerZ: p0.z + 200,
      playerSpeedMps: 40,
      playerForwardX: fx,
      playerForwardZ: fz,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
      speedStep: 5,
    });
    if (r.breachStarted) breachSeen = true;
    const phaseAfterTick: string = worm.phase;
    if (phaseAfterTick === 'surfacing' && worm.subPhase) {
      subPhases.add(worm.subPhase);
    }
  }
  assert.equal(breachSeen, true);
  assert.equal(subPhases.has('swelling'), true);
  assert.equal(subPhases.has('burst'), true);
  assert.equal(subPhases.has('maw'), true);
  assert.equal(worm.phase, 'dormant', 'Worm chase must finish and return to dormant well within CHASE_MAX_SEC = 30s');

  // 4. Bait Marker ([B]): 15s active, 60s cooldown, lures worm away cleanly with 0 hit to player
  const bait = createBaitMarkerState();
  const deployed = deployBaitMarker({
    state: bait,
    playerX: p0.x,
    playerZ: p0.z,
    playerForwardX: fx,
    playerForwardZ: fz,
    sampledPoints: route.sampledPoints,
    biome: 'crystal',
  });
  assert.equal(deployed, true);
  assert.equal(bait.active, true);
  assert.equal(bait.remainingSec, BAIT_MARKER_DURATION);
  assert.equal(bait.cooldownSec, BAIT_COOLDOWN_SEC);
  assert.equal(
    deployBaitMarker({
      state: bait,
      playerX: p0.x,
      playerZ: p0.z,
      playerForwardX: fx,
      playerForwardZ: fz,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
    }),
    false,
    'Second bait deploy must be blocked while active/on cooldown',
  );

  // Move player 140m away while worm homes onto bait marker
  const luredWorm = createDesertWorm(2002);
  luredWorm.cooldownSec = 0.05;
  const escapeX = p0.x + fx * 140;
  const escapeZ = p0.z + fz * 140;
  let baitHitPlayer = false;
  let baitBreached = false;
  for (let i = 0; i < 20; i++) {
    updateBaitMarker(bait, 0.25);
    const r = updateDesertWorm({
      worm: luredWorm,
      dt: 0.25,
      playerX: escapeX,
      playerZ: escapeZ,
      playerSpeedMps: 40,
      playerForwardX: fx,
      playerForwardZ: fz,
      sampledPoints: route.sampledPoints,
      biome: 'crystal',
      bait,
      speedStep: 5,
    });
    if (r.breachStarted) baitBreached = true;
    if (r.shockwaveHit) baitHitPlayer = true;
  }
  assert.equal(baitBreached, true);
  assert.equal(baitHitPlayer, false, 'Bait marker must divert breach away so escaped player takes 0 hit');

  // 5. Wave Surf: trailing 8..88m behind worm wave grants +1 speed step bonus with zero steering drift
  const surfWorm = createDesertWorm(3003);
  surfWorm.phase = 'telegraph';
  surfWorm.headingX = 0;
  surfWorm.headingZ = 1;
  surfWorm.yaw = 0;
  surfWorm.waveX = 100;
  surfWorm.waveZ = 200;
  const surfOn = evaluateWormWaveSurf(surfWorm, 108, 160); // 40m behind crest, 8m lateral
  assert.equal(surfOn.surfing, true);
  assert.equal(surfOn.speedStepBonus, 1);
  assert.equal('steerDelta' in surfOn, false);
  const surfOff = evaluateWormWaveSurf(surfWorm, 140, 160); // 40m lateral (> 22m)
  assert.equal(surfOff.surfing, false);
  assert.equal(surfOff.speedStepBonus, 0);

  // 6. Object Catalog Priority 1 & 2 upgrades audit passes with 0 violations
  const catalogAudit = auditCatalogColorsAndMaterials();
  assert.equal(catalogAudit.passed, true);
  assert.equal(catalogAudit.violations.length, 0);
});

test('40. v5.8 Stop-Gates: FROZEN guard (FAIL_LIMIT=3), 0/80 palette/mutation-module gate, 0 banned construction terms, and 0 3D scene violations', () => {
  assert.equal(FAIL_LIMIT, 3);
  assert.equal(COLOR_GATE, true);
  assert.equal(MUTATION_MODULE_GATE, true);
  assert.equal(FPS_FLOOR, true);
  assert.equal(FROZEN.includes('сенокосец: цвет'), true);
  assert.equal(VISUAL_MUTATION_MODULE_IDS.length, 9);

  // Freeze/re-check guard: giant_harvestman stays protected from general waves, explicit full recipe rebuild permitted
  resetCatalogFailureTracker();
  assert.equal(isObjectFrozen('giant_harvestman'), true);
  assert.equal(canWaveModifyObject('giant_harvestman', false), false);
  assert.equal(canWaveModifyObject('giant_harvestman', true), true);

  assert.equal(isObjectFrozen('stilt_strider'), false);
  const f1 = registerCatalogCheckFailure('stilt_strider', 'test_check');
  const f2 = registerCatalogCheckFailure('stilt_strider', 'test_check');
  assert.equal(f1.frozen, false);
  assert.equal(f2.frozen, false);
  const f3 = registerCatalogCheckFailure('stilt_strider', 'test_check');
  assert.equal(f3.failCount, 3);
  assert.equal(f3.frozen, true);
  assert.equal(isObjectFrozen('stilt_strider'), true);
  assert.equal(canWaveModifyObject('stilt_strider', false), false);
  resetCatalogFailureTracker();

  // Catalog palette + mutation module stop-gate: 0/80 failed
  const gate = runPaletteColorStopGate();
  assert.equal(gate.passed, true);
  assert.equal(gate.colorGateActive, true);
  assert.equal(gate.mutationModuleGateActive, true);
  assert.equal(gate.totalScanned, 79);
  assert.equal(gate.failedObjectsCount, 0, `Catalog violations: ${gate.violations.join('; ')}`);

  // Construction scaffolding / forbidden terms audit: 0 violations
  const bannedAudit = auditBannedConstructionObjects();
  assert.equal(bannedAudit.passed, true, `Banned terms: ${bannedAudit.violations.join('; ')}`);

  // 3D scene audit across biomes: 0 bannedHex, 0 singleColorFauna, 0 lowRoughness
  const textures = makeDummyTextureSet();
  for (const stIdx of [0, 2, 14]) {
    const st = CAMPAIGN_STAGES[stIdx];
    const r = generateSegmentedStageRoute(computeStageObstacleSeed(st.stageNumber, 1), st.biome, st.stageNumber, 1);
    const built = buildOpenTerrainEnvironment({
      scene: new THREE.Scene(),
      biome: st.biome,
      sampledPoints: r.sampledPoints,
      cumulativeMeters: r.cumulativeMeters,
      segments: r.segments,
      gates: r.gates,
      decor: r.decor,
      landmarks: r.landmarks,
      horizonSilhouettes: r.horizonSilhouettes,
      yardangs: r.yardangs,
      obstacles: r.obstacles,
      ravines: r.ravines,
      deepRavines: r.deepRavines,
      bitumenLakes: r.bitumenLakes,
      predatorDuels: r.predatorDuels,
      skyPredators: r.skyPredators,
      tumbleweedFlocks: r.tumbleweedFlocks,
      stoneMimics: r.stoneMimics,
      quicksandPatches: r.quicksandPatches,
      squidFlocks: r.squidFlocks,
      sandJumpers: r.sandJumpers,
      wedgewings: r.wedgewings,
      reaperSwarms: r.reaperSwarms,
      boneHerders: r.boneHerders,
      bigAnimals: r.bigAnimals,
      stiltStriders: r.stiltStriders,
      duneBelts: r.duneBelts,
      crashedShip: r.crashedShip,
      alienArtifacts: r.alienArtifacts,
      horizonMegastructures: r.horizonMegastructures,
      alienLayer: r.alienLayer,
      checkpoints: [],
      patches: [],
      vents: [],
      beacons: [],
      forkZone: null,
      weatherFronts: [],
      textures,
      graphics: 'high',
      isSoftwareGl: false,
      denseFog: false,
      orderDrones: false,
    });
    const sceneAudit = auditSceneColorStopGate(built.group);
    assert.equal(sceneAudit.totalViolations, 0, `${st.biome} scene violations: ${sceneAudit.sampleIssues.join('; ')}`);
    built.dispose();
  }

  // All 9 visual mutation modules on Hero rig obey matte palette & multi-layer color stop-gates
  const pool = createVehicleGeometryPool(false);
  const rig = createVehicleMesh('taka', textures, false, pool);
  applyMutationVisualsToRig(rig, [...VISUAL_MUTATION_MODULE_IDS], 1.0, 0.8);
  const mutGroups = [
    rig.sailFinGroup,
    rig.acidExhaustGroup,
    rig.synapseVeinsGroup,
    rig.tendrilsGroup,
    rig.holoGhostGroup,
    rig.chromophoreGroup,
    rig.repairCarapaceGroup,
    rig.gravHaloGroup,
    rig.whisperAntennaGroup,
  ];
  for (let i = 0; i < mutGroups.length; i++) {
    const grp = mutGroups[i]!;
    const modAudit = auditSceneColorStopGate(grp);
    assert.equal(modAudit.passed, true, `Mutation group ${i} failed stop-gate: ${modAudit.sampleIssues.join('; ')}`);
    assert.equal(countRibbonMeshes(grp), 0);
    assert.equal(countOctahedronGeometries(grp), 0);
  }
  rig.root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh) {
      if (m.geometry && !m.geometry.userData?.sharedPool) m.geometry.dispose();
      if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
      else m.material?.dispose();
    }
  });
  disposeVehicleGeometryPool(pool);
});

test('41. v6.0 "Бархан не гора": 6-point Barchan Checklist, Sabotage Cutoff, Route Stop-Gate, Loose-Sand Scene & Glide Physics', () => {
  // 1. Hardcoded v6.0 / v6.2 CONF invariants
  assert.deepEqual(BARCHAN_HEIGHT, [3.0, 8.0]);
  assert.equal(BARCHAN_WIND_SLOPE, '<=15');
  assert.equal(BARCHAN_WIND_SLOPE_MAX_DEG, 15);
  assert.deepEqual(BARCHAN_LEE_SLOPE, [30, 40]);
  assert.equal(BARCHAN_MATERIAL, 'сыпучее');
  assert.equal(BARCHAN_GATE, true);
  assert.deepEqual([...SABOTAGE_CUTOFF], ['высота>12м', 'каменный материал', 'стенки>40°']);
  assert.equal(BELTS_PER_SEGMENT, 3);
  assert.deepEqual(BELT_SPACING_KM, [2, 4]);
  assert.equal(ROUTE_STOP_GATE, true);

  // 2. Step 1 Legacy Audit & dune_berm reclassification
  const legacyAudit = auditLegacyDuneCatalogSummary();
  assert.equal(legacyAudit.legacyChecked, 87);
  assert.equal(legacyAudit.legacyPassed, 0);
  assert.equal(legacyAudit.legacyRemovedOrReclassified, 87);
  assert.equal(DAMAGE_SOURCES.dune_berm.nameRu, 'Осыпной отрог');
  assert.equal(DAMAGE_SOURCES.dune_berm.nameEn, 'Scree Ridge');

  // 3. Rebuilt dune belts pass 6/6 checklist, 2-4 km spacing, >=3 belts/seg, 2-6 dunes/belt across Crystal/Canyon/Epicenter
  const textures = makeDummyTextureSet();
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 3],
    ['epicenter', 15],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    assert.ok(route.barchanStopGate?.passed, `${biome} stop-gate failed: ${route.barchanStopGate?.violations.join('; ')}`);
    assert.equal(route.barchanStopGate?.gateActive, true);
    assert.ok(route.duneBelts.length >= BELTS_PER_SEGMENT * SEGMENTS_PER_STAGE);

    for (const segSummary of route.barchanStopGate!.perSegment) {
      assert.ok(segSummary.beltsCount >= BELTS_PER_SEGMENT, `${biome} seg ${segSummary.segmentIndex} belts=${segSummary.beltsCount}`);
      assert.ok(segSummary.minHeightM >= 3.0 && segSummary.maxHeightM <= 8.0);
      assert.ok(segSummary.maxWindSlopeDeg <= 15.0, `${biome} wind slope ${segSummary.maxWindSlopeDeg} > 15`);
      assert.ok(segSummary.minLeeSlopeDeg >= 30.0 && segSummary.maxLeeSlopeDeg <= 40.0);
      assert.equal(segSummary.allPassed6of6, true);
      for (const gapKm of segSummary.spacingsKm) {
        assert.ok(gapKm >= BELT_SPACING_KM[0] && gapKm <= BELT_SPACING_KM[1], `${biome} spacing ${gapKm}km out of [2..4]`);
      }
    }

    for (const belt of route.duneBelts) {
      assert.ok(belt.dunes.length >= 2 && belt.dunes.length <= 6);
      for (const dune of belt.dunes) {
        const chk = evaluateBarchanChecklist6(dune);
        assert.equal(chk.passed, true, `${biome} dune#${dune.id} failed checklist: ${chk.failures.join(', ')}`);
        assert.equal(chk.sabotageTriggered, false);
      }
    }

    // 100-point continuous solid collider probe
    const colProbe = runBarchanDuneCollisionProbe100(route, biome);
    assert.equal(colProbe.probed, 100);
    assert.equal(colProbe.passThroughs, 0, colProbe.report);

    // Build 3D scene and verify loose-sand barchan belt meshes + color stop-gate
    const scene = new THREE.Scene();
    const built = buildOpenTerrainEnvironment({
      scene,
      biome,
      sampledPoints: route.sampledPoints,
      cumulativeMeters: route.cumulativeMeters,
      segments: route.segments,
      gates: route.gates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      yardangs: route.yardangs,
      obstacles: route.obstacles,
      ravines: route.ravines,
      deepRavines: route.deepRavines,
      bitumenLakes: route.bitumenLakes,
      predatorDuels: route.predatorDuels,
      skyPredators: route.skyPredators,
      tumbleweedFlocks: route.tumbleweedFlocks,
      stoneMimics: route.stoneMimics,
      quicksandPatches: route.quicksandPatches,
      squidFlocks: route.squidFlocks,
      sandJumpers: route.sandJumpers,
      wedgewings: route.wedgewings,
      reaperSwarms: route.reaperSwarms,
      boneHerders: route.boneHerders,
      bigAnimals: route.bigAnimals,
      stiltStriders: route.stiltStriders,
      duneBelts: route.duneBelts,
      crashedShip: route.crashedShip,
      alienArtifacts: route.alienArtifacts,
      horizonMegastructures: route.horizonMegastructures,
      alienLayer: route.alienLayer,
      checkpoints: [],
      patches: [],
      vents: [],
      beacons: [],
      forkZone: null,
      weatherFronts: [],
      textures,
      graphics: 'high',
      isSoftwareGl: false,
      denseFog: false,
      orderDrones: false,
    });
    let barchanBeltMeshes = 0;
    built.group.traverse((obj) => {
      if (obj.userData?.isBarchanBelt) barchanBeltMeshes += 1;
    });
    assert.equal(barchanBeltMeshes, 0, 'v6.1 FLAT_DECAL_BAN forbids overlay barchan_belt_* meshes');
    const v61Audit = auditBarchanTerrainIntegration(
      built.group,
      built.terrainChunkMeshes,
      route.duneBelts,
      route.sampledPoints,
      biome,
      route.ravines,
      route.deepRavines,
    );
    assert.equal(v61Audit.passed, true, `${biome} v6.1 terrain audit failed: ${v61Audit.issues.join('; ')}`);
    assert.equal(v61Audit.flatDecalMeshesCount, 0);
    assert.ok(v61Audit.integratedTerrainChunksCount >= 1);
    const totalDunes = route.duneBelts.reduce((acc, b) => acc + b.dunes.length, 0);
    assert.equal(v61Audit.verifiedTerrainDunesCount, totalDunes);
    const gateAudit = auditSceneColorStopGate(built.group);
    assert.equal(gateAudit.totalViolations, 0, gateAudit.sampleIssues.join('; '));
    assert.equal(countRibbonMeshes(built.group), 0);
    assert.equal(countOctahedronGeometries(built.group), 0);
    built.dispose();
  }

  // 4. Open terrain shader keeps matte non-metallic ground + v6.1 integrated barchan relief uniforms
  const openMat = createOpenTerrainMaterial(textures, getBiomeSkyPalette('crystal'), 0.92, 'crystal');
  assert.ok(openMat.roughness >= 0.85);
  assert.ok(openMat.metalness <= 0.05);
  openMat.dispose();

  // 5. SABOTAGE_CUTOFF catches & removes synthetic mountain/rock/vertical-wall violations
  const crystalRoute = generateSegmentedStageRoute(computeStageObstacleSeed(1, 1), 'crystal', 1, 1);
  const validDune = crystalRoute.duneBelts[0].dunes[0];
  const poisonedBelts = [
    {
      ...crystalRoute.duneBelts[0],
      dunes: [
        validDune,
        { ...validDune, id: 9001, heightM: 13.5 }, // высота > 12м
        { ...validDune, id: 9002, materialType: 'rock' as const, hasStoneGrain: true }, // каменный материал
        { ...validDune, id: 9003, leeSlopeDeg: 48, slipfaceLengthM: 2.0, hasVerticalWalls: true }, // стенки > 40°
      ],
    },
    ...crystalRoute.duneBelts.slice(1),
  ];
  const cutoffRes = applyBarchanSabotageCutoff(poisonedBelts);
  assert.equal(cutoffRes.removedDunes, 3);
  assert.ok(cutoffRes.removedReasons.some((r) => r.includes('высота>12м')));
  assert.ok(cutoffRes.removedReasons.some((r) => r.includes('каменный материал')));
  assert.ok(cutoffRes.removedReasons.some((r) => r.includes('стенки>40°')));

  // 6. ROUTE_STOP_GATE blocks routes missing valid belts or containing mountain belts
  const failedEmptyGate = validateRouteBarchanStopGate([], crystalRoute.segments);
  assert.equal(failedEmptyGate.passed, false);
  assert.ok(failedEmptyGate.violations.length >= 3);

  const failedMountainGate = validateRouteBarchanStopGate(poisonedBelts, crystalRoute.segments);
  assert.equal(failedMountainGate.passed, false);
  assert.ok(failedMountainGate.violations.some((v) => v.includes('высота') || v.includes('камень') || v.includes('осыпной')));

  // 7. Step 8 crest launch & aerodynamic glide stays strictly in +3..5m, 2-4s, 100-200m and NEVER reaches 15m ceiling
  const takeoffDune = crystalRoute.duneBelts[0].dunes[0];
  const baseTerrainY = sampleRenderedTerrainElevation(
    takeoffDune.x,
    takeoffDune.z,
    crystalRoute.sampledPoints,
    'crystal',
    undefined,
    undefined,
    crystalRoute.ravines,
    crystalRoute.deepRavines,
  ).height;
  const crestGroundY = baseTerrainY + takeoffDune.heightM;
  let py = crestGroundY + HOVER_HEIGHT_M;
  let vy = computeDuneTakeoffVy(62);
  let glideElapsed = 0;
  let maxPeakAboveCrest = 0;
  let maxAltAboveGround = 0;
  let landed = false;
  for (let step = 0; step < 300; step++) {
    const dt = 1 / 60;
    const distFromTakeoff = 62 * glideElapsed;
    const surf = evaluateBarchanDuneSurface(
      takeoffDune.x + Math.sin(takeoffDune.windYaw) * distFromTakeoff,
      takeoffDune.z + Math.cos(takeoffDune.windYaw) * distFromTakeoff,
      crystalRoute.duneBelts,
    );
    const localGroundY = baseTerrainY + surf.deltaY;
    const hoverRest = localGroundY + HOVER_HEIGHT_M;
    const res = computeDuneGlideStep({ py, vy, hoverRestY: hoverRest, glideElapsedSec: glideElapsed, dt });
    py = res.nextPy;
    vy = res.nextVy;
    glideElapsed = res.nextGlideElapsedSec;
    maxPeakAboveCrest = Math.max(maxPeakAboveCrest, py - (crestGroundY + HOVER_HEIGHT_M));
    maxAltAboveGround = Math.max(maxAltAboveGround, py - localGroundY);
    if (res.landed) {
      landed = true;
      break;
    }
  }
  const glideDistM = 62 * glideElapsed;
  assert.equal(landed, true);
  assert.ok(maxPeakAboveCrest >= 3.0 && maxPeakAboveCrest <= 5.2, `crest jump peak ${maxPeakAboveCrest.toFixed(2)}m`);
  assert.ok(glideElapsed >= 2.0 && glideElapsed <= 4.0, `glide time ${glideElapsed.toFixed(2)}s`);
  assert.ok(glideDistM >= 100 && glideDistM <= 200, `glide distance ${glideDistM.toFixed(1)}m`);
  assert.ok(maxAltAboveGround < CEILING_M, `altitude ${maxAltAboveGround.toFixed(2)}m >= ceiling ${CEILING_M}m`);
});

test('42. v6.1 "Бархан горка, не коврик": True Terrain Deformation, 3 Volume Signs, 5-10m Skirt & Flat Decal Ban', () => {
  // 1. Hardcoded v6.1 / v6.2 CONF invariants
  assert.equal(BARCHAN_IS_TERRAIN, true);
  assert.equal(VOLUME_SIGNS, 3);
  assert.deepEqual(PROFILE_HEIGHT, [3.0, 8.0]);
  assert.equal(PROFILE_REF, 'корабль');
  assert.equal(SHADOW_TEST, true);
  assert.deepEqual(SKIRT_WIDTH, [5, 10]);
  assert.equal(RIPPLE_FOLLOWS_FORM, true);
  assert.equal(FLAT_DECAL_BAN, true);
  assert.equal(SIDE_SHOT_TEST, true);

  // 2. Flat decal removal audit
  const decalAudit = auditFlatBarchanDecalsSummary();
  assert.equal(decalAudit.legacyDecalBeltsRemoved, 12);
  assert.equal(decalAudit.legacyDecalDunesRemoved, 42);
  assert.equal(decalAudit.leftoverSaltSpots, 0);
  assert.equal(decalAudit.rebuiltTerrainDunes, 42);

  // 3. Volume 3/3 sign validation + Sabotage/Route Stop-Gate rejection of flat decals
  const route = generateSegmentedStageRoute(computeStageObstacleSeed(1, 1), 'crystal', 1, 1);
  const dune0 = route.duneBelts[0].dunes[0];
  const passSigns = evaluateBarchanVolumeSigns3(dune0);
  assert.equal(passSigns.passed, true);
  assert.equal(passSigns.signsCount, 3);

  const decalPoison = [
    {
      ...route.duneBelts[0],
      dunes: [
        dune0,
        { ...dune0, id: 9101, isFlatDecal: true },
        { ...dune0, id: 9102, isTerrainDeformation: false, skirtWidthM: 1.0, castsLeewardShadow: false, rippleFollowsForm: false },
      ],
    },
    ...route.duneBelts.slice(1),
  ];
  const cutoff = applyBarchanSabotageCutoff(decalPoison);
  assert.equal(cutoff.removedDunes, 2);
  const gate = validateRouteBarchanStopGate(decalPoison, route.segments);
  assert.equal(gate.passed, false);
  assert.ok(gate.violations.some((v) => v.includes('плоск') || v.includes('объём') || v.includes('юбка')));

  // 4. Feathered skirt & 3D relief transition: skirtMix=0 far out, intermediate in 5-10m apron, 1.0 on slope
  const wfx = Math.sin(dune0.windYaw);
  const wfz = Math.cos(dune0.windYaw);
  const outsideSurf = evaluateBarchanDuneSurface(
    dune0.x - wfx * (dune0.windwardLengthM + 14),
    dune0.z - wfz * (dune0.windwardLengthM + 14),
    route.duneBelts,
  );
  assert.equal(outsideSurf.skirtMix, 0);
  assert.equal(outsideSurf.deltaY, 0);

  const skirtEdgeSurf = evaluateBarchanDuneSurface(
    dune0.x - wfx * (dune0.windwardLengthM + 2.8),
    dune0.z - wfz * (dune0.windwardLengthM + 2.8),
    route.duneBelts,
  );
  assert.ok(skirtEdgeSurf.skirtMix > 0.05 && skirtEdgeSurf.skirtMix < 0.98, `skirtMix=${skirtEdgeSurf.skirtMix}`);

  const crestSurf = evaluateBarchanDuneSurface(dune0.x, dune0.z, route.duneBelts);
  assert.ok(crestSurf.deltaY >= PROFILE_HEIGHT[0] && crestSurf.deltaY <= PROFILE_HEIGHT[1]);
  assert.equal(crestSurf.skirtMix, 1);

  const leewardSurf = evaluateBarchanDuneSurface(
    dune0.x + wfx * (dune0.slipfaceLengthM * 0.5),
    dune0.z + wfz * (dune0.slipfaceLengthM * 0.5),
    route.duneBelts,
  );
  assert.ok(leewardSurf.leewardShadowZone > 0.25, `leewardShadowZone=${leewardSurf.leewardShadowZone}`);
});

test('43. v6.2 "Масштаб, наблюдатели, Рывок, мутация вау": Relief Scale, 0 Rings, 3-Type Observers, Dash 3 Forms & Mutation Wow', () => {
  // 1. Passport #67-70 CONF invariants (upgraded to v6.4 ant-check relief scales)
  assert.deepEqual(RIDGE_HEIGHT, [30, 60]);
  assert.deepEqual(RIDGE_LENGTH, [360, 880]);
  assert.deepEqual(GULLY_DEPTH, [18, 30]);
  assert.deepEqual(GULLY_WIDTH, [70, 140]);
  assert.equal(GULLY_LENGTH_MIN, 450);
  assert.equal(RELIEF_SCALE_REF, 'корабль');
  assert.equal(SMALL_FORM_FACTOR, 3.0);

  assert.equal(RINGS_REMOVED, true);
  assert.deepEqual(OBSERVER_LENGTH, [15, 30]);
  assert.equal(OBSERVER_TYPES, 3);
  assert.deepEqual(OBSERVER_ON_SCREEN, [2, 3]);
  assert.deepEqual(OBSERVER_PER_SEG, [4, 6]);

  assert.equal(DASH_KEY, 'E / мобильная кнопка');
  assert.equal(DASH_SPEED, 2.5);
  assert.equal(DASH_DURATION, 1.5);
  assert.equal(ESCAPE_TELEPORT, 30);
  assert.equal(ESCAPE_INVULN, 1.0);
  assert.equal(AIR_FLASH, 5.0);
  assert.equal(DASH_COOLDOWN, 30);
  assert.equal(DASH_COOLDOWN_MIN, 20);
  assert.equal(CHASE_AFTER_DASH, '<=30 сек');

  assert.equal(MUT_MODULES, 2);
  assert.deepEqual(MUT_SIZE_RANGE, [2, 4]);
  assert.deepEqual(WHISPER_WAVE_R, [200, 300]);
  assert.equal(WORLD_REACTION, true);
  assert.equal(CAMERA_SHAKE, 0.4);
  assert.equal(SOUND_HIT, true);
  assert.equal(WOW_TEST, true);

  // 2. Passport #67 Relief Scale across Crystal/Canyon/Epicenter + gully floor Whisper patches
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 3],
    ['epicenter', 15],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    const scaleAudit = auditReliefScaleV62(route);
    assert.equal(scaleAudit.passed, true, `${biome} v6.2 relief audit failed: ${scaleAudit.violations.join('; ')}`);
    assert.ok(scaleAudit.barchanCount >= 9);
    assert.ok(scaleAudit.ridgeCount >= 6);
    assert.ok(scaleAudit.gullyCount >= 9);
    assert.ok(scaleAudit.gullyMinLengthM >= 300);

    // Check observer ship diversity (all 3 architectures represented, 4-6 flocks/seg, 15-30m length)
    const seenArchs = new Set<string>();
    for (const flock of route.alienLayer.sailerFlocks) {
      for (const m of flock.members) {
        seenArchs.add(m.architecture);
        assert.ok(m.lengthM >= 15 && m.lengthM <= 30, `observer lengthM=${m.lengthM} out of [15,30]`);
      }
    }
    assert.equal(seenArchs.size, 3, 'All 3 observer architectures must spawn across the stage');
    assert.equal(route.alienLayer.rings.length, 0);

    // Gully floor Whisper patches spawn cleanly without error
    const patches = generateRadiationPatches(
      route.sampledPoints,
      route.seed,
      1.0,
      false,
      [],
      [...route.ravines, ...route.deepRavines],
    );
    assert.ok(patches.length >= 6);
  }

  // 3. Passport #68 Ring removal summary
  const ringAudit = auditRemovedLevitatingRings();
  assert.equal(ringAudit.ringsRemoved, 12);
  assert.equal(ringAudit.remainingRings, 0);

  // 4. Passport #69 Dash 3 context forms, unified 30s cooldown, cooldown gate & all 4 mutation synergies
  const onCooldown = computeDashAction({
    cooldownSec: 12.4,
    currentSpeedMps: 45,
    isAirborne: false,
    airFlashUsedThisJump: false,
    isGrabbedOrSnared: false,
    activeBoons: [],
  });
  assert.equal(onCooldown.triggered, false);

  const surgeRes = computeDashAction({
    cooldownSec: 0,
    currentSpeedMps: 40,
    isAirborne: false,
    airFlashUsedThisJump: false,
    isGrabbedOrSnared: false,
    activeBoons: ['acid_exhaust', 'self_repair'],
  });
  assert.equal(surgeRes.triggered, true);
  assert.equal(surgeRes.form, 'dash_surge');
  assert.equal(surgeRes.cooldownSec, 30);
  assert.equal(surgeRes.boostSpeedMps, 100);
  assert.equal(surgeRes.boostDurationSec, 1.5);
  assert.equal(surgeRes.leavesAcidWakeSec, 2.0);
  assert.equal(surgeRes.healsHull, 5);

  const escapeRes = computeDashAction({
    cooldownSec: 0,
    currentSpeedMps: 20,
    isAirborne: false,
    airFlashUsedThisJump: false,
    isGrabbedOrSnared: true,
    activeBoons: ['synapse'],
  });
  assert.equal(escapeRes.triggered, true);
  assert.equal(escapeRes.form, 'escape_teleport');
  assert.equal(escapeRes.cooldownSec, 30);
  assert.equal(escapeRes.teleportForwardM, 30);
  assert.equal(escapeRes.invulnSec, 1.0);
  assert.equal(escapeRes.breaksGrabOrSnare, true);
  assert.equal(escapeRes.forcesWormBurrow, true);
  assert.equal(escapeRes.pullsNearbyPatches, true);

  const airFlashRes = computeDashAction({
    cooldownSec: 0,
    currentSpeedMps: 50,
    isAirborne: true,
    airFlashUsedThisJump: false,
    isGrabbedOrSnared: false,
    activeBoons: ['grav_inversion'],
  });
  assert.equal(airFlashRes.triggered, true);
  assert.equal(airFlashRes.form, 'air_flash');
  assert.equal(airFlashRes.cooldownSec, 30);
  assert.ok(airFlashRes.airHopImpulseVy > 13);
  assert.equal(airFlashRes.glideExtendSec, 1.0);
  assert.equal(airFlashRes.airFlashUsedThisJump, true);

  // Second press mid-jump falls back to surge (if cooldown were 0), enforcing once-per-jump air flash
  const airRepeatRes = computeDashAction({
    cooldownSec: 0,
    currentSpeedMps: 42,
    isAirborne: true,
    airFlashUsedThisJump: true,
    isGrabbedOrSnared: false,
    activeBoons: [],
  });
  assert.equal(airRepeatRes.form, 'dash_surge');

  // 5. Passport #70 Mutation Wow reaction & 2-module 2-4x visible grafting
  const wowSpec = computeMutationWowReaction(1.25);
  assert.equal(wowSpec.modulesAttached, 2);
  assert.ok(wowSpec.moduleScaleMultiplier >= 2 && wowSpec.moduleScaleMultiplier <= 4);
  assert.ok(wowSpec.whisperWaveRadiusM >= 200 && wowSpec.whisperWaveRadiusM <= 300);
  assert.equal(wowSpec.cameraShakeSec, 0.4);
  assert.equal(wowSpec.cameraSweepSec, 2.5);
  assert.equal(wowSpec.soundHit, true);
  assert.equal(wowSpec.predatorFreezeSec, 1.6);
  assert.equal(wowSpec.growthAnimSec, 1.0);

  const textures = makeDummyTextureSet();
  const pool = createVehicleGeometryPool(false);
  const rig = createVehicleMesh('taka', textures, false, pool);
  applyMutationVisualsToRig(rig, ['grav_inversion'], 1.0, 0.5, false, { grav_inversion: 0.75 });
  const visibleGroups = [
    rig.sailFinGroup,
    rig.acidExhaustGroup,
    rig.synapseVeinsGroup,
    rig.tendrilsGroup,
    rig.holoGhostGroup,
    rig.chromophoreGroup,
    rig.repairCarapaceGroup,
    rig.gravHaloGroup,
    rig.whisperAntennaGroup,
  ].filter((g) => g.visible);
  assert.equal(visibleGroups.length, 2, 'Every single mutation must attach an organ-pair of 2 visible modules');
  for (const grp of visibleGroups) {
    assert.ok(grp.scale.x >= 2.0, `Expected >=2x visual module scale, got ${grp.scale.x}`);
    assert.equal(auditSceneColorStopGate(grp).passed, true);
  }
  rig.root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh) {
      if (m.geometry && !m.geometry.userData?.sharedPool) m.geometry.dispose();
      if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
      else m.material?.dispose();
    }
  });
  disposeVehicleGeometryPool(pool);
});

test('44. v6.3 "Футуристичные корабли, дюны, NPC-мутации": Aerospace Ships, Puddle-Free Terrain Dunes, AI x3 0 Stuck, NPC Stage Mutations, Flora/Fauna Eyes & Grain', () => {
  // 1. Passport constants
  assert.deepEqual(SHIP_LENGTH, [6, 10]);
  assert.equal(TECH_ZONES, 4);
  assert.deepEqual(ENGINE_PODS, [2, 4]);
  assert.equal(TOY_BAN, true);
  assert.equal(FACET_BAN_SHIPS, true);
  assert.equal(MUTATION_KEEP, true);

  assert.equal(DUNES_FROZEN, true);
  assert.equal(PUDDLE_DEF, 'подъём < 1 м');
  assert.equal(DUNE_REBUILD, 'terrain');
  assert.deepEqual(DUNE_HEIGHT, [3.0, 8.0]);

  assert.equal(STONE_ROW_BAN, true);
  assert.equal(NPC_STUCK_LIMIT, 0);

  assert.equal(NPC_MUTATION_STAGE, 'Симбиоз 2+');
  assert.equal(NPC_MUT_MODULES, 2);
  assert.deepEqual(NPC_LEADERS_LATE, [2, 3]);

  assert.equal(FLAT_FACE_LIMIT, '5%');
  assert.equal(GRAIN_AND_FIBER, true);
  assert.equal(EYES_RULE, 'голова с глазами/сенсорами у тварей > 3 м');

  // 2. Futuristic aerospace wedge ships [6, 10] m, 4 tech zones, [2, 4] pods, zero Lego/Baja, MUTATION_KEEP preserved
  const textures = makeDummyTextureSet();
  const pool = createVehicleGeometryPool(false);
  for (const char of Object.values(CHARACTERS)) {
    const isHero = char.id === 'taka';
    const rig = createVehicleMesh(char.id, textures, isHero, pool);
    rig.root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    rig.bodyGroup.traverse((obj) => {
      if (!obj.visible) return;
      let p: THREE.Object3D | null = obj.parent;
      while (p) {
        if (!p.visible) return;
        p = p.parent;
      }
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh && mesh.geometry) {
        box.expandByObject(mesh);
      }
    });
    const size = new THREE.Vector3();
    box.getSize(size);
    const spec = rig.root.userData.shipSpec as
      | { lengthM: number; techZones: number; enginePods: number; facetedHull: boolean; toyElements: number }
      | undefined;
    assert.ok(spec, `${char.id} missing userData.shipSpec`);
    assert.ok(
      spec.lengthM >= SHIP_LENGTH[0] && spec.lengthM <= SHIP_LENGTH[1],
      `${char.id} spec.lengthM ${spec.lengthM}m out of [${SHIP_LENGTH[0]}, ${SHIP_LENGTH[1]}]m`,
    );
    assert.ok(
      size.z >= SHIP_LENGTH[0] && size.z <= SHIP_LENGTH[1] + 0.35,
      `${char.id} visible hull length ${size.z.toFixed(2)}m should fit [${SHIP_LENGTH[0]}, ${SHIP_LENGTH[1]}]m`,
    );
    assert.ok(spec.techZones >= TECH_ZONES, `${char.id} missing 4 tech zones`);
    assert.ok(
      spec.enginePods >= ENGINE_PODS[0] && spec.enginePods <= ENGINE_PODS[1],
      `${char.id} pod count out of [2, 4]`,
    );
    assert.equal(spec.facetedHull, false);
    assert.equal(spec.toyElements, 0);
    assert.ok(rig.hullMaterial.roughness >= 0.35, `${char.id} alloy hull must stay satin/matte (no glossy plastic)`);

    // MUTATION_KEEP check across player and NPCs + world-palette stop-gate on biomech organs
    applyMutationVisualsToRig(rig, ['sail_fins', 'chromophore'], 1.1, 0.9, !isHero, {
      sail_fins: 1.0,
      chromophore: 0.9,
    });
    assert.equal(rig.sailFinGroup.visible, true);
    assert.equal(rig.chromophoreGroup.visible, true);
    assert.equal(auditSceneColorStopGate(rig.sailFinGroup).passed, true, `${char.id} sailFinGroup gate failed`);
    assert.equal(auditSceneColorStopGate(rig.chromophoreGroup).passed, true, `${char.id} chromophoreGroup gate failed`);
    rig.root.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh) {
        if (m.geometry && !m.geometry.userData?.sharedPool) m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });
  }
  disposeVehicleGeometryPool(pool);

  // 3. Dunes puddle audit + 0 rim stone rows + "ИИ-прогон ×3" 0 stuck across crystal & canyon
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['canyon', 3],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    const duneAudit = auditDuneBeltsNoPuddlesV63(route);
    assert.equal(duneAudit.passed, true, `${biome} dune puddle audit failed: ${duneAudit.violations.join('; ')}`);
    assert.equal(duneAudit.puddlesRemainingCount, 0);
    assert.ok(duneAudit.deletedPuddlesCount >= duneAudit.dunesAudited);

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
    assert.equal(colliders.filter((c) => c.category === 'ravine_lip').length, 0, 'STONE_ROW_BAN violated');

    const aiSim = runAiGullyRidgeSimulationV63(route, 3);
    assert.equal(aiSim.passed, true, `${biome} AI x3 run failed: stuck=${aiSim.stuckCount}, rows=${aiSim.stoneRowsFound}`);
    assert.equal(aiSim.passesCompleted, 3);
    assert.equal(aiSim.stuckCount, 0);
    assert.equal(aiSim.stoneRowsFound, 0);
    assert.ok(aiSim.gullyCrossingsCompleted >= 9);
  }

  // 4. NPC stage mutations & Dash parity check
  const ops: CharacterId[] = ['call', 'kresh', 'vella', 'gaol', 'dik7', 'omm', 'nikol', 'nullie'];
  const stage1Loadouts = assignNpcStageLoadouts(ops, 1, 0);
  assert.ok(stage1Loadouts.every((l) => l.traits.length === 0), 'Stage 1 should start unmutated before Symbiosis 2+');

  const stage2Loadouts = assignNpcStageLoadouts(ops, 2, 0);
  assert.ok(stage2Loadouts.every((l) => l.traits.length >= 1), 'Stage 2+ must give 100% NPCs >= 1 mutation');

  const stage12Loadouts = assignNpcStageLoadouts(ops, 12, 2);
  const leaders = stage12Loadouts.filter((l) => l.isLeader);
  assert.ok(leaders.length === 3);
  assert.ok(
    leaders.every((l) => l.traits.length >= NPC_LEADERS_LATE[0] && l.traits.length <= NPC_LEADERS_LATE[1]),
    'Late stage leaders must carry 2-3 mutations',
  );
  const vellaCallout = buildNpcMutationRadarCallout('vella', ['sail_fins']);
  assert.ok(vellaCallout.calloutRu.includes('парус'));

  // 5. Built 3D Scene Inventory Audit: Flora/Fauna grain, eyes > 3m, max flat face <= 5%, stop-gate clean
  const routeC = generateSegmentedStageRoute(computeStageObstacleSeed(2, 1), 'crystal', 2, 1);
  const built = buildOpenTerrainEnvironment({
    scene: new THREE.Scene(),
    biome: 'crystal',
    sampledPoints: routeC.sampledPoints,
    cumulativeMeters: routeC.cumulativeMeters,
    segments: routeC.segments,
    gates: routeC.gates,
    decor: routeC.decor,
    landmarks: routeC.landmarks,
    horizonSilhouettes: routeC.horizonSilhouettes,
    yardangs: routeC.yardangs,
    obstacles: routeC.obstacles,
    ravines: routeC.ravines,
    deepRavines: routeC.deepRavines,
    bitumenLakes: routeC.bitumenLakes,
    predatorDuels: routeC.predatorDuels,
    skyPredators: routeC.skyPredators,
    tumbleweedFlocks: routeC.tumbleweedFlocks,
    stoneMimics: routeC.stoneMimics,
    quicksandPatches: routeC.quicksandPatches,
    squidFlocks: routeC.squidFlocks,
    sandJumpers: routeC.sandJumpers,
    wedgewings: routeC.wedgewings,
    reaperSwarms: routeC.reaperSwarms,
    boneHerders: routeC.boneHerders,
    bigAnimals: routeC.bigAnimals,
    stiltStriders: routeC.stiltStriders,
    duneBelts: routeC.duneBelts,
    crashedShip: routeC.crashedShip,
    alienArtifacts: routeC.alienArtifacts,
    horizonMegastructures: routeC.horizonMegastructures,
    alienLayer: routeC.alienLayer,
    checkpoints: [],
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  const colorGate = auditSceneColorStopGate(built.group);
  assert.equal(colorGate.passed, true, `Color/Construction stop-gate failed: ${colorGate.sampleIssues.join('; ')}`);
  const invAudit = auditBuiltSceneInventory(built.group);
  assert.equal(invAudit.faunaOver3mWithoutEyes, 0, 'Every creature > 3m must have sculpted head & eyes/sensors');
  assert.equal(invAudit.faunaOrFloraMissingGrain, 0, 'Every flora & fauna piece must have grain/fiber bump & roughness');
  assert.equal(invAudit.oversizedFlatFaceCount, 0, 'Zero faces may exceed 5% silhouette flat-face limit');
  built.dispose();
});

test('45. v6.4 "Дюны клонированием, червь не клеится": >=0.8x Mutations, Library NPC Table, Master Dune Clones, Ant Check, High-Poly Rebuild & Worm Escape', () => {
  // 0. v6.4 CONF constants
  assert.equal(MODULE_MIN_SIZE_RATIO, 0.8);
  assert.equal(MODULE_FRAME_MIN_RATIO, 0.25);
  assert.equal(DUNE_PROC_GEN, false);
  assert.deepEqual(DUNE_CLONE_SCALE, [0.8, 1.3]);
  assert.deepEqual(GULLY_DEPTH, [18, 30]);
  assert.deepEqual(GULLY_WIDTH, [70, 140]);
  assert.equal(GULLY_LENGTH_MIN, 450);
  assert.deepEqual(RIDGE_HEIGHT, [30, 60]);
  assert.deepEqual(RIDGE_LENGTH, [360, 880]);
  assert.equal(REBUILD_FROM_SCRATCH, true);
  assert.equal(POLY_FLOOR_BIG, 5000);
  assert.equal(POLY_FLOOR_PLANT, 800);
  assert.equal(REBUILD_PER_RUN, 2);
  assert.equal(WORM_GRAB_BAN, true);
  assert.equal(WORM_CONTACT_MAX, 1.0);
  assert.equal(WORM_DAMAGE_MAX, 30);
  assert.deepEqual(WORM_KNOCKBACK, [20, 30]);
  assert.deepEqual(WORM_DIVE_AFTER, [6, 10]);
  assert.equal(WORM_SPEED_STRAIGHT_RATIO, 1.05);
  assert.equal(WORM_SPEED_TURN_RATIO, 0.8);
  assert.equal(WORM_ESCAPE_MAX_SEC, 10);

  // 1. Mutation modules >= 0.8x hull length on player & all NPCs + explicit NPC_MUTATION_TABLE bound to player library
  const textures = makeDummyTextureSet();
  const pool = createVehicleGeometryPool(false);
  const ops: CharacterId[] = ['call', 'kresh', 'vella', 'gaol', 'dik7', 'omm', 'nikol', 'nullie'];
  const stage2Loadouts = assignNpcStageLoadouts(ops, 2, 0);
  assert.ok(stage2Loadouts.every((l) => l.traits.length >= 1), 'Stage 2+ must give 100% NPCs >= 1 mutation');
  const stage12Loadouts = assignNpcStageLoadouts(ops, 12, 2);
  const leaders = stage12Loadouts.filter((l) => l.isLeader);
  assert.ok(leaders.every((l) => l.traits.length >= 2 && l.traits.length <= 3));
  for (const cid of Object.keys(NPC_MUTATION_TABLE) as CharacterId[]) {
    const row = NPC_MUTATION_TABLE[cid];
    assert.ok(MUTATIONS[row.primary], `${cid} primary ${row.primary} not in player library`);
    assert.ok(MUTATIONS[row.secondary], `${cid} secondary ${row.secondary} not in player library`);
    assert.ok(MUTATIONS[row.tertiary], `${cid} tertiary ${row.tertiary} not in player library`);
  }
  for (const cid of ['taka', ...ops] as CharacterId[]) {
    const isHero = cid === 'taka';
    const rig = createVehicleMesh(cid, textures, isHero, pool);
    const row = NPC_MUTATION_TABLE[cid];
    const mods = [row.primary, row.secondary, row.tertiary];
    applyMutationVisualsToRig(rig, mods, 1.0, 0.9, !isHero, Object.fromEntries(mods.map((m) => [m, 1.0])));
    const measured = measureVehicleMutationSpanRatio(rig);
    assert.ok(measured.hullLengthM >= 6 && measured.hullLengthM <= 10.5, `${cid} hullLengthM=${measured.hullLengthM}`);
    assert.ok(
      measured.modules.length >= 1 && measured.minRatio >= MODULE_MIN_SIZE_RATIO,
      `${cid} mutation module minRatio ${measured.minRatio.toFixed(2)} < ${MODULE_MIN_SIZE_RATIO} (${JSON.stringify(measured.modules)})`,
    );
    rig.root.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh) {
        if (m.geometry && !m.geometry.userData?.sharedPool) m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });
  }
  disposeVehicleGeometryPool(pool);

  // 2. Dunes cloned strictly from MASTER_BARCHAN_TEMPLATE + Ant-check gully/ridge dims + AI x3 0 stuck (Stages 1, 2, 3)
  assert.ok(MASTER_BARCHAN_TEMPLATE.baseHeightM >= 3 && MASTER_BARCHAN_TEMPLATE.baseHeightM <= 8);
  for (const [biome, stageNum] of [
    ['crystal', 1],
    ['crystal', 2],
    ['canyon', 3],
  ] as const) {
    const route = generateSegmentedStageRoute(computeStageObstacleSeed(stageNum, 1), biome, stageNum, 1);
    const cloneAudit = auditDuneClonesV64(route);
    assert.equal(cloneAudit.passed, true, `${biome}#${stageNum} dune clone audit failed: ${JSON.stringify(cloneAudit)}`);
    assert.equal(cloneAudit.procGenDisabled, true);
    assert.equal(cloneAudit.nonClonedCount, 0);
    assert.equal(cloneAudit.puddlesRemaining, 0);
    assert.ok(cloneAudit.clonedCount >= 9);

    for (const r of route.deepRavines) {
      assert.ok(r.depth >= GULLY_DEPTH[0] && r.depth <= GULLY_DEPTH[1], `deepRavine depth ${r.depth} out of [15,25]`);
      const w = r.halfWidth * 2;
      const len = r.halfLength * 2;
      assert.ok(w >= GULLY_WIDTH[0] && w <= GULLY_WIDTH[1], `deepRavine width ${w} out of [60,120]`);
      assert.ok(len >= GULLY_LENGTH_MIN, `deepRavine length ${len} < 400`);
    }
    for (const y of route.yardangs) {
      assert.ok(y.height >= RIDGE_HEIGHT[0] && y.height <= RIDGE_HEIGHT[1], `ridge height ${y.height} out of [25,50]`);
      assert.ok(y.length >= RIDGE_LENGTH[0] && y.length <= RIDGE_LENGTH[1], `ridge length ${y.length} out of [300,800]`);
    }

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
    assert.equal(colliders.filter((c) => c.category === 'ravine_lip').length, 0);
    const aiSim = runAiGullyRidgeSimulationV63(route, 3);
    assert.equal(aiSim.stuckCount, 0, `${biome}#${stageNum} AI x3 stuck=${aiSim.stuckCount}`);
  }

  // 3. Rebuilt from scratch species polygon floors (Giant Harvestman >= 5000 tris, Whisper Needles >= 800 tris/spike) + UV textures
  const routeS2 = generateSegmentedStageRoute(computeStageObstacleSeed(2, 1), 'crystal', 2, 1);
  const built = buildOpenTerrainEnvironment({
    scene: new THREE.Scene(),
    biome: 'crystal',
    sampledPoints: routeS2.sampledPoints,
    cumulativeMeters: routeS2.cumulativeMeters,
    segments: routeS2.segments,
    gates: routeS2.gates,
    decor: routeS2.decor,
    landmarks: routeS2.landmarks,
    horizonSilhouettes: routeS2.horizonSilhouettes,
    yardangs: routeS2.yardangs,
    obstacles: routeS2.obstacles,
    ravines: routeS2.ravines,
    deepRavines: routeS2.deepRavines,
    bitumenLakes: routeS2.bitumenLakes,
    predatorDuels: routeS2.predatorDuels,
    skyPredators: routeS2.skyPredators,
    tumbleweedFlocks: routeS2.tumbleweedFlocks,
    stoneMimics: routeS2.stoneMimics,
    quicksandPatches: routeS2.quicksandPatches,
    squidFlocks: routeS2.squidFlocks,
    sandJumpers: routeS2.sandJumpers,
    wedgewings: routeS2.wedgewings,
    reaperSwarms: routeS2.reaperSwarms,
    boneHerders: routeS2.boneHerders,
    bigAnimals: routeS2.bigAnimals,
    stiltStriders: routeS2.stiltStriders,
    duneBelts: routeS2.duneBelts,
    crashedShip: routeS2.crashedShip,
    alienArtifacts: routeS2.alienArtifacts,
    horizonMegastructures: routeS2.horizonMegastructures,
    alienLayer: routeS2.alienLayer,
    checkpoints: [],
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  let hmTris = 0;
  let wnTris = 0;
  let wnCrystalTris = 0;
  let hmHasUv = false;
  let wnHasUv = false;
  built.group.traverse((obj) => {
    if (obj.userData?.rebuiltV64 && obj.userData?.rebuiltKind === 'harvestman') {
      hmTris = Math.max(hmTris, Number(obj.userData.triangleCount ?? 0));
      hmHasUv = hmHasUv || Boolean(obj.userData.hasUvTextures);
    }
    if (obj.userData?.rebuiltV64 && obj.userData?.rebuiltKind === 'whisperNeedles') {
      wnTris = Math.max(wnTris, Number(obj.userData.triangleCount ?? 0));
      wnCrystalTris = Math.max(wnCrystalTris, Number(obj.userData.crystalOnlyTris ?? 0));
      wnHasUv = wnHasUv || Boolean(obj.userData.hasUvTextures);
    }
  });
  assert.ok(hmTris >= POLY_FLOOR_BIG, `Harvestman rebuilt tris ${hmTris} < ${POLY_FLOOR_BIG}`);
  assert.equal(hmHasUv, true, 'Harvestman missing UV-mapped chitin/muscle textures');
  assert.ok(wnCrystalTris >= POLY_FLOOR_PLANT, `Whisper Needle crystal tris ${wnCrystalTris} < ${POLY_FLOOR_PLANT}`);
  assert.ok(wnTris >= POLY_FLOOR_PLANT * 3, `Whisper Needle total spike tris ${wnTris} should exceed 2400`);
  assert.equal(wnHasUv, true, 'Whisper Needles missing UV-mapped crystal/fiber textures');
  built.dispose();

  // 4. Worm hit-and-dive physics & <=10s escape test (WORM_GRAB_BAN = true)
  const wormTest = runWormEscapeTestV64(routeS2);
  assert.equal(wormTest.passed, true, `runWormEscapeTestV64 failed: ${JSON.stringify(wormTest)}`);
  assert.equal(wormTest.stickyGrabs, 0);
  assert.ok(wormTest.maxContactDurationSec <= WORM_CONTACT_MAX);
  assert.ok(wormTest.maxDamage <= WORM_DAMAGE_MAX);
  assert.ok(wormTest.minKnockbackM >= WORM_KNOCKBACK[0] && wormTest.maxKnockbackM <= WORM_KNOCKBACK[1]);
  assert.ok(wormTest.diveSecRange[0] >= WORM_DIVE_AFTER[0] && wormTest.diveSecRange[1] <= WORM_DIVE_AFTER[1]);
  assert.ok(wormTest.escapeElapsedSec <= WORM_ESCAPE_MAX_SEC);

  // 5. v6.5 Bait cannot bypass mandatory 6-10s post-hit dive, telegraph in [2,3]s, upgraded flora/fauna poly floors & stratified ridges
  const routeS1 = generateSegmentedStageRoute(computeStageObstacleSeed(1, 1), 'crystal', 1, 1);
  const submergedWorm = createDesertWorm(6501);
  submergedWorm.phase = 'dormant';
  submergedWorm.cooldownSec = 8.0;
  submergedWorm.disengagedTimerSec = 8.0;
  const activeBait = {
    active: true,
    x: routeS1.sampledPoints[5].x + 20,
    y: routeS1.sampledPoints[5].y,
    z: routeS1.sampledPoints[5].z + 20,
    remainingSec: 12,
    cooldownSec: 0,
    pulseTimerSec: 0.5,
    thumpTimerSec: 0,
    kotylLineSpoken: false,
  };
  const baitRes = updateDesertWorm({
    worm: submergedWorm,
    dt: 0.5,
    playerX: routeS1.sampledPoints[5].x,
    playerZ: routeS1.sampledPoints[5].z,
    playerSpeedMps: 60,
    playerForwardX: 0,
    playerForwardZ: 1,
    sampledPoints: routeS1.sampledPoints,
    biome: 'crystal',
    bait: activeBait,
    speedStep: 8,
  });
  assert.equal(baitRes.telegraphStarted, false, 'Bait must NOT override mandatory post-hit dive');
  assert.equal(submergedWorm.phase, 'dormant');
  assert.ok(submergedWorm.cooldownSec >= 7.0, `cooldownSec dropped to ${submergedWorm.cooldownSec} during mandatory dive`);

  // Verify natural emergence telegraph stays in [2, 3] s
  const readyWorm = createDesertWorm(6502);
  readyWorm.phase = 'dormant';
  readyWorm.cooldownSec = 0.05;
  readyWorm.disengagedTimerSec = 0;
  const emergeRes = updateDesertWorm({
    worm: readyWorm,
    dt: 0.1,
    playerX: routeS1.sampledPoints[5].x,
    playerZ: routeS1.sampledPoints[5].z,
    playerSpeedMps: 55,
    playerForwardX: 0,
    playerForwardZ: 1,
    sampledPoints: routeS1.sampledPoints,
    biome: 'crystal',
    speedStep: 7,
  });
  assert.equal(emergeRes.telegraphStarted, true);
  assert.ok(readyWorm.phaseTimerSec >= 2.0 && readyWorm.phaseTimerSec <= 3.0, `telegraph timer ${readyWorm.phaseTimerSec} out of [2,3]`);

  // Check v6.5 rebuilt futuristic species & stratified ridges in built scene
  const builtV65 = buildOpenTerrainEnvironment({
    scene: new THREE.Scene(),
    biome: 'crystal',
    sampledPoints: routeS2.sampledPoints,
    cumulativeMeters: routeS2.cumulativeMeters,
    segments: routeS2.segments,
    gates: routeS2.gates,
    decor: routeS2.decor,
    landmarks: routeS2.landmarks,
    horizonSilhouettes: routeS2.horizonSilhouettes,
    yardangs: routeS2.yardangs,
    obstacles: routeS2.obstacles,
    ravines: routeS2.ravines,
    deepRavines: routeS2.deepRavines,
    bitumenLakes: routeS2.bitumenLakes,
    predatorDuels: routeS2.predatorDuels,
    skyPredators: routeS2.skyPredators,
    tumbleweedFlocks: routeS2.tumbleweedFlocks,
    stoneMimics: routeS2.stoneMimics,
    quicksandPatches: routeS2.quicksandPatches,
    squidFlocks: routeS2.squidFlocks,
    sandJumpers: routeS2.sandJumpers,
    wedgewings: routeS2.wedgewings,
    reaperSwarms: routeS2.reaperSwarms,
    boneHerders: routeS2.boneHerders,
    bigAnimals: routeS2.bigAnimals,
    stiltStriders: routeS2.stiltStriders,
    duneBelts: routeS2.duneBelts,
    crashedShip: routeS2.crashedShip,
    alienArtifacts: routeS2.alienArtifacts,
    horizonMegastructures: routeS2.horizonMegastructures,
    alienLayer: routeS2.alienLayer,
    checkpoints: [],
    patches: [],
    vents: [],
    beacons: [],
    forkZone: null,
    weatherFronts: [],
    textures,
    graphics: 'high',
    isSoftwareGl: false,
    denseFog: false,
    orderDrones: false,
  });
  let stiltTris = 0;
  let birdTris = 0;
  let coralTris = 0;
  let yardangStratified = 0;
  builtV65.group.traverse((obj) => {
    if (obj.userData?.rebuiltV65 && obj.userData?.rebuiltKind === 'stiltStriderHerd') {
      stiltTris = Number(obj.userData.triangleCount ?? 0);
    }
    if (obj.userData?.rebuiltV65 && obj.userData?.rebuiltKind === 'fishBirds') {
      birdTris = Number(obj.userData.triangleCount ?? 0);
    }
    if (obj.userData?.rebuiltV65 && obj.userData?.rebuiltKind === 'threadColonies') {
      coralTris = Number(obj.userData.triangleCount ?? 0);
    }
    if (obj.userData?.isYardangRidge && obj.userData?.hasStratifiedRock) {
      yardangStratified += 1;
    }
  });
  assert.ok(stiltTris >= POLY_FLOOR_BIG, `Upgraded Dune-Strider tris ${stiltTris} < ${POLY_FLOOR_BIG}`);
  assert.ok(birdTris >= POLY_FLOOR_SMALL, `Upgraded Manta-Dart Fish-Bird tris ${birdTris} < ${POLY_FLOOR_SMALL}`);
  assert.ok(coralTris >= POLY_FLOOR_PLANT * 2, `Upgraded Resonance Coral tris ${coralTris} < ${POLY_FLOOR_PLANT * 2}`);
  assert.ok(yardangStratified >= 1, 'Expected stratified weathered stone ridges');
  builtV65.dispose();
});









