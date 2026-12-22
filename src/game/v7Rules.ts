import type { CharacterId, RivalAiRole } from './types';

export const PELOTON_TOTAL_RACERS = 10;
export const PELOTON_RIVAL_COUNT = PELOTON_TOTAL_RACERS - 1;
export const PACK_RIVAL_COUNT = 3;

export const REPEL_PULSE_RADIUS_M = 72;
export const REPEL_PULSE_COOLDOWN_SEC = 8;
export const REPEL_DISENGAGE_SEC = 7.5;

export const BACKFLIP_DURATION_SEC = 1.15;
export const BACKFLIP_COOLDOWN_SEC = 3.2;
export const BACKFLIP_LAUNCH_VY = 16.4;
export const NORMAL_HOP_LAUNCH_VY = 14.2;

export const GLIDE_MAX_FUEL_SEC = 5.5;
export const GLIDE_RECHARGE_PER_SEC = 1.45;
export const GLIDE_SINK_MPS = -1.15;
export const GLIDE_MIN_CLEARANCE_M = 1.65;
export const GLIDE_AIR_SPEED_BOOST = 1.08;

export const WORM_NATURAL_COOLDOWN_MIN_SEC = 150;
export const WORM_BREAKAWAY_DISENGAGE_SEC = 14;
export const WORM_BREAKAWAY_PUSH_M = 195;

export const ALL_RIVAL_CHARACTER_IDS: readonly CharacterId[] = [
  'dik7',
  'nikol',
  'vella',
  'call',
  'kresh',
  'gaol',
  'omm',
  'nullie',
  'voice',
];

/** Ensures every race spawns a full 10-racer peloton (player + 9 unique rivals). */
export function ensurePelotonOpponents(opponents: CharacterId[]): CharacterId[] {
  const unique: CharacterId[] = [];
  for (const id of opponents) {
    if (id !== 'taka' && !unique.includes(id)) unique.push(id);
    if (unique.length >= PELOTON_RIVAL_COUNT) return unique;
  }
  for (const fallback of ALL_RIVAL_CHARACTER_IDS) {
    if (!unique.includes(fallback)) unique.push(fallback);
    if (unique.length >= PELOTON_RIVAL_COUNT) break;
  }
  return unique;
}

/** Assigns 3 close pack racers, 1 deliberate nemesis, and the remaining field racers. */
export function assignRivalRoles(
  opponents: CharacterId[],
  stageNumber: number,
): Record<string, RivalAiRole> {
  const roster = ensurePelotonOpponents(opponents);
  const roles: Record<string, RivalAiRole> = {};
  if (roster.length === 0) return roles;

  const nemesisIdx = Math.abs(stageNumber * 2 + 1) % roster.length;
  const nemesisId = roster[nemesisIdx];
  roles[nemesisId] = 'nemesis';

  let packAssigned = 0;
  for (let i = 0; i < roster.length; i++) {
    const id = roster[i];
    if (id === nemesisId) continue;
    if (packAssigned < PACK_RIVAL_COUNT) {
      roles[id] = 'pack';
      packAssigned++;
    } else {
      roles[id] = 'field';
    }
  }
  return roles;
}

/** Computes steering & speed adjustments for rival AI personalities. */
export function computeRivalRoleAdjustment(params: {
  role: RivalAiRole;
  rivalDistM: number;
  playerDistM: number;
  rivalX: number;
  rivalZ: number;
  playerX: number;
  playerZ: number;
  nx: number;
  nz: number;
  baseTargetX: number;
  baseTargetZ: number;
  baseSpeedMult: number;
}): {
  targetX: number;
  targetZ: number;
  speedMult: number;
  ramIntent: boolean;
} {
  const {
    role,
    rivalDistM,
    playerDistM,
    rivalX,
    rivalZ,
    playerX,
    playerZ,
    nx,
    nz,
    baseTargetX,
    baseTargetZ,
    baseSpeedMult,
  } = params;

  const gapM = playerDistM - rivalDistM; // >0 means rival is behind player
  if (role === 'pack') {
    // Fair competitive pace keeping 2-3 rivals near the player without teleporting
    const elastic =
      gapM > 28
        ? Math.min(1.16, 1 + (gapM - 28) / 380)
        : gapM < -48
          ? Math.max(0.88, 1 + (gapM + 48) / 420)
          : 1.0;
    return {
      targetX: baseTargetX,
      targetZ: baseTargetZ,
      speedMult: baseSpeedMult * elastic,
      ramIntent: false,
    };
  }

  if (role === 'nemesis') {
    const dx = playerX - rivalX;
    const dz = playerZ - rivalZ;
    const dist = Math.hypot(dx, dz);
    const nemesisElastic =
      gapM > 14
        ? Math.min(1.2, 1 + (gapM - 14) / 260)
        : gapM < -36
          ? Math.max(0.92, 1 + (gapM + 36) / 360)
          : 1.02;

    if (dist < 82) {
      // Deliberately weave into the player's lane to block, cut off, or bump within race rules
      const playerLat = dx * nx + dz * nz;
      const interceptBias = Math.max(-7.5, Math.min(7.5, playerLat * 0.78));
      return {
        targetX: baseTargetX + nx * interceptBias,
        targetZ: baseTargetZ + nz * interceptBias,
        speedMult: baseSpeedMult * nemesisElastic * (dist < 24 ? 1.06 : 1.0),
        ramIntent: dist < 24 && Math.abs(gapM) < 18,
      };
    }

    return {
      targetX: baseTargetX,
      targetZ: baseTargetZ,
      speedMult: baseSpeedMult * nemesisElastic,
      ramIntent: false,
    };
  }

  return {
    targetX: baseTargetX,
    targetZ: baseTargetZ,
    speedMult: baseSpeedMult,
    ramIntent: false,
  };
}

/** Controlled player-triggered soaring glide across ravines & long terrain drops. */
export function computeManualGlideStep(params: {
  glideHeld: boolean;
  isAirborne: boolean;
  py: number;
  vy: number;
  groundY: number;
  restY: number;
  fuelSec: number;
  maxAltitudeY: number;
  dt: number;
}): {
  gliding: boolean;
  nextPy: number;
  nextVy: number;
  nextFuelSec: number;
  speedMult: number;
} {
  const { glideHeld, isAirborne, py, vy, groundY, restY, fuelSec, maxAltitudeY, dt } = params;
  const clearance = py - groundY;
  const canGlide = glideHeld && fuelSec > 0.05 && (isAirborne || clearance > GLIDE_MIN_CLEARANCE_M);

  if (!canGlide) {
    const recharging = !isAirborne || clearance <= GLIDE_MIN_CLEARANCE_M + 0.5;
    return {
      gliding: false,
      nextPy: py,
      nextVy: vy,
      nextFuelSec: recharging
        ? Math.min(GLIDE_MAX_FUEL_SEC, fuelSec + GLIDE_RECHARGE_PER_SEC * dt)
        : fuelSec,
      speedMult: 1.0,
    };
  }

  // Softly arrest steep falls and hold a controlled shallow sink across ravines
  const desiredVy = vy < GLIDE_SINK_MPS ? vy + (GLIDE_SINK_MPS - vy) * Math.min(1, dt * 8.5) : Math.min(vy, 2.2);
  let nextPy = py + desiredVy * dt;
  nextPy = Math.max(restY, Math.min(maxAltitudeY, nextPy));

  return {
    gliding: true,
    nextPy,
    nextVy: desiredVy,
    nextFuelSec: Math.max(0, fuelSec - dt),
    speedMult: GLIDE_AIR_SPEED_BOOST,
  };
}

/** Computes pitch angle for an explicit backflip jump (0 when normal jump). */
export function computeBackflipPitchRad(elapsedSinceFlipSec: number): {
  active: boolean;
  pitchRad: number;
} {
  if (elapsedSinceFlipSec < 0 || elapsedSinceFlipSec >= BACKFLIP_DURATION_SEC) {
    return { active: false, pitchRad: 0 };
  }
  const t = elapsedSinceFlipSec / BACKFLIP_DURATION_SEC;
  const eased = t * t * (3 - 2 * t);
  return {
    active: true,
    pitchRad: -2 * Math.PI * eased,
  };
}

/** Guarantees zero post-escape worm sticking/damage after dash or repel pulse. */
export function applyWormBreakaway(
  worm: {
    phase: 'dormant' | 'telegraph' | 'surfacing';
    subPhase?: 'swelling' | 'burst' | 'maw';
    cooldownSec: number;
    disengagedTimerSec?: number;
    phaseTimerSec: number;
    chaseElapsedSec?: number;
    shockwaveApplied: boolean;
    x: number;
    z: number;
    trailPoints?: Array<{ x: number; y: number; z: number; yaw: number }>;
  },
  playerX: number,
  playerZ: number,
  playerForwardX: number,
  playerForwardZ: number,
): void {
  const dx = worm.x - playerX;
  const dz = worm.z - playerZ;
  const dist = Math.hypot(dx, dz);
  const awayX = dist > 1 ? dx / dist : -playerForwardX;
  const awayZ = dist > 1 ? dz / dist : -playerForwardZ;

  worm.x = playerX + awayX * Math.max(WORM_BREAKAWAY_PUSH_M, dist + 90);
  worm.z = playerZ + awayZ * Math.max(WORM_BREAKAWAY_PUSH_M, dist + 90);
  worm.phase = 'dormant';
  worm.subPhase = 'swelling';
  worm.phaseTimerSec = 0;
  worm.chaseElapsedSec = 0;
  worm.shockwaveApplied = true;
  worm.disengagedTimerSec = Math.max(worm.disengagedTimerSec ?? 0, WORM_BREAKAWAY_DISENGAGE_SEC);
  worm.cooldownSec = Math.max(worm.cooldownSec, WORM_NATURAL_COOLDOWN_MIN_SEC);
  if (worm.trailPoints) worm.trailPoints.length = 0;
}

/** Maps simulated distance meters onto the real charted route distance (never capped at 25 km). */
export function mapMetersToChartedKm(
  meters: number,
  startOffsetMeters: number,
  totalRouteMeters: number,
  chartedRouteKm: number,
  isCircuitClosed: boolean,
): number {
  if (isCircuitClosed) return Math.max(0, meters / 1000);
  const span = Math.max(1, totalRouteMeters - 24 - startOffsetMeters);
  const frac = Math.max(0, Math.min(1, (meters - startOffsetMeters) / span));
  return chartedRouteKm * frac;
}

/** Evaluates whether a rival's health bar should be visible based on user settings. */
export function shouldShowNpcHealthBar(params: {
  hullPct: number;
  showHP: boolean;
  autoHP: boolean;
  isPlayer: boolean;
  retired?: boolean;
}): boolean {
  if (params.isPlayer || params.retired) return false;
  if (params.showHP) return true;
  if (params.autoHP && params.hullPct < 25) return true;
  return false;
}

// ==========================================
// Stage 7.1 Rules: Fauna Aggression Hierarchy, NPC Respawn,
// Threat Avoidance, Gravi-Drift, Jump+Glide, Secret Unlock
// ==========================================

export type FaunaAggressionTier = 'aggressive' | 'semi' | 'low';

export interface FaunaCatalogMeta {
  id: string;
  tier: FaunaAggressionTier;
  biome: 'desert' | 'canyon' | 'crystal' | 'spore' | 'storm' | 'needle';
  nameEn: string;
  nameRu: string;
  repelVulnerable: boolean;
}

/** Every species has a defined aggression tier — zero passive/neutral mannequins. */
export const FAUNA_AGGRESSION_CATALOG: readonly FaunaCatalogMeta[] = [
  { id: 'rift_centipede', tier: 'aggressive', biome: 'canyon', nameEn: 'Rift centipede', nameRu: 'Гребневая сколопендра', repelVulnerable: true },
  { id: 'termite_meerkat', tier: 'aggressive', biome: 'desert', nameEn: 'Termite-Meerkat Colony', nameRu: 'Колония термито-сурикатов', repelVulnerable: true },
  { id: 'predatory_stegosaurus', tier: 'aggressive', biome: 'desert', nameEn: 'Macro-Legged Stegosaurus', nameRu: 'Макроногий хищный стегозавр', repelVulnerable: true },
  { id: 'antlion_larva', tier: 'aggressive', biome: 'desert', nameEn: 'Giant Antlion Larva', nameRu: 'Гигантская личинка муравьиного льва', repelVulnerable: true },
  { id: 'predatory_tumbleweed', tier: 'aggressive', biome: 'desert', nameEn: 'Predatory Briar Tumbleweed', nameRu: 'Хищное перекати-поле', repelVulnerable: true },
  { id: 'stilt_strider', tier: 'aggressive', biome: 'storm', nameEn: 'Cathedral Stilt-Strider', nameRu: 'Соборный ходульный страйдер', repelVulnerable: true },
  { id: 'banshee', tier: 'aggressive', biome: 'storm', nameEn: 'Banshee Resonator', nameRu: 'Баньши', repelVulnerable: true },
  { id: 'blood_calyx', tier: 'semi', biome: 'spore', nameEn: 'Blood Calyx', nameRu: 'Кровавая чаша', repelVulnerable: true },
  { id: 'wedgewing', tier: 'semi', biome: 'canyon', nameEn: 'Wedgewing Scythe', nameRu: 'Клинокрыл', repelVulnerable: true },
  { id: 'stone_mimic', tier: 'semi', biome: 'canyon', nameEn: 'Stone Mimic', nameRu: 'Каменный мимик', repelVulnerable: true },
  { id: 'fauna_herd', tier: 'semi', biome: 'desert', nameEn: 'Arch-9 Migrant Herd', nameRu: 'Мигрирующее стадо Арх-9', repelVulnerable: true },
  { id: 'needle_tide', tier: 'semi', biome: 'needle', nameEn: 'Needle Tide Swarm', nameRu: 'Игольчатый рой', repelVulnerable: true },
  { id: 'rift_spindle', tier: 'semi', biome: 'needle', nameEn: 'Rift Spindle', nameRu: 'Веретено разлома', repelVulnerable: false },
  { id: 'veil_drifter', tier: 'low', biome: 'spore', nameEn: 'Veil Drifter', nameRu: 'Летучая медуза', repelVulnerable: true },
  { id: 'inverted_choir', tier: 'low', biome: 'crystal', nameEn: 'Inverted Choir', nameRu: 'Перевёрнутый хор', repelVulnerable: true },
  { id: 'tide_sieve', tier: 'low', biome: 'crystal', nameEn: 'Tide Sieve', nameRu: 'Сито прилива', repelVulnerable: true },
  { id: 'hollow_sun', tier: 'low', biome: 'storm', nameEn: 'Hollow Sun', nameRu: 'Полое солнце', repelVulnerable: true },
];

export const NPC_RESPAWN_DELAY_SEC = 3.2;
export const NPC_RESPAWN_INVULN_SEC = 2.6;
export const SECRET_UNLOCK_CLICKS_REQUIRED = 5;

/** Distinct high-contrast hull liveries for the 10-racer peloton. */
export const PELOTON_VIVID_LIVERIES: Record<CharacterId, { primary: string; accent: string }> = {
  taka: { primary: '#d95b26', accent: '#f5b15d' },
  call: { primary: '#2563eb', accent: '#fbbf24' },
  kresh: { primary: '#7e22ce', accent: '#f0abfc' },
  vella: { primary: '#0d9488', accent: '#5eead4' },
  gaol: { primary: '#92400e', accent: '#fde047' },
  dik7: { primary: '#ca8a04', accent: '#fef08a' },
  omm: { primary: '#e2e8f0', accent: '#38bdf8' },
  nikol: { primary: '#dc2626', accent: '#fb923c' },
  nullie: { primary: '#4d7c0f', accent: '#bef264' },
  voice: { primary: '#db2777', accent: '#f5d0fe' },
};

/** Steers NPCs laterally around nearby dangerous monsters & hazards instead of suiciding. */
export function computeAiThreatAvoidanceSteering(params: {
  x: number;
  z: number;
  fx: number;
  fz: number;
  nx: number;
  nz: number;
  baseTargetX: number;
  baseTargetZ: number;
  threats: ReadonlyArray<{ x: number; z: number; radius: number }>;
}): { targetX: number; targetZ: number; evading: boolean } {
  const { x, z, fx, fz, nx, nz, baseTargetX, baseTargetZ, threats } = params;
  let latShift = 0;
  let evading = false;

  for (let i = 0; i < threats.length; i++) {
    const th = threats[i];
    const dx = th.x - x;
    const dz = th.z - z;
    const ahead = dx * fx + dz * fz;
    if (ahead < -6 || ahead > th.radius + 64) continue;
    const side = dx * nx + dz * nz;
    const avoidR = th.radius + 14;
    if (Math.abs(side) >= avoidR) continue;
    const strength = (1 - Math.abs(side) / avoidR) * (1 - Math.max(0, ahead) / (th.radius + 68));
    const pushDir = side >= 0 ? -1 : 1;
    latShift += pushDir * (8 + strength * 14);
    evading = true;
  }

  if (!evading) {
    return { targetX: baseTargetX, targetZ: baseTargetZ, evading: false };
  }
  const clamped = Math.max(-22, Math.min(22, latShift));
  return {
    targetX: baseTargetX + nx * clamped,
    targetZ: baseTargetZ + nz * clamped,
    evading: true,
  };
}

/** Active hunter velocity for predatory tumbleweeds chasing nearest racer target. */
export function computeTumbleweedHuntVelocity(params: {
  fx: number;
  fz: number;
  windDirX: number;
  windDirZ: number;
  baseSpeedMps: number;
  targetX: number;
  targetZ: number;
  aggroRadiusM?: number;
}): { vx: number; vz: number; hunting: boolean } {
  const {
    fx,
    fz,
    windDirX,
    windDirZ,
    baseSpeedMps,
    targetX,
    targetZ,
    aggroRadiusM = 135,
  } = params;
  const dx = targetX - fx;
  const dz = targetZ - fz;
  const dist = Math.hypot(dx, dz);
  if (dist > 0.5 && dist < aggroRadiusM) {
    const closeness = 1 - dist / aggroRadiusM;
    const chaseSpeed = baseSpeedMps * (1.85 + closeness * 1.45);
    return {
      vx: (dx / dist) * chaseSpeed,
      vz: (dz / dist) * chaseSpeed,
      hunting: true,
    };
  }
  return {
    vx: windDirX * baseSpeedMps,
    vz: windDirZ * baseSpeedMps,
    hunting: false,
  };
}

/**
 * Gravi-Drift ("Грави-дрейф") replaces old plain slide:
 * preserves forward momentum while adding controlled lateral hull slide and nose yaw lead-in.
 */
export function computeGraviDriftStep(params: {
  active: boolean;
  steerInput: number;
  speed: number;
  lateralVel: number;
  gravitySlip: boolean;
  dt: number;
}): {
  nextLateralVel: number;
  yawLeadMult: number;
  speedRetentionMult: number;
} {
  const { active, steerInput, speed, lateralVel, gravitySlip, dt } = params;
  if (active) {
    const targetLat = steerInput * speed * 0.34;
    const nextLateralVel = lateralVel + (targetLat - lateralVel) * Math.min(1, dt * 8.5);
    return {
      nextLateralVel,
      yawLeadMult: 1.48,
      speedRetentionMult: 0.992,
    };
  }
  if (gravitySlip) {
    const targetLat = steerInput * speed * 0.09;
    return {
      nextLateralVel: lateralVel + (targetLat - lateralVel) * Math.min(1, dt * 7),
      yawLeadMult: 1.0,
      speedRetentionMult: 1.0,
    };
  }
  return {
    nextLateralVel: lateralVel * Math.exp(-16 * dt),
    yawLeadMult: 1.0,
    speedRetentionMult: 1.0,
  };
}

/** Allows pressing Glide [G] from ground to smoothly launch Jump+Glide across ravines. */
export function shouldAutoJumpIntoGlide(params: {
  glideJustPressed: boolean;
  glideHeld: boolean;
  isAirborne: boolean;
  fuelSec: number;
}): boolean {
  return params.glideJustPressed && params.glideHeld && !params.isAirborne && params.fuelSec > 0.35;
}

/** Unlocks all campaign stages and Free Season (triggered via secret gesture). */
export function unlockAllStageIds(existingUnlocked: string[], allStageIds: string[]): string[] {
  return Array.from(new Set([...existingUnlocked, ...allStageIds, 'free_season']));
}

/** Formats a save timestamp cleanly for UI badges (no telemetry noise). */
export function formatSaveTimestamp(timestampMs: number | undefined, ru: boolean): string {
  if (!timestampMs || !Number.isFinite(timestampMs)) {
    return ru ? 'Не сохранено' : 'Unsaved';
  }
  const d = new Date(timestampMs);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

