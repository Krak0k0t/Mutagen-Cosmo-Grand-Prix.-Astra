import { CAMPAIGN_STAGES } from './campaign';
import { CHARACTERS } from './characters';
import { MUTATIONS } from './mutations';
import { getPlanetaryLegMeta } from './planetaryRoutes';
import type {
  BiomeId,
  CharacterId,
  ChronicleCategory,
  ChronicleEntry,
  MutationId,
  RaceFinishResult,
  SaveState,
  StageConfig,
  StageRunRecord,
} from '../types';
import { FAUNA_AGGRESSION_CATALOG } from '../v7Rules';

export interface ActThemeSpec {
  act: 1 | 2 | 3;
  titleRu: string;
  titleEn: string;
  regionRu: string;
  regionEn: string;
  storyRu: string;
  storyEn: string;
  accentHex: string;
  secondaryHex: string;
  bgGradient: string;
  borderHex: string;
  stageRange: [number, number];
}

export const ACT_THEMES: ReadonlyArray<ActThemeSpec> = [
  {
    act: 1,
    titleRu: 'АКТ I · Пыль и слава',
    titleEn: 'ACT I · Dust & Glory',
    regionRu: 'Эрги Кастры и Охряное ущелье',
    regionEn: 'Kastra Ergs & Ochre Gorge',
    storyRu: 'Первые старты сезона на золотистых солончаках и песчаных эргах. Гонщики знакомятся с Флуксом, ценой первых мутаций и характером живой пустыни.',
    storyEn: 'Opening season starts across golden salt flats and sand ergs. Racers meet the Flux, their first hull traits, and a desert that watches back.',
    accentHex: '#e8a33d',
    secondaryHex: '#f2d398',
    bgGradient: 'linear-gradient(135deg, #25190d 0%, #17120c 58%, #0d0f15 100%)',
    borderHex: 'rgba(232, 163, 61, 0.35)',
    stageRange: [1, 5],
  },
  {
    act: 2,
    titleRu: 'АКТ II · Инцидент',
    titleEn: 'ACT II · The Incident',
    regionRu: 'Ионный провал и Споровое дно',
    regionEn: 'Static Trench & Spore Basin',
    storyRu: 'Трассы становятся враждебными: штормовой туман, дроны Ордена Чистоты, метрономные пятна и следы древнего океана. Цена ошибки резко возрастает.',
    storyEn: 'Routes turn hostile with storm fog, Order drones, metronome flux pulses, and sunken seabed relays. Every mistake carries steep consequences.',
    accentHex: '#d97745',
    secondaryHex: '#f5b07c',
    bgGradient: 'linear-gradient(135deg, #261412 0%, #171319 56%, #0b0d14 100%)',
    borderHex: 'rgba(217, 119, 69, 0.35)',
    stageRange: [6, 10],
  },
  {
    act: 3,
    titleRu: 'АКТ III · Корень',
    titleEn: 'ACT III · The Root',
    regionRu: 'Буки-Буки, Игла и Красный шов',
    regionEn: 'Buki-Buki, The Needle & Red Seam',
    storyRu: 'Холодные минеральные коридоры ведут к Южной антенне-Игле и Камере Корня, где Шёпот перестаёт быть помехой и раскрывает природу Арх-9.',
    storyEn: 'Cold mineral corridors descend toward the South Pole Needle and the Root Chamber, where the Whisper stops pretending to be static.',
    accentHex: '#7fd9a6',
    secondaryHex: '#94c5e8',
    bgGradient: 'linear-gradient(135deg, #0d1d24 0%, #101522 55%, #090b12 100%)',
    borderHex: 'rgba(127, 217, 166, 0.35)',
    stageRange: [11, 16],
  },
];

export const SEASON_POINTS_BY_PLACEMENT: readonly number[] = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export function computeSeasonPointsForPlacement(placement: number, dnf = false): number {
  if (dnf) return 0;
  const idx = Math.max(0, Math.min(SEASON_POINTS_BY_PLACEMENT.length - 1, Math.floor(placement) - 1));
  return SEASON_POINTS_BY_PLACEMENT[idx] ?? 0;
}

export function computeSymbiosisLevel(totalDose: number, traitsCount: number): {
  level: number;
  progress01: number;
  nextThreshold: number;
} {
  const score = Math.max(0, totalDose) + Math.max(0, traitsCount) * 85;
  const step = 180;
  const level = Math.min(12, Math.floor(score / step));
  const progress01 = level >= 12 ? 1 : (score % step) / step;
  return {
    level,
    progress01,
    nextThreshold: (level + 1) * step,
  };
}

export type StageCardStatus =
  | 'locked'
  | 'available'
  | 'in_progress'
  | 'completed'
  | 'mastered'
  | 'record_improved'
  | 'secret';

export interface StageSegmentSpec {
  index: 1 | 2 | 3;
  nameRu: string;
  nameEn: string;
  durationLabel: string;
  distanceKm: number;
  regionRu: string;
  regionEn: string;
  eventRu: string;
  eventEn: string;
  dangerLevel: 1 | 2 | 3 | 4 | 5;
  conditionsRu: string;
  conditionsEn: string;
  checkpoints: number;
}

export interface StagePitStopSpec {
  afterSegment: 1 | 2;
  nameRu: string;
  nameEn: string;
  capabilitiesRu: string[];
  capabilitiesEn: string[];
}

export interface StageForkOption {
  id: string;
  nameRu: string;
  nameEn: string;
  distanceKm: number;
  risk: 1 | 2 | 3 | 4 | 5;
  terrainRu: string;
  terrainEn: string;
  threatsRu: string;
  threatsEn: string;
  rewardBonusRu: string;
  rewardBonusEn: string;
}

export interface StageDossier {
  stageId: string;
  stageNumber: number;
  act: 1 | 2 | 3;
  biome: BiomeId;
  regionRu: string;
  regionEn: string;
  originRu: string;
  originEn: string;
  destRu: string;
  destEn: string;
  distanceKm: number;
  estimatedMinutes: number;
  requiredSymbiosis: number;
  landmarksRu: string[];
  landmarksEn: string[];
  reliefRu: string[];
  reliefEn: string[];
  floraRu: string[];
  floraEn: string[];
  predatorsRu: string[];
  predatorsEn: string[];
  lowAggressionRu: string[];
  lowAggressionEn: string[];
  specialLifeRu: string[];
  specialLifeEn: string[];
  confirmedThreatsRu: string[];
  confirmedThreatsEn: string[];
  mechanicsRu: string[];
  mechanicsEn: string[];
  segments: [StageSegmentSpec, StageSegmentSpec, StageSegmentSpec];
  pitStops: [StagePitStopSpec, StagePitStopSpec];
  forks: StageForkOption[];
  isSecret?: boolean;
  whisperZone?: 'none' | 'singing' | 'calling';
}

export const BIOME_LABELS: Record<BiomeId, { ru: string; en: string; color: string }> = {
  crystal: { ru: 'Кристальный бассейн', en: 'Crystal Basin', color: '#38bdf8' },
  canyon: { ru: 'Охряные каньоны', en: 'Ochre Canyons', color: '#d89a4a' },
  spore: { ru: 'Сады спор', en: 'Spore Gardens', color: '#34d399' },
  storm: { ru: 'Ионный шторм', en: 'Ionic Stormfront', color: '#818cf8' },
  needle: { ru: 'Подступы к Игле', en: 'Needle Approach', color: '#e6ba63' },
  epicenter: { ru: 'Эпицентр Корня', en: 'Root Epicenter', color: '#c084fc' },
};

const BIOME_ECOLOGY: Record<BiomeId, {
  regionRu: string;
  regionEn: string;
  floraRu: string[];
  floraEn: string[];
  reliefRu: string[];
  reliefEn: string[];
  landmarksRu: string[];
  landmarksEn: string[];
  specialLifeRu: string[];
  specialLifeEn: string[];
  whisperZone: 'none' | 'singing' | 'calling';
}> = {
  crystal: {
    regionRu: 'Солончаковый пояс',
    regionEn: 'Salt Flat Belt',
    floraRu: ['Соляные нити', 'Кристаллические решётки', 'Тернистые пучки'],
    floraEn: ['Salt filaments', 'Quartz lattice fronds', 'Barbed tumble tufts'],
    reliefRu: ['Полигональная корка соли', 'Барханные гряды', 'Овраги вымывания', 'Каньонные месы на горизонте'],
    reliefEn: ['Polygonal salt crust', 'Barchan dune belts', 'Washout gullies', 'Horizon mesa ridges'],
    landmarksRu: ['Маяк-флюгер Кастры', 'Рёбра левиафана', 'Обломки старого гонщика'],
    landmarksEn: ['Kastra wind-vane tower', 'Leviathan ribcage', 'Ancient race wreckage'],
    specialLifeRu: ['Перевёрнутый хор', 'Сито прилива'],
    specialLifeEn: ['Inverted choir', 'Tide sieve'],
    whisperZone: 'singing',
  },
  canyon: {
    regionRu: 'Ржавые разломы',
    regionEn: 'Rust Rift Corridor',
    floraRu: ['Ксерофитные кусты оксида', 'Спиральный терновник'],
    floraEn: ['Oxide xerophyte scrub', 'Spiral briar vines'],
    reliefRu: ['Ущелья с арками', 'Глубокие разломы', 'Щебёночные осыпи', 'Слоистые хугу'],
    reliefEn: ['Arched gorges', 'Deep canyon rifts', 'Talus scree aprons', 'Stratified hoodoo spires'],
    landmarksRu: ['Каменные арки-окна', 'Выброшенные баржи', 'Заброшенный рудник'],
    landmarksEn: ['Window rock arches', 'Beached ore barges', 'Abandoned mine skeleton'],
    specialLifeRu: ['Гребневая сколопендра', 'Каменные мимики'],
    specialLifeEn: ['Rift centipede', 'Stone mimics'],
    whisperZone: 'none',
  },
  spore: {
    regionRu: 'Влажные сады',
    regionEn: 'Humid Spore Basin',
    floraRu: ['Биолюминесцентные споры', 'Кремниевые кораллы', 'Колонии нитей'],
    floraEn: ['Bioluminescent spore blooms', 'Silicon coral reefs', 'Thread colonies'],
    reliefRu: ['Дно древнего океана', 'Береговая рябь', 'Зыбучие карманы', 'Склонённые мачты буровых'],
    reliefEn: ['Ancient seabed ripples', 'Tidal shelf cuts', 'Quicksand pockets', 'Tilted derrick masts'],
    landmarksRu: ['Гигантские раковины', 'Причал затонувшего рудника', 'Колонии рифов'],
    landmarksEn: ['Giant spiral shells', 'Sunken mine pier', 'Reef colonnades'],
    specialLifeRu: ['Кровавая чаша', 'Летучая медуза'],
    specialLifeEn: ['Blood calyx', 'Veil drifter'],
    whisperZone: 'singing',
  },
  storm: {
    regionRu: 'Штормовая полоса',
    regionEn: 'Stormfront Corridor',
    floraRu: ['Жёсткий солевой лишайник', 'Заземлённые стебли'],
    floraEn: ['Hard salt lichen', 'Grounded static stalks'],
    reliefRu: ['Эскарпы дюн', 'Штормовые коридоры', 'Пробитые разрядами плато', 'Ярданги'],
    reliefEn: ['Wind-sheared dune scarps', 'Pressed storm corridors', 'Arc-scarred plateaus', 'Yardang stone ridges'],
    landmarksRu: ['Башни прожекторов', 'Ионные пилоны', 'Станции патруля'],
    landmarksEn: ['Floodlight towers', 'Ionic pylons', 'Patrol relays'],
    specialLifeRu: ['Соборный ходульный страйдер', 'Баньши', 'Полое солнце'],
    specialLifeEn: ['Cathedral stilt-strider', 'Banshee', 'Hollow sun'],
    whisperZone: 'calling',
  },
  needle: {
    regionRu: 'Осколки Буки-Буки',
    regionEn: 'Buki-Buki Approaches',
    floraRu: ['Сплавные кристаллы Иглы', 'Пластинчатый мох'],
    floraEn: ['Alloy Needle crystals', 'Plate lichen'],
    reliefRu: ['Идеальные 90° плиты', 'Запечатанные монолитные тракты', 'Мёртвые шахты лифтов', 'Соляные трещины'],
    reliefEn: ['Precision 90° stone slabs', 'Sealed monolith causeways', 'Dead lift shafts', 'Salt fissures'],
    landmarksRu: ['Гармонические врата', 'Шлюзы Буки-Буки', 'Обелиски с рунами'],
    landmarksEn: ['Harmonic Gate', 'Buki-Buki airlocks', 'Rune obelisks'],
    specialLifeRu: ['Игольчатый рой', 'Веретено разлома'],
    specialLifeEn: ['Needle tide', 'Rift spindle'],
    whisperZone: 'calling',
  },
  epicenter: {
    regionRu: 'Порог Ядра',
    regionEn: 'Core Threshold',
    floraRu: ['Светящиеся жилы Корня', 'Кристаллизованные споры'],
    floraEn: ['Luminous Root veins', 'Crystallized core spores'],
    reliefRu: ['Подземные своды грунта', 'Пульсирующие трещины', 'Кристальные ступени', 'Провалы'],
    reliefEn: ['Subterranean strata arches', 'Pulsing flux fissures', 'Crystal stairsteps', 'Deep core drops'],
    landmarksRu: ['Южная антенна-Игла', 'Камера Корня', 'Кольца тишины'],
    landmarksEn: ['South Pole Needle', 'The Root Chamber', 'Silence rings'],
    specialLifeRu: ['Резонанс Шёпота', 'Древний червь глубин'],
    specialLifeEn: ['Whisper resonance', 'Ancient deep worm'],
    whisperZone: 'calling',
  },
};

const STAGE_FORKS_BY_ID: Record<string, StageForkOption[]> = {
  '1_3': [
    {
      id: 'sell_telemetry',
      nameRu: 'Контракт Дика Севена',
      nameEn: 'Dik Seven Telemetry Deal',
      distanceKm: 410,
      risk: 2,
      terrainRu: 'Классическое Охряное ущелье и ровные прямые арки',
      terrainEn: 'Main Ochre Gorge line with flat archway straights',
      threatsRu: 'Низкое доверие Лиги, внимание брокерских дронов',
      threatsEn: 'Lower League credibility, broker tracking',
      rewardBonusRu: '+700 ◆ · −8 репутации',
      rewardBonusEn: '+700 ◆ · −8 reputation',
    },
    {
      id: 'refuse_clean',
      nameRu: 'Закрытый каньонный обход',
      nameEn: 'Sealed Canyon Bypass',
      distanceKm: 425,
      risk: 3,
      terrainRu: 'Узкие сухие русла с осыпями и засадами мимиков',
      terrainEn: 'Tight dry washes with scree slopes and mimic ambushes',
      threatsRu: 'Гребневые сколопендры и повышенный риск удара',
      threatsEn: 'Rift centipedes and tighter collision margins',
      rewardBonusRu: '+6 репутации · чистая телеметрия',
      rewardBonusEn: '+6 reputation · sealed telemetry',
    },
  ],
  '1_7': [
    {
      id: 'reef_line',
      nameRu: 'Глубокий рифовый коридор',
      nameEn: 'Deep Reef Corridor',
      distanceKm: 460,
      risk: 4,
      terrainRu: 'Плотное Споровое дно со скользкими дюнами и зыбучими пятнами',
      terrainEn: 'Dense Spore seabed with soft dunes and quicksand traps',
      threatsRu: 'Пятна Флукса, преследующие лидера',
      threatsEn: 'Leader-seeking Flux patches',
      rewardBonusRu: '+30% к дозе Симбиоза',
      rewardBonusEn: '+30% Symbiosis dose yield',
    },
    {
      id: 'mast_ridge',
      nameRu: 'Гряда наклонённых мачт',
      nameEn: 'Tilted Mast Ridge',
      distanceKm: 472,
      risk: 3,
      terrainRu: 'Приподнятые кромки старого причала и участки планирования',
      terrainEn: 'Elevated pier rims with extended glide gaps',
      threatsRu: 'Боковые порывы ветра и стаи хищных перекати-поле',
      threatsEn: 'Crosswind gusts and predatory tumbleweed packs',
      rewardBonusRu: '+120 ◆ за чистую линию',
      rewardBonusEn: '+120 ◆ clean line bonus',
    },
  ],
  '1_10': [
    {
      id: 'patrol_corridor',
      nameRu: 'Светлый коридор прожекторов',
      nameEn: 'Floodlit Patrol Corridor',
      distanceKm: 500,
      risk: 4,
      terrainRu: 'Прямые своды карантинной штольни под лучами патрулей',
      terrainEn: 'Direct quarantine shaft runs under patrol beams',
      threatsRu: 'Дроны Ордена Чистоты',
      threatsEn: 'Order of Purity patrol drones',
      rewardBonusRu: '+150 ◆ · ускоренный финиш',
      rewardBonusEn: '+150 ◆ · faster finish pace',
    },
    {
      id: 'static_flank',
      nameRu: 'Штормовой фланг',
      nameEn: 'Static Trench Flank',
      distanceKm: 518,
      risk: 3,
      terrainRu: 'Внешние эскарпы дюн в обход радаров Ордена',
      terrainEn: 'Outer dune escarpments bypassing Order scanners',
      threatsRu: 'Ионные разряды и ходульные страйдеры',
      threatsEn: 'Ionic arcs and cathedral stilt-striders',
      rewardBonusRu: '+8 репутации · меньше контактов с Орденом',
      rewardBonusEn: '+8 reputation · reduced Order exposure',
    },
  ],
  '1_13': [
    {
      id: 'graft_main',
      nameRu: 'Жёлоб прививки',
      nameEn: 'Graft Conduit',
      distanceKm: 460,
      risk: 5,
      terrainRu: 'Биолюминесцентная впадина со скачками мутационного поля',
      terrainEn: 'Bioluminescent trench with surging mutation fields',
      threatsRu: 'Дроны Ордена и высокая плотность угроз',
      threatsEn: 'Order drones and elevated hazard density',
      rewardBonusRu: '+2x рост мутационных модулей',
      rewardBonusEn: '2x mutation module charge',
    },
    {
      id: 'relay_shelf',
      nameRu: 'Полка старых ретрансляторов',
      nameEn: 'Old Relay Shelf',
      distanceKm: 476,
      risk: 3,
      terrainRu: 'Уступ над глубиной с грави-дрейф дугами',
      terrainEn: 'High shelf above trench with gravi-drift arcs',
      threatsRu: 'Локальные зоны Шёпота и обрывы',
      threatsEn: 'Localized Whisper zones and drop-offs',
      rewardBonusRu: '+80 ◆ · щадящий износ корпуса',
      rewardBonusEn: '+80 ◆ · lower hull wear',
    },
  ],
  '1_15': [
    {
      id: 'direct_root',
      nameRu: 'Прямой спуск к Ядру',
      nameEn: 'Direct Core Descent',
      distanceKm: 500,
      risk: 5,
      terrainRu: 'Крутые подземные своды, максимальная интенсивность поля',
      terrainEn: 'Steep subterranean arches at peak field intensity',
      threatsRu: 'Зов Корня и предельные нагрузки на корпус',
      threatsEn: 'Call of the Root and peak hull stress',
      rewardBonusRu: 'Доступ к выбору финала Арх-9',
      rewardBonusEn: 'Unlocks Arch-9 Finale Choice',
    },
    {
      id: 'outer_echo',
      nameRu: 'Внешний резонансный круг',
      nameEn: 'Outer Echo Arc',
      distanceKm: 515,
      risk: 4,
      terrainRu: 'Широкие кристальные пандусы с длинным планированием',
      terrainEn: 'Broad crystal ramps with long glide passages',
      threatsRu: 'Пульсирующие разломы Шёпота',
      threatsEn: 'Pulsing Whisper fissures',
      rewardBonusRu: '+100 ◆ · +10 репутации',
      rewardBonusEn: '+100 ◆ · +10 reputation',
    },
  ],
};

function buildStageDossier(stage: StageConfig): StageDossier {
  const leg = getPlanetaryLegMeta(stage.stageNumber, stage.biome);
  const eco = BIOME_ECOLOGY[stage.biome];
  const act = (Math.min(3, Math.max(1, stage.act)) as 1 | 2 | 3);

  const biomeFauna = FAUNA_AGGRESSION_CATALOG.filter((f) => f.biome === stage.biome);
  const predatorsRu = biomeFauna
    .filter((f) => f.tier === 'aggressive' || f.tier === 'semi')
    .map((f) => `${f.nameRu} (${f.tier === 'aggressive' ? 'агр.' : 'полуагр.'})`);
  const predatorsEn = biomeFauna
    .filter((f) => f.tier === 'aggressive' || f.tier === 'semi')
    .map((f) => `${f.nameEn} (${f.tier === 'aggressive' ? 'aggr.' : 'semi'})`);
  const lowAggressionRu = biomeFauna.filter((f) => f.tier === 'low').map((f) => f.nameRu);
  const lowAggressionEn = biomeFauna.filter((f) => f.tier === 'low').map((f) => f.nameEn);

  const confirmedThreatsRu: string[] = [];
  const confirmedThreatsEn: string[] = [];
  if (stage.biome === 'crystal' || stage.biome === 'canyon') {
    confirmedThreatsRu.push('Хищные перекати-поле и колонии термито-сурикатов');
    confirmedThreatsEn.push('Predatory tumbleweed packs & termite-meerkat colonies');
    confirmedThreatsRu.push('Вероятен выход песчаного червя (предупреждение заранее)');
    confirmedThreatsEn.push('Possible sandworm breach (telegraphed early)');
  } else {
    confirmedThreatsRu.push(`Фауна биома: ${BIOME_LABELS[stage.biome].ru}`);
    confirmedThreatsEn.push(`Biome fauna: ${BIOME_LABELS[stage.biome].en}`);
  }
  if (stage.denseFog) {
    confirmedThreatsRu.push('Плотный штормовой туман');
    confirmedThreatsEn.push('Dense storm fog');
  }
  if (stage.orderDrones) {
    confirmedThreatsRu.push('Патрульные дроны Ордена Чистоты');
    confirmedThreatsEn.push('Order of Purity patrol drones');
  }
  if (stage.leaderSeekingPatches) {
    confirmedThreatsRu.push('Пятна Флукса, смещающиеся к лидеру');
    confirmedThreatsEn.push('Leader-seeking Flux patches');
  }
  if (stage.metronomePatches) {
    confirmedThreatsRu.push('Метрономная пульсация разломов Шёпота');
    confirmedThreatsEn.push('Metronome Whisper fissure pulses');
  }
  if (stage.duelMode) {
    confirmedThreatsRu.push('Режим очной дуэли в голове пелотона');
    confirmedThreatsEn.push('Front-pack duel pressure');
  }
  if (stage.scriptedEvent) {
    const mut = MUTATIONS[stage.scriptedEvent.mutationId];
    confirmedThreatsRu.push(`Сюжетное событие: ${mut.nameRu} (${Math.round(stage.scriptedEvent.atProgress * 100)}%)`);
    confirmedThreatsEn.push(`Story event: ${mut.nameEn} (${Math.round(stage.scriptedEvent.atProgress * 100)}%)`);
  }

  const mechanicsRu = ['Прыжок и планирование [G]', 'Грави-дрейф [Shift]', 'Сальто [Q]', 'Импульс отпугивания [X]'];
  const mechanicsEn = ['Jump & Glide [G]', 'Gravi-Drift [Shift]', 'Backflip [Q]', 'Repel Pulse [X]'];
  if (STAGE_FORKS_BY_ID[stage.id]) {
    mechanicsRu.push('Выбор ветки маршрута');
    mechanicsEn.push('Route fork selection');
  }
  if (stage.scriptedEvent) {
    mechanicsRu.push(`Пробуждение: ${MUTATIONS[stage.scriptedEvent.mutationId].nameRu}`);
    mechanicsEn.push(`Trigger: ${MUTATIONS[stage.scriptedEvent.mutationId].nameEn}`);
  }

  const segDist = Math.max(20, Math.round(leg.distanceKm / 3));
  const segLast = Math.max(20, leg.distanceKm - segDist * 2);
  const dangerBase = Math.min(5, Math.max(1, Math.round(stage.intensity * 1.6))) as 1 | 2 | 3 | 4 | 5;
  const dangerMid = Math.min(5, dangerBase + 1) as 1 | 2 | 3 | 4 | 5;

  const segments: [StageSegmentSpec, StageSegmentSpec, StageSegmentSpec] = [
    {
      index: 1,
      nameRu: 'Разгон',
      nameEn: 'Launch Run',
      durationLabel: '~2 мин',
      distanceKm: segDist,
      regionRu: leg.originRu,
      regionEn: leg.originEn,
      eventRu: 'Выход со стартовой решётки из 10 болидов и вход в рельеф',
      eventEn: '10-ship staggered grid launch into opening terrain',
      dangerLevel: Math.max(1, dangerBase - 1) as 1 | 2 | 3 | 4 | 5,
      conditionsRu: stage.denseFog ? 'Ограниченная видимость' : 'Устойчивая поверхность',
      conditionsEn: stage.denseFog ? 'Low visibility fog' : 'Stable surface traction',
      checkpoints: 11,
    },
    {
      index: 2,
      nameRu: 'Мутация',
      nameEn: 'Mutation Zone',
      durationLabel: '~2.5 мин',
      distanceKm: segDist,
      regionRu: eco.regionRu,
      regionEn: eco.regionEn,
      eventRu: stage.scriptedEvent
        ? `Активация события: ${MUTATIONS[stage.scriptedEvent.mutationId].nameRu}`
        : 'Пиковая плотность пятен Флукса и активной фауны',
      eventEn: stage.scriptedEvent
        ? `Event triggers: ${MUTATIONS[stage.scriptedEvent.mutationId].nameEn}`
        : 'Peak Flux patch density and active fauna territory',
      dangerLevel: dangerMid,
      conditionsRu: eco.whisperZone === 'calling' ? 'Зона «Зовёт»' : eco.whisperZone === 'singing' ? 'Зона «Поёт»' : 'Открытый тракт',
      conditionsEn: eco.whisperZone === 'calling' ? 'Calling Zone' : eco.whisperZone === 'singing' ? 'Singing Zone' : 'Open corridor',
      checkpoints: 12,
    },
    {
      index: 3,
      nameRu: 'Финиш',
      nameEn: 'Final Push',
      durationLabel: '~2 мин',
      distanceKm: segLast,
      regionRu: leg.destRu,
      regionEn: leg.destEn,
      eventRu: `Финишный рывок к шлюзу «${leg.destRu}»`,
      eventEn: `Final sprint into ${leg.destEn}`,
      dangerLevel: dangerBase,
      conditionsRu: 'Борьба в голове пелотона за очки сезона',
      conditionsEn: 'Lead-pack battle for season championship points',
      checkpoints: 11,
    },
  ];

  const pitStops: [StagePitStopSpec, StagePitStopSpec] = [
    {
      afterSegment: 1,
      nameRu: 'Пит-стоп I · Вход в аномалию',
      nameEn: 'Pit Stop I · Anomaly Threshold',
      capabilitiesRu: ['Ремонт корпуса', 'Управление мутациями', 'Выбор ветки маршрута', 'Склад деталей'],
      capabilitiesEn: ['Hull repair', 'Mutation control', 'Next route choice', 'Parts inventory'],
    },
    {
      afterSegment: 2,
      nameRu: 'Пит-стоп II · Перед финишем',
      nameEn: 'Pit Stop II · Pre-Finish Bay',
      capabilitiesRu: ['Ремонт корпуса', 'Стабилизация черт', 'Осмотр узлов корабля', 'Выход на рывок'],
      capabilitiesEn: ['Hull repair', 'Trait stabilization', 'Subsystem check', 'Final run launch'],
    },
  ];

  return {
    stageId: stage.id,
    stageNumber: stage.stageNumber,
    act,
    biome: stage.biome,
    regionRu: eco.regionRu,
    regionEn: eco.regionEn,
    originRu: leg.originRu,
    originEn: leg.originEn,
    destRu: leg.destRu,
    destEn: leg.destEn,
    distanceKm: leg.distanceKm,
    estimatedMinutes: Math.max(4, Math.round((leg.distanceKm / 78) + stage.laps * 0.6)),
    requiredSymbiosis: Math.max(0, Math.floor((stage.stageNumber - 1) / 3)),
    landmarksRu: eco.landmarksRu,
    landmarksEn: eco.landmarksEn,
    reliefRu: eco.reliefRu,
    reliefEn: eco.reliefEn,
    floraRu: eco.floraRu,
    floraEn: eco.floraEn,
    predatorsRu: predatorsRu.length > 0 ? predatorsRu : ['Стайные перекати-поле'],
    predatorsEn: predatorsEn.length > 0 ? predatorsEn : ['Tumbleweed hunter packs'],
    lowAggressionRu: lowAggressionRu.length > 0 ? lowAggressionRu : ['Фоновые фильтраторы'],
    lowAggressionEn: lowAggressionEn.length > 0 ? lowAggressionEn : ['Ambient filter-feeders'],
    specialLifeRu: eco.specialLifeRu,
    specialLifeEn: eco.specialLifeEn,
    confirmedThreatsRu,
    confirmedThreatsEn,
    mechanicsRu,
    mechanicsEn,
    segments,
    pitStops,
    forks: STAGE_FORKS_BY_ID[stage.id] ?? [],
    isSecret: stage.stageNumber === 16,
    whisperZone: eco.whisperZone,
  };
}

export const STAGE_DOSSIERS: Record<string, StageDossier> = Object.fromEntries(
  CAMPAIGN_STAGES.map((st) => [st.id, buildStageDossier(st)]),
);

export function getStageDossier(stageId: string): StageDossier | undefined {
  return STAGE_DOSSIERS[stageId];
}

export function computeStageCardStatus(stage: StageConfig, save: SaveState): StageCardStatus {
  const isUnlocked = save.unlockedChapters.includes(stage.id);
  const isCompleted = save.completedChapters.includes(stage.id);
  const rec = save.stageRecords?.[stage.id];

  if (!isUnlocked) {
    return 'locked';
  }
  if (stage.stageNumber === 16 && !isCompleted) {
    return 'secret';
  }
  if (isCompleted) {
    if (rec && rec.runsCount >= 2 && rec.lastElapsedSec <= rec.bestElapsedSec + 0.01) {
      return 'record_improved';
    }
    if (rec && rec.bestPlacement === 1) {
      return 'mastered';
    }
    return 'completed';
  }
  if (stage.stageNumber === save.currentStageNumber) {
    return 'in_progress';
  }
  return 'available';
}

export function getStageUnlockRequirement(stage: StageConfig, ru: boolean): string {
  if (stage.stageNumber <= 1) return ru ? 'Доступен со старта сезона' : 'Open from season start';
  if (stage.stageNumber === 16) {
    return ru
      ? 'Пройдите этап 15 «Эпицентр» и выберите судьбу Корня'
      : 'Complete Stage 15 "The Epicenter" and resolve the Root';
  }
  const prev = CAMPAIGN_STAGES.find((s) => s.stageNumber === stage.stageNumber - 1);
  if (!prev) return ru ? `Завершите этап ${stage.stageNumber - 1}` : `Complete Stage ${stage.stageNumber - 1}`;
  return ru
    ? `Завершите этап ${prev.stageNumber} «${prev.titleRu}»`
    : `Finish Stage ${prev.stageNumber} "${prev.titleEn}"`;
}

export interface ChampionshipRow {
  id: CharacterId | 'player';
  nameRu: string;
  nameEn: string;
  factionRu: string;
  factionEn: string;
  vehicleRu: string;
  vehicleEn: string;
  color: string;
  points: number;
  wins: number;
  styleRu: string;
  styleEn: string;
  traits: MutationId[];
  growthStage: 1 | 2 | 3;
}

const RIVAL_STYLE_NOTES: Record<CharacterId, { styleRu: string; styleEn: string; traits: MutationId[] }> = {
  taka: { styleRu: 'Точный грави-дрейф и адаптация к трассе', styleEn: 'Precision gravi-drift & terrain adaptation', traits: [] },
  call: { styleRu: 'Тяжёлый маршал, держит внутреннюю линию', styleEn: 'Heavy marshal holding inside apex lines', traits: ['self_repair'] },
  kresh: { styleRu: 'Высокий темп роя, резкие перестроения', styleEn: 'High-pace swarm line changes', traits: ['chromophore', 'synapse'] },
  vella: { styleRu: 'Использует ветер, прыжки и планирование', styleEn: 'Rides wind gusts, jumps, and glides', traits: ['sail_fins'] },
  gaol: { styleRu: 'Инертный таранный прорыв без суеты', styleEn: 'Unstoppable high-mass momentum push', traits: ['self_repair', 'sticky_core'] },
  dik7: { styleRu: 'Агрессивный охотник за мутацией и дозой', styleEn: 'Opportunistic mutation & dose hunter', traits: ['acid_exhaust'] },
  omm: { styleRu: 'Стерильная оборона, избегает пятен Флукса', styleEn: 'Clean defensive racing avoiding Flux patches', traits: ['panel_molt'] },
  nikol: { styleRu: 'Дерзкий поздний рывок на грави-дрейфе', styleEn: 'Late-breaking aggressive drift surges', traits: ['grav_inversion', 'chromophore'] },
  nullie: { styleRu: 'Резонансная езда и стабильный темп', styleEn: 'Consistent resonant pace through hazards', traits: ['metal_whisper'] },
  voice: { styleRu: 'Нестабильная фаза, ускоряется в зонах Шёпота', styleEn: 'Phase-unstable surge inside Whisper zones', traits: ['holo_decoy', 'metal_whisper'] },
};

export function computeChampionshipStandings(save: SaveState): ChampionshipRow[] {
  const completedCount = save.completedChapters.filter((id) => id.startsWith('1_')).length;
  const playerPts = save.seasonPoints ?? Object.values(save.stageRecords ?? {}).reduce((acc, r) => acc + r.maxSeasonPoints, 0);
  const playerWins = Object.values(save.stageRecords ?? {}).filter((r) => r.bestPlacement === 1).length;
  const playerGrowth: 1 | 2 | 3 = save.permanentTraits.length >= 4 ? 3 : save.permanentTraits.length >= 2 ? 2 : 1;

  const rows: ChampionshipRow[] = [
    {
      id: 'player',
      nameRu: 'Сумрак-9 (Игрок)',
      nameEn: 'Dusk-9 (You)',
      factionRu: 'Независимый экипаж · Така',
      factionEn: 'Independent Crew · Taka',
      vehicleRu: CHARACTERS.taka.vehicleNameRu,
      vehicleEn: CHARACTERS.taka.vehicleNameEn,
      color: CHARACTERS.taka.primaryColor,
      points: playerPts,
      wins: playerWins,
      styleRu: RIVAL_STYLE_NOTES.taka.styleRu,
      styleEn: RIVAL_STYLE_NOTES.taka.styleEn,
      traits: save.permanentTraits,
      growthStage: playerGrowth,
    },
  ];

  const rivalIds: CharacterId[] = ['kresh', 'nikol', 'vella', 'omm', 'nullie', 'call', 'gaol', 'dik7', 'voice'];
  rivalIds.forEach((cid, idx) => {
    const ch = CHARACTERS[cid];
    const basePaceFactor = 1.0 - idx * 0.08 + ch.baseSkillOffset * 2.2;
    const pts = completedCount === 0
      ? 0
      : Math.max(0, Math.round(completedCount * Math.max(5, 19 * basePaceFactor)));
    const wins = completedCount >= 2 && idx < 2 ? Math.floor(completedCount / (idx === 0 ? 3 : 5)) : 0;
    const style = RIVAL_STYLE_NOTES[cid];
    rows.push({
      id: cid,
      nameRu: ch.nameRu,
      nameEn: ch.nameEn,
      factionRu: ch.factionRu,
      factionEn: ch.factionEn,
      vehicleRu: ch.vehicleNameRu,
      vehicleEn: ch.vehicleNameEn,
      color: ch.primaryColor,
      points: pts,
      wins,
      styleRu: style.styleRu,
      styleEn: style.styleEn,
      traits: style.traits,
      growthStage: (completedCount >= 8 ? 3 : completedCount >= 3 ? 2 : 1) as 1 | 2 | 3,
    });
  });

  return rows.sort((a, b) => b.points - a.points || b.wins - a.wins || (a.id === 'player' ? -1 : 1));
}

export type AtlasCategory = 'biomes' | 'flora' | 'fauna' | 'objects' | 'anomalies' | 'threats';
export type AtlasStudyState = 'unknown' | 'discovered' | 'studied' | 'mastered';

export interface AtlasEntry {
  id: string;
  biome: BiomeId;
  category: AtlasCategory;
  nameRu: string;
  nameEn: string;
  noteRu: string;
  noteEn: string;
  state: AtlasStudyState;
}

export function buildAtlasEntries(save: SaveState): AtlasEntry[] {
  const completedBiomes = new Set<BiomeId>();
  const unlockedBiomes = new Set<BiomeId>();
  CAMPAIGN_STAGES.forEach((st) => {
    if (save.completedChapters.includes(st.id)) completedBiomes.add(st.biome);
    if (save.unlockedChapters.includes(st.id)) unlockedBiomes.add(st.biome);
  });

  const studyStateForBiome = (biome: BiomeId, hasArtifact = false): AtlasStudyState => {
    if (completedBiomes.has(biome) && hasArtifact) return 'mastered';
    if (completedBiomes.has(biome)) return 'studied';
    if (unlockedBiomes.has(biome)) return 'discovered';
    return 'unknown';
  };

  const entries: AtlasEntry[] = [];
  const biomes: BiomeId[] = ['crystal', 'canyon', 'spore', 'storm', 'needle', 'epicenter'];

  biomes.forEach((biome) => {
    const eco = BIOME_ECOLOGY[biome];
    const hasArt = CAMPAIGN_STAGES.some((st) => st.biome === biome && st.artifactId && save.artifacts.includes(st.artifactId));
    const st = studyStateForBiome(biome, hasArt);

    entries.push({
      id: `biome_${biome}`,
      biome,
      category: 'biomes',
      nameRu: BIOME_LABELS[biome].ru,
      nameEn: BIOME_LABELS[biome].en,
      noteRu: eco.regionRu,
      noteEn: eco.regionEn,
      state: st,
    });

    eco.floraRu.forEach((ruName, i) => {
      entries.push({
        id: `flora_${biome}_${i}`,
        biome,
        category: 'flora',
        nameRu: ruName,
        nameEn: eco.floraEn[i] ?? ruName,
        noteRu: eco.regionRu,
        noteEn: eco.regionEn,
        state: st,
      });
    });

    FAUNA_AGGRESSION_CATALOG.filter((f) => f.biome === biome).forEach((f) => {
      entries.push({
        id: `fauna_${biome}_${f.id}`,
        biome,
        category: 'fauna',
        nameRu: f.nameRu,
        nameEn: f.nameEn,
        noteRu: f.tier === 'aggressive' ? 'Агрессивный вид' : f.tier === 'semi' ? 'Полуагрессивный вид' : 'Слабоагрессивный вид',
        noteEn: f.tier === 'aggressive' ? 'Aggressive' : f.tier === 'semi' ? 'Semi-aggressive' : 'Low-aggressive',
        state: st,
      });
    });

    eco.landmarksRu.forEach((ruName, i) => {
      entries.push({
        id: `obj_${biome}_${i}`,
        biome,
        category: 'objects',
        nameRu: ruName,
        nameEn: eco.landmarksEn[i] ?? ruName,
        noteRu: eco.reliefRu[0] ?? eco.regionRu,
        noteEn: eco.reliefEn[0] ?? eco.regionEn,
        state: st,
      });
    });

    const whisperNote =
      eco.whisperZone === 'calling'
        ? { ru: 'Зона «Зовёт» — повышенный резонанс', en: 'Calling Zone — strong resonance' }
        : eco.whisperZone === 'singing'
          ? { ru: 'Зона «Поёт» — мягкий гармонический фон', en: 'Singing Zone — harmonic backdrop' }
          : { ru: 'Фоновая аномалия среды', en: 'Ambient environmental anomaly' };
    entries.push({
      id: `anom_${biome}`,
      biome,
      category: 'anomalies',
      nameRu: eco.whisperZone === 'calling' ? 'Резонанс «Зовёт»' : eco.whisperZone === 'singing' ? 'Резонанс «Поёт»' : 'Ржавое эхо',
      nameEn: eco.whisperZone === 'calling' ? 'Calling Resonance' : eco.whisperZone === 'singing' ? 'Singing Resonance' : 'Rust Echo',
      noteRu: whisperNote.ru,
      noteEn: whisperNote.en,
      state: save.discoveredMutations.length > 0 && st !== 'unknown' ? st : st === 'mastered' ? 'studied' : st,
    });

    const envThreatMap: Record<BiomeId, { ru: string; en: string; noteRu: string; noteEn: string }> = {
      crystal: {
        ru: 'Пылевые воронки и солевая корка',
        en: 'Salt Sinkholes & Crust Shears',
        noteRu: 'Риск потери сцепления и срыва в воронку',
        noteEn: 'Loss of hover grip and sinkhole pull',
      },
      canyon: {
        ru: 'Обвалы арок и узкие горловины',
        en: 'Arch Rockfalls & Choke Rifts',
        noteRu: 'Плотные каменные коридоры и осыпи',
        noteEn: 'Tight canyon walls and falling scree',
      },
      spore: {
        ru: 'Споровый туман и вязкие линзы',
        en: 'Spore Fog & Viscous Pockets',
        noteRu: 'Нулевая видимость и быстрое накопление дозы',
        noteEn: 'Low visibility and fast Flux dose buildup',
      },
      storm: {
        ru: 'Ионные разряды и боковые порывы',
        en: 'Ion Discharges & Crosswind Shear',
        noteRu: 'Сбивает курс и перегружает обшивку',
        noteEn: 'Pushes ship off-line and stresses hull',
      },
      needle: {
        ru: 'Базальтовые иглы и грави-срезы',
        en: 'Basalt Spires & Gravity Shears',
        noteRu: 'Опасные схождения хребтов и вертикальные потоки',
        noteEn: 'Sharp ridge convergences and updrafts',
      },
      epicenter: {
        ru: 'Резонансный шквал Корня',
        en: 'Root Resonance Squall',
        noteRu: 'Пульсации среды и нестабильные зоны трассы',
        noteEn: 'Environmental pulses and unstable zones',
      },
    };
    const envThreat = envThreatMap[biome];
    entries.push({
      id: `threat_${biome}`,
      biome,
      category: 'threats',
      nameRu: envThreat.ru,
      nameEn: envThreat.en,
      noteRu: envThreat.noteRu,
      noteEn: envThreat.noteEn,
      state: st,
    });
  });

  return entries;
}

export function appendChronicleEntry(
  save: SaveState,
  entry: Omit<ChronicleEntry, 'id' | 'timestamp'> & { timestamp?: number },
): ChronicleEntry[] {
  const existing = save.chronicle ?? [];
  const next: ChronicleEntry = {
    id: `${entry.category}_${entry.timestamp ?? Date.now()}_${existing.length}`,
    category: entry.category,
    titleEn: entry.titleEn,
    titleRu: entry.titleRu,
    detailEn: entry.detailEn,
    detailRu: entry.detailRu,
    stageId: entry.stageId,
    timestamp: entry.timestamp ?? Date.now(),
  };
  return [next, ...existing].slice(0, 80);
}

export function recordRaceInSeasonSave(
  prev: SaveState,
  stage: StageConfig,
  result: RaceFinishResult,
  now = Date.now(),
): SaveState {
  const ptsEarned = computeSeasonPointsForPlacement(result.placement, result.dnf);
  const existing = prev.stageRecords?.[stage.id];
  const nextRecord: StageRunRecord = existing
    ? {
        stageId: stage.id,
        lastElapsedSec: Number(result.elapsedSec.toFixed(2)),
        bestElapsedSec: result.dnf ? existing.bestElapsedSec : Math.min(existing.bestElapsedSec, Number(result.elapsedSec.toFixed(2))),
        lastPlacement: result.placement,
        bestPlacement: result.dnf ? existing.bestPlacement : Math.min(existing.bestPlacement, result.placement),
        maxReward: Math.max(existing.maxReward, result.totalFluxiteEarned),
        maxSeasonPoints: Math.max(existing.maxSeasonPoints, ptsEarned),
        runsCount: existing.runsCount + 1,
        lastPlayedAt: now,
      }
    : {
        stageId: stage.id,
        lastElapsedSec: Number(result.elapsedSec.toFixed(2)),
        bestElapsedSec: Number(result.elapsedSec.toFixed(2)),
        lastPlacement: result.placement,
        bestPlacement: result.placement,
        maxReward: result.totalFluxiteEarned,
        maxSeasonPoints: ptsEarned,
        runsCount: 1,
        lastPlayedAt: now,
      };

  const nextRecords = { ...(prev.stageRecords ?? {}), [stage.id]: nextRecord };
  const totalSeasonPoints = Object.values(nextRecords).reduce((sum, r) => sum + r.maxSeasonPoints, 0);

  let chronicle = appendChronicleEntry(prev, {
    category: 'racing',
    stageId: stage.id,
    titleRu: result.dnf ? `Сход · ${stage.titleRu}` : `Финиш #${result.placement} · ${stage.titleRu}`,
    titleEn: result.dnf ? `DNF · ${stage.titleEn}` : `Finish #${result.placement} · ${stage.titleEn}`,
    detailRu: `${Math.round(result.elapsedSec)} с · +${ptsEarned} очк. сезона · +${result.totalFluxiteEarned} ◆`,
    detailEn: `${Math.round(result.elapsedSec)}s · +${ptsEarned} season pts · +${result.totalFluxiteEarned} ◆`,
    timestamp: now,
  });

  if (result.newlyFixatedTraits.length > 0) {
    const namesRu = result.newlyFixatedTraits.map((id) => MUTATIONS[id].nameRu).join(', ');
    const namesEn = result.newlyFixatedTraits.map((id) => MUTATIONS[id].nameEn).join(', ');
    chronicle = appendChronicleEntry({ ...prev, chronicle }, {
      category: 'research',
      stageId: stage.id,
      titleRu: `Закреплена мутация`,
      titleEn: `Trait Fixated`,
      detailRu: namesRu,
      detailEn: namesEn,
      timestamp: now + 1,
    });
  }

  if (!result.dnf && stage.artifactId && !prev.artifacts.includes(stage.artifactId)) {
    chronicle = appendChronicleEntry({ ...prev, chronicle }, {
      category: 'story',
      stageId: stage.id,
      titleRu: `Артефакт: ${stage.artifactNameRu ?? stage.artifactNameEn ?? stage.titleRu}`,
      titleEn: `Artifact: ${stage.artifactNameEn ?? stage.titleEn}`,
      detailRu: `Добыт на этапе ${stage.stageNumber}`,
      detailEn: `Recovered on Stage ${stage.stageNumber}`,
      timestamp: now + 2,
    });
  }

  return {
    ...prev,
    seasonPoints: totalSeasonPoints,
    stageRecords: nextRecords,
    chronicle,
  };
}

export function computeEffectiveShipStats(
  modules: SaveState['modules'],
  traits: MutationId[],
): { topSpeed: number; accel: number; handlingPct: number; durability: number } {
  let topSpeed = 66.7 + modules.engine * 4.2;
  let accel = 18.0 + modules.grip * 1.8;
  let handlingPct = 100 + modules.chassis * 7;
  let durability = 100 + modules.armor * 10;

  traits.forEach((tid) => {
    const m = MUTATIONS[tid];
    if (!m) return;
    topSpeed += m.speedDelta;
    accel += m.accelDelta;
    handlingPct += Math.round(m.handlingPctDelta * 100);
    durability += m.durabilityDelta;
  });

  return {
    topSpeed: Number(topSpeed.toFixed(1)),
    accel: Number(accel.toFixed(1)),
    handlingPct,
    durability,
  };
}

export type { ChronicleCategory };
