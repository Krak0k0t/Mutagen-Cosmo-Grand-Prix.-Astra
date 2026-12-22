export type GraphicsLevel = 'low' | 'medium' | 'high' | 'ultra';

export type DifficultyLevel = 'story' | 'classic' | 'apex';

export type LanguageCode =
  | 'en'
  | 'fr'
  | 'de'
  | 'es'
  | 'pt'
  | 'zh'
  | 'ar'
  | 'uk'
  | 'ru'
  | 'ja'
  | 'pl'
  | 'it'
  | 'vi'
  | 'fa'
  | 'elvish'
  | 'orcish';

export type BiomeId =
  | 'crystal'
  | 'canyon'
  | 'spore'
  | 'storm'
  | 'needle'
  | 'epicenter';

export type CharacterId =
  | 'taka'
  | 'call'
  | 'kresh'
  | 'vella'
  | 'gaol'
  | 'dik7'
  | 'omm'
  | 'nikol'
  | 'nullie'
  | 'voice';

export type MutationId =
  | 'chromophore'
  | 'synapse'
  | 'sticky_core'
  | 'sail_fins'
  | 'acid_exhaust'
  | 'self_repair'
  | 'holo_decoy'
  | 'grav_inversion'
  | 'metal_whisper'
  | 'panel_molt'
  | 'core_overheat'
  | 'steering_spasm'
  | 'short_circuit';

export type MutationCategory = 'boon' | 'wild' | 'flat' | 'incident';

export interface MutationDefinition {
  id: MutationId;
  category: MutationCategory;
  nameEn: string;
  nameRu: string;
  descEn: string;
  descRu: string;
  durationSec: number; // 0 = instant/passive during race
  speedDelta: number;
  accelDelta: number;
  handlingPctDelta: number; // e.g. -0.05 = -5%
  durabilityDelta: number;
  enemySlowSec: number;
  gravitySlip: boolean;
  coreLockout: boolean;
  steeringSpasm: boolean;
  storyTrigger?: boolean;
  visualTag:
    | 'color_shift'
    | 'synapse_glow'
    | 'tendrils'
    | 'sail_fin'
    | 'acid_trail'
    | 'repair_weave'
    | 'holo_ghost'
    | 'grav_aura'
    | 'whisper_wave'
    | 'panel_molt'
    | 'overheat_smoke'
    | 'spasm_jitter'
    | 'arc_sparks';
  colorHex: string;
  abilityLabelEn?: string;
  abilityLabelRu?: string;
  moduleScale?: number;
}

export interface SubsystemDamage {
  engine: number;     // 0..100 (100 = pristine, 0 = critical)
  steering: number;   // 0..100
  suspension: number; // 0..100
  armor: number;      // 0..100
  steeringBias: number; // -1..1 asymmetric pull from left/right front hits
}

export interface UpgradeModules {
  engine: number;  // 0..5 (+4.2 top speed / lvl)
  chassis: number; // 0..5 (+7% handling / lvl)
  grip: number;    // 0..5 (+1.8 accel / lvl)
  armor: number;   // 0..5 (+10 durability / lvl)
}

export interface DialogueLine {
  speaker: CharacterId;
  textEn: string;
  textRu: string;
  condition?: 'sold' | 'not_sold' | 'collider' | 'not_collider';
}

export interface StageChoiceOption {
  id: string;
  labelEn: string;
  labelRu: string;
  descEn: string;
  descRu: string;
  fluxiteDelta: number;
  reputationDelta: number;
  setsFlag: { key: 'sold' | 'collider' | 'ending'; value: boolean | 'awake' | 'asleep' };
}

export interface StageConfig {
  id: string; // '1_1' .. '1_15' or 'free_season'
  stageNumber: number; // 1..15, or 16+ for free season
  act: 1 | 2 | 3 | 4;
  titleEn: string;
  titleRu: string;
  biome: BiomeId;
  laps: number;
  intensity: number;
  opponents: CharacterId[];
  baseReward: number;
  skillMin: number;
  skillMax: number;
  denseFog?: boolean;
  doubleDoseBonus?: boolean;
  orderDrones?: boolean;
  leaderSeekingPatches?: boolean;
  metronomePatches?: boolean;
  duelMode?: boolean;
  scriptedEvent?: {
    atProgress: number; // 0.35 or 0.50
    mutationId: MutationId;
    voiceLine?: DialogueLine;
  };
  preDialogue: DialogueLine[];
  preChoice?: {
    promptEn: string;
    promptRu: string;
    options: StageChoiceOption[];
  };
  postDialogue: DialogueLine[];
  artifactId?: string;
  artifactNameEn?: string;
  artifactNameRu?: string;
}

export type RebindableAction =
  | 'throttle'
  | 'brake'
  | 'steerLeft'
  | 'steerRight'
  | 'drift'
  | 'hop'
  | 'backflip'
  | 'repel'
  | 'glide'
  | 'ability'
  | 'resetCamera'
  | 'pause';

export interface ControlBindings {
  throttle: string;
  brake: string;
  steerLeft: string;
  steerRight: string;
  drift: string;
  hop: string; // 'Mouse2' (Right Click) or Key code
  backflip?: string; // Separate backflip jump action (default KeyC)
  repel?: string; // Separate fauna repel pulse action (default KeyX)
  glide?: string; // Separate soaring/glide mode action (default KeyG)
  ability: string;
  resetCamera: string;
  pause: string;
}

export interface StoryFlags {
  sold: boolean | null;
  collider: boolean | null;
  ending: 'awake' | 'asleep' | null;
}

export type SponsorId = 'league' | 'nomads' | 'artisan';

export interface SponsorContract {
  id: SponsorId;
  factionEn: string;
  factionRu: string;
  titleEn: string;
  titleRu: string;
  descEn: string;
  descRu: string;
  bonusFluxite: number;
  bonusReputation: number;
}

export interface GhostSample {
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface StageRunRecord {
  stageId: string;
  lastElapsedSec: number;
  bestElapsedSec: number;
  lastPlacement: number;
  bestPlacement: number;
  maxReward: number;
  maxSeasonPoints: number;
  runsCount: number;
  lastPlayedAt: number;
}

export type ChronicleCategory = 'racing' | 'research' | 'story';

export interface ChronicleEntry {
  id: string;
  category: ChronicleCategory;
  titleEn: string;
  titleRu: string;
  detailEn: string;
  detailRu: string;
  stageId?: string;
  timestamp: number;
}

export interface SaveState {
  fluxite: number;
  reputation: number;
  unlockedChapters: string[];
  completedChapters: string[];
  currentStageNumber: number;
  modules: UpgradeModules;
  permanentTraits: MutationId[];
  discoveredMutations: MutationId[];
  artifacts: string[];
  storyFlags: StoryFlags;
  totalDose: number;
  freeSeasonWins: number;
  difficulty: DifficultyLevel;
  showHP?: boolean;
  autoHP?: boolean;
  graphics: GraphicsLevel;
  language: LanguageCode;
  bindings: ControlBindings;
  audioMuted: boolean;
  audioVolume: number;
  uiScale?: number;
  reducedEffects?: boolean;
  colorblindMode?: boolean;
  isHighContrast?: boolean;
  touchSteerSensitivity?: number;
  touchAutoGas?: boolean;
  touchVibration?: boolean;
  activeSponsor?: SponsorId | null;
  bestRunTimes?: Record<string, number>;
  bestRunGhosts?: Record<string, GhostSample[]>;
  lastSavedAt?: number;
  seasonPoints?: number;
  stageRecords?: Record<string, StageRunRecord>;
  selectedForks?: Record<string, string>;
  chronicle?: ChronicleEntry[];
}

export type AppScreen =
  | 'title'
  | 'chapters'
  | 'pre_dialogue'
  | 'race'
  | 'post_dialogue'
  | 'finale_choice'
  | 'epilogue'
  | 'garage';

export interface ActiveMutationBuff {
  id: MutationId;
  remainingSec: number;
  durationSec: number;
}

export type FieldQuestKind =
  | 'clean_line'
  | 'flux_conduit'
  | 'iron_chassis'
  | 'ridge_vaulter'
  | 'dune_flyer';

export interface FieldQuest {
  kind: FieldQuestKind;
  titleEn: string;
  titleRu: string;
  descEn: string;
  descRu: string;
  bonusFluxite: number;
  bonusReputation: number;
  targetValue: number;
}

export interface MemoryBeacon {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  collected: boolean;
  nameEn: string;
  nameRu: string;
  loreEn: string;
  loreRu: string;
}

export interface RadarWhirlwindBlip {
  x: number;
  z: number;
  radius: number;
  strength: number;
}

export interface RadarRavineBlip {
  x: number;
  z: number;
  yaw: number;
  spanWidth: number;
}

export interface EngineInputState {
  forward?: boolean;
  backward?: boolean;
  left?: boolean;
  right?: boolean;
  drift?: boolean;
  hop?: boolean;
  backflip?: boolean;
  repel?: boolean;
  glide?: boolean;
  ability?: boolean;
}

export interface RadarTargetInfo {
  active: boolean;
  x: number;
  z: number;
  kind: 'vent' | 'patch' | 'beacon';
  distance: number;
  whirlwinds?: RadarWhirlwindBlip[];
  ravines?: RadarRavineBlip[];
}

export interface RaceHudSnapshot {
  speedKmh: number;
  speedStep: number; // 0..8 discrete speed step
  gear: number;
  lap: number;
  totalLaps: number;
  isPointToPoint: boolean;
  segment: number; // 1..3 for overland point-to-point stages
  totalSegments: number;
  segmentDistanceKm: number; // driven distance inside current segment (km)
  segmentTotalKm: number; // total length of current segment (km)
  segmentProgress: number; // 0..1 progress inside current segment
  segmentGateOpen: boolean; // false until mandatory segment event (30-60%) plays
  segmentEventDone: boolean;
  missedEventReverseActive: boolean;
  missedEventDistanceM: number;
  nextGateNumber: number;
  totalGates: number;
  segmentGateNumber: number;
  segmentGateTotal: number;
  nextGateDistanceM: number;
  nextGateBearingRad: number;
  missedGateReverseActive: boolean;
  missedGateDistanceM: number;
  gateFlashTimestamp: number;
  lastCheckpointKm: number;
  distanceKm: number;
  totalDistanceKm: number;
  etaSec: number;
  position: number;
  totalRacers: number;
  durability: number;
  maxDurability: number;
  subsystems: SubsystemDamage;
  dose: number; // 0..100 current cycle
  totalDose: number;
  elapsedSec: number;
  progress: number; // 0..1 overall race progress
  playerX: number;
  playerZ: number;
  playerYaw: number;
  activeBuffs: ActiveMutationBuff[];
  sessionBoons: MutationId[];
  abilityCooldown: number; // seconds left for Dash ("Рывок")
  abilityMaxCooldown: number;
  dashForm?: 'dash_surge' | 'escape_teleport' | 'air_flash';
  dashActiveSec?: number;
  airFlashReady?: boolean;
  isDrifting: boolean;
  isOffWornPath: boolean;
  cursorMoveActive: boolean;
  hudStaticActive: boolean;
  cameraInspecting: boolean;
  radar: RadarTargetInfo;
  worldPrompt?: {
    x: number;
    y: number;
    textEn: string;
    textRu: string;
    distance: number;
  } | null;
  beaconsCollected: number;
  beaconsTotal: number;
  nearMissCount: number;
  voiceTransmission: DialogueLine | null;
  lastMutationEvent: { id: MutationId; timestamp: number } | null;
  floatingEvents: Array<{
    id: number;
    text: string;
    tone: 'boon' | 'damage' | 'dose' | 'wild';
    timestamp: number;
  }>;
  quest: {
    titleEn: string;
    titleRu: string;
    current: number;
    target: number;
    status: 'active' | 'completed' | 'failed';
  } | null;
  minimapPoints: Array<{ x: number; z: number }>;
  minimapForkPoints?: Array<{ x: number; z: number }>;
  minimapBeacons: Array<{ x: number; z: number; collected: boolean }>;
  chapterAlert?:'seismic'|'meteors'|'storm'|'pulse'|null;
  minimapRacers: Array<{
    hull?:number;
    id: CharacterId | 'player';
    x: number;
    z: number;
    color: string;
    isPlayer: boolean;
    traits?: MutationId[];
    growthStage?: 1 | 2 | 3;
    nameEn?: string;
    nameRu?: string;
  }>;
  nearbyMutatedRival?: {
    id: CharacterId;
    nameEn: string;
    nameRu: string;
    traits: MutationId[];
    growthStage: 1 | 2 | 3;
    distanceM: number;
    calloutEn: string;
    calloutRu: string;
  } | null;
  overtakeDrama?: {
    active: boolean;
    npcId: CharacterId;
    traits: MutationId[];
    captionEn: string;
    captionRu: string;
  } | null;
  minimapGates: Array<{ index: number; x: number; z: number; passed: boolean; active: boolean }>;
  minimapCheckpoints: Array<{ x: number; z: number; distanceKm: number; reached: boolean }>;
  minimapDeepRavines: Array<{ x: number; z: number; yaw: number; halfLength: number }>;
  minimapBitumenLakes: Array<{ x: number; z: number; radius: number }>;
  minimapArtifacts: Array<{ x: number; z: number; collected: boolean }>;
  minimapCrashedShip: { x: number; z: number; yaw: number } | null;
  minimapWeatherFronts: Array<{ x: number; z: number; radius: number }>;
  damageLog: DamageLogEntry[];
  invulnRemainingSec: number;
  incomingThreats: IncomingThreatAlert[];
  radarHighlightSec?: number;
  quicksandInPatch?: boolean;
  quicksandSinking01?: number;
  minimapQuicksands?: Array<{ x: number; z: number; radius: number }>;
  altitudeM: number;
  ceilingActive: boolean;
  ceilingBreachSec: number;
  ceilingGraceRemainingSec: number;
  isGliding?: boolean;
  glideFuelPct?: number;
  repelCooldownSec?: number;
  repelMaxCooldownSec?: number;
  backflipCooldownSec?: number;
  backflipActive?: boolean;
  nemesisId?: CharacterId | null;
  packRivalIds?: CharacterId[];
  multiplayerRoomCode?: string | null;
  multiplayerPeersCount?: number;
  minimapDuneBelts?: Array<{ x: number; z: number; yaw: number }>;
  baitActiveSec?: number;
  baitCooldownSec?: number;
  wormWaveSurfing?: boolean;
}

export type RivalAiRole = 'pack' | 'nemesis' | 'field';

export interface MultiplayerPeerState {
  peerId: string;
  callsign: string;
  color: string;
  stageId: string;
  ready: boolean;
  x: number;
  y: number;
  z: number;
  yaw: number;
  speed: number;
  progress: number;
  hull: number;
  retired: boolean;
  updatedAt: number;
}

export interface MultiplayerRoomSnapshot {
  roomCode: string;
  isHost: boolean;
  stageId: string;
  raceStarted: boolean;
  transport: 'broadcast' | 'ws';
  localPeerId: string;
  localCallsign: string;
  peers: MultiplayerPeerState[];
}

export interface RaceFinishResult {
  stageId: string;
  stageNumber: number;
  dnf: boolean;
  placement: number; // 1..N
  totalRacers: number;
  elapsedSec: number;
  totalDose: number;
  ramsCommitted: number;
  reputationDelta: number;
  stageReward: number;
  placementReward: number;
  doseReward: number;
  questBonusFluxite: number;
  questCompleted: boolean;
  questTitleEn?: string;
  questTitleRu?: string;
  sponsorId?: SponsorId | null;
  sponsorCompleted?: boolean;
  sponsorBonusFluxite?: number;
  sponsorBonusReputation?: number;
  beaconsCollected?: number;
  beaconBonusFluxite?: number;
  nearMissCount?: number;
  nearMissBonusFluxite?: number;
  alienPartsBonusFluxite?: number;
  artifactBonusFluxite?: number;
  totalFluxiteEarned: number;
  sessionBoons: MutationId[];
  newlyFixatedTraits: MutationId[];
  displacedTraits: MutationId[];
  discoveredMutations: MutationId[];
  damageReport: SubsystemDamage;
  recordedGhost?: GhostSample[];
  fatalSourceId?: DamageSourceId | null;
  fatalFromAngleRad?: number | null;
  damageLog?: DamageLogEntry[];
  damageSummary?: DamageSummaryEntry[];
  lastCheckpointKm?: number;
  currentSegment?: number;
  packLineup?: Array<{
    id: CharacterId | 'player';
    placement: number;
    isPlayer: boolean;
    traits: MutationId[];
    growthStage: 1 | 2 | 3;
  }>;
}

export type AlienRole = 'danger' | 'question' | 'reward';

export interface LevitatingRingState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  hoverHeight: number;
  diameter: number;
  yaw: number;
  spinPhase: number;
  cooldownSec: number;
  role: 'reward';
  accentHex: number;
}

export interface AlienMonolithState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  yaw: number;
  targetYaw: number;
  rotatedOnce: boolean;
  role: 'question';
  accentHex: number;
}

export interface AlienGeoglyphSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  z: number;
  radius: number;
  pattern: 'spiral' | 'grid';
  yaw: number;
  role: 'question';
  accentHex: number;
}

export interface WhisperNeedleClusterSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  height: number;
  yaw: number;
  tiltX: number;
  tiltZ: number;
  spikeCount: number;
  role: 'danger';
  accentHex: number;
}

export type ObserverShipArchitecture = 'caravel_dome' | 'twin_hull_floater' | 'scavenger_barge';

export interface SailerMember {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  scale: number;
  lengthM: number; // v6.2: 15..30 m living alien vessel length
  architecture: ObserverShipArchitecture;
  phase: number;
}

export interface SailerFlockState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  foldAmount: number;
  slowCooldownSec: number;
  architecture: ObserverShipArchitecture;
  role: 'question';
  accentHex: number;
  members: SailerMember[];
}

export interface StoneEaterState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
  height: number;
  normalX: number;
  normalZ: number;
  sideDir: -1 | 1;
  reactDelaySec: number;
  spottedTimerSec: number;
  movingAside: boolean;
  lateralMoved: number;
  furrowLength: number;
  role: 'danger';
  accentHex: number;
}

export interface ThreadColonyState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  height: number;
  swayPhase: number;
  harvested: boolean;
  role: 'reward';
  accentHex: number;
}

export interface EarthWhaleState {
  id: number;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  phase: number;
  active: boolean;
  role: 'question';
  accentHex: number;
}

export interface AlienLayerBundle {
  rings: LevitatingRingState[];
  monoliths: AlienMonolithState[];
  geoglyphs: AlienGeoglyphSpec[];
  whisperNeedles: WhisperNeedleClusterSpec[];
  sailerFlocks: SailerFlockState[];
  stoneEaters: StoneEaterState[];
  threadColonies: ThreadColonyState[];
  earthWhale: EarthWhaleState | null;
}

export interface AlienSegmentAudit {
  segmentIndex: 1 | 2 | 3;
  alienTotal: number;
  ringsCount: number;
  monolithsCount: number;
  geoglyphsCount: number;
  whisperNeedlesCount: number;
  sailerFlocksCount: number;
  stoneEatersCount: number;
  threadColoniesCount: number;
  nonWhisperAccentCount: number;
}

export interface DeepRavineSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tangentX: number;
  tangentZ: number;
  halfWidth: number;
  halfLength: number;
  depth: number;
  blocksGateChord: boolean;
  jumpLipOffset: number;
}

export interface BitumenLakeSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  hasTrappedHerbivore: boolean;
  herbivoreYaw: number;
}

export interface DesertWormTrailPoint {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface WormContactLogEntry {
  timeSec: number;
  contactDurationSec: number;
  damage: number;
  knockbackM: number;
  diveSec: number;
  reason: 'breach_hit' | 'shockwave_edge' | 'dash_break';
}

export interface DesertWormState {
  phase: 'dormant' | 'telegraph' | 'surfacing';
  subPhase?: 'swelling' | 'burst' | 'maw';
  cooldownSec: number;
  phaseTimerSec: number;
  chaseElapsedSec?: number;
  disengagedTimerSec?: number;
  elapsedTimeSec?: number;
  x: number;
  y: number;
  z: number;
  waveX?: number;
  waveZ?: number;
  waveRadius?: number;
  yaw: number;
  headingX: number;
  headingZ: number;
  shockwaveApplied: boolean;
  luredByBait?: boolean;
  trailPoints?: DesertWormTrailPoint[];
  contactLog?: WormContactLogEntry[];
}

export interface BaitMarkerState {
  active: boolean;
  remainingSec: number;
  cooldownSec: number;
  x: number;
  y: number;
  z: number;
  thumpTimerSec: number;
  kotylLineSpoken: boolean;
}

export interface PredatorDuelMember {
  x: number;
  y: number;
  z: number;
  yaw: number;
  attackPhase: number;
  hitCooldownSec: number;
}

export interface PredatorDuelEncounter {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  homeX: number;
  homeZ: number;
  state: 'dueling' | 'chasing' | 'returning';
  abandonedDuel: boolean;
  roarTimerSec: number;
  chaseElapsedSec?: number;
  reattemptCooldownSec?: number;
  predators: [PredatorDuelMember, PredatorDuelMember];
}

export interface SkyPredatorState {
  id: number;
  x: number;
  y: number;
  z: number;
  orbitAngle: number;
  orbitRadius: number;
  altitude: number;
  phase: 'circling' | 'pre_dive_circle' | 'diving' | 'recovering';
  diveTimerSec: number;
  circleTimerSec?: number;
  circleDurationSec?: number;
  circleCenterX?: number;
  circleCenterZ?: number;
  strikeX: number;
  strikeY: number;
  strikeZ: number;
  strikeHandled: boolean;
  cooldownSec: number;
  disengagedTimerSec?: number;
  diveStartX?: number;
  diveStartZ?: number;
  diveStartY?: number;
}

export interface CrashedShipSpec {
  x: number;
  y: number;
  z: number;
  yaw: number;
  length: number;
  width: number;
  height: number;
  glowColorHex: number;
}

export interface AlienArtifactSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  lateralFromGateLine: number;
  collected: boolean;
  doseReward: number;
  fluxReward: number;
}

export interface HorizonMegastructureSpec {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  kind: 'arch' | 'spire' | 'monolith';
  height: number;
  width: number;
}

export interface WorldDensityAudit {
  baselineSilhouettesCount: number;
  upgradedSilhouettesCount: number;
  densityMultiplier: number;
  maxHorizonAppearGapM: number;
  minLandmarksIn60s: number;
  horizonDirectionsCovered: number;
  horizonDirectionsTotal: number;
}

export type DamageSourceId =
  | 'toros'
  | 'outcrop'
  | 'mine_skeleton'
  | 'salt_sculpture'
  | 'race_wreckage'
  | 'waypost'
  | 'giant_toros'
  | 'mesa'
  | 'hoodoo'
  | 'canyon_arch_pier'
  | 'gate_pier'
  | 'toros_ridge'
  | 'washout_gully'
  | 'dune_berm'
  | 'whisper_fissure'
  | 'mesa_outcrop'
  | 'washout_drop'
  | 'ravine_lip'
  | 'big_animal'
  | 'monolith'
  | 'whisper_needle'
  | 'alien_stone_eater'
  | 'crashed_ship'
  | 'deep_ravine_fall'
  | 'bitumen_lake'
  | 'desert_worm'
  | 'predator_duel'
  | 'sky_predator'
  | 'rival_ram'
  | 'short_circuit'
  | 'core_overheat'
  | 'salt_dome'
  | 'yardang'
  | 'tumbleweed_whisper'
  | 'stone_mimic'
  | 'sand_jumper'
  | 'wedgewing'
  | 'reaper_swarm'
  | 'bone_herder'
  | 'stilt_strider'
  | 'ceiling';

export type DamageSourceType = 'solid' | 'moving' | 'alien';

export type ThreatIconKind =
  | 'whirlwind'
  | 'storm'
  | 'worm'
  | 'predator'
  | 'sky'
  | 'stone_eater'
  | 'rival'
  | 'mimic'
  | 'tumbleweed'
  | 'sand_jumper'
  | 'wedgewing'
  | 'reaper_swarm'
  | 'bone_herder'
  | 'stilt_strider'
  | 'impact';

export interface DamageSourceDef {
  id: DamageSourceId;
  nameEn: string;
  nameRu: string;
  fatalEn: string;
  fatalRu: string;
  adviceEn: string;
  adviceRu: string;
  maxDamage: number;
  cooldownSec: number;
  closingSpeed: number;
  type: DamageSourceType;
  telegraphIcon: ThreatIconKind;
}

export interface DamageLogEntry {
  id: number;
  sourceId: DamageSourceId;
  nameEn: string;
  nameRu: string;
  damage: number;
  elapsedSec: number;
  fromX: number;
  fromZ: number;
  fromAngleRad: number; // relative to player heading (-PI..PI; 0 = front, PI/2 = right, -PI/2 = left)
}

export interface DamageSummaryEntry {
  sourceId: DamageSourceId;
  nameEn: string;
  nameRu: string;
  totalDamage: number;
  hits: number;
}

export interface IncomingThreatAlert {
  id: string;
  sourceId: DamageSourceId | 'salt_whirlwind' | 'weather_storm';
  nameEn: string;
  nameRu: string;
  worldX: number;
  worldZ: number;
  relativeBearingRad: number;
  distanceM: number;
  timeToImpactSec: number;
  severity01: number;
  icon: Exclude<ThreatIconKind, 'impact'>;
}

export interface YardangSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  length: number; // v6.2: 100..400 m stone ridge
  width: number; // v6.2: >= length / 15 (no ribbon meshes > 20 aspect)
  height: number; // v6.2: 10..30 m stone ridge height
  inFieldZone: boolean;
  variant: 0 | 1;
  primaryColorHex: number;
  secondaryColorHex: number;
}

export interface YardangFieldSpec {
  segmentIndex: 1 | 2 | 3;
  startMeters: number;
  endMeters: number;
  lengthMeters: number;
  windYaw: number;
}

export interface TumbleweedMember {
  offsetX: number;
  offsetZ: number;
  radius: number; // 0.5..1.5 m
  phase: number;
  rollYaw: number;
  hitCooldownSec: number;
}

export interface TumbleweedFlockState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  windDirX: number;
  windDirZ: number;
  speedMps: number;
  inFieldStretch: boolean;
  disengagedTimerSec: number;
  members: TumbleweedMember[];
}

export interface TumbleweedFieldStretchSpec {
  segmentIndex: 1 | 2 | 3;
  startMeters: number;
  endMeters: number;
  lengthMeters: number;
}

export interface StoneMimicState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  radius: number;
  phase: 'dormant' | 'opening' | 'struck' | 'dodged';
  openProgress01: number;
  openAudioPlayed: boolean;
  strikeTimerSec: number;
  disengagedTimerSec: number;
  breathPhase: number;
}

export interface QuicksandPatchSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  radius: number; // 10..30 m (20..60 m diameter)
}

export interface WeathervaneSquidMember {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  scale: number;
  phase: number;
}

export interface WeathervaneSquidFlockState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  windYaw: number;
  cooldownSec: number;
  members: WeathervaneSquidMember[];
}

export type AttackHemisphere = 'front' | 'side' | 'rear';

export interface AttackTelemetryRecord {
  sourceId: DamageSourceId;
  segmentIndex: 1 | 2 | 3;
  hemisphere: AttackHemisphere;
  warnSec: number;
  windupSec: number;
  elapsedSec: number;
  aerialCircleSec?: number;
  wasVisibleBeforeStrike?: boolean;
}

export type RouteBendKind = 'hook' | 'colossus_bypass' | 'dip' | 'obstacle_bypass';
export type RouteBendCauseKind =
  | 'toros_ridge'
  | 'yardang'
  | 'colossus'
  | 'ravine'
  | 'mesa_outcrop'
  | 'quicksand'
  | 'stone_mimic';

export interface RouteBendCauseSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  apexDistanceM: number;
  apexX: number;
  apexZ: number;
  lateralDisplacementM: number;
  turnRadiusM: number;
  bendKind: RouteBendKind;
  causeKind: RouteBendCauseKind;
  causeX: number;
  causeZ: number;
  distFromApexM: number;
  causeHeightM: number;
}

export interface SegmentSinuosityAudit {
  segmentIndex: 1 | 2 | 3;
  arcLengthM: number;
  chordLengthM: number;
  sinuosityRatio: number;
  maxStraightKm: number;
  maxTurnGapKm: number;
  bendsCount: number;
  hooksCount: number;
  colossusBypassCount: number;
  dipCount: number;
  maxCauseDistM: number;
  minTurnRadiusM: number;
}

export interface SandJumperState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  homeX: number;
  homeZ: number;
  yaw: number;
  phase: 'dormant' | 'funnel' | 'leaping' | 'burrowed';
  timerSec: number;
  funnelRadius: number;
  leapStartX: number;
  leapStartZ: number;
  leapEndX: number;
  leapEndZ: number;
  leapProgress01: number;
  strikeApplied: boolean;
  cooldownSec: number;
  disengagedTimerSec: number;
}

export interface WedgewingState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  perchX: number;
  perchY: number;
  perchZ: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  phase: 'perched' | 'circling' | 'diving' | 'cooldown_perch';
  circleTimerSec: number;
  circleDurationSec: number;
  orbitAngle: number;
  circleCenterX: number;
  circleCenterZ: number;
  diveTimerSec: number;
  perchTimerSec: number;
  diveStartX: number;
  diveStartY: number;
  diveStartZ: number;
  strikeX: number;
  strikeY: number;
  strikeZ: number;
  strikeApplied: boolean;
  disengagedTimerSec: number;
}

export interface ReaperSwarmMember {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  phase: number;
  hitCooldownSec: number;
}

export interface ReaperSwarmState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseZ: number;
  windDirX: number;
  windDirZ: number;
  speedMps: number;
  active: boolean;
  cooldownSec: number;
  disengagedTimerSec: number;
  members: ReaperSwarmMember[];
}

export interface BoneHerderState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  homeX: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  phase: 'grazing' | 'feinting' | 'holding' | 'cooldown';
  timerSec: number;
  feintDirX: number;
  feintDirZ: number;
  strikeApplied: boolean;
  cooldownSec: number;
  disengagedTimerSec: number;
}

export interface BarchanDuneSpec {
  id: number;
  beltId: number;
  x: number;
  y: number;
  z: number;
  windYaw: number; // direction toward which wind pushes sand (slipface faces downwind; player rides upwind->crest->slipface)
  heightM: number; // 2.0..6.0 m
  windwardLengthM: number; // gentle approach ramp (<= 15 deg)
  slipfaceLengthM: number; // steep leeward avalanche slipface (30..40 deg)
  halfSpanM: number; // 22..34 m half width between horns
  hornSweepM: number; // 16..24 m crescent wing sweep downwind
  windSlopeDeg: number; // <= 15 deg
  leeSlopeDeg: number; // 30..40 deg
  materialType: 'loose_sand' | 'rock' | 'salt_crust';
  hasCrescentHorns: boolean;
  hasWindRipples: boolean;
  hasStoneGrain: boolean;
  hasVerticalWalls: boolean;
  isTerrainDeformation: boolean; // v6.1 BARCHAN_IS_TERRAIN: integrated terrain geometry, NOT overlay decal mesh
  isFlatDecal: boolean; // v6.1 FLAT_DECAL_BAN: false required
  skirtWidthM: number; // v6.1 SKIRT_WIDTH [5..10] m feathered perimeter dissolution
  castsLeewardShadow: boolean; // v6.1 SHADOW_TEST: real directional shadow on leeward side
  rippleFollowsForm: boolean; // v6.1 RIPPLE_FOLLOWS_FORM: ripples curve over 3D slope
  isClonedFromMaster?: boolean; // v6.4 DUNE_PROC_GEN=false: cloned strictly from MASTER_BARCHAN_TEMPLATE
  templateId?: string;
  cloneScale?: number; // [0.8..1.3]
  materialTint?: number;
}

export interface DuneBeltSpec {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  x: number;
  z: number;
  windYaw: number;
  dunes: BarchanDuneSpec[];
  checklistPassed?: boolean;
  volumeSignsPassed?: boolean;
  procGenDisabled?: boolean;
  clonedFromTemplate?: string;
}

export interface StiltStriderState {
  id: number;
  segmentIndex: 1 | 2 | 3;
  distanceM: number;
  homeX: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  phase: 'stalking' | 'windup' | 'charging' | 'cooldown';
  timerSec: number;
  stridePhase: number;
  legLengthM: number;
  bodyHeightM: number;
  strikeApplied: boolean;
  cooldownSec: number;
  disengagedTimerSec: number;
}

export interface AuxCameraViewportRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export type EcologyDramaEventType =
  | 'worm_hunt'
  | 'predator_fight'
  | 'herd_panic'
  | 'distant_whirlwind'
  | 'salt_quake';

export interface EcologyDramaLogEntry {
  id: number;
  segmentIndex: 1 | 2 | 3;
  type: EcologyDramaEventType;
  elapsedSec: number;
  durationSec: number;
  distanceFromPlayerM: number;
  x: number;
  z: number;
  inForwardFov: boolean;
  playerDamage: 0;
  herdPanicApplied?: boolean;
}

export interface EcologyWormHuntVisual {
  active: boolean;
  phase: 'telegraph' | 'breach' | 'none';
  timerSec: number;
  x: number;
  y: number;
  z: number;
  targetHerdId: number;
}

export interface EcologyPredatorSkirmishVisual {
  active: boolean;
  timerSec: number;
  durationSec: number;
  x: number;
  y: number;
  z: number;
  fighterAYaw: number;
  fighterBYaw: number;
  winnerAx: number;
  winnerAz: number;
  loserAx: number;
  loserAz: number;
  kindPair: 'strider_vs_wedgewing' | 'harvestman_vs_jumper';
}

export interface EcologyDramaDirectorState {
  nextDramaInSec: number;
  lastType: EcologyDramaEventType | null;
  lastTypesBySegment: Record<number, number>;
  wormHuntsInSegment: Record<number, number>;
  predatorFightsInSegment: Record<number, number>;
  eventsPerSegment: Record<number, number>;
  wormHunt: EcologyWormHuntVisual;
  skirmish: EcologyPredatorSkirmishVisual;
  eventLog: EcologyDramaLogEntry[];
}

