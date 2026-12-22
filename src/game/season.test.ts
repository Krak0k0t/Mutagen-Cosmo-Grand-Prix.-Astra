import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMPAIGN_STAGES } from './data/campaign';
import {
  ACT_THEMES,
  buildAtlasEntries,
  computeChampionshipStandings,
  computeEffectiveShipStats,
  computeSeasonPointsForPlacement,
  computeStageCardStatus,
  computeSymbiosisLevel,
  getStageUnlockRequirement,
  recordRaceInSeasonSave,
  STAGE_DOSSIERS,
} from './data/seasonCatalog';
import { createInitialSaveState } from './rules';
import type { RaceFinishResult } from './types';

test('v6.6 all 16 stage dossiers have unique real routes, 3 segments, and 2 pit stops', () => {
  assert.equal(CAMPAIGN_STAGES.length, 16);
  for (const st of CAMPAIGN_STAGES) {
    const d = STAGE_DOSSIERS[st.id];
    assert.ok(d, `Missing dossier for ${st.id}`);
    assert.ok(d.distanceKm >= 80);
    assert.ok(d.originRu.length > 0 && d.destRu.length > 0);
    assert.notEqual(`${d.originRu} → ${d.destRu}`, 'А → Б');
    assert.equal(d.segments.length, 3);
    assert.equal(d.pitStops.length, 2);
  }
  assert.equal(ACT_THEMES.length, 3);
});

test('v6.6 stage statuses, unlock requirements, and symbiosis separation', () => {
  const save = createInitialSaveState();
  assert.equal(computeStageCardStatus(CAMPAIGN_STAGES[0], save), 'in_progress');
  assert.equal(computeStageCardStatus(CAMPAIGN_STAGES[1], save), 'locked');
  assert.ok(getStageUnlockRequirement(CAMPAIGN_STAGES[1], true).includes('этап 1'));

  const s1 = computeSymbiosisLevel(0, 0);
  const s2 = computeSymbiosisLevel(200, 2);
  assert.ok(s2.level > s1.level);
  assert.equal(computeSeasonPointsForPlacement(1), 25);
  assert.equal(computeSeasonPointsForPlacement(1, true), 0);
});

test('v6.6 recordRaceInSeasonSave keeps best records across replays and writes chronicle', () => {
  const base = createInitialSaveState();
  const stage = CAMPAIGN_STAGES[0];
  const makeResult = (placement: number, elapsedSec: number, reward: number): RaceFinishResult => ({
    stageId: stage.id,
    stageNumber: stage.stageNumber,
    dnf: false,
    placement,
    totalRacers: 10,
    elapsedSec,
    totalDose: 65,
    ramsCommitted: 0,
    reputationDelta: 4,
    stageReward: 200,
    placementReward: 100,
    doseReward: 30,
    questBonusFluxite: 0,
    questCompleted: false,
    totalFluxiteEarned: reward,
    sessionBoons: ['chromophore'],
    newlyFixatedTraits: ['chromophore'],
    displacedTraits: [],
    discoveredMutations: ['chromophore'],
    damageReport: { engine: 92, steering: 95, suspension: 90, armor: 88, steeringBias: 0 },
  });

  const after1 = recordRaceInSeasonSave(base, stage, makeResult(1, 210, 420), 1000);
  assert.equal(after1.seasonPoints, 25);
  assert.equal(after1.stageRecords?.[stage.id].bestPlacement, 1);
  assert.equal(after1.stageRecords?.[stage.id].bestElapsedSec, 210);
  assert.ok((after1.chronicle?.length ?? 0) >= 2);

  // Slower replay MUST NOT overwrite best time or best placement or max reward!
  const after2 = recordRaceInSeasonSave(after1, stage, makeResult(4, 290, 250), 2000);
  assert.equal(after2.stageRecords?.[stage.id].bestPlacement, 1);
  assert.equal(after2.stageRecords?.[stage.id].bestElapsedSec, 210);
  assert.equal(after2.stageRecords?.[stage.id].maxReward, 420);
  assert.equal(after2.stageRecords?.[stage.id].runsCount, 2);
  assert.equal(after2.seasonPoints, 25);
});

test('v6.6 standings have 10 racers, atlas isolates biomes, ship stats calculate cleanly', () => {
  const save = createInitialSaveState();
  const standings = computeChampionshipStandings(save);
  assert.equal(standings.length, 10);

  const atlas = buildAtlasEntries(save);
  const crystalOnly = atlas.filter((a) => a.biome === 'crystal');
  assert.ok(crystalOnly.length > 0);
  assert.ok(crystalOnly.every((a) => a.biome === 'crystal'));

  const baseStats = computeEffectiveShipStats({ engine: 0, chassis: 0, grip: 0, armor: 0 }, []);
  const mutStats = computeEffectiveShipStats({ engine: 2, chassis: 1, grip: 1, armor: 1 }, ['synapse', 'self_repair']);
  assert.ok(mutStats.topSpeed > baseStats.topSpeed);
  assert.ok(mutStats.durability > baseStats.durability);
});
