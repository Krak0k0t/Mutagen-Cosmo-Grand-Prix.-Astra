import React from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  GitBranch,
  Lock,
  Play,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  BIOME_LABELS,
  computeStageCardStatus,
  getStageDossier,
  getStageUnlockRequirement,
  SEASON_POINTS_BY_PLACEMENT,
} from '../game/data/seasonCatalog';
import type { SaveState, StageConfig } from '../game/types';
import { StageCardArt } from './StagePanoramaArt';

interface StageDetailDrawerProps {
  stage: StageConfig;
  save: SaveState;
  onSelectFork: (stageId: string, forkId: string) => void;
  onLaunchStage: (stageId: string) => void;
  onBack: () => void;
}

function formatMMSS(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const StageDetailDrawer: React.FC<StageDetailDrawerProps> = ({
  stage,
  save,
  onSelectFork,
  onLaunchStage,
  onBack,
}) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const dossier = getStageDossier(stage.id);
  if (!dossier) return null;

  const isUnlocked = save.unlockedChapters.includes(stage.id);
  const status = computeStageCardStatus(stage, save);
  const rec = save.stageRecords?.[stage.id];
  const activeForkId = save.selectedForks?.[stage.id] ?? dossier.forks[0]?.id;
  const biomeMeta = BIOME_LABELS[stage.biome];
  const lockReason = getStageUnlockRequirement(stage, ru);
  const hasArtifact = Boolean(stage.artifactId && save.artifacts.includes(stage.artifactId));

  const statusText: Record<typeof status, string> = {
    locked: ru ? 'Заблокирован' : 'Locked',
    available: ru ? 'Доступен' : 'Available',
    in_progress: ru ? 'Текущий перегон' : 'In Progress',
    completed: ru ? 'Пройден' : 'Completed',
    mastered: ru ? 'Макс. оценка (1-е место)' : 'Mastered (1st Place)',
    record_improved: ru ? 'Рекорд улучшен' : 'New Record',
    secret: ru ? 'Секретный этап' : 'Secret Stage',
  };

  return (
    <div className="space-y-5">
      {/* Top nav & banner */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 text-xs font-mono text-slate-200 border border-slate-700 hover:border-cyan-400/60 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {ru ? 'К списку этапов' : 'Back to Stages'}
        </button>

        <div className="text-xs font-mono text-slate-300 tabular-nums">
          {ru ? 'Статус:' : 'Status:'}{' '}
          <span className={status === 'locked' ? 'text-slate-400' : status === 'mastered' || status === 'completed' || status === 'record_improved' ? 'text-[#7FD9A6]' : 'text-amber-300'}>
            {statusText[status]}
          </span>
        </div>
      </div>

      {/* Hero Stage Header */}
      <div className="relative h-36 sm:h-44 border border-slate-700/70 overflow-hidden bg-[#0a0f18]">
        <StageCardArt stageNumber={stage.stageNumber} biome={stage.biome} locked={!isUnlocked} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060910] via-[#060910]/65 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-mono text-cyan-200/90 tabular-nums">
              {String(stage.stageNumber).padStart(2, '0')} · {ru ? dossier.regionRu : dossier.regionEn} · {ru ? biomeMeta.ru : biomeMeta.en}
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-50 mt-0.5">
              {ru ? stage.titleRu : stage.titleEn}
            </h3>
            <div className="text-xs font-mono text-slate-300 mt-1 tabular-nums">
              {ru ? dossier.originRu : dossier.originEn} → {ru ? dossier.destRu : dossier.destEn} · {dossier.distanceKm} {ru ? 'км' : 'km'} · ~{dossier.estimatedMinutes} {ru ? 'мин' : 'min'} · ×{stage.intensity.toFixed(1)}
            </div>
          </div>

          <button
            type="button"
            disabled={!isUnlocked}
            onClick={() => onLaunchStage(stage.id)}
            className={`px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 ${
              isUnlocked
                ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer'
                : 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700'
            }`}
          >
            {isUnlocked ? <Play className="w-4 h-4 fill-current" /> : <Lock className="w-4 h-4" />}
            {isUnlocked ? (ru ? 'Начать перегон' : 'Start Stage') : (ru ? 'Закрыто' : 'Locked')}
          </button>
        </div>
      </div>

      {!isUnlocked && (
        <div className="px-4 py-3 border border-amber-500/35 bg-[#1b140b] text-xs font-mono text-amber-200 flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            {ru ? 'Условие открытия:' : 'Unlock requirement:'} {lockReason}
          </span>
        </div>
      )}

      {/* Records summary if stage was played */}
      {rec && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-b border-slate-800 pb-4 text-xs font-mono">
          <div>
            <div className="text-slate-400">{ru ? 'Лучшее время' : 'Best Time'}</div>
            <div className="text-base text-[#7FD9A6] tabular-nums mt-0.5">{formatMMSS(rec.bestElapsedSec)}</div>
          </div>
          <div>
            <div className="text-slate-400">{ru ? 'Лучшее место' : 'Best Place'}</div>
            <div className="text-base text-amber-300 tabular-nums mt-0.5">#{rec.bestPlacement} / 10</div>
          </div>
          <div>
            <div className="text-slate-400">{ru ? 'Макс. награда' : 'Max Reward'}</div>
            <div className="text-base text-slate-100 tabular-nums mt-0.5">◆ {rec.maxReward}</div>
          </div>
          <div>
            <div className="text-slate-400">{ru ? 'Макс. очки сезона' : 'Max Season Pts'}</div>
            <div className="text-base text-cyan-300 tabular-nums mt-0.5">+{rec.maxSeasonPoints}</div>
          </div>
        </div>
      )}

      {/* Sections A-E */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-300">
            {ru ? 'А. Информация о маршруте и рельефе' : 'A. Route & Terrain'}
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {ru ? 'Ориентиры:' : 'Landmarks:'} {(ru ? dossier.landmarksRu : dossier.landmarksEn).join(' · ')}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            {ru ? 'Рельеф:' : 'Relief:'} {(ru ? dossier.reliefRu : dossier.reliefEn).join(' · ')}
          </p>
          <p className="text-xs text-slate-400 font-mono">
            {ru ? 'Требуемый Симбиоз:' : 'Required Symbiosis:'} {dossier.requiredSymbiosis} · {ru ? 'Зона Шёпота:' : 'Whisper:'}{' '}
            {dossier.whisperZone === 'calling'
              ? ru ? '«Зовёт»' : 'Calling'
              : dossier.whisperZone === 'singing'
                ? ru ? '«Поёт»' : 'Singing'
                : ru ? 'Фоновая' : 'Ambient'}
          </p>
        </section>

        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-[#7FD9A6]">
            {ru ? 'В. Экосистема биома' : 'B. Biome Ecosystem'}
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {ru ? 'Флора:' : 'Flora:'} {(ru ? dossier.floraRu : dossier.floraEn).join(' · ')}
          </p>
          <p className="text-xs text-rose-200/90 leading-relaxed">
            {ru ? 'Хищники:' : 'Predators:'} {(ru ? dossier.predatorsRu : dossier.predatorsEn).join(' · ')}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            {ru ? 'Слабоагрессивные:' : 'Low-aggression:'} {(ru ? dossier.lowAggressionRu : dossier.lowAggressionEn).join(' · ')}
          </p>
        </section>

        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            {ru ? 'Г. Подтверждённые угрозы' : 'C. Confirmed Threats'}
          </h4>
          <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
            {(ru ? dossier.confirmedThreatsRu : dossier.confirmedThreatsEn).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-sky-300">
            {ru ? 'Д. Особенности прохождения и награды' : 'D. Mechanics & Potential Rewards'}
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {(ru ? dossier.mechanicsRu : dossier.mechanicsEn).join(' · ')}
          </p>
          <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2 text-[11px] font-mono tabular-nums">
            <span className="text-amber-300">◆ {stage.baseReward}+ {ru ? 'детали' : 'parts'}</span>
            <span className="text-cyan-300">+{SEASON_POINTS_BY_PLACEMENT[0]} {ru ? 'очк. сезона (макс.)' : 'max season pts'}</span>
            <span className="text-[#7FD9A6]">×{stage.intensity.toFixed(1)} {ru ? 'доза Симбиоза' : 'Symbiosis yield'}</span>
            <span className="text-slate-300 flex items-center gap-1">
              {hasArtifact ? <CheckCircle2 className="w-3 h-3 text-[#7FD9A6]" /> : <Award className="w-3 h-3 text-amber-300" />}
              <span className="truncate">
                {stage.artifactNameRu
                  ? ru ? stage.artifactNameRu : stage.artifactNameEn
                  : ru ? 'Сюжетная запись' : 'Story log'}
              </span>
            </span>
          </div>
        </section>
      </div>

      {/* 3 Segments + 2 Pit Stops */}
      <section className="space-y-3">
        <h4 className="text-xs font-display font-bold uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-1.5">
          {ru ? 'Три сегмента перегона и два пит-стопа' : 'Three Stage Segments & Two Pit Stops'}
        </h4>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 items-stretch">
          {dossier.segments.map((seg, idx) => (
            <React.Fragment key={seg.index}>
              <div className="p-3 border border-slate-700/70 bg-[#0b1019] flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300 tabular-nums">
                    <span>0{seg.index} · {ru ? seg.nameRu : seg.nameEn}</span>
                    <span>{seg.distanceKm} {ru ? 'км' : 'km'}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {ru ? seg.regionRu : seg.regionEn} · {seg.durationLabel}
                  </div>
                  <p className="text-xs text-slate-200 mt-1.5 leading-snug">
                    {ru ? seg.eventRu : seg.eventEn}
                  </p>
                </div>
                <div className="space-y-1 pt-2 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>{ru ? 'Опасность' : 'Danger'}</span>
                    <span className="tabular-nums text-amber-300">{seg.dangerLevel}/5</span>
                  </div>
                  <div className="h-1 bg-slate-800 overflow-hidden">
                    <div className="h-full bg-amber-400" style={{ width: `${seg.dangerLevel * 20}%` }} />
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    {ru ? seg.conditionsRu : seg.conditionsEn} · {seg.checkpoints} {ru ? 'КТ' : 'CP'}
                  </div>
                </div>
              </div>

              {idx < 2 && (
                <div className="p-2.5 border border-dashed border-cyan-500/35 bg-[#0a141c] flex flex-col justify-center gap-1.5 text-[10px] font-mono text-cyan-200/85">
                  <div className="flex items-center gap-1 font-bold text-cyan-300">
                    <Wrench className="w-3 h-3 shrink-0" />
                    <span>{ru ? `Пит-стоп ${idx + 1}` : `Pit Stop ${idx + 1}`}</span>
                  </div>
                  <div className="text-slate-300 leading-tight">
                    {(ru ? dossier.pitStops[idx].capabilitiesRu : dossier.pitStops[idx].capabilitiesEn).join(' · ')}
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Route Forks (only on real branching stages) */}
      {dossier.forks.length > 0 && (
        <section className="space-y-2.5">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            {ru ? 'Выбор развилки маршрута' : 'Route Fork Selection'}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dossier.forks.map((fk) => {
              const selected = activeForkId === fk.id;
              return (
                <button
                  key={fk.id}
                  type="button"
                  onClick={() => onSelectFork(stage.id, fk.id)}
                  className={`text-left p-3.5 border transition-colors cursor-pointer space-y-1.5 ${
                    selected
                      ? 'border-cyan-400 bg-cyan-950/35 text-slate-50'
                      : 'border-slate-700/70 bg-[#0b1019] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-display font-bold">{ru ? fk.nameRu : fk.nameEn}</span>
                    <span className="text-[11px] font-mono text-amber-300 tabular-nums">
                      {fk.distanceKm} {ru ? 'км' : 'km'} · {ru ? 'Риск' : 'Risk'} {fk.risk}/5
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{ru ? fk.terrainRu : fk.terrainEn}</p>
                  <p className="text-[11px] text-rose-200/80">{ru ? fk.threatsRu : fk.threatsEn}</p>
                  <p className="text-[11px] font-mono text-[#7FD9A6]">{ru ? fk.rewardBonusRu : fk.rewardBonusEn}</p>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
