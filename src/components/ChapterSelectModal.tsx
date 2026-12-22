import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flag,
  Layers3,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  Rocket,
  ScrollText,
  Sparkles,
  Trophy,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import { CAMPAIGN_STAGES } from '../game/data/campaign';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import {
  ACT_THEMES,
  BIOME_LABELS,
  computeChampionshipStandings,
  computeStageCardStatus,
  computeSymbiosisLevel,
  getStageDossier,
  getStageUnlockRequirement,
  type StageCardStatus,
} from '../game/data/seasonCatalog';
import type { SaveState, UpgradeModules } from '../game/types';
import { SECRET_UNLOCK_CLICKS_REQUIRED } from '../game/v7Rules';
import { PlanetaryMapView } from './PlanetaryMapView';
import { AtlasTab, ChronicleTab, RacersTab, StandingsTab } from './SeasonSubTabs';
import { ShipPreview3D } from './ShipPreview3D';
import { StageDetailDrawer } from './StageDetailDrawer';
import { ActPanoramaBanner, StageCardArt } from './StagePanoramaArt';

type SeasonHubTab = 'stages' | 'map' | 'standings' | 'racers' | 'atlas' | 'ship' | 'chronicle';

interface ChapterSelectModalProps {
  save: SaveState;
  strings: UiStrings;
  isFullscreen: boolean;
  isMobile?: boolean;
  onSelectChapter: (stageId: string) => void;
  onSelectFork?: (stageId: string, forkId: string) => void;
  onUpgradeModule?: (key: keyof UpgradeModules) => void;
  onExciseTrait?: (index: number) => void;
  onUnlockAllChapters?: () => void;
  onClose: () => void;
  onToggleFullscreen: () => void;
}

function getStatusBadgeMeta(status: StageCardStatus, ru: boolean) {
  switch (status) {
    case 'mastered':
      return { label: ru ? '1-е место' : 'Mastered', cls: 'text-[#7FD9A6]', icon: Trophy };
    case 'record_improved':
      return { label: ru ? 'Рекорд' : 'New Best', cls: 'text-cyan-300', icon: Sparkles };
    case 'completed':
      return { label: ru ? 'Пройден' : 'Done', cls: 'text-[#7FD9A6]', icon: CheckCircle2 };
    case 'in_progress':
      return { label: ru ? 'Активен' : 'Current', cls: 'text-amber-300', icon: Play };
    case 'secret':
      return { label: ru ? 'Секретный' : 'Secret', cls: 'text-purple-300', icon: Sparkles };
    case 'available':
      return { label: ru ? 'Доступен' : 'Open', cls: 'text-sky-300', icon: Play };
    default:
      return { label: ru ? 'Закрыт' : 'Locked', cls: 'text-slate-500', icon: Lock };
  }
}

export const ChapterSelectModal: React.FC<ChapterSelectModalProps> = ({
  save,
  strings,
  isFullscreen,
  isMobile = false,
  onSelectChapter,
  onSelectFork,
  onUpgradeModule,
  onExciseTrait,
  onUnlockAllChapters,
  onClose,
  onToggleFullscreen,
}) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const [activeTab, setActiveTab] = useState<SeasonHubTab>('stages');
  const [actFilter, setActFilter] = useState<0 | 1 | 2 | 3>(0);
  const [selectedStageId, setSelectedStageId] = useState<string>(
    CAMPAIGN_STAGES.find((s) => s.stageNumber === save.currentStageNumber)?.id ?? '1_1',
  );
  const [detailStageId, setDetailStageId] = useState<string | null>(null);
  const [unlockedToast, setUnlockedToast] = useState(false);
  const tapsRef = useRef(0);

  const completedStagesCount = useMemo(
    () => save.completedChapters.filter((id) => id.startsWith('1_')).length,
    [save.completedChapters],
  );
  const progressPct = Math.round((completedStagesCount / 16) * 100);
  const symbiosis = useMemo(
    () => computeSymbiosisLevel(save.totalDose, save.permanentTraits.length),
    [save.totalDose, save.permanentTraits.length],
  );
  const standings = useMemo(() => computeChampionshipStandings(save), [save]);
  const playerRank = Math.max(1, standings.findIndex((r) => r.id === 'player') + 1);
  const currentStage = useMemo(
    () => CAMPAIGN_STAGES.find((s) => s.stageNumber === save.currentStageNumber) ?? CAMPAIGN_STAGES[0],
    [save.currentStageNumber],
  );
  const currentActNum = Math.min(3, Math.max(1, currentStage.act)) as 1 | 2 | 3;
  const freeUnlocked = save.unlockedChapters.includes('free_season');

  const handleSecretHeaderTap = () => {
    if (!onUnlockAllChapters) return;
    tapsRef.current += 1;
    if (tapsRef.current >= SECRET_UNLOCK_CLICKS_REQUIRED) {
      tapsRef.current = 0;
      onUnlockAllChapters();
      setUnlockedToast(true);
      window.setTimeout(() => setUnlockedToast(false), 3000);
    }
  };

  const tabs: Array<{ id: SeasonHubTab; ru: string; en: string; icon: React.ReactNode }> = [
    { id: 'stages', ru: 'Этапы', en: 'Stages', icon: <Layers3 className="w-3.5 h-3.5" /> },
    { id: 'map', ru: 'Карта планеты', en: 'Planet Map', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'standings', ru: 'Зачёт', en: 'Standings', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'racers', ru: 'Участники', en: 'Racers', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'atlas', ru: 'Атлас Арх-9', en: 'Arch-9 Atlas', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'ship', ru: 'Мой корабль', en: 'My Ship', icon: <Rocket className="w-3.5 h-3.5" /> },
    { id: 'chronicle', ru: 'Хроника', en: 'Chronicle', icon: <ScrollText className="w-3.5 h-3.5" /> },
  ];

  const detailStage = detailStageId
    ? CAMPAIGN_STAGES.find((s) => s.id === detailStageId) ?? null
    : null;

  const visibleActs = ACT_THEMES.filter((a) => actFilter === 0 || a.act === actFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ru ? 'Сезон Мутагенного Гран-При' : 'Mutagen Grand Prix Season Hub'}
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 bg-black/84"
    >
      <div
        className="w-full max-w-6xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden border border-cyan-500/35 bg-[#070b12]"
        style={{
          clipPath: 'polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)',
          boxShadow: '0 26px 80px rgba(0,0,0,0.82)',
        }}
      >
        {/* PERSISTENT TOP SEASON TELEMETRY PANEL (v6.6 §2) */}
        <header className="shrink-0 border-b border-slate-800 bg-[#090e18] px-4 py-3 sm:px-6 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={handleSecretHeaderTap}
              data-testid="chapter-secret-unlock"
              className="min-w-0 text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              <div className="text-[11px] font-mono text-cyan-300/90 tabular-nums">
                {ru ? `Мутагенный Гран-При · Акт ${currentActNum} · Этап ${currentStage.stageNumber}` : `Mutagen Grand Prix · Act ${currentActNum} · Stage ${currentStage.stageNumber}`}
              </div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-50 tracking-wide truncate">
                {pickLoc(save.language, currentStage.titleEn, currentStage.titleRu)}
              </h2>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              {unlockedToast && (
                <span className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#7FD9A6] border border-[#7FD9A6]/50 bg-emerald-950/60">
                  <Unlock className="w-3 h-3" />
                  {ru ? 'Всё открыто' : 'All Unlocked'}
                </span>
              )}
              {!isMobile && (
                <button
                  type="button"
                  onClick={onToggleFullscreen}
                  aria-label={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
                  className="w-9 h-9 flex items-center justify-center border border-slate-700 text-slate-200 hover:border-cyan-400/60 cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={strings.close}
                className="w-9 h-9 flex items-center justify-center border border-slate-700 text-slate-200 hover:border-cyan-400/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Season Real KPI Row (Symbiosis separated from Season Points!) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-[11px] font-mono items-end">
            <div className="col-span-2 sm:col-span-1 space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>{ru ? 'Кампания' : 'Progress'}</span>
                <span className="tabular-nums text-slate-100">{completedStagesCount}/16 ({progressPct}%)</span>
              </div>
              <div className="h-1.5 bg-slate-800 overflow-hidden">
                <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-1.5 sm:pt-0 sm:pl-3">
              <div className="text-slate-400">{ru ? 'Симбиоз' : 'Symbiosis'}</div>
              <div className="text-sm font-bold text-[#7FD9A6] tabular-nums">
                Ур. {symbiosis.level} <span className="text-[10px] font-normal text-slate-400">({save.totalDose} дозы)</span>
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-1.5 sm:pt-0 sm:pl-3">
              <div className="text-slate-400">{ru ? 'Очки сезона' : 'Season Pts'}</div>
              <div className="text-sm font-bold text-amber-300 tabular-nums">
                {save.seasonPoints ?? 0} <span className="text-[10px] font-normal text-slate-400">◆ {save.fluxite}</span>
              </div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-1.5 sm:pt-0 sm:pl-3">
              <div className="text-slate-400">{ru ? 'Достоверность' : 'Credibility'}</div>
              <div className="text-sm font-bold text-sky-300 tabular-nums">{save.reputation}/100</div>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-1.5 sm:pt-0 sm:pl-3">
              <div className="text-slate-400">{ru ? 'Чемпионат' : 'Standing'}</div>
              <div className="text-sm font-bold text-slate-100 tabular-nums">#{playerRank} / 10</div>
            </div>
          </div>

          {/* Navigation Tabs (single-line, zero-pill) */}
          <nav className="flex items-center gap-1 overflow-x-auto pb-0.5 border-t border-slate-800/80 pt-2">
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`season-tab-${t.id}`}
                  onClick={() => {
                    setActiveTab(t.id);
                    if (t.id !== 'stages') setDetailStageId(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-mono whitespace-nowrap shrink-0 flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                      : 'border-transparent text-slate-400 hover:text-slate-100 hover:border-slate-700'
                  }`}
                >
                  {t.icon}
                  <span>{ru ? t.ru : t.en}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* BODY */}
        <div className="flux-scroll flex-1 min-h-0 p-4 sm:p-6 space-y-6">
          {detailStage && activeTab === 'stages' ? (
            <StageDetailDrawer
              stage={detailStage}
              save={save}
              onSelectFork={(stId, forkId) => onSelectFork?.(stId, forkId)}
              onLaunchStage={onSelectChapter}
              onBack={() => setDetailStageId(null)}
            />
          ) : activeTab === 'stages' ? (
            <>
              {/* Act Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActFilter(0)}
                    className={`px-3 py-1.5 text-xs font-mono border whitespace-nowrap cursor-pointer ${
                      actFilter === 0 ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100' : 'border-slate-700 text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {ru ? 'Все акты (16)' : 'All Acts (16)'}
                  </button>
                  {ACT_THEMES.map((a) => (
                    <button
                      key={a.act}
                      type="button"
                      onClick={() => setActFilter(a.act)}
                      className={`px-3 py-1.5 text-xs font-mono border whitespace-nowrap cursor-pointer ${
                        actFilter === a.act
                          ? 'bg-[#121a26] text-slate-50'
                          : 'border-slate-700 text-slate-400 hover:text-slate-100'
                      }`}
                      style={actFilter === a.act ? { borderColor: a.accentHex } : undefined}
                    >
                      {ru ? `Акт ${a.act}` : `Act ${a.act}`}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {ru ? 'Нажмите на этап, чтобы открыть досье и развилки' : 'Click any stage to open dossier & forks'}
                </span>
              </div>

              {/* Three Visually Distinct Acts (v6.6 §3) */}
              {visibleActs.map((actMeta) => {
                const stages = CAMPAIGN_STAGES.filter((s) => s.act === actMeta.act);
                const doneInAct = stages.filter((s) => save.completedChapters.includes(s.id)).length;
                const actPct = stages.length > 0 ? Math.round((doneInAct / stages.length) * 100) : 0;

                return (
                  <section
                    key={actMeta.act}
                    className="space-y-4 border border-slate-800/90 p-3.5 sm:p-4"
                    style={{ background: actMeta.bgGradient, borderColor: actMeta.borderHex }}
                  >
                    {/* Unique Act Panorama Banner */}
                    <div className="relative h-28 sm:h-32 overflow-hidden border border-slate-800/80">
                      <ActPanoramaBanner act={actMeta.act} />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#070a10]/90 via-[#070a10]/55 to-transparent" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <h3 className="text-base sm:text-lg font-display font-bold tracking-wide" style={{ color: actMeta.accentHex }}>
                              {ru ? actMeta.titleRu : actMeta.titleEn}
                            </h3>
                            <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                              {ru ? actMeta.regionRu : actMeta.regionEn}
                            </div>
                          </div>
                          <div className="text-xs font-mono tabular-nums text-slate-200">
                            {doneInAct} / {stages.length} ({actPct}%)
                          </div>
                        </div>
                        <p className="text-xs text-slate-200/85 max-w-2xl leading-snug line-clamp-2">
                          {ru ? actMeta.storyRu : actMeta.storyEn}
                        </p>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-1 bg-black/50">
                        <div className="h-full transition-all duration-300" style={{ width: `${actPct}%`, backgroundColor: actMeta.accentHex }} />
                      </div>
                    </div>

                    {/* Stage Cards Grid (v6.6 §4 — all 16 titles visible!) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {stages.map((st) => {
                        const dossier = getStageDossier(st.id);
                        const isUnlocked = save.unlockedChapters.includes(st.id);
                        const status = computeStageCardStatus(st, save);
                        const badgeMeta = getStatusBadgeMeta(status, ru);
                        const StatusIcon = badgeMeta.icon;
                        const rec = save.stageRecords?.[st.id];
                        const biomeMeta = BIOME_LABELS[st.biome];
                        const hasArtifact = Boolean(st.artifactId && save.artifacts.includes(st.artifactId));

                        return (
                          <button
                            key={st.id}
                            type="button"
                            data-testid={`stage-card-${st.id}`}
                            onClick={() => {
                              setSelectedStageId(st.id);
                              setDetailStageId(st.id);
                            }}
                            className={`text-left border transition-colors flex flex-col overflow-hidden cursor-pointer ${
                              isUnlocked
                                ? 'bg-[#0a1019]/95 border-slate-700/80 hover:border-cyan-300'
                                : 'bg-[#090d14]/92 border-slate-800/90 hover:border-slate-600'
                            }`}
                          >
                            {/* Unique terrain card art */}
                            <div className="relative h-20 w-full overflow-hidden border-b border-slate-800">
                              <StageCardArt stageNumber={st.stageNumber} biome={st.biome} locked={!isUnlocked} />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1019] via-transparent to-transparent" />
                              <div className="absolute top-2 left-2.5 text-[11px] font-mono text-slate-100 tabular-nums drop-shadow">
                                {String(st.stageNumber).padStart(2, '0')} · {ru ? biomeMeta.ru : biomeMeta.en}
                              </div>
                              <div className={`absolute top-2 right-2.5 flex items-center gap-1 text-[10px] font-mono ${badgeMeta.cls} drop-shadow`}>
                                <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                                <span>{badgeMeta.label}</span>
                              </div>
                            </div>

                            <div className="p-3 flex-1 flex flex-col justify-between gap-2 w-full">
                              <div>
                                <div className="text-sm font-display font-bold text-slate-50 leading-snug">
                                  {pickLoc(save.language, st.titleEn, st.titleRu)}
                                </div>
                                {dossier && (
                                  <div className="text-[11px] font-mono text-cyan-200/80 mt-0.5 truncate">
                                    {ru ? dossier.originRu : dossier.originEn} → {ru ? dossier.destRu : dossier.destEn}
                                  </div>
                                )}
                              </div>

                              {dossier && (
                                <div className="text-[10px] font-mono text-slate-400 tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  <span>{dossier.distanceKm} {ru ? 'км' : 'km'}</span>
                                  <span>· 3 {ru ? 'сегм.' : 'seg'}</span>
                                  <span>· ~{dossier.estimatedMinutes} {ru ? 'мин' : 'm'}</span>
                                  <span>· ×{st.intensity.toFixed(1)}</span>
                                  <span className="text-amber-300">· ◆ {st.baseReward}</span>
                                </div>
                              )}

                              <div className="pt-1.5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[10px] font-mono">
                                {isUnlocked ? (
                                  <>
                                    <span className="text-slate-400 tabular-nums">
                                      {rec
                                        ? `${ru ? 'Лучш.' : 'Best'} #${rec.bestPlacement} · +${rec.maxSeasonPoints}`
                                        : `${ru ? 'Симбиоз' : 'Symb.'} ≥ ${dossier?.requiredSymbiosis ?? 0}`}
                                    </span>
                                    {hasArtifact && (
                                      <span className="text-[#7FD9A6] flex items-center gap-1">
                                        <Award className="w-3 h-3" />
                                        {ru ? 'Реликвия' : 'Relic'}
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  <span className="text-amber-200/80 truncate">
                                    {getStageUnlockRequirement(st, ru)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {/* Free Season */}
              <section className="space-y-2.5 pt-2 border-t border-slate-800">
                <h3 className="text-xs sm:text-sm font-display text-[#7FD9A6] uppercase tracking-wider flex items-center gap-1.5">
                  <Flag className="w-4 h-4" />
                  {strings.freeSeason}
                </h3>
                <button
                  type="button"
                  disabled={!freeUnlocked}
                  onClick={() => onSelectChapter('free_season')}
                  className={`w-full text-left border p-4 flex items-center justify-between ${
                    freeUnlocked
                      ? 'bg-[#0c1d1f] border-[#7FD9A6]/55 hover:border-[#7FD9A6] cursor-pointer'
                      : 'bg-[#090d14] border-slate-800 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="text-sm font-display text-emerald-100">
                      {freeUnlocked ? `${strings.freeSeason} · Heat ${save.freeSeasonWins + 1}` : strings.locked}
                    </div>
                    <div className="text-xs font-mono text-emerald-200/70 mt-0.5">
                      {freeUnlocked
                        ? ru
                          ? 'Процедурные маршруты повышенной интенсивности'
                          : 'Procedural high-intensity circuits · The Conversation continues'
                        : ru
                          ? 'Пройдите этап 15 «Эпицентр» для открытия свободного сезона'
                          : 'Complete Stage 15 to unlock the Free Season'}
                    </div>
                  </div>
                  {freeUnlocked ? <Play className="w-5 h-5 text-[#7FD9A6]" /> : <Lock className="w-5 h-5 text-slate-500" />}
                </button>
              </section>
            </>
          ) : activeTab === 'map' ? (
            <PlanetaryMapView
              save={save}
              selectedStageId={selectedStageId}
              onSelectStage={setSelectedStageId}
              onInspectStage={(stId) => {
                setSelectedStageId(stId);
                setDetailStageId(stId);
                setActiveTab('stages');
              }}
            />
          ) : activeTab === 'standings' ? (
            <StandingsTab save={save} />
          ) : activeTab === 'racers' ? (
            <RacersTab save={save} />
          ) : activeTab === 'atlas' ? (
            <AtlasTab save={save} />
          ) : activeTab === 'ship' ? (
            <ShipPreview3D
              save={save}
              onUpgradeModule={onUpgradeModule}
              onExciseTrait={onExciseTrait}
            />
          ) : (
            <ChronicleTab save={save} />
          )}
        </div>
      </div>
    </div>
  );
};
