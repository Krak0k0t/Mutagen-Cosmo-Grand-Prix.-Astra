import type { DamageSourceId, MutationDefinition, MutationId } from '../types';
import type { GeneratedStageRoute } from '../rules';
import {
  BANNED_CONSTRUCTION,
  COLOR_GATE,
  FAIL_LIMIT,
  FPS_FLOOR,
  FROZEN,
  MUTATION_MODULE_GATE,
  PALETTE,
} from '../pacingConfig';
import { MUTATIONS } from './mutations';

export {
  BANNED_CONSTRUCTION,
  COLOR_GATE,
  FAIL_LIMIT,
  FPS_FLOOR,
  FROZEN,
  MUTATION_MODULE_GATE,
  PALETTE,
};

export const IMPROVE_PER_RUN = 3;
export const CHASE_MAX_SEC = 30;
export const CHASE_BREAK_DIST_M = 500;
export const CHASE_REATTEMPT_SEC = 120;
export const SOLID_COLOR_BAN = true;
export const CATALOG_STORED = true;

export const VISUAL_MUTATION_MODULE_IDS: readonly MutationId[] = [
  'sail_fins',
  'acid_exhaust',
  'synapse',
  'sticky_core',
  'holo_decoy',
  'chromophore',
  'self_repair',
  'grav_inversion',
  'metal_whisper',
] as const;

export const BANNED_NEON_OR_PURPLE_HEXES: readonly number[] = [
  0xc084fc,
  0xa855f7,
  0xa78bfa,
  0x8b5cf6,
  0xa3e635,
  0x84cc16,
  0x67e8f9,
  0x06b6d4,
  0xfb7185,
  0x34d399,
  0x333333,
] as const;

export type ObjectClassRu =
  | 'живое'
  | 'неживое чужое'
  | 'рельеф'
  | 'конструкция'
  | 'эффект'
  | 'интерфейс';

export type CatalogStatusRu = 'эталон' | 'норма+' | 'норма' | 'на доработку';

export interface CatalogObjectEntry {
  id: string;
  nameRu: string;
  objectClass: ObjectClassRu;
  recipe: string;
  material: string;
  colorLayers: string;
  paletteHexes: readonly number[];
  roughness: number;
  metalness: number;
  hasStripedCones: boolean;
  isPlasticGlossy: boolean;
  isSolidSingleColor: boolean;
  collision: string;
  warning: string;
  damageSourceId: DamageSourceId | '—';
  status: CatalogStatusRu;
  upgradedInV56?: boolean;
  failCount?: number;
  frozen?: boolean;
  freezeReason?: string;
  mutationId?: MutationId;
}

export const GAME_OBJECT_CATALOG: readonly CatalogObjectEntry[] = [
  // === ЖИВОЕ (Fauna, Predators, Swarms) ===
  {
    id: 'desert_worm',
    nameRu: 'Песчаный червь (трасса)',
    objectClass: 'живое',
    recipe: '80м изогнутый позвоночник (22 кольца LatheGeometry разного сечения + спинные гребни ExtrudeGeometry) + 2 контр-вращающихся кольца (12+ зубов #7FD9A6) + InstancedMesh песчаных гребней волны 1.5x и выброса корки',
    material: 'Матовая слоистая корка/охра (r=0.88, vertexColors) + тёмный хитин (r=0.78) + кристаллы пасти #7FD9A6 (r=0.56)',
    colorLayers: '#E3C6A8 корка + #D89A4A охра + #C1603F терракота + #2A2622 хитин + #7FD9A6 зубы пасти',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0xc1603f, 0x2a2622, 0x7fd9a6],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Ударная волна при прорыве (R=55м, подброс); попутная волна +1 ступень скорости',
    warning: '2.5 с движущаяся волна террейна (1.5x) + гребни корки + 3-слойный звук',
    damageSourceId: 'desert_worm',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'ecology_worm',
    nameRu: 'Исполинский червь (драма)',
    objectClass: 'живое',
    recipe: '80м+ изогнутый позвоночник (22 слоистых кольца LatheGeometry) + 2 контр-вращающихся кольца зубов #7FD9A6 для охоты на стада вдалеке',
    material: 'Матовая корка и лаванда/терракота (r=0.88) + кристаллы пасти #7FD9A6 (r=0.56)',
    colorLayers: '#E3C6A8 корка + #C1603F терракота + #9C8FA8 сланец + #2A2622 хитин + #7FD9A6 пасть',
    paletteHexes: [0xe3c6a8, 0xc1603f, 0x9c8fa8, 0x2a2622, 0x7fd9a6],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Фоновая эко-драма вдали от игрока (>= 2 на сегмент, 0 урона игроку)',
    warning: 'Расширяющаяся сейсмическая рябь + бегство стада',
    damageSourceId: '—',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'wedgewing',
    nameRu: 'Клинокрыл',
    objectClass: 'живое',
    recipe: 'Веретенообразный фюзеляж LatheGeometry + спинные пластины и изогнутые серповидные 3D-крылья ExtrudeGeometry + сочленённые дистальные когти',
    material: 'Матовый слоистый хитин (r=0.78, vertexColors) + кромки #7FD9A6',
    colorLayers: '#E3C6A8 панцирь + #D89A4A охра + #2A2622 когти + #7FD9A6 оптика',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0x2a2622, 0x7fd9a6],
    roughness: 0.78,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Пике с уступа (R=5.2м при касании земли)',
    warning: '2.0 с кружение в поле зрения + тень-маркер на земле',
    damageSourceId: 'wedgewing',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'fish_birds',
    nameRu: 'Рыбо-птицы (стаи >= 3.2 м)',
    objectClass: 'живое',
    recipe: 'Точёный веретенообразный фюзеляж LatheGeometry + стреловидные крылья-плавники, вильчатый хвост и спинной гребень ExtrudeGeometry (>= 3.2м)',
    material: 'Вершинный окрас 3 биом-слоя (r=0.68) + светящаяся кромка #7FD9A6',
    colorLayers: '#E3C6A8 брюшко + #D89A4A спинка + #6B6055 плавники + #7FD9A6 гребень',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0x6b6055, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Сквозной пролёт, рассыпание стаи при сближении (0 урона)',
    warning: 'Волнообразный полёт над дорогой',
    damageSourceId: '—',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'giant_harvestman',
    nameRu: 'Сенокосец-исполин (силуэт сохранён)',
    objectClass: 'живое',
    recipe: 'Ребристое брюшко LatheGeometry + 3 скошенных панцирных щитка ExtrudeGeometry + InstancedMesh 10 минеральных наростов + точёные 3-слойные ноги и каменные колени LatheGeometry на 8 опорах Дали (проезд под корпусом)',
    material: 'Вершинная кость/охра/терракота/хитин (r=0.78) + тонкие сухожильные кольца #7FD9A6 (r=0.58)',
    colorLayers: '#E3C6A8 панцирь + #D89A4A охра + #C1603F щитки + #2A2622 суставы + #7FD9A6 сухожилия',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0xc1603f, 0x2a2622, 0x7fd9a6],
    roughness: 0.78,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдые 8 ножных опор (под туловищем свободный проезд)',
    warning: 'Виден за >= 500м, шагает в сторону от трассы',
    damageSourceId: 'big_animal',
    status: 'норма+',
    upgradedInV56: true,
    failCount: 3,
    frozen: true,
    freezeReason: 'сенокосец: цвет',
  },
  {
    id: 'stilt_strider',
    nameRu: 'Штангомер-хищник',
    objectClass: 'живое',
    recipe: 'Скульптурное туловище LatheGeometry + седло и гребень ExtrudeGeometry + 4 ходули LatheGeometry с коленными шпорами 12м',
    material: 'Терракота-кость (r=0.74, vertexColors) + #2A2622 суставы + сухожилия #7FD9A6',
    colorLayers: '#C1603F корпус + #E3C6A8 голень + #2A2622 бедро + #7FD9A6 гребень и сухожилия',
    paletteHexes: [0xc1603f, 0xe3c6a8, 0x2a2622, 0x7fd9a6],
    roughness: 0.74,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Рывок ходулями по игроку',
    warning: '2.0 с замах и наклон корпуса + радиопредупреждение',
    damageSourceId: 'stilt_strider',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'fauna_herd_stilt',
    nameRu: 'Стадо ходульных зверей',
    objectClass: 'живое',
    recipe: 'Точёное веретенообразное туловище LatheGeometry + клюв и спинной парус ExtrudeGeometry + 4 конические ходули (>= 9.6м)',
    material: 'Матовый слоистый хитин и песок (r=0.76, vertexColors)',
    colorLayers: '#E3C6A8 парус + #D89A4A корпус + #2A2622 нижние ходули',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0x2a2622],
    roughness: 0.76,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдое препятствие при пересечении курса',
    warning: 'Паническое бегство / пылевой след за горизонтом',
    damageSourceId: 'big_animal',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'sand_jumper',
    nameRu: 'Песчаный прыгун',
    objectClass: 'живое',
    recipe: 'Скульптурное брюшко LatheGeometry + фасочные надкрылья и спинной гребень ExtrudeGeometry + катапультные бёдра/голени LatheGeometry + #7FD9A6 воронка',
    material: 'Охристо-костяная броня (r=0.74, vertexColors) + тёмные сочленения #2A2622 + #7FD9A6 воронка',
    colorLayers: '#2A2622 голени + #D89A4A панцирь + #E3C6A8 брюшко + #7FD9A6 воронка',
    paletteHexes: [0x2a2622, 0xd89a4a, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.74,
    metalness: 0.1,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Прыжок в точку перехвата',
    warning: '2.0 с вращающаяся #7FD9A6 песчаная воронка впереди',
    damageSourceId: 'sand_jumper',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'reaper_swarm',
    nameRu: 'Рой жнецов',
    objectClass: 'живое',
    recipe: 'Веретенообразный корпус LatheGeometry + 2 изогнутых серповидных крыла-лезвия ExtrudeGeometry со скосами + кромка Шёпота и спинной киль',
    material: 'Матовый многослойный хитин: #2A2622 корпус + #D89A4A/#C1603F крылья + #7FD9A6 режущая кромка (r=0.68)',
    colorLayers: '#2A2622 корпус + #C1603F торакс + #D89A4A крылья + #7FD9A6 кромка',
    paletteHexes: [0x2a2622, 0xc1603f, 0xd89a4a, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.18,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Вращающийся рой по ветру',
    warning: 'Громкое стрекотание и радар-тревога за 3-5с',
    damageSourceId: 'reaper_swarm',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'bone_herder',
    nameRu: 'Костяной пастух',
    objectClass: 'живое',
    recipe: 'Точёный торс и вытянутый череп LatheGeometry + 3 спинных рёбра и полумесячные рога ExtrudeGeometry + 4 ходули LatheGeometry с коленным изломом',
    material: 'Терракотово-костяной хитин (r=0.76, vertexColors) + полумесячные рога Шёпота #7FD9A6 (r=0.6)',
    colorLayers: '#2A2622 опора + #C1603F панцирь + #E3C6A8 кость + #7FD9A6 рога',
    paletteHexes: [0x2a2622, 0xc1603f, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.76,
    metalness: 0.1,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Выпад рогами при блокировании коридора',
    warning: '2.0 с ложный выпад и приседание',
    damageSourceId: 'bone_herder',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'predator_duel',
    nameRu: 'Дуэлянты-хищники (конечная погоня)',
    objectClass: 'живое',
    recipe: 'Скульптурный перехваченный торакс и череп богомола LatheGeometry + гребень, косые передние клешни-серпы и шпоры колен ExtrudeGeometry + 4 двухсуставных ходули LatheGeometry',
    material: 'Вершинно-слоистый терракотово-охристый хитин (r=0.66) + нервный гребень и шпоры #7FD9A6',
    colorLayers: '#882914 броня + #D89A4A лапы + #2A2622 панцирь + #7FD9A6 гребень',
    paletteHexes: [0x882914, 0xd89a4a, 0x2a2622, 0x7fd9a6],
    roughness: 0.66,
    metalness: 0.16,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Преследование с заходом во фланг (макс 30с / 500м / КД 120с)',
    warning: '2.0 с рёв + выход в передний фланг',
    damageSourceId: 'predator_duel',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'sky_predator',
    nameRu: 'Небесный хищник (ската-манта)',
    objectClass: 'живое',
    recipe: 'Скульптурный фюзеляж LatheGeometry, головные рога и хлыст-хвост TubeGeometry, шарнирные зазубренные крылья ExtrudeGeometry с прожилкой #7FD9A6 + тень пикирования',
    material: 'Тёмный каменно-бордовый хитин (r=0.68) + сиренево-сланцевые крылья + кромка #7FD9A6',
    colorLayers: '#26211F корпус + #9C8FA8 крылья + #D89A4A кромка + #7FD9A6 кончики',
    paletteHexes: [0x26211f, 0x8c4a32, 0x9c8fa8, 0xd89a4a, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Воздушный удар с отбросом в сторону',
    warning: '2.0 с кружение спереди + 2.6 с растущая чёрная тень на грунте',
    damageSourceId: 'sky_predator',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'tumbleweed_whisper',
    nameRu: 'Перекати-Шёпот',
    objectClass: 'живое',
    recipe: 'Ребристый споровый плод LatheGeometry + 6 переплетённых сферически-гармонических лоз TubeGeometry + 14 скошенных шипов ExtrudeGeometry',
    material: 'Сухая лоза-соль с вершинным градиентом #8C735B/#E3C6A8 + споровая сердцевина и острия шипов #7FD9A6 (r=0.84)',
    colorLayers: '#8C735B сухостой + #E3C6A8 соляной налёт + #7FD9A6 сердцевина',
    paletteHexes: [0x8c735b, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.84,
    metalness: 0.06,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '-5 прочности, -1 ступень скорости',
    warning: 'Приближающееся перекати-поле + радар',
    damageSourceId: 'tumbleweed_whisper',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'stone_mimic',
    nameRu: 'Каменный мимик',
    objectClass: 'живое',
    recipe: 'Скульптурные 3-ярусные створки песчаника (ExtrudeGeometry) + вены сцепки (TubeGeometry) + сифон пасти (LatheGeometry) и 8 загнутых клыков #7FD9A6',
    material: 'Слоистый песчаник 3-layer vertexColors (r=0.88) + внутренняя пасть #7FD9A6 (r=0.56)',
    colorLayers: '#2A2622 цоколь + #C1603F/#D89A4A/#E3C6A8 створка + #7FD9A6 пасть',
    paletteHexes: [0x2a2622, 0xc1603f, 0xd89a4a, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.88,
    metalness: 0.06,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Укус -20 при проезде в упор',
    warning: 'Раскрытие створок и шипение за 60 м',
    damageSourceId: 'stone_mimic',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'weathervane_squid',
    nameRu: 'Флюгер-кальмар (стая)',
    objectClass: 'живое',
    recipe: 'Точёная обтекаемая мантия (LatheGeometry) + боковые паруса и спинной киль-флюгер (ExtrudeGeometry) + 5 волнистых шлейфовых щупалец (TubeGeometry, без ног)',
    material: 'Слоистая хитиновая мантия #2A2622/#E3C6A8/#D89A4A + шлейф #7FD9A6 (r=0.64)',
    colorLayers: '#2A2622 киль + #E3C6A8 мантия + #D89A4A плавники + #7FD9A6 щупальца',
    paletteHexes: [0x2a2622, 0xe3c6a8, 0xd89a4a, 0x7fd9a6],
    roughness: 0.64,
    metalness: 0.08,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Проезд через стаю даёт +5 с подсветки радара',
    warning: 'Светящаяся стая по курсу ветра',
    damageSourceId: '—',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'stone_eater',
    nameRu: 'Камнеед + борозды',
    objectClass: 'живое',
    recipe: 'Низкий полукруглый панцирь 2.35м + гребень #7FD9A6 + след-борозды (0 ног)',
    material: 'Тёмный сланец (r=0.72) + гребень #7FD9A6 + ржавая борозда (r=0.94)',
    colorLayers: '#2A2622 панцирь + #8C4A32 борозда + #7FD9A6 гребень',
    paletteHexes: [0x2a2622, 0x8c4a32, 0x7fd9a6],
    roughness: 0.72,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдый сталкивающий камень-зверь',
    warning: 'Борозда на песке + радар',
    damageSourceId: 'alien_stone_eater',
    status: 'норма',
  },
  {
    id: 'sailer_flock',
    nameRu: 'Парусники-наблюдатели (3 типа, 15–30 м)',
    objectClass: 'живое',
    recipe: '3 архитектуры живых судов (каравелла-купол, двухкорпусный плавун, баржа-падальщик) длиной 15–30 м с парусами #7FD9A6 (0 ног)',
    material: 'Слоистая раковина/терракота (r=0.58) + биом-мембрана + светящиеся паруса #7FD9A6',
    colorLayers: '#E3C6A8 борт + #C1603F остов + #4A7FB5 тент + #7FD9A6 паруса',
    paletteHexes: [0xe3c6a8, 0xc1603f, 0x4a7fb5, 0x7fd9a6],
    roughness: 0.58,
    metalness: 0.08,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Мягкое сложение парусов и краткое замедление без урона; 2–3 корабля в кадре',
    warning: 'Флотилия 15–30 м парусников над коркой и на горизонте',
    damageSourceId: '—',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'earth_whale',
    nameRu: 'Земляной кит (подкорковый гребень)',
    objectClass: 'живое',
    recipe: 'Подземная соляная спина + гребень #7FD9A6 вдоль соляной корки',
    material: 'Базальт + солевой гребень #7FD9A6 (r=0.82)',
    colorLayers: '#1B2128 спина + #B7AEA4 корка + #7FD9A6 гребень',
    paletteHexes: [0x1b2128, 0xb7aea4, 0x7fd9a6],
    roughness: 0.82,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Визуальное событие (не таранный барьер)',
    warning: 'Медленно идущий вал сбоку от трассы',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'bitumen_herbivore',
    nameRu: 'Вязнущий травоядный в битуме',
    objectClass: 'живое',
    recipe: 'Туловище + вытянутая шея + голова в озере битума',
    material: 'Матовая тёмная кожа с соляным налетом (r=0.76)',
    colorLayers: '#3B3532 туловище + #B7AEA4 шея + #0B0B0E озеро',
    paletteHexes: [0x3b3532, 0xb7aea4, 0x0b0b0e],
    roughness: 0.76,
    metalness: 0.1,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Часть декора битумного озера',
    warning: 'Силуэт над битумом',
    damageSourceId: 'bitumen_lake',
    status: 'норма',
  },

  // === НЕЖИВОЕ ЧУЖОЕ (Whisper Phenomena & Relics — v6.2: 0 левитирующих колец) ===
  {
    id: 'alien_monolith',
    nameRu: 'Косой базальтовый монолит',
    objectClass: 'неживое чужое',
    recipe: 'Немебельный скошенный базальтовый клин + косые жилы #7FD9A6',
    material: 'Тёмный базальт (r=0.68) + #7FD9A6 разлом + каменная пыль',
    colorLayers: '#1B2128 базальт + #6B6055 срез + #7FD9A6 жилы',
    paletteHexes: [0x1b2128, 0x6b6055, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.18,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдый монолитный коллайдер',
    warning: 'Силуэт у трассы с пульсом Шёпота',
    damageSourceId: 'monolith',
    status: 'норма',
  },
  {
    id: 'whisper_needle',
    nameRu: 'Скопление игл Шёпота',
    objectClass: 'неживое чужое',
    recipe: 'Пучок наклонных 5-гранных призм (без Octahedron)',
    material: 'Кристаллы Шёпота на тёмной базальтовой подошве',
    colorLayers: '#1E8F83 тело + #7FD9A6 вершины + #2A2622 основа',
    paletteHexes: [0x1e8f83, 0x7fd9a6, 0x2a2622],
    roughness: 0.42,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдый кристаллический барьер',
    warning: 'Изумрудно-бирюзовый пучок впереди',
    damageSourceId: 'whisper_needle',
    status: 'норма',
  },
  {
    id: 'salt_geoglyph',
    nameRu: 'Соляной геоглиф',
    objectClass: 'неживое чужое',
    recipe: 'Шейдерный узор спирали/креста прямо на корке террейна',
    material: 'Процедурный террейн-шейдер с #7FD9A6 бороздами',
    colorLayers: '#F2EFE6 соль + #A9B4BE тень + #7FD9A6 борозда',
    paletteHexes: [0xf2efe6, 0xa9b4be, 0x7fd9a6],
    roughness: 0.92,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Проездная поверхность земли',
    warning: 'Крупный рисунок под кораблём',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'alien_artifact',
    nameRu: 'Собираемый артефакт Шёпота',
    objectClass: 'неживое чужое',
    recipe: '6-гранное ядро + вращающийся ореол',
    material: 'Матово-металлическая оправа + свечение #7FD9A6',
    colorLayers: '#2A2622 оправа + #E8A33D кольцо + #7FD9A6 ядро',
    paletteHexes: [0x2a2622, 0xe8a33d, 0x7fd9a6],
    roughness: 0.42,
    metalness: 0.25,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Подбор в радиусе 8м -> +Доза +Флюксит',
    warning: 'Метка на миникарте + яркое свечение',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'crashed_ship',
    nameRu: 'Крушение корабля-исполина',
    objectClass: 'неживое чужое',
    recipe: '2 расколотые половины фюзеляжа + наклонный киль + рёбра + реактор #7FD9A6',
    material: 'Ржавый металл (r=0.58) + терракота + страты + реактор #7FD9A6',
    colorLayers: '#8C4A32 обшивка + #C1603F шпангоуты + #7FD9A6 реактор',
    paletteHexes: [0x8c4a32, 0xc1603f, 0x7fd9a6],
    roughness: 0.58,
    metalness: 0.36,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Многосегментный твёрдый корпус остова',
    warning: 'Масштабный ориентир горизонта',
    damageSourceId: 'crashed_ship',
    status: 'норма',
  },
  {
    id: 'thread_colony',
    nameRu: 'Колония нитей Шёпота',
    objectClass: 'неживое чужое',
    recipe: '5 спиральных завитков усиков по 3 сегмента из тёмного корневища',
    material: 'Вершинно-слоистый материал: тёмный корень + песчаник + #7FD9A6 кончики (r=0.68)',
    colorLayers: '#2A2622 корень + #E3C6A8 стебель + #7FD9A6 кончики',
    paletteHexes: [0x2a2622, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.08,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Подбираемые частицы (+alienParts)',
    warning: 'Зеленоватая спираль у обочины',
    damageSourceId: '—',
    status: 'норма',
    upgradedInV56: true,
  },

  // === РЕЛЬЕФ И ПРИРОДНЫЕ МАССИВЫ ===
  {
    id: 'outcrop',
    nameRu: 'Слоистый скальный выход (ЭТАЛОН)',
    objectClass: 'рельеф',
    recipe: 'Скульптурные наклонные плиты и слоистые уступы без ровных кубов',
    material: 'Матовая выветренная порода (r=0.90) + тёмные прожилки + осыпь',
    colorLayers: '#D1C7B8 камень + #6B6055 прожилки + #E3C6A8 осыпь',
    paletteHexes: [0xd1c7b8, 0x6b6055, 0xe3c6a8],
    roughness: 0.9,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдый придорожный валун/выступ',
    warning: 'Чёткий слоистый силуэт на пути',
    damageSourceId: 'outcrop',
    status: 'эталон',
  },
  {
    id: 'toros',
    nameRu: 'Соляной торос',
    objectClass: 'рельеф',
    recipe: 'Скопление скошенных соляных глыб с тёмными теневыми пазами',
    material: 'Матовая соль (r=0.88) + серо-синие швы',
    colorLayers: '#F2EFE6 соль + #A9B4BE швы + #2A2622 трещина',
    paletteHexes: [0xf2efe6, 0xa9b4be, 0x2a2622],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдое препятствие на обочине/в створе',
    warning: 'Бело-соляной зубец перед глазами',
    damageSourceId: 'toros',
    status: 'норма',
  },
  {
    id: 'giant_toros',
    nameRu: 'Исполинский торос (ориентир)',
    objectClass: 'рельеф',
    recipe: 'Монументальный 30-120м соляной массив с базальными контрфорсами',
    material: 'Матовая соль + холодный теневой сланец (r=0.88)',
    colorLayers: '#F2EFE6 пики + #A9B4BE сколы + #B7AEA4 осыпь',
    paletteHexes: [0xf2efe6, 0xa9b4be, 0xb7aea4],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Полный коллайдер основания (вынесен за пределы трассы)',
    warning: 'Ориентир горизонта',
    damageSourceId: 'giant_toros',
    status: 'норма',
  },
  {
    id: 'mesa',
    nameRu: 'Столовая гора Аризоны',
    objectClass: 'рельеф',
    recipe: '5-ярусный массив со ступенчатыми террасами, контрфорсами и посаженным в грунт основанием',
    material: 'Аризонские осадочные пласты (r=0.88, терракота/охра/крем/лаванда/пепел)',
    colorLayers: '#C1603F терракота + #D89A4A охра + #E3C6A8 крем + #B7AEA4 осыпь',
    paletteHexes: [0xc1603f, 0xd89a4a, 0xe3c6a8, 0xb7aea4],
    roughness: 0.88,
    metalness: 0.03,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Полный радиус основания + проверка зазора от сплайна/ворот',
    warning: 'Масштабная гора 70-780 м',
    damageSourceId: 'mesa',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'hoodoo',
    nameRu: 'Худу-колонна',
    objectClass: 'рельеф',
    recipe: 'Ветро-выточенный грибовидный столб со шляпкой и шлейфом осыпи',
    material: 'Слоистая охра и розовый песчаник (r=0.88)',
    colorLayers: '#D89A4A шея + #C1603F шляпка + #E3C6A8 осыпь',
    paletteHexes: [0xd89a4a, 0xc1603f, 0xe3c6a8],
    roughness: 0.88,
    metalness: 0.03,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Полный радиус основания',
    warning: 'Силуэтный маяк в каньоне',
    damageSourceId: 'hoodoo',
    status: 'норма',
  },
  {
    id: 'canyon_arch',
    nameRu: 'Скальная арка каньона',
    objectClass: 'рельеф',
    recipe: '2 наклонных устоя с осыпью + свод + кристаллы #7FD9A6 под сводом',
    material: 'Слоистый песчаник Аризоны (r=0.88) + акценты Шёпота',
    colorLayers: '#C1603F устои + #B7AEA4 осыпь + #7FD9A6 кристаллы',
    paletteHexes: [0xc1603f, 0xb7aea4, 0x7fd9a6],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '2 твёрдых коллайдера опор (под аркой проезд)',
    warning: 'Природные ворота у края маршрута',
    damageSourceId: 'canyon_arch_pier',
    status: 'норма',
  },
  {
    id: 'salt_dome',
    nameRu: 'Соляной купол-колосс',
    objectClass: 'рельеф',
    recipe: '4-ярусный карстовый купол с короной и посаженной в грунт юбкой-осыпью',
    material: 'Матовая соль и карстовые тени (r=0.88)',
    colorLayers: '#F2EFE6 купол + #A9B4BE пазы + #B7AEA4 осыпь',
    paletteHexes: [0xf2efe6, 0xa9b4be, 0xb7aea4],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Полный радиус юбки + вынос за пределы трассы и ворот',
    warning: 'Колосс горизонта 75-780 м',
    damageSourceId: 'salt_dome',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'yardang',
    nameRu: 'Каменный ветровой гребень / ярданг (10–30 м × 100–400 м)',
    objectClass: 'рельеф',
    recipe: 'Крупный ветро-обточенный гребень (младший брат колоссов): высота 10–30 м, длина 100–400 м, пропорция < 15',
    material: 'Аризонские страты и выдутые рёбра (r=0.88)',
    colorLayers: '#C1603F гребень + #D89A4A склон + #B7AEA4 подножие',
    paletteHexes: [0xc1603f, 0xd89a4a, 0xb7aea4],
    roughness: 0.88,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Многосферный хребтовый коллайдер (0 проездов сквозь)',
    warning: 'Длинный каменный вал 10–30 м по ветру',
    damageSourceId: 'yardang',
    status: 'норма+',
  },
  {
    id: 'barchan_dune_belt',
    nameRu: 'Пояс барханов (объёмный рельеф 3–8 м, юбка 5–10 м)',
    objectClass: 'рельеф',
    recipe: 'Истинная адаптивная деформация грунта (шаг 2.5 м, 3–6 валов/пояс, 0 отдельных меш-декалей): серпы 3.6–7.6 м (≥ 2.5 кораблей) с рогами по ветру, наветренный ≤ 15°, подветренный склон 30–40°, тень от солнца и юбка 5–10 м',
    material: 'Матовый сыпучий светлый песок/соль светлее фона (r=0.90) с 3D-рябью, огибающей склоны, направленной тенью осыпа и кромкой Шёпота #7FD9A6; 0 камня и 0 плоских нашлёпок',
    colorLayers: '#FAF7EE светлый гребень + #F4DFC4 наветренная рябь + #C9BFAE подветренная тень + #7FD9A6 дуга кромки',
    paletteHexes: [0xfaf7ee, 0xf4dfc4, 0xc9bfae, 0x7fd9a6],
    roughness: 0.9,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Прямая деформация террейна + сплошной треугольник поверхности (100/100 точек)',
    warning: 'Масштабный объёмный бархан 3–8 м; заезд на гребень и планирующий прыжок +3–5 м / 2–4 с',
    damageSourceId: '—',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'ravine_wash',
    nameRu: 'Балка-промоина с языками (глубина 5–8.5 м, ширина 22–38 м, длина ≥ 200 м)',
    objectClass: 'рельеф',
    recipe: 'Крупная террейновая промоина 22–38 м × ≥200 м с пологими съездами-языками и очагами Шёпота на дне',
    material: 'Затемнение террейн-вершин в русле + боковые коллайдеры крутых бровок',
    colorLayers: '#6B6055 дно + #B7AEA4 склон + #E3C6A8 язык',
    paletteHexes: [0x6b6055, 0xb7aea4, 0xe3c6a8],
    roughness: 0.92,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдые бровки вне пологих языков, плотные пятна Шёпота на дне',
    warning: 'Протяжённая балка 200+ м вдоль трассы',
    damageSourceId: 'ravine_lip',
    status: 'норма+',
  },
  {
    id: 'deep_ravine',
    nameRu: 'Глубокая балка-разлом (глубина 8.5–12 м, ширина 24–48 м, длина ≥ 200 м)',
    objectClass: 'рельеф',
    recipe: 'Масштабный провал 8.5–12 м × 24–48 м × ≥200 м в террейне + скальные бровки и пятна Шёпота на дне',
    material: 'Тёмный базальт бровок (r=0.94) + тень балки',
    colorLayers: '#1E1917 бровка + #6B6055 стена + #2A2622 дно',
    paletteHexes: [0x1e1917, 0x6b6055, 0x2a2622],
    roughness: 0.94,
    metalness: 0.04,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Штраф падения при падении на дно вне прыжка/языка',
    warning: 'Крупная балка впереди',
    damageSourceId: 'deep_ravine_fall',
    status: 'норма+',
  },
  {
    id: 'quicksand_patch',
    nameRu: 'Зыбучие пески',
    objectClass: 'рельеф',
    recipe: 'Шейдерный вихревой круг 20-60 м + обод #7FD9A6',
    material: 'Анимированный зыбучий шейдер + тёмная грязь + кромка #7FD9A6',
    colorLayers: '#1C1712 центр + #3D3629 рябь + #7FD9A6 каёмка',
    paletteHexes: [0x1c1712, 0x3d3629, 0x7fd9a6],
    roughness: 0.78,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Плавное проваливание и замедление на песке',
    warning: 'Метка на миникарте + светящееся кольцо',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'bitumen_lake',
    nameRu: 'Битумное озеро',
    objectClass: 'рельеф',
    recipe: 'Зеркальный битумный диск + земляной борт + вязнущий травоядный',
    material: 'Вязкий битум (r=0.14 оправданная жидкая смола) + земляной обод (r=0.92)',
    colorLayers: '#0B0B0E битум + #2D241C борт + #3B3532 зверь',
    paletteHexes: [0x0b0b0e, 0x2d241c, 0x3b3532],
    roughness: 0.52,
    metalness: 0.2,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Сильное торможение + разъедание корпуса',
    warning: 'Метка на миникарте + блеск смолы',
    damageSourceId: 'bitumen_lake',
    status: 'норма',
  },
  {
    id: 'salt_flowers',
    nameRu: 'Соляные цветы (сминаемые)',
    objectClass: 'рельеф',
    recipe: 'Низкие розетки кристаллов у обочины',
    material: 'Соль + бирюзовый центр Шёпота (r=0.72)',
    colorLayers: '#F2EFE6 лепестки + #E3C6A8 чаша + #1E8F83 сердцевина',
    paletteHexes: [0xf2efe6, 0xe3c6a8, 0x1e8f83],
    roughness: 0.72,
    metalness: 0.05,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Сминаются без урона со звуком хруста',
    warning: 'Декор кромки трассы',
    damageSourceId: '—',
    status: 'норма',
  },

  // === КОНСТРУКЦИИ И ОБЪЕКТЫ ТРАССЫ ===
  {
    id: 'gate_arch',
    nameRu: 'Створ-арка ворот (60 м)',
    objectClass: 'конструкция',
    recipe: '2 каменных устоя + железные башмаки + 6-сегментная ферма + 7 вымпелов + маяки',
    material: 'Страты Аризоны (r=0.88) + бронза/железо (r=0.52) + ткань вымпелов (r=0.56)',
    colorLayers: '#C1603F устои + #6B4432 перемычка + #D89A4A/#7FD9A6 вымпелы + маяки',
    paletteHexes: [0xc1603f, 0x6b4432, 0xd89a4a, 0x7fd9a6],
    roughness: 0.65,
    metalness: 0.25,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '2 твёрдых коллайдера устоев (створ 60 м свободен)',
    warning: 'Высокие янтарные/бирюзовые маяки + компас ворот',
    damageSourceId: 'gate_pier',
    status: 'норма',
  },
  {
    id: 'waypost',
    nameRu: 'Путевой веховой столб',
    objectClass: 'конструкция',
    recipe: 'Стойка + косые указательные пластины',
    material: 'Тёмное железо (r=0.62) + янтарные флюгеры (r=0.58) + соль базы',
    colorLayers: '#2A2622 стойка + #E8A33D лопасти + #F2EFE6 башмак',
    paletteHexes: [0x2a2622, 0xe8a33d, 0xf2efe6],
    roughness: 0.62,
    metalness: 0.24,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Тонкий твёрдый столбик обочины',
    warning: 'Яркая янтарная отметка края трассы',
    damageSourceId: 'waypost',
    status: 'норма',
  },
  {
    id: 'mine_skeleton',
    nameRu: 'Руина старого рудника',
    objectClass: 'конструкция',
    recipe: 'Выветренный песчаниковый устой, опрокинутые рудные лотки ExtrudeGeometry и расколотый барабан лебёдки в заносах соли',
    material: 'Ржавое железо #8C4A32 (r=0.62) + песчаник #E3C6A8/#D89A4A (r=0.84)',
    colorLayers: '#8C4A32 ржавые рёбра + #2A2622 сколы + #E3C6A8/#D89A4A размытый цоколь',
    paletteHexes: [0x8c4a32, 0x2a2622, 0xe3c6a8, 0xd89a4a],
    roughness: 0.72,
    metalness: 0.28,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдые развалины рудника у обочины',
    warning: 'Силуэтный техно-ориентир',
    damageSourceId: 'mine_skeleton',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'salt_sculpture',
    nameRu: 'Соляная скульптура',
    objectClass: 'конструкция',
    recipe: 'Вырезанная витая соляная стела с вкраплениями Шёпота',
    material: 'Соляная корка (r=0.84) + тени + жилки Шёпота',
    colorLayers: '#F2EFE6 соль + #A9B4BE вырезы + #1E8F83 жилки',
    paletteHexes: [0xf2efe6, 0xa9b4be, 0x1e8f83],
    roughness: 0.78,
    metalness: 0.06,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдый объект обочины',
    warning: 'Контрастная вертикальная стела',
    damageSourceId: 'salt_sculpture',
    status: 'норма',
  },
  {
    id: 'race_wreckage',
    nameRu: 'Обломок прошлых гонок',
    objectClass: 'конструкция',
    recipe: 'Полузасыпанный корпус разбитого скифа',
    material: 'Ржавая сталь (r=0.56) + горелый остов + песок',
    colorLayers: '#8C4A32 корпус + #2A2622 рама + #D1C7B8 занос',
    paletteHexes: [0x8c4a32, 0x2a2622, 0xd1c7b8],
    roughness: 0.62,
    metalness: 0.32,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Твёрдое препятствие (перепрыгиваемое)',
    warning: 'Занесённый остов на обочине',
    damageSourceId: 'race_wreckage',
    status: 'норма',
  },
  {
    id: 'memory_beacon',
    nameRu: 'Маяк памяти',
    objectClass: 'конструкция',
    recipe: 'Опора + вращающийся кристалл памяти',
    material: 'Металл оправы + кристалл бирюзового Шёпота',
    colorLayers: '#2A2622 оправа + #7FD9A6 основа + #4A7FB5 кристалл',
    paletteHexes: [0x2a2622, 0x7fd9a6, 0x4a7fb5],
    roughness: 0.56,
    metalness: 0.24,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Подбираемый коллектибл (+репутация, +флюксит)',
    warning: 'Сигнал на миникарте и радио',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'radiation_patch',
    nameRu: 'Аномальное пятно дозы',
    objectClass: 'конструкция',
    recipe: 'Плоский светящийся диск-пятно на грунте',
    material: 'Полупрозрачный контур Шёпота на поверхности',
    colorLayers: '#4A7FB5 ореол + #7FD9A6 кольцо + #E3C6A8 центр',
    paletteHexes: [0x4a7fb5, 0x7fd9a6, 0xe3c6a8],
    roughness: 0.7,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Ускоренное накопление Дозы и мутаций',
    warning: 'Метка и пульсация на трассе',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'resonance_vent',
    nameRu: 'Резонансный геотермальный поток',
    objectClass: 'конструкция',
    recipe: 'Подземное сопло и струя восходящего потока',
    material: 'Каменная чаша + поток Шёпота',
    colorLayers: '#6B6055 сопло + #7FD9A6 струя + #E3C6A8 кант',
    paletteHexes: [0x6b6055, 0x7fd9a6, 0xe3c6a8],
    roughness: 0.72,
    metalness: 0.05,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Подброс и ускорение при наезде',
    warning: 'Вертикальное свечение потока',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'repair_pad',
    nameRu: 'Ремонтная площадка развилки',
    objectClass: 'конструкция',
    recipe: 'Платформа техобслуживания на боковом объезде (развилка)',
    material: 'Металлический настил + охристо-мятная разметка',
    colorLayers: '#2A2622 плита + #7FD9A6 индикатор + #D89A4A кромка',
    paletteHexes: [0x2a2622, 0x7fd9a6, 0xd89a4a],
    roughness: 0.58,
    metalness: 0.3,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Полная починка систем и +прочность на объездном рукаве',
    warning: 'Отметка на миникарте и в радиоэфире',
    damageSourceId: '—',
    status: 'норма',
  },

  // === ЭФФЕКТЫ И АТМОСФЕРА ===
  {
    id: 'salt_whirlwind',
    nameRu: 'Соляной смерч',
    objectClass: 'эффект',
    recipe: '2 концентрических конуса вихря (шейдер) + вращающееся кольцо обломков',
    material: 'Прозрачный вихревой шейдер в тон биома',
    colorLayers: '#F2EFE6 пыль + #D89A4A песок + #7FD9A6 вкрапления',
    paletteHexes: [0xf2efe6, 0xd89a4a, 0x7fd9a6],
    roughness: 0.9,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Закручивает и отбрасывает корабль',
    warning: 'Радар-метка + нарастающий вой ветра',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'cloud_shadow',
    nameRu: 'Тени облаков',
    objectClass: 'эффект',
    recipe: 'Шейдерное пятно на земле, скользящее по ветру',
    material: 'Террейн-шейдер (uCloudShadows)',
    colorLayers: '#6B6055 тень + #D1C7B8 полутень + #F2EFE6 свет',
    paletteHexes: [0x6b6055, 0xd1c7b8, 0xf2efe6],
    roughness: 0.92,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Визуальный эффект глубины масштаба',
    warning: 'Медленно плывущая тень',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'sky_whale',
    nameRu: 'Небесный корабль-кит',
    objectClass: 'эффект',
    recipe: 'Дальний парящий остов кита-баржи высоко в атмосфере',
    material: 'Состаренная обшивка + солевой налёт + огни',
    colorLayers: '#8C4A32 корпус + #B7AEA4 киль + #4A7FB5 огни',
    paletteHexes: [0x8c4a32, 0xb7aea4, 0x4a7fb5],
    roughness: 0.72,
    metalness: 0.2,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Дальний небесный антураж',
    warning: 'Движение по орбите в небе',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'weather_front',
    nameRu: 'Пыльный/ионный фронт погоды',
    objectClass: 'эффект',
    recipe: 'Широкая зона штормовой взвеси',
    material: 'Объёмный полупрозрачный купол фронта',
    colorLayers: '#D89A4A буря + #9C8FA8 дымка + #4A7FB5 разряды',
    paletteHexes: [0xd89a4a, 0x9c8fa8, 0x4a7fb5],
    roughness: 0.88,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Турбулентность руля и видимости',
    warning: 'Оранжевый круг на миникарте + предупреждение',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'exhaust_dust_fx',
    nameRu: 'Пылевой шлейф и выхлоп',
    objectClass: 'эффект',
    recipe: 'Объединённый пул частиц (InstancedMesh)',
    material: 'Цвет биома/пыли/искр без GC-аллокаций',
    colorLayers: '#E3C6A8 пыль + #D89A4A искры + #7FD9A6 форсаж',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0x7fd9a6],
    roughness: 0.86,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Чистый визуальный эффект',
    warning: '—',
    damageSourceId: '—',
    status: 'норма',
  },

  // === ИНТЕРФЕЙС И ТРАНСПОРТ ===
  {
    id: 'ship_hull_morph',
    nameRu: 'Корабли и морф-модули мутаций',
    objectClass: 'конструкция',
    recipe: '3D-фюзеляж гоночного скифа + InstancedMesh заклёпок обшивки и воздухозаборных рёбер + скошенные ExtrudeGeometry модули мутаций 1.2x-2.0x (парус, хромофоры, дуговые рем-щитки и др.)',
    material: 'Матовая броня + металлические трубы + светящийся реактор и модули мутаций',
    colorLayers: '#8C4A32/#C1603F корпус + #2A2622 рама + #4A7FB5/#7FD9A6 мутации',
    paletteHexes: [0x8c4a32, 0x2a2622, 0x4a7fb5],
    roughness: 0.56,
    metalness: 0.34,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Радиус корабля + безусловная опора y >= groundY + 0.85',
    warning: 'Активная способность [E] Форсаж + иконки мутаций',
    damageSourceId: 'rival_ram',
    status: 'норма+',
    upgradedInV56: true,
  },
  {
    id: 'hud_speedometer',
    nameRu: 'Спидометр (0-8 ступеней) и дозиметр',
    objectClass: 'интерфейс',
    recipe: 'Угловой блок справа внизу + шкала дозы + дистанция этапа',
    material: 'Полупрозрачная панель (без blur)',
    colorLayers: '#FBBF24 скорость + #2DD4BF доза + #0F172A фон',
    paletteHexes: [0xfbbf24, 0x2dd4bf, 0x0f172a],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: 'Числовой и шкальный отклик',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'hud_minimap',
    nameRu: 'Миникарта трассы, оврагов и угроз',
    objectClass: 'интерфейс',
    recipe: 'SVG/Canvas-проекция маршрута, ворот, развилки и радара',
    material: 'Окантованная карта без перекрытия центра',
    colorLayers: '#FBBF24 маршрут + #F97316 разломы + #2DD4BF маяки',
    paletteHexes: [0xfbbf24, 0xf97316, 0x2dd4bf],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: 'Пульсация радара за 3-5с до угрозы',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'hud_mutations_bar',
    nameRu: 'Панель активных мутаций и [E] Форсажа',
    objectClass: 'интерфейс',
    recipe: 'Постоянная панель значков мутаций (без скрытия) + кулдаун Форсажа [E]',
    material: 'Цветные эмблемы категорий с подсказкой способности и цифр',
    colorLayers: '#7FD9A6 дары + #D89A4A дикие + #4A7FB5 форсаж',
    paletteHexes: [0x7fd9a6, 0xd89a4a, 0x4a7fb5],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: 'Не исчезает во время заезда, показывает числовой бонус и таймер',
    damageSourceId: '—',
    status: 'норма',
    upgradedInV56: true,
  },
  {
    id: 'hud_radio_strip',
    nameRu: 'Радиоэфир и предупреждения о врагах',
    objectClass: 'интерфейс',
    recipe: 'Верхняя полоса диалогов (Котыл/Мерцающий) + иконка направления угрозы',
    material: 'Тёмная плашка с цветным портретом',
    colorLayers: '#E8A33D рамка + #2DD4BF эфир + #F97316 угроза',
    paletteHexes: [0xe8a33d, 0x2dd4bf, 0xf97316],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: 'Синхронизировано с тревогой за 3-5 с',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'hud_damage_journal',
    nameRu: 'Журнал урона и разбор финиша/крушения',
    objectClass: 'интерфейс',
    recipe: 'Список источников урона + сводка после гонки',
    material: 'Табличный оверлей финиша/крушения',
    colorLayers: '#F87171 урон + #E2E8F0 текст + #0F172A плашка',
    paletteHexes: [0xf87171, 0xe2e8f0, 0x0f172a],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: '—',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'hud_mirrors_skycam',
    nameRu: 'Зеркало заднего вида и камера неба',
    objectClass: 'интерфейс',
    recipe: 'Переключаемые PiP-окна слева внизу (рендер вспомогательных камер)',
    material: 'Вьюпорты с рамкой без размытия',
    colorLayers: '#4A7FB5 небо + #D89A4A тыл + #2A2622 рамка',
    paletteHexes: [0x4a7fb5, 0xd89a4a, 0x2a2622],
    roughness: 0.8,
    metalness: 0.0,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'UI',
    warning: 'Отслеживание хищников в небе и сзади',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'bait_marker',
    nameRu: 'Стучащий маяк-приманка ([B])',
    objectClass: 'конструкция',
    recipe: 'Опорная пята LatheGeometry + 3 стойки + ударный молот-поршень + импульсное кольцо #7FD9A6',
    material: 'Охристый металл (r=0.64) + тёмная сталь #2A2622 (r=0.78) + янтарный боёк #E8A33D',
    colorLayers: '#D89A4A опора + #2A2622 стойки + #E8A33D боёк + #7FD9A6 сейсмокольцо',
    paletteHexes: [0xd89a4a, 0x2a2622, 0xe8a33d, 0x7fd9a6],
    roughness: 0.64,
    metalness: 0.22,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: 'Отводит волну и прорыв песчаного червя от игрока на 15 с (перезарядка 60 с)',
    warning: 'Ритмичный удар каждые 0.7 с + реплика Котила при первом сбросе',
    damageSourceId: '—',
    status: 'норма',
    upgradedInV56: true,
  },
  // === МОДУЛИ МУТАЦИЙ (v5.8: объекты мира из биом-палитры, без торов/спиралей/неона) ===
  {
    id: 'mut_sail_fins',
    mutationId: 'sail_fins',
    nameRu: 'Модуль мутации: Парус-киль',
    objectClass: 'конструкция',
    recipe: 'Двойной скошенный парус-стабилизатор ExtrudeGeometry с верхней кромкой-рулём',
    material: 'Матовый слоистый хитин и соляная обшивка (r=0.64, vertexColors)',
    colorLayers: '#E3C6A8 кромка + #C1603F парус + #D89A4A основа + #7FD9A6 шов',
    paletteHexes: [0xe3c6a8, 0xc1603f, 0xd89a4a, 0x7fd9a6],
    roughness: 0.64,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+3.6 к скорости, +1.0 к разгону',
    warning: 'Габарит 1.85x на хвостовом гребне',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_acid_exhaust',
    mutationId: 'acid_exhaust',
    nameRu: 'Модуль мутации: Кислотные сопла',
    objectClass: 'конструкция',
    recipe: 'Парные сопла LatheGeometry с рифлёными жабрами-экранами ExtrudeGeometry (без голых конусов)',
    material: 'Ржавая сталь (r=0.66) + охра + светящееся ядро выброса #7FD9A6',
    colorLayers: '#8C4A32 кожух + #D89A4A ребра + #2A2622 срез + #7FD9A6 факел',
    paletteHexes: [0x8c4a32, 0xd89a4a, 0x2a2622, 0x7fd9a6],
    roughness: 0.66,
    metalness: 0.24,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+2.2 к разгону, +1.8 к скорости, [E] Выброс',
    warning: 'Парные кормовые реактивные сопла',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_synapse',
    mutationId: 'synapse',
    nameRu: 'Модуль мутации: Синапс-мотор',
    objectClass: 'конструкция',
    recipe: 'Сегментированные спинные нейро-рёбра ExtrudeGeometry + узлы LatheGeometry (без торов и коробок)',
    material: 'Костяной хитин (r=0.62) + терракота + каналы #7FD9A6',
    colorLayers: '#C1603F рёбра + #E3C6A8 гребни + #2A2622 узлы + #7FD9A6 жилы',
    paletteHexes: [0xc1603f, 0xe3c6a8, 0x2a2622, 0x7fd9a6],
    roughness: 0.62,
    metalness: 0.16,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+4.0 к скорости, +6% к управляемости, -1.2с КД [E]',
    warning: 'Хребтовая оплётка вдоль капота',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_sticky_core',
    mutationId: 'sticky_core',
    nameRu: 'Модуль мутации: Крюки-стабилизаторы',
    objectClass: 'конструкция',
    recipe: 'Изогнутые фасочные зацепы-гребни ExtrudeGeometry по бортам опор (без голых конусов)',
    material: 'Охристый хитин (r=0.68) + кость + цепкие прожилки #7FD9A6',
    colorLayers: '#D89A4A лапа + #E3C6A8 фаска + #2A2622 сустав + #7FD9A6 присоски',
    paletteHexes: [0xd89a4a, 0xe3c6a8, 0x2a2622, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+3.2 к разгону, +8% к управляемости',
    warning: 'Бортовые крюки вдоль посадочных лыж',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_holo_decoy',
    mutationId: 'holo_decoy',
    nameRu: 'Модуль мутации: Крыло-двойник',
    objectClass: 'конструкция',
    recipe: 'Выносной скульптурный профиль крыла-обманки ExtrudeGeometry с рёбрами проектора (без wireframe-кубов)',
    material: 'Полупрозрачная лаванда-небо мембрана (r=0.58) + контур #7FD9A6',
    colorLayers: '#4A7FB5 контур + #9C8FA8 дымка + #E3C6A8 ребро + #7FD9A6 проектор',
    paletteHexes: [0x4a7fb5, 0x9c8fa8, 0xe3c6a8, 0x7fd9a6],
    roughness: 0.58,
    metalness: 0.12,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+1.6 к скорости, замедляет врагов на 6с',
    warning: 'Скользящий выносной силуэт сбоку',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_chromophore',
    mutationId: 'chromophore',
    nameRu: 'Модуль мутации: Призма-гребни',
    objectClass: 'конструкция',
    recipe: 'Сдвоенные фасочные крылья-пластины ExtrudeGeometry на спонсонах',
    material: 'Слоистый камень-небо и терракота (r=0.58, vertexColors)',
    colorLayers: '#4A7FB5 крыло + #C1603F кромка + #D89A4A база + #7FD9A6 срез',
    paletteHexes: [0x4a7fb5, 0xc1603f, 0xd89a4a, 0x7fd9a6],
    roughness: 0.58,
    metalness: 0.18,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+2.8 к скорости, +1.4 к разгону, [E] Призма-форсаж',
    warning: 'Раскрытые боковые аэрокрылья',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_self_repair',
    mutationId: 'self_repair',
    nameRu: 'Модуль мутации: Панцирь самосборки',
    objectClass: 'конструкция',
    recipe: '4 перекрывающихся сводчатых хитиновых щитка ExtrudeGeometry поверх спины корпуса',
    material: 'Матовая охра-кость и терракота (r=0.68) + швы #7FD9A6',
    colorLayers: '#D89A4A щит + #E3C6A8 гребень + #C1603F стык + #7FD9A6 регенерация',
    paletteHexes: [0xd89a4a, 0xe3c6a8, 0xc1603f, 0x7fd9a6],
    roughness: 0.68,
    metalness: 0.16,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+25 к прочности, +1.2 к скорости, [E] лечит +5',
    warning: 'Черепичный верхний панцирь',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_grav_inversion',
    mutationId: 'grav_inversion',
    nameRu: 'Модуль мутации: Гравы-пилоны стабилизации',
    objectClass: 'конструкция',
    recipe: '3 фасочных гравитационных крыла-пилона ExtrudeGeometry и скульптурный спинной гребень со щелями Шёпота (вместо торов-спиралей)',
    material: 'Соляная керамика #E3C6A8 (r=0.62) + сланец #9C8FA8 + охра #D89A4A + щели #7FD9A6',
    colorLayers: '#E3C6A8 керамика + #D89A4A рёбра + #9C8FA8 сланец + #7FD9A6 щели тяги',
    paletteHexes: [0xe3c6a8, 0xd89a4a, 0x9c8fa8, 0x7fd9a6],
    roughness: 0.62,
    metalness: 0.18,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+4.5 к скорости, +1.5 к разгону, +6% к управляемости, [E] Взлёт-рывок',
    warning: 'Парящие над кормой сегментированные грав-лопасти',
    damageSourceId: '—',
    status: 'норма',
  },
  {
    id: 'mut_metal_whisper',
    mutationId: 'metal_whisper',
    nameRu: 'Модуль мутации: Антенна Шёпота',
    objectClass: 'конструкция',
    recipe: 'Фасочные кристаллические пластины-иглы ExtrudeGeometry на соляном воротнике LatheGeometry (без голых конусов)',
    material: 'Корень #2A2622 (r=0.72) + соль #E3C6A8 + кристаллы Шёпота #7FD9A6 (r=0.56)',
    colorLayers: '#2A2622 корень + #E3C6A8 воротник + #4A7FB5 грань + #7FD9A6 кристалл',
    paletteHexes: [0x2a2622, 0xe3c6a8, 0x4a7fb5, 0x7fd9a6],
    roughness: 0.56,
    metalness: 0.14,
    hasStripedCones: false,
    isPlasticGlossy: false,
    isSolidSingleColor: false,
    collision: '+2.2 к скорости, +4% к управляемости, Зов Корня',
    warning: 'Кристаллические лезвия над капотом',
    damageSourceId: '—',
    status: 'норма',
  },
];

const CATALOG_BY_ID = new Map<string, CatalogObjectEntry>(
  GAME_OBJECT_CATALOG.map((entry) => [entry.id, entry]),
);

export function getCatalogEntryById(id: string): CatalogObjectEntry | undefined {
  return CATALOG_BY_ID.get(id);
}

export interface SceneInventoryCount {
  id: string;
  nameRu: string;
  objectClass: ObjectClassRu;
  count: number;
  status: CatalogStatusRu;
}

export function computeSceneInventory(route: GeneratedStageRoute): SceneInventoryCount[] {
  const counts = new Map<string, number>();
  const add = (id: string, qty: number) => {
    counts.set(id, (counts.get(id) ?? 0) + qty);
  };

  add('desert_worm', route.desertWorm ? 1 : 0);
  add('ecology_worm', 1);
  add('wedgewing', route.wedgewings.length);
  add(
    'fish_birds',
    route.birdFlocks.reduce((s, fl) => s + fl.members.length, 0),
  );
  add('giant_harvestman', route.bigAnimals.length);
  add('stilt_strider', route.stiltStriders.length);
  add('fauna_herd_stilt', 12);
  add('sand_jumper', route.sandJumpers.length);
  add(
    'reaper_swarm',
    route.reaperSwarms.reduce((s, sw) => s + sw.members.length, 0),
  );
  add('bone_herder', route.boneHerders.length);
  add('predator_duel', route.predatorDuels.length * 2);
  add('sky_predator', route.skyPredators.length);
  add(
    'tumbleweed_whisper',
    route.tumbleweedFlocks.reduce((s, fl) => s + fl.members.length, 0),
  );
  add('stone_mimic', route.stoneMimics.length);
  add(
    'weathervane_squid',
    route.squidFlocks.reduce((s, fl) => s + fl.members.length, 0),
  );
  add('stone_eater', route.alienLayer.stoneEaters.length);
  add(
    'sailer_flock',
    route.alienLayer.sailerFlocks.reduce((s, fl) => s + fl.members.length, 0),
  );
  add('earth_whale', route.alienLayer.earthWhale ? 1 : 0);
  add(
    'bitumen_herbivore',
    route.bitumenLakes.filter((l) => l.hasTrappedHerbivore).length,
  );

  add('alien_monolith', route.alienLayer.monoliths.length);
  add('whisper_needle', route.alienLayer.whisperNeedles.length);
  add('salt_geoglyph', route.alienLayer.geoglyphs.length);
  add('alien_artifact', route.alienArtifacts.length);
  add('crashed_ship', route.crashedShip ? 1 : 0);
  add('thread_colony', route.alienLayer.threadColonies.length);

  for (const d of route.decor) {
    add(d.kind, 1);
  }
  for (const o of route.obstacles) {
    if (o.kind === 'toros_ridge') add('toros', 1);
    else if (o.kind === 'mesa_outcrop') add('outcrop', 1);
    else if (o.kind === 'salt_sculpture' || o.kind === 'mine_skeleton') add(o.kind, 1);
  }
  for (const l of route.landmarks) {
    add(l.kind, 1);
  }
  for (const h of route.horizonSilhouettes) {
    add(h.kind, 1);
  }
  add('yardang', route.yardangs.length);
  add(
    'barchan_dune_belt',
    route.duneBelts.reduce((s, b) => s + b.dunes.length, 0),
  );
  add('ravine_wash', route.ravines.length);
  add('deep_ravine', route.deepRavines.length);
  add('quicksand_patch', route.quicksandPatches.length);
  add('bitumen_lake', route.bitumenLakes.length);

  add('gate_arch', route.gates.length);
  add('memory_beacon', 6);
  add('radiation_patch', 10);
  add('resonance_vent', 6);
  add('repair_pad', 1);
  add('bait_marker', 1);

  add('salt_whirlwind', 3);
  add('cloud_shadow', 4);
  add('sky_whale', 2);
  add('weather_front', 3);
  add('exhaust_dust_fx', 1);
  add('ship_hull_morph', 4);
  add('hud_speedometer', 1);
  add('hud_minimap', 1);
  add('hud_mutations_bar', 1);
  add('hud_radio_strip', 1);
  add('hud_damage_journal', 1);
  add('hud_mirrors_skycam', 1);

  return GAME_OBJECT_CATALOG.map((entry) => ({
    id: entry.id,
    nameRu: entry.nameRu,
    objectClass: entry.objectClass,
    count: counts.get(entry.id) ?? 0,
    status: entry.status,
  }));
}

export interface CatalogColorAuditResult {
  passed: boolean;
  totalEntries: number;
  upgradedCount: number;
  violations: string[];
}

export interface FailureTrackerState {
  failCounts: Record<string, number>;
  frozenIds: Set<string>;
}

const runtimeFailureCounts: Record<string, number> = {
  giant_harvestman: 3,
};
const runtimeFrozenIds = new Set<string>(['giant_harvestman']);

export function resetCatalogFailureTracker(): void {
  for (const key of Object.keys(runtimeFailureCounts)) {
    delete runtimeFailureCounts[key];
  }
  runtimeFailureCounts.giant_harvestman = 3;
  runtimeFrozenIds.clear();
  runtimeFrozenIds.add('giant_harvestman');
}

export function registerCatalogCheckFailure(id: string, checkName: string): {
  failCount: number;
  frozen: boolean;
  reason: string;
} {
  const next = (runtimeFailureCounts[id] ?? 0) + 1;
  runtimeFailureCounts[id] = next;
  if (next >= FAIL_LIMIT) {
    runtimeFrozenIds.add(id);
  }
  return {
    failCount: next,
    frozen: runtimeFrozenIds.has(id),
    reason: `${id}: ${checkName}`,
  };
}

export function isObjectFrozen(id: string): boolean {
  if (runtimeFrozenIds.has(id)) return true;
  const entry = CATALOG_BY_ID.get(id);
  return Boolean(entry?.frozen || (entry?.failCount ?? 0) >= FAIL_LIMIT);
}

export function canWaveModifyObject(id: string, isExplicitFullRecipeRebuild = false): boolean {
  if (isObjectFrozen(id)) {
    return isExplicitFullRecipeRebuild;
  }
  return true;
}

export function getFrozenObjectsReport(): string[] {
  const out = [...FROZEN];
  for (const id of runtimeFrozenIds) {
    if (id === 'giant_harvestman') continue;
    out.push(`${id}: автозаморозка (${runtimeFailureCounts[id] ?? FAIL_LIMIT}/${FAIL_LIMIT})` as (typeof FROZEN)[number]);
  }
  return out;
}

export function auditBannedConstructionObjects(): {
  passed: boolean;
  violations: string[];
} {
  const violations: string[] = [];
  const bannedTerms = [...BANNED_CONSTRUCTION, 'каркас', 'лесов'];
  for (const entry of GAME_OBJECT_CATALOG) {
    if (entry.objectClass !== 'конструкция' && entry.objectClass !== 'рельеф' && entry.objectClass !== 'неживое чужое') {
      continue;
    }
    const haystack = `${entry.nameRu} ${entry.recipe} ${entry.material} ${entry.colorLayers} ${entry.collision} ${entry.warning}`.toLowerCase();
    for (const term of bannedTerms) {
      const escaped = term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const boundaryRe = new RegExp(`(?:^|[^а-яёa-z0-9])${escaped}(?:$|[^а-яёa-z0-9]|а|ов|ы|у|е|ом)`, 'i');
      if (boundaryRe.test(haystack)) {
        violations.push(`${entry.id}: содержит запрещённый строй-термин "${term}"`);
      }
    }
  }
  return {
    passed: violations.length === 0,
    violations,
  };
}

export interface PaletteColorStopGateResult {
  passed: boolean;
  colorGateActive: boolean;
  mutationModuleGateActive: boolean;
  totalScanned: number;
  failedObjectsCount: number;
  violations: string[];
  frozenObjects: string[];
}

export function runPaletteColorStopGate(
  mutationsCatalog: Record<string, MutationDefinition> = MUTATIONS,
): PaletteColorStopGateResult {
  const violations: string[] = [];
  const failedIds = new Set<string>();

  for (const entry of GAME_OBJECT_CATALOG) {
    if (entry.hasStripedCones) {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: hasStripedCones=true`);
    }
    if (entry.isPlasticGlossy) {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: isPlasticGlossy=true`);
    }
    if (SOLID_COLOR_BAN && entry.isSolidSingleColor) {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: isSolidSingleColor=true violates SOLID_COLOR_BAN`);
    }
    if (SOLID_COLOR_BAN && entry.paletteHexes.length < 3) {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: needs >= 3 color layers (has ${entry.paletteHexes.length})`);
    }
    for (const hex of entry.paletteHexes) {
      if (BANNED_NEON_OR_PURPLE_HEXES.includes(hex)) {
        failedIds.add(entry.id);
        violations.push(`${entry.id}: uses banned out-of-palette color #${hex.toString(16).padStart(6, '0')}`);
      }
    }
    if ((entry.objectClass === 'живое' || entry.objectClass === 'рельеф') && entry.roughness < 0.52) {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: roughness ${entry.roughness} < 0.52`);
    }
    if (entry.status === 'на доработку') {
      failedIds.add(entry.id);
      violations.push(`${entry.id}: still marked на доработку`);
    }
  }

  const constructionAudit = auditBannedConstructionObjects();
  for (const v of constructionAudit.violations) {
    failedIds.add(v.split(':')[0]);
    violations.push(v);
  }

  if (MUTATION_MODULE_GATE) {
    const allowedModuleHexes = new Set<string>(PALETTE.map((c) => c.toLowerCase()));
    allowedModuleHexes.add('#94a3b8');
    allowedModuleHexes.add('#8c4a32');
    allowedModuleHexes.add('#2a2622');
    for (const mutId of VISUAL_MUTATION_MODULE_IDS) {
      const catRow = CATALOG_BY_ID.get(`mut_${mutId}`);
      if (!catRow) {
        failedIds.add(`mut_${mutId}`);
        violations.push(`mut_${mutId}: missing from GAME_OBJECT_CATALOG`);
      } else {
        if (catRow.roughness < 0.56) {
          failedIds.add(catRow.id);
          violations.push(`${catRow.id}: roughness ${catRow.roughness} < 0.56`);
        }
        if (catRow.paletteHexes.length < 3 || catRow.isSolidSingleColor || catRow.hasStripedCones || catRow.isPlasticGlossy) {
          failedIds.add(catRow.id);
          violations.push(`${catRow.id}: failed module geometry/layer contract`);
        }
      }
      const def = mutationsCatalog[mutId];
      if (!def) {
        failedIds.add(`mut_${mutId}`);
        violations.push(`mut_${mutId}: missing from MUTATIONS`);
      } else if (!allowedModuleHexes.has(def.colorHex.toLowerCase())) {
        failedIds.add(`mut_${mutId}`);
        violations.push(`mut_${mutId}: MUTATIONS.colorHex ${def.colorHex} is outside world PALETTE`);
      }
    }
  }

  return {
    passed: !COLOR_GATE || violations.length === 0,
    colorGateActive: COLOR_GATE,
    mutationModuleGateActive: MUTATION_MODULE_GATE,
    totalScanned: GAME_OBJECT_CATALOG.length + VISUAL_MUTATION_MODULE_IDS.length,
    failedObjectsCount: failedIds.size,
    violations,
    frozenObjects: getFrozenObjectsReport(),
  };
}

export function auditCatalogColorsAndMaterials(): CatalogColorAuditResult {
  const violations: string[] = [];
  let upgradedCount = 0;

  for (const entry of GAME_OBJECT_CATALOG) {
    if (entry.upgradedInV56) upgradedCount++;
    if (entry.hasStripedCones) {
      violations.push(`${entry.id}: hasStripedCones=true`);
    }
    if (entry.isPlasticGlossy) {
      violations.push(`${entry.id}: isPlasticGlossy=true`);
    }
    if (SOLID_COLOR_BAN && entry.isSolidSingleColor) {
      violations.push(`${entry.id}: isSolidSingleColor=true violates SOLID_COLOR_BAN`);
    }
    if (SOLID_COLOR_BAN && entry.paletteHexes.length < 3) {
      violations.push(`${entry.id}: needs >= 3 color layers (has ${entry.paletteHexes.length})`);
    }
    if (entry.paletteHexes.includes(0x333333)) {
      violations.push(`${entry.id}: uses forbidden universal grey #333333`);
    }
    if (entry.objectClass === 'живое' && entry.roughness < 0.52) {
      violations.push(`${entry.id}: living creature roughness ${entry.roughness} looks plastic (< 0.52)`);
    }
    if (entry.status === 'на доработку') {
      violations.push(`${entry.id}: still marked на доработку`);
    }
  }

  return {
    passed: violations.length === 0 && upgradedCount >= IMPROVE_PER_RUN,
    totalEntries: GAME_OBJECT_CATALOG.length,
    upgradedCount,
    violations,
  };
}

export interface MutationsChecklist220Result {
  passed: boolean;
  violations: string[];
  boonAndWildCount: number;
}

export function auditMutationsChecklist220(
  catalog: Record<string, MutationDefinition> = MUTATIONS,
): MutationsChecklist220Result {
  const violations: string[] = [];
  let boonAndWildCount = 0;

  for (const def of Object.values(catalog)) {
    if (def.steeringSpasm) {
      violations.push(`${def.id}: has steeringSpasm (ведёт руль запрещено §2.20)`);
    }
    if (def.gravitySlip) {
      violations.push(`${def.id}: has gravitySlip (занос/штраф руля запрещён §2.20)`);
    }
    if (def.category === 'boon' || def.category === 'wild') {
      boonAndWildCount++;
      const hasNumericStatOrEffect =
        def.speedDelta > 0 ||
        def.accelDelta > 0 ||
        def.handlingPctDelta > 0 ||
        def.durabilityDelta > 0 ||
        def.enemySlowSec > 0 ||
        Boolean(def.storyTrigger);
      if (!hasNumericStatOrEffect) {
        violations.push(`${def.id}: color-only mutation without gameplay stat/ability (§2.20)`);
      }
      if (def.handlingPctDelta < 0) {
        violations.push(`${def.id}: negative handlingPctDelta (${def.handlingPctDelta}) penalizes steering`);
      }
      if (!def.abilityLabelEn || !def.abilityLabelRu) {
        violations.push(`${def.id}: missing explicit active/passive ability label`);
      }
      if (!def.moduleScale || def.moduleScale < 2.0 || def.moduleScale > 4.0) {
        violations.push(`${def.id}: moduleScale ${def.moduleScale} must be in 2.0..4.0`);
      }
    }
  }

  return {
    passed: violations.length === 0 && boonAndWildCount >= 8,
    violations,
    boonAndWildCount,
  };
}

