import {ChapterFX} from './ChapterFX';
import {Xenobiota} from './xenobiota';
import {NPC_MUTATION_TABLE} from '../rules';
import {
  BACKFLIP_COOLDOWN_SEC,
  BACKFLIP_DURATION_SEC,
  BACKFLIP_LAUNCH_VY,
  GLIDE_MAX_FUEL_SEC,
  NPC_RESPAWN_DELAY_SEC,
  NPC_RESPAWN_INVULN_SEC,
  REPEL_PULSE_COOLDOWN_SEC,
  REPEL_PULSE_RADIUS_M,
  WORM_NATURAL_COOLDOWN_MIN_SEC,
  applyWormBreakaway,
  assignRivalRoles,
  computeAiThreatAvoidanceSteering,
  computeBackflipPitchRad,
  computeGraviDriftStep,
  computeManualGlideStep,
  computeRivalRoleAdjustment,
  ensurePelotonOpponents,
  mapMetersToChartedKm,
  shouldAutoJumpIntoGlide,
} from '../v7Rules';
import {sharedMultiplayer} from '../multiplayer';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { createArchPostFX } from './postFX';

import type { AudioEngine } from '../audio/AudioEngine';
import { getStageById } from '../data/campaign';
import { CHARACTERS } from '../data/characters';
import { MUTATIONS } from '../data/mutations';
import { CHASE_REATTEMPT_SEC } from '../data/objectCatalog';
import { getPlanetaryLegMeta, isPointToPointStage } from '../data/planetaryRoutes';
import {
  AVG_SPEED_MPS,
  BODY_HEIGHT_M,
  CAMERA_SHAKE,
  CEILING_GRACE_SEC,
  CEILING_M,
  CHECKPOINT_SPACING,
  CIRCLE_BEFORE_STRIKE_SEC,
  COLOSSUS_MIN_M,
  DASH_COOLDOWN,
  DASH_DURATION,
  DASH_SPEED,
  DISENGAGE_DIST_M,
  DISENGAGE_TIME_SEC,
  FOG_END,
  HOVER_HEIGHT_M,
  INVULN_AFTER_HIT_SEC,
  JUMP_HEIGHT_M,
  MAX_SPEED_MPS,
  MPS_TO_KMH,
  REAR_ATTACKS_PER_SEGMENT,
  TERRAIN_TILE_SIZE,
  UNITS_PER_METER,
  WHISPER_ALIEN_COLOR_HEX,
} from '../pacingConfig';
import {
  advanceSpeedStep,
  applyImpactDamage,
  assignNpcStageLoadouts,
  buildCharacterRadioWarning,
  buildNpcMutationRadarCallout,
  buildRouteSpatialIndex,
  buildWorldColliders,
  calculateNearMissBonus,
  clampDamageHit,
  clampHopAltitude,
  classifyAttackHemisphere,
  computeAiGeometryAvoidanceSteering,
  computeAiTargetSpeed,
  computeDashAction,
  computeDuneGlideStep,
  computeDuneTakeoffVy,
  computeGateCompassBearing,
  computeHoverRestY,
  computeIncomingThreatWarnings,
  computeLivingLayerRivalMultiplier,
  computeMutationWowReaction,
  computeSpeedStep,
  computeStageObstacleSeed,
  computeVehicleStats,
  computeWeatherFrontEffect,
  computeWoWMovementBasis,
  createCloudShadowPatches,
  createDrsAdaptiveState,
  createEcologyDramaDirector,
  createFaunaHerds,
  createPristineSubsystems,
  createSaltWhirlwinds,
  createBaitMarkerState,
  createSourceFairnessTracker,
  DAMAGE_SOURCES,
  deployBaitMarker as deployBaitMarkerRule,
  evaluate60FrameDrsStep,
  evaluateBarchanDuneSurface,
  evaluateBitumenLakeStep,
  evaluateDeepRavineFall,
  evaluateFieldQuest,
  evaluateGatePassageStep,
  evaluatePlayerObstacleStep,
  evaluateRavineSurface,
  evaluateSaltFlowerCrush,
  evaluateSourceHitFairness,
  evaluateWhirlwindForce,
  evaluateWormWaveSurf,
  fillGiantHarvestmanLegAnchors,
  generateMemoryBeacons,
  generateRadiationPatches,
  generateResonanceVents,
  generateSegmentedStageRoute,
  getOrGenerateStageRouteBlueprint,
  generateSplitForkZone,
  generateStageFieldQuest,
  generateWeatherFronts,
  projectPointToServiceRoute,
  repairSubsystemPartial,
  resetDrsAdaptiveState,
  resolveColliderDamageSourceId,
  resolveDrsDrawDistances,
  resolveGraphicsRenderProfile,
  resolveShowcasePackColliderPush,
  resolveSolidWorldCollisions,
  rollMutationFromDose,
  sampleGhostPose,
  sampleRenderedTerrainElevation,
  sampleSplinePoseAtMeters,
  sampleVerticalObstacleElevation,
  stepCeilingMonitor,
  stepToTargetSpeed,
  summarizeDamageBySource,
  TELEGRAPH_TIME_SEC,
  triggerHerdPanicWave,
  updateAlienArtifacts,
  updateBaitMarker,
  updateBigAnimals,
  updateBirdFlocks,
  updateBoneHerders,
  updateCloudShadowPatches,
  updateDesertWorm,
  updateEcologyDrama,
  updateFaunaHerds,
  updatePredatorDuels,
  updateQuicksandPatches,
  updateReaperSwarms,
  updateSaltWhirlwinds,
  updateSandJumpers,
  updateSkyPredators,
  updateSquidFlocks,
  updateStiltStriders,
  updateStoneMimics,
  updateTumbleweedFlocks,
  updateWedgewings,
  updateAlienMonoliths,
  updateSailerFlocks,
  updateStoneEaters,
  updateThreadColonies,
  updateEarthWhale,
  type BaitMarkerState,
  type BigAnimalState,
  type BirdFlockState,
  type CloudShadowPatch,
  type DrsAdaptiveState,
  type FaunaHerdState,
  type GraphicsRenderProfile,
  type HarvestmanLegAnchor,
  type RadiationPatch,
  type RavineWashSpec,
  type ResonanceVent,
  type RouteCheckpoint,
  type RouteGate,
  type RoutePoint3D,
  type RouteSegmentInfo,
  type RouteSpatialIndex,
  type SaltWhirlwindState,
  type SourceFairnessTracker,
  type SplitForkZone,
  type StageObstacleSpec,
  type TerrainDecorSpec,
  type WeatherFrontZone,
  type WorldColliderSpec,
} from '../rules';
import type {
  ActiveMutationBuff,
  AlienArtifactSpec,
  AlienLayerBundle,
  AttackTelemetryRecord,
  AuxCameraViewportRect,
  BiomeId,
  BitumenLakeSpec,
  BoneHerderState,
  CharacterId,
  ControlBindings,
  CrashedShipSpec,
  DamageLogEntry,
  DamageSourceId,
  DeepRavineSpec,
  DesertWormState,
  DifficultyLevel,
  DuneBeltSpec,
  EcologyDramaDirectorState,
  EngineInputState,
  FieldQuest,
  GhostSample,
  GraphicsLevel,
  HorizonMegastructureSpec,
  IncomingThreatAlert,
  MemoryBeacon,
  MutationId,
  PredatorDuelEncounter,
  QuicksandPatchSpec,
  RaceFinishResult,
  RaceHudSnapshot,
  RadarRavineBlip,
  RadarWhirlwindBlip,
  ReaperSwarmState,
  RouteBendCauseSpec,
  SandJumperState,
  SkyPredatorState,
  StageConfig,
  StiltStriderState,
  StoneMimicState,
  SubsystemDamage,
  TumbleweedFlockState,
  UpgradeModules,
  WeathervaneSquidFlockState,
  WedgewingState,
  YardangSpec,
} from '../types';
import {
  createBiomeTerrainTextures,
  createSharedProceduralTextures,
  disposeBiomeTerrainTextures,
  disposeSharedProceduralTextures,
  type BiomeTerrainTextures,
  type ProceduralTextureSet,
  type SharedProceduralTextures,
} from './textures';
import {
  buildOpenTerrainEnvironment,
  countRibbonMeshes,
  prebuildTerrainTilesAsync,
  type BuiltTerrainScene,
} from './terrainBuilder';
import { disposePropRecipeCache } from './propRecipes';
import {
  applyMutationVisualsToRig,
  createGhostTelemetryMesh,
  createVehicleGeometryPool,
  createVehicleMesh,
  disposeVehicleGeometryPool,
  type VehicleGeometryPool,
  type VehicleVisualRig,
} from './vehicleBuilder';

interface RacerEntity {
  hull?:number;
  retired?:boolean;
  respawnTimerSec?:number;
  invulnUntilSec?:number;
  lastDamage?:number;
  id: CharacterId | 'player';
  isPlayer: boolean;
  x: number;
  y: number;
  vy: number;
  z: number;
  yaw: number;
  speed: number;
  lateralVel: number;
  massKg: number;
  lap: number;
  passedHalfway: boolean;
  progress: number; // 0..1 on current lap
  totalProgress: number; // lap + progress
  lastProgress: number;
  skill: number;
  lateralTarget: number;
  incidentCooldown: number;
  squashScaleY: number;
  squashScaleXZ: number;
  hintIndex?: number;
  dashCooldownSec?: number;
  dashActiveSec?: number;
  traits?: MutationId[];
  latentOrgans?: MutationId[];
  growthStage?: 1 | 2 | 3;
  mutGrowthById?: Partial<Record<MutationId, number>>;
  rig: VehicleVisualRig;
}

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
}

export type StageLoadPhase = 'textures' | 'route' | 'terrain' | 'racers' | 'shaders' | 'ready';

export interface RaceEngineCallbacks {
  onHudUpdate: (hud: RaceHudSnapshot) => void;
  onRaceFinish: (result: RaceFinishResult) => void;
  onMutationDiscovered: (id: MutationId) => void;
  onPauseRequested: () => void;
  onMapToggleRequested?: () => void;
  onJournalToggleRequested?: () => void;
  onStageLoadProgress?: (progress01: number, phase: StageLoadPhase) => void;
}

// Pre-allocated scratch math helpers (Zero-GC render loop)
const _v3A = new THREE.Vector3();
const _v3B = new THREE.Vector3();
const _v3C = new THREE.Vector3();
const _v3D = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scaleVec = new THREE.Vector3();
const _euler = new THREE.Euler();
const _cSkyBase = new THREE.Color();
const _cSkyMid = new THREE.Color();
const _cSkyEnd = new THREE.Color();
const _cStorm=new THREE.Color(0xb48054);
const _cSkyMix = new THREE.Color();
const _v3CamFwd = new THREE.Vector3();
const STILT_LEG_PHASE_OFFSETS = [0, Math.PI, 0.55, Math.PI + 0.55] as const;
const _curQuat = new THREE.Quaternion();
const _targetQuat = new THREE.Quaternion();
const _upAxis = new THREE.Vector3(0, 1, 0);
const _chaseColor = new THREE.Color(0xd8f3e3);
const _duelColor = new THREE.Color(0xffffff);
const _emptyTraits: MutationId[] = [];
const _emptyFloatingEvents: RaceHudSnapshot['floatingEvents'] = [];
const _emptyThreats: IncomingThreatAlert[] = [];
const _emptyActiveBuffs: ActiveMutationBuff[] = [];
const _emptyWhirlwinds: RadarWhirlwindBlip[] = [];
const THREAT_SPEAKERS: readonly CharacterId[] = ['call', 'vella', 'omm', 'taka'];
const _nearGeoIdx = new Int32Array(6);
const _nearGeoDistSq = new Float64Array(6);
const _livingTerrainYCache = new WeakMap<object, { x: number; z: number; y: number }>();
const _wormFountainCos = new Float32Array(24);
const _wormFountainSin = new Float32Array(24);
const _wormFountainAng = new Float32Array(24);
const _wormFountainRadSpan = new Float32Array(24);
const _wormFountainPeakY = new Float32Array(24);
const _wormFountainScale = new Float32Array(24);
for (let i = 0; i < 24; i++) {
  const ang = (i / 24) * Math.PI * 2 + (i % 3) * 0.4;
  _wormFountainAng[i] = ang;
  _wormFountainCos[i] = Math.cos(ang);
  _wormFountainSin[i] = Math.sin(ang);
  _wormFountainRadSpan[i] = 14 + (i % 5) * 3.2;
  _wormFountainPeakY[i] = 9 + (i % 4) * 3.5;
  _wormFountainScale[i] = 0.8 + (i % 3) * 0.32;
}

function flexWorm(root:THREE.Group,t:number){
  for(let i=0;i<root.children.length;i++){
    const segment=root.children[i],base=segment.userData.restX;
    if(base===undefined)continue;
    const z=segment.position.z;
    segment.position.x=base+1.35*Math.sin(t*4.65-z*.108)+.62*Math.sin(t*2.1+z*.15);
    segment.position.y=segment.userData.restY+.76*Math.cos(t*4.65-z*.108);
  }
}
export class RaceEngine3D {
  private phenomena:ChapterFX|null=null;
  private lastPulse=-100;
  private repelCooldownSec=0;
  private backflipCooldownSec=0;
  private glideFuelSec=GLIDE_MAX_FUEL_SEC;
  private manualGlideHeld=false;
  private manualGlideToggled=false;
  private rivalRoles:Record<string,'pack'|'nemesis'|'field'>={};
  private nemesisId:CharacterId|null=null;
  private packRivalIds:CharacterId[]=[];
  private biotaTargetsScratch:Array<{x:number;y:number;z:number}>=[];
  private mpPublishTimer=0;
  private flipAt=-100;
  private escapeUntil=-100;
  private routeKm=84;
  private stunUntil=-100;
  private breachAt=-100;
  private biota:Xenobiota|null=null;
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private rearCamera: THREE.PerspectiveCamera;
  private skyCamera: THREE.PerspectiveCamera;
  private auxMirrorViewport: AuxCameraViewportRect | null = null;
  private auxSkyViewport: AuxCameraViewportRect | null = null;
  private controls: OrbitControls;
  private composer: EffectComposer | null = null;
  private isSoftwareGl: boolean;

  private keyLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private rimLight: THREE.DirectionalLight;

  private audio: AudioEngine;
  private callbacks: RaceEngineCallbacks;

  private graphics: GraphicsLevel = 'high';
  private difficulty: DifficultyLevel = 'classic';
  private bindings: ControlBindings;
  private isMobileMode = false;
  private reducedEffects = false;
  private dustFrameSkip = 0;
  private animFrameTick = 0;

  private frameId = 0;
  private lastTimeMs = performance.now();
  private elapsedSec = 0;
  private hudEmitAccum = 0;
  private disposed = false;

  // Active mode: 'showcase' (Main Menu / Garage) vs 'race'
  private mode: 'showcase' | 'race' = 'showcase';
  private paused = false;
  private stagePreparing = false;
  private stagePrepToken = 0;

  // Live attract-race Showcase state
  private showcaseTraits: MutationId[] = [];
  private cursorNdcX = 0;
  private cursorNdcY = 0;

  // Race state
  private activeStage: StageConfig | null = null;
  private activeQuest: FieldQuest | null = null;
  private terrainBuilt: BuiltTerrainScene | null = null;
  private terrainWorldSignature: string | null = null;
  private terrainTextures: ProceduralTextureSet | null = null;
  private sharedTextures: SharedProceduralTextures | null = null;
  private biomeTextureCache = new Map<BiomeId, BiomeTerrainTextures>();
  private sampledPoints: RoutePoint3D[] = [];
  private routeSpatialIndex: RouteSpatialIndex | undefined = undefined;
  private routeGates: RouteGate[] = [];
  private activeGateIndex = 0;
  private missedGateReverseActive = false;
  private missedGateDistanceM = 0;
  private cachedMinimapPoints: Array<{ x: number; z: number }> = [];
  private cachedForkMinimapPoints: Array<{ x: number; z: number }> = [];
  private forkZone: SplitForkZone | null = null;
  private forkRepairUsed = false;
  private weatherFronts: WeatherFrontZone[] = [];
  private weatherCooldown = 0;
  private patches: RadiationPatch[] = [];
  private vents: ResonanceVent[] = [];
  private beacons: MemoryBeacon[] = [];
  private beaconsCollected = 0;
  private beaconRepBonus = 0;
  private nearMissCount = 0;
  private hopClears = 0;
  private rampLaunches = 0;
  private rivalRadioCooldown = 0;
  private nearMissCooldowns = new Map<string, number>();
  private obstacleCooldowns = new Map<number, number>();
  private worldColliderCooldowns = new Map<string, number>();
  private routeObstacles: StageObstacleSpec[] = [];
  private massiveRouteObstacles: StageObstacleSpec[] = [];
  private activeBuffIdsScratch: MutationId[] = [];
  private combinedTraitsScratch: MutationId[] = [];
  private threatRivalsScratch: Array<{
    id: string;
    nameEn: string;
    nameRu: string;
    x: number;
    z: number;
    speedMps: number;
    yaw: number;
  }> = [];
  private routeDecor: TerrainDecorSpec[] = [];
  private routeRavines: RavineWashSpec[] = [];
  private worldColliders: WorldColliderSpec[] = [];
  private crushedFlowerIds = new Set<number>();
  private birdFlocks: BirdFlockState[] = [];
  private bigAnimals: BigAnimalState[] = [];
  private alienLayer: AlienLayerBundle | null = null;
  private duelColorMask = new Int8Array(64);
  private sailerSlowSec = 0;
  private alienPartsCollected = 0;
  private alienRadioCooldown = 0;
  private alienRadioCursor = 0;
  private routeDeepRavines: DeepRavineSpec[] = [];
  private bitumenLakes: BitumenLakeSpec[] = [];
  private desertWorm: DesertWormState | null = null;
  private baitMarker: BaitMarkerState = createBaitMarkerState();
  private wormWaveSurfing = false;
  private predatorDuels: PredatorDuelEncounter[] = [];
  private skyPredators: SkyPredatorState[] = [];
  private skyPredatorExposureSec = 0;
  private skyDiveShadowState = { active: false, x: 0, y: 0, z: 0, radius: 0, progress01: 0 };
  private crashedShip: CrashedShipSpec | null = null;
  private alienArtifacts: AlienArtifactSpec[] = [];
  private horizonMegastructures: HorizonMegastructureSpec[] = [];
  private artifactBonusFluxite = 0;
  private bitumenNoticeCooldown = 0;
  private chasmFallCooldown = 0;
  private radarActive = false;
  private vehiclePool: VehicleGeometryPool;
  private showcaseBlueprintCache: {
    route: ReturnType<typeof generateSegmentedStageRoute>;
    massiveObstacles: StageObstacleSpec[];
    worldColliders: WorldColliderSpec[];
    spatialIndex: RouteSpatialIndex;
    colossiSpecs: Array<{ x: number; z: number; height: number; radius: number }>;
    patches: RadiationPatch[];
    vents: ResonanceVent[];
    beacons: MemoryBeacon[];
  } | null = null;
  private ventBoostCooldown = 0;
  private isCircuitClosed = false;

  private segmentRadioStage = 1;
  private cumulativeMeters: number[] = [];
  private totalRouteMeters = 84000;
  private routeSegments: RouteSegmentInfo[] = [];
  private routeCheckpoints: RouteCheckpoint[] = [];
  private segmentEventDone: [boolean, boolean, boolean] = [false, false, false];
  private lastCheckpointIndex = 0;
  private recoveryTimer = 0;
  private gateBlockedNoticeTimer = 0;
  private mutationSweepTimer = 0;
  private currentLowSunFactor = 0.18;
  private mutationSweepDir = 1;
  private whirlwinds: SaltWhirlwindState[] = [];
  private cloudShadows: CloudShadowPatch[] = [];
  private faunaHerds: FaunaHerdState[] = [];
  private faunaTriggeredSegments = new Set<number>();
  private ecologyDrama: EcologyDramaDirectorState = createEcologyDramaDirector();
  private activeStageSeed = 1001;
  private whirlwindNoticeCooldown = 0;
  private gateFlashTimestamp = 0;
  private racers: RacerEntity[] = [];
  private playerRacer: RacerEntity | null = null;

  // Player mechanics state
  private modules: UpgradeModules = { engine: 0, chassis: 0, grip: 0, armor: 0 };
  private permanentTraits: MutationId[] = [];
  private activeBuffs: ActiveMutationBuff[] = [];
  private sessionBoons: MutationId[] = [];
  private discoveredInRace: Set<MutationId> = new Set();
  private subsystems: SubsystemDamage = createPristineSubsystems();
  private durability = 100;
  private maxDurability = 100;
  private currentMaxSpeed = AVG_SPEED_MPS;
  private dose = 0;
  private totalDose = 0;
  private raceElapsedSec = 0;
  private ramsCommitted = 0;
  private ramReputationPenalty = 0;
  private hitstopSec = 0;
  private cameraTrauma = 0;
  private fovKickDeg = 0;
  /** Cinematic lens pass (radial speed smear, chromatic fringing, split-tone grade). */
  private gradePass: ShaderPass | null = null;
  private bloomPass: ReturnType<typeof createArchPostFX>['bloom'] | null = null;
  /** Previous frame speed normal, used to detect launches for the fovKick. */
  private prevSpeedNorm = 0;
  private abilityCooldown = 0;
  private abilitySurgeSec = 0;
  private dashForm: 'dash_surge' | 'escape_teleport' | 'air_flash' = 'dash_surge';
  private dashBoostTargetMps = 0;
  private airFlashUsedThisJump = false;
  private acidWakeSec = 0;
  private mutGrowthStartTimes = new Map<MutationId, number>();
  private mutGrowthScratch: Partial<Record<MutationId, number>> = {};
  private whisperWaveTimerSec = 0;
  private whisperWaveOriginX = 0;
  private whisperWaveOriginZ = 0;
  private whisperWaveRadiusM = 240;
  private predatorFreezeSec = 0;
  private geoglyphFlareSec = 0;
  private scriptedFired = false;
  private voiceLine: StageConfig['postDialogue'][number] | null = null;
  private voiceTimerSec = 0;
  private lastMutationEvent: { id: MutationId; timestamp: number } | null = null;
  private floatingEvents: RaceHudSnapshot['floatingEvents'] = [];
  private mutatedNpcRadioFired = false;
  private mutatedOvertakeDramaFired = false;
  private overtakeDramaTimerSec = 0;
  private overtakeDramaTargetId: CharacterId | null = null;
  private overtakeDramaTraits: MutationId[] = [];
  private raceFinished = false;
  private collisionCooldowns = new Map<string, number>();

  // v4.6 Damage Journal, Invulnerability, Threat Alerts & Cached Minimap Geometry
  private damageLog: DamageLogEntry[] = [];
  private nextDamageLogId = 1;
  private invulnTimerSec = 0;
  private bitumenDamageAccum = 0;
  private threatAudioCooldownSec = 0;
  private lastIncomingThreats: IncomingThreatAlert[] = [];
  private rawThreatsScratch: IncomingThreatAlert[] = [];
  private fatalSourceId: DamageSourceId | null = null;
  private fatalFromAngleRad: number | null = null;
  private lastGeoSortX = Infinity;
  private lastGeoSortZ = Infinity;
  private lastColossusSortX = Infinity;
  private lastColossusSortZ = Infinity;
  private lastChunkCullX = Infinity;
  private lastChunkCullZ = Infinity;
  private lastChunkCullFogFar = -1;
  private cachedNearGeo: AlienLayerBundle['geoglyphs'] = [];
  private cachedMinimapDeepRavines: Array<{ x: number; z: number; yaw: number; halfLength: number }> = [];
  private cachedMinimapBitumenLakes: Array<{ x: number; z: number; radius: number }> = [];
  private cachedMinimapWeatherFronts: Array<{ x: number; z: number; radius: number }> = [];
  private segmentGateTotals: [number, number, number] = [1, 1, 1];
  private cachedMinimapBeacons: Array<{ x: number; z: number; collected: boolean }> = [];
  private cachedBeaconsCollectedVersion = -1;
  private cachedMinimapArtifacts: Array<{ x: number; z: number; collected: boolean }> = [];
  private cachedAlienPartsVersion = -1;
  private cachedMinimapGates: Array<{ index: number; x: number; z: number; passed: boolean; active: boolean }> = [];
  private cachedMinimapGateIndex = -1;
  private cachedMinimapCheckpoints: Array<{ x: number; z: number; distanceKm: number; reached: boolean }> = [];
  private cachedCheckpointIdx = -1;
  private cachedSessionBoonsSnapshot: MutationId[] = [];
  private cachedSessionBoonsLen = -1;
  private cachedDamageLogSnapshot: DamageLogEntry[] = [];
  private cachedDamageLogLen = -1;
  private hudMinimapRacersScratch: RaceHudSnapshot['minimapRacers'] = [];
  private hudNearbyRavinesScratch: RadarRavineBlip[] = [];
  private hudWhirlwindsScratch: RadarWhirlwindBlip[] = [];
  private hudActiveBuffsScratch: ActiveMutationBuff[] = [];
  private hudSubsystemsScratch: SubsystemDamage = createPristineSubsystems();
  private harvestmanAnchorsScratch: HarvestmanLegAnchor[] = [];

  // v4.7 Yardangs, Fair Combat / Disengage, Attack Telemetry & Alien Forest
  private routeYardangs: YardangSpec[] = [];
  private tumbleweedFlocks: TumbleweedFlockState[] = [];
  private stoneMimics: StoneMimicState[] = [];
  private quicksandPatches: QuicksandPatchSpec[] = [];
  private squidFlocks: WeathervaneSquidFlockState[] = [];
  private sourceFairnessTracker: SourceFairnessTracker = createSourceFairnessTracker();
  private attackTelemetry: AttackTelemetryRecord[] = [];
  private segmentRearAttackCount: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  private radarHighlightSec = 0;
  private quicksandInPatch = false;
  private quicksandSinkingSec = 0;
  private quicksandSinking01 = 0;
  private quicksandNoticeCooldown = 0;
  private ambientBossCooldownSec = 0;
  private rearAmbushAudioCooldown = 0;
  private cachedMinimapQuicksands: Array<{ x: number; z: number; radius: number }> = [];

  // v5.0 "Корабли у самой земли": low-altitude hover, 15m ceiling monitor, colossi shadows, character radio
  private colossiSpecs: Array<{ x: number; z: number; radius: number; height: number }> = [];
  private dustPuffTexture: THREE.CanvasTexture | null = null;
  private airborneFromHopOrRamp = false;
  private ceilingBreaching = false;
  private ceilingBreachSec = 0;
  private ceilingGraceRemainingSec = CEILING_GRACE_SEC;
  private ceilingSirenCooldown = 0;
  private ceilingTetherDropping = false;
  private ceilingTetherTimer = 0;
  private ceilingProbeHoldSec = 0;
  private currentAltitudeM = HOVER_HEIGHT_M;
  private gateAlertTimer = 0;
  private threatRadioCooldown = 0;
  private threatSpeakerCursor = 0;

  // v5.1 Route Sinuosity, 4 Active Threat Species & Crescent Barchan Glide Jumps + v5.2 Stilt Striders
  private bendCauses: RouteBendCauseSpec[] = [];
  private sandJumpers: SandJumperState[] = [];
  private wedgewings: WedgewingState[] = [];
  private reaperSwarms: ReaperSwarmState[] = [];
  private boneHerders: BoneHerderState[] = [];
  private stiltStriders: StiltStriderState[] = [];
  private duneBelts: DuneBeltSpec[] = [];
  private cachedMinimapDuneBelts: Array<{ x: number; z: number; yaw: number }> = [];
  private playerGliding = false;
  private playerGlideElapsedSec = 0;
  private playerGlideTakeoffY = 0;
  private biotaThreatsScratch: Array<{ x: number; z: number; radius: number }> = [];

  // WoW Camera Orbit & Target Lock State
  private cameraInspecting = false;
  private orbitAutoReturnTimer = 0;
  private camYaw = 0;
  private camPolar = 0.34;
  private camDistance = 12.2;
  private isLeftMouseDown = false;
  private isRightMouseDown = false;
  private pointerDownClient = { x: 0, y: 0 };
  private rmbDownClient = { x: 0, y: 0 };
  private lastPointerClient = { x: 0, y: 0 };
  private rmbDownTimeMs = 0;
  private currentTarget: THREE.Object3D | null = null;
  private controlsActive = true;
  private externalInputState: EngineInputState = {};
  private probeCamTarget: THREE.Vector3 | null = null;

  // Pooled Particle Ring Buffer (InstancedMesh soft radial dust puffs)
  private particleCount = 240;
  private particleMesh: THREE.InstancedMesh;
  private particlePool: PooledParticle[] = [];
  private particleCursor = 0;
  private particleHasActive = false;
  private particleColorsDirty = false;

  // Unified Input State & Stepped Speed Cruise (Scenario §3.2/§3.3)
  private keysHeld = new Set<string>();
  private mouseHeld = new Set<number>();
  private cursorMoveActive = false;
  private touchSteer = 0; // -1..1
  private touchThrottle = 0; // -1..1
  private touchDrift = false;
  private targetSpeedStep = 0; // 0..8
  private throttleHoldAccum = 0;
  private brakeHoldAccum = 0;

  // Adaptive 60-Frame Dynamic Resolution & Draw Distance Scaling
  private renderProfile: GraphicsRenderProfile;
  private drsState: DrsAdaptiveState = createDrsAdaptiveState();
  private adaptiveDpr = 1.0;
  private currentFogFar = FOG_END;
  private currentShaderQuality: 0 | 1 | 2 = 2;
  private drsAllowComposer = false;

  // Personal Best Ghost Telemetry & Stage 15 Beat
  private bestGhostFrames: GhostSample[] = [];
  private recordedGhostFrames: GhostSample[] = [];
  private ghostRecordTimer = 0;
  private ghostMesh: THREE.Group | null = null;
  private hudStaticTimer = 0;
  private stage15StaticTriggered = false;

  constructor(
    container: HTMLElement,
    audio: AudioEngine,
    bindings: ControlBindings,
    graphics: GraphicsLevel,
    callbacks: RaceEngineCallbacks,
  ) {
    this.container = container;
    this.audio = audio;
    this.bindings = bindings;
    this.graphics = graphics;
    this.callbacks = callbacks;
    this.vehiclePool = createVehicleGeometryPool(true);

    this.isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    this.renderProfile = resolveGraphicsRenderProfile(
      graphics,
      window.devicePixelRatio || 1,
      this.isSoftwareGl,
    );
    this.adaptiveDpr = this.renderProfile.basePixelRatio;
    this.currentShaderQuality = this.renderProfile.defaultShaderQuality;
    this.drsAllowComposer = this.renderProfile.useComposer;

    this.renderer = new THREE.WebGLRenderer({
      antialias: this.renderProfile.antialias,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: this.isSoftwareGl,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.8;
    this.renderer.setPixelRatio(this.adaptiveDpr);
    this.renderer.setSize(container.clientWidth || 1280, container.clientHeight || 720);
    this.renderer.shadowMap.enabled = this.renderProfile.shadowsEnabled;
    this.renderer.shadowMap.type =
      this.renderProfile.shadowType === 'basic' ? THREE.BasicShadowMap : THREE.PCFShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090b12);
    this.scene.fog = new THREE.Fog(0x090b12, 1800, FOG_END);

    // Mandatory RoomEnvironment IBL calibrated to prevent whiteout glare
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    this.scene.environmentIntensity = 0.24;
    roomEnv.dispose();
    pmrem.dispose();

    const w = container.clientWidth || 1280;
    const h = container.clientHeight || 720;
    this.camera = new THREE.PerspectiveCamera(58, w / h, 0.25, 12500);
    this.camera.position.set(5.5, 3.1, 6.2);
    this.rearCamera = new THREE.PerspectiveCamera(74, 166 / 76, 0.3, 4200);
    this.skyCamera = new THREE.PerspectiveCamera(76, 166 / 76, 0.3, 9500);

    // 3-Point Warm/Cool Lighting Rig (calibrated so shaded sides remain readable blue-grey, never pitch black)
    this.hemiLight = new THREE.HemisphereLight(0x6382b8, 0x261d14, 0.44);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffe1b0, 0.92);
    this.keyLight.position.set(42, 54, -68);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 260;
    const d = 95;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.025;
    this.applyShadowProfile(this.renderProfile);
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    this.rimLight = new THREE.DirectionalLight(0x38bdf8, 0.24);
    this.rimLight.position.set(-22, 16, -26);
    this.scene.add(this.rimLight);

    // OrbitControls configured for WoW-style wheel zoom + custom LMB/RMB drag spherical orbit
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.08;
    this.controls.enableRotate = false;
    this.controls.enablePan = false;
    this.controls.enableZoom = true;
    this.controls.minDistance = 4.5;
    this.controls.maxDistance = 32;
    this.controls.minPolarAngle = 0.14;
    this.controls.maxPolarAngle = Math.PI * 0.47;

    // Pooled InstancedMesh Soft Radial Dust / Plume Ring Buffer (zero cubes/boxes)
    const puffCanvas = document.createElement('canvas');
    puffCanvas.width = 64;
    puffCanvas.height = 64;
    const pCtx = puffCanvas.getContext('2d');
    if (pCtx) {
      const grad = pCtx.createRadialGradient(32, 32, 3, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,255,255,0.92)');
      grad.addColorStop(0.42, 'rgba(255,255,255,0.48)');
      grad.addColorStop(0.75, 'rgba(255,255,255,0.14)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 64, 64);
    }
    this.dustPuffTexture = new THREE.CanvasTexture(puffCanvas);
    this.dustPuffTexture.colorSpace = THREE.SRGBColorSpace;
    const pGeo = new THREE.PlaneGeometry(1.15, 1.15);
    const pMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this.dustPuffTexture,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      alphaTest: 0.01,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, this.particleCount);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.frustumCulled = false;
    this.scene.add(this.particleMesh);
    for (let i = 0; i < this.particleCount; i++) {
      this.particlePool.push({
        active: false,
        x: 0,
        y: -999,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
        scale: 0,
        color: new THREE.Color(0xffffff),
      });
      _mat4.makeTranslation(0, -999, 0);
      this.particleMesh.setMatrixAt(i, _mat4);
      this.particleMesh.setColorAt(i, this.particlePool[i].color);
    }
    this.particleMesh.instanceMatrix.needsUpdate = true;

    this.setupPostProcessing();
    // Opaque title composition: don't allocate a hidden stage or submit its draw calls.
    this.bindEvents();
    this.startLoop();
  }

  private applyShowcaseCamera(): void {
    const p = this.playerRacer;
    if (!p) return;
    const w = this.container.clientWidth || window.innerWidth || 1280;
    const sweep = Math.sin(this.elapsedSec * 0.24) * 0.36 + this.cursorNdcX * 0.16;
    const camYaw = p.yaw + sweep;
    const cFx = Math.sin(camYaw);
    const cFz = Math.cos(camYaw);
    const lookFx = Math.sin(p.yaw);
    const lookFz = Math.cos(p.yaw);
    const sideShift = w >= 768 ? 0.55 : 0;
    const rightX = lookFz;
    const rightZ = -lookFx;
    const dist = 8.9 + Math.sin(this.elapsedSec * 0.35) * 0.9;
    const height = 2.95 + Math.cos(this.elapsedSec * 0.28) * 0.35 - this.cursorNdcY * 0.25;

    this.camera.position.set(
      p.x - cFx * dist + rightX * sideShift,
      p.y + height,
      p.z - cFz * dist + rightZ * sideShift,
    );
    this.controls.target.set(
      p.x + lookFx * 9.5 + rightX * (sideShift * 0.25),
      p.y + 1.2,
      p.z + lookFz * 9.5 + rightZ * (sideShift * 0.25),
    );
    this.controls.enabled = false;
    this.camera.lookAt(this.controls.target);
    this.keyLight.position.set(p.x + 42, p.y + 54, p.z - 68);
    this.keyLight.target.position.set(p.x, p.y, p.z);
    this.keyLight.target.updateMatrixWorld();
  }

  private applyShadowProfile(profile: GraphicsRenderProfile): void {
    const nextType =
      profile.shadowType === 'basic' ? THREE.BasicShadowMap : THREE.PCFShadowMap;
    const sizeChanged =
      this.keyLight.shadow.mapSize.x !== profile.shadowMapSize ||
      this.keyLight.shadow.mapSize.y !== profile.shadowMapSize;
    const typeChanged = this.renderer.shadowMap.type !== nextType;

    this.renderer.shadowMap.enabled = profile.shadowsEnabled;
    this.renderer.shadowMap.type = nextType;
    this.keyLight.castShadow = profile.shadowsEnabled;

    if (!profile.shadowsEnabled || sizeChanged || typeChanged) {
      if (this.keyLight.shadow.map) {
        this.keyLight.shadow.map.dispose();
        this.keyLight.shadow.map = null;
      }
      this.keyLight.shadow.mapSize.set(profile.shadowMapSize, profile.shadowMapSize);
    }
    this.renderer.shadowMap.needsUpdate = true;
  }

  private applyDrawDistanceAndFog(cameraFar: number, fogFar: number): void {
    this.currentFogFar = fogFar;
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.far = fogFar;
    }
    if (Math.abs(this.camera.far - cameraFar) > 1) {
      this.camera.far = cameraFar;
      this.camera.updateProjectionMatrix();
    }
    const rearFar = Math.min(4200, Math.round(cameraFar * 0.55));
    if (Math.abs(this.rearCamera.far - rearFar) > 1) {
      this.rearCamera.far = rearFar;
      this.rearCamera.updateProjectionMatrix();
    }
    const skyFar = Math.min(9500, Math.round(cameraFar * 0.85));
    if (Math.abs(this.skyCamera.far - skyFar) > 1) {
      this.skyCamera.far = skyFar;
      this.skyCamera.updateProjectionMatrix();
    }
  }

  private setupPostProcessing(): void {
    if (this.isSoftwareGl || !this.renderProfile.useComposer) {
      return;
    }
    if (this.composer) {
      this.composer.setPixelRatio(this.adaptiveDpr);
      return;
    }
    const fx = createArchPostFX(
      this.renderer,
      this.scene,
      this.camera,
      this.adaptiveDpr,
      this.container.clientWidth || 1280,
      this.container.clientHeight || 720,
    );
    this.composer = fx.composer;
    this.gradePass = fx.grade;
    this.bloomPass = fx.bloom;
    this.applyGradeUniforms(0, 0);
  }

  /**
   * Drives the cinematic lens pass. Uniform writes only — safe to call from the
   * hot render path without allocating Vector3/Matrix4/Color objects.
   */
  private applyGradeUniforms(speedNorm: number, impact: number): void {
    const grade = this.gradePass;
    if (!grade) return;
    // Reduced-effects users get a calm, static lens: no velocity smear, no
    // impact fringing — the grade itself (tone, grain, vignette) stays.
    const motion = this.reducedEffects ? 0 : speedNorm;
    grade.uniforms['uTime'].value = this.elapsedSec;
    grade.uniforms['uSpeed'].value = motion;
    grade.uniforms['uImpact'].value = this.reducedEffects ? 0 : impact;
    if (this.bloomPass) {
      // Whisper veins, beacons and engine glow stay lit while broad daylight
      // surfaces (salt flats, sunlit sandstone) are held below the threshold.
      this.bloomPass.strength = 0.34 + Math.min(0.30, speedNorm * 0.26);
    }
  }

  public syncExternalState(opts: {
    isMobile?: boolean;
    inputMode?: 'keyboard' | 'touch';
    reducedEffects?: boolean;
  }): void {
    if (typeof opts.isMobile === 'boolean') {
      this.isMobileMode = opts.isMobile;
    }
    if (typeof opts.reducedEffects === 'boolean') {
      this.reducedEffects = opts.reducedEffects;
      if (opts.reducedEffects) {
        this.cameraTrauma = 0;
      }
    }
    if (this.mode === 'showcase') {
      this.applyShowcaseCamera();
    }
  }

  public setAuxViewports(
    mirror: AuxCameraViewportRect | null,
    sky: AuxCameraViewportRect | null,
  ): void {
    this.auxMirrorViewport = mirror && mirror.width > 4 && mirror.height > 4 ? mirror : null;
    this.auxSkyViewport = sky && sky.width > 4 && sky.height > 4 ? sky : null;
    if (this.auxMirrorViewport) {
      this.rearCamera.aspect = this.auxMirrorViewport.width / this.auxMirrorViewport.height;
      this.rearCamera.updateProjectionMatrix();
    }
    if (this.auxSkyViewport) {
      this.skyCamera.aspect = this.auxSkyViewport.width / this.auxSkyViewport.height;
      this.skyCamera.updateProjectionMatrix();
    }
  }

  private updateAuxiliaryCameras(): void {
    const p = this.playerRacer;
    if (!p) return;
    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);

    // Rearview mirror camera looking directly backwards along track behind player
    this.rearCamera.position.set(p.x - fx * 0.9, p.y + 2.4, p.z - fz * 0.9);
    this.rearCamera.lookAt(p.x - fx * 120, p.y + 3.2, p.z - fz * 120);

    // Sky-watch camera pitched ~39 deg upward to spot sky predators, whales, aurora & colossi
    this.skyCamera.position.set(p.x + fx * 0.6, p.y + 2.55, p.z + fz * 0.6);
    this.skyCamera.lookAt(p.x + fx * 100, p.y + 2.55 + 81, p.z + fz * 100);
  }

  public setGraphicsLevel(level: GraphicsLevel): void {
    if (this.graphics === level && document.body.dataset.graphics === level) {
      return;
    }
    this.graphics = level;
    document.body.dataset.graphics = level;
    this.renderProfile = resolveGraphicsRenderProfile(
      level,
      window.devicePixelRatio || 1,
      this.isSoftwareGl,
    );
    resetDrsAdaptiveState(this.drsState);
    this.applyShadowProfile(this.renderProfile);
    this.adaptiveDpr = this.renderProfile.basePixelRatio;
    this.currentShaderQuality = this.renderProfile.defaultShaderQuality;
    this.drsAllowComposer = this.renderProfile.useComposer;
    if (this.terrainBuilt) {
      this.terrainBuilt.terrainUniforms.uShaderQuality.value = this.currentShaderQuality;
    }
    this.renderer.setPixelRatio(this.adaptiveDpr);
    if (this.renderProfile.useComposer && !this.composer) {
      this.setupPostProcessing();
    } else if (this.composer) {
      this.composer.setPixelRatio(this.adaptiveDpr);
      this.composer.setSize(
        this.container.clientWidth || window.innerWidth || 1280,
        this.container.clientHeight || window.innerHeight || 720,
      );
    }
    const denseFog = Boolean(this.activeStage?.denseFog);
    const baseDist = resolveDrsDrawDistances(0, denseFog);
    this.applyDrawDistanceAndFog(baseDist.cameraFar, baseDist.fogFar);
    this.applyHeadlampIntensity();
    // Rebuild active showcase if needed for instance density
    if (this.mode === 'showcase' && this.terrainBuilt) {
      this.setupShowcaseScene();
    }
  }

  private applyHeadlampIntensity(): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage) return;
    const darkBiome =
      this.activeStage.biome === 'storm' ||
      this.activeStage.biome === 'needle' ||
      this.activeStage.biome === 'epicenter';
    const isLow = this.graphics === 'low';
    const active = darkBiome && !isLow;
    if (p.rig.headlightSpot) {
      p.rig.headlightSpot.intensity = active ? 0.85 : 0;
    }
    if (p.rig.headlightCones) {
      for (const cone of p.rig.headlightCones) {
        cone.visible = active;
        const mat = cone.material as THREE.MeshBasicMaterial;
        mat.opacity = active ? 0.032 : 0;
      }
    }
  }

  public setDifficulty(diff: DifficultyLevel): void {
    this.difficulty = diff;
  }

  public setBindings(bindings: ControlBindings): void {
    this.bindings = bindings;
  }

  public clearAllInputs(): void {
    this.keysHeld.clear();
    this.mouseHeld.clear();
    this.isLeftMouseDown = false;
    this.isRightMouseDown = false;
    this.cursorMoveActive = false;
    this.externalInputState = {};
    this.touchSteer = 0;
    this.touchThrottle = 0;
    this.touchDrift = false;
    this.throttleHoldAccum = 0;
    this.brakeHoldAccum = 0;
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.audio.updateEngineHum(false, 0);
      this.clearAllInputs();
    }
  }

  public setInputState(keys: EngineInputState): void {
    const prevHop = Boolean(this.externalInputState.hop);
    const prevAbility = Boolean(this.externalInputState.ability);
    const prevBackflip = Boolean(this.externalInputState.backflip);
    const prevRepel = Boolean(this.externalInputState.repel);
    this.externalInputState = { ...keys };
    if (this.mode === 'race' && !this.paused && !this.raceFinished && this.controlsActive) {
      if (keys.hop && !prevHop) this.performHop();
      if (keys.ability && !prevAbility) this.performDash();
      if (keys.backflip && !prevBackflip) this.performBackflip();
      if (keys.repel && !prevRepel) this.performRepel();
    }
  }

  public setTarget(target: THREE.Object3D | null): void {
    this.currentTarget = target;
  }

  public setControlsActive(active: boolean): void {
    this.controlsActive = active;
    if (!active) {
      this.clearAllInputs();
    }
    if (this.controls) {
      this.controls.enabled = active && this.mode === 'race';
    }
  }

  public setTouchSteer(steer: number): void {
    this.touchSteer = steer;
  }

  public setTouchThrottle(throttle: number): void {
    this.touchThrottle = throttle;
  }

  public setTouchDrift(drift: boolean): void {
    this.touchDrift = drift;
  }

  public triggerTouchHop(): void {
    if (this.mode === 'race' && !this.paused) this.performHop();
  }

  public triggerTouchAbility(): void {
    if (this.mode === 'race' && !this.paused) this.performDash();
  }

  public triggerBackflip(): void {
    if (this.mode === 'race' && !this.paused && !this.raceFinished) this.performBackflip();
  }

  public triggerRepel(): void {
    if (this.mode === 'race' && !this.paused && !this.raceFinished) this.performRepel();
  }

  public setTouchGlide(active: boolean): void {
    this.manualGlideHeld = active;
  }

  public toggleGlide(): void {
    if (this.mode === 'race' && !this.paused && !this.raceFinished) {
      this.manualGlideToggled = !this.manualGlideToggled;
      if (this.manualGlideToggled && this.glideFuelSec > 0.6 && this.playerRacer) {
        this.playerRacer.vy = Math.max(this.playerRacer.vy, 6.5);
      }
      this.emitHudSnapshot();
    }
  }

  public resetCamera(): void {
    this.cameraInspecting = false;
    this.orbitAutoReturnTimer = 0;
    if (this.playerRacer) {
      this.camYaw = this.playerRacer.yaw;
      this.camPolar = 0.34;
      this.camDistance = 12.2;
    }
    if (this.mode === 'showcase') {
      this.applyShowcaseCamera();
    }
  }

  public toggleRadar(): void {
    this.radarActive = !this.radarActive;
    this.audio.playUiClick(this.radarActive ? 1.25 : 0.85);
    this.emitHudSnapshot();
  }

  public updateShowcaseTraits(traits: MutationId[]): void {
    this.showcaseTraits = traits;
  }

  private getOrCreateTextureSet(biome: BiomeId): ProceduralTextureSet {
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    if (!this.sharedTextures) {
      this.sharedTextures = createSharedProceduralTextures(maxAniso);
    }
    let biomeTex = this.biomeTextureCache.get(biome);
    if (biomeTex) {
      // Refresh LRU insertion order
      this.biomeTextureCache.delete(biome);
      this.biomeTextureCache.set(biome, biomeTex);
    } else {
      if (this.biomeTextureCache.size >= 2) {
        const oldestKey = this.biomeTextureCache.keys().next().value;
        if (oldestKey !== undefined) {
          const oldestTex = this.biomeTextureCache.get(oldestKey);
          this.biomeTextureCache.delete(oldestKey);
          if (oldestTex) disposeBiomeTerrainTextures(oldestTex);
        }
      }
      biomeTex = createBiomeTerrainTextures(biome, maxAniso);
      this.biomeTextureCache.set(biome, biomeTex);
    }
    return {
      ...biomeTex,
      ...this.sharedTextures,
    };
  }

  public enterShowcaseMode(traits: MutationId[], title=false): void {
    this.stagePrepToken++;
    this.stagePreparing = false;
    this.mode = 'showcase';
    this.paused = false;
    this.showcaseTraits = traits;
    this.audio.updateEngineHum(false, 0);
    if(title){this.cleanupShowcaseScene();this.controls.enabled=false;return;}
    this.setupShowcaseScene();
    this.applyShowcaseCamera();
    this.controls.enabled = false;
    this.render();
  }

  private cleanupShowcaseScene(): void {
    this.cleanupRaceScene();
    this.activeStage = null;
  }

  private positionShowcasePack(startIdx = 5): void {
    if (this.sampledPoints.length < 30 || this.racers.length === 0) return;
    const safeIdx = Math.min(this.sampledPoints.length - 4, Math.max(4, startIdx));
    const startPt = this.sampledPoints[safeIdx];
    const nextPt = this.sampledPoints[Math.min(this.sampledPoints.length - 1, safeIdx + 1)];
    const tx = nextPt.x - startPt.x;
    const tz = nextPt.z - startPt.z;
    const len = Math.hypot(tx, tz) || 1;
    const fx = tx / len;
    const fz = tz / len;
    const nx = -fz;
    const nz = fx;
    const startYaw = Math.atan2(fx, fz);
    const initProgress = safeIdx / Math.max(1, this.sampledPoints.length - 1);

    const offsets = [
      { fwd: 28, lat: -3.8, spd: 46 },
      { fwd: 18, lat: 4.4, spd: 47 },
      { fwd: 10, lat: -1.6, spd: 45 },
      { fwd: 0, lat: 0.4, spd: 46 },
    ];
    let npcCursor = 0;
    for (const r of this.racers) {
      const slot = r.isPlayer ? offsets[3] : offsets[npcCursor++ % 3];
      r.x = startPt.x + fx * slot.fwd + nx * slot.lat;
      r.z = startPt.z + fz * slot.fwd + nz * slot.lat;
      const pushRes = resolveShowcasePackColliderPush({
        px: r.x,
        py: startPt.y,
        pz: r.z,
        colliders: this.worldColliders,
        playerRadius: 2.6,
      });
      r.x = pushRes.nextX;
      r.z = pushRes.nextZ;
      const terrainY = this.activeStage
        ? sampleRenderedTerrainElevation(
            r.x,
            r.z,
            this.sampledPoints,
            this.activeStage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height
        : startPt.y;
      r.y = Math.max(
        terrainY + 0.85,
        computeHoverRestY(terrainY, slot.spd, this.elapsedSec, r.isPlayer ? 0 : 1.1),
      );
      r.vy = 0;
      r.yaw = startYaw;
      r.speed = slot.spd;
      r.lateralVel = 0;
      r.hintIndex = safeIdx;
      r.progress = initProgress;
      r.lastProgress = initProgress;
      r.totalProgress = initProgress;
      r.rig.root.rotation.order = 'YXZ';
      r.rig.root.position.set(r.x, r.y, r.z);
      r.rig.root.rotation.set(0, r.yaw, 0);
      r.rig.shadowPlane.position.y = terrainY - r.y + 0.05;
    }
    this.activeGateIndex = 0;
    this.terrainBuilt?.setActiveGate(0);
  }

  private setupShowcaseScene(): void {
    this.cleanupShowcaseScene();

    const showcaseStage = getStageById('1_1', 0);
    this.activeStage = showcaseStage;
    this.isCircuitClosed = false;
    this.currentMaxSpeed = AVG_SPEED_MPS;
    this.obstacleCooldowns.clear();

    this.terrainTextures = this.getOrCreateTextureSet(showcaseStage.biome);

    const seed = computeStageObstacleSeed(showcaseStage.stageNumber, 1);
    if (!this.showcaseBlueprintCache) {
      const route = getOrGenerateStageRouteBlueprint(
        seed,
        showcaseStage.biome,
        showcaseStage.stageNumber,
        1,
      );
      const massiveObstacles = route.obstacles.filter((o) => o.obstacleClass === 'massive');
      const worldColliders = buildWorldColliders({
        gates: route.gates,
        decor: route.decor,
        landmarks: route.landmarks,
        horizonSilhouettes: route.horizonSilhouettes,
        obstacles: route.obstacles,
        ravines: route.ravines,
        alienLayer: route.alienLayer,
      });
      const spatialIndex = buildRouteSpatialIndex(route.sampledPoints, 260);
      const colossiSpecs = [...route.landmarks, ...route.horizonSilhouettes]
        .filter((l) => l.height >= COLOSSUS_MIN_M)
        .map((l) => ({
          x: l.x,
          z: l.z,
          height: l.height,
          radius: Math.max(42, l.height * 0.24),
        }));
      const patches = generateRadiationPatches(
        route.sampledPoints,
        seed,
        showcaseStage.intensity,
        false,
        colossiSpecs,
      );
      const vents = generateResonanceVents(route.sampledPoints, seed, false);
      const beacons = generateMemoryBeacons(
        route.sampledPoints,
        seed,
        showcaseStage.stageNumber,
        false,
      );
      this.showcaseBlueprintCache = {
        route,
        massiveObstacles,
        worldColliders,
        spatialIndex,
        colossiSpecs,
        patches,
        vents,
        beacons,
      };
    }

    const bp = this.showcaseBlueprintCache;
    const route = bp.route;
    this.sampledPoints = route.sampledPoints;
    this.cumulativeMeters = route.cumulativeMeters;
    this.totalRouteMeters = route.totalMeters;
    this.routeSegments = route.segments;
    this.routeCheckpoints = route.checkpoints;
    this.routeGates = route.gates;
    this.updateSegmentGateTotals();
    this.resetHudSnapshotCaches();
    this.routeObstacles = route.obstacles;
    this.massiveRouteObstacles = bp.massiveObstacles;
    this.routeDecor = route.decor;
    this.routeRavines = route.ravines;
    this.birdFlocks = route.birdFlocks;
    this.bigAnimals = route.bigAnimals;
    this.stiltStriders = route.stiltStriders;
    this.duneBelts = route.duneBelts;
    this.alienLayer = route.alienLayer;
    this.sailerSlowSec = 0;
    this.alienPartsCollected = 0;
    this.alienRadioCooldown = 0;
    this.worldColliders = bp.worldColliders;
    this.crushedFlowerIds.clear();
    this.activeGateIndex = 0;
    this.routeSpatialIndex = bp.spatialIndex;
    this.colossiSpecs = bp.colossiSpecs;

    this.patches = bp.patches;
    this.vents = bp.vents;
    this.forkZone = null;
    this.weatherFronts = generateWeatherFronts(this.sampledPoints, seed, false);
    this.beacons = bp.beacons;

    this.terrainBuilt = buildOpenTerrainEnvironment({
      scene: this.scene,
      biome: showcaseStage.biome,
      sampledPoints: this.sampledPoints,
      cumulativeMeters: this.cumulativeMeters,
      segments: this.routeSegments,
      gates: this.routeGates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      obstacles: this.routeObstacles,
      ravines: this.routeRavines,
      bigAnimals: this.bigAnimals,
      stiltStriders: this.stiltStriders,
      duneBelts: this.duneBelts,
      alienLayer: this.alienLayer,
      checkpoints: this.routeCheckpoints,
      patches: this.patches,
      vents: this.vents,
      beacons: this.beacons,
      forkZone: null,
      weatherFronts: this.weatherFronts,
      textures: this.terrainTextures,
      graphics: this.graphics,
      isSoftwareGl: this.isSoftwareGl,
      denseFog: false,
      orderDrones: false,
    });

    const s0 = this.sampledPoints[18] ?? { x: 0, y: 0, z: 0 };
    const s1 = this.sampledPoints[19] ?? { x: 0, y: 0, z: 20 };
    const sLen = Math.hypot(s1.x - s0.x, s1.z - s0.z) || 1;
    this.whirlwinds = createSaltWhirlwinds(
      showcaseStage.biome,
      s0.x,
      s0.z,
      (s1.x - s0.x) / sLen,
      (s1.z - s0.z) / sLen,
      seed,
    );
    this.cloudShadows = createCloudShadowPatches(s0.x, s0.z, seed, 4);
    this.faunaHerds = createFaunaHerds(this.sampledPoints, seed, 2);
    this.faunaTriggeredSegments.clear();

    this.racers = [];
    const castOppIds = showcaseStage.opponents.slice(0, 3);
    for (let i = 0; i < castOppIds.length; i++) {
      const oppId = castOppIds[i];
      const char = CHARACTERS[oppId];
      const rig = createVehicleMesh(oppId, this.terrainTextures, this.isSoftwareGl, this.vehiclePool);
      const latentOrgans=[NPC_MUTATION_TABLE[oppId].primary];
      applyMutationVisualsToRig(rig,latentOrgans,0);
      this.scene.add(rig.root);
      this.racers.push({
        latentOrgans,
        id: oppId,
        isPlayer: false,
        x: 0,
        y: 0,
        vy: 0,
        z: 0,
        yaw: 0,
        speed: 45,
        lateralVel: 0,
        massKg: char.massKg,
        lap: 1,
        passedHalfway: false,
        progress: 0,
        totalProgress: 0,
        lastProgress: 0,
        skill: 0.96 + i * 0.03,
        lateralTarget: i === 0 ? -3.8 : i === 1 ? 4.4 : -1.5,
        incidentCooldown: 12 + i * 5,
        dashCooldownSec: 12 + i * 6,
        dashActiveSec: 0,
        squashScaleY: 1,
        squashScaleXZ: 1,
        hintIndex: 22,
        rig,
      });
    }

    const heroChar = CHARACTERS.taka;
    const heroRig = createVehicleMesh('taka', this.terrainTextures, this.isSoftwareGl, this.vehiclePool);
    this.scene.add(heroRig.root);
    const heroEntity: RacerEntity = {
      id: 'player',
      isPlayer: true,
      x: 0,
      y: 0,
      vy: 0,
      z: 0,
      yaw: 0,
      speed: 46,
      lateralVel: 0,
      massKg: heroChar.massKg,
      lap: 1,
      passedHalfway: false,
      progress: 0,
      totalProgress: 0,
      lastProgress: 0,
      skill: 1.0,
      lateralTarget: 0.4,
      incidentCooldown: 99,
      squashScaleY: 1,
      squashScaleXZ: 1,
      hintIndex: 22,
      rig: heroRig,
    };
    this.racers.push(heroEntity);
    this.playerRacer = heroEntity;

    this.positionShowcasePack(5);

    this.renderer.toneMappingExposure = 0.9;
    this.scene.environmentIntensity = 0.14;
    this.hemiLight.color.setHex(0xf0f9ff);
    this.hemiLight.groundColor.setHex(0x685244);
    this.hemiLight.intensity = 0.62;
    this.keyLight.color.setHex(0xffd49e);
    this.keyLight.intensity = 1.5;
    this.rimLight.color.setHex(0xffb669);
    this.rimLight.intensity = 0.28;
    this.controls.enabled = false;
  }

  private waitNextFrame(): Promise<void> {
    return new Promise((resolve) => {
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => resolve());
      } else {
        setTimeout(resolve, 16);
      }
    });
  }

  private computeWorldSignature(stage: StageConfig, seasonNumber: number): string {
    return `${stage.id}:${seasonNumber}:${stage.biome}:${this.graphics}:${Boolean(stage.denseFog)}:${Boolean(stage.orderDrones)}`;
  }

  private cleanupRacersForFastRestart(): void {
    this.phenomena?.dispose();this.phenomena=null;this.flipAt=this.escapeUntil=this.breachAt=this.lastPulse=this.stunUntil=-100;
    this.biota?.dispose();this.biota=null;
    const disposedGeos = new Set<THREE.BufferGeometry>();
    const disposedMats = new Set<THREE.Material>();
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      this.scene.remove(r.rig.root);
      r.rig.root.traverse((obj) => {
        if ((obj as THREE.InstancedMesh).isInstancedMesh) {
          (obj as THREE.InstancedMesh).dispose();
        }
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          if (m.geometry && !m.geometry.userData?.sharedPool && !disposedGeos.has(m.geometry)) {
            disposedGeos.add(m.geometry);
            m.geometry.dispose();
          }
          if (Array.isArray(m.material)) {
            for (let mi = 0; mi < m.material.length; mi++) {
              const mat = m.material[mi];
              if (mat && !disposedMats.has(mat)) {
                disposedMats.add(mat);
                mat.dispose();
              }
            }
          } else if (m.material && !disposedMats.has(m.material)) {
            disposedMats.add(m.material);
            m.material.dispose();
          }
        }
      });
      r.rig.headlightSpot?.shadow?.map?.dispose();
      r.rig.headlightSpot?.dispose();
    }
    this.racers = [];
    this.playerRacer = null;
    if (this.ghostMesh) {
      this.scene.remove(this.ghostMesh);
      this.ghostMesh.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          if (m.geometry && !disposedGeos.has(m.geometry)) {
            disposedGeos.add(m.geometry);
            m.geometry.dispose();
          }
          if (Array.isArray(m.material)) {
            for (let mi = 0; mi < m.material.length; mi++) {
              const mat = m.material[mi];
              if (mat && !disposedMats.has(mat)) {
                disposedMats.add(mat);
                mat.dispose();
              }
            }
          } else if (m.material && !disposedMats.has(m.material)) {
            disposedMats.add(m.material);
            m.material.dispose();
          }
        }
      });
      this.ghostMesh = null;
    }
    for (let i = 0; i < this.particlePool.length; i++) {
      this.particlePool[i].active = false;
    }
    this.particleHasActive = false;
    this.particleColorsDirty = false;
    this.particleMesh.visible = false;
    this.duelColorMask.fill(-1);
    this.fovKickDeg = 0;
    this.hitstopSec = 0;
    this.cameraTrauma = 0;
  }

  public startRace(params: {
    stage: StageConfig;
    seasonNumber?: number;
    modules: UpgradeModules;
    permanentTraits: MutationId[];
    difficulty: DifficultyLevel;
    bestRunGhost?: GhostSample[];
  }): void {
    this.stagePrepToken++;
    this.stagePreparing = true;
    const seasonNum = Math.max(1, params.seasonNumber ?? 1);
    const nextSig = this.computeWorldSignature(params.stage, seasonNum);
    this.callbacks.onStageLoadProgress?.(0.12, 'textures');
    const prep = this.prepareRaceSetup(params);
    this.callbacks.onStageLoadProgress?.(0.4, 'route');
    this.prepareRaceWorld(params, prep);
    this.terrainWorldSignature = nextSig;
    this.callbacks.onStageLoadProgress?.(0.75, 'terrain');
    this.prepareRaceEntities(params, prep);
    this.stagePreparing = false;
    this.callbacks.onStageLoadProgress?.(1, 'ready');
    this.emitHudSnapshot();
    this.render();
  }

  public async startRaceAsync(params: {
    stage: StageConfig;
    seasonNumber?: number;
    modules: UpgradeModules;
    permanentTraits: MutationId[];
    difficulty: DifficultyLevel;
    bestRunGhost?: GhostSample[];
  }): Promise<void> {
    const token = ++this.stagePrepToken;
    this.stagePreparing = true;
    const seasonNum = Math.max(1, params.seasonNumber ?? 1);
    const nextSig = this.computeWorldSignature(params.stage, seasonNum);

    if (
      this.mode === 'race' &&
      this.terrainBuilt &&
      this.terrainWorldSignature === nextSig
    ) {
      this.callbacks.onStageLoadProgress?.(0.35, 'route');
      this.cleanupRacersForFastRestart();
      const prep = this.prepareRaceSetup(params, true, true);
      this.terrainBuilt.resetDynamicVisuals(this.beacons);
      this.resetDynamicStageEntities(prep.seed, params.stage.biome);
      this.callbacks.onStageLoadProgress?.(0.88, 'racers');
      this.prepareRaceEntities(params, prep, false);
      this.stagePreparing = false;
      this.callbacks.onStageLoadProgress?.(1, 'ready');
      this.emitHudSnapshot();
      this.render();
      return;
    }

    this.mode = 'race';
    this.callbacks.onStageLoadProgress?.(0.12, 'textures');
    this.cleanupShowcaseScene();
    await this.waitNextFrame();
    if (this.disposed || token !== this.stagePrepToken) return;

    const biomeTextures = this.getOrCreateTextureSet(params.stage.biome);
    this.terrainTextures = biomeTextures;
    this.callbacks.onStageLoadProgress?.(0.24, 'textures');
    await this.waitNextFrame();
    if (this.disposed || token !== this.stagePrepToken) return;

    const prep = this.prepareRaceSetup(params, true);
    this.callbacks.onStageLoadProgress?.(0.4, 'route');
    await this.waitNextFrame();
    if (this.disposed || token !== this.stagePrepToken) return;

    const prebuilt = await prebuildTerrainTilesAsync({
      biome: params.stage.biome,
      sampledPoints: this.sampledPoints,
      ravines: this.routeRavines,
      deepRavines: this.routeDeepRavines,
      duneBelts: this.duneBelts,
      textures: biomeTextures,
      graphics: this.graphics,
      isSoftwareGl: this.isSoftwareGl,
      denseFog: params.stage.denseFog,
      onProgress: (fraction) => {
        if (!this.disposed && token === this.stagePrepToken) {
          this.callbacks.onStageLoadProgress?.(0.4 + fraction * 0.34, 'terrain');
        }
      },
      shouldAbort: () => this.disposed || token !== this.stagePrepToken,
    });
    if (this.disposed || token !== this.stagePrepToken) return;

    this.prepareRaceWorld(params, prep, prebuilt ?? undefined);
    this.terrainWorldSignature = nextSig;
    this.callbacks.onStageLoadProgress?.(0.8, 'terrain');
    await this.waitNextFrame();
    if (this.disposed || token !== this.stagePrepToken) return;

    this.callbacks.onStageLoadProgress?.(0.88, 'racers');
    this.prepareRaceEntities(params, prep, false);
    if (this.disposed || token !== this.stagePrepToken) return;

    this.callbacks.onStageLoadProgress?.(0.94, 'shaders');
    await this.waitNextFrame();
    if (this.disposed || token !== this.stagePrepToken) return;
    if (!this.isSoftwareGl) {
      if (typeof this.renderer.compileAsync === 'function') {
        await this.renderer.compileAsync(this.scene, this.camera);
        if (this.disposed || token !== this.stagePrepToken) return;
      } else {
        this.renderer.compile(this.scene, this.camera);
      }
    }

    this.stagePreparing = false;
    this.callbacks.onStageLoadProgress?.(1, 'ready');
    this.emitHudSnapshot();
    this.render();
  }

  private prepareRaceSetup(
    params: {
      stage: StageConfig;
      seasonNumber?: number;
      modules: UpgradeModules;
      permanentTraits: MutationId[];
      difficulty: DifficultyLevel;
      bestRunGhost?: GhostSample[];
    },
    skipCleanup = false,
    reuseStaticRouteCache = false,
  ): { seed: number; route: ReturnType<typeof generateSegmentedStageRoute> } {
    if (!skipCleanup) {
      this.cleanupShowcaseScene();
    }
    const canReuseStatic =
      reuseStaticRouteCache && this.worldColliders.length > 0 && Boolean(this.routeSpatialIndex);

    this.bestGhostFrames = params.bestRunGhost ? [...params.bestRunGhost] : [];
    this.recordedGhostFrames = [];
    this.ghostRecordTimer = 0;
    this.hudStaticTimer = 0;
    this.stage15StaticTriggered = false;

    this.mode = 'race';
    this.paused = false;
    this.raceFinished = false;
    this.activeStage = params.stage;
    this.activeQuest = generateStageFieldQuest(params.stage.stageNumber, params.stage.intensity);
    this.modules = { ...params.modules };
    this.permanentTraits = [...params.permanentTraits];
    this.difficulty = params.difficulty;
    this.activeBuffs = [];
    this.sessionBoons = [];
    this.discoveredInRace.clear();
    this.subsystems = createPristineSubsystems();
    this.maxDurability = 100 + params.modules.armor * 10;
    this.durability = this.maxDurability;
    this.dose = 0;
    this.totalDose = 0;
    this.raceElapsedSec = 0;
    this.ventBoostCooldown = 0;
    this.beaconsCollected = 0;
    this.beaconRepBonus = 0;
    this.nearMissCount = 0;
    this.hopClears = 0;
    this.rampLaunches = 0;
    this.rivalRadioCooldown = 0;
    this.nearMissCooldowns.clear();
    this.collisionCooldowns.clear();
    this.obstacleCooldowns.clear();
    this.routeKm=getPlanetaryLegMeta(params.stage.stageNumber,params.stage.biome).distanceKm;
    this.isCircuitClosed = !isPointToPointStage(params.stage.id, params.stage.stageNumber);
    this.segmentRadioStage = 1;
    this.segmentEventDone = [false, false, false];
    this.lastCheckpointIndex = 0;
    this.recoveryTimer = 0;
    this.gateBlockedNoticeTimer = 0;
    this.mutationSweepTimer = 0;
    this.ramsCommitted = 0;
    this.ramReputationPenalty = 0;
    this.hitstopSec = 0;
    this.cameraTrauma = 0;
    this.fovKickDeg = 0;
    this.abilityCooldown = 0;
    this.abilitySurgeSec = 0;
    this.dashForm = 'dash_surge';
    this.dashBoostTargetMps = 0;
    this.airFlashUsedThisJump = false;
    this.acidWakeSec = 0;
    this.mutGrowthStartTimes.clear();
    this.whisperWaveTimerSec = 0;
    this.predatorFreezeSec = 0;
    this.geoglyphFlareSec = 0;
    this.scriptedFired = false;
    this.mutatedNpcRadioFired = false;
    this.mutatedOvertakeDramaFired = false;
    this.overtakeDramaTimerSec = 0;
    this.overtakeDramaTargetId = null;
    this.overtakeDramaTraits = [];
    this.lastMutationEvent = null;
    this.floatingEvents = [];
    this.damageLog = [];
    this.nextDamageLogId = 1;
    this.invulnTimerSec = 0;
    this.bitumenDamageAccum = 0;
    this.threatAudioCooldownSec = 0;
    this.lastIncomingThreats = [];
    this.fatalSourceId = null;
    this.fatalFromAngleRad = null;
    this.lastGeoSortX = Infinity;
    this.lastGeoSortZ = Infinity;
    this.lastColossusSortX = Infinity;
    this.lastColossusSortZ = Infinity;
    this.lastChunkCullX = Infinity;
    this.lastChunkCullZ = Infinity;
    this.lastChunkCullFogFar = -1;
    this.cachedNearGeo = [];
    this.cameraInspecting = false;
    this.orbitAutoReturnTimer = 0;
    this.probeCamTarget = null;
    this.controls.maxDistance = 32;
    this.targetSpeedStep = 0;
    resetDrsAdaptiveState(this.drsState);
    const prevDpr = this.adaptiveDpr;
    this.adaptiveDpr = this.renderProfile.basePixelRatio;
    this.currentShaderQuality = this.renderProfile.defaultShaderQuality;
    this.drsAllowComposer = this.renderProfile.useComposer;
    if (Math.abs(prevDpr - this.adaptiveDpr) >= 0.005 || Math.abs(this.renderer.getPixelRatio() - this.adaptiveDpr) >= 0.005) {
      this.renderer.setPixelRatio(this.adaptiveDpr);
      this.composer?.setPixelRatio(this.adaptiveDpr);
    }
    const baseDist = resolveDrsDrawDistances(0, Boolean(params.stage.denseFog));
    this.applyDrawDistanceAndFog(baseDist.cameraFar, baseDist.fogFar);
    this.clearAllInputs();

    this.terrainTextures = this.getOrCreateTextureSet(params.stage.biome);

    const seasonNumber = Math.max(1, params.seasonNumber ?? 1);
    const seed = computeStageObstacleSeed(params.stage.stageNumber, seasonNumber);
    const route = getOrGenerateStageRouteBlueprint(
      seed,
      params.stage.biome,
      params.stage.stageNumber,
      seasonNumber,
    );
    this.sampledPoints = route.sampledPoints;
    this.cumulativeMeters = route.cumulativeMeters;
    this.totalRouteMeters = route.totalMeters;
    this.routeSegments = route.segments;
    this.routeCheckpoints = route.checkpoints;
    this.routeGates = route.gates;
    this.updateSegmentGateTotals();
    this.resetHudSnapshotCaches();
    this.routeObstacles = route.obstacles;
    this.massiveRouteObstacles = route.obstacles.filter((o) => o.obstacleClass === 'massive');
    this.routeDecor = route.decor;
    this.routeRavines = route.ravines;
    this.routeDeepRavines = route.deepRavines;
    this.bitumenLakes = [];
    this.desertWorm = route.desertWorm;
    this.baitMarker = createBaitMarkerState();
    this.wormWaveSurfing = false;
    this.predatorDuels = route.predatorDuels;
    this.duelColorMask.fill(-1);
    this.skyPredators = route.skyPredators;
    this.skyPredatorExposureSec = 0;
    this.skyDiveShadowState = { active: false, x: 0, y: 0, z: 0, radius: 0, progress01: 0 };
    this.crashedShip = route.crashedShip;
    this.alienArtifacts = route.alienArtifacts;
    this.horizonMegastructures = route.horizonMegastructures;
    this.artifactBonusFluxite = 0;
    this.bitumenNoticeCooldown = 0;
    this.chasmFallCooldown = 0;
    this.birdFlocks = route.birdFlocks;
    this.bigAnimals = route.bigAnimals;
    this.alienLayer = route.alienLayer;
    this.sailerSlowSec = 0;
    this.alienPartsCollected = 0;
    this.alienRadioCooldown = 0;
    this.alienRadioCursor = 0;
    this.routeYardangs = route.yardangs;
    this.tumbleweedFlocks = route.tumbleweedFlocks;
    this.stoneMimics = route.stoneMimics;
    this.quicksandPatches = route.quicksandPatches;
    this.squidFlocks = route.squidFlocks;
    this.bendCauses = route.bendCauses;
    this.sandJumpers = route.sandJumpers;
    this.wedgewings = route.wedgewings;
    this.reaperSwarms = route.reaperSwarms;
    this.boneHerders = route.boneHerders;
    this.stiltStriders = route.stiltStriders;
    this.duneBelts = route.duneBelts;
    this.playerGliding = false;
    this.playerGlideElapsedSec = 0;
    this.playerGlideTakeoffY = 0;
    this.repelCooldownSec = 0;
    this.backflipCooldownSec = 0;
    this.glideFuelSec = GLIDE_MAX_FUEL_SEC;
    this.manualGlideHeld = false;
    this.manualGlideToggled = false;
    this.mpPublishTimer = 0;
    if (!canReuseStatic) {
      this.cachedMinimapDuneBelts = this.duneBelts.map((b) => ({
        x: b.x,
        z: b.z,
        yaw: b.windYaw,
      }));
    }
    this.sourceFairnessTracker = createSourceFairnessTracker();
    this.attackTelemetry = [];
    this.segmentRearAttackCount = { 1: 0, 2: 0, 3: 0 };
    this.radarHighlightSec = 0;
    this.quicksandInPatch = false;
    this.quicksandSinkingSec = 0;
    this.quicksandSinking01 = 0;
    this.quicksandNoticeCooldown = 0;
    this.ambientBossCooldownSec = 0;
    this.rearAmbushAudioCooldown = 0;
    if (!canReuseStatic) {
      this.cachedMinimapQuicksands = this.quicksandPatches.map((q) => ({
        x: q.x,
        z: q.z,
        radius: q.radius,
      }));
      this.worldColliders = buildWorldColliders({
        gates: this.routeGates,
        decor: this.routeDecor,
        landmarks: route.landmarks,
        horizonSilhouettes: route.horizonSilhouettes,
        yardangs: this.routeYardangs,
        obstacles: this.routeObstacles,
        ravines: this.routeRavines,
        alienLayer: this.alienLayer,
        crashedShip: this.crashedShip,
      });
    }
    this.crushedFlowerIds.clear();
    this.worldColliderCooldowns.clear();
    this.activeGateIndex = 0;
    this.missedGateReverseActive = false;
    this.missedGateDistanceM = 0;
    this.airborneFromHopOrRamp = false;
    this.ceilingBreaching = false;
    this.ceilingBreachSec = 0;
    this.ceilingGraceRemainingSec = CEILING_GRACE_SEC;
    this.ceilingSirenCooldown = 0;
    this.ceilingTetherDropping = false;
    this.ceilingTetherTimer = 0;
    this.ceilingProbeHoldSec = 0;
    this.currentAltitudeM = HOVER_HEIGHT_M;
    this.gateAlertTimer = 0;
    this.threatRadioCooldown = 0;
    if (!canReuseStatic) {
      this.routeSpatialIndex = buildRouteSpatialIndex(this.sampledPoints, 260);

      this.colossiSpecs = [...route.landmarks, ...route.horizonSilhouettes]
        .filter((l) => l.height >= COLOSSUS_MIN_M)
        .map((l) => ({
          x: l.x,
          z: l.z,
          height: l.height,
          radius: Math.max(42, l.height * 0.24),
        }));
    }

    this.voiceLine = {
      speaker: 'taka',
      textEn: `Route ${this.routeKm} km locked — skim low across ${this.routeGates.length} gates.`,
      textRu: `Маршрут ${this.routeKm} км — держи низкий грави-дрейф через ${this.routeGates.length} ворот.`,
    };
    this.voiceTimerSec = 5.5;

    if (!canReuseStatic) {
      this.cachedMinimapPoints = [];
      const minimapStep = Math.max(1, Math.floor(this.sampledPoints.length / 72));
      for (let i = 0; i < this.sampledPoints.length; i += minimapStep) {
        this.cachedMinimapPoints.push({ x: this.sampledPoints[i].x, z: this.sampledPoints[i].z });
      }
      if (this.sampledPoints.length > 0) {
        const lastPt = this.sampledPoints[this.sampledPoints.length - 1];
        this.cachedMinimapPoints.push({ x: lastPt.x, z: lastPt.z });
      }

      this.patches = generateRadiationPatches(
        this.sampledPoints,
        seed,
        params.stage.intensity,
        this.isCircuitClosed,
        this.colossiSpecs,
        [...this.routeRavines, ...this.routeDeepRavines],
      );
      const baseVents = generateResonanceVents(this.sampledPoints, seed, this.isCircuitClosed);
      this.forkZone = generateSplitForkZone(this.sampledPoints, this.isCircuitClosed);
      this.weatherFronts = generateWeatherFronts(this.sampledPoints, seed, this.isCircuitClosed);
      this.vents = this.forkZone ? [...baseVents, ...this.forkZone.fluxVents] : baseVents;
      this.cachedMinimapDeepRavines = this.routeDeepRavines.map((r) => ({
        x: r.x,
        z: r.z,
        yaw: r.yaw,
        halfLength: r.halfLength,
      }));
      this.cachedMinimapBitumenLakes = this.bitumenLakes.map((l) => ({
        x: l.x,
        z: l.z,
        radius: l.radius,
      }));
      this.cachedMinimapWeatherFronts = this.weatherFronts.map((wf) => ({
        x: wf.x,
        z: wf.z,
        radius: wf.radius,
      }));
      this.cachedForkMinimapPoints = [];
      if (this.forkZone && this.forkZone.repairBranchPoints.length >= 2) {
        const bp = this.forkZone.repairBranchPoints;
        for (let i = 0; i < bp.length; i += 3) {
          this.cachedForkMinimapPoints.push({ x: bp[i].x, z: bp[i].z });
        }
        const lastBp = bp[bp.length - 1];
        this.cachedForkMinimapPoints.push({ x: lastBp.x, z: lastBp.z });
      }
    }
    this.forkRepairUsed = false;
    this.weatherCooldown = 0;

    this.beacons = generateMemoryBeacons(
      this.sampledPoints,
      seed,
      params.stage.stageNumber,
      this.isCircuitClosed,
    );

    return { seed, route };
  }

  private resetDynamicStageEntities(seed: number, biome: BiomeId): void {
    const p0 = this.sampledPoints[12] ?? { x: 0, y: 0, z: 0 };
    const p1 = this.sampledPoints[13] ?? { x: 0, y: 0, z: 20 };
    const pLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1;
    this.whirlwinds = createSaltWhirlwinds(
      biome,
      p0.x,
      p0.z,
      (p1.x - p0.x) / pLen,
      (p1.z - p0.z) / pLen,
      seed,
    );
    this.cloudShadows = createCloudShadowPatches(p0.x, p0.z, seed, 4);
    this.faunaHerds = createFaunaHerds(this.sampledPoints, seed, 2);
    this.faunaTriggeredSegments.clear();
    this.activeStageSeed = seed;
    this.ecologyDrama = createEcologyDramaDirector();
    this.baitMarker = createBaitMarkerState();
    this.duelColorMask.fill(-1);
    this.wormWaveSurfing = false;
    this.whirlwindNoticeCooldown = 0;
    this.gateFlashTimestamp = 0;
  }

  private prepareRaceWorld(
    params: { stage: StageConfig },
    prep: { seed: number; route: ReturnType<typeof generateSegmentedStageRoute> },
    prebuilt?: {
      tiles: Array<{ mesh: THREE.Mesh; cx: number; cz: number }>;
      spatialIndex: RouteSpatialIndex;
      terrainMat: THREE.MeshStandardMaterial;
    },
  ): void {
    const { seed, route } = prep;
    this.terrainBuilt = buildOpenTerrainEnvironment({
      scene: this.scene,
      biome: params.stage.biome,
      sampledPoints: this.sampledPoints,
      cumulativeMeters: this.cumulativeMeters,
      segments: this.routeSegments,
      gates: this.routeGates,
      decor: route.decor,
      landmarks: route.landmarks,
      horizonSilhouettes: route.horizonSilhouettes,
      yardangs: this.routeYardangs,
      obstacles: this.routeObstacles,
      ravines: this.routeRavines,
      deepRavines: this.routeDeepRavines,
      bitumenLakes: this.bitumenLakes,
      predatorDuels: this.predatorDuels,
      skyPredators: this.skyPredators,
      tumbleweedFlocks: this.tumbleweedFlocks,
      stoneMimics: this.stoneMimics,
      quicksandPatches: this.quicksandPatches,
      squidFlocks: this.squidFlocks,
      sandJumpers: this.sandJumpers,
      wedgewings: this.wedgewings,
      reaperSwarms: this.reaperSwarms,
      boneHerders: this.boneHerders,
      bigAnimals: this.bigAnimals,
      stiltStriders: this.stiltStriders,
      duneBelts: this.duneBelts,
      crashedShip: route.crashedShip,
      alienArtifacts: this.alienArtifacts,
      horizonMegastructures: this.horizonMegastructures,
      alienLayer: this.alienLayer ?? undefined,
      checkpoints: this.routeCheckpoints,
      patches: this.patches,
      vents: this.vents,
      beacons: this.beacons,
      forkZone: this.forkZone,
      weatherFronts: this.weatherFronts,
      textures: this.getOrCreateTextureSet(params.stage.biome),
      graphics: this.graphics,
      isSoftwareGl: this.isSoftwareGl,
      denseFog: params.stage.denseFog,
      orderDrones: params.stage.orderDrones,
      precomputedTiles: prebuilt?.tiles,
      precomputedSpatialIndex: prebuilt?.spatialIndex,
      precomputedTerrainMat: prebuilt?.terrainMat,
    });

    this.resetDynamicStageEntities(seed, params.stage.biome);

    console.info('[FLUX_GP_WORLD_SCALE]', {
      stageId: params.stage.id,
      seed,
      unitsPerMeter: UNITS_PER_METER,
      avgSpeedMps: AVG_SPEED_MPS,
      maxSpeedMps: MAX_SPEED_MPS,
      checkpointSpacingM: CHECKPOINT_SPACING,
      totalRouteMeters: Math.round(route.totalMeters),
      totalGates: this.routeGates.length,
      totalObstacles: this.routeObstacles.length,
      ribbonMeshes: countRibbonMeshes(this.terrainBuilt.group),
      audit: route.audit,
      obstacleAudit: route.obstacleAudit,
      nearFieldAudit: route.nearFieldAudit,
      alienAudit: route.alienAudit,
    });

    // Defer single renderer.compile() until racers, ghost, and biome lighting are mounted below
  }

  private prepareRaceEntities(
    params: {
      stage: StageConfig;
      permanentTraits: MutationId[];
    },
    prep: { seed: number; route: ReturnType<typeof generateSegmentedStageRoute> },
    reportProgress = false,
  ): void {
    const { route } = prep;

    // Spawn Player + Opponents on clear open corridor facing tangent direction
    const startGridIdx = 12;
    const startPt = this.sampledPoints[startGridIdx];
    const nextPt = this.sampledPoints[Math.min(this.sampledPoints.length - 1, startGridIdx + 1)];
    const tx = nextPt.x - startPt.x;
    const tz = nextPt.z - startPt.z;
    const len = Math.hypot(tx, tz) || 1;
    const fx = tx / len;
    const fz = tz / len;
    const nx = -fz;
    const nz = fx;
    const startYaw = Math.atan2(fx, fz);

    this.racers = [];
    const pelotonOpponents = ensurePelotonOpponents(params.stage.opponents);
    const totalGrid = 1 + pelotonOpponents.length;
    const initProgress = startGridIdx / Math.max(1, this.sampledPoints.length - 1);

    this.rivalRoles = assignRivalRoles(pelotonOpponents, params.stage.stageNumber);
    this.packRivalIds = [];
    this.nemesisId = null;
    for (const oppId of pelotonOpponents) {
      const role = this.rivalRoles[oppId];
      if (role === 'nemesis') this.nemesisId = oppId;
      else if (role === 'pack') this.packRivalIds.push(oppId);
    }

    const npcLoadouts = assignNpcStageLoadouts(
      pelotonOpponents,
      params.stage.stageNumber,
      this.permanentTraits.length,
    );
    const loadoutBySlot = new Map(npcLoadouts.map((l) => [l.gridSlot, l]));

    const spawnRacer = (id: CharacterId | 'player', gridSlot: number) => {
      const charId = id === 'player' ? 'taka' : id;
      const char = CHARACTERS[charId];
      const row = Math.floor(gridSlot / 3);
      const laneIdx = gridSlot % 3;
      const col = (laneIdx - 1) * 9.5 + (row % 2 === 0 ? -2.2 : 2.2);
      const backDist = row * 11.8;

      const rig = createVehicleMesh(
        charId,
        this.terrainTextures!,
        this.isSoftwareGl,
        this.vehiclePool,
      );
      this.scene.add(rig.root);

      const t = gridSlot / Math.max(1, totalGrid - 1);
      const skill =
        params.stage.skillMin +
        (params.stage.skillMax - params.stage.skillMin) * (1 - t * 0.5) +
        char.baseSkillOffset;

      const rx = startPt.x - fx * backDist + nx * col;
      const rz = startPt.z - fz * backDist + nz * col;
      const groundY = sampleRenderedTerrainElevation(
        rx,
        rz,
        this.sampledPoints,
        params.stage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      const ry = computeHoverRestY(groundY, 0, 0, gridSlot * 0.65);

      const loadout = id === 'player' ? undefined : loadoutBySlot.get(gridSlot);
      const npcTraits = loadout ? [...loadout.traits] : undefined;
      const npcMutGrowth = loadout ? { ...loadout.mutGrowthById } : undefined;
      // Pre-symbiosis phenotype never enters the physics or ability tables.
      const latentOrgans=id==='player'?undefined:[NPC_MUTATION_TABLE[charId].primary];
      if (latentOrgans) {
        applyMutationVisualsToRig(rig, npcTraits?.length ? npcTraits : latentOrgans, 0.5, 0.25, false, npcMutGrowth);
      }

      const racer: RacerEntity = {
        id,
        isPlayer: id === 'player',
        x: rx,
        y: ry,
        vy: 0,
        z: rz,
        yaw: startYaw,
        speed: 0,
        lateralVel: 0,
        massKg: char.massKg,
        lap: 1,
        passedHalfway: false,
        progress: initProgress,
        totalProgress: initProgress,
        lastProgress: initProgress,
        skill,
        lateralTarget: col,
        incidentCooldown: 6 + Math.random() * 10,
        dashCooldownSec: 10 + gridSlot * 7,
        dashActiveSec: 0,
        traits: npcTraits,
        latentOrgans,
        growthStage: loadout?.growthStage,
        mutGrowthById: npcMutGrowth,
        squashScaleY: 1,
        squashScaleXZ: 1,
        hintIndex: startGridIdx,
        rig,
      };
      rig.root.position.set(racer.x, racer.y, racer.z);
      rig.root.rotation.y = racer.yaw;
      rig.shadowPlane.position.y = groundY - ry + 0.05;
      this.racers.push(racer);
      if (racer.isPlayer) this.playerRacer = racer;
    };

    pelotonOpponents.forEach((oppId, idx) => {
      spawnRacer(oppId, idx);
    });
    spawnRacer('player', pelotonOpponents.length);
    this.phenomena=new ChapterFX(this.scene,this.sampledPoints,(x,z)=>this.groundAt(x,z),params.stage.stageNumber);
    this.biota=new Xenobiota(this.scene,this.sampledPoints,(x,z)=>sampleRenderedTerrainElevation(
      x,z,this.sampledPoints,params.stage.biome,this.routeSpatialIndex,undefined,this.routeRavines,
      this.routeDeepRavines,this.duneBelts).height,this.terrainTextures!,undefined,params.stage.id==='1_16');
    this.applyHeadlampIntensity();

    // Optional automated verification probe (?probe=tumbleweed|windup|ceiling|colossus|radio)
    if (typeof window !== 'undefined' && this.playerRacer) {
      const probe = new URLSearchParams(window.location.search).get('probe');
      if (probe === 'tumbleweed' && route.tumbleweedFieldStretches.length > 0) {
        const stretch = route.tumbleweedFieldStretches[0];
        const targetDist = stretch.startMeters + 15;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 24, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 24;
        this.targetSpeedStep = 4;
        this.camYaw = pose.yaw;
        this.activeGateIndex = Math.max(
          0,
          this.routeGates.findIndex((g) => g.distanceM >= targetDist),
        );
      } else if (probe === 'windup' && this.skyPredators.length > 0) {
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, 800);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 34, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 34;
        this.targetSpeedStep = 5;
        this.camYaw = pose.yaw;
        this.skyPredatorExposureSec = 100;
        const sp = this.skyPredators[0];
        sp.cooldownSec = 0;
        sp.disengagedTimerSec = 0;
      } else if (probe === 'ceiling') {
        const targetDist = 320;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = py + CEILING_M + 3.4;
        this.playerRacer.vy = 0;
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 32;
        this.targetSpeedStep = 4;
        this.camYaw = pose.yaw;
        this.currentAltitudeM = CEILING_M + 3.4;
        this.airborneFromHopOrRamp = false;
        this.ceilingBreachSec = CEILING_GRACE_SEC - 0.25;
        this.ceilingProbeHoldSec = 0.5;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= targetDist);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'colossus' && this.colossiSpecs.length > 0) {
        const midColossi = this.colossiSpecs.filter((x) => x.height >= 260 && x.height <= 480);
        const c = (midColossi.length > 0 ? midColossi : this.colossiSpecs)[0];
        let bestIdx = 20;
        let bestD = Infinity;
        for (let i = 0; i < this.sampledPoints.length; i++) {
          const d = Math.hypot(this.sampledPoints[i].x - c.x, this.sampledPoints[i].z - c.z);
          if (d < bestD) {
            bestD = d;
            bestIdx = i;
          }
        }
        const standoffM = Math.max(780, c.height * 2.2);
        const targetDist = Math.max(120, (this.cumulativeMeters[bestIdx] ?? 1200) - standoffM);
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToColossus = Math.atan2(c.x - pose.x, c.z - pose.z);
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 36, 0);
        this.playerRacer.yaw = yawToColossus;
        this.playerRacer.speed = 36;
        this.targetSpeedStep = 5;
        this.camYaw = yawToColossus;
        this.camPolar = 0.08;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= targetDist);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'radio') {
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, 600);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 38, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 38;
        this.targetSpeedStep = 5;
        this.camYaw = pose.yaw;
        if (this.whirlwinds.length > 0) {
          const pfx = Math.sin(pose.yaw);
          const pfz = Math.cos(pose.yaw);
          const prx = pfz;
          const prz = -pfx;
          this.whirlwinds[0].x = pose.x + pfx * 115 - prx * 26;
          this.whirlwinds[0].z = pose.z + pfz * 115 - prz * 26;
          this.whirlwinds[0].strength = 1.0;
        }
      } else if (probe === 'hook_bend' && this.bendCauses.length > 0) {
        const hook = this.bendCauses.find((b) => b.bendKind === 'hook') ?? this.bendCauses[0];
        const targetDist = Math.max(120, hook.apexDistanceM - 220);
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 44, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 44;
        this.targetSpeedStep = 6;
        this.camYaw = pose.yaw;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= targetDist);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'sand_jumper' && this.sandJumpers.length > 0) {
        const sj = this.sandJumpers[0];
        const targetD = Math.max(180, sj.distanceM);
        const pose = sampleSplinePoseAtMeters(
          this.sampledPoints,
          this.cumulativeMeters,
          Math.max(120, targetD - 36),
        );
        const targetPose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetD);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const sjGroundY = sampleRenderedTerrainElevation(
          targetPose.x,
          targetPose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        sj.homeX = targetPose.x + targetPose.nx * 4;
        sj.homeZ = targetPose.z + targetPose.nz * 4;
        sj.leapStartX = sj.homeX;
        sj.leapStartZ = sj.homeZ;
        sj.leapEndX = targetPose.x - targetPose.nx * 3;
        sj.leapEndZ = targetPose.z - targetPose.nz * 3;
        sj.x = targetPose.x;
        sj.z = targetPose.z;
        sj.y = sjGroundY + 3.4;
        sj.yaw = Math.atan2(pose.x - sj.x, pose.z - sj.z);
        sj.phase = 'leaping';
        sj.timerSec = 0.55;
        sj.leapProgress01 = 0.48;
        sj.funnelRadius = 5.4;
        sj.cooldownSec = 0;

        const yawToSj = Math.atan2(sj.x - pose.x, sj.z - pose.z);
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 44, 0);
        this.playerRacer.yaw = yawToSj;
        this.playerRacer.speed = 44;
        this.targetSpeedStep = 6;
        this.camYaw = yawToSj;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= targetD - 40);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'predator_duel' && this.predatorDuels.length > 0) {
        const enc = this.predatorDuels[0];
        const pxPos = enc.homeX - 11;
        const pzPos = enc.homeZ - 8;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToDuel = Math.atan2(enc.homeX - pxPos, enc.homeZ - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToDuel;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToDuel;
        this.camPolar = 0.14;
      } else if (probe === 'reaper_swarm' && this.reaperSwarms.length > 0) {
        const sw = this.reaperSwarms[0];
        sw.disengagedTimerSec = 0;
        const pxPos = sw.x - sw.windDirX * 11;
        const pzPos = sw.z - sw.windDirZ * 11;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToSw = Math.atan2(sw.x - pxPos, sw.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToSw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToSw;
        this.camPolar = 0.16;
      } else if (probe === 'sky_predator' && this.skyPredators.length > 0) {
        const sp = this.skyPredators[0];
        sp.cooldownSec = 0;
        sp.disengagedTimerSec = 0;
        const pxPos = sp.x - 8;
        const pzPos = sp.z - 8;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        sp.y = py + 6.5;
        sp.phase = 'pre_dive_circle';
        const yawToSp = Math.atan2(sp.x - pxPos, sp.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToSp;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToSp;
        this.camPolar = -0.10;
      } else if (probe === 'tumbleweed_close' && this.tumbleweedFlocks.length > 0) {
        const fl = this.tumbleweedFlocks[0];
        fl.disengagedTimerSec = 0;
        const pxPos = fl.x - 10;
        const pzPos = fl.z - 8;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToTw = Math.atan2(fl.x - pxPos, fl.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToTw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToTw;
        this.camPolar = 0.16;
      } else if (probe === 'stone_mimic' && this.stoneMimics.length > 0) {
        const sm = this.stoneMimics[0];
        sm.openProgress01 = 0.92;
        const fwdX = Math.sin(sm.yaw);
        const fwdZ = Math.cos(sm.yaw);
        const pxPos = sm.x + fwdX * 7.5;
        const pzPos = sm.z + fwdZ * 7.5;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToSm = Math.atan2(sm.x - pxPos, sm.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToSm;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToSm;
        this.camPolar = 0.18;
      } else if (probe === 'squid' && this.squidFlocks.length > 0) {
        const sq = this.squidFlocks[0];
        const pxPos = sq.x - 8;
        const pzPos = sq.z - 8;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        const yawToSq = Math.atan2(sq.x - pxPos, sq.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToSq;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToSq;
        this.camPolar = -0.02;
      } else if (probe === 'barchan_glide' && this.duneBelts.length > 0) {
        const belt = this.duneBelts[0];
        const mainDune = belt.dunes[0];
        const wfx = Math.sin(mainDune.windYaw);
        const wfz = Math.cos(mainDune.windYaw);
        const crestX = mainDune.x + wfx * 4.5;
        const crestZ = mainDune.z + wfz * 4.5;
        const baseY = sampleRenderedTerrainElevation(
          crestX,
          crestZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = crestX;
        this.playerRacer.z = crestZ;
        this.playerRacer.y = baseY + 4.4;
        this.playerRacer.vy = 2.8;
        this.playerRacer.yaw = mainDune.windYaw;
        this.playerRacer.speed = 56;
        this.targetSpeedStep = 8;
        this.playerGliding = true;
        this.playerGlideElapsedSec = 0.45;
        this.camYaw = mainDune.windYaw;
        this.camPolar = 0.24;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= belt.distanceM);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'barchan_closeup' && this.duneBelts.length > 0) {
        // Close-up 3/4 downwind showcase of a single crescent barchan showing both swept horns,
        // sharp knife crest (#7FD9A6 Whisper rim), gentle <=15° windward ripples, and steep 30-40° leeward slipface tongue
        const mainDune = this.duneBelts[0].dunes[0];
        const wfx = Math.sin(mainDune.windYaw);
        const wfz = Math.cos(mainDune.windYaw);
        const rx = wfz;
        const rz = -wfx;
        const parkFwd = mainDune.hornSweepM * 0.65 + 4.0;
        const parkLat = mainDune.halfSpanM * 0.56;
        const targetX = mainDune.x + wfx * parkFwd + rx * parkLat;
        const targetZ = mainDune.z + wfz * parkFwd + rz * parkLat;
        const groundAtTarget = sampleRenderedTerrainElevation(
          targetX,
          targetZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        // Park craft cleanly on the right-horn apron facing into the crescent bowl for scale
        this.playerRacer.x = targetX;
        this.playerRacer.z = targetZ;
        this.playerRacer.y = groundAtTarget + 1.05;
        this.playerRacer.yaw = mainDune.windYaw - Math.PI * 0.72;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        // Look from downwind right-quarter back into the unobstructed crescent bowl & both swept horns
        this.camYaw = mainDune.windYaw + Math.PI * 0.85;
        this.camPolar = 0.29;
        this.camDistance = 52;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'barchan_belt' && this.duneBelts.length > 0) {
        // v6.4 Cloned master dune belt across the route with ship approaching
        const belt = this.duneBelts[0];
        const mainDune = belt.dunes[0];
        const wfx = Math.sin(belt.windYaw);
        const wfz = Math.cos(belt.windYaw);
        const rx = wfz;
        const rz = -wfx;
        const beltBaseY = sampleRenderedTerrainElevation(
          belt.x,
          belt.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
        ).height;
        const approachFwd = -(mainDune.windwardLengthM + 26.0);
        const pxPos = mainDune.x + wfx * approachFwd - rx * 18.0;
        const pzPos = mainDune.z + wfz * approachFwd - rz * 18.0;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = belt.windYaw + 0.14;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(belt.x, beltBaseY + 2.8, belt.z);
        this.camYaw = belt.windYaw + 0.42;
        this.camPolar = 0.24;
        this.camDistance = 128.0;
        this.controls.maxDistance = 260;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
        const gateIdx = this.routeGates.findIndex((g) => g.distanceM >= belt.distanceM);
        if (gateIdx >= 0) {
          this.activeGateIndex = gateIdx;
          this.terrainBuilt?.setActiveGate(this.activeGateIndex);
        }
      } else if (probe === 'barchan_horizon' && this.duneBelts.length > 0) {
        // Contrast frame: loose-sand crescent barchan up close vs weathered stratified rocky mesa on the horizon
        let chosenDune = this.duneBelts[0].dunes[0];
        let chosenMesa: { x: number; z: number; height: number } | null = null;
        let bestScore = Infinity;
        for (const belt of this.duneBelts) {
          const d0 = belt.dunes[0];
          if (!d0) continue;
          for (const col of [...route.landmarks, ...route.horizonSilhouettes]) {
            if (col.kind !== 'mesa' && col.kind !== 'hoodoo' && col.kind !== 'canyon_arch') continue;
            const dist = Math.hypot(col.x - d0.x, col.z - d0.z);
            if (dist >= 580 && dist <= 1650) {
              const score = Math.abs(dist - 960) - (col.kind === 'mesa' ? 280 : 0);
              if (score < bestScore) {
                bestScore = score;
                chosenDune = d0;
                chosenMesa = { x: col.x, z: col.z, height: col.height };
              }
            }
          }
        }
        const dirToMesaX = chosenMesa ? chosenMesa.x - chosenDune.x : Math.sin(chosenDune.windYaw);
        const dirToMesaZ = chosenMesa ? chosenMesa.z - chosenDune.z : Math.cos(chosenDune.windYaw);
        const yawToMesa = Math.atan2(dirToMesaX, dirToMesaZ);
        const fx = Math.sin(yawToMesa);
        const fz = Math.cos(yawToMesa);
        const rx = fz;
        const rz = -fx;
        const pxPos = chosenDune.x - fx * 38 + rx * 16;
        const pzPos = chosenDune.z - fz * 38 + rz * 16;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToMesa;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = yawToMesa + 0.08;
        this.camPolar = 0.16;
        this.camDistance = 16.5;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'barchan_side' && this.duneBelts.length > 0) {
        // v6.1 strict side-profile shot: ship parked on flat windward toe at equal camera depth vs 2-6m crest + leeward shadow
        const mainDune = this.duneBelts[0].dunes[0];
        const wfx = Math.sin(mainDune.windYaw);
        const wfz = Math.cos(mainDune.windYaw);
        const rx = wfz;
        const rz = -wfx;
        const crestBaseY = sampleRenderedTerrainElevation(
          mainDune.x,
          mainDune.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
        ).height;
        const shipFwd = -(mainDune.windwardLengthM + 6.5);
        const shipLat = -3.0;
        const shipX = mainDune.x + wfx * shipFwd + rx * shipLat;
        const shipZ = mainDune.z + wfz * shipFwd + rz * shipLat;
        const shipGroundY = sampleRenderedTerrainElevation(
          shipX,
          shipZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = shipX;
        this.playerRacer.z = shipZ;
        this.playerRacer.y = computeHoverRestY(shipGroundY, 0, 0);
        this.playerRacer.yaw = mainDune.windYaw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(
          mainDune.x - wfx * 14.0,
          crestBaseY + Math.max(1.8, mainDune.heightM * 0.42),
          mainDune.z - wfz * 14.0,
        );
        this.camYaw = mainDune.windYaw + Math.PI * 0.5;
        this.camPolar = 0.025;
        this.camDistance = 48;
        this.controls.maxDistance = 120;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'barchan_top' && this.duneBelts.length > 0) {
        // v6.1 overhead belt view: bright crescent ridge arcs + 5-10m feathered skirt into salt crust
        const belt = this.duneBelts[0];
        const mainDune = belt.dunes[0];
        const wfx = Math.sin(belt.windYaw);
        const wfz = Math.cos(belt.windYaw);
        const rx = wfz;
        const rz = -wfx;
        const beltBaseY = sampleRenderedTerrainElevation(
          belt.x,
          belt.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
        ).height;
        const shipX = mainDune.x - wfx * (mainDune.windwardLengthM + 10) - rx * 14;
        const shipZ = mainDune.z - wfz * (mainDune.windwardLengthM + 10) - rz * 14;
        const shipGroundY = sampleRenderedTerrainElevation(
          shipX,
          shipZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = shipX;
        this.playerRacer.z = shipZ;
        this.playerRacer.y = computeHoverRestY(shipGroundY, 0, 0);
        this.playerRacer.yaw = belt.windYaw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(belt.x, beltBaseY + 2.0, belt.z);
        this.camYaw = belt.windYaw + 0.16;
        this.camPolar = 0.96;
        this.camDistance = 88;
        this.controls.maxDistance = 120;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'barchan_ripple' && this.duneBelts.length > 0) {
        // v6.1 close slope inspection: wind ripples bend over the 3D windward slope up to the crest arc
        const mainDune = this.duneBelts[0].dunes[0];
        const wfx = Math.sin(mainDune.windYaw);
        const wfz = Math.cos(mainDune.windYaw);
        const rx = wfz;
        const rz = -wfx;
        const focusX = mainDune.x - wfx * (mainDune.windwardLengthM * 0.25) + rx * 3.5;
        const focusZ = mainDune.z - wfz * (mainDune.windwardLengthM * 0.25) + rz * 3.5;
        const focusY = sampleRenderedTerrainElevation(
          focusX,
          focusZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const shipX = mainDune.x - wfx * (mainDune.windwardLengthM + 10) - rx * 12;
        const shipZ = mainDune.z - wfz * (mainDune.windwardLengthM + 10) - rz * 12;
        const shipGroundY = sampleRenderedTerrainElevation(
          shipX,
          shipZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = shipX;
        this.playerRacer.z = shipZ;
        this.playerRacer.y = computeHoverRestY(shipGroundY, 0, 0);
        this.playerRacer.yaw = mainDune.windYaw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(focusX, focusY + 0.6, focusZ);
        this.camYaw = mainDune.windYaw + 0.54;
        this.camPolar = 0.28;
        this.camDistance = 16;
        this.controls.maxDistance = 120;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'harvestman' && this.bigAnimals.length > 0) {
        const hm = this.bigAnimals[0];
        const targetDist = Math.max(120, hm.distanceM - 24);
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const yawToHm = Math.atan2(hm.x - pose.x, hm.z - pose.z);
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 32, 0);
        this.playerRacer.yaw = yawToHm;
        this.playerRacer.speed = 32;
        this.targetSpeedStep = 4;
        this.camYaw = yawToHm;
        this.camPolar = 0.16;
      } else if (probe === 'fish_birds' && this.birdFlocks.length > 0) {
        const fb = this.birdFlocks[0];
        fb.scattered = false;
        fb.scatterAge = 0;
        const pxPos = fb.x - Math.sin(fb.yaw) * 14;
        const pzPos = fb.z - Math.cos(fb.yaw) * 14;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const yawToFb = Math.atan2(fb.x - pxPos, fb.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = yawToFb;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(fb.x, fb.y + 0.6, fb.z);
        this.camYaw = yawToFb + 0.42;
        this.camPolar = 0.08;
        this.camDistance = 16.5;
        this.controls.maxDistance = 100;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'eroded_mesa') {
        const mesa =
          route.landmarks.find((l) => l.kind === 'mesa' || l.kind === 'hoodoo' || l.kind === 'canyon_arch') ??
          route.landmarks[0];
        if (mesa) {
          const pxPos = mesa.x - 115;
          const pzPos = mesa.z - 55;
          const py = sampleRenderedTerrainElevation(
            pxPos,
            pzPos,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          const yawToMesa = Math.atan2(mesa.x - pxPos, mesa.z - pzPos);
          this.playerRacer.x = pxPos;
          this.playerRacer.z = pzPos;
          this.playerRacer.y = computeHoverRestY(py, 32, 0);
          this.playerRacer.yaw = yawToMesa;
          this.playerRacer.speed = 32;
          this.targetSpeedStep = 4;
          this.camYaw = yawToMesa;
          this.camPolar = 0.12;
        }
      } else if (probe === 'monolith' && this.alienLayer && this.alienLayer.monoliths.length > 0) {
        const mono = this.alienLayer.monoliths[0];
        const pxPos = mono.x - Math.sin(mono.yaw) * 26;
        const pzPos = mono.z - Math.cos(mono.yaw) * 26;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const yawToMono = Math.atan2(mono.x - pxPos, mono.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 26, 0);
        this.playerRacer.yaw = yawToMono;
        this.playerRacer.speed = 26;
        this.targetSpeedStep = 3;
        this.camYaw = yawToMono;
        this.camPolar = 0.16;
      } else if (probe === 'stilt_strider' && this.stiltStriders.length > 0) {
        const ss = this.stiltStriders[0];
        ss.phase = 'windup';
        ss.timerSec = 2.0;
        const pxPos = ss.x - Math.sin(ss.yaw) * 34;
        const pzPos = ss.z - Math.cos(ss.yaw) * 34;
        const py = sampleRenderedTerrainElevation(
          pxPos,
          pzPos,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const yawToSs = Math.atan2(ss.x - pxPos, ss.z - pzPos);
        this.playerRacer.x = pxPos;
        this.playerRacer.z = pzPos;
        this.playerRacer.y = computeHoverRestY(py, 30, 0);
        this.playerRacer.yaw = yawToSs;
        this.playerRacer.speed = 30;
        this.targetSpeedStep = 4;
        this.camYaw = yawToSs;
        this.camPolar = 0.18;
      } else if (probe === 'worm_hunt') {
        const targetDist = 660;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const prx = pose.nx;
        const prz = pose.nz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 34, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 34;
        this.targetSpeedStep = 5;
        this.camYaw = pose.yaw;
        this.camPolar = 0.14;
        const huntX = pose.x + pfx * 310 + prx * 72;
        const huntZ = pose.z + pfz * 310 + prz * 72;
        const huntY = sampleRenderedTerrainElevation(
          huntX,
          huntZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.ecologyDrama.wormHunt = {
          active: true,
          phase: 'breach',
          timerSec: 3.4,
          x: huntX,
          y: huntY,
          z: huntZ,
          targetHerdId: 0,
        };
        if (this.faunaHerds.length > 0) {
          const herd = this.faunaHerds[0];
          herd.centerX = huntX - prx * 34;
          herd.centerZ = huntZ - prz * 34;
          triggerHerdPanicWave(herd, huntX, huntZ, 7.5);
        }
        this.spawnParticles(huntX, huntY + 6, huntZ, 45, 0xf2e4cc, 18, 2.2);
      } else if (probe === 'circling_wedgewing' && this.wedgewings.length > 0) {
        const targetDist = 520;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const prx = pose.nx;
        const prz = pose.nz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 36, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 36;
        this.targetSpeedStep = 5;
        this.camYaw = pose.yaw;
        this.camPolar = 0.16;
        const ww = this.wedgewings[0];
        ww.disengagedTimerSec = 0;
        ww.phase = 'circling';
        ww.circleDurationSec = CIRCLE_BEFORE_STRIKE_SEC;
        ww.circleTimerSec = 2.2;
        ww.circleCenterX = pose.x + pfx * 62;
        ww.circleCenterZ = pose.z + pfz * 62;
        ww.orbitAngle = 0.55;
        ww.x = ww.circleCenterX - prx * 11;
        ww.z = ww.circleCenterZ - prz * 11;
        const gY = sampleRenderedTerrainElevation(ww.x, ww.z, this.sampledPoints, params.stage.biome, this.routeSpatialIndex).height;
        ww.y = gY + 15.5;
        ww.strikeX = ww.x;
        ww.strikeY = gY;
        ww.strikeZ = ww.z;
        ww.yaw = pose.yaw + 0.85;
      } else if (probe === 'stilt_herd' && this.faunaHerds.length > 0) {
        const targetDist = 520;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const prx = pose.nx;
        const prz = pose.nz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 30, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 30;
        this.targetSpeedStep = 4;
        this.camYaw = pose.yaw;
        this.camPolar = 0.13;
        const herd = this.faunaHerds[0];
        herd.centerX = pose.x + pfx * 36 + prx * 10;
        herd.centerZ = pose.z + pfz * 36 + prz * 10;
        herd.yaw = Math.atan2(-prx, -prz);
        const hY = sampleRenderedTerrainElevation(
          herd.centerX,
          herd.centerZ,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.probeCamTarget = new THREE.Vector3(herd.centerX, hY + 5.8, herd.centerZ);
        this.camYaw = Math.atan2(herd.centerX - pose.x, herd.centerZ - pose.z) + 0.55;
        this.camPolar = 0.08;
        this.camDistance = 36.0;
        this.controls.maxDistance = 120;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'worm_wave' && this.desertWorm) {
        const targetDist = 520;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 40, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 40;
        this.targetSpeedStep = 6;
        this.camYaw = pose.yaw;
        this.camPolar = 0.22;
        const wx = pose.x + pfx * 36;
        const wz = pose.z + pfz * 36;
        const wy = sampleRenderedTerrainElevation(wx, wz, this.sampledPoints, params.stage.biome, this.routeSpatialIndex).height;
        this.desertWorm.phase = 'telegraph';
        this.desertWorm.subPhase = 'swelling';
        this.desertWorm.phaseTimerSec = TELEGRAPH_TIME_SEC * 0.72;
        this.desertWorm.x = wx;
        this.desertWorm.y = wy;
        this.desertWorm.z = wz;
        this.desertWorm.waveX = wx + pfx * 6;
        this.desertWorm.waveZ = wz + pfz * 6;
        this.desertWorm.waveRadius = 18;
        this.desertWorm.yaw = pose.yaw;
        this.desertWorm.headingX = pfx;
        this.desertWorm.headingZ = pfz;
        this.desertWorm.trailPoints = Array.from({ length: 8 }, (_, k) => ({
          x: wx - pfx * (k * 6.5),
          y: wy,
          z: wz - pfz * (k * 6.5),
          yaw: pose.yaw,
        }));
      } else if (probe === 'worm_breach' && this.desertWorm) {
        const targetDist = 520;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const prx = pose.nx;
        const prz = pose.nz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 36, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 36;
        this.targetSpeedStep = 5;
        const wx = pose.x + pfx * 54 + prx * 14;
        const wz = pose.z + pfz * 54 + prz * 14;
        const wy = sampleRenderedTerrainElevation(wx, wz, this.sampledPoints, params.stage.biome, this.routeSpatialIndex).height;
        const yawToWorm = Math.atan2(wx - pose.x, wz - pose.z);
        this.camYaw = yawToWorm;
        this.camPolar = 0.14;
        this.desertWorm.phase = 'surfacing';
        this.desertWorm.subPhase = 'maw';
        this.desertWorm.phaseTimerSec = 1.25;
        this.desertWorm.x = wx;
        this.desertWorm.y = wy;
        this.desertWorm.z = wz;
        this.desertWorm.waveX = wx;
        this.desertWorm.waveZ = wz;
        this.desertWorm.waveRadius = 22;
        this.desertWorm.yaw = yawToWorm + Math.PI * 0.48;
        this.desertWorm.headingX = Math.sin(this.desertWorm.yaw);
        this.desertWorm.headingZ = Math.cos(this.desertWorm.yaw);
        this.desertWorm.trailPoints = Array.from({ length: 10 }, (_, k) => ({
          x: wx - this.desertWorm!.headingX * (k * 6.5),
          y: wy,
          z: wz - this.desertWorm!.headingZ * (k * 6.5),
          yaw: this.desertWorm!.yaw,
        }));
      } else if (probe === 'worm_surf' && this.desertWorm) {
        const targetDist = 520;
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
        const pfx = pose.tx;
        const pfz = pose.tz;
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 44, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 44;
        this.targetSpeedStep = 6;
        this.camYaw = pose.yaw;
        this.camPolar = 0.2;
        const wx = pose.x + pfx * 28;
        const wz = pose.z + pfz * 28;
        const wy = sampleRenderedTerrainElevation(wx, wz, this.sampledPoints, params.stage.biome, this.routeSpatialIndex).height;
        this.desertWorm.phase = 'telegraph';
        this.desertWorm.subPhase = 'swelling';
        this.desertWorm.phaseTimerSec = TELEGRAPH_TIME_SEC * 0.9;
        this.desertWorm.x = wx;
        this.desertWorm.y = wy;
        this.desertWorm.z = wz;
        this.desertWorm.waveX = wx;
        this.desertWorm.waveZ = wz;
        this.desertWorm.waveRadius = 18;
        this.desertWorm.yaw = pose.yaw;
        this.desertWorm.headingX = pfx;
        this.desertWorm.headingZ = pfz;
        this.desertWorm.trailPoints = Array.from({ length: 10 }, (_, k) => ({
          x: wx - pfx * (k * 6),
          y: wy,
          z: wz - pfz * (k * 6),
          yaw: pose.yaw,
        }));
        this.wormWaveSurfing = true;
      } else if (probe === 'mine_ruin') {
        const mineObs =
          route.landmarks.find((l) => l.kind === 'mine_skeleton') ??
          route.obstacles.find((o) => o.kind === 'mine_skeleton');
        if (mineObs) {
          const targetDist = Math.max(80, mineObs.distanceM - 24);
          const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDist);
          const py = sampleRenderedTerrainElevation(
            pose.x,
            pose.z,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
          ).height;
          const yawToMine = Math.atan2(mineObs.x - pose.x, mineObs.z - pose.z);
          this.playerRacer.x = pose.x;
          this.playerRacer.z = pose.z;
          this.playerRacer.y = computeHoverRestY(py, 0, 0);
          this.playerRacer.yaw = yawToMine;
          this.playerRacer.speed = 0;
          this.targetSpeedStep = 0;
          this.camYaw = yawToMine;
          this.camPolar = 0.2;
        }
      } else if (probe === 'ship_profile' || probe === 'ship_3q') {
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camPolar = probe === 'ship_profile' ? 0.08 : 0.24;
        this.camYaw =
          probe === 'ship_profile'
            ? this.playerRacer.yaw + Math.PI * 0.5
            : this.playerRacer.yaw + Math.PI - 0.58;
        this.camDistance = probe === 'ship_profile' ? 11.4 : 11.8;
        this.cameraInspecting = true;
      } else if (probe === 'mutated_ship' || probe === 'mutated_ship_front') {
        const probeMods: MutationId[] = [
          'grav_inversion',
          'synapse',
          'sail_fins',
          'chromophore',
          'metal_whisper',
        ];
        for (const m of probeMods) {
          if (!this.permanentTraits.includes(m)) this.permanentTraits.push(m);
          this.mutGrowthStartTimes.set(m, -10);
        }
        applyMutationVisualsToRig(this.playerRacer.rig, probeMods, 0.5, 0.72);
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camPolar = probe === 'mutated_ship_front' ? 0.16 : 0.22;
        this.camYaw =
          probe === 'mutated_ship_front'
            ? this.playerRacer.yaw + Math.PI - 0.34
            : this.playerRacer.yaw + 0.68;
        this.camDistance = probe === 'mutated_ship_front' ? 19.5 : 22.5;
        this.controls.maxDistance = 60;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      } else if (probe === 'gully_ship') {
        // v6.4 "Ant check": park ship at the bottom of a true 15-25 m deep, 60-120 m wide gully
        const gully = this.routeDeepRavines[0] ?? this.routeRavines[0];
        if (gully) {
          const alongX = -gully.tangentZ;
          const alongZ = gully.tangentX;
          const alongYaw = Math.atan2(alongX, alongZ);
          const sx = gully.x - alongX * 42;
          const sz = gully.z - alongZ * 42;
          const gy = sampleRenderedTerrainElevation(
            sx,
            sz,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          this.playerRacer.x = sx;
          this.playerRacer.z = sz;
          this.playerRacer.y = computeHoverRestY(gy, 0, 0);
          this.playerRacer.yaw = alongYaw;
          this.playerRacer.speed = 0;
          this.targetSpeedStep = 0;
          this.probeCamTarget = new THREE.Vector3(sx + alongX * 22, gy + 5.5, sz + alongZ * 22);
          this.camYaw = alongYaw + 0.16;
          this.camPolar = 0.12;
          this.camDistance = 38.0;
          this.controls.maxDistance = 120;
          this.cameraInspecting = true;
          this.orbitAutoReturnTimer = 999;
        }
      } else if (probe === 'ridge_ship') {
        // v6.4 "Ant check": park ship right at the foot of a 25-50 m high, 300-800 m long ridge
        const ridge = this.routeYardangs[0];
        if (ridge) {
          const perpX = Math.cos(ridge.yaw);
          const perpZ = -Math.sin(ridge.yaw);
          const fwdX = Math.sin(ridge.yaw);
          const fwdZ = Math.cos(ridge.yaw);
          const sx = ridge.x + perpX * (ridge.width * 0.5 + 40) - fwdX * (ridge.length * 0.14);
          const sz = ridge.z + perpZ * (ridge.width * 0.5 + 40) - fwdZ * (ridge.length * 0.14);
          const py = sampleRenderedTerrainElevation(
            sx,
            sz,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          const yawToRidge = Math.atan2(ridge.x - sx, ridge.z - sz);
          this.playerRacer.x = sx;
          this.playerRacer.z = sz;
          this.playerRacer.y = computeHoverRestY(py, 0, 0);
          this.playerRacer.yaw = yawToRidge - 0.65;
          this.playerRacer.speed = 0;
          this.targetSpeedStep = 0;
          this.probeCamTarget = new THREE.Vector3(
            sx + (ridge.x - sx) * 0.24,
            py + Math.min(18, ridge.height * 0.24),
            sz + (ridge.z - sz) * 0.24,
          );
          this.camYaw = yawToRidge + 0.16;
          this.camPolar = 0.11;
          this.camDistance = 74.0;
          this.controls.maxDistance = 200;
          this.cameraInspecting = true;
          this.orbitAutoReturnTimer = 999;
        }
      } else if (probe === 'observers_sky' && this.alienLayer && this.alienLayer.sailerFlocks.length > 0) {
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, 420);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 38, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 38;
        this.targetSpeedStep = 5;
        this.camYaw = pose.yaw;
        this.camPolar = 0.08;
        this.camDistance = 11.2;
        const flock = this.alienLayer.sailerFlocks[0];
        flock.x = pose.x + pose.tx * 125;
        flock.z = pose.z + pose.tz * 125;
        flock.y = py;
        flock.foldAmount = 0;
        const archs: Array<'caravel_dome' | 'twin_hull_floater' | 'scavenger_barge'> = [
          'caravel_dome',
          'twin_hull_floater',
          'scavenger_barge',
        ];
        flock.members = archs.map((arch, idx) => ({
          offsetX: pose.nx * ((idx - 1) * 44),
          offsetY: 20 + idx * 5,
          offsetZ: pose.nz * ((idx - 1) * 44) + idx * 14,
          scale: 1.0,
          lengthM: 18 + idx * 5,
          architecture: arch,
          phase: idx * 1.4,
        }));
      } else if (probe === 'mutation_wave') {
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, 460);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pose.x;
        this.playerRacer.z = pose.z;
        this.playerRacer.y = computeHoverRestY(py, 0, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        this.camYaw = pose.yaw + 0.55;
        this.camPolar = 0.42;
        this.camDistance = 24;
        this.cameraInspecting = true;
        this.triggerMutation('grav_inversion');
        this.whisperWaveTimerSec = 1.75;
        this.mutGrowthStartTimes.set('grav_inversion', -0.45);
      } else if (probe === 'npc_mutated_overtake') {
        const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, 520);
        const py = sampleRenderedTerrainElevation(
          pose.x,
          pose.z,
          this.sampledPoints,
          params.stage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        this.playerRacer.x = pose.x - pose.nx * 3.8 - pose.tx * 2.5;
        this.playerRacer.z = pose.z - pose.nz * 3.8 - pose.tz * 2.5;
        this.playerRacer.y = computeHoverRestY(py, 48, 0);
        this.playerRacer.yaw = pose.yaw;
        this.playerRacer.speed = 48;
        this.targetSpeedStep = 6;

        const targetNpc = this.racers.find((r) => !r.isPlayer && (r.traits?.length ?? 0) > 0) ?? this.racers[0];
        if (targetNpc && !targetNpc.isPlayer) {
          const showcaseTraits: MutationId[] =
            targetNpc.traits && targetNpc.traits.length >= 2
              ? targetNpc.traits
              : ['sail_fins', 'grav_inversion', 'chromophore'];
          targetNpc.traits = showcaseTraits;
          targetNpc.growthStage = 3;
          targetNpc.mutGrowthById = Object.fromEntries(showcaseTraits.map((m) => [m, 1.0]));
          targetNpc.x = pose.x + pose.nx * 4.2 + pose.tx * 2.0;
          targetNpc.z = pose.z + pose.nz * 4.2 + pose.tz * 2.0;
          const ny = sampleRenderedTerrainElevation(
            targetNpc.x,
            targetNpc.z,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          targetNpc.y = computeHoverRestY(ny, 44, 0.2) + 0.25;
          targetNpc.yaw = pose.yaw;
          targetNpc.speed = 44;
          targetNpc.rig.root.position.set(targetNpc.x, targetNpc.y, targetNpc.z);
          targetNpc.rig.root.rotation.set(0, targetNpc.yaw, 0);
          applyMutationVisualsToRig(targetNpc.rig, showcaseTraits, 1.2, 0.85, true, targetNpc.mutGrowthById);
          this.overtakeDramaTimerSec = 3.0;
          this.overtakeDramaTargetId = targetNpc.id as CharacterId;
          this.overtakeDramaTraits = showcaseTraits;
          this.probeCamTarget = new THREE.Vector3(
            (targetNpc.x + this.playerRacer.x) * 0.5 + pose.nx * 1.1,
            targetNpc.y + 1.4,
            (targetNpc.z + this.playerRacer.z) * 0.5 + pose.nz * 1.1,
          );
          this.camYaw = pose.yaw - 0.72;
          this.camPolar = 0.19;
          this.camDistance = 12.6;
          this.cameraInspecting = true;
        }
      } else if (probe === 'flora_close') {
        const needle = this.alienLayer?.whisperNeedles[0];
        if (needle) {
          const sx = needle.x - 10;
          const sz = needle.z - 14;
          const gy = sampleRenderedTerrainElevation(
            sx,
            sz,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          this.playerRacer.x = sx;
          this.playerRacer.z = sz;
          this.playerRacer.y = computeHoverRestY(gy, 0, 0);
          const yawN = Math.atan2(needle.x - sx, needle.z - sz);
          this.playerRacer.yaw = yawN;
          this.playerRacer.speed = 0;
          this.targetSpeedStep = 0;
          this.probeCamTarget = new THREE.Vector3(needle.x, needle.y + needle.height * 0.42, needle.z);
          this.camYaw = yawN + 0.25;
          this.camPolar = 0.14;
          this.camDistance = 18.5;
          this.cameraInspecting = true;
          this.orbitAutoReturnTimer = 999;
        }
      } else if (probe === 'fauna_close' || probe === 'fauna_far') {
        const animal = this.bigAnimals[0];
        const sky = this.skyPredators[0];
        const target = animal
          ? { x: animal.x, y: animal.y + 3.4, z: animal.z, yaw: animal.yaw }
          : sky
            ? { x: sky.x, y: sky.y + 6, z: sky.z, yaw: sky.orbitAngle }
            : null;
        if (target) {
          // Keep playerRacer within the 850m Harvestman render cull radius without placing ship in front of the creature
          const pxNear = target.x - Math.sin(target.yaw) * 140;
          const pzNear = target.z - Math.cos(target.yaw) * 140;
          const pyNear = sampleRenderedTerrainElevation(
            pxNear,
            pzNear,
            this.sampledPoints,
            params.stage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          this.playerRacer.x = pxNear;
          this.playerRacer.z = pzNear;
          this.playerRacer.y = computeHoverRestY(pyNear, 0, 0);
          this.playerRacer.speed = 0;
          this.targetSpeedStep = 0;
          const distM = probe === 'fauna_close' ? 20 : 350;
          this.probeCamTarget = new THREE.Vector3(target.x, target.y, target.z);
          // Camera orbits at target - sin/cos(camYaw), so +PI looks at the sculpted front head & eyes
          this.camYaw = target.yaw + Math.PI - (probe === 'fauna_close' ? 0.35 : 0.45);
          this.camPolar = probe === 'fauna_close' ? 0.12 : 0.09;
          this.camDistance = distM;
          this.controls.maxDistance = 420;
          this.cameraInspecting = true;
          this.orbitAutoReturnTimer = 999;
        }
      } else if (probe === 'npc_pack_start') {
        // v6.4 Stage start pack overview: show every mutated NPC rival + player lined on the starting grid
        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let count = 0;
        this.playerRacer.speed = 0;
        this.targetSpeedStep = 0;
        for (const r of this.racers) {
          if (!r.isPlayer && r.traits && r.traits.length > 0) {
            r.mutGrowthById = Object.fromEntries(r.traits.map((m) => [m, 1.0]));
            applyMutationVisualsToRig(r.rig, r.traits, 1.0, 0.85, true, r.mutGrowthById);
          }
          r.speed = 0;
          sumX += r.x;
          sumY += r.y;
          sumZ += r.z;
          count += 1;
        }
        const cx = count > 0 ? sumX / count : this.playerRacer.x;
        const cy = count > 0 ? sumY / count : this.playerRacer.y;
        const cz = count > 0 ? sumZ / count : this.playerRacer.z;
        this.probeCamTarget = new THREE.Vector3(cx, cy + 2.8, cz);
        this.camYaw = this.playerRacer.yaw + 0.58;
        this.camPolar = 0.34;
        this.camDistance = 38.0;
        this.controls.maxDistance = 90;
        this.cameraInspecting = true;
        this.orbitAutoReturnTimer = 999;
      }
    }

    if (params.stage.biome === 'crystal') {
      this.renderer.toneMappingExposure = 0.9;
      this.scene.environmentIntensity = 0.14;
      this.hemiLight.color.setHex(0xa69c91);
      this.hemiLight.groundColor.setHex(0x685244);
      this.hemiLight.intensity = 0.6;
      this.keyLight.color.setHex(0xffd49e);
      this.keyLight.intensity = 1.48;
      this.rimLight.color.setHex(0xffb669);
      this.rimLight.intensity = 0.48;
    } else if (params.stage.biome === 'canyon') {
      this.renderer.toneMappingExposure = 0.88;
      this.scene.environmentIntensity = 0.22;
      this.hemiLight.color.setHex(0x6d9cd1);
      this.hemiLight.groundColor.setHex(0x8e593d);
      this.hemiLight.intensity = 0.56;
      this.keyLight.color.setHex(0xffd89c);
      this.keyLight.intensity = 1.44;
      this.rimLight.color.setHex(0xe3c6a8);
      this.rimLight.intensity = 0.26;
    } else {
      this.renderer.toneMappingExposure = 0.84;
      this.scene.environmentIntensity = 0.26;
      this.hemiLight.color.setHex(0x6382b8);
      this.hemiLight.groundColor.setHex(0x261d14);
      this.hemiLight.intensity = 0.4;
      this.keyLight.color.setHex(0xffe1b0);
      this.keyLight.intensity = 0.98;
      this.rimLight.color.setHex(0x38bdf8);
      this.rimLight.intensity = 0.3;
    }

    if (this.bestGhostFrames.length >= 2) {
      this.ghostMesh = createGhostTelemetryMesh();
      const firstPose = this.bestGhostFrames[0];
      this.ghostMesh.position.set(firstPose.x, firstPose.y + 0.08, firstPose.z);
      this.ghostMesh.rotation.y = firstPose.yaw;
      this.scene.add(this.ghostMesh);
    }

    if (this.playerRacer) {
      const probeParam =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('probe') : null;
      const keepProbeCam =
        probeParam === 'barchan_closeup' ||
        probeParam === 'barchan_belt' ||
        probeParam === 'barchan_horizon' ||
        probeParam === 'barchan_side' ||
        probeParam === 'barchan_top' ||
        probeParam === 'barchan_ripple' ||
        probeParam === 'ship_profile' ||
        probeParam === 'ship_3q' ||
        probeParam === 'mutated_ship' ||
        probeParam === 'mutated_ship_front' ||
        probeParam === 'gully_ship' ||
        probeParam === 'ridge_ship' ||
        probeParam === 'npc_mutated_overtake' ||
        probeParam === 'flora_close' ||
        probeParam === 'fauna_close' ||
        probeParam === 'fauna_far' ||
        probeParam === 'observers_sky' ||
        probeParam === 'mutation_wave' ||
        probeParam === 'npc_pack_start';
      if (!keepProbeCam) {
        this.camYaw = this.playerRacer.yaw;
      }
      if (
        !keepProbeCam &&
        probeParam !== 'colossus' &&
        probeParam !== 'harvestman' &&
        probeParam !== 'fish_birds' &&
        probeParam !== 'eroded_mesa' &&
        probeParam !== 'monolith' &&
        probeParam !== 'stilt_strider' &&
        probeParam !== 'worm_hunt' &&
        probeParam !== 'circling_wedgewing' &&
        probeParam !== 'stilt_herd' &&
        probeParam !== 'worm_wave' &&
        probeParam !== 'worm_breach' &&
        probeParam !== 'worm_surf' &&
        probeParam !== 'mine_ruin' &&
        probeParam !== 'predator_duel' &&
        probeParam !== 'reaper_swarm' &&
        probeParam !== 'sky_predator' &&
        probeParam !== 'tumbleweed_close' &&
        probeParam !== 'stone_mimic' &&
        probeParam !== 'squid'
      ) {
        this.camPolar = 0.36;
      }
      if (!keepProbeCam) {
        this.camDistance = 12.2;
      }
      const targetX = this.probeCamTarget ? this.probeCamTarget.x : this.playerRacer.x;
      const targetY = this.probeCamTarget ? this.probeCamTarget.y : this.playerRacer.y + 1.45;
      const targetZ = this.probeCamTarget ? this.probeCamTarget.z : this.playerRacer.z;
      const horiz = this.camDistance * Math.cos(this.camPolar);
      this.camera.position.set(
        targetX - Math.sin(this.camYaw) * horiz,
        targetY + this.camDistance * Math.sin(this.camPolar),
        targetZ - Math.cos(this.camYaw) * horiz,
      );
      this.controls.target.set(targetX, targetY, targetZ);
      this.controls.enabled = this.controlsActive;
      this.controls.update();
      this.camera.lookAt(this.controls.target);
      this.updateAuxiliaryCameras();
      const isCanyon = params.stage.biome === 'canyon';
      this.keyLight.position.set(
        this.playerRacer.x + (isCanyon ? -58 : 42),
        this.playerRacer.y + (isCanyon ? 27 : 54),
        this.playerRacer.z + (isCanyon ? -78 : -68),
      );
      this.keyLight.target.position.set(
        this.playerRacer.x,
        this.playerRacer.y,
        this.playerRacer.z,
      );
      this.keyLight.target.updateMatrixWorld();
    }

    this.audio.setContext(params.stage.stageNumber >= 14 ? 'finale' : params.stage.intensity >= 1.3 ? 'race_intense' : 'race_calm');
    if (reportProgress) {
      this.callbacks.onStageLoadProgress?.(0.94, 'shaders');
      if (!this.isSoftwareGl) {
        this.renderer.compile(this.scene, this.camera);
      }
    }
  }

  private cleanupRaceScene(): void {
    this.cleanupRacersForFastRestart();
    this.forkZone = null;
    this.cachedForkMinimapPoints = [];
    this.cachedMinimapPoints = [];
    this.sampledPoints = [];
    this.cachedNearGeo = [];
    this.weatherFronts = [];
    this.cumulativeMeters = [];
    this.routeSegments = [];
    this.routeCheckpoints = [];
    this.routeGates = [];
    this.routeObstacles = [];
    this.massiveRouteObstacles = [];
    this.routeDecor = [];
    this.routeRavines = [];
    this.routeDeepRavines = [];
    this.bitumenLakes = [];
    this.desertWorm = null;
    this.baitMarker = createBaitMarkerState();
    this.wormWaveSurfing = false;
    this.predatorDuels = [];
    this.skyPredators = [];
    this.skyPredatorExposureSec = 0;
    this.skyDiveShadowState = { active: false, x: 0, y: 0, z: 0, radius: 0, progress01: 0 };
    this.crashedShip = null;
    this.alienArtifacts = [];
    this.horizonMegastructures = [];
    this.artifactBonusFluxite = 0;
    this.bitumenNoticeCooldown = 0;
    this.chasmFallCooldown = 0;
    this.audio.updateShipAmbientHum(0);
    this.worldColliders = [];
    this.crushedFlowerIds.clear();
    this.birdFlocks = [];
    this.bigAnimals = [];
    this.alienLayer = null;
    this.sailerSlowSec = 0;
    this.alienPartsCollected = 0;
    this.alienRadioCooldown = 0;
    this.bendCauses = [];
    this.sandJumpers = [];
    this.wedgewings = [];
    this.reaperSwarms = [];
    this.boneHerders = [];
    this.stiltStriders = [];
    this.duneBelts = [];
    this.cachedMinimapDuneBelts = [];
    this.obstacleCooldowns.clear();
    this.worldColliderCooldowns.clear();
    this.nearMissCooldowns.clear();
    this.collisionCooldowns.clear();
    this.discoveredInRace.clear();
    this.damageLog = [];
    this.floatingEvents = [];
    this.activeBuffs = [];
    this.sessionBoons = [];
    this.bestGhostFrames = [];
    this.recordedGhostFrames = [];
    this.playerGliding = false;
    this.playerGlideElapsedSec = 0;
    this.playerGlideTakeoffY = 0;
    this.currentTarget = null;
    this.activeGateIndex = 0;
    this.routeSpatialIndex = undefined;
    this.whirlwinds = [];
    this.cloudShadows = [];
    this.faunaHerds = [];
    this.faunaTriggeredSegments.clear();
    this.ecologyDrama = createEcologyDramaDirector();
    this.cachedMinimapDeepRavines = [];
    this.cachedMinimapBitumenLakes = [];
    this.cachedMinimapWeatherFronts = [];
    this.cachedMinimapQuicksands = [];
    this.segmentGateTotals = [1, 1, 1];
    this.resetHudSnapshotCaches();
    this.routeYardangs = [];
    this.tumbleweedFlocks = [];
    this.stoneMimics = [];
    this.quicksandPatches = [];
    this.squidFlocks = [];
    this.attackTelemetry = [];
    this.lastIncomingThreats = [];
    this.rawThreatsScratch.length = 0;
    this.threatRivalsScratch.length = 0;
    this.hudMinimapRacersScratch.length = 0;
    this.hudNearbyRavinesScratch.length = 0;
    this.hudWhirlwindsScratch.length = 0;
    this.hudActiveBuffsScratch.length = 0;
    this.harvestmanAnchorsScratch.length = 0;
    this.colossiSpecs = [];
    if (this.terrainBuilt) {
      this.terrainBuilt.dispose();
      this.terrainBuilt = null;
    }
    this.terrainWorldSignature = null;
    this.terrainTextures = null;
    resetDrsAdaptiveState(this.drsState);
  }

  private padIndex=-1;
  private padMask=0;
  private pad:Gamepad|null=null;
  private findPad=()=>{
    try{
      const pads=navigator.getGamepads?.();
      this.padIndex=-1;
      if(pads)for(let i=0;i<pads.length;i++)if(pads[i]?.connected&&pads[i]?.mapping==='standard'){this.padIndex=i;break;}
    }catch{this.padIndex=-1;}
    this.pad=null;this.padMask=0;
  };
  private readPad(){
    if(this.padIndex<0||this.mode!=='race'||this.stagePreparing||this.raceFinished)return;
    this.pad=navigator.getGamepads()[this.padIndex]??null;
    if(!this.pad)return;
    const buttons=this.pad.buttons;
    const mask=(buttons[0]?.pressed?1:0)|(buttons[2]?.pressed?2:0)|(buttons[9]?.pressed?4:0);
    const pressed=mask&~this.padMask;this.padMask=mask;
    if(pressed&4){this.callbacks.onPauseRequested();return;}
    if(this.paused||!this.controlsActive)return;
    if(pressed&1)this.performHop();
    if(pressed&2)this.performDash();
  }
  private bindEvents(): void {
    this.findPad();
    window.addEventListener('gamepadconnected',this.findPad);
    window.addEventListener('gamepaddisconnected',this.findPad);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
    window.addEventListener('pointerup', this.onGlobalPointerUp);
    window.addEventListener('mouseup', this.onGlobalPointerUp);
    window.addEventListener('pointercancel', this.onGlobalPointerCancel);
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointermove', this.onPointerMove);
    dom.addEventListener('pointerdown', this.onPointerDown);
    dom.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('mousedown', this.onMouseDownFallback);
    dom.addEventListener('mouseup', this.onMouseUpFallback);
    dom.addEventListener('contextmenu', this.onContextMenu);
  }

  private onResize = (): void => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.adaptiveDpr);
    this.renderer.setSize(w, h);
    if (this.composer) {
      this.composer.setPixelRatio(this.adaptiveDpr);
      this.composer.setSize(w, h);
    }
    if (this.mode === 'showcase') {
      this.applyShowcaseCamera();
    }
    this.render();
  };

  private onWindowBlur = (): void => {
    this.clearAllInputs();
  };

  private syncMouseButtons(buttons: number): void {
    this.isLeftMouseDown = (buttons & 1) !== 0;
    this.isRightMouseDown = (buttons & 2) !== 0;
    if (this.isLeftMouseDown) this.mouseHeld.add(0);
    else this.mouseHeld.delete(0);
    if (this.isRightMouseDown) this.mouseHeld.add(2);
    else this.mouseHeld.delete(2);
    this.cursorMoveActive = this.isLeftMouseDown && this.isRightMouseDown;
  }

  private onGlobalPointerUp = (e: MouseEvent | PointerEvent): void => {
    this.syncMouseButtons(e.buttons);
    this.controls.enabled = this.controlsActive && this.mode === 'race';
  };

  private onGlobalPointerCancel = (): void => {
    this.isLeftMouseDown = false;
    this.isRightMouseDown = false;
    this.mouseHeld.clear();
    this.cursorMoveActive = false;
    this.controls.enabled = this.controlsActive && this.mode === 'race';
  };

  private onVisibilityChange = (): void => {
    if (document.hidden) {
      this.clearAllInputs();
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.cursorNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.cursorNdcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    const dxPx = e.clientX - this.lastPointerClient.x;
    const dyPx = e.clientY - this.lastPointerClient.y;
    this.lastPointerClient.x = e.clientX;
    this.lastPointerClient.y = e.clientY;

    if (
      this.mode === 'race' &&
      this.controlsActive &&
      !this.paused &&
      !this.raceFinished
    ) {
      // W3C chorded mouse buttons: pressing/releasing a second button emits pointermove with updated e.buttons
      if (e.pointerType === 'mouse' || e.buttons !== undefined) {
        this.syncMouseButtons(e.buttons);
      }
      if (this.isLeftMouseDown || this.isRightMouseDown) {
        const sensitivity = 0.0052;
        this.camYaw -= dxPx * sensitivity;
        this.camPolar = THREE.MathUtils.clamp(this.camPolar + dyPx * sensitivity, 0.14, 1.38);

        const movedPx = Math.hypot(
          e.clientX - this.pointerDownClient.x,
          e.clientY - this.pointerDownClient.y,
        );
        if (movedPx > 4) {
          if (this.isLeftMouseDown && !this.isRightMouseDown) {
            this.cameraInspecting = true;
            this.orbitAutoReturnTimer = 2.8;
          }
          if (this.isRightMouseDown && this.playerRacer && !this.currentTarget) {
            this.playerRacer.yaw = this.camYaw;
            this.cameraInspecting = false;
          }
        }
      }
    }
  };

  private onContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private handleMouseButtonDown(button: number, buttons: number, clientX: number, clientY: number): void {
    this.lastPointerClient.x = clientX;
    this.lastPointerClient.y = clientY;
    this.pointerDownClient.x = clientX;
    this.pointerDownClient.y = clientY;

    if (!this.controlsActive || this.mode !== 'race' || this.paused || this.raceFinished) {
      return;
    }

    if (button === 2) {
      this.rmbDownClient.x = clientX;
      this.rmbDownClient.y = clientY;
      this.rmbDownTimeMs = performance.now();
      if (!this.currentTarget && this.playerRacer) {
        this.playerRacer.yaw = this.camYaw;
      }
    } else if (button > 2) {
      this.mouseHeld.add(button);
    }

    const mask = buttons || (button === 0 ? 1 : button === 2 ? 2 : 0);
    this.syncMouseButtons(mask | (button === 0 ? 1 : button === 2 ? 2 : 0));

    if (this.isLeftMouseDown && this.isRightMouseDown) {
      this.cameraInspecting = false;
    }

    const code = `Mouse${button}`;
    if (code === this.bindings.ability) {
      this.performDash();
    }
  }

  private handleMouseButtonUp(button: number, buttons: number, clientX: number, clientY: number): void {
    const movedRmbPx = Math.hypot(
      clientX - this.rmbDownClient.x,
      clientY - this.rmbDownClient.y,
    );
    const heldRmbMs = performance.now() - this.rmbDownTimeMs;

    if (
      button === 2 &&
      !this.isLeftMouseDown &&
      movedRmbPx < 6 &&
      heldRmbMs < 240 &&
      this.controlsActive &&
      this.mode === 'race' &&
      !this.paused &&
      !this.raceFinished
    ) {
      this.performHop();
    }

    if (button > 2) {
      this.mouseHeld.delete(button);
    }
    const releaseBit = button === 0 ? 1 : button === 2 ? 2 : 0;
    this.syncMouseButtons(buttons & ~releaseBit);
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.handleMouseButtonDown(e.button, e.buttons, e.clientX, e.clientY);
  };

  private onPointerUp = (e: PointerEvent): void => {
    this.handleMouseButtonUp(e.button, e.buttons, e.clientX, e.clientY);
  };

  private onMouseDownFallback = (e: MouseEvent): void => {
    // Handles second chorded mouse button (e.g. LMB while RMB already held) where PointerEvents skips pointerdown
    if (this.mouseHeld.has(e.button)) return;
    this.handleMouseButtonDown(e.button, e.buttons, e.clientX, e.clientY);
  };

  private onMouseUpFallback = (e: MouseEvent): void => {
    if (!this.mouseHeld.has(e.button)) return;
    this.handleMouseButtonUp(e.button, e.buttons, e.clientX, e.clientY);
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    if (this.mode !== 'race') return;

    if (
      e.code === 'Space' ||
      e.code === 'Tab' ||
      e.code === 'ArrowUp' ||
      e.code === 'ArrowDown' ||
      e.code === 'ArrowLeft' ||
      e.code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    const wasHeld = this.keysHeld.has(e.code);

    if (!wasHeld) {
      if (e.code === this.bindings.pause || e.code === 'KeyP' || e.code === 'Escape') {
        this.callbacks.onPauseRequested();
        return;
      }
      if (e.code === 'KeyM') {
        this.callbacks.onMapToggleRequested?.();
        return;
      }
      if (e.code === 'Tab') {
        if (this.callbacks.onJournalToggleRequested) {
          this.callbacks.onJournalToggleRequested();
        } else {
          this.toggleRadar();
        }
        return;
      }
    }

    if (this.paused || this.raceFinished || !this.controlsActive) return;

    this.keysHeld.add(e.code);

    if (!wasHeld) {
      if (e.code === this.bindings.throttle || e.code === 'ArrowUp') {
        this.targetSpeedStep = advanceSpeedStep(this.targetSpeedStep, 1);
        this.throttleHoldAccum = 0;
      } else if (e.code === this.bindings.brake || e.code === 'ArrowDown') {
        this.targetSpeedStep = advanceSpeedStep(this.targetSpeedStep, -1);
        this.brakeHoldAccum = 0;
      } else if (e.code === this.bindings.hop || e.code === 'KeyF') {
        this.performHop();
      } else if (e.code === (this.bindings.backflip ?? 'KeyQ') || e.code === 'KeyQ') {
        this.performBackflip();
      } else if (e.code === (this.bindings.repel ?? 'KeyX') || e.code === 'KeyX') {
        this.performRepel();
      } else if (e.code === (this.bindings.glide ?? 'KeyG') || e.code === 'KeyG') {
        const wasHeld = this.manualGlideHeld;
        this.manualGlideHeld = true;
        if (
          this.playerRacer &&
          shouldAutoJumpIntoGlide({
            glideJustPressed: !wasHeld,
            glideHeld: true,
            isAirborne: this.airborneFromHopOrRamp || this.playerGliding,
            fuelSec: this.glideFuelSec,
          })
        ) {
          this.performHop();
        }
      } else if (e.code === this.bindings.ability) {
        this.performDash();
      } else if (e.code === this.bindings.resetCamera || e.code === 'KeyV') {
        this.resetCamera();
      } else if (e.code === 'KeyR') {
        this.recoverToLastCheckpoint();
      } else if (e.code === 'KeyB') {
        this.deployBaitMarker();
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keysHeld.delete(e.code);
    if (e.code === (this.bindings.glide ?? 'KeyG') || e.code === 'KeyG') {
      this.manualGlideHeld = false;
    }
  };

  private isActionHeld(actionCode: string, altCode?: string): boolean {
    if (this.keysHeld.has(actionCode)) return true;
    if (altCode && this.keysHeld.has(altCode)) return true;
    if (actionCode.startsWith('Mouse')) {
      const btn = Number(actionCode.replace('Mouse', ''));
      if (this.mouseHeld.has(btn)) return true;
    }
    return false;
  }

  // Convert the simulated track (excluding the grid apron) to the charted leg.
  private chartKm(meters:number){
    if(this.isCircuitClosed)return meters/1000;
    const grid=this.cumulativeMeters[12]??0;
    return this.routeKm*THREE.MathUtils.clamp((meters-grid)/Math.max(1,this.totalRouteMeters-24-grid),0,1);
  }

  private getExactDistanceMeters(x: number, z: number, nearestIndex: number): number {
    if (this.cumulativeMeters.length === 0 || this.sampledPoints.length < 2) return 0;
    const idx = Math.max(0, Math.min(this.sampledPoints.length - 1, nearestIndex));
    const baseM = this.cumulativeMeters[idx] ?? 0;
    const pt = this.sampledPoints[idx];
    const nextPt = this.sampledPoints[Math.min(this.sampledPoints.length - 1, idx + 1)];
    const prevPt = this.sampledPoints[Math.max(0, idx - 1)];
    const tx = nextPt.x - prevPt.x;
    const tz = nextPt.z - prevPt.z;
    const len = Math.hypot(tx, tz) || 1;
    const along = ((x - pt.x) * tx + (z - pt.z) * tz) / len;
    return Math.max(0, Math.min(this.totalRouteMeters, baseM + along * UNITS_PER_METER));
  }

  private recoverToLastCheckpoint(): void {
    const p = this.playerRacer;
    if (!p || this.routeCheckpoints.length === 0) return;
    const cp = this.routeCheckpoints[
      Math.max(0, Math.min(this.routeCheckpoints.length - 1, this.lastCheckpointIndex))
    ];
    p.x = cp.x;
    p.y = computeHoverRestY(cp.y, 20, this.elapsedSec);
    p.z = cp.z;
    p.vy = 0;
    p.yaw = cp.yaw;
    p.speed = 20;
    p.lateralVel = 0;
    p.hintIndex = Math.round(cp.progress * Math.max(1, this.sampledPoints.length - 1));
    p.rig.root.visible = true;
    p.rig.shadowPlane.position.y = cp.y - p.y + 0.05;
    this.airborneFromHopOrRamp = false;
    this.ceilingBreaching = false;
    this.ceilingBreachSec = 0;
    this.ceilingGraceRemainingSec = CEILING_GRACE_SEC;
    this.ceilingTetherDropping = false;
    this.ceilingTetherTimer = 0;
    this.currentAltitudeM = HOVER_HEIGHT_M;
    this.targetSpeedStep = Math.max(2, computeSpeedStep(p.speed, this.currentMaxSpeed));
    this.recoveryTimer = 0;
    this.audio.playUiClick(0.95);
    this.spawnParticles(p.x, cp.y + 0.45, p.z, 12, 0x4a7fb5, 8);
  }

  public recoverFromDeathCheckpoint(): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage || this.routeCheckpoints.length === 0) return;

    this.raceFinished = false;
    this.paused = false;
    this.durability = this.maxDurability;
    this.subsystems = createPristineSubsystems();
    this.invulnTimerSec = INVULN_AFTER_HIT_SEC;
    this.bitumenDamageAccum = 0;
    this.fatalSourceId = null;
    this.fatalFromAngleRad = null;
    this.chasmFallCooldown = 1.8;
    this.airborneFromHopOrRamp = false;
    this.ceilingBreaching = false;
    this.ceilingBreachSec = 0;
    this.ceilingGraceRemainingSec = CEILING_GRACE_SEC;
    this.ceilingSirenCooldown = 0;
    this.ceilingTetherDropping = false;
    this.ceilingTetherTimer = 0;
    this.ceilingProbeHoldSec = 0;
    this.currentAltitudeM = HOVER_HEIGHT_M;
    if (this.terrainBuilt) {
      this.terrainBuilt.skyDome.uniforms.uCeilingAlert.value = 0;
    }

    const cp = this.routeCheckpoints[
      Math.max(0, Math.min(this.routeCheckpoints.length - 1, this.lastCheckpointIndex))
    ];
    const cpGroundY = sampleRenderedTerrainElevation(
      cp.x,
      cp.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    p.x = cp.x;
    p.y = computeHoverRestY(cpGroundY, 22, this.elapsedSec);
    p.z = cp.z;
    p.vy = 0;
    p.yaw = cp.yaw;
    p.speed = 22;
    p.lateralVel = 0;
    p.hintIndex = Math.round(cp.progress * Math.max(1, this.sampledPoints.length - 1));
    p.rig.root.visible = true;
    p.rig.root.position.set(p.x, p.y, p.z);
    p.rig.root.rotation.y = p.yaw;
    p.rig.shadowPlane.position.y = cpGroundY - p.y + 0.05;

    const gateIdxAtCp = this.routeGates.findIndex((g) => g.distanceM >= cp.distanceM - 15);
    if (gateIdxAtCp >= 0 && gateIdxAtCp < this.activeGateIndex) {
      this.activeGateIndex = gateIdxAtCp;
      this.terrainBuilt?.setActiveGate(this.activeGateIndex);
    }
    this.missedGateReverseActive = false;
    this.missedGateDistanceM = 0;
    this.gateAlertTimer = 0;
    this.terrainBuilt?.setGateAlert(false);

    this.targetSpeedStep = Math.max(2, computeSpeedStep(p.speed, this.currentMaxSpeed));
    this.recoveryTimer = 0;
    this.camYaw = p.yaw;
    this.clearAllInputs();
    this.audio.playStartResonance();
    this.spawnParticles(p.x, cpGroundY + 0.5, p.z, 16, 0x7fd9a6, 9);
    this.emitHudSnapshot();
  }

  public restartFromCurrentSegment(): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage || this.sampledPoints.length < 4) return;

    const proj = projectPointToServiceRoute(
      p.x,
      p.z,
      this.sampledPoints,
      18,
      this.isCircuitClosed,
      this.forkZone,
      p.hintIndex,
    );
    const playerDistM = this.getExactDistanceMeters(p.x, p.z, proj.nearestIndex);
    let activeSegIdx = 0;
    if (this.routeSegments.length === 3) {
      if (playerDistM >= this.routeSegments[1].endMeters) activeSegIdx = 2;
      else if (playerDistM >= this.routeSegments[0].endMeters) activeSegIdx = 1;
    }

    const seg = this.routeSegments[activeSegIdx];
    const targetDistM = seg && activeSegIdx > 0 ? seg.startMeters + 40 : this.cumulativeMeters[12] ?? 0;
    const pose = sampleSplinePoseAtMeters(this.sampledPoints, this.cumulativeMeters, targetDistM);
    const groundY = sampleRenderedTerrainElevation(
      pose.x,
      pose.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const spawnY = computeHoverRestY(groundY, 0, this.elapsedSec);

    this.raceFinished = false;
    this.paused = false;
    this.durability = this.maxDurability;
    this.subsystems = createPristineSubsystems();
    this.invulnTimerSec = INVULN_AFTER_HIT_SEC;
    this.bitumenDamageAccum = 0;
    this.fatalSourceId = null;
    this.fatalFromAngleRad = null;
    this.chasmFallCooldown = 1.8;
    this.airborneFromHopOrRamp = false;
    this.ceilingBreaching = false;
    this.ceilingBreachSec = 0;
    this.ceilingGraceRemainingSec = CEILING_GRACE_SEC;
    this.ceilingSirenCooldown = 0;
    this.ceilingTetherDropping = false;
    this.ceilingTetherTimer = 0;
    this.ceilingProbeHoldSec = 0;
    this.currentAltitudeM = HOVER_HEIGHT_M;
    if (this.terrainBuilt) {
      this.terrainBuilt.skyDome.uniforms.uCeilingAlert.value = 0;
    }

    p.x = pose.x;
    p.y = spawnY;
    p.z = pose.z;
    p.vy = 0;
    p.yaw = pose.yaw;
    p.speed = 0;
    p.lateralVel = 0;
    p.hintIndex = Math.round(
      (targetDistM / Math.max(1, this.totalRouteMeters)) * Math.max(1, this.sampledPoints.length - 1),
    );
    p.rig.root.visible = true;
    p.rig.root.position.set(p.x, p.y, p.z);
    p.rig.root.rotation.y = p.yaw;
    p.rig.shadowPlane.position.y = groundY - p.y + 0.05;

    let cpIdx = 0;
    for (let i = 0; i < this.routeCheckpoints.length; i++) {
      if (this.routeCheckpoints[i].distanceM <= targetDistM + 20) cpIdx = i;
    }
    this.lastCheckpointIndex = cpIdx;

    const firstSegGateIdx = this.routeGates.findIndex((g) => g.segmentIndex === activeSegIdx + 1);
    if (firstSegGateIdx >= 0) {
      this.activeGateIndex = firstSegGateIdx;
      this.terrainBuilt?.setActiveGate(this.activeGateIndex);
    }
    this.missedGateReverseActive = false;
    this.missedGateDistanceM = 0;
    this.gateAlertTimer = 0;
    this.terrainBuilt?.setGateAlert(false);

    this.targetSpeedStep = 0;
    this.recoveryTimer = 0;
    this.camYaw = p.yaw;
    this.clearAllInputs();
    this.audio.playStartResonance();
    this.spawnParticles(p.x, groundY + 0.5, p.z, 16, 0x7fd9a6, 9);
    this.emitHudSnapshot();
  }

  private groundAt(x:number,z:number){
    return sampleRenderedTerrainElevation(x,z,this.sampledPoints,this.activeStage!.biome,this.routeSpatialIndex,undefined,this.routeRavines,this.routeDeepRavines,this.duneBelts).height;
  }
  private rollWheels(r:RacerEntity,dt:number){
    const cs=Math.cos(r.yaw),sn=Math.sin(r.yaw);
    const list = r.rig.wheels.length > 0 ? r.rig.wheels : r.rig.rollingGear;
    for(let i=0;i<list.length;i++){
      const w=list[i],c=w.parent;
      if(!c||!c.visible)continue;
      const radius=Math.max(0.45,1.85*w.scale.x*c.scale.y);
      const x=w.position.x*c.scale.x,z=w.position.z*c.scale.z;
      const h=this.groundAt(r.x+cs*x+sn*z,r.z-sn*x+cs*z);
      const tilt=x*Math.sin(r.rig.root.rotation.z)-z*Math.sin(r.rig.root.rotation.x);
      const travel=THREE.MathUtils.clamp(h-r.y-tilt,-2.1,-.15);
      w.position.y=THREE.MathUtils.damp(w.position.y,(radius+travel)/c.scale.y,20,dt);
      w.rotation.x=(w.rotation.x+r.speed*dt/radius)%(Math.PI*2);
    }
  }
  private repel(p:RacerEntity){
    if(this.repelCooldownSec>0)return;
    this.repelCooldownSec=REPEL_PULSE_COOLDOWN_SEC;
    this.lastPulse=this.elapsedSec;
    this.phenomena?.pulse(this.elapsedSec,p);
    this.spawnParticles(p.x,p.y,p.z,22,0x9bffdf,30,.7);
    this.audio.playUiClick(1.55);
    this.pushFloatingEvent(`ИМПУЛЬС • ${REPEL_PULSE_RADIUS_M} м`,'boon');
    this.biota?.repelFrom(p.x,p.z,REPEL_PULSE_RADIUS_M);
    if(this.desertWorm){
      applyWormBreakaway(this.desertWorm,p.x,p.z,Math.sin(p.yaw),Math.cos(p.yaw));
      this.wormWaveSurfing=false;
    }
    for(const pack of [this.wedgewings,this.sandJumpers]) for(const w of pack){
      const dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);
      if(d<REPEL_PULSE_RADIUS_M){w.disengagedTimerSec=6.2;w.x+=36*(d?dx/d:1);w.z+=36*(d?dz/d:0);}
    }
    for(const w of this.wedgewings)if(Math.hypot(w.x-p.x,w.z-p.z)<REPEL_PULSE_RADIUS_M){w.disengagedTimerSec=6.2;w.perchTimerSec=3.5;}
    for(const w of this.reaperSwarms){
      const dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);
      if(d<REPEL_PULSE_RADIUS_M){w.disengagedTimerSec=6.0;w.x+=48*(d?dx/d:1);w.z+=48*(d?dz/d:0);}
    }
    for(const w of this.sandJumpers)if(Math.hypot(w.x-p.x,w.z-p.z)<REPEL_PULSE_RADIUS_M){w.disengagedTimerSec=6.5;w.phase='burrowed';}
    // Stage 7.1: Repel affects ALL small & medium creatures (predatory tumbleweeds, herds, stone mimics)
    for(const fl of this.tumbleweedFlocks){
      const dx=fl.x-p.x,dz=fl.z-p.z,d=Math.hypot(dx,dz);
      if(d<REPEL_PULSE_RADIUS_M){
        fl.disengagedTimerSec=6.0;
        fl.x+=42*(d?dx/d:1);fl.z+=42*(d?dz/d:0);
      }
    }
    for(const herd of this.faunaHerds){
      const d=Math.hypot(herd.centerX-p.x,herd.centerZ-p.z);
      if(d<REPEL_PULSE_RADIUS_M){
        herd.panicTimerSec=5.5;
        herd.panicFromX=p.x;herd.panicFromZ=p.z;
      }
    }
    for(const sm of this.stoneMimics){
      const d=Math.hypot(sm.x-p.x,sm.z-p.z);
      if(d<REPEL_PULSE_RADIUS_M){
        sm.phase='dormant';
        sm.openProgress01=0;
      }
    }
    for(const enc of this.predatorDuels){
      if(enc.state==='chasing'){
        enc.state='returning';
        enc.chaseElapsedSec=0;
      }
    }
  }
  private performRepel(): void {
    const p = this.playerRacer;
    if (!p || this.ceilingTetherDropping) return;
    this.repel(p);
    this.emitHudSnapshot();
  }
  private performBackflip(): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage || this.ceilingTetherDropping || this.backflipCooldownSec > 0) return;
    const terrainY = this.groundAt(p.x, p.z);
    const restY = computeHoverRestY(terrainY, p.speed, this.elapsedSec);
    if (p.y <= restY + 3.2) {
      this.backflipCooldownSec = BACKFLIP_COOLDOWN_SEC;
      this.flipAt = this.elapsedSec;
      p.vy = Math.max(p.vy, BACKFLIP_LAUNCH_VY);
      this.airborneFromHopOrRamp = true;
      p.squashScaleY = 1.24;
      p.squashScaleXZ = 0.86;
      this.audio.playHop();
      this.spawnParticles(p.x, terrainY + 0.4, p.z, 16, 0xffbe76, 8.5, 1.45);
      this.pushFloatingEvent('САЛЬТО-БЭКФЛИП', 'boon');
      this.emitHudSnapshot();
    }
  }
  // Pure normal jump — decoupled from backflip and repel pulse (Stage 7.0)
  private performHop(): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage || this.ceilingTetherDropping || this.playerGliding) return;
    const terrainY = sampleRenderedTerrainElevation(
      p.x,
      p.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const restY = computeHoverRestY(terrainY, p.speed, this.elapsedSec);
    if (p.y <= restY + 0.85) {
      p.vy = 13.8;
      this.airborneFromHopOrRamp = true;
      p.squashScaleY = 1.16;
      p.squashScaleXZ = 0.9;
      this.audio.playHop();
      this.spawnParticles(p.x, terrainY + 0.35, p.z, 10, 0xe3c6a8, 5.8, 1.3);
    }
  }

  private getActiveDashBoons(): MutationId[] {
    const out: MutationId[] = [...this.permanentTraits];
    for (const id of this.sessionBoons) {
      if (!out.includes(id)) out.push(id);
    }
    for (const b of this.activeBuffs) {
      if (!out.includes(b.id)) out.push(b.id);
    }
    return out;
  }

  private isPlayerGrabbedOrSnared(): boolean {
    if (!this.playerRacer) return false;
    const p = this.playerRacer;
    if (this.quicksandInPatch) return true;
    if (
      this.desertWorm &&
      this.desertWorm.phase === 'surfacing' &&
      Math.hypot(this.desertWorm.x - p.x, this.desertWorm.z - p.z) < 32
    ) {
      return true;
    }
    for (let i = 0; i < this.predatorDuels.length; i++) {
      const enc = this.predatorDuels[i];
      if (enc.state !== 'chasing') continue;
      for (let j = 0; j < enc.predators.length; j++) {
        const pr = enc.predators[j];
        if (Math.hypot(pr.x - p.x, pr.z - p.z) < 14) return true;
      }
    }
    return false;
  }

  private performDash(): void {
    if (this.abilityCooldown > 0 || !this.playerRacer || this.ceilingTetherDropping) return;
    const p = this.playerRacer;
    const isAirborne =
      this.playerGliding || this.airborneFromHopOrRamp || this.currentAltitudeM > 4.2;
    const isGrabbedOrSnared = this.isPlayerGrabbedOrSnared();
    const activeBoons = this.getActiveDashBoons();

    const dashRes = computeDashAction({
      cooldownSec: this.abilityCooldown,
      currentSpeedMps: p.speed,
      isAirborne,
      airFlashUsedThisJump: this.airFlashUsedThisJump,
      isGrabbedOrSnared,
      activeBoons,
    });
    if (!dashRes.triggered) return;
    this.escapeUntil=this.elapsedSec+2.4;
    this.breachAt=-100;
      if (
        this.desertWorm &&
        (this.desertWorm.phase === 'surfacing' || this.desertWorm.phase === 'telegraph')
      ) {
        applyWormBreakaway(this.desertWorm, p.x, p.z, Math.sin(p.yaw), Math.cos(p.yaw));
        this.wormWaveSurfing=false;
      }


    this.abilityCooldown = dashRes.cooldownSec;
    this.abilitySurgeSec = dashRes.boostDurationSec;
    this.dashForm = dashRes.form;
    this.dashBoostTargetMps = dashRes.boostSpeedMps;
    this.airFlashUsedThisJump = dashRes.airFlashUsedThisJump;

    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);

    if (dashRes.teleportForwardM > 0 && this.activeStage) {
      p.x += fx * dashRes.teleportForwardM;
      p.z += fz * dashRes.teleportForwardM;
      const landedGroundY = sampleRenderedTerrainElevation(
        p.x,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      p.y = Math.max(p.y, landedGroundY + 1.6);
      this.invulnTimerSec = Math.max(this.invulnTimerSec, dashRes.invulnSec);
      this.quicksandInPatch = false;
      this.quicksandSinkingSec = 0;
      this.quicksandSinking01 = 0;
      if (dashRes.breaksGrabOrSnare) {
        for (const enc of this.predatorDuels) {
          if (enc.state === 'chasing') {
            enc.state = 'returning';
            enc.chaseElapsedSec = 0;
          }
        }
      }
    }

    if (dashRes.airHopImpulseVy > 0) {
      p.vy = Math.max(p.vy, dashRes.airHopImpulseVy);
      if (this.playerGliding) {
        this.playerGlideElapsedSec = Math.max(0, this.playerGlideElapsedSec - dashRes.glideExtendSec);
      } else {
        this.airborneFromHopOrRamp = true;
      }
    }

    if (dashRes.form === 'dash_surge') {
      p.speed = Math.min(115, Math.max(p.speed, dashRes.boostSpeedMps));
    } else if (dashRes.boostSpeedMps > p.speed) {
      p.speed = dashRes.boostSpeedMps;
    }

    if (dashRes.healsHull > 0) {
      this.durability = Math.min(this.maxDurability, this.durability + dashRes.healsHull);
    }
    if (dashRes.leavesAcidWakeSec > 0) {
      this.acidWakeSec = Math.max(this.acidWakeSec, dashRes.leavesAcidWakeSec);
    }
    if (dashRes.pullsNearbyPatches) {
      for (let pi = 0; pi < this.patches.length; pi++) {
        const pt = this.patches[pi];
        const dx = p.x - pt.x;
        const dz = p.z - pt.z;
        const dSq = dx * dx + dz * dz;
        if (dSq > 9 && dSq <= 4225) {
          const d = Math.sqrt(dSq);
          pt.x += (dx / d) * Math.min(18, d * 0.45);
          pt.z += (dz / d) * Math.min(18, d * 0.45);
          const pm = this.terrainBuilt?.patchMeshes[pi];
          if (pm) {
            pm.mesh.position.x = pt.x;
            pm.mesh.position.z = pt.z;
          }
        }
      }
    }

    this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.36);
    if (!this.reducedEffects) {
      this.fovKickDeg = Math.max(this.fovKickDeg, 6.8);
    }
    this.audio.playDashWhoosh(dashRes.form);
    this.spawnParticles(
      p.x,
      p.y + 0.65,
      p.z,
      20,
      dashRes.form === 'escape_teleport' ? 0x7fd9a6 : dashRes.form === 'air_flash' ? 0xd89a4a : 0x4a7fb5,
      12,
      1.45,
    );
    this.emitHudSnapshot();
  }

  public deployBaitMarker(): boolean {
    if (
      this.mode !== 'race' ||
      this.paused ||
      this.raceFinished ||
      !this.controlsActive ||
      !this.playerRacer ||
      !this.activeStage
    ) {
      return false;
    }
    const p = this.playerRacer;
    const deployed = deployBaitMarkerRule({
      state: this.baitMarker,
      playerX: p.x,
      playerZ: p.z,
      playerForwardX: Math.sin(p.yaw),
      playerForwardZ: Math.cos(p.yaw),
      sampledPoints: this.sampledPoints,
      biome: this.activeStage.biome,
      spatialIndex: this.routeSpatialIndex,
    });
    if (!deployed) return false;
    this.audio.playBaitThump();
    this.spawnParticles(this.baitMarker.x, this.baitMarker.y + 0.35, this.baitMarker.z, 12, 0x7fd9a6, 7.5, 1.3);
    if (!this.baitMarker.kotylLineSpoken) {
      this.baitMarker.kotylLineSpoken = true;
      this.voiceLine = {
        speaker: 'taka',
        textEn: "Thump away — let's see who's dumber.",
        textRu: 'Стучи, стучи — посмотрим, кто глупее.',
      };
      this.voiceTimerSec = 4.2;
    }
    this.emitHudSnapshot();
    return true;
  }

  private pushFloatingEvent(
    _text: string,
    _tone: 'boon' | 'damage' | 'dose' | 'wild',
  ): void {
    // v5.0: zero system floating pills on screen
    void _text;
    void _tone;
  }

  private spawnParticles(
    x: number,
    y: number,
    z: number,
    count: number,
    colorHex: number,
    speed: number,
    sizeMult = 1,
  ): void {
    const budget = this.graphics === 'low' ? Math.ceil(count * 0.25) : this.graphics === 'medium' ? Math.ceil(count * 0.5) : count;
    for (let i = 0; i < budget; i++) {
      const slot = this.particleCursor;
      const p = this.particlePool[slot];
      this.particleCursor = (slot + 1) % this.particleCount;
      p.active = true;
      p.x = x + (Math.random() - 0.5) * 1.1;
      p.y = y + Math.random() * 0.6;
      p.z = z + (Math.random() - 0.5) * 1.1;
      p.vx = (Math.random() - 0.5) * speed;
      p.vy = 1.5 + Math.random() * speed * 0.6;
      p.vz = (Math.random() - 0.5) * speed;
      p.life = 0;
      p.maxLife = 0.35 + Math.random() * 0.45;
      p.scale = (0.7 + Math.random() * 0.9) * sizeMult;
      p.color.setHex(colorHex);
      this.particleMesh.setColorAt(slot, p.color);
    }
    this.particleHasActive = true;
    this.particleColorsDirty = true;
    this.particleMesh.visible = true;
  }

  private triggerMutation(id: MutationId): void {
    const def = MUTATIONS[id];
    if (!def) return;
    this.discoveredInRace.add(id);
    this.callbacks.onMutationDiscovered(id);
    this.lastMutationEvent = { id, timestamp: performance.now() };
    this.mutGrowthStartTimes.set(id, this.elapsedSec);

    const wow = computeMutationWowReaction(this.raceElapsedSec + this.discoveredInRace.size);
    const p = this.playerRacer;

    if (def.category === 'boon') {
      if (!this.sessionBoons.includes(id)) {
        this.sessionBoons.push(id);
      }
      if (id === 'self_repair') {
        this.durability = Math.min(this.maxDurability, this.durability + def.durabilityDelta);
        this.subsystems = repairSubsystemPartial(this.subsystems, 20);
      }
    } else if (def.category === 'incident') {
      const incidentSrc: DamageSourceId =
        id === 'core_overheat' ? 'core_overheat' : 'short_circuit';
      if (def.durabilityDelta < 0) {
        this.applyNamedDamage(
          incidentSrc,
          Math.abs(def.durabilityDelta),
          p?.x,
          p?.z,
          { grantInvuln: true, floatingPrefix: '! ' },
        );
      }
      if (id === 'short_circuit') {
        this.subsystems.engine = Math.max(10, this.subsystems.engine - 10);
        this.triggerImpactFeedback(0.5, 55);
      }
    }

    // Ensure every triggered mutation visibly manifests its 2-module organ-pair
    const activeDur = def.durationSec > 0 ? def.durationSec : def.category === 'boon' && id !== 'self_repair' ? 999 : 18;
    let existingIdx = -1;
    for (let bi = 0; bi < this.activeBuffs.length; bi++) {
      if (this.activeBuffs[bi].id === id) {
        existingIdx = bi;
        break;
      }
    }
    if (existingIdx >= 0) {
      this.activeBuffs[existingIdx].remainingSec = activeDur;
      this.activeBuffs[existingIdx].durationSec = activeDur;
    } else {
      this.activeBuffs.push({
        id,
        remainingSec: activeDur,
        durationSec: activeDur,
      });
    }

    // "Мутация вау" (§2.20): 200-300 m #7FD9A6 Whisper wave, 0.4 s camera shake, 2.5 s orbital sweep, sound hit, dust mushroom, world reaction
    this.mutationSweepTimer = wow.cameraSweepSec;
    this.mutationSweepDir *= -1;
    this.cameraTrauma = Math.max(this.cameraTrauma, 0.72);
    this.geoglyphFlareSec = 2.4;
    this.audio.playMutationSound(def.category === 'incident');
    this.audio.playMutationWowHit();

    if (p) {
      this.whisperWaveOriginX = p.x;
      this.whisperWaveOriginZ = p.z;
      this.whisperWaveRadiusM = wow.whisperWaveRadiusM;
      this.whisperWaveTimerSec = 1.9;

      // Dust mushroom plume + Whisper #7FD9A6 burst around ship
      this.spawnParticles(p.x, p.y + 0.9, p.z, 24, WHISPER_ALIEN_COLOR_HEX, 13.5, 1.85);
      this.spawnParticles(p.x, p.y + 0.35, p.z, 22, 0xe3c6a8, 11.5, 2.3);

      // World reaction: nearby herds scatter within 300 m, predators freeze & turn heads, worm deflects
      for (let hi = 0; hi < this.faunaHerds.length; hi++) {
        const herd = this.faunaHerds[hi];
        if (Math.hypot(herd.centerX - p.x, herd.centerZ - p.z) <= 300) {
          triggerHerdPanicWave(herd, p.x, p.z, wow.herdPanicSec);
        }
      }
      this.predatorFreezeSec = Math.max(this.predatorFreezeSec, wow.predatorFreezeSec);
      if (this.desertWorm && this.desertWorm.phase !== 'dormant') {
        const wDx = this.desertWorm.x - p.x;
        const wDz = this.desertWorm.z - p.z;
        if (wDx * wDx + wDz * wDz <= 300 * 300) {
          this.desertWorm.yaw += wow.wormDeflectRad;
          this.desertWorm.headingX = Math.sin(this.desertWorm.yaw);
          this.desertWorm.headingZ = Math.cos(this.desertWorm.yaw);
        }
      }
    }
    this.emitHudSnapshot();
  }

  private startLoop(): void {
    const tick = () => {
      if (this.disposed) return;
      const now = performance.now();
      const rawDt = (now - this.lastTimeMs) / 1000;
      this.lastTimeMs = now;
      if(this.mode==='showcase'&&!this.terrainBuilt){this.frameId=requestAnimationFrame(tick);return;}
      this.readPad();
      const totalDt = Math.min(0.16, Math.max(0.001, rawDt));
      const subSteps = totalDt > 0.045 ? Math.min(4, Math.ceil(totalDt / 0.035)) : 1;
      const subDt = totalDt / subSteps;
      for (let s = 0; s < subSteps; s++) {
        this.update(subDt);
      }
      this.render();

      if (this.isSoftwareGl) {
        this.afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    if (this.isSoftwareGl) {
      this.afterDraw(tick);
    } else {
      this.frameId = requestAnimationFrame(tick);
    }
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 24);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private applyNamedDamage(
    sourceId: DamageSourceId,
    rawDamage: number,
    fromX?: number,
    fromZ?: number,
    options?: { grantInvuln?: boolean; ignoreInvuln?: boolean; floatingPrefix?: string },
  ): number {
    if (!options?.ignoreInvuln && this.invulnTimerSec > 0) {
      return 0;
    }
    const dmg = clampDamageHit(rawDamage);
    if (dmg <= 0) return 0;

    const def = DAMAGE_SOURCES[sourceId];
    const p = this.playerRacer;
    let fromAngleRad = 0;
    let fxPos = p?.x ?? 0;
    let fzPos = p?.z ?? 0;
    if (p && fromX !== undefined && fromZ !== undefined) {
      fxPos = fromX;
      fzPos = fromZ;
      fromAngleRad = computeGateCompassBearing(p.x, p.z, p.yaw, fromX, fromZ).relativeBearingRad;
    }

    const fairness = evaluateSourceHitFairness({
      tracker: this.sourceFairnessTracker,
      sourceId,
      elapsedSec: this.raceElapsedSec,
      playerX: p?.x ?? 0,
      playerZ: p?.z ?? 0,
      sourceType: def.type,
    });
    if (!fairness.allowed) {
      return 0;
    }

    if (p && def.type !== 'solid') {
      const segIdx =
        this.routeSegments.length === 3
          ? Math.min(3, Math.max(1, Math.floor(p.progress * 3) + 1)) as 1 | 2 | 3
          : 1;
      const hemi = classifyAttackHemisphere(p.x, p.z, p.yaw, fxPos, fzPos);
      this.attackTelemetry.push({
        sourceId,
        hemisphere: hemi,
        windupSec: 2.0,
        warnSec: hemi === 'rear' ? 3.0 : 5.0,
        segmentIndex: segIdx,
        elapsedSec: this.raceElapsedSec,
        aerialCircleSec:
          sourceId === 'sky_predator' || sourceId === 'wedgewing'
            ? CIRCLE_BEFORE_STRIKE_SEC
            : undefined,
        wasVisibleBeforeStrike: hemi !== 'rear',
      });
      if (this.attackTelemetry.length > 256) {
        this.attackTelemetry.shift();
      }
    }

    if (fairness.triggeredDisengage && p) {
      const pushDist = DISENGAGE_DIST_M;
      const pfx = Math.sin(p.yaw);
      const pfz = Math.cos(p.yaw);
      if (sourceId === 'sky_predator') {
        for (const sp of this.skyPredators) {
          sp.phase = 'circling';
          sp.disengagedTimerSec = DISENGAGE_TIME_SEC;
          sp.cooldownSec = DISENGAGE_TIME_SEC;
          sp.x = p.x + Math.cos(sp.orbitAngle) * pushDist;
          sp.z = p.z + Math.sin(sp.orbitAngle) * pushDist;
        }
        this.skyPredatorExposureSec = 0;
      } else if (sourceId === 'desert_worm' && this.desertWorm) {
        this.desertWorm.phase = 'dormant';
        this.desertWorm.cooldownSec = Math.max(this.desertWorm.cooldownSec, DISENGAGE_TIME_SEC);
        this.desertWorm.x = p.x - pfx * pushDist;
        this.desertWorm.z = p.z - pfz * pushDist;
      } else if (sourceId === 'predator_duel') {
        for (const enc of this.predatorDuels) {
          if (enc.state === 'chasing') {
            enc.state = 'returning';
            for (const pred of enc.predators) {
              pred.hitCooldownSec = DISENGAGE_TIME_SEC;
            }
          }
        }
      } else if (sourceId === 'tumbleweed_whisper') {
        for (const fl of this.tumbleweedFlocks) {
          const dx = fl.x - p.x;
          const dz = fl.z - p.z;
          if (dx * dx + dz * dz < 260 * 260) {
            fl.disengagedTimerSec = DISENGAGE_TIME_SEC;
          }
        }
      } else if (sourceId === 'stone_mimic') {
        for (const sm of this.stoneMimics) {
          const dx = sm.x - p.x;
          const dz = sm.z - p.z;
          if (dx * dx + dz * dz < 120 * 120) {
            sm.disengagedTimerSec = DISENGAGE_TIME_SEC;
            sm.phase = 'dodged';
          }
        }
      } else if (sourceId === 'sand_jumper') {
        for (const sj of this.sandJumpers) {
          const dx = sj.x - p.x;
          const dz = sj.z - p.z;
          if (dx * dx + dz * dz < 180 * 180) {
            sj.disengagedTimerSec = DISENGAGE_TIME_SEC;
            sj.phase = 'burrowed';
          }
        }
      } else if (sourceId === 'wedgewing') {
        for (const ww of this.wedgewings) {
          const dx = ww.x - p.x;
          const dz = ww.z - p.z;
          if (dx * dx + dz * dz < 220 * 220) {
            ww.disengagedTimerSec = DISENGAGE_TIME_SEC;
            ww.phase = 'cooldown_perch';
          }
        }
      } else if (sourceId === 'reaper_swarm') {
        for (const sw of this.reaperSwarms) {
          const dx = sw.x - p.x;
          const dz = sw.z - p.z;
          if (dx * dx + dz * dz < 220 * 220) {
            sw.disengagedTimerSec = DISENGAGE_TIME_SEC;
          }
        }
      } else if (sourceId === 'bone_herder') {
        for (const bh of this.boneHerders) {
          const dx = bh.x - p.x;
          const dz = bh.z - p.z;
          if (dx * dx + dz * dz < 180 * 180) {
            bh.disengagedTimerSec = DISENGAGE_TIME_SEC;
            bh.phase = 'cooldown';
          }
        }
      } else if (sourceId === 'stilt_strider') {
        for (const ss of this.stiltStriders) {
          const dx = ss.x - p.x;
          const dz = ss.z - p.z;
          if (dx * dx + dz * dz < 200 * 200) {
            ss.disengagedTimerSec = DISENGAGE_TIME_SEC;
            ss.phase = 'cooldown';
          }
        }
      }
      this.pushFloatingEvent('THREAT RETREATED (300M / 2M)', 'boon');
    }

    this.durability = Math.max(0, Number((this.durability - dmg).toFixed(1)));
    this.damageLog.push({
      id: this.nextDamageLogId++,
      sourceId,
      nameEn: def.nameEn,
      nameRu: def.nameRu,
      damage: dmg,
      elapsedSec: Number(this.raceElapsedSec.toFixed(1)),
      fromX: fxPos,
      fromZ: fzPos,
      fromAngleRad,
    });
    if (options?.grantInvuln !== false) {
      this.invulnTimerSec = INVULN_AFTER_HIT_SEC;
    }
    if (this.durability <= 0) {
      this.fatalSourceId = sourceId;
      this.fatalFromAngleRad = fromAngleRad;
    }
    const prefix = options?.floatingPrefix ?? '';
    this.pushFloatingEvent(`${prefix}-${Math.round(dmg)} ${def.nameEn}`, 'damage');
    return dmg;
  }

  private triggerImpactFeedback(trauma: number, hitstopMs: number): void {
    if (this.reducedEffects) return;
    this.cameraTrauma = Math.min(1, this.cameraTrauma + trauma);
    // Impacts punch the lens slightly wider, then it settles back.
    this.fovKickDeg = Math.min(6.5, this.fovKickDeg + trauma * 2.6);
    if (hitstopMs > 0) {
      const hitstopSec = Math.min(0.095, Math.max(0, hitstopMs / 1000));
      this.hitstopSec = Math.max(this.hitstopSec, hitstopSec);
      if (hitstopMs >= 45) {
        this.fovKickDeg = Math.min(this.fovKickDeg, -2.4);
      }
    }
  }

  private update(dt: number): void {
    if(!this.paused)this.elapsedSec += dt;
    this.animFrameTick = (this.animFrameTick + 1) & 0x7fffffff;

    // 60-Frame Sliding-Window Dynamic Resolution & Draw Distance Scaling
    if (!this.isSoftwareGl && !this.paused && !this.stagePreparing) {
      const drs = evaluate60FrameDrsStep(
        this.drsState,
        dt,
        this.renderProfile,
        Boolean(this.activeStage?.denseFog),
        this.isSoftwareGl,
      );
      if (drs.changed) {
        if (Math.abs(drs.effectivePixelRatio - this.adaptiveDpr) >= 0.02) {
          this.adaptiveDpr = drs.effectivePixelRatio;
          this.renderer.setPixelRatio(this.adaptiveDpr);
          this.composer?.setPixelRatio(this.adaptiveDpr);
        }
        this.drsAllowComposer = drs.allowComposer;
        this.currentShaderQuality = drs.shaderQuality;
        if (this.terrainBuilt) {
          this.terrainBuilt.terrainUniforms.uShaderQuality.value = drs.shaderQuality;
        }
        this.applyDrawDistanceAndFog(drs.cameraFar, drs.fogFar);
      }
    }

    if (this.mode === 'showcase') {
      this.updateShowcase(dt);
      return;
    }

    if (this.stagePreparing || this.paused || this.raceFinished || !this.activeStage || !this.playerRacer) {
      return;
    }

    // Sim-level hitstop ticks timer, particles, and damped camera shake in real dt while freezing physics impact frame
    if (this.hitstopSec > 0) {
      this.raceElapsedSec += dt;
      this.hitstopSec = Math.max(0, this.hitstopSec - dt);
      this.updateParticles(dt);
      this.updateRaceCamera(dt);
      return;
    }

    this.raceElapsedSec += dt;
    if (this.invulnTimerSec > 0) {
      this.invulnTimerSec = Math.max(0, this.invulnTimerSec - dt);
      if (!this.playerRacer.rig.root.visible) {
        this.playerRacer.rig.root.visible = true;
      }
    } else if (!this.playerRacer.rig.root.visible) {
      this.playerRacer.rig.root.visible = true;
    }
    if (this.threatAudioCooldownSec > 0) {
      this.threatAudioCooldownSec = Math.max(0, this.threatAudioCooldownSec - dt);
    }
    if (this.abilityCooldown > 0) this.abilityCooldown = Math.max(0, this.abilityCooldown - dt);
    if (this.abilitySurgeSec > 0) this.abilitySurgeSec = Math.max(0, this.abilitySurgeSec - dt);
    if (this.acidWakeSec > 0) this.acidWakeSec = Math.max(0, this.acidWakeSec - dt);
    if (this.whisperWaveTimerSec > 0) {
      this.whisperWaveTimerSec = Math.max(0, this.whisperWaveTimerSec - dt);
    }
    if (this.predatorFreezeSec > 0) {
      this.predatorFreezeSec = Math.max(0, this.predatorFreezeSec - dt);
    }
    if (this.geoglyphFlareSec > 0) {
      this.geoglyphFlareSec = Math.max(0, this.geoglyphFlareSec - dt);
    }
    if (this.ventBoostCooldown > 0) this.ventBoostCooldown = Math.max(0, this.ventBoostCooldown - dt);
    if (this.weatherCooldown > 0) this.weatherCooldown = Math.max(0, this.weatherCooldown - dt);
    if (this.whirlwindNoticeCooldown > 0) {
      this.whirlwindNoticeCooldown = Math.max(0, this.whirlwindNoticeCooldown - dt);
    }
    if (this.gateBlockedNoticeTimer > 0) this.gateBlockedNoticeTimer = Math.max(0, this.gateBlockedNoticeTimer - dt);
    if (this.mutationSweepTimer > 0) this.mutationSweepTimer = Math.max(0, this.mutationSweepTimer - dt);
    if (this.overtakeDramaTimerSec > 0) this.overtakeDramaTimerSec = Math.max(0, this.overtakeDramaTimerSec - dt);
    if (this.hudStaticTimer > 0) this.hudStaticTimer = Math.max(0, this.hudStaticTimer - dt);
    if (this.rivalRadioCooldown > 0) this.rivalRadioCooldown = Math.max(0, this.rivalRadioCooldown - dt);
    if (this.sailerSlowSec > 0) this.sailerSlowSec = Math.max(0, this.sailerSlowSec - dt);
    if (this.alienRadioCooldown > 0) this.alienRadioCooldown = Math.max(0, this.alienRadioCooldown - dt);
    if (this.radarHighlightSec > 0) this.radarHighlightSec = Math.max(0, this.radarHighlightSec - dt);
    if (this.quicksandNoticeCooldown > 0) {
      this.quicksandNoticeCooldown = Math.max(0, this.quicksandNoticeCooldown - dt);
    }
    if (this.ambientBossCooldownSec > 0) {
      this.ambientBossCooldownSec = Math.max(0, this.ambientBossCooldownSec - dt);
    }
    if (this.rearAmbushAudioCooldown > 0) {
      this.rearAmbushAudioCooldown = Math.max(0, this.rearAmbushAudioCooldown - dt);
    }
    if (this.gateAlertTimer > 0) {
      this.gateAlertTimer = Math.max(0, this.gateAlertTimer - dt);
    }
    if (this.threatRadioCooldown > 0) {
      this.threatRadioCooldown = Math.max(0, this.threatRadioCooldown - dt);
    }
    if (this.ceilingSirenCooldown > 0) {
      this.ceilingSirenCooldown = Math.max(0, this.ceilingSirenCooldown - dt);
    }
    if (this.voiceTimerSec > 0) {
      this.voiceTimerSec -= dt;
      if (this.voiceTimerSec <= 0) this.voiceLine = null;
    }
    if (this.nearMissCooldowns.size > 0) {
      for (const [key, rem] of this.nearMissCooldowns) {
        if (rem <= dt) this.nearMissCooldowns.delete(key);
        else this.nearMissCooldowns.set(key, rem - dt);
      }
    }
    if (this.collisionCooldowns.size > 0) {
      for (const [key, rem] of this.collisionCooldowns) {
        if (rem <= dt) this.collisionCooldowns.delete(key);
        else this.collisionCooldowns.set(key, rem - dt);
      }
    }
    if (this.obstacleCooldowns.size > 0) {
      for (const [key, rem] of this.obstacleCooldowns) {
        if (rem <= dt) this.obstacleCooldowns.delete(key);
        else this.obstacleCooldowns.set(key, rem - dt);
      }
    }
    if (this.worldColliderCooldowns.size > 0) {
      for (const [key, rem] of this.worldColliderCooldowns) {
        if (rem <= dt) this.worldColliderCooldowns.delete(key);
        else this.worldColliderCooldowns.set(key, rem - dt);
      }
    }

    // Update active buffs timers
    for (let i = this.activeBuffs.length - 1; i >= 0; i--) {
      const b = this.activeBuffs[i];
      if (b.durationSec < 900) {
        b.remainingSec -= dt;
        if (b.remainingSec <= 0) {
          this.activeBuffs.splice(i, 1);
        }
      }
    }

    // 1. Update Player Physics & Mutation State
    const activeIds = this.activeBuffIdsScratch;
    activeIds.length = 0;
    for (let i = 0; i < this.activeBuffs.length; i++) {
      activeIds.push(this.activeBuffs[i].id);
    }
    const stats = computeVehicleStats(
      this.modules,
      this.permanentTraits,
      activeIds,
      this.subsystems,
    );
    this.currentMaxSpeed = stats.maxSpeed;

    const p = this.playerRacer;

    // Weather front zones: subtle crosswind force + sail_fins speed boost
    let weatherSpeedBonus = 0;
    for (const wf of this.weatherFronts) {
      const dx = p.x - wf.x;
      const dz = p.z - wf.z;
      if (dx * dx + dz * dz <= wf.radius * wf.radius) {
        const wfEff = computeWeatherFrontEffect(
          this.activeStage.biome,
          stats.hasSailFin,
          wf.crosswindForce,
        );
        weatherSpeedBonus = wfEff.speedBonus;
        p.lateralVel += wfEff.lateralPush * dt * 0.45;
        if (this.weatherCooldown <= 0) {
          this.weatherCooldown = 4.5;
          this.pushFloatingEvent(
            stats.hasSailFin ? 'TAILWIND +SAIL' : 'CROSSWIND FRONT',
            stats.hasSailFin ? 'boon' : 'wild',
          );
        }
        break;
      }
    }

    const pad=this.controlsActive?this.pad:null;
    const stick=pad?.axes[0]??0;
    const padSteer=Math.abs(stick)>.15?-Math.sign(stick)*(Math.abs(stick)-.15)/.85:0;
    const keyThrottleHeld = (pad?.buttons[7]?.value??0)>.15 ||
      this.isActionHeld(this.bindings.throttle, 'ArrowUp') ||
      Boolean(this.externalInputState.forward);
    const keyBrakeHeld = (pad?.buttons[6]?.value??0)>.15 ||
      this.isActionHeld(this.bindings.brake, 'ArrowDown') ||
      Boolean(this.externalInputState.backward);
    const keyLeftHeld =
      this.isActionHeld(this.bindings.steerLeft, 'ArrowLeft') ||
      Boolean(this.externalInputState.left);
    const keyRightHeld =
      this.isActionHeld(this.bindings.steerRight, 'ArrowRight') ||
      Boolean(this.externalInputState.right);

    const bothMouseHeld = this.isLeftMouseDown && this.isRightMouseDown;
    this.cursorMoveActive = bothMouseHeld && this.touchThrottle === 0 && this.touchSteer === 0;

    // Camera-derived horizontal forward & right vectors for WoW controls + Target Lock
    this.camera.getWorldDirection(_v3CamFwd);
    const targetObj = this.currentTarget;
    const basis = computeWoWMovementBasis({
      cameraFwdX: _v3CamFwd.x,
      cameraFwdZ: _v3CamFwd.z,
      playerYaw: p.yaw,
      playerX: p.x,
      playerZ: p.z,
      targetX: targetObj ? targetObj.position.x : null,
      targetZ: targetObj ? targetObj.position.z : null,
    });

    const throttleInput =
      this.touchThrottle !== 0
        ? this.touchThrottle
        : this.cursorMoveActive
          ? 1
          : (keyThrottleHeld ? 1 : 0) - (keyBrakeHeld ? 1 : 0);

    const steerInput =
      this.touchSteer !== 0
        ? this.touchSteer
        : padSteer || (keyLeftHeld ? 1 : 0) - (keyRightHeld ? 1 : 0);

    const strafeInput =
      this.isRightMouseDown || basis.hasTarget
        ? (keyRightHeld ? 1 : 0) - (keyLeftHeld ? 1 : 0)
        : 0;

    if (
      !this.isLeftMouseDown &&
      !this.isRightMouseDown &&
      (keyThrottleHeld || keyBrakeHeld || steerInput !== 0)
    ) {
      this.cameraInspecting = false;
    }

    const isDrifting = pad?.buttons[1]?.pressed ||
      this.touchDrift ||
      this.isActionHeld(this.bindings.drift) ||
      Boolean(this.externalInputState.drift);

    // Core Overheat stutters throttle; Ravine gravel floor applies -20% speed; v4.5 rings +10% / sailer -20%; v4.7 quicksand -50%
    const ravineSurf = evaluateRavineSurface(p.x, p.z, this.routeRavines);
    const overheatMult = stats.coreLockout ? 0.35 + 0.45 * Math.sin(this.elapsedSec * 18) : 1;
    const surgeBonus = this.abilitySurgeSec > 0 ? 18 : 0;
    const sailerMult = this.sailerSlowSec > 0 ? 0.8 : 1.0;
    const qsStepRes = updateQuicksandPatches({
      patches: this.quicksandPatches,
      dt,
      playerX: p.x,
      playerZ: p.z,
      speed: p.speed,
      maxSpeed: stats.maxSpeed + surgeBonus + weatherSpeedBonus,
      throttleHeld: keyThrottleHeld || this.touchThrottle > 0.1 || this.cursorMoveActive,
      driftHeld: isDrifting,
      sinkingSec: this.quicksandSinkingSec,
    });
    this.quicksandInPatch = qsStepRes.inPatch;
    this.quicksandSinkingSec = qsStepRes.nextSinkingSec;
    this.quicksandSinking01 = qsStepRes.sinking01;
    const quicksandMult = qsStepRes.inPatch ? 0.5 : 1.0;
    const waveSurf = evaluateWormWaveSurf(this.desertWorm, p.x, p.z);
    this.wormWaveSurfing = waveSurf.surfing;
    const waveSurfBonus = waveSurf.speedStepBonus * (stats.maxSpeed / 8);
    const dashSurgeCap =
      this.abilitySurgeSec > 0 && this.dashForm === 'dash_surge'
        ? Math.max(MAX_SPEED_MPS, this.dashBoostTargetMps)
        : MAX_SPEED_MPS;
    const effectiveMaxSpeed = Math.min(
      dashSurgeCap + waveSurfBonus,
      (Math.max(stats.maxSpeed + surgeBonus + weatherSpeedBonus, this.abilitySurgeSec > 0 ? this.dashBoostTargetMps : 0) +
        waveSurfBonus) *
        ravineSurf.speedMult *
        sailerMult *
        quicksandMult,
    );
    if (qsStepRes.inPatch) {
      p.speed = qsStepRes.nextSpeed;
      if (this.quicksandNoticeCooldown <= 0) {
        this.quicksandNoticeCooldown = qsStepRes.escapedWithSurge ? 1.6 : 3.2;
        this.audio.playQuicksandSquelch();
        if (qsStepRes.escapedWithSurge) {
          this.pushFloatingEvent('QUICKSAND BREAKOUT!', 'boon');
          this.spawnParticles(p.x, p.y + 0.3, p.z, 10, WHISPER_ALIEN_COLOR_HEX, 8.0, 1.0);
        }
      }
    }

    // 8-Step Speed Progression & Stepped Cruise Hold (plus LMB+RMB WoW Auto-Run)
    if (this.cursorMoveActive) {
      if (this.targetSpeedStep < 6) {
        this.targetSpeedStep = Math.max(4, this.targetSpeedStep + 1);
      }
      const targetSpd = stepToTargetSpeed(this.targetSpeedStep, effectiveMaxSpeed);
      const launchBoost = p.speed < 20 ? 2.1 : 1.35;
      p.speed = Math.min(
        targetSpd,
        p.speed + stats.acceleration * launchBoost * overheatMult * dt,
      );
    } else if (this.touchThrottle > 0.06) {
      const sliderStep = Math.min(8, Math.max(1, Math.ceil(this.touchThrottle * 8)));
      this.targetSpeedStep = sliderStep;
      const targetSpd = Math.max(
        stepToTargetSpeed(sliderStep, effectiveMaxSpeed),
        this.touchThrottle * effectiveMaxSpeed,
      );
      const launchBoost = p.speed < 20 ? 2.1 : 1.35;
      p.speed = Math.min(targetSpd, p.speed + stats.acceleration * launchBoost * overheatMult * dt);
    } else if (this.touchThrottle < -0.1) {
      this.targetSpeedStep = 0;
      p.speed += stats.acceleration * 1.65 * this.touchThrottle * dt;
    } else {
      if (keyThrottleHeld && !keyBrakeHeld) {
        if (this.targetSpeedStep === 0) this.targetSpeedStep = 1;
        this.throttleHoldAccum += dt;
        while (this.throttleHoldAccum >= 0.22) {
          this.throttleHoldAccum -= 0.22;
          this.targetSpeedStep = advanceSpeedStep(this.targetSpeedStep, 1);
        }
      } else {
        this.throttleHoldAccum = 0;
      }

      if (keyBrakeHeld && !keyThrottleHeld) {
        this.brakeHoldAccum += dt;
        while (this.brakeHoldAccum >= 0.18) {
          this.brakeHoldAccum -= 0.18;
          this.targetSpeedStep = advanceSpeedStep(this.targetSpeedStep, -1);
        }
      } else {
        this.brakeHoldAccum = 0;
      }

      if (keyBrakeHeld && this.targetSpeedStep === 0) {
        p.speed += stats.acceleration * 1.65 * -1 * dt;
      } else if (this.targetSpeedStep > 0) {
        const surfStep = Math.min(8, this.targetSpeedStep + (this.wormWaveSurfing ? 1 : 0));
        const targetSpd = stepToTargetSpeed(surfStep, effectiveMaxSpeed);
        if (p.speed < targetSpd) {
          const launchBoost = p.speed < 20 ? 2.1 : 1.35;
          p.speed = Math.min(
            targetSpd,
            p.speed + stats.acceleration * launchBoost * overheatMult * dt,
          );
        } else if (p.speed > targetSpd) {
          p.speed = Math.max(targetSpd, p.speed - stats.acceleration * 1.6 * dt);
        }
      } else {
        p.speed *= Math.exp(-3.2 * dt);
      }
    }

    // Continuous Open-Terrain Projection (ZERO central corridor penalties!)
    const proj = projectPointToServiceRoute(
      p.x,
      p.z,
      this.sampledPoints,
      18,
      this.isCircuitClosed,
      this.forkZone,
      p.hintIndex,
    );
    if (!proj.onRepairBranch) {
      p.hintIndex = proj.nearestIndex;
    }

    // Soft outer terrain expanse safety bound (±3950 m from expedition area)
    if (proj.distanceFromCenter > 3950) {
      const pushBack = proj.distanceFromCenter - 3950;
      const nx = -proj.tangentZ;
      const nz = proj.tangentX;
      p.x -= nx * Math.sign(proj.signedLateral) * pushBack * 0.6;
      p.z -= nz * Math.sign(proj.signedLateral) * pushBack * 0.6;
    }

    p.speed = Math.max(-16, Math.min(effectiveMaxSpeed, p.speed));

    // WoW Yaw Control:
    // - Target Lock -> smooth slerp toward target
    // - RMB held -> align to camera XZ direction (camYaw)
    // - Otherwise -> classic responsive A/D turning
    if (basis.hasTarget) {
      _curQuat.setFromAxisAngle(_upAxis, p.yaw);
      _targetQuat.setFromAxisAngle(_upAxis, basis.targetYaw);
      _curQuat.slerp(_targetQuat, Math.min(1, 1 - Math.exp(-12 * dt)));
      _euler.setFromQuaternion(_curQuat, 'YXZ');
      p.yaw = _euler.y;
    } else if (this.isRightMouseDown) {
      p.yaw = this.camYaw;
    } else {
      const rawSpeedRatio = Math.min(1, Math.abs(p.speed) / 14);
      const speedRatio =
        throttleInput !== 0 || this.targetSpeedStep > 0 ? Math.max(0.35, rawSpeedRatio) : rawSpeedRatio;
      const driftTurnMult = isDrifting ? 1.48 : 1.0;
      const spasmWave = stats.steeringSpasm ? Math.sin(this.elapsedSec * 9.5) * 1.4 : 0;
      const effectiveSteer = steerInput * stats.handling * driftTurnMult + stats.steeringBias + spasmWave;

      if (Math.abs(p.speed) > 0.2 || throttleInput !== 0 || this.targetSpeedStep > 0) {
        const dirSign = p.speed >= -0.2 ? 1 : -1;
        p.yaw += effectiveSteer * speedRatio * dirSign * dt;
      }
    }
    const speedRatio = Math.min(1, Math.max(0.35, Math.abs(p.speed) / 14));

    // Gravi-Drift ("Грави-дрейф"): controlled momentum-preserving lateral slide with nose yaw lead-in
    const gd = computeGraviDriftStep({
      active: isDrifting,
      steerInput,
      speed: p.speed,
      lateralVel: p.lateralVel,
      gravitySlip: Boolean(stats.gravitySlip),
      dt,
    });
    p.lateralVel = gd.nextLateralVel;
    if (isDrifting && Math.abs(p.speed) > 16) {
      p.speed *= Math.pow(gd.speedRetentionMult, dt * 6);
    }

    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);
    const rx = fz;
    const rz = -fx;

    // v4.3 Salt Whirlwind drift & course perturbation (crystal biome, ZERO hull damage!)
    if (this.whirlwinds.length > 0) {
      updateSaltWhirlwinds(
        this.whirlwinds,
        dt,
        p.x,
        p.z,
        fx,
        fz,
        this.elapsedSec * 120 + this.activeStage.stageNumber * 17,
      );
      const ww = evaluateWhirlwindForce(p.x, p.z, this.whirlwinds);
      if (ww.inWhirlwind) {
        p.x += ww.pushX * dt;
        p.z += ww.pushZ * dt;
        p.lateralVel += (ww.pushX * rx + ww.pushZ * rz) * dt * 2.4;
        p.yaw += ww.yawPerturb * dt;
        if (Math.random() < dt * 16) {
          this.spawnParticles(p.x, p.y + 0.7, p.z, 2, 0xf2efe6, 7.5, 1.45);
        }
        if (this.whirlwindNoticeCooldown <= 0) {
          this.whirlwindNoticeCooldown = 3.5;
          this.pushFloatingEvent('SALT WHIRLWIND — COURSE SHIFT', 'wild');
        }
      }
    }

    // Forward vector movement (along camera XZ forward when auto-running / RMB-steered, or vehicle yaw)
    const moveFwdX = this.cursorMoveActive || (this.isRightMouseDown && !basis.hasTarget) ? basis.forwardX : fx;
    const moveFwdZ = this.cursorMoveActive || (this.isRightMouseDown && !basis.hasTarget) ? basis.forwardZ : fz;
    const strafeSpeed = Math.max(16, Math.abs(p.speed) * 0.52);

    const prevX=p.x,prevZ=p.z;
    p.x += (moveFwdX * p.speed + rx * p.lateralVel * 0.35 + basis.rightX * strafeInput * strafeSpeed) * dt;
    p.z += (moveFwdZ * p.speed + rz * p.lateralVel * 0.35 + basis.rightZ * strafeInput * strafeSpeed) * dt;

    // Reject abrupt cliff steps rather than teleporting the hull up through the rock.
    const rise=this.groundAt(p.x,p.z)-p.y;
    if(rise>1.2+Math.hypot(p.x-prevX,p.z-prevZ)*.86){
      p.x=prevX;p.z=prevZ;p.lateralVel*=.4;p.speed*=.48;
    }
    // Continuous 2D Planetary Terrain Triangle Height (including integrated solid barchan dunes!), Hover Cushion (1-4m) & 15m Ceiling
    const baseTerrainY = sampleRenderedTerrainElevation(
      p.x,
      p.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const vertObs = sampleVerticalObstacleElevation(p.x, p.z, this.routeObstacles);
    const duneSurf = evaluateBarchanDuneSurface(p.x, p.z, this.duneBelts);
    const groundY = baseTerrainY + vertObs.deltaY;
    const hoverRestY = computeHoverRestY(groundY, p.speed, this.elapsedSec);

    this.repelCooldownSec = Math.max(0, this.repelCooldownSec - dt);
    this.backflipCooldownSec = Math.max(0, this.backflipCooldownSec - dt);
    const wantsManualGlide = Boolean(
      this.manualGlideHeld || this.manualGlideToggled || this.externalInputState.glide,
    );
    const isPlayerAirborne = this.airborneFromHopOrRamp || p.y > hoverRestY + 0.8;
    const manualGlideRes = computeManualGlideStep({
      glideHeld: wantsManualGlide,
      isAirborne: isPlayerAirborne,
      py: p.y,
      vy: p.vy,
      groundY,
      restY: hoverRestY,
      fuelSec: this.glideFuelSec,
      maxAltitudeY: baseTerrainY + CEILING_M - 0.8,
      dt,
    });
    this.glideFuelSec = manualGlideRes.nextFuelSec;
    if (manualGlideRes.gliding && !this.ceilingTetherDropping) {
      p.y = Math.max(hoverRestY + 0.15, manualGlideRes.nextPy);
      p.vy = manualGlideRes.nextVy;
      p.speed = Math.min(effectiveMaxSpeed * 1.15, p.speed * (1 + (manualGlideRes.speedMult - 1) * dt));
      this.playerGliding = true;
      this.airborneFromHopOrRamp = true;
      if (Math.random() < dt * 10) {
        this.spawnParticles(p.x - fx * 2.0, p.y - 0.25, p.z - fz * 2.0, 1, WHISPER_ALIEN_COLOR_HEX, 3.6, 0.85);
      }
    } else if (this.ceilingTetherDropping) {
      this.playerGliding = false;
      p.speed *= Math.exp(-3.4 * dt);
      this.targetSpeedStep = 0;
      p.vy = Math.max(-10, p.vy - 12 * dt);
      p.y = Math.max(groundY + 0.35, p.y + p.vy * dt);
      this.ceilingTetherTimer += dt;
      if (p.y <= groundY + 0.45 || this.ceilingTetherTimer >= 1.15) {
        this.fatalSourceId = 'ceiling';
        this.fatalFromAngleRad = 0;
        this.finishRace(true);
        return;
      }
    } else if (this.playerGliding) {
      const glideStep = computeDuneGlideStep({
        py: p.y,
        vy: p.vy,
        hoverRestY,
        glideElapsedSec: this.playerGlideElapsedSec,
        dt,
      });
      p.y = glideStep.nextPy;
      p.vy = glideStep.nextVy;
      this.playerGlideElapsedSec = glideStep.nextGlideElapsedSec;
      this.playerGliding = glideStep.isGliding;
      if (Math.random() < dt * 8) {
        this.spawnParticles(p.x - fx * 1.8, p.y - 0.3, p.z - fz * 1.8, 1, WHISPER_ALIEN_COLOR_HEX, 4.2, 0.9);
      }
      if (glideStep.landed) {
        p.squashScaleY = 0.88;
        p.squashScaleXZ = 1.09;
        this.airFlashUsedThisJump = false;
        this.manualGlideToggled = false;
        this.audio.playDuneLanding();
        this.spawnParticles(p.x, groundY + 0.28, p.z, 9, 0xe3c6a8, 5.2, 1.25);
      }
    } else {
      if (this.ceilingProbeHoldSec > 0) {
        this.ceilingProbeHoldSec = Math.max(0, this.ceilingProbeHoldSec - dt);
        p.vy = Math.max(0, p.vy);
        p.y = Math.max(p.y, baseTerrainY + CEILING_M + 3.4);
      } else {
        p.vy -= 21 * dt;
        p.y += p.vy * dt;
      }
      if (this.airborneFromHopOrRamp) {
        const clamped = clampHopAltitude(p.y, p.vy, baseTerrainY);
        p.y = clamped.py;
        p.vy = clamped.vy;
      }
      if (p.y <= hoverRestY && p.vy <= 0) {
        if (p.vy < -5.8) {
          p.squashScaleY = 0.8;
          p.squashScaleXZ = 1.16;
          p.speed = Math.min(effectiveMaxSpeed, p.speed + 1.8);
          this.spawnParticles(p.x, baseTerrainY + 0.3, p.z, 10, 0x7fd9a6, 6.5, 1.45);
        } else if (p.vy < -3.2) {
          p.squashScaleY = 0.86;
          p.squashScaleXZ = 1.1;
        }
        p.y =
          p.y < groundY + 0.85
            ? Math.max(groundY + 0.85, hoverRestY)
            : THREE.MathUtils.lerp(p.y, hoverRestY, Math.min(1, dt * 16));
        p.vy = 0;
        this.airborneFromHopOrRamp = false;
        this.airFlashUsedThisJump = false;
        if (duneSurf.onCrest && p.speed >= 48) {
          p.vy = computeDuneTakeoffVy(p.speed);
          this.playerGliding = true;
          this.playerGlideElapsedSec = 0;
          this.playerGlideTakeoffY = groundY;
          this.airborneFromHopOrRamp = false;
          p.squashScaleY = 1.18;
          p.squashScaleXZ = 0.89;
          this.rampLaunches += 1;
          this.audio.playHop();
          this.spawnParticles(p.x, groundY + 0.35, p.z, 12, WHISPER_ALIEN_COLOR_HEX, 7.2, 1.35);
          if (!this.voiceLine && this.rivalRadioCooldown <= 0) {
            this.rivalRadioCooldown = 16;
            this.voiceLine = {
              speaker: 'vella',
              textEn: 'Barchan crest! Ride the glide cleanly across the slipface!',
              textRu: 'Гребень бархана! Держи чистое планирование над обрывом!',
            };
            this.voiceTimerSec = 3.8;
          }
        } else if (vertObs.launchVy > 0 && p.speed > 12) {
          p.vy = Math.min(18.5, vertObs.launchVy + Math.min(5.5, p.speed * 0.09));
          this.airborneFromHopOrRamp = true;
          p.speed = Math.min(MAX_SPEED_MPS, p.speed + 2.4);
          p.squashScaleY = 1.2;
          p.squashScaleXZ = 0.87;
          this.rampLaunches += 1;
          this.audio.playHop();
          this.spawnParticles(p.x, baseTerrainY + 0.35, p.z, 12, 0xd89a4a, 7.5, 1.4);
          if (!this.voiceLine && this.rivalRadioCooldown <= 0) {
            this.rivalRadioCooldown = 16;
            this.voiceLine = {
              speaker: 'taka',
              textEn: 'Ridge jump clean, staying low!',
              textRu: 'Прыжок с гребня, держим ниже!',
            };
            this.voiceTimerSec = 3.8;
          }
        }
      }
      if (!this.ceilingTetherDropping) {
        const minGroundClearY = groundY + 0.85;
        if (p.y < minGroundClearY) {
          p.y = minGroundClearY;
          if (p.vy < 0) p.vy = 0;
        }
      }
    }

    this.currentAltitudeM = Math.max(0, p.y - baseTerrainY);
    const effectiveCeilingAlt =
      this.playerGliding && p.y <= this.playerGlideTakeoffY + JUMP_HEIGHT_M + 2.5
        ? Math.min(this.currentAltitudeM, CEILING_M - 0.5)
        : this.currentAltitudeM;
    const ceilRes = stepCeilingMonitor({
      altitudeM: effectiveCeilingAlt,
      prevBreaching: this.ceilingBreaching,
      breachSec: this.ceilingBreachSec,
      dt,
    });
    this.ceilingBreaching = ceilRes.breaching;
    this.ceilingBreachSec = ceilRes.nextBreachSec;
    this.ceilingGraceRemainingSec = ceilRes.graceRemainingSec;
    if (this.terrainBuilt) {
      this.terrainBuilt.skyDome.uniforms.uCeilingAlert.value = THREE.MathUtils.damp(
        this.terrainBuilt.skyDome.uniforms.uCeilingAlert.value,
        ceilRes.breaching || this.ceilingTetherDropping ? 1 : 0,
        10,
        dt,
      );
    }
    if (ceilRes.risingEdge) {
      const cDef = DAMAGE_SOURCES.ceiling;
      this.damageLog.push({
        id: this.nextDamageLogId++,
        sourceId: 'ceiling',
        nameEn: cDef.nameEn,
        nameRu: cDef.nameRu,
        damage: 0,
        elapsedSec: Number(this.raceElapsedSec.toFixed(1)),
        fromX: p.x,
        fromZ: p.z,
        fromAngleRad: 0,
      });
      this.audio.playCeilingSiren();
      this.ceilingSirenCooldown = 0.9;
      this.voiceLine = buildCharacterRadioWarning({
        speakerId: 'omm',
        sourceId: 'ceiling',
        relativeBearingRad: 0,
      });
      this.voiceTimerSec = 3.6;
    } else if (ceilRes.breaching && this.ceilingSirenCooldown <= 0) {
      this.audio.playCeilingSiren();
      this.ceilingSirenCooldown = 0.9;
    }
    if (ceilRes.disqualified && !this.ceilingTetherDropping) {
      this.ceilingTetherDropping = true;
      this.ceilingTetherTimer = 0;
      this.ceilingProbeHoldSec = 0;
      p.vy = -12;
      this.targetSpeedStep = 0;
      this.audio.playCeilingSiren();
    }
    if (isDrifting && Math.abs(p.speed) > 18) {
      const driftDose = 4.2 * dt;
      this.dose += driftDose;
      this.totalDose += driftDose;
    }
    p.squashScaleY = THREE.MathUtils.damp(p.squashScaleY, 1, 10, dt);
    p.squashScaleXZ = THREE.MathUtils.damp(p.squashScaleXZ, 1, 10, dt);

    // v4.4 Salt Flower Crush (ONLY passable visual exception: crunch SFX + petals, ZERO damage, ZERO slow)
    const flowerRes = evaluateSaltFlowerCrush(
      p.x,
      p.z,
      p.y,
      baseTerrainY,
      this.routeDecor,
      this.crushedFlowerIds,
    );
    if (flowerRes.crushed) {
      this.audio.playSaltFlowerCrunch();
      this.terrainBuilt?.hideCrushedSaltFlower(flowerRes.decorId);
      this.spawnParticles(flowerRes.x, flowerRes.y + 0.45, flowerRes.z, 9, 0xe3c6a8, 6.5, 0.9);
    }

    // v5.2 Fish-Birds Flocks («рыбо-птицы»: non-solid, bell-chime scatter & #7FD9A6 droplet burst, zero damage/slow)
    const birdRes = updateBirdFlocks(this.birdFlocks, dt, p.x, p.z, p.speed);
    if (birdRes.triggeredScatter) {
      this.audio.playFishBirdsChime();
      this.spawnParticles(
        birdRes.scatterX,
        birdRes.scatterY,
        birdRes.scatterZ,
        12,
        WHISPER_ALIEN_COLOR_HEX,
        8.2,
        0.95,
      );
    }
    updateBigAnimals(
      this.bigAnimals,
      dt,
      p.x,
      p.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      this.routeRavines,
    );

    // v6.2 Layer of the Uncanny (0 levitating rings; monoliths, 3-type observer ships, stone eaters, thread colonies, earth whale)
    if (this.alienLayer) {
      const monoRes = updateAlienMonoliths(this.alienLayer.monoliths, dt, p.x, p.z);
      if (monoRes.rotatedMonolith) {
        this.triggerAlienRadioLine();
      }

      const sailerRes = updateSailerFlocks(
        this.alienLayer.sailerFlocks,
        dt,
        p.x,
        p.y,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
      );
      if (sailerRes.slowedBySailer && sailerRes.touchedFlock) {
        this.sailerSlowSec = 1.2;
        p.speed *= 0.8;
        this.audio.playSailerWhoosh();
        this.pushFloatingEvent('SAILER VEIL -20% SPD', 'wild');
        this.spawnParticles(p.x, p.y + 1.2, p.z, 10, WHISPER_ALIEN_COLOR_HEX, 5.5, 1.0);
        this.triggerAlienRadioLine();
      }

      const eaterRes = updateStoneEaters(
        this.alienLayer.stoneEaters,
        dt,
        p.x,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        this.routeRavines,
      );
      if (eaterRes.spottedStoneEater) {
        this.triggerAlienRadioLine();
      }

      const threadRes = updateThreadColonies(this.alienLayer.threadColonies, dt, p.x, p.z);
      if (threadRes.harvestedColony && threadRes.partsAwarded > 0) {
        this.alienPartsCollected += threadRes.partsAwarded;
        this.audio.playThreadChime();
        this.pushFloatingEvent(`+${threadRes.partsAwarded} ALIEN PART`, 'boon');
        this.spawnParticles(
          threadRes.harvestedColony.x,
          threadRes.harvestedColony.y + 1.6,
          threadRes.harvestedColony.z,
          12,
          WHISPER_ALIEN_COLOR_HEX,
          6.8,
          1.0,
        );
        this.triggerAlienRadioLine();
      }

      updateEarthWhale(
        this.alienLayer.earthWhale,
        dt,
        p.x,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
      );
    }

    // Objects_9d0b1def Living Alien World Mechanics & Threats (items 2, 3, 4, 5, 6, 7, 8)
    this.bitumenNoticeCooldown = Math.max(0, this.bitumenNoticeCooldown - dt);
    this.chasmFallCooldown = Math.max(0, this.chasmFallCooldown - dt);

    // 2. Deep Ravine Chasm fall penalty (if falling below rim rather than jumping/detouring)
    if (this.routeDeepRavines.length > 0 && this.chasmFallCooldown <= 0) {
      const fallRes = evaluateDeepRavineFall({
        px: p.x,
        py: p.y,
        pz: p.z,
        groundY,
        speed: p.speed,
        durability: this.durability,
        subsystems: this.subsystems,
        difficulty: this.difficulty,
        deepRavines: this.routeDeepRavines,
      });
      if (fallRes.fellInChasm) {
        this.chasmFallCooldown = 1.6;
        p.speed = fallRes.nextSpeed;
        p.y = fallRes.rescueY;
        p.vy = 5.5;
        p.x += fallRes.pushX * 0.45;
        p.z += fallRes.pushZ * 0.45;
        const dmg = this.applyNamedDamage('deep_ravine_fall', fallRes.hullDamage, p.x, p.z);
        if (dmg > 0) {
          this.subsystems = fallRes.nextSubsystems;
          this.triggerImpactFeedback(0.52, 65);
          this.audio.playImpact(1.0);
        }
        this.spawnParticles(p.x, p.y + 0.6, p.z, 14, 0xc1603f, 9);
      }
    }

    // 3. Bitumen Lakes (heavy speed drag & continuous hull corrosion)
    if (this.bitumenLakes.length > 0) {
      const bitRes = evaluateBitumenLakeStep({
        px: p.x,
        pz: p.z,
        dt,
        speed: p.speed,
        maxSpeed: effectiveMaxSpeed,
        durability: this.durability,
        subsystems: this.subsystems,
        difficulty: this.difficulty,
        lakes: this.bitumenLakes,
      });
      if (bitRes.inBitumen && bitRes.lake) {
        p.speed = bitRes.nextSpeed;
        if (this.invulnTimerSec <= 0) {
          this.durability = Math.max(0, Number((this.durability - bitRes.hullDrain).toFixed(2)));
          this.subsystems = bitRes.nextSubsystems;
          this.bitumenDamageAccum += bitRes.hullDrain;
          if (this.bitumenDamageAccum >= 4 || this.durability <= 0) {
            const loggedDmg = clampDamageHit(Math.max(1, this.bitumenDamageAccum));
            const def = DAMAGE_SOURCES.bitumen_lake;
            const fromAngleRad = computeGateCompassBearing(
              p.x,
              p.z,
              p.yaw,
              bitRes.lake.x,
              bitRes.lake.z,
            ).relativeBearingRad;
            this.damageLog.push({
              id: this.nextDamageLogId++,
              sourceId: 'bitumen_lake',
              nameEn: def.nameEn,
              nameRu: def.nameRu,
              damage: loggedDmg,
              elapsedSec: Number(this.raceElapsedSec.toFixed(1)),
              fromX: bitRes.lake.x,
              fromZ: bitRes.lake.z,
              fromAngleRad,
            });
            if (this.durability <= 0) {
              this.fatalSourceId = 'bitumen_lake';
              this.fatalFromAngleRad = fromAngleRad;
            }
            this.pushFloatingEvent(`-${Math.round(loggedDmg)} ${def.nameEn}`, 'damage');
            this.bitumenDamageAccum = 0;
          }
        }
        if (this.bitumenNoticeCooldown <= 0) {
          this.bitumenNoticeCooldown = 2.0;
          this.pushFloatingEvent(DAMAGE_SOURCES.bitumen_lake.nameEn, 'damage');
        }
        if (Math.random() < dt * 12) {
          this.spawnParticles(p.x, p.y + 0.35, p.z, 2, 0x2a2622, 4.2, 0.9);
        }
      }
    }

    // 4. Giant Desert Worm (attracted to >60 km/h or [B] Bait Marker, 2.5s surface wave telegraph, 3-phase breach)
    const baitRes = updateBaitMarker(this.baitMarker, dt);
    if (baitRes.thumped && this.baitMarker.active) {
      this.audio.playBaitThump();
      this.spawnParticles(this.baitMarker.x, this.baitMarker.y + 0.25, this.baitMarker.z, 8, 0x7fd9a6, 6.2, 1.15);
    }
    if (this.desertWorm) {
      const wasActive=this.desertWorm.phase!=='dormant';
      if (this.ambientBossCooldownSec > 0 && this.desertWorm.phase === 'dormant' && !this.baitMarker.active) {
        this.desertWorm.cooldownSec = Math.max(this.desertWorm.cooldownSec, 4.0);
      }
      const wormRes = updateDesertWorm({
        worm: this.desertWorm,
        dt,
        playerX: p.x,
        playerZ: p.z,
        playerSpeedMps: p.speed,
        playerForwardX: fx,
        playerForwardZ: fz,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIndex: this.routeSpatialIndex,
        seedOffset: this.activeStage.stageNumber,
        bait: this.baitMarker,
        speedStep: this.targetSpeedStep,
      });
      if(wasActive&&this.desertWorm.phase==='dormant'){
        // Stage 7.0: ~2x fewer desert worm encounters so desert feels huge & varied
        this.desertWorm.cooldownSec=Math.max(WORM_NATURAL_COOLDOWN_MIN_SEC,3*this.desertWorm.cooldownSec);
      }
      if (wormRes.telegraphStarted) {
        const wDist = Math.hypot(this.desertWorm.x - p.x, this.desertWorm.z - p.z);
        this.audio.playWormTelegraph(TELEGRAPH_TIME_SEC, wDist);
        this.triggerImpactFeedback(0.28, 0);
        this.pushFloatingEvent('SEISMIC RIPPLE — SANDWORM RISING!', 'wild');
      }
      if (this.desertWorm.phase === 'telegraph') {
        if (Math.random() < dt * 16) {
          const wx = this.desertWorm.waveX ?? this.desertWorm.x;
          const wz = this.desertWorm.waveZ ?? this.desertWorm.z;
          this.spawnParticles(wx, this.desertWorm.y + 0.35, wz, 2, 0xe3c6a8, 7.5, 1.5);
        }
        if (Math.random() < dt * 4) {
          this.triggerImpactFeedback(0.14, 0);
        }
      }
      if (wormRes.breachStarted) {
        this.ambientBossCooldownSec = 36;
        for (const sp of this.skyPredators) {
          if (sp.phase === 'circling') sp.cooldownSec = Math.max(sp.cooldownSec, 32);
        }
        this.skyPredatorExposureSec = Math.min(this.skyPredatorExposureSec, 2);
        this.audio.playWormBreach();
        this.spawnParticles(this.desertWorm.x, this.desertWorm.y + 2, this.desertWorm.z, 26, 0xd89a4a, 16, 1.9);
      }
      if (
        wormRes.shockwaveHit &&
        this.elapsedSec >= this.escapeUntil &&
        (this.desertWorm.disengagedTimerSec ?? 0) <= 0
      ) {
        this.breachAt=this.elapsedSec;
        // v6.5 Full non-sticky 20-30m knockback with steering fully preserved
        p.vy = Math.max(p.vy, wormRes.throwVy);
        p.x += wormRes.pushX;
        p.z += wormRes.pushZ;
        const dmg = this.applyNamedDamage(
          'desert_worm',
          wormRes.hullDamage,
          this.desertWorm.x,
          this.desertWorm.z,
        );
        if (dmg > 0) {
          const prevSteering = this.subsystems.steering;
          const prevBias = this.subsystems.steeringBias;
          const nextSubs = applyImpactDamage(
            this.durability,
            this.subsystems,
            24,
            1.2,
            0,
            this.difficulty,
          ).nextSubsystems;
          // Worm shockwave never damages or locks player steering
          nextSubs.steering = prevSteering;
          nextSubs.steeringBias = prevBias;
          this.subsystems = nextSubs;
          this.triggerImpactFeedback(0.65, 85);
        }
      }
    }

    // 5. Predator Duels (flank/front curved approach, >=2s windup roar before lunge; stunned/turn-to-player on Mutation Wow)
    if (this.predatorDuels.length > 0 && this.predatorFreezeSec > 0) {
      for (let ei = 0; ei < this.predatorDuels.length; ei++) {
        const enc = this.predatorDuels[ei];
        for (let pi = 0; pi < enc.predators.length; pi++) {
          const pr = enc.predators[pi];
          if (Math.hypot(pr.x - p.x, pr.z - p.z) <= 300) {
            pr.yaw = Math.atan2(p.x - pr.x, p.z - pr.z);
          }
        }
      }
    } else if (this.predatorDuels.length > 0) {
      const duelRes = updatePredatorDuels({
        duels: this.predatorDuels,
        dt,
        playerX: p.x,
        playerZ: p.z,
        playerForwardX: fx,
        playerForwardZ: fz,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIndex: this.routeSpatialIndex,
      });
      if (duelRes.aggroTriggered) {
        this.audio.playPredatorRoar();
        this.pushFloatingEvent('PREDATORS CHARGING (FRONT FLANK)!', 'wild');
      }
      if (duelRes.chaseDisengaged) {
        this.voiceLine = {
          speaker: 'taka',
          textEn: "Cotyl: shook 'em off!",
          textRu: 'Котыл: отвязались!',
        };
        this.voiceTimerSec = 3.2;
      }
      if (duelRes.biteDamage > 0) {
        let nearPredX = p.x;
        let nearPredZ = p.z;
        let bestDSq = Infinity;
        for (const enc of this.predatorDuels) {
          for (const pr of enc.predators) {
            const pdx = pr.x - p.x;
            const pdz = pr.z - p.z;
            const dSq = pdx * pdx + pdz * pdz;
            if (dSq < bestDSq) {
              bestDSq = dSq;
              nearPredX = pr.x;
              nearPredZ = pr.z;
            }
          }
        }
        p.x += duelRes.pushX * 0.12;
        p.z += duelRes.pushZ * 0.12;
        const dmg = this.applyNamedDamage('predator_duel', duelRes.biteDamage, nearPredX, nearPredZ);
        if (dmg > 0) {
          this.subsystems = applyImpactDamage(
            this.durability,
            this.subsystems,
            22,
            1.2,
            0.35,
            this.difficulty,
          ).nextSubsystems;
          this.triggerImpactFeedback(0.4, 55);
          this.audio.playImpact(0.8);
        }
      }
    }

    // 6. Sky Predators (front-hemisphere dive origin + 2.6 s shadow telegraph)
    if (this.skyPredators.length > 0) {
      if (this.ambientBossCooldownSec > 0) {
        for (const sp of this.skyPredators) {
          if (sp.phase === 'circling') sp.cooldownSec = Math.max(sp.cooldownSec, 4.0);
        }
      }
      const skyRes = updateSkyPredators({
        skyPredators: this.skyPredators,
        openTerrainExposureSec: this.skyPredatorExposureSec,
        dt,
        playerX: p.x,
        playerZ: p.z,
        playerSpeedMps: p.speed,
        playerForwardX: fx,
        playerForwardZ: fz,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIndex: this.routeSpatialIndex,
      });
      this.skyPredatorExposureSec = skyRes.nextExposureSec;
      this.skyDiveShadowState = skyRes.activeShadow;
      if (skyRes.circleStarted) {
        this.audio.playAerialCircling(CIRCLE_BEFORE_STRIKE_SEC);
        this.pushFloatingEvent('SKY PREDATOR CIRCLING OVERHEAD!', 'wild');
      }
      if (skyRes.diveStarted) {
        this.ambientBossCooldownSec = 28;
        if (this.desertWorm && this.desertWorm.phase === 'dormant') {
          this.desertWorm.cooldownSec = Math.max(this.desertWorm.cooldownSec, 28);
        }
        this.audio.playSkyPredatorScreech();
        this.pushFloatingEvent('SKY PREDATOR DIVING — WATCH SHADOW!', 'wild');
      }
      if (skyRes.strikeHit) {
        p.lateralVel += skyRes.knockLateral;
        p.yaw += skyRes.knockYaw;
        let striker = this.skyPredators[0];
        for (let si = 0; si < this.skyPredators.length; si++) {
          const cand = this.skyPredators[si];
          if (cand.strikeHandled && cand.phase === 'recovering') {
            striker = cand;
            break;
          }
        }
        const dmg = this.applyNamedDamage(
          'sky_predator',
          skyRes.hullDamage,
          striker?.strikeX ?? p.x,
          striker?.strikeZ ?? p.z,
        );
        if (dmg > 0) {
          this.subsystems = applyImpactDamage(
            this.durability,
            this.subsystems,
            26,
            1.3,
            skyRes.knockLateral >= 0 ? 0.5 : -0.5,
            this.difficulty,
          ).nextSubsystems;
          this.triggerImpactFeedback(0.52, 72);
          this.audio.playImpact(0.95);
        }
      }
    }

    // 6b. v4.7 Alien Forest: Tumbleweed Whisper Flocks (-5 hull, -1 speed step)
    if (this.tumbleweedFlocks.length > 0) {
      const twRes = updateTumbleweedFlocks({
        flocks: this.tumbleweedFlocks,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIndex: this.routeSpatialIndex,
      });
      if (twRes.hitTriggered) {
        this.targetSpeedStep = advanceSpeedStep(this.targetSpeedStep, -1);
        p.speed *= 0.86;
        this.audio.playTumbleweedBurst();
        const twDmg = this.applyNamedDamage('tumbleweed_whisper', twRes.hullDamage, twRes.hitX, twRes.hitZ);
        if (twDmg > 0) {
          this.triggerImpactFeedback(0.24, 0);
        }
        this.spawnParticles(twRes.hitX, p.y + 0.9, twRes.hitZ, 12, WHISPER_ALIEN_COLOR_HEX, 7.2, 1.0);
      }
    }

    // 6c. v4.7 Alien Forest: Stone Mimics (open at 60 m with hiss, -20 strike at close core)
    if (this.stoneMimics.length > 0) {
      const smRes = updateStoneMimics({
        mimics: this.stoneMimics,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
      });
      if (smRes.openedThisFrame) {
        this.audio.playMimicHiss();
        this.pushFloatingEvent('STONE MIMIC OPENING (60M) — STEER WIDE!', 'wild');
      }
      if (smRes.struck) {
        p.x += smRes.pushX * 0.22;
        p.z += smRes.pushZ * 0.22;
        const dmg = this.applyNamedDamage('stone_mimic', smRes.hullDamage, smRes.strikeX, smRes.strikeZ);
        if (dmg > 0) {
          this.triggerImpactFeedback(0.46, 62);
          this.audio.playImpact(0.9);
          this.spawnParticles(smRes.strikeX, p.y + 1.0, smRes.strikeZ, 14, WHISPER_ALIEN_COLOR_HEX, 8.5, 1.2);
        }
      }
    }

    // 6d. v4.7 Alien Forest: Weathervane Squid Flocks (every 2-3 km, +5s radar highlight)
    if (this.squidFlocks.length > 0) {
      const sqRes = updateSquidFlocks({
        flocks: this.squidFlocks,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        elapsedSec: this.raceElapsedSec,
      });
      if (sqRes.passedFlock) {
        this.radarHighlightSec = Math.max(this.radarHighlightSec, sqRes.radarHighlightSec);
        this.audio.playSquidFlockChime();
        this.pushFloatingEvent('SQUID RADAR BOOST +5S', 'boon');
        this.spawnParticles(
          sqRes.passedFlock.x,
          sqRes.passedFlock.y + 2.6,
          sqRes.passedFlock.z,
          14,
          WHISPER_ALIEN_COLOR_HEX,
          7.0,
          1.1,
        );
      }
    }

    // 6e. v5.1 Threat Menagerie: Sand Jumpers (-15 hull), Wedgewings (-12), Reaper Swarms (-8), Bone Herders (-25)
    if (this.sandJumpers.length > 0) {
      const sjRes = updateSandJumpers({
        jumpers: this.sandJumpers,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        playerYaw: p.yaw,
        playerSpeedMps: p.speed,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIdx: this.routeSpatialIndex,
      });
      if (sjRes.triggeredFunnel) {
        this.spawnParticles(p.x + fx * 30, baseTerrainY + 0.4, p.z + fz * 30, 8, WHISPER_ALIEN_COLOR_HEX, 5.5, 1.1);
      }
      if (sjRes.triggeredLeap) {
        this.audio.playSandJumperLeap();
      }
      if (sjRes.hit) {
        p.x += sjRes.hit.impulseX * 0.14;
        p.z += sjRes.hit.impulseZ * 0.14;
        const dmg = this.applyNamedDamage('sand_jumper', sjRes.hit.damage, sjRes.hit.x, sjRes.hit.z);
        if (dmg > 0) {
          this.triggerImpactFeedback(0.38, 52);
          this.audio.playImpact(0.85);
          this.spawnParticles(sjRes.hit.x, p.y + 0.8, sjRes.hit.z, 12, 0xe3c6a8, 8.0, 1.15);
        }
      }
    }

    if (this.wedgewings.length > 0) {
      const wwRes = updateWedgewings({
        wedgewings: this.wedgewings,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        playerSpeedMps: p.speed,
        playerYaw: p.yaw,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIdx: this.routeSpatialIndex,
      });
      if (wwRes.startedCircle) {
        this.audio.playAerialCircling(CIRCLE_BEFORE_STRIKE_SEC);
        this.pushFloatingEvent('WEDGEWING CIRCLING IN VIEW!', 'wild');
      }
      if (wwRes.startedDive) {
        this.audio.playWedgewingDive();
      }
      if (wwRes.hit) {
        p.x += wwRes.hit.impulseX * 0.14;
        p.z += wwRes.hit.impulseZ * 0.14;
        const dmg = this.applyNamedDamage('wedgewing', wwRes.hit.damage, wwRes.hit.x, wwRes.hit.z);
        if (dmg > 0) {
          this.triggerImpactFeedback(0.36, 50);
          this.audio.playImpact(0.8);
          this.spawnParticles(wwRes.hit.x, p.y + 1.1, wwRes.hit.z, 12, WHISPER_ALIEN_COLOR_HEX, 8.5, 1.1);
        }
      }
    }

    if (this.reaperSwarms.length > 0) {
      const rsRes = updateReaperSwarms({
        swarms: this.reaperSwarms,
        dt,
        timeSec: this.raceElapsedSec,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIdx: this.routeSpatialIndex,
      });
      if (rsRes.hit) {
        p.x += rsRes.hit.impulseX * 0.12;
        p.z += rsRes.hit.impulseZ * 0.12;
        this.audio.playReaperSwarmBuzz();
        const dmg = this.applyNamedDamage('reaper_swarm', rsRes.hit.damage, rsRes.hit.x, rsRes.hit.z);
        if (dmg > 0) {
          this.triggerImpactFeedback(0.28, dmg >= 6 ? 42 : 0);
          this.spawnParticles(rsRes.hit.x, p.y + 0.9, rsRes.hit.z, 10, WHISPER_ALIEN_COLOR_HEX, 7.2, 0.95);
        }
      }
    }

    if (this.boneHerders.length > 0) {
      const bhRes = updateBoneHerders({
        herders: this.boneHerders,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        playerYaw: p.yaw,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIdx: this.routeSpatialIndex,
      });
      if (bhRes.startedFeint) {
        this.audio.playBoneHerderFeint();
      }
      if (bhRes.hit) {
        p.x += bhRes.hit.impulseX * 0.22;
        p.z += bhRes.hit.impulseZ * 0.22;
        p.speed *= 0.72;
        const dmg = this.applyNamedDamage('bone_herder', bhRes.hit.damage, bhRes.hit.x, bhRes.hit.z);
        if (dmg > 0) {
          this.triggerImpactFeedback(0.5, 75);
          this.audio.playImpact(1.0);
          this.spawnParticles(bhRes.hit.x, p.y + 1.0, bhRes.hit.z, 16, 0xe3c6a8, 9.0, 1.3);
        }
      }
    }

    if (this.stiltStriders.length > 0) {
      const ssRes = updateStiltStriders({
        striders: this.stiltStriders,
        dt,
        playerX: p.x,
        playerY: p.y,
        playerZ: p.z,
        playerYaw: p.yaw,
        sampledPoints: this.sampledPoints,
        biome: this.activeStage.biome,
        spatialIdx: this.routeSpatialIndex,
        duneBelts: this.duneBelts,
        tracker: this.sourceFairnessTracker,
        elapsedSec: this.raceElapsedSec,
      });
      if (ssRes.startedWindup) {
        this.audio.playBoneHerderFeint();
      }
      if (ssRes.hit) {
        p.speed *= 0.78;
        const dmg = this.applyNamedDamage(
          'stilt_strider',
          ssRes.hit.damage,
          ssRes.hit.fromX,
          ssRes.hit.fromZ,
        );
        if (dmg > 0) {
          this.triggerImpactFeedback(0.42, 62);
          this.audio.playImpact(0.9);
          this.spawnParticles(ssRes.hit.fromX, p.y + 1.2, ssRes.hit.fromZ, 14, WHISPER_ALIEN_COLOR_HEX, 8.5, 1.15);
        }
      }
    }

    // 7. Crashed Alien Ship ambient hum scaling smoothly with proximity
    if (this.crashedShip) {
      const sdx = p.x - this.crashedShip.x;
      const sdz = p.z - this.crashedShip.z;
      const shipDistSq = sdx * sdx + sdz * sdz;
      const prox01 =
        shipDistSq >= 650 * 650
          ? 0
          : Math.max(0, Math.min(1, 1 - Math.max(0, Math.sqrt(shipDistSq) - 70) / 580));
      this.audio.updateShipAmbientHum(prox01);
    }

    // 8. Alien Artifacts off gate-to-gate lines (+Dose & +Fluxite)
    if (this.alienArtifacts.length > 0) {
      const artRes = updateAlienArtifacts(this.alienArtifacts, p.x, p.z, dt);
      if (artRes.collectedArtifact) {
        this.dose = Math.min(100, this.dose + artRes.doseReward);
        this.totalDose += artRes.doseReward;
        this.artifactBonusFluxite += artRes.fluxReward;
        this.audio.playAlienRingChime();
        this.pushFloatingEvent(
          `ALIEN ARTIFACT +${artRes.doseReward} DOSE / +${artRes.fluxReward} FLUX`,
          'boon',
        );
        this.spawnParticles(
          artRes.collectedArtifact.x,
          artRes.collectedArtifact.y + 1.5,
          artRes.collectedArtifact.z,
          14,
          WHISPER_ALIEN_COLOR_HEX,
          7.5,
          1.2,
        );
      }
    }

    // v4.4+v4.5+v4.6 Unified Solid World Collisions
    // Separation runs EVERY frame regardless of cooldown or invuln -> ZERO pass-throughs!
    const solidRes = resolveSolidWorldCollisions({
      px: p.x,
      py: p.y,
      pz: p.z,
      playerYaw: p.yaw,
      speed: p.speed,
      currentStep: this.targetSpeedStep,
      durability: this.durability,
      subsystems: this.subsystems,
      difficulty: this.difficulty,
      colliders: this.worldColliders,
      bigAnimals: this.bigAnimals,
      stoneEaters: this.alienLayer?.stoneEaters,
      cooldownMap: this.worldColliderCooldowns,
    });
    if (solidRes.collided) {
      p.x += solidRes.pushX;
      p.z += solidRes.pushZ;
      p.speed = solidRes.nextSpeed;
      if (solidRes.damageTriggered) {
        this.targetSpeedStep = solidRes.nextStep;
        const sourceId = resolveColliderDamageSourceId(solidRes.hitCategory, solidRes.hitKind);
        const dmg = this.applyNamedDamage(
          sourceId,
          solidRes.hullDamage,
          solidRes.hitFromX,
          solidRes.hitFromZ,
        );
        if (dmg > 0) {
          this.subsystems = solidRes.nextSubsystems;
          const heavy =
            solidRes.hitCategory === 'landmark' ||
            solidRes.hitCategory === 'gate_pier' ||
            solidRes.hitCategory === 'big_animal' ||
            solidRes.hitCategory === 'alien_monolith';
          this.triggerImpactFeedback(heavy ? 0.48 : 0.26, heavy ? 70 : 35);
          this.audio.playImpact(Math.min(1.2, Math.max(0.35, dmg / 12)));
          this.spawnParticles(p.x, p.y + 0.85, p.z, heavy ? 16 : 10, 0xd89a4a, 10);
        }
      }
    }

    // Check Hop Clear bonus on relief barriers (without duplicating damage already resolved by solidRes)
    const obsRes = evaluatePlayerObstacleStep({
      px: p.x,
      py: p.y,
      pz: p.z,
      groundY: baseTerrainY,
      speed: p.speed,
      currentStep: this.targetSpeedStep,
      durability: this.durability,
      subsystems: this.subsystems,
      playerMassKg: p.massKg,
      difficulty: this.difficulty,
      obstacles: this.routeObstacles,
      cooldownMap: this.obstacleCooldowns,
    });
    if (obsRes.clearedByHop) {
      this.obstacleCooldowns.set(obsRes.obstacleId, 1.1);
      this.hopClears += 1;
      this.dose += 6;
      this.totalDose += 6;
      if (!this.reducedEffects) {
        this.fovKickDeg = Math.max(this.fovKickDeg, 1.8);
      }
      this.pushFloatingEvent('HOP CLEAR +6 DOSE', 'boon');
      this.spawnParticles(p.x, p.y + 0.3, p.z, 8, 0x7fd9a6, 6);
    }

    // Re-enforce post-collision terrain clearance so horizontal push never drops ship under terrain
    if(this.biota){
      let tCursor = 0;
      for (let ri = 0; ri < this.racers.length; ri++) {
        const rc = this.racers[ri];
        if (rc.retired) continue;
        let entry = this.biotaTargetsScratch[tCursor];
        if (!entry) {
          entry = { x: rc.x, y: rc.y, z: rc.z };
          this.biotaTargetsScratch[tCursor] = entry;
        } else {
          entry.x = rc.x;
          entry.y = rc.y;
          entry.z = rc.z;
        }
        tCursor++;
      }
      this.biotaTargetsScratch.length = tCursor;
      const shock=this.biota.update(this.elapsedSec,p.x,p.y,p.z,this.biotaTargetsScratch);
      if(shock>0){
        this.stunUntil=this.elapsedSec+.68;
        if(!this.reducedEffects){this.cameraTrauma=Math.max(this.cameraTrauma,shock);this.fovKickDeg=Math.min(this.fovKickDeg,-2.5);}
      }
      if(this.stunUntil>this.elapsedSec)p.speed*=Math.exp(-dt*.73);
      this.contactFauna(p);
    }
    const finalGroundY=this.groundAt(p.x,p.z);
    if (!this.ceilingTetherDropping && p.y < finalGroundY + 0.85) {
      p.y = finalGroundY + 0.85;
      if (p.vy < 0) p.vy = 0;
    }

    // Suspension damage subtle bounce
    const bounceOffset =
      stats.suspensionBounce > 0.05 && p.speed > 10
        ? Math.sin(this.elapsedSec * 22) * stats.suspensionBounce * 0.14
        : 0;

    // Update player progress & laps
    this.updateRacerProgress(p, proj.progress);

    // Update player rig visuals & align cleanly to natural untouched terrain slopes (skip 4 terrain queries while airborne)
    const groundedFactor = p.y <= hoverRestY + 0.55 ? 1 : 0;
    let targetSlopePitch = 0;
    let targetSlopeRoll = 0;
    if (groundedFactor) {
      const yFwd = sampleRenderedTerrainElevation(
        p.x + fx * 1.9,
        p.z + fz * 1.9,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      const yBack = sampleRenderedTerrainElevation(
        p.x - fx * 1.9,
        p.z - fz * 1.9,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      const yRight = sampleRenderedTerrainElevation(
        p.x + rx * 1.2,
        p.z + rz * 1.2,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      const yLeft = sampleRenderedTerrainElevation(
        p.x - rx * 1.2,
        p.z - rz * 1.2,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
        undefined,
        this.routeRavines,
        this.routeDeepRavines,
        this.duneBelts,
      ).height;
      targetSlopePitch = Math.atan2(yBack - yFwd, 3.8);
      targetSlopeRoll = Math.atan2(yRight - yLeft, 2.4);
    }

    p.rig.root.rotation.order = 'YXZ';
    const renderPosY = this.ceilingTetherDropping
      ? p.y + bounceOffset
      : Math.max(finalGroundY + 0.85, p.y + bounceOffset);
    p.rig.root.position.set(p.x, renderPosY, p.z);
    p.rig.root.rotation.y = p.yaw;
    p.rig.root.rotation.x = THREE.MathUtils.damp(p.rig.root.rotation.x, targetSlopePitch, 12, dt);
    p.rig.root.rotation.z = THREE.MathUtils.damp(p.rig.root.rotation.z, targetSlopeRoll, 12, dt);
    p.rig.bodyGroup.scale.set(p.squashScaleXZ, p.squashScaleY, p.squashScaleXZ);
    const accelPitch = groundedFactor
      ? (throttleInput > 0.1 ? -0.045 : throttleInput < -0.1 ? 0.065 : 0) -
        (this.abilitySurgeSec > 0 ? 0.04 : 0)
      : THREE.MathUtils.clamp(-p.vy * 0.014, -0.14, 0.14);
    const flipRes = computeBackflipPitchRad(this.flipAt >= 0 ? this.elapsedSec - this.flipAt : -1);
    if (flipRes.active) {
      p.rig.bodyGroup.rotation.x = accelPitch + flipRes.pitchRad;
    } else {
      if (this.flipAt >= 0) {
        p.rig.bodyGroup.rotation.x = accelPitch;
        this.flipAt = -100;
      }
      p.rig.bodyGroup.rotation.x = THREE.MathUtils.damp(p.rig.bodyGroup.rotation.x, accelPitch, 9, dt);
    }
    p.rig.bodyGroup.rotation.z = THREE.MathUtils.damp(
      p.rig.bodyGroup.rotation.z,
      -steerInput * (isDrifting ? 0.145 : 0.11) * speedRatio,
      10,
      dt,
    );
    const strutSquashFlare = (1 - p.squashScaleY) * 1.4;
    const airTuck = groundedFactor ? 0 : -0.14;
    for (let idx = 0; idx < p.rig.struts.length; idx++) {
      const st = p.rig.struts[idx];
      const side = idx % 2 === 0 ? 1 : -1;
      st.rotation.z = THREE.MathUtils.damp(
        st.rotation.z,
        side * (0.04 + strutSquashFlare + airTuck) + steerInput * 0.12 * speedRatio,
        10,
        dt,
      );
    }
    const thrusterPulse = 0.88 + 0.18 * Math.sin(this.elapsedSec * 24) + speedRatio * 0.28;
    const thrusterScale = this.ceilingTetherDropping ? 0.35 : thrusterPulse;
    for (let ti = 0; ti < p.rig.thrusters.length; ti++) {
      p.rig.thrusters[ti].scale.setScalar(thrusterScale);
    }
    p.rig.shadowPlane.position.y = baseTerrainY - p.y + 0.05;
    const shadowFade = Math.max(0.12, 0.36 * (1 - this.currentAltitudeM * 0.05));
    (p.rig.shadowPlane.material as THREE.MeshBasicMaterial).opacity = shadowFade;
    if (p.rig.heroHeadGroup) {
      p.rig.heroHeadGroup.rotation.y = THREE.MathUtils.damp(
        p.rig.heroHeadGroup.rotation.y,
        steerInput * 0.28,
        8,
        dt,
      );
      p.rig.heroHeadGroup.rotation.z = THREE.MathUtils.damp(
        p.rig.heroHeadGroup.rotation.z,
        -steerInput * 0.14 * speedRatio,
        8,
        dt,
      );
      p.rig.heroHeadGroup.rotation.x = THREE.MathUtils.damp(
        p.rig.heroHeadGroup.rotation.x,
        throttleInput < -0.1 ? 0.08 : this.abilitySurgeSec > 0 ? -0.06 : 0,
        9,
        dt,
      );
    }
    if (p.rig.steeringWheelGroup) {
      p.rig.steeringWheelGroup.rotation.z = THREE.MathUtils.damp(
        p.rig.steeringWheelGroup.rotation.z,
        -steerInput * 0.44,
        14,
        dt,
      );
    }
    const combinedTraits = this.combinedTraitsScratch;
    combinedTraits.length = 0;
    for (let ti = 0; ti < this.permanentTraits.length; ti++) combinedTraits.push(this.permanentTraits[ti]);
    for (let si = 0; si < this.sessionBoons.length; si++) {
      if (!combinedTraits.includes(this.sessionBoons[si])) combinedTraits.push(this.sessionBoons[si]);
    }
    for (let ai = 0; ai < activeIds.length; ai++) {
      if (!combinedTraits.includes(activeIds[ai])) combinedTraits.push(activeIds[ai]);
    }
    for (let ti = 0; ti < combinedTraits.length; ti++) {
      const mId = combinedTraits[ti];
      const startedAt = this.mutGrowthStartTimes.get(mId);
      this.mutGrowthScratch[mId] =
        startedAt === undefined ? 1.0 : Math.min(1.0, Math.max(0.08, (this.elapsedSec - startedAt) / 1.0));
    }
    applyMutationVisualsToRig(
      p.rig,
      combinedTraits,
      this.elapsedSec,
      this.ceilingTetherDropping ? 0.12 : Math.abs(p.speed) / MAX_SPEED_MPS,
      this.abilitySurgeSec > 0,
      this.mutGrowthScratch,
    );
    this.rollWheels(p,dt);

    if (this.subsystems.engine < 55 && Math.random() < dt * 8) {
      this.spawnParticles(p.x, p.y + 0.6, p.z, 1, 0x2a2622, 3, 1.35);
    }
    if ((stats.hasAcidTrail || this.acidWakeSec > 0) && p.speed > 12 && Math.random() < dt * 16) {
      this.spawnParticles(
        p.x - fx * 2.2,
        p.y + 0.2,
        p.z - fz * 2.2,
        this.acidWakeSec > 0 ? 3 : 1,
        0x7fd9a6,
        this.acidWakeSec > 0 ? 5.2 : 3,
        this.acidWakeSec > 0 ? 1.75 : 1.2,
      );
    }
    // Continuous loose thruster downwash dust/salt plume whenever skimming <= 5.5 m above terrain
    if (!this.ceilingTetherDropping && this.currentAltitudeM < 5.5 && Math.abs(p.speed) > 6) {
      const step = computeSpeedStep(p.speed, stats.maxSpeed);
      if (Math.random() < dt * (10 + step * 3.0)) {
        const dustHex =
          this.activeStage.biome === 'crystal'
            ? 0xf2efe6
            : this.activeStage.biome === 'canyon'
              ? 0xe3b98f
              : this.activeStage.biome === 'spore'
                ? 0x7fd9a6
                : 0xb7aea4;
        const sideSign = Math.random() < 0.5 ? -1.05 : 1.05;
        this.spawnParticles(
          p.x - fx * 2.1 + rx * sideSign,
          baseTerrainY + 0.28,
          p.z - fz * 2.1 + rz * sideSign,
          this.graphics === 'low' ? 1 : 2,
          isDrifting ? 0xd89a4a : dustHex,
          isDrifting ? 6.8 : 4.2,
          1.7,
        );
      }
    }

    const speedStepNorm = computeSpeedStep(p.speed, stats.maxSpeed) / 8;
    this.audio.updateEngineHum(
      !this.ceilingTetherDropping,
      Math.max(Math.abs(p.speed) / MAX_SPEED_MPS, speedStepNorm),
      this.currentAltitudeM,
      this.playerGliding,
    );

    // 2. Resonance Boost Vents + Repair Service Pad + Memory Beacons + Radiation Accumulation
    if (this.forkZone && !this.forkRepairUsed) {
      const rp = this.forkZone.repairPad;
      const dx = p.x - rp.x;
      const dz = p.z - rp.z;
      if (dx * dx + dz * dz <= (rp.radius + 1.1) * (rp.radius + 1.1)) {
        this.forkRepairUsed = true;
        this.durability = Math.min(this.maxDurability, this.durability + 18);
        this.subsystems = repairSubsystemPartial(this.subsystems, 16);
        if (this.terrainBuilt?.repairPadMesh) {
          const mat = this.terrainBuilt.repairPadMesh.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.2;
          mat.opacity = 0.35;
        }
        this.audio.playMutationSound(false);
        this.pushFloatingEvent('REPAIR LOCK +18 HULL', 'boon');
        this.spawnParticles(p.x, p.y + 0.6, p.z, 18, 0x7fd9a6, 9);
      }
    }

    if (this.ventBoostCooldown <= 0) {
      for (let vi = 0; vi < this.vents.length; vi++) {
        const v = this.vents[vi];
        const dx = p.x - v.x;
        const dz = p.z - v.z;
        if (dx * dx + dz * dz <= (v.radius + 0.8) * (v.radius + 0.8)) {
          this.ventBoostCooldown = 1.4;
          p.speed = Math.min(MAX_SPEED_MPS, Math.min(effectiveMaxSpeed + 6, p.speed + 12));
          this.dose += 10;
          this.totalDose += 10;
          this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.22);
          if (!this.reducedEffects) {
            this.fovKickDeg = Math.max(this.fovKickDeg, 3.8);
          }
          this.audio.playMutationSound(false);
          this.pushFloatingEvent('RESONANCE BOOST!', 'boon');
          this.spawnParticles(p.x, p.y + 0.6, p.z, 14, 0xd89a4a, 10);
          break;
        }
      }
    }

    if (this.terrainBuilt) {
      const beaconList = this.terrainBuilt.beaconMeshes;
      for (let bi = 0; bi < beaconList.length; bi++) {
        const bm = beaconList[bi];
        if (bm.data.collected) continue;
        const dx = p.x - bm.data.x;
        const dz = p.z - bm.data.z;
        if (dx * dx + dz * dz <= 14.5) {
          bm.data.collected = true;
          this.beaconsCollected += 1;
          this.beaconRepBonus += 2;
          if (bm.collectedMaterial) {
            bm.crystal.material = bm.collectedMaterial;
            bm.material = bm.collectedMaterial;
          } else {
            bm.material.color.setHex(0x7fd9a6);
            bm.material.emissive.setHex(0x4a7fb5);
            bm.material.emissiveIntensity = 0.45;
          }
          this.audio.playStartResonance();
          this.pushFloatingEvent(`+35◆ ${bm.data.nameEn}`, 'boon');
          this.spawnParticles(bm.data.x, bm.data.y + 2.0, bm.data.z, 16, 0xd89a4a, 9);
          this.voiceLine = {
            speaker: 'taka',
            textEn: `${bm.data.nameEn} — ${bm.data.loreEn}`,
            textRu: `${bm.data.nameRu} — ${bm.data.loreRu}`,
          };
          this.voiceTimerSec = 6.2;
        }
      }
    }

    // Distance Checkpoints (every 4 km) & Sequential Gate Chain (30-40 gates per segment)
    const playerDistM = this.getExactDistanceMeters(p.x, p.z, proj.nearestIndex);
    while (
      this.lastCheckpointIndex + 1 < this.routeCheckpoints.length &&
      playerDistM >= this.routeCheckpoints[this.lastCheckpointIndex + 1].distanceM
    ) {
      this.lastCheckpointIndex += 1;
      const cpKm = Math.round(this.chartKm(this.routeCheckpoints[this.lastCheckpointIndex].distanceM));
      this.pushFloatingEvent(`CHECKPOINT ${cpKm} KM`, 'boon');
    }

    // Stuck-vehicle auto-recovery ONLY when stalled while trying to accelerate
    const stuckOffPath =
      proj.offWornPath &&
      Math.abs(p.speed) < 3 &&
      (throttleInput !== 0 || this.targetSpeedStep > 0);
    if (stuckOffPath) {
      this.recoveryTimer += dt;
      if (this.recoveryTimer >= 4.5) {
        this.recoverToLastCheckpoint();
      }
    } else {
      this.recoveryTimer = 0;
    }

    const gateRes = evaluateGatePassageStep({
      playerX: p.x,
      playerZ: p.z,
      playerDistM,
      activeGateIndex: this.activeGateIndex,
      gates: this.routeGates,
    });
    if (gateRes.passed) {
      const passedGate = this.routeGates[this.activeGateIndex];
      this.activeGateIndex = gateRes.nextActiveGateIndex;
      this.missedGateReverseActive = false;
      this.missedGateDistanceM = 0;
      this.gateAlertTimer = 0;
      this.gateFlashTimestamp = performance.now();
      this.terrainBuilt?.setActiveGate(this.activeGateIndex);
      this.terrainBuilt?.setGateAlert(false);
      if (!this.reducedEffects) {
        this.fovKickDeg = Math.max(this.fovKickDeg, 2.2);
      }
      this.audio.playGatePassChime();
      if (passedGate) {
        const gnx = -passedGate.tangentZ;
        const gnz = passedGate.tangentX;
        const halfW = passedGate.width * 0.5;
        this.spawnParticles(passedGate.x, passedGate.y + 2.2, passedGate.z, 12, 0xd89a4a, 11, 1.35);
        this.spawnParticles(
          passedGate.x - gnx * halfW,
          passedGate.y + 5.0,
          passedGate.z - gnz * halfW,
          6,
          0xe3c6a8,
          9,
          1.3,
        );
        this.spawnParticles(
          passedGate.x + gnx * halfW,
          passedGate.y + 5.0,
          passedGate.z + gnz * halfW,
          6,
          0xe3c6a8,
          9,
          1.3,
        );
      }
    } else if (gateRes.missedGateEvent) {
      this.activeGateIndex = gateRes.nextActiveGateIndex;
      this.missedGateReverseActive = false;
      this.missedGateDistanceM = 0;
      this.gateAlertTimer = 3.2;
      this.terrainBuilt?.setActiveGate(this.activeGateIndex);
      this.terrainBuilt?.setGateAlert(true);
      this.voiceLine = buildCharacterRadioWarning({
        speakerId: 'taka',
        sourceId: 'missed_gate',
        relativeBearingRad: 0,
      });
      this.voiceTimerSec = 3.4;
    } else if (this.gateAlertTimer <= 0) {
      this.missedGateReverseActive = false;
      this.missedGateDistanceM = 0;
      this.terrainBuilt?.setGateAlert(false);
    }

    let activeSegIdx = 0;
    if (this.routeSegments.length === 3) {
      if (playerDistM >= this.routeSegments[1].endMeters) activeSegIdx = 2;
      else if (playerDistM >= this.routeSegments[0].endMeters) activeSegIdx = 1;
    }
    const currentSeg = this.routeSegments[activeSegIdx];
    const segProgress = currentSeg
      ? Math.max(0, Math.min(1, (playerDistM - currentSeg.startMeters) / Math.max(1, currentSeg.lengthMeters)))
      : 0;
    updateCloudShadowPatches(this.cloudShadows, dt, p.x, p.z);
    updateFaunaHerds(
      this.faunaHerds,
      dt,
      this.sampledPoints,
      this.cumulativeMeters,
      playerDistM,
      p.x,
      p.z,
      activeSegIdx + 1,
      segProgress,
      this.faunaTriggeredSegments,
    );
    let activePlayerThreat = Boolean(this.desertWorm && this.desertWorm.phase !== 'dormant');
    if (!activePlayerThreat) {
      for (let i = 0; i < this.skyPredators.length; i++) {
        if (this.skyPredators[i].phase !== 'circling') {
          activePlayerThreat = true;
          break;
        }
      }
    }
    if (!activePlayerThreat) {
      for (let i = 0; i < this.wedgewings.length; i++) {
        const wPhase = this.wedgewings[i].phase;
        if (wPhase === 'circling' || wPhase === 'diving') {
          activePlayerThreat = true;
          break;
        }
      }
    }
    if (!activePlayerThreat) {
      for (let i = 0; i < this.predatorDuels.length; i++) {
        if (this.predatorDuels[i].state === 'chasing') {
          activePlayerThreat = true;
          break;
        }
      }
    }
    const dramaRes = updateEcologyDrama({
      director: this.ecologyDrama,
      dt,
      elapsedSec: this.raceElapsedSec,
      segmentIndex: (activeSegIdx + 1) as 1 | 2 | 3,
      playerX: p.x,
      playerZ: p.z,
      playerYaw: p.yaw,
      activeAttackInProgress: activePlayerThreat,
      faunaHerds: this.faunaHerds,
      whirlwinds: this.whirlwinds,
      sampledPoints: this.sampledPoints,
      biome: this.activeStage.biome,
      seed: this.activeStageSeed,
      spatialIndex: this.routeSpatialIndex,
    });
    if (dramaRes.triggeredEvent?.type === 'worm_hunt') {
      this.pushFloatingEvent('HORIZON WORM HUNT — HERD FLEEING!', 'wild');
      this.audio.playHerdPanicCry();
    } else if (dramaRes.triggeredEvent?.type === 'predator_fight') {
      this.audio.playPredatorRoar();
    } else if (dramaRes.herdPanicStarted) {
      this.audio.playHerdPanicCry();
    }
    if (dramaRes.wormHuntBreachStarted) {
      const wh = this.ecologyDrama.wormHunt;
      this.audio.playWormBreach();
      this.audio.playHerdPanicCry();
      this.spawnParticles(wh.x, wh.y + 4, wh.z, 36, 0xf2e4cc, 18, 2.2);
    }
    if (
      currentSeg &&
      !this.segmentEventDone[activeSegIdx] &&
      playerDistM >= currentSeg.eventMeters - 25
    ) {
      this.segmentEventDone[activeSegIdx] = true;
      this.dose += 12;
      this.totalDose += 12;
      this.pushFloatingEvent(`SECTOR ${activeSegIdx + 1} ANOMALY LOGGED`, 'boon');
    }

    if (this.segmentRadioStage < 2 && activeSegIdx >= 1) {
      this.segmentRadioStage = 2;
      for (const enc of this.predatorDuels) {
        if (enc.state === 'chasing') {
          enc.state = 'returning';
          enc.chaseElapsedSec = 0;
          enc.reattemptCooldownSec = CHASE_REATTEMPT_SEC;
        }
      }
      this.voiceLine = {
        speaker: 'vella',
        textEn: 'Sector 2/3 entered — stay aligned with the gate compass across the ridge.',
        textRu: 'Участок 2/3 — держите курс по компасу ворот через перевал.',
      };
      this.voiceTimerSec = 4.5;
    } else if (this.segmentRadioStage < 3 && activeSegIdx >= 2) {
      this.segmentRadioStage = 3;
      for (const enc of this.predatorDuels) {
        if (enc.state === 'chasing') {
          enc.state = 'returning';
          enc.chaseElapsedSec = 0;
          enc.reattemptCooldownSec = CHASE_REATTEMPT_SEC;
        }
      }
      this.voiceLine = {
        speaker: 'taka',
        textEn: 'Final sector 3/3! Clear the last gates ahead to reach the Airlock!',
        textRu: 'Финальный участок 3/3! Пройдите последние ворота к шлюзу назначения!',
      };
      this.voiceTimerSec = 4.8;
    }

    let insidePatch = false;
    for (let pi = 0; pi < this.patches.length; pi++) {
      const patch = this.patches[pi];
      const dx = p.x - patch.x;
      const dz = p.z - patch.z;
      if (dx * dx + dz * dz <= (patch.radius + 1.1) * (patch.radius + 1.1)) {
        insidePatch = true;
        break;
      }
    }

    const doseRate = insidePatch ? 34 : 2.8;
    const doseGain = doseRate * this.activeStage.intensity * dt;
    this.dose += doseGain;
    this.totalDose += doseGain;

    if (insidePatch && Math.random() < dt * 10) {
      this.spawnParticles(p.x, p.y + 0.4, p.z, 1, 0x7fd9a6, 4);
    }

    if (this.dose >= 100) {
      this.dose -= 100;
      const mutId = rollMutationFromDose(
        this.activeStage.stageNumber,
        this.activeStage.intensity,
      );
      this.triggerMutation(mutId);
    }

    const overallProgress = this.isCircuitClosed
      ? Math.min(1, Math.max(0, (p.totalProgress - 1) / this.activeStage.laps))
      : Math.min(1, Math.max(0, p.progress));
    if (
      this.activeStage.scriptedEvent &&
      !this.scriptedFired &&
      overallProgress >= this.activeStage.scriptedEvent.atProgress
    ) {
      this.scriptedFired = true;
      this.triggerMutation(this.activeStage.scriptedEvent.mutationId);
      if (this.activeStage.scriptedEvent.voiceLine) {
        this.voiceLine = this.activeStage.scriptedEvent.voiceLine;
        this.voiceTimerSec = 6.5;
      }
    }

    if (
      this.activeStage.id === '1_15' &&
      !this.stage15StaticTriggered &&
      overallProgress >= 0.8
    ) {
      this.stage15StaticTriggered = true;
      this.hudStaticTimer = 5.5;
      this.voiceLine = {
        speaker: 'voice',
        textEn: 'TELEMETRY SILENCE — FOLLOW THE ROOT PULSE.',
        textRu: 'РАДИОТИШИНА — ИДИ НА ПУЛЬС КОРНЯ.',
      };
      this.voiceTimerSec = 5.5;
    }

    this.ghostRecordTimer += dt;
    if (this.ghostRecordTimer >= 0.25 && this.recordedGhostFrames.length < 1200) {
      this.ghostRecordTimer = 0;
      this.recordedGhostFrames.push({
        t: Number(this.raceElapsedSec.toFixed(2)),
        x: Number(p.x.toFixed(2)),
        y: Number(p.y.toFixed(2)),
        z: Number(p.z.toFixed(2)),
        yaw: Number(p.yaw.toFixed(3)),
      });
    }
    if (this.ghostMesh && this.bestGhostFrames.length >= 2) {
      const gPose = sampleGhostPose(this.bestGhostFrames, this.raceElapsedSec);
      if (gPose) {
        this.ghostMesh.visible = true;
        this.ghostMesh.position.set(gPose.x, gPose.y + 0.08, gPose.z);
        this.ghostMesh.rotation.y = gPose.yaw;
      }
    }

    const playerHasHolo = activeIds.includes('holo_decoy');
    this.biota?.getThreatPositions(this.biotaThreatsScratch);
    let nearestMutatedNpc: RacerEntity | null = null;
    let nearestMutatedDist = Infinity;
    for (const r of this.racers) {
      if (r.isPlayer) continue;
      if (r.retired) {
        // Stage 7.1: Respawn defeated NPC rivals after a brief timer so all 10 racers stay on track
        r.respawnTimerSec = (r.respawnTimerSec ?? NPC_RESPAWN_DELAY_SEC) - dt;
        if (r.respawnTimerSec <= 0) {
          r.retired = false;
          r.hull = 100;
          r.invulnUntilSec = this.raceElapsedSec + NPC_RESPAWN_INVULN_SEC;
          const sp = this.sampledPoints[Math.max(0, Math.min(this.sampledPoints.length - 2, r.hintIndex ?? 12))];
          const spNext = this.sampledPoints[Math.min(this.sampledPoints.length - 1, (r.hintIndex ?? 12) + 1)];
          const stx = spNext.x - sp.x;
          const stz = spNext.z - sp.z;
          const slen = Math.hypot(stx, stz) || 1;
          const snx = -stz / slen;
          const snz = stx / slen;
          r.x = sp.x + snx * r.lateralTarget;
          r.z = sp.z + snz * r.lateralTarget;
          r.y = this.groundAt(r.x, r.z) + 2.2;
          r.yaw = Math.atan2(stx, stz);
          r.speed = Math.max(24, (this.playerRacer?.speed ?? 38) * 0.85);
          r.rig.root.visible = true;
          this.spawnParticles(r.x, r.y, r.z, 18, 0x38bdf8, 12, 1.4);
        }
        continue;
      }
      this.updateAiRacer(r, dt, playerHasHolo, playerDistM);
      if(r.retired)continue;
      if ((r.traits?.length ?? 0) > 0) {
        const dNpc = Math.hypot(r.x - p.x, r.z - p.z);
        if (dNpc < nearestMutatedDist) {
          nearestMutatedDist = dNpc;
          nearestMutatedNpc = r;
        }
      }
    }

    if (
      nearestMutatedNpc &&
      nearestMutatedNpc.traits &&
      nearestMutatedNpc.traits.length > 0 &&
      !this.mutatedNpcRadioFired &&
      this.raceElapsedSec > 6 &&
      nearestMutatedDist <= 350 &&
      !this.voiceLine
    ) {
      this.mutatedNpcRadioFired = true;
      const callout = buildNpcMutationRadarCallout(
        nearestMutatedNpc.id as CharacterId,
        nearestMutatedNpc.traits,
      );
      this.voiceLine = {
        speaker: 'call',
        textEn: callout.calloutEn,
        textRu: callout.calloutRu,
      };
      this.voiceTimerSec = 5.2;
      this.radarHighlightSec = Math.max(this.radarHighlightSec, 4.0);
    }

    if (
      nearestMutatedNpc &&
      nearestMutatedNpc.traits &&
      nearestMutatedNpc.traits.length > 0 &&
      !this.mutatedOvertakeDramaFired &&
      nearestMutatedDist < 22 &&
      p.speed > 24 &&
      this.raceElapsedSec > 4
    ) {
      this.mutatedOvertakeDramaFired = true;
      this.overtakeDramaTimerSec = 2.4;
      this.overtakeDramaTargetId = nearestMutatedNpc.id as CharacterId;
      this.overtakeDramaTraits = [...nearestMutatedNpc.traits];
      this.fovKickDeg = Math.max(this.fovKickDeg, 6.5);
    }

    this.resolveCollisions();
    // Re-sample the rendered surface after all lateral impulses, including racer rams.
    if(!this.ceilingTetherDropping){
      const pitch=Math.sin(p.rig.root.rotation.x),roll=Math.sin(p.rig.root.rotation.z);
      let floor=this.groundAt(p.x,p.z)+1.05;
      for(let side=-1;side<=1;side+=2){
        const f=side*4.3,b=side*2.4;
        floor=Math.max(floor,this.groundAt(p.x+fx*f,p.z+fz*f)+.78+pitch*f,
          this.groundAt(p.x+rx*b,p.z+rz*b)+.78-roll*b);
      }
      for(let side=-1;side<=1;side+=2)for(let end=-1;end<=1;end+=2){
        const b=2.1*side,f=3.45*end;
        floor=Math.max(floor,this.groundAt(p.x+fx*f+rx*b,p.z+fz*f+rz*b)+.6+pitch*f-roll*b);
      }
      if(p.y<floor){p.y=floor;p.vy=Math.max(0,p.vy);}
      p.rig.root.position.set(p.x,Math.max(floor,p.y+bounceOffset),p.z);
    }
    const event=this.phenomena?.update(this.elapsedSec,overallProgress,p,this.reducedEffects);
    if(this.phenomena?.quakeStarted)this.audio.playQuake();
    if(this.phenomena){
      if(this.phenomena.meteorImpactShake>0.01&&!this.reducedEffects){
        this.cameraTrauma=Math.max(this.cameraTrauma,this.phenomena.meteorImpactShake*0.65);
      }
      if(Math.abs(this.phenomena.windBiasX)>0.05||Math.abs(this.phenomena.windBiasZ)>0.05){
        p.x+=this.phenomena.windBiasX*dt;
        p.z+=this.phenomena.windBiasZ*dt;
      }
    }
    if(event){
      if(event===1&&!this.reducedEffects)this.cameraTrauma=Math.max(.34+.12*Math.sin(this.elapsedSec*28),this.cameraTrauma);
      this.spawnParticles(p.x+fx*19+rx*12*Math.sin(this.elapsedSec*17),p.y+(event===2?2:-1),p.z+fz*19+rz*12*Math.sin(this.elapsedSec*17),event===1?2:4,0xc68e61,event===1?9:18,event===1?1.7:4);
    }

    // v4.6 + v4.7 Pre-contact threat convergence warnings (5s ahead / >=3s rear swell, rear capped <= 1/seg)
    let rCursor = 0;
    for (let ri = 0; ri < this.racers.length; ri++) {
      const r = this.racers[ri];
      if (r.isPlayer||r.retired) continue;
      let entry = this.threatRivalsScratch[rCursor];
      if (!entry) {
        const ch = CHARACTERS[r.id as CharacterId];
        entry = {
          id: String(r.id),
          nameEn: ch?.nameEn ?? String(r.id),
          nameRu: ch?.nameRu ?? String(r.id),
          x: r.x,
          z: r.z,
          speedMps: r.speed,
          yaw: r.yaw,
        };
        this.threatRivalsScratch[rCursor] = entry;
      } else {
        const ch = CHARACTERS[r.id as CharacterId];
        entry.id = String(r.id);
        entry.nameEn = ch?.nameEn ?? entry.id;
        entry.nameRu = ch?.nameRu ?? entry.id;
        entry.x = r.x;
        entry.z = r.z;
        entry.speedMps = r.speed;
        entry.yaw = r.yaw;
      }
      rCursor++;
    }
    this.threatRivalsScratch.length = rCursor;

    const rawThreats = computeIncomingThreatWarnings({
      playerX: p.x,
      playerZ: p.z,
      playerYaw: p.yaw,
      playerSpeedMps: p.speed,
      whirlwinds: this.whirlwinds,
      weatherFronts: this.weatherFronts,
      desertWorm: this.desertWorm,
      predatorDuels: this.predatorDuels,
      skyPredators: this.skyPredators,
      stoneEaters: this.alienLayer?.stoneEaters,
      tumbleweedFlocks: this.tumbleweedFlocks,
      stoneMimics: this.stoneMimics,
      sandJumpers: this.sandJumpers,
      wedgewings: this.wedgewings,
      reaperSwarms: this.reaperSwarms,
      boneHerders: this.boneHerders,
      stiltStriders: this.stiltStriders,
      rivals: this.threatRivalsScratch,
      outAlerts: this.rawThreatsScratch,
    });
    const activeSegNumber = activeSegIdx + 1;
    let hasRearWarning = false;
    this.lastIncomingThreats.length = 0;
    for (let ti = 0; ti < rawThreats.length; ti++) {
      const th = rawThreats[ti];
      if (Math.abs(th.relativeBearingRad) > (2 * Math.PI) / 3) {
        if ((this.segmentRearAttackCount[activeSegNumber] ?? 0) >= REAR_ATTACKS_PER_SEGMENT) {
          continue;
        }
        hasRearWarning = true;
      }
      this.lastIncomingThreats.push(th);
    }
    if (hasRearWarning && this.rearAmbushAudioCooldown <= 0) {
      this.segmentRearAttackCount[activeSegNumber] =
        (this.segmentRearAttackCount[activeSegNumber] ?? 0) + 1;
      this.rearAmbushAudioCooldown = 14.0;
      this.audio.playRearAmbushSwell(3.0);
    }
    if (this.lastIncomingThreats.length > 0) {
      const topThreat = this.lastIncomingThreats[0];
      if (this.threatAudioCooldownSec <= 0) {
        this.audio.playThreatWarningPing(topThreat.severity01);
        this.threatAudioCooldownSec = Math.max(0.45, 1.15 - topThreat.severity01 * 0.65);
      }
      if (!this.ceilingBreaching && this.threatRadioCooldown <= 0 && topThreat.timeToImpactSec <= 4.5) {
        const speakerId = THREAT_SPEAKERS[this.threatSpeakerCursor % THREAT_SPEAKERS.length];
        this.threatSpeakerCursor += 1;
        this.voiceLine = buildCharacterRadioWarning({
          speakerId,
          sourceId: topThreat.sourceId,
          relativeBearingRad: topThreat.relativeBearingRad,
        });
        this.voiceTimerSec = 3.5;
        this.threatRadioCooldown = 7.5;
      }
    }

    this.updateTerrainVisuals(dt, overallProgress);
    this.updateParticles(dt);
    this.updateRaceCamera(dt);

    if (this.durability <= 0) {
      this.finishRace(true);
      return;
    }
    const allGatesCleared = this.activeGateIndex >= this.routeGates.length;
    if (allGatesCleared && playerDistM >= this.totalRouteMeters - 24) {
      this.finishRace(false);
      return;
    }

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.1) {
      this.hudEmitAccum = 0;
      this.emitHudSnapshot();
    }
  }

  private updateRacerProgress(r: RacerEntity, newProgress: number): void {
    if (!this.isCircuitClosed) {
      r.lastProgress = newProgress;
      r.progress = newProgress;
      r.totalProgress = newProgress;
      r.lap = Math.min(3, Math.floor(newProgress * 3) + 1);
      return;
    }
    if (newProgress >= 0.35 && newProgress <= 0.68) {
      r.passedHalfway = true;
    }
    if (r.lastProgress > 0.78 && newProgress < 0.22 && r.passedHalfway) {
      r.lap += 1;
      r.passedHalfway = false;
    }
    r.lastProgress = newProgress;
    r.progress = newProgress;
    const effectiveProgress = !r.passedHalfway && newProgress > 0.78 ? newProgress - 1 : newProgress;
    r.totalProgress = r.lap + effectiveProgress;
  }

  private updateAiRacer(
    r: RacerEntity,
    dt: number,
    playerHasHolo: boolean,
    cachedPlayerDistM = 0,
  ): void {
    const n = this.sampledPoints.length;
    const proj = projectPointToServiceRoute(
      r.x,
      r.z,
      this.sampledPoints,
      18,
      this.isCircuitClosed,
      null,
      r.hintIndex,
    );
    r.hintIndex = proj.nearestIndex;
    const lookIdx = this.isCircuitClosed
      ? (proj.nearestIndex + 7) % n
      : Math.min(n - 1, proj.nearestIndex + 7);
    const lookPt = this.sampledPoints[lookIdx];
    const nextPt = this.isCircuitClosed
      ? this.sampledPoints[(lookIdx + 1) % n]
      : this.sampledPoints[Math.min(n - 1, lookIdx + 1)];
    const prevLookPt =
      !this.isCircuitClosed && lookIdx >= n - 1
        ? this.sampledPoints[Math.max(0, n - 2)]
        : lookPt;

    let tx = nextPt.x - prevLookPt.x;
    let tz = nextPt.z - prevLookPt.z;
    const tLen = Math.hypot(tx, tz) || 1;
    tx /= tLen;
    tz /= tLen;
    const nx = -tz;
    const nz = tx;

    let targetX = lookPt.x + nx * r.lateralTarget;
    let targetZ = lookPt.z + nz * r.lateralTarget;

    const geomAvoid = computeAiGeometryAvoidanceSteering({
      x: r.x,
      z: r.z,
      tx,
      tz,
      nx,
      nz,
      baseTargetX: targetX,
      baseTargetZ: targetZ,
      worldColliders: this.worldColliders,
      ravines: this.routeRavines,
      yardangs: this.routeYardangs,
    });
    targetX = geomAvoid.targetX;
    targetZ = geomAvoid.targetZ;

    // Stage 7.1: Smart NPC monster & hazard threat avoidance
    if (this.biotaThreatsScratch.length > 0 || this.tumbleweedFlocks.length > 0) {
      const threatAvoid = computeAiThreatAvoidanceSteering({
        x: r.x,
        z: r.z,
        fx: tx,
        fz: tz,
        nx,
        nz,
        baseTargetX: targetX,
        baseTargetZ: targetZ,
        threats: this.biotaThreatsScratch,
      });
      targetX = threatAvoid.targetX;
      targetZ = threatAvoid.targetZ;
    }

    const desiredYaw = Math.atan2(targetX - r.x, targetZ - r.z);
    let diff = desiredYaw - r.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    r.yaw += Math.max(-2.6 * dt, Math.min(2.6 * dt, diff * 4.5 * dt));

    r.incidentCooldown -= dt;
    let incidentSlow = 1.0;
    if (r.incidentCooldown <= 0) {
      r.incidentCooldown = 14 + Math.random() * 14;
      this.spawnParticles(r.x, r.y + 0.9, r.z, 8, 0xc1603f, 7);
    } else if (r.incidentCooldown > 12.5) {
      incidentSlow = 0.75;
    }

    let livingBandMult = 1.0;
    if (this.mode === 'race') {
      const playerDistM =
        cachedPlayerDistM > 0 || !this.playerRacer
          ? cachedPlayerDistM
          : this.getExactDistanceMeters(
              this.playerRacer.x,
              this.playerRacer.z,
              this.playerRacer.hintIndex ?? 0,
            );
      const rivalDistM = this.getExactDistanceMeters(r.x, r.z, proj.nearestIndex);
      livingBandMult = computeLivingLayerRivalMultiplier(playerDistM, rivalDistM);
    }

    // AI Rivals also use Dash ("Рывок") on exact same numeric rules as player (3.6 s / 1.65 s / 30 s cooldown)
    r.dashCooldownSec = Math.max(0, (r.dashCooldownSec ?? DASH_COOLDOWN) - dt);
    r.dashActiveSec = Math.max(0, (r.dashActiveSec ?? 0) - dt);
    if (
      this.mode === 'race' &&
      r.dashCooldownSec <= 0 &&
      this.playerRacer &&
      this.playerRacer.totalProgress - r.totalProgress > 0.008
    ) {
      r.dashCooldownSec = DASH_COOLDOWN;
      r.dashActiveSec = DASH_DURATION;
      if (Math.hypot(r.x - this.playerRacer.x, r.z - this.playerRacer.z) < 260) {
        this.spawnParticles(r.x, r.y + 0.6, r.z, 8, 0x4a7fb5, 8.5, 1.2);
      }
    }
    const rivalRole = this.rivalRoles[String(r.id)] ?? 'field';
    const baseSpeedMult = livingBandMult * incidentSlow;
    const roleAdj = this.playerRacer
      ? computeRivalRoleAdjustment({
          role: rivalRole,
          rivalDistM: this.getExactDistanceMeters(r.x, r.z, proj.nearestIndex),
          playerDistM:
            cachedPlayerDistM > 0
              ? cachedPlayerDistM
              : this.getExactDistanceMeters(
                  this.playerRacer.x,
                  this.playerRacer.z,
                  this.playerRacer.hintIndex ?? 0,
                ),
          rivalX: r.x,
          rivalZ: r.z,
          playerX: this.playerRacer.x,
          playerZ: this.playerRacer.z,
          nx,
          nz,
          baseTargetX: targetX,
          baseTargetZ: targetZ,
          baseSpeedMult,
        })
      : { targetX, targetZ, speedMult: baseSpeedMult, ramIntent: false };
    targetX = roleAdj.targetX;
    targetZ = roleAdj.targetZ;
    const baseAiTarget =
      computeAiTargetSpeed(
        r.skill,
        this.playerRacer?.totalProgress ?? 1,
        r.totalProgress,
        this.difficulty,
        playerHasHolo,
      ) * roleAdj.speedMult;
    const targetSpeed =
      r.dashActiveSec > 0
        ? Math.min(115, Math.max(54, baseAiTarget * DASH_SPEED))
        : Math.min(MAX_SPEED_MPS, baseAiTarget);

    r.speed = Math.min(
      r.dashActiveSec > 0 ? 115 : MAX_SPEED_MPS,
      THREE.MathUtils.damp(r.speed, targetSpeed, r.dashActiveSec > 0 ? 5.2 : 2.5, dt),
    );
    r.x += Math.sin(r.yaw) * r.speed * dt;
    r.z += Math.cos(r.yaw) * r.speed * dt;
    const aiPush = resolveShowcasePackColliderPush({
      px: r.x,
      py: r.y,
      pz: r.z,
      colliders: this.worldColliders,
      playerRadius: 2.55,
    });
    if(aiPush.collided&&r.speed>16)this.damageRival(r,Math.min(50,r.speed*.64));
    r.x = aiPush.nextX;
    r.z = aiPush.nextZ;
    if(!r.retired)this.contactFauna(r);
    if(r.retired)return;
    const terrainY = this.activeStage
      ? sampleRenderedTerrainElevation(
          r.x,
          r.z,
          this.sampledPoints,
          this.activeStage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height
      : proj.terrainY;
    r.y = Math.max(
      terrainY + 0.85,
      computeHoverRestY(terrainY, r.speed, this.elapsedSec, r.lateralTarget * 0.35),
    );

    this.updateRacerProgress(r, proj.progress);

    r.rig.root.rotation.order = 'YXZ';
    r.rig.root.position.set(r.x, r.y, r.z);
    r.rig.root.rotation.y = r.yaw;
    r.rig.shadowPlane.position.y = terrainY - r.y + 0.05;
    const pRef = this.playerRacer;
    const distSqToPlayer = pRef
      ? (r.x - pRef.x) * (r.x - pRef.x) + (r.z - pRef.z) * (r.z - pRef.z)
      : 0;
    const absSpeed = Math.abs(r.speed);
    if (this.activeStage) {
      if (!pRef || distSqToPlayer <= 144400) {
        const afx = Math.sin(r.yaw);
        const afz = Math.cos(r.yaw);
        const ayF = sampleRenderedTerrainElevation(
          r.x + afx * 1.9,
          r.z + afz * 1.9,
          this.sampledPoints,
          this.activeStage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        const ayB = sampleRenderedTerrainElevation(
          r.x - afx * 1.9,
          r.z - afz * 1.9,
          this.sampledPoints,
          this.activeStage.biome,
          this.routeSpatialIndex,
          undefined,
          this.routeRavines,
          this.routeDeepRavines,
          this.duneBelts,
        ).height;
        r.rig.root.rotation.x = THREE.MathUtils.damp(
          r.rig.root.rotation.x,
          Math.atan2(ayB - ayF, 3.8),
          10,
          dt,
        );

        // Visible loose dust/salt plumes behind low-hovering rival ships
        if (absSpeed > 10 && Math.random() < dt * (this.graphics === 'low' ? 7 : 15)) {
          const dustColor =
            this.activeStage.biome === 'crystal'
              ? 0xf2efe6
              : this.activeStage.biome === 'canyon'
                ? 0xe3c6a8
                : this.activeStage.biome === 'spore'
                  ? 0x7fd9a6
                  : 0xcbd5e1;
          this.spawnParticles(
            r.x - afx * 2.2,
            terrainY + 0.32,
            r.z - afz * 2.2,
            1,
            dustColor,
            4.4,
            1.95,
          );
        }
      } else {
        r.rig.root.rotation.x = THREE.MathUtils.damp(r.rig.root.rotation.x, 0, 10, dt);
      }
    }
    if (!pRef || distSqToPlayer <= 202500) {
      const targetStrutRot = Math.max(-0.18, Math.min(0.18, diff * 0.2));
      for (let idx = 0; idx < r.rig.struts.length; idx++) {
        const st = r.rig.struts[idx];
        const side = idx % 2 === 0 ? 1 : -1;
        st.rotation.z = THREE.MathUtils.damp(st.rotation.z, side * 0.04 + targetStrutRot, 10, dt);
      }
      const aiPulse = 0.9 + 0.16 * Math.sin(this.elapsedSec * 22 + r.lateralTarget);
      for (let ti = 0; ti < r.rig.thrusters.length; ti++) {
        r.rig.thrusters[ti].scale.setScalar(aiPulse);
      }
      applyMutationVisualsToRig(
        r.rig,
        r.traits && r.traits.length > 0 ? r.traits : r.latentOrgans ?? _emptyTraits,
        this.elapsedSec,
        absSpeed / MAX_SPEED_MPS,
        (r.dashActiveSec ?? 0) > 0,
        r.mutGrowthById,
      );
      this.rollWheels(r,dt);
    }
    r.rig.lod?.update(this.camera);
  }

  private damageRival(r:RacerEntity,damage:number){
    if(r.retired||r.isPlayer||this.raceElapsedSec<2||this.raceElapsedSec<(r.invulnUntilSec??0)||this.raceElapsedSec-(r.lastDamage??-10)<1.25)return;
    r.lastDamage=this.raceElapsedSec;
    r.hull=Math.max(0,(r.hull??100)-damage);
    if(r.hull===0){
      r.retired=true;
      r.respawnTimerSec=NPC_RESPAWN_DELAY_SEC;
      r.speed=0;
      r.rig.root.visible=false;
      this.spawnParticles(r.x,r.y,r.z,42,0xff6925,22,2.4);
      this.spawnParticles(r.x,r.y+1,r.z,24,0xffe1af,13,1.5);
    }else this.spawnParticles(r.x,r.y,r.z,6,0xff9951,8);
  }
  private contactFauna(r:RacerEntity){
    const kind=this.biota?.collide(r);
    if(kind){
      if(r.isPlayer){
        this.applyNamedDamage(kind===9?'stilt_strider':'big_animal',kind===2?8:19,r.x,r.z);
        this.triggerImpactFeedback(.35,38);
      }else this.damageRival(r,kind===2?28:65);
      this.spawnParticles(r.x,r.y,r.z,15,0xe7ae72,11);
    }
    for(const herd of this.faunaHerds){
      const dx=r.x-herd.centerX,dz=r.z-herd.centerZ;
      if(dx*dx+dz*dz>6400)continue;
      const cs=Math.cos(herd.yaw),sn=Math.sin(herd.yaw);
      for(const m of herd.members){
        const x=m.offsetX-(dx*cs+dz*sn),z=m.offsetZ-(dz*cs-dx*sn),rad=1.7+2.2*m.scale;
        if(x*x+z*z>=rad*rad)continue;
        const ground=this.groundAt(r.x+x*cs-z*sn,r.z+x*sn+z*cs);
        if(r.y>ground+10*m.scale||r.y<ground-1)continue;
        const dist=Math.hypot(x,z),nx=dist?x/dist:1,nz=dist?z/dist:0;
        m.offsetX+=nx*(rad-dist+.3);m.offsetZ+=nz*(rad-dist+.3);
        const impulse=12+.54*Math.abs(r.speed);
        m.vx=nx*impulse;m.vz=nz*impulse;m.lift=.63;
        r.x-=(nx*cs-nz*sn)*.65;r.z-=(nx*sn+nz*cs)*.65;r.speed*=.78;
        if(r.isPlayer){this.applyNamedDamage('big_animal',6,r.x,r.z);this.triggerImpactFeedback(.23,20);}
        else this.damageRival(r,26);
        this.spawnParticles(r.x,r.y,r.z,10,0xe3c6a8,9);
      }
    }
  }
  private resolveCollisions(): void {
    const minDist = 2.75;
    const minDistSq = minDist * minDist;
    const nearMissSq = 4.75 * 4.75;
    for (let i = 0; i < this.racers.length; i++) {
      for (let j = i + 1; j < this.racers.length; j++) {
        const a = this.racers[i];
        const b = this.racers[j];
        if(a.retired||b.retired||Math.abs(a.y-b.y)>3.6)continue;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const distSq = dx * dx + dz * dz;
        if (distSq > nearMissSq) continue;
        const dist = Math.sqrt(distSq);
        if (dist > 0.001 && distSq < minDistSq) {
          const nx = dx / dist;
          const nz = dz / dist;
          const overlap = minDist - dist;

          const totalMass = a.massKg + b.massKg;
          const shareA = b.massKg / totalMass;
          const shareB = a.massKg / totalMass;

          a.x -= nx * overlap * shareA;
          a.z -= nz * overlap * shareA;
          b.x += nx * overlap * shareB;
          b.z += nz * overlap * shareB;

          const relSpeed = Math.abs(a.speed - b.speed) + 8;
          if(relSpeed>21){this.damageRival(a,relSpeed*.76);this.damageRival(b,relSpeed*.76);}

          if (a.isPlayer || b.isPlayer) {
            const player = a.isPlayer ? a : b;
            const other = a.isPlayer ? b : a;
            const pairKey = other.id;
            if (this.raceElapsedSec >= 1.5 && (this.collisionCooldowns.get(pairKey) ?? 0) <= 0) {
              this.collisionCooldowns.set(pairKey, 0.75);
              const cappedRel = Math.min(26, relSpeed);
              // Determine side offset relative to player forward
              const pRightX = Math.cos(player.yaw);
              const pRightZ = -Math.sin(player.yaw);
              const toOtherX = (other.x - player.x) / dist;
              const toOtherZ = (other.z - player.z) / dist;
              const sideOffset = toOtherX * pRightX + toOtherZ * pRightZ;

              const impact = applyImpactDamage(
                this.durability,
                this.subsystems,
                cappedRel,
                other.massKg / player.massKg,
                sideOffset,
                this.difficulty,
              );

              if (impact.hullDamage > 0.5) {
                const dmg = this.applyNamedDamage('rival_ram', impact.hullDamage, other.x, other.z);
                if (dmg > 0) {
                  this.subsystems = impact.nextSubsystems;
                  this.triggerImpactFeedback(0.38, 55);
                  this.audio.playImpact(Math.min(1.2, dmg / 12));
                  this.spawnParticles(
                    (a.x + b.x) * 0.5,
                    player.y + 0.8,
                    (a.z + b.z) * 0.5,
                    14,
                    0xd89a4a,
                    10,
                  );

                  if (player.speed > other.speed + 5) {
                    this.ramsCommitted += 1;
                    this.ramReputationPenalty += 1;
                  }
                }
              }
            }
            player.speed *= 0.9;
            this.targetSpeedStep = Math.max(0, computeSpeedStep(player.speed, this.currentMaxSpeed));
          }
        } else if (dist >= minDist && dist <= 4.75 && (a.isPlayer || b.isPlayer)) {
          // v3.2 §2.5 Near-Miss Showmanship: high-speed close pass without colliding!
          const player = a.isPlayer ? a : b;
          const other = a.isPlayer ? b : a;
          if (Math.abs(player.speed) > 16 && (this.nearMissCooldowns.get(other.id) ?? 0) <= 0) {
            this.nearMissCooldowns.set(other.id, 4.0);
            this.nearMissCount += 1;
            this.dose += 8;
            this.totalDose += 8;
            this.audio.playUiClick(1.45);
            this.pushFloatingEvent('NEAR MISS +15◆', 'boon');
            this.spawnParticles(
              (a.x + b.x) * 0.5,
              player.y + 0.8,
              (a.z + b.z) * 0.5,
              10,
              0x4a7fb5,
              9,
            );
            const rivalChar = CHARACTERS[other.id as CharacterId];
            if (rivalChar && !this.voiceLine && this.rivalRadioCooldown <= 0) {
              this.rivalRadioCooldown = 14;
              this.voiceLine = {
                speaker: rivalChar.id,
                textEn: rivalChar.quoteEn,
                textRu: rivalChar.quoteRu,
              };
              this.voiceTimerSec = 4.6;
            }
          }
        }
      }
    }
  }

  private updateTerrainVisuals(dt: number, overallProgress: number): void {
    if (!this.terrainBuilt) return;

    const elapsed = this.elapsedSec;
    const pRacer = this.playerRacer;
    const px = pRacer ? pRacer.x : 0;
    const pz = pRacer ? pRacer.z : 0;
    const visDist = this.camera.far + 160;
    const visDistSq = visDist * visDist;
    const hasPlayer = pRacer !== null;

    const metronome = this.activeStage?.metronomePatches
      ? 0.65 + 0.35 * Math.sin(elapsed * Math.PI * 2)
      : 1.0;
    const tPatchBase = elapsed * 3.5;

    const patchList = this.terrainBuilt.patchMeshes;
    for (let i = 0; i < patchList.length; i++) {
      const pm = patchList[i];
      const dx = pm.data.x - px;
      const dz = pm.data.z - pz;
      const dSq = dx * dx + dz * dz;
      const inRange = !hasPlayer || dSq <= visDistSq;
      if (pm.mesh.visible !== inRange) pm.mesh.visible = inRange;
      if (pm.light && pm.light.visible !== inRange) pm.light.visible = inRange;
      if (!inRange) continue;

      const pulse = 1 + 0.08 * Math.sin(tPatchBase + pm.data.pulsePhase);
      pm.mesh.scale.set(pm.data.radius * pulse, 1, pm.data.radius * pulse);
      if (pm.light) {
        pm.light.intensity = 0.45 * metronome * pulse;
      }

      if (this.activeStage?.leaderSeekingPatches && hasPlayer) {
        if (dSq > 4 && dSq < 676) {
          const d = Math.sqrt(dSq);
          pm.data.x -= (dx / d) * dt * 2.2;
          pm.data.z -= (dz / d) * dt * 2.2;
          pm.mesh.position.set(pm.data.x, pm.data.y, pm.data.z);
          if (pm.light) pm.light.position.set(pm.data.x, pm.data.y + 1.2, pm.data.z);
        }
      }
    }

    const n = this.sampledPoints.length;
    const tDrone = elapsed * 2;
    const droneList = this.terrainBuilt.drones;
    for (let i = 0; i < droneList.length; i++) {
      const d = droneList[i];
      d.userData.routeT = (d.userData.routeT + dt * 0.04) % 1;
      const idx = Math.floor(d.userData.routeT * n) % n;
      const pt = this.sampledPoints[idx];
      d.position.set(pt.x, pt.y + 8 + Math.sin(tDrone + idx) * 1.2, pt.z);
      d.rotation.y += dt * 1.6;
    }

    const dustModulo = this.drsState.drawTier >= 2 ? 6 : 3;
    this.dustFrameSkip = (this.dustFrameSkip + 1) % dustModulo;
    if (
      (this.drsState.drawTier === 0 && (this.graphics === 'high' || this.graphics === 'ultra')) ||
      this.dustFrameSkip === 0
    ) {
      const dustInst = this.terrainBuilt.dustInstanced;
      const dustCount = dustInst.count;
      const base = this.terrainBuilt.dustBasePositions;
      const matArr = dustInst.instanceMatrix.array as Float32Array;
      const tDust = elapsed * 1.2;
      for (let i = 0; i < dustCount; i++) {
        matArr[i * 16 + 13] = base[i * 3 + 1] + Math.sin(tDust + i) * 0.6;
      }
      dustInst.instanceMatrix.needsUpdate = true;
    }

    this.terrainBuilt.whisperCrystalMat.emissiveIntensity =
      0.2 + 0.12 * (0.5 + 0.5 * Math.sin(elapsed * 3.2));

    const beaconList = this.terrainBuilt.beaconMeshes;
    for (let i = 0; i < beaconList.length; i++) {
      const bm = beaconList[i];
      if (hasPlayer) {
        const bdx = bm.data.x - px;
        const bdz = bm.data.z - pz;
        const inRange = bdx * bdx + bdz * bdz <= visDistSq;
        if (bm.group.visible !== inRange) bm.group.visible = inRange;
        if (!inRange) continue;
      } else if (!bm.group.visible) {
        bm.group.visible = true;
      }
      bm.crystal.rotation.y += dt * (bm.data.collected ? 0.45 : 2.1);
    }

    const wc = this.terrainBuilt.whaleCenter;
    const tWhale07 = elapsed * 0.7;
    const tWhale055 = elapsed * 0.55;
    const whaleList = this.terrainBuilt.whaleShips;
    for (let i = 0; i < whaleList.length; i++) {
      const ws = whaleList[i];
      const ang = ws.baseAng + elapsed * ws.speed;
      ws.group.position.set(
        wc.x + Math.cos(ang) * ws.orbitRad,
        ws.baseY + Math.sin(tWhale07 + ws.baseAng) * 3.2,
        wc.z + Math.sin(ang) * ws.orbitRad,
      );
      ws.group.rotation.y = -ang;
      ws.group.rotation.x = Math.sin(tWhale055 + ws.baseAng) * 0.06;
    }

    const weatherList = this.terrainBuilt.weatherMeshes;
    for (let i = 0; i < weatherList.length; i++) {
      const wm = weatherList[i];
      if (hasPlayer) {
        const wdx = wm.position.x - px;
        const wdz = wm.position.z - pz;
        const inRange = wdx * wdx + wdz * wdz <= visDistSq;
        if (wm.visible !== inRange) wm.visible = inRange;
        if (!inRange) continue;
      } else if (!wm.visible) {
        wm.visible = true;
      }
      wm.rotation.y += dt * 0.4;
    }

    // Keep Sky Dome & Whale Ships centered smoothly on player across the 85 km expanse
    this.terrainBuilt.skyDome.uniforms.uTime.value = elapsed;
    if (pRacer) {
      this.terrainBuilt.skyDome.mesh.position.set(px, pRacer.y - 40, pz);
      this.terrainBuilt.whaleCenter.x = px;
      this.terrainBuilt.whaleCenter.z = pz;
    }

    if (this.terrainBuilt.needleSpire && overallProgress > 0.1) {
      this.terrainBuilt.needleSpire.rotation.y = this.elapsedSec * 0.08;
    }

    const prog = Math.max(0, Math.min(1, overallProgress));
    _cSkyBase.setHex(this.terrainBuilt.horizonHex);
    if (this.activeStage?.biome === 'crystal') {
      _cSkyMid.setHex(this.terrainBuilt.horizonHex);
      _cSkyEnd.setHex(0xd08051);
    } else if (this.activeStage?.biome === 'canyon') {
      _cSkyMid.setHex(0xd9c2ac);
      _cSkyEnd.setHex(0xd8a678).lerp(_cSkyBase, 0.65);
    } else {
      _cSkyMid.setHex(this.terrainBuilt.glowHex).lerp(_cSkyBase, 0.76);
      _cSkyEnd.setHex(0xf59e0b).lerp(_cSkyBase, 0.8);
    }
    if (prog < 0.55) {
      _cSkyMix.copy(_cSkyBase).lerp(_cSkyMid, prog / 0.55);
    } else {
      _cSkyMix.copy(_cSkyMid).lerp(_cSkyEnd, (prog - 0.55) / 0.45);
    }
    const storm=this.phenomena?.stormStrength??0;
    if(this.scene.fog instanceof THREE.Fog){
      this.scene.fog.near=THREE.MathUtils.lerp(1800,8,storm);
      this.scene.fog.far=THREE.MathUtils.lerp(this.currentFogFar,115,storm);
    }
    _cSkyMix.lerp(_cStorm,storm);
    this.terrainBuilt.skyDome.uniforms.uHorizonColor.value.copy(_cSkyMix);
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.copy(_cSkyMix);
    }
    if (this.scene.fog) {
      this.scene.fog.color.copy(_cSkyMix);
    }

    // v4.1 daytime matte salt crust vs low-sun specular mirror sheen & v4.2 low warm Arizona canyon light
    const isCrystal = this.activeStage?.biome === 'crystal';
    const isCanyon = this.activeStage?.biome === 'canyon';
    const lowSunFactor =
      this.mode === 'showcase'
        ? isCrystal
          ? 0.2
          : 0.14
        : (isCrystal ? 0.15 : 0.12) + 0.65 * Math.max(0, Math.min(1, (prog - 0.42) / 0.52));
    this.currentLowSunFactor = lowSunFactor;
    const tu = this.terrainBuilt.terrainUniforms;
    tu.uTime.value = this.elapsedSec;
    tu.uHorizonColor.value.copy(_cSkyMix);
    tu.uLowSunFactor.value = lowSunFactor;
    if (tu.uShaderQuality.value !== this.currentShaderQuality) {
      tu.uShaderQuality.value = this.currentShaderQuality;
    }
    const sunElevY = isCrystal
      ? 0.39 - lowSunFactor * 0.22
      : isCanyon
        ? 0.23 - lowSunFactor * 0.09
        : 0.34 - lowSunFactor * 0.16;
    const curSun = this.terrainBuilt.skyDome.uniforms.uSunDir.value;
    if (Math.abs(curSun.y - sunElevY) >= 0.0004) {
      const horizLen = Math.hypot(curSun.x, curSun.z) || 1;
      const horizScale = Math.sqrt(Math.max(0.05, 1 - sunElevY * sunElevY)) / horizLen;
      _v3A.set(curSun.x * horizScale, sunElevY, curSun.z * horizScale);
      tu.uSunDir.value.copy(_v3A);
      curSun.copy(_v3A);
    }

    if (this.whisperWaveTimerSec > 0) {
      const wInt = Math.max(0, Math.min(1, this.whisperWaveTimerSec / 1.9));
      tu.uWhisperWave.value.set(
        this.whisperWaveOriginX,
        this.whisperWaveOriginZ,
        this.whisperWaveRadiusM,
        wInt,
      );
    } else if (tu.uWhisperWave.value.w !== 0) {
      tu.uWhisperWave.value.set(0, 0, this.whisperWaveRadiusM, 0);
    }

    const nextRimIntensity = isCrystal
      ? 0.24
      : isCanyon
        ? 0.26 + prog * 0.08
        : 0.3 + prog * 0.12;
    if (Math.abs(this.rimLight.intensity - nextRimIntensity) >= 0.002) {
      this.rimLight.intensity = nextRimIntensity;
    }

    // v4.3 Sync Cloud Shadows shader uniforms
    for (let ci = 0; ci < 5; ci++) {
      const cs = this.cloudShadows[ci];
      if (cs) {
        tu.uCloudShadows.value[ci].set(cs.x, cs.z, cs.radius, cs.darkness);
      } else {
        tu.uCloudShadows.value[ci].set(0, 0, 120, 0);
      }
    }

    // v5.0 Sync nearest 4 Colossi directional cast shadow uniforms (zero-GC, re-sorted every > 25 m)
    if (this.playerRacer && this.colossiSpecs.length > 0) {
      const pxS = this.playerRacer.x;
      const pzS = this.playerRacer.z;
      const cDx = pxS - this.lastColossusSortX;
      const cDz = pzS - this.lastColossusSortZ;
      if (cDx * cDx + cDz * cDz > 625) {
        this.lastColossusSortX = pxS;
        this.lastColossusSortZ = pzS;
        const maxDistSq = 2800 * 2800;
        let i0 = -1, i1 = -1, i2 = -1, i3 = -1;
        let d0 = 1e18, d1 = 1e18, d2 = 1e18, d3 = 1e18;
        for (let i = 0; i < this.colossiSpecs.length; i++) {
          const c = this.colossiSpecs[i];
          const dx = c.x - pxS;
          const dz = c.z - pzS;
          const dSq = dx * dx + dz * dz;
          if (dSq > maxDistSq) continue;
          if (dSq < d0) {
            d3 = d2; i3 = i2;
            d2 = d1; i2 = i1;
            d1 = d0; i1 = i0;
            d0 = dSq; i0 = i;
          } else if (dSq < d1) {
            d3 = d2; i3 = i2;
            d2 = d1; i2 = i1;
            d1 = dSq; i1 = i;
          } else if (dSq < d2) {
            d3 = d2; i3 = i2;
            d2 = dSq; i2 = i;
          } else if (dSq < d3) {
            d3 = dSq; i3 = i;
          }
        }
        for (let ki = 0; ki < 4; ki++) {
          const idx = ki === 0 ? i0 : ki === 1 ? i1 : ki === 2 ? i2 : i3;
          if (idx >= 0) {
            const c = this.colossiSpecs[idx];
            tu.uColossusShadows.value[ki].set(c.x, c.z, c.radius, c.height * 1.45);
          } else {
            tu.uColossusShadows.value[ki].set(0, 0, 0, 0);
          }
        }
      }
    } else if (this.lastColossusSortX !== Infinity) {
      this.lastColossusSortX = Infinity;
      this.lastColossusSortZ = Infinity;
      for (let ki = 0; ki < 4; ki++) {
        tu.uColossusShadows.value[ki].set(0, 0, 0, 0);
      }
    }

    // v4.3 Sync Whisper Aurora uniforms
    const auroraList = this.terrainBuilt.auroraUniforms;
    for (let ai = 0; ai < auroraList.length; ai++) {
      const au = auroraList[ai];
      au.uTime.value = this.elapsedSec;
      if (Math.abs(au.uLowSunFactor.value - lowSunFactor) >= 0.001) {
        au.uLowSunFactor.value = lowSunFactor;
      }
    }

    // Distance-cull distant terrain chunks outside current fog/DRS range (re-evaluated every > 20 m or > 5 m fog change)
    if (this.playerRacer && this.terrainBuilt.terrainChunkMeshes.length > 0) {
      const pxCull = this.playerRacer.x;
      const pzCull = this.playerRacer.z;
      const ccDx = pxCull - this.lastChunkCullX;
      const ccDz = pzCull - this.lastChunkCullZ;
      if (
        ccDx * ccDx + ccDz * ccDz > 400 ||
        Math.abs(this.currentFogFar - this.lastChunkCullFogFar) > 5
      ) {
        this.lastChunkCullX = pxCull;
        this.lastChunkCullZ = pzCull;
        this.lastChunkCullFogFar = this.currentFogFar;
        const maxChunkDist = this.currentFogFar + TERRAIN_TILE_SIZE * 0.9;
        const maxChunkDistSq = maxChunkDist * maxChunkDist;
        const chunkList = this.terrainBuilt.terrainChunkMeshes;
        for (let ti = 0; ti < chunkList.length; ti++) {
          const chunk = chunkList[ti];
          const dxC = chunk.cx - pxCull;
          const dzC = chunk.cz - pzCull;
          const chunkVis = dxC * dxC + dzC * dzC <= maxChunkDistSq;
          if (chunk.mesh.visible !== chunkVis) chunk.mesh.visible = chunkVis;
        }
      }
    }

    // v4.3 Sync Salt Whirlwinds (crystal spinning dust funnels, culled beyond 1650m)
    const wgList = this.terrainBuilt.whirlwindGroups;
    const pRefX = this.playerRacer?.x ?? 0;
    const pRefZ = this.playerRacer?.z ?? 0;
    for (let wi = 0; wi < wgList.length; wi++) {
      const wg = wgList[wi];
      const w = this.whirlwinds[wi];
      const dxW = w ? w.x - pRefX : 0;
      const dzW = w ? w.z - pRefZ : 0;
      if (!w || w.strength <= 0.02 || dxW * dxW + dzW * dzW > 2722500) {
        if (wg.group.visible) wg.group.visible = false;
        continue;
      }
      if (!wg.group.visible) wg.group.visible = true;
      let wy = 0;
      if (this.activeStage) {
        const cachedW = _livingTerrainYCache.get(w);
        if (cachedW && (cachedW.x - w.x) * (cachedW.x - w.x) + (cachedW.z - w.z) * (cachedW.z - w.z) < 4.0) {
          wy = cachedW.y;
        } else {
          wy = sampleRenderedTerrainElevation(
            w.x,
            w.z,
            this.sampledPoints,
            this.activeStage.biome,
            this.routeSpatialIndex,
          ).height;
          if (cachedW) {
            cachedW.x = w.x;
            cachedW.z = w.z;
            cachedW.y = wy;
          } else {
            _livingTerrainYCache.set(w, { x: w.x, z: w.z, y: wy });
          }
        }
      }
      wg.group.position.set(w.x, wy - 0.3, w.z);
      wg.group.scale.set(
        w.baseRadius * w.strength*1.62,
        w.height * w.strength*.28,
        w.baseRadius * w.strength*1.62,
      );
      wg.outerCone.rotation.y += dt * 3.8 * w.spinDir;
      wg.innerCone.rotation.y -= dt * 6.2 * w.spinDir;
      wg.debrisRing.rotation.z += dt * 5.2 * w.spinDir;
      const wTime = wg.outerCone.userData?.uTime as { value: number } | undefined;
      if (wTime) {
        wTime.value = this.elapsedSec * w.spinDir + wi * 1.7;
      }
    }

    // v4.3 Sync Low-Poly Planetary Fauna Herds InstancedMesh (culled beyond 950m)
    const faunaInst = this.terrainBuilt.faunaInstanced;
    if (faunaInst && this.activeStage) {
      let instCursor = 0;
      const strideAttr=faunaInst.geometry.getAttribute('aStride');
      const maxCap = 40;
      for (let h = 0; h < this.faunaHerds.length; h++) {
        const herd = this.faunaHerds[h];
        const dxH = herd.centerX - pRefX;
        const dzH = herd.centerZ - pRefZ;
        if (dxH * dxH + dzH * dzH > 902500) continue;
        const cosY = Math.cos(herd.yaw);
        const sinY = Math.sin(herd.yaw);
        const gaitFreq = herd.isCrossing ? 10.5 : 3.8;
        const gaitAmp = herd.isCrossing ? 0.32 : 0.1;
        const tHerdGait = this.elapsedSec * gaitFreq;
        const herdPitch = herd.isCrossing ? 0.11 : 0.03;
        for (let m = 0; m < herd.members.length && instCursor < maxCap; m++) {
          const mem = herd.members[m];
          const wx = herd.centerX + mem.offsetX * cosY - mem.offsetZ * sinY;
          const wz = herd.centerZ + mem.offsetX * sinY + mem.offsetZ * cosY;
          const reach=1.8*mem.scale;
          const hC=this.groundAt(wx,wz);
          const hF=this.groundAt(wx+sinY*reach,wz+cosY*reach);
          const hB=this.groundAt(wx-sinY*reach,wz-cosY*reach);
          const wy=Math.max(hC,hF,hB);
          const slopePitch=THREE.MathUtils.clamp(Math.atan2(hB-hF,reach*2),-0.38,0.38);
          const stride = Math.sin(tHerdGait + mem.phase);
          _v3A.set(wx, wy + Math.abs(stride) * gaitAmp + 2.1*Math.sin((mem.lift??0)*Math.PI/.63), wz);
          _euler.set(slopePitch + stride * herdPitch, herd.yaw, 0);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(mem.scale);
          _mat4.compose(_v3A, _quat, _scaleVec);
          const span=herd.isCrossing||herd.panicTimerSec>0?1.28:.62;
          strideAttr.setXY(instCursor,stride*span,Math.cos(tHerdGait+mem.phase)*span*.67);
          faunaInst.setMatrixAt(instCursor++, _mat4);
        }
      }
      faunaInst.count = instCursor;
      const hasFauna = instCursor > 0;
      if (faunaInst.visible !== hasFauna) faunaInst.visible = hasFauna;
      if (instCursor > 0) {
        strideAttr.needsUpdate=true;
        faunaInst.instanceMatrix.needsUpdate = true;
      }
    }

    // v5.2 Sync Fish-Birds InstancedMesh (vertical wave-swimming desert swimmers)
    const birdInst = this.terrainBuilt.birdInstanced;
    if (birdInst && this.playerRacer) {
      let birdCursor = 0;
      const maxBirds = birdInst.instanceMatrix.count;
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      const tSwim44 = this.elapsedSec * 4.4;
      const tFlock18 = this.elapsedSec * 18;
      const tFlock85 = this.elapsedSec * 8.5;
      for (let fi = 0; fi < this.birdFlocks.length && birdCursor < maxBirds; fi++) {
        const flock = this.birdFlocks[fi];
        const fdx = flock.x - px;
        const fdz = flock.z - pz;
        if (fdx * fdx + fdz * fdz > 129600) continue;
        if (flock.scattered && flock.scatterAge > 6.5) continue;
        const tTailBase = flock.scattered ? tFlock18 : tFlock85;
        const scT = flock.scattered ? flock.scatterAge : 0;
        const scYaw = scT * 0.8;
        for (let bi = 0; bi < flock.members.length && birdCursor < maxBirds; bi++) {
          const b = flock.members[bi];
          const swimWave = Math.sin(tSwim44 + b.phase);
          const tailSweep = Math.sin(tTailBase + b.phase);
          const bx = flock.x + b.offsetX + b.scatterVx * scT;
          const by = flock.y + b.offsetY + swimWave * 0.65 + b.scatterVy * scT;
          const bz = flock.z + b.offsetZ + b.scatterVz * scT;
          _v3A.set(bx, by, bz);
          _euler.set(swimWave * 0.24, flock.yaw + tailSweep * 0.22 + scYaw, tailSweep * 0.14);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(2.4);
          _mat4.compose(_v3A, _quat, _scaleVec);
          birdInst.setMatrixAt(birdCursor++, _mat4);
        }
      }
      birdInst.count = birdCursor;
      birdInst.visible = birdCursor > 0;
      if (birdCursor > 0) {
        birdInst.instanceMatrix.needsUpdate = true;
      }
    }

    // v5.2 Sync Giant Harvestman Groups («сенокосец-исполин»: 8 articulated stilt legs with inverted knees, visible >= 500 m)
    const hmGroups = this.terrainBuilt.harvestmanGroups;
    const tElapsed = this.elapsedSec;
    const tHmStep = tElapsed * 2.6;
    const tHmBobFast = tElapsed * 3.8;
    const tHmBobSlow = tElapsed * 1.1;
    if (hmGroups.length > 0 && this.playerRacer) {
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      let hmIdx = 0;
      for (let ai = 0; ai < this.bigAnimals.length && hmIdx < hmGroups.length; ai++) {
        const a = this.bigAnimals[ai];
        const adx = a.x - px;
        const adz = a.z - pz;
        const hmDistSq = adx * adx + adz * adz;
        if (hmDistSq > 722500) continue;
        const hg = hmGroups[hmIdx++];
        if (!hg.group.visible) hg.group.visible = true;
        const bob = a.movingAside ? Math.sin(tHmBobFast + a.id) * 0.32 : Math.sin(tHmBobSlow + a.id) * 0.12;
        hg.group.position.set(a.x, a.y, a.z);
        hg.torso.position.y = BODY_HEIGHT_M + bob;
        hg.torso.rotation.y = a.yaw;
        hg.torso.rotation.x = bob * 0.08;

        const hmSlotChanged = hg.group.userData.lastAnimalId !== a.id;
        if (!hmSlotChanged && !a.movingAside && hmDistSq > 160000 && ((this.animFrameTick + ai) & 3) !== 0) {
          continue;
        }
        hg.group.userData.lastAnimalId = a.id;

        const anchors = fillGiantHarvestmanLegAnchors(a, tElapsed, this.harvestmanAnchorsScratch);
        const legStepBase = tHmStep + a.id;
        for (let li = 0; li < 8 && li < hg.legs.length; li++) {
          const anc = anchors[li];
          const legRig = hg.legs[li];
          const hipX = anc.hipX - a.x;
          const hipY = BODY_HEIGHT_M + bob;
          const hipZ = anc.hipZ - a.z;
          legRig.hipJoint.position.set(hipX, hipY, hipZ);

          const footX = anc.x - a.x;
          const footZ = anc.z - a.z;
          const stepLift = a.movingAside
            ? Math.max(0, Math.sin(legStepBase + li * 2.35619449)) * 1.35
            : 0;
          const footY = stepLift - hipY;

          // Knee apex arcs high ABOVE the suspended torso (inverted Dalí arachnid knee)
          const dxHF = footX - hipX;
          const dzHF = footZ - hipZ;
          const kneeX = dxHF * 0.48;
          const kneeY = 4.6 + ((li & 1) * 0.9) + stepLift * 0.45;
          const kneeZ = dzHF * 0.48;

          _v3C.set(kneeX, kneeY, kneeZ);
          const upperLen = Math.max(0.5, _v3C.length());
          _v3C.divideScalar(upperLen);
          legRig.upper.quaternion.setFromUnitVectors(_upAxis, _v3C);
          legRig.upper.scale.set(1, upperLen, 1);

          legRig.knee.position.set(kneeX, kneeY, kneeZ);
          _v3D.set(dxHF - kneeX, footY - kneeY, dzHF - kneeZ);
          const lowerLen = Math.max(0.5, _v3D.length());
          _v3D.divideScalar(lowerLen);
          legRig.lower.quaternion.setFromUnitVectors(_upAxis, _v3D);
          legRig.lower.scale.set(1, lowerLen, 1);
        }
      }
      for (let rem = hmIdx; rem < hmGroups.length; rem++) {
        if (hmGroups[rem].group.visible) hmGroups[rem].group.visible = false;
      }
    }

    // v5.2 Sync Stilt Strider Groups («штангомеры»: predatory 4-stilt runners)
    const ssGroups = this.terrainBuilt.stiltStriderGroups;
    if (ssGroups.length > 0 && this.playerRacer) {
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      let ssIdx = 0;
      for (let si = 0; si < this.stiltStriders.length && ssIdx < ssGroups.length; si++) {
        const ss = this.stiltStriders[si];
        if (ss.disengagedTimerSec > 0) continue;
        const sdx = ss.x - px;
        const sdz = ss.z - pz;
        const ssDistSq = sdx * sdx + sdz * sdz;
        if (ssDistSq > 490000) continue;
        const sg = ssGroups[ssIdx++];
        if (!sg.group.visible) sg.group.visible = true;
        sg.group.position.set(ss.x, ss.y, ss.z);
        sg.group.rotation.y = ss.yaw;
        const isCharging = ss.phase === 'charging';
        const isWindup = ss.phase === 'windup';
        const ssSlotChanged = sg.group.userData.lastStriderId !== ss.id;
        if (!ssSlotChanged && !isCharging && !isWindup && ssDistSq > 122500 && ((this.animFrameTick + si) & 3) !== 0) {
          continue;
        }
        sg.group.userData.lastStriderId = ss.id;
        const bob = Math.sin(ss.stridePhase * 2) * (isCharging ? 0.35 : 0.14);
        sg.torso.position.y = ss.bodyHeightM + bob - (isWindup ? 0.45 : 0);
        sg.torso.rotation.x = isCharging ? 0.28 : isWindup ? -0.22 : 0;
        sg.torso.rotation.z = Math.cos(ss.stridePhase) * (isCharging ? 0.09 : 0.045);
        const amp = isCharging ? 0.44 : 0.2;
        const ampKnee = amp * 0.72;
        const liftScale = isCharging ? 0.34 : 0.18;
        for (let li = 0; li < sg.legs.length; li++) {
          const leg = sg.legs[li];
          const phase = ss.stridePhase + STILT_LEG_PHASE_OFFSETS[li & 3];
          const swingSin = Math.sin(phase);
          const lift = Math.max(0, Math.cos(phase));
          leg.hipJoint.rotation.x = swingSin * amp;
          leg.knee.rotation.x = -swingSin * ampKnee - lift * liftScale;
        }
      }
      for (let rem = ssIdx; rem < ssGroups.length; rem++) {
        if (ssGroups[rem].group.visible) ssGroups[rem].group.visible = false;
      }
    }

    // v4.5 Sync Layer of the Uncanny (Geoglyphs shader, Rings, Monoliths, Sailers, Stone Eaters, Thread Colonies, Earth Whale)
    if (this.alienLayer && this.playerRacer) {
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;

      // Nearest 6 geoglyphs into terrain shader uGeoglyphs (zero-GC 6-slot scan every > 40 m)
      const gDx = px - this.lastGeoSortX;
      const gDz = pz - this.lastGeoSortZ;
      if (gDx * gDx + gDz * gDz > 1600) {
        this.lastGeoSortX = px;
        this.lastGeoSortZ = pz;
        const geos = this.alienLayer.geoglyphs;
        for (let k = 0; k < 6; k++) {
          _nearGeoIdx[k] = -1;
          _nearGeoDistSq[k] = Infinity;
        }
        for (let i = 0; i < geos.length; i++) {
          const gg = geos[i];
          const ddx = gg.x - px;
          const ddz = gg.z - pz;
          const dSq = ddx * ddx + ddz * ddz;
          if (dSq >= _nearGeoDistSq[5]) continue;
          let ins = 5;
          while (ins > 0 && dSq < _nearGeoDistSq[ins - 1]) {
            _nearGeoDistSq[ins] = _nearGeoDistSq[ins - 1];
            _nearGeoIdx[ins] = _nearGeoIdx[ins - 1];
            ins--;
          }
          _nearGeoDistSq[ins] = dSq;
          _nearGeoIdx[ins] = i;
        }
        this.cachedNearGeo.length = 0;
        for (let gi = 0; gi < 6; gi++) {
          const idx = _nearGeoIdx[gi];
          const gg = idx >= 0 ? geos[idx] : undefined;
          if (gg) {
            this.cachedNearGeo.push(gg);
            tu.uGeoglyphs.value[gi].set(gg.x, gg.z, gg.radius, gg.pattern === 'spiral' ? 1.0 : 2.0);
          } else {
            tu.uGeoglyphs.value[gi].set(0, 0, 100, 0);
          }
        }
      }

      // Monoliths (distance-culled beyond 1400 m; slow rotation once triggered >400 m away)
      for (let mi = 0; mi < this.terrainBuilt.alienMonolithGroups.length; mi++) {
        const mg = this.terrainBuilt.alienMonolithGroups[mi];
        const monoData = this.alienLayer.monoliths[mi];
        if (!monoData) continue;
        const mdx = monoData.x - px;
        const mdz = monoData.z - pz;
        const inRange = mdx * mdx + mdz * mdz <= 1400 * 1400;
        if (mg.group.visible !== inRange) mg.group.visible = inRange;
        if (!inRange) continue;
        mg.group.rotation.y = monoData.yaw;
      }

      // Observer Ships ("Наблюдатели" v6.2: 3 distinct 15-30 m architectures + folding #7FD9A6 sails)
      const domeInst = this.terrainBuilt.sailerDomeInstanced;
      const twinInst = this.terrainBuilt.observerTwinHullInstanced;
      const bargeInst = this.terrainBuilt.observerBargeInstanced;
      const sailInst = this.terrainBuilt.observerSailInstanced;
      const threadInst = this.terrainBuilt.sailerThreadInstanced;
      if (domeInst && threadInst) {
        let cCaravel = 0;
        let cTwin = 0;
        let cBarge = 0;
        let cShared = 0;
        const maxS = domeInst.instanceMatrix.count;
        const tSailer21 = this.elapsedSec * 2.1;
        const tSailer14 = this.elapsedSec * 1.4;
        for (let fi = 0; fi < this.alienLayer.sailerFlocks.length && cShared < maxS; fi++) {
          const flock = this.alienLayer.sailerFlocks[fi];
          const sdx = flock.x - px;
          const sdz = flock.z - pz;
          if (sdx * sdx + sdz * sdz > 1250 * 1250) continue;
          const fold = flock.foldAmount;
          for (let mi = 0; mi < flock.members.length && cShared < maxS; mi++) {
            const mem = flock.members[mi];
            const bob = Math.sin(tSailer21 + mem.phase) * 0.65 * (1 - 0.5 * fold);
            const wx = flock.x + mem.offsetX;
            const wy = Math.max(flock.y,this.groundAt(wx,flock.z+mem.offsetZ)+38)+mem.offsetY * (1 - 0.35 * fold) + bob;
            const wz = flock.z + mem.offsetZ;
            const shipScale = Math.max(4.4, (mem.lengthM || 20) / (mi===0?1.86:3.1));
            _v3A.set(wx, wy, wz);
            _euler.set(Math.sin(tSailer14 + mem.phase) * 0.06, flock.yaw, Math.cos(tSailer14 + mem.phase) * 0.05);
            _quat.setFromEuler(_euler);
            _scaleVec.setScalar(shipScale);
            _mat4.compose(_v3A, _quat, _scaleVec);
            if (mem.architecture === 'twin_hull_floater' && twinInst && cTwin < maxS) {
              twinInst.setMatrixAt(cTwin++, _mat4);
            } else if (mem.architecture === 'scavenger_barge' && bargeInst && cBarge < maxS) {
              bargeInst.setMatrixAt(cBarge++, _mat4);
            } else if (cCaravel < maxS) {
              domeInst.setMatrixAt(cCaravel++, _mat4);
            }
            if (sailInst) {
              _scaleVec.set(shipScale * (1 - 0.45 * fold), shipScale * (1 - 0.3 * fold), shipScale);
              _mat4.compose(_v3A, _quat, _scaleVec);
              sailInst.setMatrixAt(cShared, _mat4);
            }
            _scaleVec.set(shipScale * (1 - 0.2 * fold), shipScale * (1 + 0.14 * fold), shipScale * (1 - 0.2 * fold));
            _mat4.compose(_v3A, _quat, _scaleVec);
            threadInst.setMatrixAt(cShared, _mat4);
            cShared += 1;
          }
        }
        domeInst.count = cCaravel;
        domeInst.visible = cCaravel > 0;
        if (cCaravel > 0) domeInst.instanceMatrix.needsUpdate = true;

        if (twinInst) {
          twinInst.count = cTwin;
          twinInst.visible = cTwin > 0;
          if (cTwin > 0) twinInst.instanceMatrix.needsUpdate = true;
        }
        if (bargeInst) {
          bargeInst.count = cBarge;
          bargeInst.visible = cBarge > 0;
          if (cBarge > 0) bargeInst.instanceMatrix.needsUpdate = true;
        }
        if (sailInst) {
          sailInst.count = cShared;
          sailInst.visible = cShared > 0;
          if (cShared > 0) sailInst.instanceMatrix.needsUpdate = true;
        }
        threadInst.count = cShared;
        threadInst.visible = cShared > 0;
        if (cShared > 0) threadInst.instanceMatrix.needsUpdate = true;
      }

      // Stone Eaters + Crests + Ground Furrows
      const seInst = this.terrainBuilt.stoneEaterInstanced;
      const seCrestInst = this.terrainBuilt.stoneEaterCrestInstanced;
      const furInst = this.terrainBuilt.furrowInstanced;
      if (seInst && seCrestInst && furInst) {
        let eCursor = 0;
        const maxE = seInst.instanceMatrix.count;
        const tEater38 = this.elapsedSec * 3.8;
        for (let ei = 0; ei < this.alienLayer.stoneEaters.length && eCursor < maxE; ei++) {
          const se = this.alienLayer.stoneEaters[ei];
          const edx = se.x - px;
          const edz = se.z - pz;
          if (edx * edx + edz * edz > 302500) continue;
          const wobble = se.movingAside ? Math.sin(tEater38 + se.id) * 0.04 : 0;
          _v3A.set(se.x, se.y, se.z);
          _euler.set(0, se.yaw, wobble);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(1);
          _mat4.compose(_v3A, _quat, _scaleVec);
          seInst.setMatrixAt(eCursor, _mat4);
          seCrestInst.setMatrixAt(eCursor, _mat4);

          const trailOffset = se.furrowLength * 0.5;
          _v3A.set(
            se.x - se.normalX * se.sideDir * trailOffset,
            se.y,
            se.z - se.normalZ * se.sideDir * trailOffset,
          );
          _euler.set(0, se.yaw, 0);
          _quat.setFromEuler(_euler);
          _scaleVec.set(1, 1, Math.min(18, se.furrowLength));
          _mat4.compose(_v3A, _quat, _scaleVec);
          furInst.setMatrixAt(eCursor, _mat4);
          eCursor += 1;
        }
        seInst.count = eCursor;
        seCrestInst.count = eCursor;
        furInst.count = eCursor;
        seInst.visible = eCursor > 0;
        seCrestInst.visible = eCursor > 0;
        furInst.visible = eCursor > 0;
        if (eCursor > 0) {
          seInst.instanceMatrix.needsUpdate = true;
          seCrestInst.instanceMatrix.needsUpdate = true;
          furInst.instanceMatrix.needsUpdate = true;
        }
      }

      // Thread Colonies (swaying vertical #7FD9A6 filament clusters)
      const colInst = this.terrainBuilt.threadColonyInstanced;
      if (colInst) {
        let cCursor = 0;
        const maxC = colInst.instanceMatrix.count;
        for (let ci = 0; ci < this.alienLayer.threadColonies.length && cCursor < maxC; ci++) {
          const tc = this.alienLayer.threadColonies[ci];
          const cdx = tc.x - px;
          const cdz = tc.z - pz;
          if (cdx * cdx + cdz * cdz > 302500) continue;
          _v3A.set(tc.x, tc.y, tc.z);
          const sway = Math.sin(tc.swayPhase) * 0.22;
          _euler.set(sway * 0.6, tc.id * 0.7, sway);
          _quat.setFromEuler(_euler);
          const hScale = tc.harvested ? tc.height * 0.22 : tc.height;
          _scaleVec.set(1, hScale, 1);
          _mat4.compose(_v3A, _quat, _scaleVec);
          colInst.setMatrixAt(cCursor++, _mat4);
        }
        colInst.count = cCursor;
        colInst.visible = cCursor > 0;
        if (cCursor > 0) {
          colInst.instanceMatrix.needsUpdate = true;
        }
      }

      // Earth Whale (dorsal crust ridge, culled > 1200 m)
      if (this.terrainBuilt.earthWhaleGroup && this.alienLayer.earthWhale) {
        const ew = this.alienLayer.earthWhale;
        const wdx = ew.x - px;
        const wdz = ew.z - pz;
        const ewVis = wdx * wdx + wdz * wdz <= 1440000;
        if (this.terrainBuilt.earthWhaleGroup.visible !== ewVis) {
          this.terrainBuilt.earthWhaleGroup.visible = ewVis;
        }
        if (ewVis) {
          this.terrainBuilt.earthWhaleGroup.position.set(
            ew.x,
            ew.y - 0.35 + Math.sin(ew.phase) * 0.45,
            ew.z,
          );
          this.terrainBuilt.earthWhaleGroup.rotation.y = ew.yaw;
        }
      }
    }

    // 15. Objects_9d0b1def Dynamic World Visuals Sync
    // v5.7 Reference Desert Worm: Moving Surface Wave Shader + Crust Mounds + 3-Phase Breach (swelling -> burst -> maw)
    if (this.desertWorm) {
      const w = this.desertWorm;
      const rGrp = this.terrainBuilt.wormRippleGroup;
      const wGrp = this.terrainBuilt.desertWormGroup;
      const moundsInst = this.terrainBuilt.wormWaveMoundsInstanced;
      const fountainInst = this.terrainBuilt.wormCrustFountainInstanced;

      if (w.phase !== 'dormant') {
        tu.uWormWave.value.set(
          w.waveX ?? w.x,
          w.waveZ ?? w.z,
          w.waveRadius ?? 18,
          w.phase === 'telegraph' ? 1.0 : 0.72,
        );
      } else {
        tu.uWormWave.value.set(0, 0, 18, 0);
      }

      const wPx = this.playerRacer?.x ?? w.x;
      const wPz = this.playerRacer?.z ?? w.z;
      const wDx = w.x - wPx;
      const wDz = w.z - wPz;
      const wormNear = wDx * wDx + wDz * wDz <= 176400; // 420 m cull radius

      if (w.phase === 'telegraph') {
        rGrp.visible = wormNear;
        wGrp.visible = false;
        fountainInst.visible = false;
        if (wormNear) {
          const wx = w.waveX ?? w.x;
          const wz = w.waveZ ?? w.z;
          rGrp.position.set(wx, w.y + 0.25, wz);
          const pulse = 1 + Math.sin(this.elapsedSec * 14) * 0.2;
          rGrp.scale.set(pulse, 1, pulse);
          rGrp.rotation.y = w.yaw;

          // Place displaced crust mounds along moving surface wave + wake trail
          const trail = w.trailPoints ?? [];
          const totalMounds = Math.min(18, Math.max(4, trail.length + 3));
          const hx = w.headingX || Math.sin(w.yaw);
          const hz = w.headingZ || Math.cos(w.yaw);
          const t6 = this.elapsedSec * 6;
          const t8 = this.elapsedSec * 8;
          for (let mi = 0; mi < totalMounds; mi++) {
            const tp = mi < trail.length ? trail[trail.length - 1 - mi] : null;
            const sideOff = (mi % 2 === 0 ? 1 : -1) * (2.6 + (mi % 3) * 1.4);
            const mx = (tp ? tp.x : wx - hx * mi * 4.5) - hz * sideOff;
            const mz = (tp ? tp.z : wz - hz * mi * 4.5) + hx * sideOff;
            const my = (tp ? tp.y : w.y) + 0.15;
            _v3A.set(mx, my, mz);
            _euler.set(Math.sin(t6 + mi) * 0.14, (tp?.yaw ?? w.yaw) + mi * 0.55, 0.08 * (mi % 2 === 0 ? 1 : -1));
            _quat.setFromEuler(_euler);
            const mScale = 0.85 + 0.45 * Math.sin(t8 - mi * 0.8);
            _scaleVec.set(1.1, Math.max(0.45, mScale), 1.1);
            _mat4.compose(_v3A, _quat, _scaleVec);
            moundsInst.setMatrixAt(mi, _mat4);
          }
          moundsInst.count = totalMounds;
          moundsInst.visible = true;
          moundsInst.instanceMatrix.needsUpdate = true;
        } else {
          moundsInst.visible = false;
        }
      } else if(this.elapsedSec-this.breachAt<.94&&w.phase==='dormant'){
        // Visual-only follow-through. The single damage event has already ended.
        const f=(this.elapsedSec-this.breachAt)/.94,arc=Math.sin(Math.PI*f);
        rGrp.visible=wGrp.visible=wormNear;
        fountainInst.visible=moundsInst.visible=false;
        if(wormNear){
          rGrp.position.set(w.x,w.y+.3,w.z);rGrp.scale.setScalar(1+f);
          wGrp.position.set(w.x,w.y-42+41*arc,w.z);wGrp.scale.setScalar(.9);
          wGrp.rotation.set(.22*arc,w.yaw+.14*f,0);flexWorm(wGrp,this.elapsedSec);
        }
      } else if (w.phase === 'surfacing') {
        rGrp.visible = wormNear;
        wGrp.visible = wormNear;
        moundsInst.visible = false;
        if (wormNear) {
          rGrp.position.set(w.x, w.y + 0.25, w.z);
          rGrp.scale.setScalar(1.55);

          flexWorm(wGrp,this.elapsedSec);
          const elapsedB = 3.0 - Math.max(0, w.phaseTimerSec);
          if (w.subPhase === 'swelling' || elapsedB < 0.45) {
            const swellT = Math.min(1, elapsedB / 0.45);
            wGrp.position.set(w.x, w.y - 26 + swellT * 12, w.z);
            wGrp.scale.set(0.75, 0.55, 0.75);
            wGrp.rotation.set(0.08, w.yaw, 0);
            fountainInst.visible = false;
          } else if (w.subPhase === 'burst' || elapsedB < 1.6) {
            const burstT = Math.max(0, Math.min(1, (elapsedB - 0.45) / 1.15));
            wGrp.position.set(w.x, w.y - 14 + burstT * 14, w.z);
            wGrp.scale.setScalar(0.85 + burstT * 0.15);
            wGrp.rotation.set(0.05 * Math.sin(burstT * Math.PI), w.yaw, 0);
            // Crust eruption fountain (24 extruded slabs arcing radially using precomputed LUT)
            const arcLift = Math.sin(burstT * Math.PI);
            const rotXBase = burstT * 4.2;
            const rotZBase = burstT * 3.1;
            for (let fi = 0; fi < 24; fi++) {
              const rad = 5.5 + burstT * _wormFountainRadSpan[fi];
              const arcY = arcLift * _wormFountainPeakY[fi];
              _v3A.set(w.x + _wormFountainCos[fi] * rad, w.y + 0.5 + arcY, w.z + _wormFountainSin[fi] * rad);
              _euler.set(rotXBase + fi, _wormFountainAng[fi], rotZBase);
              _quat.setFromEuler(_euler);
              _scaleVec.setScalar(_wormFountainScale[fi]);
              _mat4.compose(_v3A, _quat, _scaleVec);
              fountainInst.setMatrixAt(fi, _mat4);
            }
            fountainInst.count = 24;
            fountainInst.visible = true;
            fountainInst.instanceMatrix.needsUpdate = true;
          } else {
            // 1.6-3.0s Maw phase: full 80m arched body & counter-rotating crystal tooth rings
            const mawT = Math.max(0, Math.min(1, (elapsedB - 1.6) / 1.4));
            wGrp.position.set(w.x, w.y + Math.sin(mawT * Math.PI) * 3.0 - 39*THREE.MathUtils.smoothstep(mawT,.39,1), w.z);
            wGrp.scale.setScalar(1.0);
            wGrp.rotation.set(.31*mawT, w.yaw+.11*Math.sin(mawT*Math.PI), .052*Math.sin(this.elapsedSec*4));
            this.terrainBuilt.desertWormOuterTeeth.rotation.y += dt * 1.45;
            this.terrainBuilt.desertWormInnerTeeth.rotation.y -= dt * 2.25;
            fountainInst.visible = false;
          }
        } else {
          fountainInst.visible = false;
        }
      } else {
        rGrp.visible = false;
        wGrp.visible = false;
        moundsInst.visible = false;
        fountainInst.visible = false;
      }
    }

    // Mechanical Thumping Bait Marker ([B]) visual sync
    const baitGrp = this.terrainBuilt.baitMarkerGroup;
    if (this.baitMarker.active) {
      baitGrp.visible = true;
      baitGrp.position.set(this.baitMarker.x, this.baitMarker.y, this.baitMarker.z);
      const thumpPhase = 1 - Math.max(0, Math.min(1, this.baitMarker.thumpTimerSec / 0.7));
      this.terrainBuilt.baitHammerMesh.position.y = 1.65 + Math.abs(Math.sin(thumpPhase * Math.PI)) * 0.85;
      const ringScale = 0.45 + thumpPhase * 2.1;
      this.terrainBuilt.baitPulseRingMesh.scale.set(ringScale, 1, ringScale);
    } else {
      baitGrp.visible = false;
    }

    // v5.3 Off-Route Ecology Worm Hunt & Predator Skirmish Visuals Sync
    {
      const wh = this.ecologyDrama.wormHunt;
      const eRip = this.terrainBuilt.ecologyWormRippleGroup;
      const eWorm = this.terrainBuilt.ecologyWormGroup;
      const ePx = this.playerRacer?.x ?? wh.x;
      const ePz = this.playerRacer?.z ?? wh.z;
      const eDx = wh.x - ePx;
      const eDz = wh.z - ePz;
      const eNear = eDx * eDx + eDz * eDz <= 810000; // 900 m cull
      if (wh.active && eNear && wh.phase === 'telegraph') {
        eRip.visible = true;
        eWorm.visible = false;
        eRip.position.set(wh.x, wh.y + 0.15, wh.z);
        eRip.scale.setScalar(1.2 + Math.sin(this.elapsedSec * 12) * 0.16);
      } else if (wh.active && eNear && wh.phase === 'breach') {
        eRip.visible = true;
        eWorm.visible = true;
        eRip.position.set(wh.x, wh.y + 0.15, wh.z);
        eRip.scale.setScalar(1.6);
        const breachNorm = Math.max(0, Math.min(1, 1 - wh.timerSec / 3.4));
        const arc = Math.sin(breachNorm * Math.PI);
        eWorm.scale.setScalar(1.0);
        eWorm.position.set(wh.x, wh.y - 41 + arc * 47, wh.z);
        flexWorm(eWorm,this.elapsedSec);
        eWorm.rotation.set(arc * 0.15, wh.x*.3+breachNorm*.38, 0);
        this.terrainBuilt.ecologyWormOuterTeeth.rotation.y += dt * 1.4;
        this.terrainBuilt.ecologyWormInnerTeeth.rotation.y -= dt * 2.1;
      } else {
        eRip.visible = false;
        eWorm.visible = false;
      }

      const sk = this.ecologyDrama.skirmish;
      const skGrp = this.terrainBuilt.ecologySkirmishGroup;
      if (sk.active) {
        skGrp.visible = true;
        skGrp.position.set(0, sk.y, 0);
        this.terrainBuilt.ecologyFighterA.position.set(sk.winnerAx, 0, sk.winnerAz);
        this.terrainBuilt.ecologyFighterA.rotation.set(Math.sin(this.elapsedSec * 8) * 0.12, sk.fighterAYaw, 0);
        this.terrainBuilt.ecologyFighterB.position.set(sk.loserAx, 0, sk.loserAz);
        this.terrainBuilt.ecologyFighterB.rotation.set(Math.sin(this.elapsedSec * 9) * 0.14, sk.fighterBYaw, 0);
      } else {
        skGrp.visible = false;
      }
    }

    // Predator Duels InstancedMesh (tinted #7FD9A6 when aggroed/chasing; state-diffed color upload)
    const duelInst = this.terrainBuilt.duelPredatorInstanced;
    if (duelInst && this.playerRacer) {
      let dCursor = 0;
      let duelColorDirty = false;
      const maxD = duelInst.instanceMatrix.count;
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      for (let ei = 0; ei < this.predatorDuels.length && dCursor < maxD; ei++) {
        const enc = this.predatorDuels[ei];
        const ddx = enc.homeX - px;
        const ddz = enc.homeZ - pz;
        if (enc.state === 'dueling' && ddx * ddx + ddz * ddz > 700 * 700) continue;
        const isChasing = enc.state === 'chasing';
        const stateCode = isChasing ? 1 : 0;
        const pCol = isChasing ? _chaseColor : _duelColor;
        for (let pi = 0; pi < enc.predators.length && dCursor < maxD; pi++) {
          const pr = enc.predators[pi];
          const lunge = Math.sin(pr.attackPhase * 2.4) * 0.18;
          _v3A.set(pr.x, pr.y + Math.abs(lunge) * 0.7, pr.z);
          _euler.set(lunge * 0.35, pr.yaw, 0);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(1.15);
          _mat4.compose(_v3A, _quat, _scaleVec);
          if (dCursor < this.duelColorMask.length && this.duelColorMask[dCursor] !== stateCode) {
            this.duelColorMask[dCursor] = stateCode;
            duelInst.setColorAt(dCursor, pCol);
            duelColorDirty = true;
          }
          duelInst.setMatrixAt(dCursor++, _mat4);
        }
      }
      duelInst.count = dCursor;
      duelInst.visible = dCursor > 0;
      if (dCursor > 0) {
        duelInst.instanceMatrix.needsUpdate = true;
        if (duelColorDirty && duelInst.instanceColor) duelInst.instanceColor.needsUpdate = true;
      }
    }

    // v4.7 Tumbleweed Whisper InstancedMesh (terrain Y cached via _livingTerrainYCache)
    const twInst = this.terrainBuilt.tumbleweedInstanced;
    if (twInst && this.playerRacer) {
      let tCursor = 0;
      const maxT = twInst.instanceMatrix.count;
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      const biome = this.activeStage!.biome;
      for (let fi = 0; fi < this.tumbleweedFlocks.length && tCursor < maxT; fi++) {
        const fl = this.tumbleweedFlocks[fi];
        const tdx = fl.x - px;
        const tdz = fl.z - pz;
        if (fl.disengagedTimerSec > 0 || tdx * tdx + tdz * tdz > 450 * 450) continue;
        for (let mi = 0; mi < fl.members.length && tCursor < maxT; mi++) {
          const mem = fl.members[mi];
          const wx = fl.x + mem.offsetX;
          const wz = fl.z + mem.offsetZ;
          let wy: number;
          const cachedTw = _livingTerrainYCache.get(mem);
          if (cachedTw && (cachedTw.x - wx) * (cachedTw.x - wx) + (cachedTw.z - wz) * (cachedTw.z - wz) < 4.0) {
            wy = cachedTw.y;
          } else {
            wy = sampleRenderedTerrainElevation(
              wx,
              wz,
              this.sampledPoints,
              biome,
              this.routeSpatialIndex,
            ).height;
            if (cachedTw) {
              cachedTw.x = wx;
              cachedTw.z = wz;
              cachedTw.y = wy;
            } else {
              _livingTerrainYCache.set(mem, { x: wx, z: wz, y: wy });
            }
          }
          const twScale = mem.radius * 2.05;
          const bounce = Math.abs(Math.sin(mem.phase)) * 0.95;
          _v3A.set(wx, wy + twScale * 0.9 + bounce, wz);
          _euler.set(mem.phase * 1.6, mem.rollYaw, mem.phase * 0.85);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(twScale);
          _mat4.compose(_v3A, _quat, _scaleVec);
          twInst.setMatrixAt(tCursor++, _mat4);
        }
      }
      twInst.count = tCursor;
      twInst.visible = tCursor > 0;
      if (tCursor > 0) {
        twInst.instanceMatrix.needsUpdate = true;
      }
    }

    // v4.7 Stone Mimics (breathing halves opening at 60 m with glowing #7FD9A6 jaws; culled > 650 m)
    const mimicPx = this.playerRacer?.x ?? 0;
    const mimicPz = this.playerRacer?.z ?? 0;
    for (let mi = 0; mi < this.terrainBuilt.stoneMimicMeshes.length; mi++) {
      const mm = this.terrainBuilt.stoneMimicMeshes[mi];
      const spec = this.stoneMimics[mi];
      if (!spec) continue;
      const mdx = spec.x - mimicPx;
      const mdz = spec.z - mimicPz;
      if (mdx * mdx + mdz * mdz > 650 * 650) {
        if (mm.group.visible) mm.group.visible = false;
        continue;
      }
      if (!mm.group.visible) mm.group.visible = true;
      const breath = Math.sin(spec.breathPhase) * 0.06;
      const open = spec.openProgress01;
      mm.shellL.position.x = -0.75 - open * 1.35 - breath * 0.5;
      mm.shellL.rotation.z = open * 0.65 + breath;
      mm.shellR.position.x = 0.75 + open * 1.35 + breath * 0.5;
      mm.shellR.rotation.z = -open * 0.65 - breath;
      const jawShow = open > 0.04;
      if (mm.jawInner.visible !== jawShow) mm.jawInner.visible = jawShow;
      if (jawShow) {
        const jawScale = 0.55 + open * 0.95;
        mm.jawInner.scale.set(jawScale, jawScale, jawScale);
        mm.jawInner.position.y = 0.95 + open * 0.65;
      }
    }

    // v4.7 Quicksand Ripples Shader Uniforms
    const qUniforms = this.terrainBuilt.quicksandUniforms;
    for (let qi = 0; qi < qUniforms.length; qi++) {
      qUniforms[qi].uTime.value = this.elapsedSec;
    }

    // v4.7 Weathervane Squid Flocks InstancedMesh
    const sqInst = this.terrainBuilt.squidInstanced;
    if (sqInst && this.playerRacer) {
      let sCursor = 0;
      const maxS = sqInst.instanceMatrix.count;
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      const tSquid22 = this.elapsedSec * 2.2;
      const tSquid15 = this.elapsedSec * 1.5;
      for (let fi = 0; fi < this.squidFlocks.length && sCursor < maxS; fi++) {
        const fl = this.squidFlocks[fi];
        const fdx = fl.x - px;
        const fdz = fl.z - pz;
        if (fdx * fdx + fdz * fdz > 520 * 520) continue;
        for (let mi = 0; mi < fl.members.length && sCursor < maxS; mi++) {
          const mem = fl.members[mi];
          const bob = Math.sin(tSquid22 + mem.phase) * 0.45;
          _v3A.set(fl.x + mem.offsetX, fl.y + mem.offsetY + bob, fl.z + mem.offsetZ);
          _euler.set(Math.sin(tSquid15 + mem.phase) * 0.1, fl.windYaw, 0);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(mem.scale);
          _mat4.compose(_v3A, _quat, _scaleVec);
          sqInst.setMatrixAt(sCursor++, _mat4);
        }
      }
      sqInst.count = sCursor;
      sqInst.visible = sCursor > 0;
      if (sCursor > 0) {
        sqInst.instanceMatrix.needsUpdate = true;
      }
    }

    // v5.1 Sand Jumpers (funnel cone + leaping armored jumper; culled > 650 m)
    const tFunnelSpin = this.elapsedSec * 9.5;
    const fPulseConst = 0.88 + Math.sin(this.elapsedSec * 14) * 0.16;
    for (let ji = 0; ji < this.sandJumpers.length && ji < this.terrainBuilt.sandJumperGroups.length; ji++) {
      const sj = this.sandJumpers[ji];
      const grp = this.terrainBuilt.sandJumperGroups[ji];
      const jdx = sj.x - mimicPx;
      const jdz = sj.z - mimicPz;
      if (jdx * jdx + jdz * jdz > 422500) {
        if (grp.group.visible) grp.group.visible = false;
        continue;
      }
      if (!grp.group.visible) grp.group.visible = true;
      grp.group.position.set(sj.x, sj.y, sj.z);
      grp.group.rotation.y = sj.yaw;
      const showFunnel = sj.phase === 'funnel' || sj.phase === 'leaping';
      if (grp.funnel.visible !== showFunnel) grp.funnel.visible = showFunnel;
      if (showFunnel) {
        grp.funnel.rotation.y = tFunnelSpin;
        grp.funnel.scale.set(fPulseConst, 1, fPulseConst);
      }
      if (grp.body.visible !== showFunnel) grp.body.visible = showFunnel;
      if (showFunnel) {
        grp.body.position.y = sj.phase === 'funnel' ? -0.55 : 0;
      }
    }

    // v5.1/v5.3 Wedgewings (overhead circling silhouette + shadow, then glide dive)
    const tWedgePulse = Math.sin(this.elapsedSec * 12) * 0.2;
    for (let wi = 0; wi < this.wedgewings.length && wi < this.terrainBuilt.wedgewingGroups.length; wi++) {
      const ww = this.wedgewings[wi];
      const grp = this.terrainBuilt.wedgewingGroups[wi];
      const wdx = ww.x - mimicPx;
      const wdz = ww.z - mimicPz;
      if (ww.phase !== 'diving' && wdx * wdx + wdz * wdz > 810000) {
        if (grp.group.visible) grp.group.visible = false;
        if (grp.shadow.visible) grp.shadow.visible = false;
        continue;
      }
      if (!grp.group.visible) grp.group.visible = true;
      grp.group.position.set(ww.x, ww.y, ww.z);
      const isCircling = ww.phase === 'circling';
      grp.group.rotation.set(
        ww.phase === 'diving' ? 0.52 : isCircling ? -0.08 : 0,
        ww.yaw,
        isCircling ? 0.42 : 0,
      );
      const wingSweep = ww.phase === 'diving' ? -0.35 : Math.sin(this.elapsedSec * (isCircling ? 5.2 : 3.1) + wi) * 0.16;
      grp.wingL.rotation.z = wingSweep;
      grp.wingR.rotation.z = -wingSweep;
      if (ww.phase === 'diving' || isCircling) {
        if (!grp.shadow.visible) grp.shadow.visible = true;
        grp.shadow.position.set(ww.strikeX, ww.strikeY + 0.16, ww.strikeZ);
        const sPulse = isCircling
          ? 1.15 + Math.max(0, 1 - ww.circleTimerSec / Math.max(0.1, ww.circleDurationSec)) * 0.95
          : 1.85 + tWedgePulse;
        grp.shadow.scale.setScalar(sPulse);
      } else if (grp.shadow.visible) {
        grp.shadow.visible = false;
      }
    }

    // v5.1 Reaper Swarms InstancedMesh
    const rsInst = this.terrainBuilt.reaperSwarmInstanced;
    if (rsInst && this.playerRacer) {
      let rCursor = 0;
      const maxR = rsInst.instanceMatrix.count;
      const px = this.playerRacer.x;
      const pz = this.playerRacer.z;
      const tRace34 = this.raceElapsedSec * 3.4;
      const tSpin75 = this.elapsedSec * 7.5;
      for (let si = 0; si < this.reaperSwarms.length && rCursor < maxR; si++) {
        const sw = this.reaperSwarms[si];
        const rdx = sw.x - px;
        const rdz = sw.z - pz;
        if (sw.disengagedTimerSec > 0 || rdx * rdx + rdz * rdz > 202500) continue;
        const pNormX = -sw.windDirZ;
        const pNormZ = sw.windDirX;
        for (let mi = 0; mi < sw.members.length && rCursor < maxR; mi++) {
          const mem = sw.members[mi];
          const rxM = sw.x + pNormX * mem.offsetX + sw.windDirX * mem.offsetZ;
          const rzM = sw.z + pNormZ * mem.offsetX + sw.windDirZ * mem.offsetZ;
          const bankPhase = tSpin75 + mem.phase;
          const ryM = sw.y + mem.offsetY + Math.sin(tRace34 + mem.phase) * 0.55;
          _v3A.set(rxM, ryM, rzM);
          _euler.set(0.24 + Math.sin(bankPhase * 0.65) * 0.16, bankPhase, Math.cos(bankPhase * 0.85) * 0.28);
          _quat.setFromEuler(_euler);
          _scaleVec.setScalar(1.0);
          _mat4.compose(_v3A, _quat, _scaleVec);
          rsInst.setMatrixAt(rCursor++, _mat4);
        }
      }
      rsInst.count = rCursor;
      rsInst.visible = rCursor > 0;
      if (rCursor > 0) {
        rsInst.instanceMatrix.needsUpdate = true;
      }
    }

    // v5.1 Bone Herders (grazing / feint stomp bulls, culled > 750 m)
    const tBone14 = this.elapsedSec * 1.4;
    for (let bi = 0; bi < this.boneHerders.length && bi < this.terrainBuilt.boneHerderGroups.length; bi++) {
      const bh = this.boneHerders[bi];
      const grp = this.terrainBuilt.boneHerderGroups[bi];
      const bdx = bh.x - mimicPx;
      const bdz = bh.z - mimicPz;
      if (bdx * bdx + bdz * bdz > 562500) {
        if (grp.group.visible) grp.group.visible = false;
        continue;
      }
      if (!grp.group.visible) grp.group.visible = true;
      grp.group.position.set(bh.x, bh.y, bh.z);
      grp.group.rotation.y = bh.yaw;
      grp.torso.rotation.x = bh.phase === 'feinting' ? 0.24 : Math.sin(tBone14 + bi) * 0.04;
    }

    // Sky Predators + Dive Ground Telegraph Shadow (culled > 1100 m when not diving)
    const tSky2 = this.elapsedSec * 2;
    for (let si = 0; si < this.skyPredators.length && si < this.terrainBuilt.skyPredatorGroups.length; si++) {
      const sp = this.skyPredators[si];
      const grp = this.terrainBuilt.skyPredatorGroups[si];
      const sdx = sp.x - mimicPx;
      const sdz = sp.z - mimicPz;
      if (sp.phase !== 'diving' && sdx * sdx + sdz * sdz > 1210000) {
        if (grp.visible) grp.visible = false;
        continue;
      }
      if (!grp.visible) grp.visible = true;
      grp.position.set(sp.x, sp.y, sp.z);
      grp.rotation.set(
        sp.phase === 'diving' ? 0.52 : Math.sin(tSky2 + si) * 0.08,
        sp.phase === 'diving' ? Math.atan2(sp.strikeX - sp.x, sp.strikeZ - sp.z) : sp.orbitAngle + Math.PI * 0.5,
        sp.phase === 'pre_dive_circle' ? 0.42 : sp.phase === 'circling' ? 0.28 : 0,
      );
      const wingL = grp.userData.wingL as THREE.Mesh | undefined;
      const wingR = grp.userData.wingR as THREE.Mesh | undefined;
      if (wingL && wingR) {
        const flap = sp.phase === 'diving' ? 0.36 : Math.sin(tSky2 * 1.45 + si * 1.3) * 0.24;
        wingL.rotation.z = -flap;
        wingR.rotation.z = flap;
      }
    }
    const sShadow = this.terrainBuilt.skyPredatorShadowMesh;
    if (this.skyDiveShadowState.active) {
      sShadow.visible = true;
      sShadow.position.set(
        this.skyDiveShadowState.x,
        this.skyDiveShadowState.y,
        this.skyDiveShadowState.z,
      );
      sShadow.scale.setScalar(this.skyDiveShadowState.radius);
    } else {
      sShadow.visible = false;
    }

    // Alien Artifacts (hover & spin until collected; culled > 950 m)
    const tArtifact = this.elapsedSec * 2.4;
    for (let ai = 0; ai < this.terrainBuilt.artifactMeshes.length; ai++) {
      const am = this.terrainBuilt.artifactMeshes[ai];
      const spec = this.alienArtifacts[ai];
      if (!spec || spec.collected) {
        if (am.mesh.visible) am.mesh.visible = false;
        continue;
      }
      const adx = spec.x - px;
      const adz = spec.z - pz;
      const artVis = !hasPlayer || adx * adx + adz * adz <= 902500;
      if (am.mesh.visible !== artVis) am.mesh.visible = artVis;
      if (artVis) {
        am.mesh.rotation.y = spec.yaw;
        am.mesh.position.y = spec.y + 2.1 + Math.sin(tArtifact + spec.id) * 0.4;
      }
    }

    // Crashed Ship Core Glow Pulse
    if (this.terrainBuilt.crashedShipCoreMesh) {
      const s = 1 + Math.sin(this.elapsedSec * 2.2) * 0.08;
      this.terrainBuilt.crashedShipCoreMesh.scale.setScalar(s);
      this.terrainBuilt.crashedShipCoreMesh.rotation.y += dt * 0.35;
    }

    // Damped spring cloth flutter for nearby gate_arch pennants (active window <= 5 gates, zero GC)
    const gp = this.terrainBuilt.gatePennants;
    if (gp && gp.gateCount > 0 && !this.reducedEffects) {
      const startG = Math.max(0, this.activeGateIndex - 1);
      const endG = Math.min(gp.gateCount - 1, this.activeGateIndex + 3);
      const stepDt = Math.min(0.033, dt);
      const dampExp = Math.exp(-5.5 * stepDt);
      const tWindA = this.elapsedSec * 3.1;
      const tWindB = this.elapsedSec * 5.7;
      const pX = this.playerRacer?.x ?? 0;
      const pZ = this.playerRacer?.z ?? 0;
      const pWake = this.playerRacer ? Math.min(1.4, Math.abs(this.playerRacer.speed) / 48) : 0;
      _scaleVec.set(1, 1, 1);
      for (let gi = startG; gi <= endG; gi++) {
        const baseOffset = gi * gp.perGate;
        for (let pi = 0; pi < gp.perGate; pi++) {
          const idx = baseOffset + pi;
          const bx = gp.baseX[idx];
          const by = gp.baseY[idx];
          const bz = gp.baseZ[idx];
          const dx = bx - pX;
          const dz = bz - pZ;
          const dSq = dx * dx + dz * dz;
          const wakeBoost = dSq < 225 ? (1 - dSq / 225) * pWake * 0.42 : 0;
          const targetX = 0.16 + Math.sin(tWindA + idx * 0.85) * 0.22 + wakeBoost;
          const targetZ = 0.1 + Math.cos(tWindB + idx * 1.15) * 0.16;
          gp.velX[idx] = (gp.velX[idx] + (targetX - gp.angleX[idx]) * 26 * stepDt) * dampExp;
          gp.velZ[idx] = (gp.velZ[idx] + (targetZ - gp.angleZ[idx]) * 24 * stepDt) * dampExp;
          gp.angleX[idx] += gp.velX[idx] * stepDt;
          gp.angleZ[idx] += gp.velZ[idx] * stepDt;
          _v3A.set(bx, by, bz);
          _euler.set(gp.angleX[idx], gp.gateYaw[idx], gp.angleZ[idx]);
          _quat.setFromEuler(_euler);
          _mat4.compose(_v3A, _quat, _scaleVec);
          gp.inst.setMatrixAt(idx, _mat4);
        }
      }
      gp.inst.instanceMatrix.needsUpdate = true;
    }

    for (const lod of this.terrainBuilt.lods) {
      lod.update(this.camera);
    }
  }

  private updateParticles(dt: number): void {
    if (!this.particleHasActive) return;
    let anyChanged = false;
    let stillActive = false;
    for (let i = 0; i < this.particleCount; i++) {
      const p = this.particlePool[i];
      if (!p.active) continue;
      anyChanged = true;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        _v3A.set(0, -999, 0);
        _scaleVec.setScalar(0);
        _quat.identity();
        _mat4.compose(_v3A, _quat, _scaleVec);
        this.particleMesh.setMatrixAt(i, _mat4);
        continue;
      }
      stillActive = true;
      p.vy -= 5.2 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const lifeRatio = p.life / p.maxLife;
      const fadeScale = p.scale * (0.65 + 0.65 * lifeRatio) * (1 - lifeRatio);
      _v3A.set(p.x, p.y, p.z);
      _scaleVec.setScalar(fadeScale);
      _quat.copy(this.camera.quaternion);
      _mat4.compose(_v3A, _quat, _scaleVec);
      this.particleMesh.setMatrixAt(i, _mat4);
    }
    this.particleHasActive = stillActive;
    if (!stillActive) {
      this.particleMesh.visible = false;
    }
    if (anyChanged) {
      this.particleMesh.instanceMatrix.needsUpdate = true;
    }
    if (this.particleColorsDirty && this.particleMesh.instanceColor) {
      this.particleMesh.instanceColor.needsUpdate = true;
      this.particleColorsDirty = false;
    }
  }

  private updateRaceCamera(dt: number): void {
    const p = this.playerRacer;
    if (!p) return;

    this.cameraTrauma = this.reducedEffects ? 0 : Math.max(0, this.cameraTrauma - dt / CAMERA_SHAKE);
    const traumaSq = this.cameraTrauma * this.cameraTrauma;
    const shakeAmt = this.reducedEffects ? 0 : traumaSq * 0.48;

    // Gentle auto-return toward player yaw ONLY when driving without LMB/RMB held
    if (!this.isLeftMouseDown && !this.isRightMouseDown && !this.currentTarget) {
      if (this.cameraInspecting) {
        this.orbitAutoReturnTimer -= dt;
        if (this.orbitAutoReturnTimer <= 0) {
          this.cameraInspecting = false;
        }
      }
      if (!this.cameraInspecting && (Math.abs(p.speed) > 4 || this.targetSpeedStep > 0)) {
        let yawDiff = p.yaw - this.camYaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        this.camYaw += yawDiff * (1 - Math.exp(-5.5 * dt));
      }
    }

    const sweepAngle =
      !this.reducedEffects && this.mutationSweepTimer > 0
        ? Math.sin((1 - this.mutationSweepTimer / 2.5) * Math.PI) * 0.38 * this.mutationSweepDir
        : 0;
    const effectiveYaw = this.camYaw + sweepAngle;
    const speedNorm = Math.min(1.2, Math.abs(p.speed) / Math.max(1, this.currentMaxSpeed));
    const dynDist = this.camDistance + (this.cameraInspecting ? 0 : speedNorm * 1.4);

    // OrbitControls target locks smoothly onto probeCamTarget or player center
    const desiredTarget = this.probeCamTarget
      ? _v3B.copy(this.probeCamTarget)
      : _v3B.set(p.x, p.y + 1.45, p.z);
    this.controls.maxDistance = this.probeCamTarget ? 120 : 32;
    this.controls.target.lerp(desiredTarget, 1 - Math.exp(-20 * dt));

    const horizDist = dynDist * Math.cos(this.camPolar);
    const camX = this.controls.target.x - Math.sin(effectiveYaw) * horizDist;
    const camY = this.controls.target.y + dynDist * Math.sin(this.camPolar);
    const camZ = this.controls.target.z - Math.cos(effectiveYaw) * horizDist;

    this.camera.position.set(camX, camY, camZ);
    this.controls.enabled = this.controlsActive;
    this.controls.update();

    // Sync zoom back into camDistance so wheel zoom persists smoothly
    const postDist = this.camera.position.distanceTo(this.controls.target);
    this.camDistance = THREE.MathUtils.clamp(
      postDist - (this.cameraInspecting ? 0 : speedNorm * 1.4),
      this.controls.minDistance,
      this.controls.maxDistance,
    );
    this.camera.lookAt(this.controls.target);

    // fovKick — the frame opens up under hard acceleration and on boost, then
    // relaxes back. Derived from the speed delta so launches and rocket-sled
    // surges read instantly while cruising leaves the lens untouched.
    const accelKick = (speedNorm - this.prevSpeedNorm) / Math.max(dt, 0.0001);
    this.prevSpeedNorm = speedNorm;
    if (!this.reducedEffects && accelKick > 0.05) {
      this.fovKickDeg = Math.min(6.5, this.fovKickDeg + accelKick * 1.25);
    }
    this.fovKickDeg = this.reducedEffects ? 0 : THREE.MathUtils.damp(this.fovKickDeg, 0, 7.5, dt);
    const portraitMobile = this.isMobileMode && this.camera.aspect < 1;
    const baseFov = portraitMobile ? 66 : 56;
    const fovBoost = this.reducedEffects
      ? 0
      : speedNorm * 10 +
        (this.abilitySurgeSec > 0 ? 4.5 : 0) +
        (this.wormWaveSurfing ? 3.5 : 0) +
        this.fovKickDeg;
    const targetFov = baseFov + fovBoost;
    const nextFov = THREE.MathUtils.damp(this.camera.fov, targetFov, 6, dt);
    if (Math.abs(nextFov - this.camera.fov) >= 0.015) {
      this.camera.fov = nextFov;
      this.camera.updateProjectionMatrix();
    }

    const isCanyon = this.activeStage?.biome === 'canyon';
    this.keyLight.position.set(
      p.x + (isCanyon ? -58 : 42),
      p.y + (isCanyon ? 28 - this.currentLowSunFactor * 10 : 54 - this.currentLowSunFactor * 28),
      p.z + (isCanyon ? -78 : -68),
    );
    this.keyLight.target.position.set(p.x, p.y, p.z);
    this.keyLight.target.updateMatrixWorld();

    if (!this.cameraInspecting && !this.reducedEffects) {
      const bankRoll = Math.max(-0.045, Math.min(0.045, p.rig.root.rotation.z * 0.14));
      if (Math.abs(bankRoll) > 0.001) {
        this.camera.rotateZ(bankRoll);
      }
    }

    if (shakeAmt > 0.004) {
      const t = this.elapsedSec;
      const sx = Math.sin(t * 47.0) * 0.65 + Math.cos(t * 73.0) * 0.35;
      const sy = Math.cos(t * 53.0) * 0.65 + Math.sin(t * 89.0) * 0.35;
      const sz = Math.sin(t * 61.0);
      this.camera.position.x += sx * shakeAmt;
      this.camera.position.y += sy * shakeAmt * 0.85;
      this.camera.rotateZ(sz * traumaSq * 0.028);
      this.camera.rotateX(sy * traumaSq * 0.018);
    }
    this.updateAuxiliaryCameras();
  }

  private updateShowcase(dt: number): void {
    const p = this.playerRacer;
    if (!p || !this.activeStage || this.sampledPoints.length < 10) return;

    const n = this.sampledPoints.length;
    const proj = projectPointToServiceRoute(
      p.x,
      p.z,
      this.sampledPoints,
      18,
      false,
      null,
      p.hintIndex,
    );
    p.hintIndex = proj.nearestIndex;

    const lookIdx = Math.min(n - 1, proj.nearestIndex + 7);
    const lookPt = this.sampledPoints[lookIdx];
    const nextPt = this.sampledPoints[Math.min(n - 1, lookIdx + 1)];
    let tx = nextPt.x - lookPt.x;
    let tz = nextPt.z - lookPt.z;
    const tLen = Math.hypot(tx, tz) || 1;
    tx /= tLen;
    tz /= tLen;
    const nx = -tz;
    const nz = tx;

    const laneWeave = Math.sin(this.elapsedSec * 0.42) * 2.8;
    let targetX = lookPt.x + nx * laneWeave;
    let targetZ = lookPt.z + nz * laneWeave;

    // Avoid massive obstacles and solid decor props seamlessly in live attract race
    for (let i = 0; i < this.massiveRouteObstacles.length; i++) {
      const o = this.massiveRouteObstacles[i];
      const ox = o.x - p.x;
      const oz = o.z - p.z;
      const dSq = ox * ox + oz * oz;
      if (dSq < 2600 && dSq > 4) {
        const sideDot = ox * nx + oz * nz;
        const avoidSign = sideDot >= 0 ? -1 : 1;
        targetX += nx * avoidSign * 14 * (1 - Math.sqrt(dSq) / 52);
        targetZ += nz * avoidSign * 14 * (1 - Math.sqrt(dSq) / 52);
      }
    }
    for (let i = 0; i < this.routeDecor.length; i++) {
      const dec = this.routeDecor[i];
      if (dec.kind === 'salt_flowers') continue;
      const dx = dec.x - p.x;
      const dz = dec.z - p.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < 1150 && dSq > 1) {
        const fwdDot = dx * tx + dz * tz;
        if (fwdDot > -2 && fwdDot < 34) {
          const sideDot = dx * nx + dz * nz;
          if (Math.abs(sideDot) < 6.5 * dec.scale + 2.5) {
            const avoidSign = sideDot >= 0 ? -1 : 1;
            const strength = 11 * (1 - fwdDot / 36);
            targetX += nx * avoidSign * strength;
            targetZ += nz * avoidSign * strength;
          }
        }
      }
    }

    // Gentle rival avoidance so Hero weaves cleanly past showcase opponents
    for (const r of this.racers) {
      if (r.isPlayer) continue;
      const rxDiff = r.x - p.x;
      const rzDiff = r.z - p.z;
      const dSq = rxDiff * rxDiff + rzDiff * rzDiff;
      if (dSq < 144 && dSq > 0.25) {
        const dist = Math.sqrt(dSq);
        const sideDot = rxDiff * nx + rzDiff * nz;
        const avoidSign = sideDot >= 0 ? -1 : 1;
        const strength = 5.5 * (1 - dist / 12);
        targetX += nx * avoidSign * strength;
        targetZ += nz * avoidSign * strength;
      }
    }

    const desiredYaw = Math.atan2(targetX - p.x, targetZ - p.z);
    let diff = desiredYaw - p.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const steerInput = Math.max(-1, Math.min(1, diff * 1.8));
    p.yaw += Math.max(-2.6 * dt, Math.min(2.6 * dt, diff * 4.5 * dt));

    const targetSpd = 46 + Math.sin(this.elapsedSec * 0.48) * 6.5;
    p.speed = THREE.MathUtils.damp(p.speed, targetSpd, 2.2, dt);

    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);
    const rx = fz;
    const rz = -fx;
    p.x += fx * p.speed * dt;
    p.z += fz * p.speed * dt;
    const heroShowPush = resolveShowcasePackColliderPush({
      px: p.x,
      py: p.y,
      pz: p.z,
      colliders: this.worldColliders,
      playerRadius: 2.55,
    });
    p.x = heroShowPush.nextX;
    p.z = heroShowPush.nextZ;

    const baseY = sampleRenderedTerrainElevation(
      p.x,
      p.z,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const vertObs = sampleVerticalObstacleElevation(p.x, p.z, this.routeObstacles);
    const groundY = baseY + vertObs.deltaY;
    const hoverRestY = computeHoverRestY(groundY, p.speed, this.elapsedSec);
    p.vy -= 21 * dt;
    p.y += p.vy * dt;
    const clampedShow = clampHopAltitude(p.y, p.vy, baseY);
    p.y = clampedShow.py;
    p.vy = clampedShow.vy;
    if (p.y <= hoverRestY && p.vy <= 0) {
      p.y = THREE.MathUtils.lerp(p.y, hoverRestY, Math.min(1, dt * 16));
      p.vy = vertObs.launchVy > 0 ? Math.min(18, vertObs.launchVy + 3.5) : 0;
    }
    if (p.y < groundY + 0.85) {
      p.y = groundY + 0.85;
      if (p.vy < 0) p.vy = 0;
    }

    this.updateRacerProgress(p, proj.progress);

    const yFwd = sampleRenderedTerrainElevation(
      p.x + fx * 1.9,
      p.z + fz * 1.9,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const yBack = sampleRenderedTerrainElevation(
      p.x - fx * 1.9,
      p.z - fz * 1.9,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const yRight = sampleRenderedTerrainElevation(
      p.x + rx * 1.2,
      p.z + rz * 1.2,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const yLeft = sampleRenderedTerrainElevation(
      p.x - rx * 1.2,
      p.z - rz * 1.2,
      this.sampledPoints,
      this.activeStage.biome,
      this.routeSpatialIndex,
      undefined,
      this.routeRavines,
      this.routeDeepRavines,
      this.duneBelts,
    ).height;
    const grounded = p.y <= hoverRestY + 0.55;
    p.rig.root.rotation.order = 'YXZ';
    p.rig.root.position.set(p.x, p.y, p.z);
    p.rig.root.rotation.y = p.yaw;
    p.rig.root.rotation.x = THREE.MathUtils.damp(
      p.rig.root.rotation.x,
      grounded ? Math.atan2(yBack - yFwd, 3.8) : 0,
      10,
      dt,
    );
    p.rig.root.rotation.z = THREE.MathUtils.damp(
      p.rig.root.rotation.z,
      grounded ? Math.atan2(yRight - yLeft, 2.4) : 0,
      10,
      dt,
    );
    p.rig.bodyGroup.rotation.z = THREE.MathUtils.damp(
      p.rig.bodyGroup.rotation.z,
      -steerInput * 0.1,
      8,
      dt,
    );
    p.rig.struts.forEach((st, idx) => {
      const side = idx % 2 === 0 ? 1 : -1;
      st.rotation.z = THREE.MathUtils.damp(st.rotation.z, side * 0.04 + steerInput * 0.1, 10, dt);
    });
    const showPulse = 0.92 + 0.16 * Math.sin(this.elapsedSec * 24);
    p.rig.thrusters.forEach((th) => th.scale.setScalar(showPulse));
    p.rig.shadowPlane.position.y = baseY - p.y + 0.05;
    if (p.rig.heroHeadGroup) {
      p.rig.heroHeadGroup.rotation.y = THREE.MathUtils.damp(
        p.rig.heroHeadGroup.rotation.y,
        steerInput * 0.28 + this.cursorNdcX * 0.18,
        6,
        dt,
      );
    }
    applyMutationVisualsToRig(
      p.rig,
      this.showcaseTraits,
      this.elapsedSec,
      Math.abs(p.speed) / MAX_SPEED_MPS,
    );

    if (grounded && Math.random() < dt * 16) {
      const sideSign = Math.random() < 0.5 ? -1.05 : 1.05;
      this.spawnParticles(
        p.x - fx * 2.1 + rx * sideSign,
        baseY + 0.3,
        p.z - fz * 2.1 + rz * sideSign,
        2,
        Math.abs(steerInput) > 0.35 ? 0xd89a4a : 0xe3c6a8,
        4.6,
        1.65,
      );
    }

    for (const r of this.racers) {
      if (r.isPlayer) continue;
      this.updateAiRacer(r, dt, false);
    }

    // Clean non-destructive pack separation in attract mode (synced immediately to rig & terrain floor)
    const minPackSep = 4.25;
    const minPackSepSq = minPackSep * minPackSep;
    for (let i = 0; i < this.racers.length; i++) {
      for (let j = i + 1; j < this.racers.length; j++) {
        const a = this.racers[i];
        const b = this.racers[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dSq = dx * dx + dz * dz;
        if (dSq > 0.0001 && dSq < minPackSepSq) {
          const dist = Math.sqrt(dSq);
          const push = (minPackSep - dist) * 0.5;
          a.x -= (dx / dist) * push;
          a.z -= (dz / dist) * push;
          b.x += (dx / dist) * push;
          b.z += (dz / dist) * push;
          const gyA = sampleRenderedTerrainElevation(
            a.x,
            a.z,
            this.sampledPoints,
            this.activeStage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          const gyB = sampleRenderedTerrainElevation(
            b.x,
            b.z,
            this.sampledPoints,
            this.activeStage.biome,
            this.routeSpatialIndex,
            undefined,
            this.routeRavines,
            this.routeDeepRavines,
            this.duneBelts,
          ).height;
          a.y = Math.max(gyA + 0.85, a.y);
          b.y = Math.max(gyB + 0.85, b.y);
          a.rig.root.position.set(a.x, a.y, a.z);
          b.rig.root.position.set(b.x, b.y, b.z);
        }
      }
    }

    const playerDistM = this.getExactDistanceMeters(p.x, p.z, proj.nearestIndex);
    const gateRes = evaluateGatePassageStep({
      playerX: p.x,
      playerZ: p.z,
      playerDistM,
      activeGateIndex: this.activeGateIndex,
      gates: this.routeGates,
    });
    if (gateRes.passed) {
      this.activeGateIndex = gateRes.nextActiveGateIndex;
      this.terrainBuilt?.setActiveGate(this.activeGateIndex);
    }

    if (p.progress > 0.72) {
      this.positionShowcasePack(5);
    }

    updateCloudShadowPatches(this.cloudShadows, dt, p.x, p.z);
    updateSaltWhirlwinds(
      this.whirlwinds,
      dt,
      p.x,
      p.z,
      fx,
      fz,
      this.elapsedSec * 90 + 7,
    );
    updateFaunaHerds(
      this.faunaHerds,
      dt,
      this.sampledPoints,
      this.cumulativeMeters,
      playerDistM,
      p.x,
      p.z,
      1,
      0.05,
      this.faunaTriggeredSegments,
    );
    if (this.alienLayer) {
      updateAlienMonoliths(this.alienLayer.monoliths, dt, p.x, p.z);
      updateSailerFlocks(
        this.alienLayer.sailerFlocks,
        dt,
        p.x,
        p.y,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
      );
      updateThreadColonies(this.alienLayer.threadColonies, dt, p.x, p.z);
      updateEarthWhale(
        this.alienLayer.earthWhale,
        dt,
        p.x,
        p.z,
        this.sampledPoints,
        this.activeStage.biome,
        this.routeSpatialIndex,
      );
    }

    this.updateTerrainVisuals(dt, p.progress);
    this.updateParticles(dt);
    this.applyShowcaseCamera();
  }

  private triggerAlienRadioLine(): void {
    if (this.alienRadioCooldown > 0 || this.voiceLine) return;
    const exchanges: Array<{ textEn: string; textRu: string }> = [
      {
        textEn: 'Shimmer: "A ring hanging against the wind again — who left these?" — Kotyl: "Shut up and drive, or you will ask the salt."',
        textRu: 'Мерцающий: «Снова кольцо против ветра — кто это оставил?» — Котыл: «Не отвлекайся, а то спросишь у соли.»',
      },
      {
        textEn: 'Shimmer: "Did that black slab just turn while we blinked?" — Kotyl: "Heat haze. Keep your hands on the yoke."',
        textRu: 'Мерцающий: «Чёрная плита повернулась, пока мы моргнули?» — Котыл: «Марево. Держи руль ровнее.»',
      },
      {
        textEn: 'Shimmer: "Those sails fold before we even touch them..." — Kotyl: "Less poetry, Shimmer. Just steer clear."',
        textRu: 'Мерцающий: «Паруса складываются ещё до касания...» — Котыл: «Меньше лирики, Мерцающий. Объезжай.»',
      },
      {
        textEn: 'Shimmer: "Green threads singing against the wind — are they calling something?" — Kotyl: "Not us. Watch the line."',
        textRu: 'Мерцающий: «Нити поют против ветра — они кого-то зовут?» — Котыл: «Точно не нас. Смотри на трассу.»',
      },
    ];
    const line = exchanges[this.alienRadioCursor % exchanges.length];
    this.alienRadioCursor += 1;
    this.voiceLine = {
      speaker: 'taka',
      textEn: line.textEn,
      textRu: line.textRu,
    };
    this.voiceTimerSec = 6.2;
    this.alienRadioCooldown = 18;
  }

  private finishRace(dnf: boolean): void {
    if (this.raceFinished || !this.activeStage || !this.playerRacer) return;
    this.raceFinished = true;
    this.invulnTimerSec = 0;
    this.playerRacer.rig.root.visible = true;
    this.audio.updateEngineHum(false, 0);
    this.audio.updateShipAmbientHum(0);
    this.clearAllInputs();

    const sorted = [...this.racers].sort((a, b) => b.totalProgress - a.totalProgress);
    const placement = dnf ? sorted.length : sorted.findIndex((r) => r.isPlayer) + 1;
    const hullPct = (this.durability / Math.max(1, this.maxDurability)) * 100;
    const questEval = this.activeQuest
      ? evaluateFieldQuest(this.activeQuest, {
          dnf,
          totalDose: this.totalDose,
          ramsCommitted: this.ramsCommitted,
          hullPercent: hullPct,
          hopClears: this.hopClears,
          rampLaunches: this.rampLaunches,
        })
      : null;
    const questCompleted = Boolean(questEval?.completed);
    const questBonusFluxite = questCompleted && this.activeQuest ? this.activeQuest.bonusFluxite : 0;
    const questBonusRep = questCompleted && this.activeQuest ? this.activeQuest.bonusReputation : 0;
    const beaconBonusFluxite = this.beaconsCollected * 35;
    const nearMissBonusFluxite = calculateNearMissBonus(this.nearMissCount);

    const lastHit = this.damageLog[this.damageLog.length - 1];
    const fatalSourceId = dnf ? (this.fatalSourceId ?? lastHit?.sourceId ?? 'outcrop') : null;
    const fatalFromAngleRad = dnf ? (this.fatalFromAngleRad ?? lastHit?.fromAngleRad ?? 0) : null;
    const lastCheckpointKm = Math.round(
      this.chartKm(this.routeCheckpoints[this.lastCheckpointIndex]?.distanceM ?? 0),
    );
    const proj = projectPointToServiceRoute(
      this.playerRacer.x,
      this.playerRacer.z,
      this.sampledPoints,
      18,
      this.isCircuitClosed,
      this.forkZone,
      this.playerRacer.hintIndex,
    );
    const playerDistM = this.getExactDistanceMeters(this.playerRacer.x, this.playerRacer.z, proj.nearestIndex);
    let currentSegment = 1;
    if (this.routeSegments.length === 3) {
      if (playerDistM >= this.routeSegments[1].endMeters) currentSegment = 3;
      else if (playerDistM >= this.routeSegments[0].endMeters) currentSegment = 2;
    }

    this.callbacks.onRaceFinish({
      stageId: this.activeStage.id,
      stageNumber: this.activeStage.stageNumber,
      dnf,
      placement,
      totalRacers: this.racers.length,
      elapsedSec: this.raceElapsedSec,
      totalDose: Math.round(this.totalDose),
      ramsCommitted: this.ramsCommitted,
      reputationDelta: -this.ramReputationPenalty + questBonusRep + this.beaconRepBonus,
      stageReward: this.activeStage.baseReward,
      placementReward: 0,
      doseReward: 0,
      questBonusFluxite,
      questCompleted,
      questTitleEn: this.activeQuest?.titleEn,
      questTitleRu: this.activeQuest?.titleRu,
      beaconsCollected: this.beaconsCollected,
      beaconBonusFluxite,
      nearMissCount: this.nearMissCount,
      nearMissBonusFluxite,
      alienPartsBonusFluxite: this.alienPartsCollected,
      artifactBonusFluxite: this.artifactBonusFluxite,
      totalFluxiteEarned: 0,
      sessionBoons: [...this.sessionBoons],
      newlyFixatedTraits: [],
      displacedTraits: [],
      discoveredMutations: Array.from(this.discoveredInRace),
      damageReport: { ...this.subsystems },
      recordedGhost:
        !dnf && this.recordedGhostFrames.length >= 2 ? [...this.recordedGhostFrames] : undefined,
      fatalSourceId,
      fatalFromAngleRad,
      damageLog: [...this.damageLog],
      damageSummary: summarizeDamageBySource(this.damageLog),
      lastCheckpointKm,
      currentSegment,
      packLineup: sorted.map((r, idx) => ({
        id: r.id,
        placement: idx + 1,
        isPlayer: r.isPlayer,
        traits: r.isPlayer ? [...this.permanentTraits, ...this.sessionBoons] : [...(r.traits ?? [])],
        growthStage: r.isPlayer
          ? ((this.permanentTraits.length >= 3 ? 3 : this.permanentTraits.length >= 2 ? 2 : 1) as 1 | 2 | 3)
          : (r.growthStage ?? 1),
      })),
    });
  }

  private updateSegmentGateTotals(): void {
    let s1 = 0;
    let s2 = 0;
    let s3 = 0;
    for (let i = 0; i < this.routeGates.length; i++) {
      const seg = this.routeGates[i].segmentIndex;
      if (seg === 1) s1++;
      else if (seg === 2) s2++;
      else if (seg === 3) s3++;
    }
    this.segmentGateTotals[0] = s1 || 1;
    this.segmentGateTotals[1] = s2 || 1;
    this.segmentGateTotals[2] = s3 || 1;
  }

  private resetHudSnapshotCaches(): void {
    this.cachedBeaconsCollectedVersion = -1;
    this.cachedAlienPartsVersion = -1;
    this.cachedMinimapGateIndex = -1;
    this.cachedCheckpointIdx = -1;
    this.cachedSessionBoonsLen = -1;
    this.cachedDamageLogLen = -1;
    this.cachedMinimapBeacons = [];
    this.cachedMinimapArtifacts = [];
    this.cachedMinimapGates = [];
    this.cachedMinimapCheckpoints = [];
    this.cachedSessionBoonsSnapshot = [];
    this.cachedDamageLogSnapshot = [];
  }

  private emitHudSnapshot(): void {
    if (!this.activeStage || !this.playerRacer) return;
    const p = this.playerRacer;
    let playerIdx = -1;
    for (let i = 0; i < this.racers.length; i++) {
      if (this.racers[i].isPlayer) {
        playerIdx = i;
        break;
      }
    }
    let pos = 1;
    for (let i = 0; i < this.racers.length; i++) {
      if (i === playerIdx) continue;
      const r = this.racers[i];
      if (
        r.totalProgress > p.totalProgress ||
        (r.totalProgress === p.totalProgress && i < playerIdx)
      ) {
        pos++;
      }
    }
    const proj = projectPointToServiceRoute(
      p.x,
      p.z,
      this.sampledPoints,
      18,
      this.isCircuitClosed,
      this.forkZone,
      p.hintIndex,
    );
    const speedKmh = Math.round(Math.abs(p.speed) * MPS_TO_KMH);
    const actualStep = computeSpeedStep(p.speed, this.currentMaxSpeed);
    const speedStep =
      this.targetSpeedStep > 0
        ? Math.max(Math.min(8, this.targetSpeedStep + (this.wormWaveSurfing ? 1 : 0)), actualStep)
        : actualStep;
    const gear = Math.min(8, Math.max(1, speedStep || 1));
    const overallProgress = Math.min(1, Math.max(0, p.progress));
    const playerDistM = this.getExactDistanceMeters(p.x, p.z, proj.nearestIndex);
    let activeSegIdx = 0;
    if (this.routeSegments.length === 3) {
      if (playerDistM >= this.routeSegments[1].endMeters) activeSegIdx = 2;
      else if (playerDistM >= this.routeSegments[0].endMeters) activeSegIdx = 1;
    }
    const segInfo = this.routeSegments[activeSegIdx];
    const segment = activeSegIdx + 1;
    const totalSegments = this.routeSegments.length || 3;
    const gridOffsetM = this.cumulativeMeters[12] ?? 0;
    const segmentDistanceKm = segInfo
      ? Number(
          mapMetersToChartedKm(
            Math.max(0, playerDistM - segInfo.startMeters),
            gridOffsetM,
            this.totalRouteMeters,
            this.routeKm,
            this.isCircuitClosed,
          ).toFixed(1),
        )
      : 0;
    const segmentTotalKm = segInfo
      ? Number(
          mapMetersToChartedKm(
            segInfo.lengthMeters,
            gridOffsetM,
            this.totalRouteMeters,
            this.routeKm,
            this.isCircuitClosed,
          ).toFixed(1),
        )
      : Math.round(this.routeKm / 3);
    const segmentProgress = segInfo
      ? Math.max(0, Math.min(1, (playerDistM - segInfo.startMeters) / Math.max(1, segInfo.lengthMeters)))
      : overallProgress;
    const segmentEventDone = Boolean(this.segmentEventDone[activeSegIdx]);

    const activeGate =
      this.routeGates[Math.min(this.activeGateIndex, Math.max(0, this.routeGates.length - 1))];
    const segmentGateTotal = this.segmentGateTotals[segment - 1] ?? 1;
    const segmentGateNumber =
      activeGate && activeGate.segmentIndex === segment
        ? activeGate.gateInSegment + 1
        : this.activeGateIndex >= this.routeGates.length
          ? segmentGateTotal
          : activeGate && activeGate.segmentIndex > segment
            ? segmentGateTotal
            : 1;

    let nextGateDistanceM = 0;
    let nextGateBearingRad = 0;
    if (activeGate) {
      const bearing = computeGateCompassBearing(
        p.x,
        p.z,
        p.yaw,
        activeGate.x,
        activeGate.z,
      );
      nextGateDistanceM = Math.round(bearing.distanceM);
      nextGateBearingRad = bearing.relativeBearingRad;
    }

    const segmentGateOpen = this.activeGateIndex >= this.routeGates.length;
    const missedEventReverseActive = false;
    const missedEventDistanceM = 0;
    const lastCheckpointKm = Math.round(
      this.chartKm(this.routeCheckpoints[this.lastCheckpointIndex]?.distanceM ?? 0),
    );

    const totalDistanceKm = this.isCircuitClosed ? Math.round(this.totalRouteMeters / 1000) : this.routeKm;
    const distanceKm = this.chartKm(playerDistM);
    const startMetersOffset = this.cumulativeMeters[12] ?? 0;
    const drivenMeters = Math.max(0, playerDistM - startMetersOffset);
    const remainingMeters = Math.max(0, this.totalRouteMeters - playerDistM);
    const etaSec =
      drivenMeters > 100 && this.raceElapsedSec > 1.8 && remainingMeters > 20
        ? Math.min(
            3600,
            Math.max(1, Math.round((this.raceElapsedSec / drivenMeters) * remainingMeters)),
          )
        : 0;

    const minimapRacers = this.hudMinimapRacersScratch;
    let activeCount=0;
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      const charId = r.isPlayer ? 'taka' : (r.id as CharacterId);
      const charInfo = CHARACTERS[charId];
      const color = r.isPlayer ? '#2dd4bf' : charInfo.accentColor;
      const rTraits = r.isPlayer ? this.permanentTraits : r.traits;
      const rStage = r.growthStage;
      if(r.retired)continue;
      const mapIndex=activeCount++;
      let entry = minimapRacers[mapIndex];
      if (!entry) {
        entry = {
          id: r.id,
          x: r.x,
          z: r.z,
          color,
          isPlayer: r.isPlayer,
          traits: rTraits,
          growthStage: rStage,
          nameEn: charInfo?.nameEn,
          nameRu: charInfo?.nameRu,
        };
        minimapRacers[mapIndex] = entry;
      } else {
        entry.id = r.id;
        entry.x = r.x;
        entry.z = r.z;
        entry.color = color;
        entry.isPlayer = r.isPlayer;
        entry.traits = rTraits;
        entry.growthStage = rStage;
        entry.nameEn = charInfo?.nameEn;
        entry.nameRu = charInfo?.nameRu;
      }
      entry.hull=r.hull??100;
    }

    minimapRacers.length=activeCount;
    let nearbyMutatedRival: RaceHudSnapshot['nearbyMutatedRival'] = null;
    let bestMutDist = 350;
    for (let i = 0; i < this.racers.length; i++) {
      const r = this.racers[i];
      if (r.retired || r.isPlayer || !r.traits || r.traits.length === 0) continue;
      const d = Math.hypot(r.x - p.x, r.z - p.z);
      if (d <= bestMutDist) {
        bestMutDist = d;
        const ch = CHARACTERS[r.id as CharacterId];
        const callout = buildNpcMutationRadarCallout(r.id as CharacterId, r.traits);
        nearbyMutatedRival = {
          id: r.id as CharacterId,
          nameEn: ch?.nameEn ?? String(r.id),
          nameRu: ch?.nameRu ?? String(r.id),
          traits: r.traits,
          growthStage: r.growthStage ?? 1,
          distanceM: Math.round(d),
          calloutEn: callout.calloutEn,
          calloutRu: callout.calloutRu,
        };
      }
    }
    const overtakeDrama: RaceHudSnapshot['overtakeDrama'] =
      this.overtakeDramaTimerSec > 0 && this.overtakeDramaTargetId
        ? {
            active: true,
            npcId: this.overtakeDramaTargetId,
            traits: this.overtakeDramaTraits,
            captionEn: `${CHARACTERS[this.overtakeDramaTargetId]?.nameEn ?? this.overtakeDramaTargetId} — Symbiosis organs flared!`,
            captionRu: `${CHARACTERS[this.overtakeDramaTargetId]?.nameRu ?? this.overtakeDramaTargetId} — органы симбиоза вблизи!`,
          }
        : null;

    let radarTargetX = p.x;
    let radarTargetZ = p.z;
    let radarKind: 'vent' | 'patch' | 'beacon' = 'vent';
    let radarDistSq = Infinity;
    if (this.radarActive) {
      for (const b of this.beacons) {
        if (b.collected) continue;
        const dx = b.x - p.x;
        const dz = b.z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < radarDistSq) {
          radarDistSq = dSq;
          radarTargetX = b.x;
          radarTargetZ = b.z;
          radarKind = 'beacon';
        }
      }
      if (!Number.isFinite(radarDistSq)) {
        for (const v of this.vents) {
          const dx = v.x - p.x;
          const dz = v.z - p.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < radarDistSq) {
            radarDistSq = dSq;
            radarTargetX = v.x;
            radarTargetZ = v.z;
            radarKind = 'vent';
          }
        }
      }
    }
    const radarDist = Number.isFinite(radarDistSq) ? Math.sqrt(radarDistSq) : Infinity;

    if (this.floatingEvents.length > 0) {
      const now = performance.now();
      let writeIdx = 0;
      for (let i = 0; i < this.floatingEvents.length; i++) {
        const e = this.floatingEvents[i];
        if (now - e.timestamp < 2400) {
          this.floatingEvents[writeIdx++] = e;
        }
      }
      this.floatingEvents.length = writeIdx;
    }

    const hullPct = (this.durability / Math.max(1, this.maxDurability)) * 100;
    const questEval = this.activeQuest
      ? evaluateFieldQuest(this.activeQuest, {
          dnf: false,
          totalDose: this.totalDose,
          ramsCommitted: this.ramsCommitted,
          hullPercent: hullPct,
          hopClears: this.hopClears,
          rampLaunches: this.rampLaunches,
        })
      : null;

    let worldPrompt: RaceHudSnapshot['worldPrompt'] = null;
    let bestPromptDistSq = Infinity;
    let promptPosX = 0;
    let promptPosY = 0;
    let promptPosZ = 0;
    let promptEn = '';
    let promptRu = '';

    for (const b of this.beacons) {
      if (b.collected) continue;
      const dx = b.x - p.x;
      const dz = b.z - p.z;
      const dSq = dx * dx + dz * dz;
      if (dSq <= 44 * 44 && dSq < bestPromptDistSq) {
        bestPromptDistSq = dSq;
        promptPosX = b.x;
        promptPosY = b.y + 3.2;
        promptPosZ = b.z;
        promptEn = b.nameEn;
        promptRu = b.nameRu;
      }
    }
    if (this.forkZone && !this.forkRepairUsed) {
      const rp = this.forkZone.repairPad;
      const dx = rp.x - p.x;
      const dz = rp.z - p.z;
      const dSq = dx * dx + dz * dz;
      if (dSq <= 48 * 48 && dSq < bestPromptDistSq) {
        bestPromptDistSq = dSq;
        promptPosX = rp.x;
        promptPosY = rp.y + 2.8;
        promptPosZ = rp.z;
        promptEn = 'Service Repair Lock';
        promptRu = 'Сервисный рем-шлюз';
      }
    }
    if (Number.isFinite(bestPromptDistSq)) {
      const bestPromptDist = Math.sqrt(bestPromptDistSq);
      _v3A.set(promptPosX, promptPosY, promptPosZ);
      _v3A.project(this.camera);
      if (_v3A.z >= -1 && _v3A.z <= 1) {
        const px = (_v3A.x * 0.5 + 0.5) * 100;
        const py = (-_v3A.y * 0.5 + 0.5) * 100;
        if (px >= 4 && px <= 96 && py >= 8 && py <= 82) {
          worldPrompt = {
            x: Number(px.toFixed(1)),
            y: Number(py.toFixed(1)),
            textEn: promptEn,
            textRu: promptRu,
            distance: Math.round(bestPromptDist),
          };
        }
      }
    }

    if (this.cachedBeaconsCollectedVersion !== this.beaconsCollected) {
      this.cachedBeaconsCollectedVersion = this.beaconsCollected;
      this.cachedMinimapBeacons = this.beacons.map((b) => ({
        x: b.x,
        z: b.z,
        collected: b.collected,
      }));
    }
    if (this.cachedAlienPartsVersion !== this.artifactBonusFluxite) {
      this.cachedAlienPartsVersion = this.artifactBonusFluxite;
      this.cachedMinimapArtifacts = this.alienArtifacts.map((a) => ({
        x: a.x,
        z: a.z,
        collected: a.collected,
      }));
    }
    if (this.cachedMinimapGateIndex !== this.activeGateIndex) {
      this.cachedMinimapGateIndex = this.activeGateIndex;
      this.cachedMinimapGates = this.routeGates.map((g, idx) => ({
        index: idx,
        x: g.x,
        z: g.z,
        passed: idx < this.activeGateIndex,
        active: idx === this.activeGateIndex,
      }));
    }
    if (this.cachedCheckpointIdx !== this.lastCheckpointIndex) {
      this.cachedCheckpointIdx = this.lastCheckpointIndex;
      this.cachedMinimapCheckpoints = this.routeCheckpoints.map((cp, idx) => ({
        x: cp.x,
        z: cp.z,
        distanceKm: Math.round(this.chartKm(cp.distanceM)),
        reached: idx <= this.lastCheckpointIndex,
      }));
    }
    if (this.cachedSessionBoonsLen !== this.sessionBoons.length) {
      this.cachedSessionBoonsLen = this.sessionBoons.length;
      this.cachedSessionBoonsSnapshot = [...this.sessionBoons];
    }
    if (this.cachedDamageLogLen !== this.damageLog.length) {
      this.cachedDamageLogLen = this.damageLog.length;
      this.cachedDamageLogSnapshot = [...this.damageLog];
    }

    const nearbyRavines = this.hudNearbyRavinesScratch;
    nearbyRavines.length = 0;
    const maxRavineDistSq = 1400 * 1400;
    for (let i = 0; i < this.routeRavines.length; i++) {
      const r = this.routeRavines[i];
      const dx = r.x - p.x;
      const dz = r.z - p.z;
      if (dx * dx + dz * dz <= maxRavineDistSq) {
        const idx = nearbyRavines.length;
        let blip = nearbyRavines[idx];
        if (!blip) {
          blip = { x: r.x, z: r.z, yaw: r.yaw, spanWidth: r.halfLength * 2 };
          nearbyRavines.push(blip);
        } else {
          blip.x = r.x;
          blip.z = r.z;
          blip.yaw = r.yaw;
          blip.spanWidth = r.halfLength * 2;
        }
        if (nearbyRavines.length >= 10) break;
      }
    }

    let radarWhirlwinds: RadarWhirlwindBlip[] = _emptyWhirlwinds;
    if (this.whirlwinds.length > 0) {
      radarWhirlwinds = this.hudWhirlwindsScratch;
      radarWhirlwinds.length = this.whirlwinds.length;
      for (let wi = 0; wi < this.whirlwinds.length; wi++) {
        const w = this.whirlwinds[wi];
        let wb = radarWhirlwinds[wi];
        if (!wb) {
          wb = { x: w.x, z: w.z, radius: w.baseRadius, strength: w.strength };
          radarWhirlwinds[wi] = wb;
        } else {
          wb.x = w.x;
          wb.z = w.z;
          wb.radius = w.baseRadius;
          wb.strength = w.strength;
        }
      }
    }

    const subDst = this.hudSubsystemsScratch;
    subDst.engine = this.subsystems.engine;
    subDst.steering = this.subsystems.steering;
    subDst.suspension = this.subsystems.suspension;
    subDst.armor = this.subsystems.armor;
    subDst.steeringBias = this.subsystems.steeringBias;

    let activeBuffsSnap: ActiveMutationBuff[] = _emptyActiveBuffs;
    if (this.activeBuffs.length > 0) {
      activeBuffsSnap = this.hudActiveBuffsScratch;
      activeBuffsSnap.length = this.activeBuffs.length;
      for (let bi = 0; bi < this.activeBuffs.length; bi++) {
        const src = this.activeBuffs[bi];
        let dst = activeBuffsSnap[bi];
        if (!dst) {
          dst = { id: src.id, remainingSec: src.remainingSec, durationSec: src.durationSec };
          activeBuffsSnap[bi] = dst;
        } else {
          dst.id = src.id;
          dst.remainingSec = src.remainingSec;
          dst.durationSec = src.durationSec;
        }
      }
    }

    this.callbacks.onHudUpdate({
      speedKmh,
      speedStep,
      gear,
      lap: Math.min(this.activeStage.laps, p.lap),
      totalLaps: this.activeStage.laps,
      isPointToPoint: !this.isCircuitClosed,
      segment,
      totalSegments,
      segmentDistanceKm,
      segmentTotalKm,
      segmentProgress,
      segmentGateOpen,
      segmentEventDone,
      missedEventReverseActive,
      missedEventDistanceM,
      nextGateNumber: Math.min(this.routeGates.length, this.activeGateIndex + 1),
      totalGates: this.routeGates.length,
      segmentGateNumber,
      segmentGateTotal,
      nextGateDistanceM,
      nextGateBearingRad,
      missedGateReverseActive: this.missedGateReverseActive,
      missedGateDistanceM: this.missedGateDistanceM,
      gateFlashTimestamp: this.gateFlashTimestamp,
      lastCheckpointKm,
      distanceKm,
      totalDistanceKm,
      etaSec,
      position: pos,
      totalRacers: this.racers.length,
      durability: Math.round(this.durability),
      maxDurability: this.maxDurability,
      subsystems: subDst,
      dose: Math.round(this.dose),
      totalDose: Math.round(this.totalDose),
      elapsedSec: Math.round(this.raceElapsedSec),
      progress: overallProgress,
      playerX: p.x,
      playerZ: p.z,
      playerYaw: p.yaw,
      activeBuffs: activeBuffsSnap,
      sessionBoons: this.cachedSessionBoonsSnapshot,
      abilityCooldown: Number(this.abilityCooldown.toFixed(1)),
      abilityMaxCooldown: DASH_COOLDOWN,
      dashForm:
        this.abilitySurgeSec > 0
          ? this.dashForm
          : this.isPlayerGrabbedOrSnared()
            ? 'escape_teleport'
            : (this.playerGliding || this.airborneFromHopOrRamp || this.currentAltitudeM > 4.2) &&
                !this.airFlashUsedThisJump
              ? 'air_flash'
              : 'dash_surge',
      dashActiveSec: Number(this.abilitySurgeSec.toFixed(1)),
      airFlashReady:
        (this.playerGliding || this.airborneFromHopOrRamp || this.currentAltitudeM > 4.2) &&
        !this.airFlashUsedThisJump,
      isDrifting: this.touchDrift || this.isActionHeld(this.bindings.drift),
      isOffWornPath: false,
      cursorMoveActive: this.cursorMoveActive,
      hudStaticActive: this.hudStaticTimer > 0,
      cameraInspecting: this.cameraInspecting,
      radar: {
        active: this.radarActive,
        x: radarTargetX,
        z: radarTargetZ,
        kind: radarKind,
        distance: Number.isFinite(radarDist) ? Math.round(radarDist) : 0,
        whirlwinds: radarWhirlwinds,
        ravines: nearbyRavines,
      },
      worldPrompt,
      beaconsCollected: this.beaconsCollected,
      beaconsTotal: this.beacons.length,
      nearMissCount: this.nearMissCount,
      voiceTransmission: this.voiceLine,
      lastMutationEvent: this.lastMutationEvent,
      floatingEvents: _emptyFloatingEvents,
      quest: this.activeQuest && questEval
        ? {
            titleEn: this.activeQuest.titleEn,
            titleRu: this.activeQuest.titleRu,
            current: questEval.current,
            target: this.activeQuest.targetValue,
            status: questEval.status,
          }
        : null,
      minimapPoints: this.cachedMinimapPoints,
      minimapForkPoints:
        this.cachedForkMinimapPoints.length > 1 ? this.cachedForkMinimapPoints : undefined,
      minimapBeacons: this.cachedMinimapBeacons,
      chapterAlert:this.phenomena?.alert??(this.elapsedSec-this.lastPulse<1.3?'pulse':null),
      minimapRacers,
      nearbyMutatedRival,
      overtakeDrama,
      minimapGates: this.cachedMinimapGates,
      minimapCheckpoints: this.cachedMinimapCheckpoints,
      minimapDeepRavines: this.cachedMinimapDeepRavines,
      minimapBitumenLakes: this.cachedMinimapBitumenLakes,
      minimapArtifacts: this.cachedMinimapArtifacts,
      minimapCrashedShip: this.crashedShip
        ? { x: this.crashedShip.x, z: this.crashedShip.z, yaw: this.crashedShip.yaw }
        : null,
      minimapWeatherFronts: this.cachedMinimapWeatherFronts,
      damageLog: this.cachedDamageLogSnapshot,
      invulnRemainingSec: Number(this.invulnTimerSec.toFixed(1)),
      incomingThreats:
        this.lastIncomingThreats.length > 0 ? this.lastIncomingThreats : _emptyThreats,
      radarHighlightSec: Number(this.radarHighlightSec.toFixed(1)),
      quicksandInPatch: this.quicksandInPatch,
      quicksandSinking01: this.quicksandSinking01,
      minimapQuicksands: this.cachedMinimapQuicksands,
      altitudeM: Number(this.currentAltitudeM.toFixed(1)),
      ceilingActive: this.ceilingBreaching || this.ceilingTetherDropping,
      ceilingBreachSec: Number(this.ceilingBreachSec.toFixed(1)),
      ceilingGraceRemainingSec: Number(this.ceilingGraceRemainingSec.toFixed(1)),
      isGliding: this.playerGliding,
      minimapDuneBelts: this.cachedMinimapDuneBelts,
      baitActiveSec: Number(this.baitMarker.remainingSec.toFixed(1)),
      baitCooldownSec: Number(this.baitMarker.cooldownSec.toFixed(1)),
      wormWaveSurfing: this.wormWaveSurfing,
      glideFuelPct: Math.round((this.glideFuelSec / GLIDE_MAX_FUEL_SEC) * 100),
      repelCooldownSec: Number(this.repelCooldownSec.toFixed(1)),
      repelMaxCooldownSec: REPEL_PULSE_COOLDOWN_SEC,
      backflipCooldownSec: Number(this.backflipCooldownSec.toFixed(1)),
      backflipActive: this.flipAt >= 0 && this.elapsedSec - this.flipAt < BACKFLIP_DURATION_SEC,
      nemesisId: this.nemesisId,
      packRivalIds: this.packRivalIds,
      multiplayerRoomCode: sharedMultiplayer.roomCode,
      multiplayerPeersCount: sharedMultiplayer.getRemotePeers().length,
    });
    // Publish telemetry to active multiplayer room when racing
    if (sharedMultiplayer.roomCode && this.mode === 'race' && this.playerRacer) {
      this.mpPublishTimer += 0.12;
      if (this.mpPublishTimer >= 0.12) {
        this.mpPublishTimer = 0;
        sharedMultiplayer.publishTelemetry({
          x: this.playerRacer.x,
          y: this.playerRacer.y,
          z: this.playerRacer.z,
          yaw: this.playerRacer.yaw,
          speed: this.playerRacer.speed,
          progress: overallProgress,
          hull: Math.round((this.durability / Math.max(1, this.maxDurability)) * 100),
          retired: Boolean(this.playerRacer.retired),
        });
      }
    }
  }

  private render(): void {
    const viewW = this.container.clientWidth || window.innerWidth || 1280;
    const viewH = this.container.clientHeight || window.innerHeight || 720;
    this.renderer.setScissorTest(false);
    this.renderer.setViewport(0, 0, viewW, viewH);

    // Cinematic lens pass follows speed + impact trauma (uniform writes only).
    if (this.gradePass) {
      const p = this.playerRacer;
      const speedNorm = p
        ? Math.min(1.2, Math.abs(p.speed) / Math.max(1, this.currentMaxSpeed))
        : 0;
      this.applyGradeUniforms(speedNorm, this.cameraTrauma);
      const res = this.gradePass.uniforms['uResolution'].value as THREE.Vector2;
      res.set(viewW, viewH);
    }

    if (
      !this.isSoftwareGl &&
      this.drsAllowComposer &&
      this.composer &&
      (this.graphics === 'high' || this.graphics === 'ultra')
    ) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    if (
      this.mode === 'race' &&
      this.playerRacer &&
      (this.auxMirrorViewport || this.auxSkyViewport)
    ) {
      const prevVis = this.playerRacer.rig.root.visible;
      const prevAutoClear = this.renderer.autoClear;
      this.playerRacer.rig.root.visible = false;
      this.renderer.autoClear = false;
      this.renderer.setScissorTest(true);

      const renderSub = (rect: AuxCameraViewportRect | null, cam: THREE.PerspectiveCamera) => {
        if (!rect || rect.width < 8 || rect.height < 8) return;
        const vx = Math.max(0, Math.round(rect.left));
        const vw = Math.max(1, Math.min(viewW - vx, Math.round(rect.width)));
        const vh = Math.max(1, Math.round(rect.height));
        const vy = Math.max(0, Math.round(viewH - (rect.top + rect.height)));
        const aspect = vw / vh;
        if (Math.abs(cam.aspect - aspect) > 0.01) {
          cam.aspect = aspect;
          cam.updateProjectionMatrix();
        }
        this.renderer.setViewport(vx, vy, vw, vh);
        this.renderer.setScissor(vx, vy, vw, vh);
        this.renderer.clear(true, true, false);
        this.renderer.render(this.scene, cam);
      };

      renderSub(this.auxMirrorViewport, this.rearCamera);
      renderSub(this.auxSkyViewport, this.skyCamera);

      this.renderer.setScissorTest(false);
      this.renderer.setViewport(0, 0, viewW, viewH);
      this.renderer.autoClear = prevAutoClear;
      this.playerRacer.rig.root.visible = prevVis;
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);

    window.removeEventListener('gamepadconnected',this.findPad);
    window.removeEventListener('gamepaddisconnected',this.findPad);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onWindowBlur);
    window.removeEventListener('pointerup', this.onGlobalPointerUp);
    window.removeEventListener('mouseup', this.onGlobalPointerUp);
    window.removeEventListener('pointercancel', this.onGlobalPointerCancel);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointermove', this.onPointerMove);
    dom.removeEventListener('pointerdown', this.onPointerDown);
    dom.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('mousedown', this.onMouseDownFallback);
    dom.removeEventListener('mouseup', this.onMouseUpFallback);
    dom.removeEventListener('contextmenu', this.onContextMenu);

    this.stagePrepToken++;
    this.stagePreparing = false;
    this.clearAllInputs();
    this.audio.updateEngineHum(false, 0);
    this.cleanupRaceScene();
    this.cleanupShowcaseScene();
    this.showcaseBlueprintCache = null;
    disposePropRecipeCache();
    this.biomeTextureCache.forEach((texSet) => disposeBiomeTerrainTextures(texSet));
    this.biomeTextureCache.clear();
    if (this.sharedTextures) {
      disposeSharedProceduralTextures(this.sharedTextures);
      this.sharedTextures = null;
    }
    this.keyLight.shadow.map?.dispose();
    this.scene.environment?.dispose();
    this.scene.environment = null;
    disposeVehicleGeometryPool(this.vehiclePool);
    this.particleMesh.dispose();
    this.particleMesh.geometry.dispose();
    (this.particleMesh.material as THREE.Material).dispose();
    this.particlePool.length = 0;
    this.dustPuffTexture?.dispose();
    this.controls.dispose();
    if (this.composer) {
      for (const pass of this.composer.passes) {
        const maybeMat = (pass as { material?: THREE.Material }).material;
        if (maybeMat) maybeMat.dispose();
        const maybeDispose = (pass as { dispose?: () => void }).dispose;
        if (typeof maybeDispose === 'function') maybeDispose.call(pass);
      }
      this.composer.dispose();
    }
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
