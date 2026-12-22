import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMPAIGN_STAGES } from './data/campaign';
import {
  applyWormBreakaway,
  assignRivalRoles,
  computeBackflipPitchRad,
  computeManualGlideStep,
  computeRivalRoleAdjustment,
  ensurePelotonOpponents,
  GLIDE_MAX_FUEL_SEC,
  mapMetersToChartedKm,
  PACK_RIVAL_COUNT,
  PELOTON_RIVAL_COUNT,
  PELOTON_TOTAL_RACERS,
  shouldShowNpcHealthBar,
  WORM_BREAKAWAY_PUSH_M,
  WORM_NATURAL_COOLDOWN_MIN_SEC,
} from './v7Rules';

test('v7.0 peloton has 10 racers (player + 9 unique rivals) across all Act 1 stages', () => {
  const act1 = CAMPAIGN_STAGES.filter((s) => s.act === 1);
  assert.equal(act1.length, 5);
  const distinctBiomes = new Set(act1.map((s) => s.biome));
  assert.equal(distinctBiomes.size, 5, 'All 5 Act 1 stages must have distinct biomes');

  for (const st of act1) {
    const roster = ensurePelotonOpponents(st.opponents);
    assert.equal(roster.length, PELOTON_RIVAL_COUNT);
    assert.equal(new Set(roster).size, PELOTON_RIVAL_COUNT);
    assert.equal(roster.length + 1, PELOTON_TOTAL_RACERS);
  }
});

test('v7.0 assigns 3 pack rivals and 1 nemesis per race', () => {
  const stage = CAMPAIGN_STAGES[0];
  const roles = assignRivalRoles(stage.opponents, stage.stageNumber);
  const values = Object.values(roles);
  assert.equal(values.filter((r) => r === 'pack').length, PACK_RIVAL_COUNT);
  assert.equal(values.filter((r) => r === 'nemesis').length, 1);
  assert.equal(values.length, PELOTON_RIVAL_COUNT);

  // Nemesis tries to intercept/block when near the player
  const nemAdj = computeRivalRoleAdjustment({
    role: 'nemesis',
    rivalDistM: 500,
    playerDistM: 505,
    rivalX: 0,
    rivalZ: 0,
    playerX: 6,
    playerZ: 12,
    nx: 1,
    nz: 0,
    baseTargetX: 0,
    baseTargetZ: 50,
    baseSpeedMult: 1,
  });
  assert.ok(nemAdj.targetX > 0, 'Nemesis should shift toward player lateral offset');
  assert.equal(nemAdj.ramIntent, true);

  // Pack racer stays fairly paced without ramming
  const packAdj = computeRivalRoleAdjustment({
    role: 'pack',
    rivalDistM: 400,
    playerDistM: 520,
    rivalX: 0,
    rivalZ: 0,
    playerX: 4,
    playerZ: 12,
    nx: 1,
    nz: 0,
    baseTargetX: 0,
    baseTargetZ: 50,
    baseSpeedMult: 1,
  });
  assert.equal(packAdj.ramIntent, false);
  assert.ok(packAdj.speedMult > 1.0 && packAdj.speedMult <= 1.16);
});

test('v7.0 separate glide arrests steep fall over ravines and recharges on ground', () => {
  const res = computeManualGlideStep({
    glideHeld: true,
    isAirborne: true,
    py: 12,
    vy: -11,
    groundY: 0,
    restY: 1.5,
    fuelSec: GLIDE_MAX_FUEL_SEC,
    maxAltitudeY: 15,
    dt: 0.25,
  });
  assert.equal(res.gliding, true);
  assert.ok(res.nextVy > -11, 'Glide must arrest steep downward fall');
  assert.ok(res.nextFuelSec < GLIDE_MAX_FUEL_SEC);

  const ground = computeManualGlideStep({
    glideHeld: false,
    isAirborne: false,
    py: 1.6,
    vy: 0,
    groundY: 0,
    restY: 1.5,
    fuelSec: 2.0,
    maxAltitudeY: 15,
    dt: 1.0,
  });
  assert.equal(ground.gliding, false);
  assert.ok(ground.nextFuelSec > 2.0, 'Glide fuel should recharge on ground');
});

test('v7.0 backflip pitch only activates explicitly and finishes cleanly at -2*PI', () => {
  assert.equal(computeBackflipPitchRad(-1).active, false);
  assert.equal(computeBackflipPitchRad(0.5).active, true);
  assert.ok(computeBackflipPitchRad(0.5).pitchRad < -1.0);
  assert.equal(computeBackflipPitchRad(2.0).active, false);
});

test('v7.0 worm breakaway pushes worm far out, clears trail, and enforces long cooldown', () => {
  const worm = {
    phase: 'surfacing' as const,
    subPhase: 'maw' as const,
    cooldownSec: 4,
    disengagedTimerSec: 0,
    phaseTimerSec: 2.5,
    chaseElapsedSec: 3.1,
    shockwaveApplied: false,
    x: 10,
    z: 10,
    trailPoints: [{ x: 1, y: 0, z: 1, yaw: 0 }],
  };
  applyWormBreakaway(worm, 0, 0, 0, 1);
  assert.equal(worm.phase, 'dormant');
  assert.equal(worm.shockwaveApplied, true);
  assert.equal(worm.trailPoints.length, 0);
  assert.ok(worm.cooldownSec >= WORM_NATURAL_COOLDOWN_MIN_SEC);
  assert.ok(Math.hypot(worm.x, worm.z) >= WORM_BREAKAWAY_PUSH_M - 1e-6);
});

test('v7.0 charted route distances scale accurately past 25 km (e.g. 84 km, 320 km)', () => {
  assert.equal(mapMetersToChartedKm(1000, 1000, 26000, 84, false), 0);
  assert.equal(Math.round(mapMetersToChartedKm(25976, 1000, 26000, 84, false)), 84);
  assert.equal(Math.round(mapMetersToChartedKm(13488, 1000, 26000, 320, false)), 160);
});

test('v7.0 NPC health bar respects both showHP and autoHP toggles (can hide <25%)', () => {
  assert.equal(shouldShowNpcHealthBar({ hullPct: 10, showHP: false, autoHP: false, isPlayer: false }), false);
  assert.equal(shouldShowNpcHealthBar({ hullPct: 10, showHP: false, autoHP: true, isPlayer: false }), true);
  assert.equal(shouldShowNpcHealthBar({ hullPct: 60, showHP: false, autoHP: true, isPlayer: false }), false);
  assert.equal(shouldShowNpcHealthBar({ hullPct: 80, showHP: true, autoHP: false, isPlayer: false }), true);
  assert.equal(shouldShowNpcHealthBar({ hullPct: 10, showHP: true, autoHP: true, isPlayer: true }), false);
  assert.equal(shouldShowNpcHealthBar({ hullPct: 10, showHP: true, autoHP: true, isPlayer: false, retired: true }), false);
});

import {
  computeAiThreatAvoidanceSteering,
  computeGraviDriftStep,
  computeTumbleweedHuntVelocity,
  FAUNA_AGGRESSION_CATALOG,
  formatSaveTimestamp,
  NPC_RESPAWN_DELAY_SEC,
  PELOTON_VIVID_LIVERIES,
  SECRET_UNLOCK_CLICKS_REQUIRED,
  shouldAutoJumpIntoGlide,
  unlockAllStageIds,
} from './v7Rules';

test('v7.1 fauna aggression hierarchy has zero neutral creatures and includes key species', () => {
  const validTiers = new Set(['aggressive', 'semi', 'low']);
  for (const s of FAUNA_AGGRESSION_CATALOG) {
    assert.ok(validTiers.has(s.tier), `Invalid tier for ${s.id}`);
  }
  const ids = new Set(FAUNA_AGGRESSION_CATALOG.map((s) => s.id));
  assert.ok(ids.has('termite_meerkat'));
  assert.ok(ids.has('predatory_stegosaurus'));
  assert.ok(ids.has('antlion_larva'));
  assert.ok(ids.has('predatory_tumbleweed'));
  assert.ok(ids.has('stilt_strider'));
  // Every biome has at least one species listed
  const biomes = new Set(FAUNA_AGGRESSION_CATALOG.map((s) => s.biome));
  assert.equal(biomes.size, 6);
});

test('v7.1 distinct vivid NPC liveries for all 10 racers', () => {
  const primaries = Object.values(PELOTON_VIVID_LIVERIES).map((l) => l.primary.toLowerCase());
  assert.equal(primaries.length, 10);
  assert.equal(new Set(primaries).size, 10, 'All 10 racers must have unique primary colors');
  assert.ok(NPC_RESPAWN_DELAY_SEC > 0 && NPC_RESPAWN_DELAY_SEC <= 5);
});

test('v7.1 smart NPC threat avoidance steers laterally away from monsters', () => {
  const evade = computeAiThreatAvoidanceSteering({
    x: 0,
    z: 0,
    fx: 0,
    fz: 1,
    nx: 1,
    nz: 0,
    baseTargetX: 0,
    baseTargetZ: 50,
    threats: [{ x: 2, z: 32, radius: 14 }],
  });
  assert.equal(evade.evading, true);
  assert.ok(evade.targetX < -4, 'NPC should steer away to the opposite side of monster ahead');

  const clear = computeAiThreatAvoidanceSteering({
    x: 0,
    z: 0,
    fx: 0,
    fz: 1,
    nx: 1,
    nz: 0,
    baseTargetX: 0,
    baseTargetZ: 50,
    threats: [{ x: 80, z: 32, radius: 10 }],
  });
  assert.equal(clear.evading, false);
  assert.equal(clear.targetX, 0);
});

test('v7.1 predatory tumbleweeds actively hunt nearby racers', () => {
  const hunt = computeTumbleweedHuntVelocity({
    fx: 0,
    fz: 0,
    windDirX: -1,
    windDirZ: 0,
    baseSpeedMps: 10,
    targetX: 60,
    targetZ: 0,
  });
  assert.equal(hunt.hunting, true);
  assert.ok(hunt.vx > 15, 'Hunting tumbleweed should accelerate toward target even against wind');

  const idle = computeTumbleweedHuntVelocity({
    fx: 0,
    fz: 0,
    windDirX: -1,
    windDirZ: 0,
    baseSpeedMps: 10,
    targetX: 300,
    targetZ: 0,
  });
  assert.equal(idle.hunting, false);
  assert.equal(idle.vx, -10);
});

test('v7.1 Gravi-Drift, Jump+Glide, secret unlock, and save timestamp helpers', () => {
  const gd = computeGraviDriftStep({
    active: true,
    steerInput: 1,
    speed: 60,
    lateralVel: 0,
    gravitySlip: false,
    dt: 0.1,
  });
  assert.ok(gd.nextLateralVel > 0);
  assert.ok(gd.yawLeadMult > 1.3);
  assert.ok(gd.speedRetentionMult > 0.98);

  assert.equal(
    shouldAutoJumpIntoGlide({ glideJustPressed: true, glideHeld: true, isAirborne: false, fuelSec: 2 }),
    true,
  );
  assert.equal(
    shouldAutoJumpIntoGlide({ glideJustPressed: false, glideHeld: true, isAirborne: false, fuelSec: 2 }),
    false,
  );

  assert.ok(SECRET_UNLOCK_CLICKS_REQUIRED >= 5);
  const all = unlockAllStageIds(['1_1'], ['1_1', '1_2', '1_16']);
  assert.ok(all.includes('1_2') && all.includes('1_16') && all.includes('free_season'));
  assert.equal(formatSaveTimestamp(undefined, true), 'Не сохранено');
  assert.match(formatSaveTimestamp(Date.now(), false), /^\d{2}:\d{2}:\d{2}$/);
});

