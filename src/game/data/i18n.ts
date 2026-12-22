import type { LanguageCode } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  rtl?: boolean;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'uk', label: 'Українська' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'it', label: 'Italiano' },
  { code: 'pl', label: 'Polski' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'ar', label: 'العربية', rtl: true },
  { code: 'fa', label: 'فارسی', rtl: true },
  { code: 'elvish', label: 'Quenya (Elvish)' },
  { code: 'orcish', label: 'Orkish (Black Speech)' },
];

export interface UiStrings {
  gameTitle: string;
  subtitle: string;
  newGame: string;
  continueGame: string;
  chapterSelect: string;
  garage: string;
  settings: string;
  fullscreen: string;
  exitFullscreen: string;
  difficulty: string;
  diffStory: string;
  diffClassic: string;
  diffApex: string;
  graphics: string;
  gfxLow: string;
  gfxMedium: string;
  gfxHigh: string;
  gfxUltra: string;
  language: string;
  controls: string;
  audio: string;
  volume: string;
  play: string;
  pause: string;
  nextAudio: string;
  resume: string;
  restartStage: string;
  returnMenu: string;
  confirmChapterLeave: string;
  confirmYes: string;
  confirmNo: string;
  startRace: string;
  nextStage: string;
  back: string;
  close: string;
  speed: string;
  lap: string;
  position: string;
  hull: string;
  dose: string;
  fluxite: string;
  reputation: string;
  traits: string;
  mutations: string;
  modules: string;
  engine: string;
  chassis: string;
  grip: string;
  armor: string;
  steering: string;
  suspension: string;
  upgrade: string;
  maxLevel: string;
  excise: string;
  locked: string;
  completed: string;
  available: string;
  freeSeason: string;
  act1: string;
  act2: string;
  act3: string;
  victory: string;
  dnfTitle: string;
  stageReward: string;
  placementReward: string;
  doseReward: string;
  totalEarned: string;
  fixatedTraits: string;
  resetCamera: string;
  drift: string;
  hop: string;
  fluxSurge: string;
  rebindHint: string;
  resetDefaults: string;
  controlHintLine: string;
  offWornWarning: string;
  releaseVoice: string;
  activateSilencer: string;
  codex: string;
  fieldQuest: string;
  questBonus: string;
  loreWorld: string;
  biomesTab: string;
  racersTab: string;
  heraldTab: string;
  whisperRadar: string;
  memoryBeacons: string;
  speedStep: string;
  nearMisses: string;
  segment: string;
  routePointToPoint: string;
  routeQualifier: string;
  sponsorContract: string;
  artifactsShelf: string;
  etaLabel: string;
  cursorDriveActive: string;
  prevAudio: string;
  selectAudio: string;
  accessibility: string;
  uiScale: string;
  reducedEffects: string;
  colorblindMode: string;
  actionsMenu: string;
  musicCapsule: string;
  highContrast: string;
  timer: string;
  quickWheel: string;
  subsystemsTitle: string;
  rotateDevice: string;
  rotateDeviceHint: string;
  steerSensitivity: string;
  autoGas: string;
  vibration: string;
  handbrake: string;
  swipeToSteer: string;
  kmUnit: string;
  gateLockedNotice: string;
  reverseEventAlert: string;
  nextGateLabel: string;
  missedGateWarning: string;
  checkpointSaved: string;
  checkpointRollback: string;
  miniMap: string;
  fullMap: string;
  fullMapHint: string;
  damageJournal: string;
  noDamageRecorded: string;
  fromCheckpoint: string;
  fromSegmentStart: string;
  hullSources: string;
  adviceLabel: string;
  fatalDirectionLabel: string;
  invulnerableBadge: string;
  incomingThreatLabel: string;
  hitsLabel: string;
  radarBoosted: string;
  quicksandEscape: string;
  rearviewMirror: string;
  skyCamera: string;
  auxCamerasToggle: string;
  mirrorToggle: string;
  skyToggle: string;
  mirrorShort: string;
  skyShort: string;
  baitMarker: string;
  baitActive: string;
  waveSurfBonus: string;
}

const EN: UiStrings = {
  gameTitle: 'FLUX GP',
  subtitle: 'Low-Altitude Hover Craft Racing on a Living Planet',
  newGame: 'New Game',
  continueGame: 'Continue',
  chapterSelect: 'Chapter Select',
  garage: 'Ship Dock',
  settings: 'Settings',
  fullscreen: 'Fullscreen',
  exitFullscreen: 'Exit Fullscreen',
  difficulty: 'Difficulty',
  diffStory: 'Narrative',
  diffClassic: 'Classic',
  diffApex: 'Apex Hazard',
  graphics: 'Graphics',
  gfxLow: 'Low',
  gfxMedium: 'Medium',
  gfxHigh: 'High',
  gfxUltra: 'Ultra',
  language: 'Language',
  controls: 'Controls',
  audio: 'Audio',
  volume: 'Volume',
  play: 'Play',
  pause: 'Pause',
  nextAudio: 'Next Audio',
  resume: 'Resume',
  restartStage: 'Restart Race',
  returnMenu: 'Main Menu',
  confirmChapterLeave: 'Current progress in this chapter will be lost. Proceed to Chapter Select?',
  confirmYes: 'Leave Race',
  confirmNo: 'Cancel',
  startRace: 'Start Race',
  nextStage: 'Next Stage',
  back: 'Back',
  close: 'Close',
  speed: 'KM/H',
  lap: 'LAP',
  position: 'POS',
  hull: 'HULL',
  dose: 'DOSE',
  fluxite: 'Fluxite',
  reputation: 'Reputation',
  traits: 'Permanent Traits',
  mutations: 'Mutation Codex',
  modules: 'Ship Modules',
  engine: 'Core Turbine',
  chassis: 'Aero-Frame',
  grip: 'Thrusters',
  armor: 'Hull Plating',
  steering: 'Vanes',
  suspension: 'Skids',
  upgrade: 'Upgrade',
  maxLevel: 'MAX',
  excise: 'Excise (150)',
  locked: 'Locked',
  completed: 'Completed',
  available: 'Available',
  freeSeason: 'Free Season',
  act1: 'Act I · Dust & Glory',
  act2: 'Act II · The Incident',
  act3: 'Act III · The Root',
  victory: 'Race Complete',
  dnfTitle: 'Ship Grounded',
  stageReward: 'Stage Purse',
  placementReward: 'Placement Bonus',
  doseReward: 'Radiation Dose Bonus',
  totalEarned: 'Total Earned',
  fixatedTraits: 'Fixated Permanent Traits',
  resetCamera: 'Reset Camera',
  drift: 'Gravi-Drift',
  hop: 'Skid Hop',
  fluxSurge: 'Dash',
  rebindHint: 'Click an action, then press any key or mouse button',
  resetDefaults: 'Reset Defaults',
  controlHintLine: 'W/S Throttle · A/D Bank · LMB+RMB Cursor Guide · Space Airbrake · RMB Hop · E Dash · C Cam · Esc Pause',
  offWornWarning: 'ROUGH TERRAIN · -30% SPEED & HULL WEAR',
  releaseVoice: 'Release the Voice',
  activateSilencer: 'Activate Silencer',
  codex: 'Flux Codex',
  fieldQuest: 'Field Quest',
  questBonus: 'Field Quest Bonus',
  loreWorld: 'Planet Flux',
  biomesTab: 'Biomes',
  racersTab: 'Racers',
  heraldTab: 'Herald',
  whisperRadar: 'Whisper Radar',
  memoryBeacons: 'Bolt Memorials',
  speedStep: 'STEP',
  nearMisses: 'Near-Misses',
  segment: 'SEG',
  routePointToPoint: 'Overland Route',
  routeQualifier: 'Qualifier Circuit',
  sponsorContract: 'Sponsor Contract',
  artifactsShelf: 'Artifacts & Trophy Shelf',
  etaLabel: 'ETA',
  cursorDriveActive: 'CURSOR DRIVE [LMB+RMB]',
  prevAudio: 'Previous Audio',
  selectAudio: 'Select Audio',
  accessibility: 'Accessibility',
  uiScale: 'UI Scale',
  reducedEffects: 'Reduced Motion & Flash',
  colorblindMode: 'Colorblind Shapes',
  actionsMenu: 'Tactical Radial',
  musicCapsule: 'Soundtrack',
  highContrast: 'High Contrast Mode',
  timer: 'TIME',
  quickWheel: 'Quick Radial [Q]',
  subsystemsTitle: 'Ship Subsystems',
  rotateDevice: 'Rotate Device',
  rotateDeviceHint: 'Landscape orientation is required for racing.',
  steerSensitivity: 'Bank Sensitivity',
  autoGas: 'Auto-Thrust',
  vibration: 'Vibration',
  handbrake: 'Airbrake',
  swipeToSteer: 'Swipe to bank',
  kmUnit: 'km',
  gateLockedNotice: 'GATE LOCKED · COMPLETE SEGMENT EVENT (30–60%)',
  reverseEventAlert: 'EVENT ZONE · PUSH AHEAD',
  nextGateLabel: 'GATE',
  missedGateWarning: 'GATE MISSED · NEXT AHEAD',
  checkpointSaved: 'CHECKPOINT',
  checkpointRollback: 'RECOVERED TO CHECKPOINT',
  miniMap: 'ROUTE MAP',
  fullMap: 'Expedition Route Map',
  fullMapHint: 'M or Esc to close',
  damageJournal: 'Damage Journal',
  noDamageRecorded: 'No hull damage recorded yet.',
  fromCheckpoint: 'From Checkpoint',
  fromSegmentStart: 'From Segment Start',
  hullSources: 'Hull',
  adviceLabel: 'Advice',
  fatalDirectionLabel: 'Fatal Strike Vector',
  invulnerableBadge: 'SHIELD',
  incomingThreatLabel: 'THREAT',
  hitsLabel: 'hits',
  radarBoosted: 'SQUID RADAR +5S',
  quicksandEscape: 'QUICKSAND · W + SPACE TO BREAK FREE',
  rearviewMirror: 'REARVIEW',
  skyCamera: 'SKY WATCH',
  auxCamerasToggle: 'Mirror & Sky Cam',
  mirrorToggle: 'Rearview Mirror',
  skyToggle: 'External Observation Camera',
  mirrorShort: 'REAR',
  skyShort: 'SKY',
  baitMarker: 'Thumper Bait',
  baitActive: 'THUMPING',
  waveSurfBonus: 'WAVE SURF +1',
};

const RU: UiStrings = {
  gameTitle: 'FLUX GP',
  subtitle: 'Гонки низковысотных кораблей-метаморфов',
  newGame: 'Новая игра',
  continueGame: 'Продолжить',
  chapterSelect: 'Выбор главы',
  garage: 'Док корабля',
  settings: 'Настройки',
  fullscreen: 'Полный экран',
  exitFullscreen: 'Оконный режим',
  difficulty: 'Сложность',
  diffStory: 'История',
  diffClassic: 'Классика',
  diffApex: 'Апекс-риск',
  graphics: 'Графика',
  gfxLow: 'Low',
  gfxMedium: 'Medium',
  gfxHigh: 'High',
  gfxUltra: 'Ultra',
  language: 'Язык',
  controls: 'Управление',
  audio: 'Аудио',
  volume: 'Громкость',
  play: 'Играть',
  pause: 'Пауза',
  nextAudio: 'Следующая тема',
  resume: 'Продолжить',
  restartStage: 'Перезапустить заезд',
  returnMenu: 'Главное меню',
  confirmChapterLeave: 'Текущий прогресс в этой главе будет потерян. Перейти к выбору главы?',
  confirmYes: 'Перейти',
  confirmNo: 'Отмена',
  startRace: 'Начать заезд',
  nextStage: 'Следующий этап',
  back: 'Назад',
  close: 'Закрыть',
  speed: 'КМ/Ч',
  lap: 'КРУГ',
  position: 'МЕСТО',
  hull: 'КОРПУС',
  dose: 'ДОЗА',
  fluxite: 'Флюксит',
  reputation: 'Репутация',
  traits: 'Закреплённые черты',
  mutations: 'Каталог мутаций',
  modules: 'Модули корабля',
  engine: 'Турбина',
  chassis: 'Аэрокаркас',
  grip: 'Тяга дюз',
  armor: 'Обшивка',
  steering: 'Стабилизаторы',
  suspension: 'Опоры',
  upgrade: 'Улучшить',
  maxLevel: 'МАКС',
  excise: 'Вырезать (150)',
  locked: 'Закрыто',
  completed: 'Пройдено',
  available: 'Доступно',
  freeSeason: 'Вольный сезон',
  act1: 'Акт I · Пыль и слава',
  act2: 'Акт II · Инцидент',
  act3: 'Акт III · Корень',
  victory: 'Финиш принят',
  dnfTitle: 'Корабль выведен из строя',
  stageReward: 'Этапная ставка',
  placementReward: 'Награда за место',
  doseReward: 'Премия за дозу',
  totalEarned: 'Итого получено',
  fixatedTraits: 'Закрепившиеся черты',
  resetCamera: 'Сброс камеры',
  drift: 'Грави-дрейф',
  hop: 'Подскок',
  fluxSurge: 'Рывок',
  rebindHint: 'Нажмите на действие, затем клавишу или кнопку мыши',
  resetDefaults: 'Сбросить по умолчанию',
  controlHintLine: 'W/S Тяга · A/D Крен · ЛКМ+ПКМ Курсор · Пробел Тормоз · ПКМ Подскок · E Рывок · C Камера · Esc Пауза',
  offWornWarning: 'ЦЕЛИНА · -30% СКОРОСТИ И ИЗНОС КОРПУСА',
  releaseVoice: 'Отпустить Голос',
  activateSilencer: 'Активировать глушитель',
  codex: 'Кодекс Флукса',
  fieldQuest: 'Задание этапа',
  questBonus: 'Премия за задание',
  loreWorld: 'Планета Флукс',
  biomesTab: 'Биомы',
  racersTab: 'Пилоты',
  heraldTab: 'Вестник',
  whisperRadar: 'Радар Шёпота',
  memoryBeacons: 'Имена на болтах',
  speedStep: 'СТУПЕНЬ',
  nearMisses: 'Опасные обгоны',
  segment: 'УЧ.',
  routePointToPoint: 'Перегон А → Б',
  routeQualifier: 'Квалификация',
  sponsorContract: 'Контракт спонсора',
  artifactsShelf: 'Полка артефактов и трофеев',
  etaLabel: 'ОСТ',
  cursorDriveActive: 'ВЕДЕНИЕ КУРСОРОМ [ЛКМ+ПКМ]',
  prevAudio: 'Предыдущая тема',
  selectAudio: 'Выбор музыки',
  accessibility: 'Доступность',
  uiScale: 'Масштаб UI',
  reducedEffects: 'Меньше тряски и вспышек',
  colorblindMode: 'Символы для дальтоников',
  actionsMenu: 'Тактический круг',
  musicCapsule: 'Саундтрек',
  highContrast: 'Высокий контраст',
  timer: 'ВРЕМЯ',
  quickWheel: 'Быстрое меню [Q]',
  subsystemsTitle: 'Узлы корабля',
  rotateDevice: 'Поверни устройство',
  rotateDeviceHint: 'Для заезда необходима горизонтальная ориентация.',
  steerSensitivity: 'Чувствительность крена',
  autoGas: 'Автотяга',
  vibration: 'Вибрация',
  handbrake: 'Воздушный тормоз',
  swipeToSteer: 'Сдвиг для крена',
  kmUnit: 'км',
  gateLockedNotice: 'ВОРОТА ЗАКРЫТЫ · ПРОЙДИ СОБЫТИЕ СЕГМЕНТА (30–60%)',
  reverseEventAlert: 'ЗОНА СОБЫТИЯ · ВПЕРЁД',
  nextGateLabel: 'ВОРОТА',
  missedGateWarning: 'МИМО ВОРОТ · ДАЛЬШЕ',
  checkpointSaved: 'ЧЕКПОИНТ',
  checkpointRollback: 'ОТКАТ НА ЧЕКПОИНТ',
  miniMap: 'МИНИ-КАРТА',
  fullMap: 'Карта маршрута',
  fullMapHint: 'M или Esc — закрыть',
  damageJournal: 'Бортовой журнал',
  noDamageRecorded: 'Повреждений корпуса пока нет.',
  fromCheckpoint: 'С чекпоинта',
  fromSegmentStart: 'С начала сегмента',
  hullSources: 'Корпус',
  adviceLabel: 'Совет',
  fatalDirectionLabel: 'Откуда пришёл удар',
  invulnerableBadge: 'ЩИТ',
  incomingThreatLabel: 'УГРОЗА',
  hitsLabel: 'поп.',
  radarBoosted: 'РАДАР КАЛЬМАРОВ +5с',
  quicksandEscape: 'ЗЫБУЧИЕ ПЕСКИ · W + ПРОБЕЛ ДЛЯ РЫВКА',
  rearviewMirror: 'ЗАДНИЙ ВИД',
  skyCamera: 'НЕБО',
  auxCamerasToggle: 'Зеркало и небо',
  mirrorToggle: 'Зеркало заднего вида',
  skyToggle: 'Камера внешнего наблюдения',
  mirrorShort: 'ЗЕРК',
  skyShort: 'НЕБО',
  baitMarker: 'Приманка-стучалка',
  baitActive: 'СТУЧИТ',
  waveSurfBonus: 'ВОЛНА +1 СТУПЕНЬ',
};

const PARTIAL_TRANSLATIONS: Record<Exclude<LanguageCode, 'en' | 'ru'>, Partial<UiStrings>> = {
  uk: {
    subtitle: 'Перегони низьковисотних кораблів-метаморфів',
    newGame: 'Нова гра',
    continueGame: 'Продовжити',
    chapterSelect: 'Вибір глави',
    garage: 'Док корабля',
    settings: 'Налаштування',
    fullscreen: 'На весь екран',
    difficulty: 'Складність',
    diffClassic: 'Класика',
    graphics: 'Графіка',
    language: 'Мова',
    controls: 'Керування',
    resume: 'Продовжити',
    startRace: 'Старт заїзду',
    returnMenu: 'Головне меню',
    confirmChapterLeave: 'Поточний прогрес у цій главі буде втрачено. Перейти до вибору глави?',
    confirmYes: 'Перейти',
    confirmNo: 'Скасувати',
    speed: 'КМ/Г',
    lap: 'КОЛО',
    position: 'ПОЗ',
    hull: 'КОРПУС',
    dose: 'ДОЗА',
    fluxite: 'Флюксит',
    reputation: 'Репутація',
    rearviewMirror: 'ЗАДНІЙ ВИД',
    skyCamera: 'НЕБО',
    auxCamerasToggle: 'Дзеркало і небо',
    mirrorToggle: 'Дзеркало заднього виду',
    skyToggle: 'Камера зовнішнього спостереження',
    mirrorShort: 'ДЗЕРК',
    skyShort: 'НЕБО',
  },
  fr: {
    subtitle: 'Courses de vaisseaux métamorphes sur une planète vivante',
    newGame: 'Nouvelle partie',
    continueGame: 'Continuer',
    chapterSelect: 'Chapitres',
    garage: 'Hangar',
    settings: 'Paramètres',
    fullscreen: 'Plein écran',
    difficulty: 'Difficulté',
    diffClassic: 'Classique',
    graphics: 'Graphismes',
    language: 'Langue',
    controls: 'Contrôles',
    resume: 'Reprendre',
    startRace: 'Départ',
    returnMenu: 'Menu principal',
    confirmChapterLeave: 'La progression actuelle sera perdue. Aller au choix du chapitre ?',
    confirmYes: 'Quitter',
    confirmNo: 'Annuler',
    speed: 'KM/H',
    lap: 'TOUR',
    position: 'POS',
    hull: 'COQUE',
    dose: 'DOSE',
  },
  de: {
    subtitle: 'Schweber-Rennen auf einem lebenden Planeten',
    newGame: 'Neues Spiel',
    continueGame: 'Fortsetzen',
    chapterSelect: 'Kapitelwahl',
    garage: 'Werft',
    settings: 'Einstellungen',
    fullscreen: 'Vollbild',
    difficulty: 'Schwierigkeit',
    diffClassic: 'Klassisch',
    graphics: 'Grafik',
    language: 'Sprache',
    controls: 'Steuerung',
    resume: 'Fortsetzen',
    startRace: 'Rennen starten',
    returnMenu: 'Hauptmenü',
    confirmChapterLeave: 'Der aktuelle Fortschritt geht verloren. Zur Kapitelwahl wechseln?',
    confirmYes: 'Verlassen',
    confirmNo: 'Abbrechen',
    speed: 'KM/H',
    lap: 'RUNDE',
    position: 'POS',
    hull: 'HÜLLE',
    dose: 'DOSIS',
  },
  es: {
    subtitle: 'Carreras de naves rasantes en un planeta vivo',
    newGame: 'Nueva partida',
    continueGame: 'Continuar',
    chapterSelect: 'Capítulos',
    garage: 'Muelle',
    settings: 'Ajustes',
    fullscreen: 'Pantalla completa',
    difficulty: 'Dificultad',
    diffClassic: 'Clásico',
    graphics: 'Gráficos',
    language: 'Idioma',
    controls: 'Controles',
    resume: 'Reanudar',
    startRace: 'Iniciar carrera',
    returnMenu: 'Menú principal',
    confirmChapterLeave: 'Se perderá el progreso actual del capítulo. ¿Ir a selección de capítulos?',
    confirmYes: 'Salir',
    confirmNo: 'Cancelar',
  },
  pt: {
    subtitle: 'Corridas de naves rasantes num planeta vivo',
    newGame: 'Novo Jogo',
    continueGame: 'Continuar',
    chapterSelect: 'Capítulos',
    garage: 'Doca',
    settings: 'Definições',
    fullscreen: 'Ecrã inteiro',
    difficulty: 'Dificuldade',
    diffClassic: 'Clássico',
    graphics: 'Gráficos',
    language: 'Idioma',
    controls: 'Controlos',
    resume: 'Retomar',
    startRace: 'Iniciar Corrida',
    returnMenu: 'Menu Principal',
  },
  it: {
    subtitle: 'Corse di navette radenti su un pianeta vivente',
    newGame: 'Nuova partita',
    continueGame: 'Continua',
    chapterSelect: 'Capitoli',
    garage: 'Attracco',
    settings: 'Impostazioni',
    fullscreen: 'Schermo intero',
    difficulty: 'Difficoltà',
    diffClassic: 'Classica',
    graphics: 'Grafica',
    language: 'Lingua',
    controls: 'Comandi',
    resume: 'Riprendi',
    startRace: 'Avvia gara',
    returnMenu: 'Menu principale',
  },
  pl: {
    subtitle: 'Wyścigi ślizgaczy na żywej planecie',
    newGame: 'Nowa gra',
    continueGame: 'Kontynuuj',
    chapterSelect: 'Wybór rozdziału',
    garage: 'Dok',
    settings: 'Ustawienia',
    fullscreen: 'Pełny ekran',
    difficulty: 'Poziom trudności',
    diffClassic: 'Klasyczny',
    graphics: 'Grafika',
    language: 'Język',
    controls: 'Sterowanie',
    resume: 'Wznów',
    startRace: 'Start wyścigu',
    returnMenu: 'Menu główne',
  },
  zh: {
    subtitle: '活体行星上的低空悬浮艇竞速',
    newGame: '新游戏',
    continueGame: '继续',
    chapterSelect: '章节选择',
    garage: '船坞',
    settings: '设置',
    fullscreen: '全屏',
    difficulty: '难度',
    diffClassic: '经典',
    graphics: '画质',
    language: '语言',
    controls: '控制',
    resume: '继续游戏',
    startRace: '开始比赛',
    returnMenu: '主菜单',
    speed: 'KM/H',
    lap: '圈数',
    position: '名次',
    hull: '耐久',
    dose: '辐射值',
  },
  ja: {
    subtitle: '生ける惑星での低空ホバー艇レース',
    newGame: 'ニューゲーム',
    continueGame: 'コンティニュー',
    chapterSelect: 'チャプター選択',
    garage: 'ドック',
    settings: '設定',
    fullscreen: 'フルスクリーン',
    difficulty: '難易度',
    diffClassic: 'クラシック',
    graphics: 'グラフィック',
    language: '言語',
    controls: '操作',
    resume: '再開',
    startRace: 'レース開始',
    returnMenu: 'メインメニュー',
    speed: 'KM/H',
    lap: '周回',
    position: '順位',
    hull: '耐久',
    dose: '線量',
  },
  vi: {
    subtitle: 'Đua phi thuyền tầm thấp trên hành tinh sống',
    newGame: 'Trò chơi mới',
    continueGame: 'Tiếp tục',
    chapterSelect: 'Chọn chương',
    garage: 'Xưởng tàu',
    settings: 'Cài đặt',
    fullscreen: 'Toàn màn hình',
    difficulty: 'Độ khó',
    diffClassic: 'Cổ điển',
    graphics: 'Đồ họa',
    language: 'Ngôn ngữ',
    controls: 'Điều khiển',
    resume: 'Tiếp tục',
    startRace: 'Bắt đầu đua',
    returnMenu: 'Menu chính',
  },
  ar: {
    subtitle: 'سباقات السفن المنخفضة على كوكب حي',
    newGame: 'لعبة جديدة',
    continueGame: 'متابعة',
    chapterSelect: 'اختيار الفصل',
    garage: 'الرصيف',
    settings: 'الإعدادات',
    fullscreen: 'ملء الشاشة',
    difficulty: 'الصعوبة',
    diffClassic: 'كلاسيكي',
    graphics: 'الرسوميات',
    language: 'اللغة',
    controls: 'التحكم',
    resume: 'استئناف',
    startRace: 'بدء السباق',
    returnMenu: 'القائمة الرئيسية',
    confirmChapterLeave: 'سيتم فقدان التقدم الحالي في هذا الفصل. هل تريد الانتقال إلى اختيار الفصول؟',
    confirmYes: 'مغادرة',
    confirmNo: 'إلغاء',
  },
  fa: {
    subtitle: 'مسابقات شناورهای ارتفاع‌پست بر سیاره زنده',
    newGame: 'بازی جدید',
    continueGame: 'ادامه',
    chapterSelect: 'انتخاب فصل',
    garage: 'اسکله',
    settings: 'تنظیمات',
    fullscreen: 'تمام صفحه',
    difficulty: 'سختی',
    diffClassic: 'کلاسیک',
    graphics: 'گرافیک',
    language: 'زبان',
    controls: 'کنترل‌ها',
    resume: 'ادامه',
    startRace: 'شروع مسابقه',
    returnMenu: 'منوی اصلی',
  },
  elvish: {
    subtitle: 'Nornë Ciryar Arda Cuilë',
    newGame: 'Vanya Tyalië',
    continueGame: 'Vorima',
    chapterSelect: 'Quenta Corma',
    garage: 'Cirya-mar',
    settings: 'Panyë',
    fullscreen: 'Ilqua Ceno',
    difficulty: 'Nwalmë',
    diffClassic: 'Yára',
    graphics: 'Alcar',
    language: 'Lambë',
    controls: 'Mahta',
    resume: 'Nórië',
    startRace: 'Áva Tyalë!',
    returnMenu: 'Mettalë',
    speed: 'LIN',
    lap: 'COR',
    position: 'MIN',
    hull: 'ANGWË',
    dose: 'SILMË',
  },
  orcish: {
    subtitle: 'Goth-Skiff Blood & Rust Skim',
    newGame: 'Fresh Smash',
    continueGame: 'Keep Krumpin',
    chapterSelect: 'War Trails',
    garage: 'Dry-Dock',
    settings: 'Gear Rig',
    fullscreen: 'Big Eye',
    difficulty: 'Brutality',
    diffClassic: 'Proper Scrap',
    graphics: 'Shine',
    language: 'Tongue',
    controls: 'Binds',
    resume: 'Back to Scrap',
    startRace: 'WAAAGH! Fly!',
    returnMenu: 'Boss Tent',
    speed: 'ZOOM',
    lap: 'ROUND',
    position: 'RANK',
    hull: 'PLATE',
    dose: 'GLOW',
  },
};

export function getUiStrings(lang: LanguageCode): UiStrings {
  if (lang === 'en') return EN;
  if (lang === 'ru') return RU;
  return { ...EN, ...(PARTIAL_TRANSLATIONS[lang] ?? {}) };
}

export function isRtlLanguage(lang: LanguageCode): boolean {
  return lang === 'ar' || lang === 'fa';
}

export function pickLoc(lang: LanguageCode, en: string, ru: string): string {
  if (lang === 'ru' || lang === 'uk') return ru;
  return en;
}
