import React from 'react';
import { ArrowRight, Flag, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import { CHARACTERS } from '../game/data/characters';
import { MUTATIONS } from '../game/data/mutations';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import { ADVICE_LINES_ON_DEATH } from '../game/pacingConfig';
import { DAMAGE_SOURCES, SPONSOR_CONTRACTS, summarizeDamageBySource } from '../game/rules';
import { computeSeasonPointsForPlacement } from '../game/data/seasonCatalog';
import type { LanguageCode, RaceFinishResult } from '../game/types';

interface RaceResultsModalProps {
  result: RaceFinishResult;
  language: LanguageCode;
  strings: UiStrings;
  isMobile?: boolean;
  onRetry: () => void;
  onContinue: () => void;
  onRecoverCheckpoint?: () => void;
  onRestartSegment?: () => void;
}

function formatMMSS(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const RaceResultsModal: React.FC<RaceResultsModalProps> = ({
  result,
  language,
  strings,
  isMobile = false,
  onRetry,
  onContinue,
  onRecoverCheckpoint,
  onRestartSegment,
}) => {
  const fatalSource = result.fatalSourceId ? DAMAGE_SOURCES[result.fatalSourceId] : null;
  const damageLog = result.damageLog ?? [];
  const damageSummary =
    result.damageSummary && result.damageSummary.length > 0
      ? result.damageSummary
      : summarizeDamageBySource(damageLog);

  const headline = result.dnf
    ? fatalSource
      ? pickLoc(language, fatalSource.fatalEn, fatalSource.fatalRu)
      : strings.dnfTitle
    : strings.victory;

  const adviceLines = fatalSource
    ? [pickLoc(language, fatalSource.adviceEn, fatalSource.adviceRu)].slice(0, ADVICE_LINES_ON_DEATH)
    : [];

  const strikeAngleDeg = Math.round(
    ((result.fatalFromAngleRad ?? 0) * 180) / Math.PI,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-testid={result.dnf ? 'death-screen-modal' : 'race-results-modal'}
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 bg-black/75"
    >
      <div className="flux-panel rounded-xl w-full max-w-lg max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden">
        <div
          className={`shrink-0 border-b px-4 py-2.5 sm:px-6 sm:py-4 flex items-baseline justify-between gap-2 ${
            result.dnf ? 'border-rose-500/35 bg-rose-950/25' : 'border-amber-500/25'
          }`}
        >
          <h2
            data-testid="results-headline"
            className={`text-base sm:text-xl font-display font-bold truncate ${
              result.dnf ? 'text-rose-200' : 'text-amber-100'
            }`}
          >
            {headline}
          </h2>
          <span className="font-display text-sm sm:text-lg text-amber-300 tabular-nums shrink-0">
            #{result.placement} / {result.totalRacers}
          </span>
        </div>

        <div className={`flux-scroll flex-1 min-h-0 ${isMobile ? 'px-3.5 py-2.5 space-y-2' : 'px-4 py-3 sm:px-6 sm:py-4 space-y-3 sm:space-y-4'}`}>
          {result.dnf ? (
            /* v4.6 DEATH SCREEN: Fatal Vector Diagram + Timestamped Damage Log + 1 Advice Line */
            <>
              {/* Fatal Strike Vector Mini-Diagram + 1 Advice Line */}
              <div className="flex items-center gap-3.5 rounded-lg bg-[#111522] border border-rose-500/35 p-3">
                <div
                  className="shrink-0 flex flex-col items-center gap-1"
                  data-testid="fatal-strike-diagram"
                >
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    aria-label={strings.fatalDirectionLabel}
                    className="rounded-md bg-[#090d16] border border-rose-500/30"
                  >
                    <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(148,163,184,0.2)" strokeDasharray="2 2" />
                    {/* Top-down hover ship silhouette */}
                    <polygon points="32,14 40,42 32,38 24,42" fill="#e2e8f0" opacity="0.92" />
                    <polygon points="32,14 35.5,24 28.5,24" fill="#38bdf8" />
                    {/* Rotating red arrow showing where the fatal strike came from */}
                    <g transform={`rotate(${strikeAngleDeg} 32 32)`}>
                      <line x1="32" y1="6" x2="32" y2="20" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" />
                      <polygon points="32,20 27.5,12.5 36.5,12.5" fill="#fb7185" />
                    </g>
                  </svg>
                  <span className="text-[9px] font-display uppercase tracking-wider text-rose-200/75 text-center leading-tight">
                    {strings.fatalDirectionLabel}
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  {fatalSource && (
                    <div className="text-xs font-display font-bold text-amber-200">
                      {pickLoc(language, fatalSource.nameEn, fatalSource.nameRu)}
                    </div>
                  )}
                  {adviceLines.map((line, idx) => (
                    <p
                      key={idx}
                      data-testid="death-advice-line"
                      className="text-xs text-teal-200/95 leading-snug bg-[#0b131d] border border-teal-500/30 rounded px-2.5 py-1.5"
                    >
                      <span className="font-display font-bold text-teal-300 uppercase text-[10px] mr-1.5">
                        {strings.adviceLabel}:
                      </span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Timestamped Hit Log */}
              <div className="space-y-1.5" data-testid="death-damage-log">
                <div className="text-[11px] font-display uppercase tracking-wider text-amber-200/80 flex items-center justify-between">
                  <span>{strings.damageJournal}</span>
                  <span className="font-mono text-amber-300/75">
                    {strings.checkpointSaved}: {(result.lastCheckpointKm ?? 0).toFixed(1)} {strings.kmUnit}
                  </span>
                </div>
                {damageLog.length === 0 ? (
                  <div className="text-xs text-amber-100/70 bg-[#0d121d] border border-amber-500/20 rounded px-3 py-2">
                    {strings.noDamageRecorded}
                  </div>
                ) : (
                  <div className="rounded-lg bg-[#0b0f19] border border-amber-500/20 divide-y divide-amber-500/10 max-h-40 overflow-y-auto">
                    {damageLog.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 text-xs tabular-nums"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-amber-300/80 shrink-0">
                            {formatMMSS(entry.elapsedSec)}
                          </span>
                          <span className="text-amber-50 truncate">
                            {pickLoc(language, entry.nameEn, entry.nameRu)}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-rose-300 shrink-0">
                          -{entry.damage}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* VICTORY / FINISH SCREEN */
            <>
              {/* Stat Tiles */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#111624] border border-amber-500/20 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] sm:text-[10px] font-display text-amber-200/70 truncate">{strings.stageReward}</div>
                  <div className="text-xs sm:text-base font-display font-bold text-amber-100 tabular-nums mt-0.5">
                    ◆ {result.stageReward}
                  </div>
                </div>
                <div className="bg-[#111624] border border-amber-500/20 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] sm:text-[10px] font-display text-amber-200/70 truncate">{strings.placementReward}</div>
                  <div className="text-xs sm:text-base font-display font-bold text-amber-100 tabular-nums mt-0.5">
                    ◆ {result.placementReward}
                  </div>
                </div>
                <div className="bg-[#111624] border border-teal-500/25 rounded p-1.5 sm:p-2">
                  <div className="text-[9px] sm:text-[10px] font-display text-teal-300/80 truncate">{strings.doseReward}</div>
                  <div className="text-xs sm:text-base font-display font-bold text-teal-200 tabular-nums mt-0.5">
                    ◆ {result.doseReward}
                  </div>
                </div>
              </div>

              {!isMobile && result.questTitleEn && (
                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded border text-xs ${
                    result.questCompleted
                      ? 'bg-[#101c22] border-teal-500/35 text-teal-200'
                      : 'bg-[#111522] border-slate-700/40 text-amber-100/60'
                  }`}
                >
                  <span className="min-w-0 break-words">
                    {strings.fieldQuest}: {pickLoc(language, result.questTitleEn, result.questTitleRu ?? result.questTitleEn)}
                  </span>
                  <span className="font-display font-bold tabular-nums shrink-0">
                    {result.questCompleted ? `+◆ ${result.questBonusFluxite}` : '—'}
                  </span>
                </div>
              )}

              {!isMobile && result.beaconsCollected !== undefined && (
                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded border text-xs ${
                    result.beaconsCollected > 0
                      ? 'bg-[#101c22] border-amber-400/35 text-amber-200'
                      : 'bg-[#111522] border-slate-700/40 text-amber-100/60'
                  }`}
                >
                  <span className="min-w-0">
                    {strings.memoryBeacons}: {result.beaconsCollected}/3
                  </span>
                  <span className="font-display font-bold tabular-nums shrink-0">
                    {result.beaconBonusFluxite ? `+◆ ${result.beaconBonusFluxite}` : '—'}
                  </span>
                </div>
              )}

              {!isMobile && (result.nearMissCount ?? 0) > 0 && (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded border text-xs bg-[#101c22] border-sky-400/35 text-sky-200">
                  <span className="min-w-0">
                    {strings.nearMisses}: {result.nearMissCount}
                  </span>
                  <span className="font-display font-bold tabular-nums shrink-0">
                    +◆ {result.nearMissBonusFluxite ?? 0}
                  </span>
                </div>
              )}

              {!isMobile && result.sponsorId && SPONSOR_CONTRACTS[result.sponsorId] && (
                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded border text-xs ${
                    result.sponsorCompleted
                      ? 'bg-[#101c22] border-teal-400/45 text-teal-200'
                      : 'bg-[#111522] border-slate-700/40 text-amber-100/60'
                  }`}
                >
                  <span className="min-w-0 break-words">
                    {strings.sponsorContract}:{' '}
                    {pickLoc(
                      language,
                      SPONSOR_CONTRACTS[result.sponsorId].factionEn,
                      SPONSOR_CONTRACTS[result.sponsorId].factionRu,
                    )}
                  </span>
                  <span className="font-display font-bold tabular-nums shrink-0">
                    {result.sponsorCompleted
                      ? `+◆ ${result.sponsorBonusFluxite ?? 0} · +${result.sponsorBonusReputation ?? 0} Rep`
                      : '—'}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 px-3 py-2 rounded bg-[#141928] border border-amber-500/30 text-xs sm:text-sm">
                <span className="font-display text-amber-200">{strings.totalEarned}</span>
                <div className="flex items-center gap-3 tabular-nums">
                  <span
                    data-testid="results-season-points"
                    className="font-mono text-xs font-bold text-cyan-300"
                  >
                    +{computeSeasonPointsForPlacement(result.placement, result.dnf)}{' '}
                    {language === 'ru' || language === 'uk' ? 'очк. сезона' : 'season pts'}
                  </span>
                  <span className="font-display font-bold text-amber-300">
                    +◆ {result.totalFluxiteEarned}
                  </span>
                </div>
              </div>

              {/* Fixated Permanent Traits */}
              {result.newlyFixatedTraits.length > 0 && (
                <div className="space-y-1">
                  <div className="text-xs font-display text-teal-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{strings.fixatedTraits}</span>
                  </div>
                  <div className="space-y-1">
                    {result.newlyFixatedTraits.map((id) => {
                      const m = MUTATIONS[id];
                      return (
                        <div
                          key={id}
                          className="bg-[#101c22] border border-teal-500/35 rounded px-2.5 py-1.5 text-xs break-words"
                        >
                          <span className="font-display font-bold" style={{ color: m.colorHex }}>
                            {pickLoc(language, m.nameEn, m.nameRu)}
                          </span>
                          {!isMobile && (
                            <span className="text-amber-100/75 ml-2">
                              {pickLoc(language, m.descEn, m.descRu)}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Hull Damage Summary ("Корпус") grouped by named source */}
              <div
                data-testid="finish-hull-summary"
                className="rounded-lg bg-[#0d121d] border border-amber-500/20 p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[11px] font-display uppercase tracking-wider text-amber-200/85">
                  <span className="flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-300" />
                    <span>{strings.hullSources}</span>
                  </span>
                  <span className="font-mono text-amber-300/75 tabular-nums">
                    {damageSummary.length === 0 ? '0' : `${damageLog.length} ${strings.hitsLabel}`}
                  </span>
                </div>
                {damageSummary.length === 0 ? (
                  <div className="text-[11px] text-teal-200/80">{strings.noDamageRecorded}</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {damageSummary.map((item) => (
                      <div
                        key={item.sourceId}
                        className="flex items-center justify-between gap-2 rounded bg-[#090d16] px-2.5 py-1 text-[11px]"
                      >
                        <span className="text-amber-100/90 truncate">
                          {pickLoc(language, item.nameEn, item.nameRu)} ({item.hits})
                        </span>
                        <span className="font-mono font-bold text-rose-300 tabular-nums shrink-0">
                          -{item.totalDamage}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Subsystem Integrity Summary (Desktop) */}
              {!isMobile && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] text-amber-100/75 tabular-nums">
                  <div className="bg-[#0e121d] rounded py-1.5 px-1.5 truncate">
                    {strings.engine}: {Math.round(result.damageReport.engine)}%
                  </div>
                  <div className="bg-[#0e121d] rounded py-1.5 px-1.5 truncate">
                    {strings.steering}: {Math.round(result.damageReport.steering)}%
                  </div>
                  <div className="bg-[#0e121d] rounded py-1.5 px-1.5 truncate">
                    {strings.suspension}: {Math.round(result.damageReport.suspension)}%
                  </div>
                  <div className="bg-[#0e121d] rounded py-1.5 px-1.5 truncate">
                    {strings.armor}: {Math.round(result.damageReport.armor)}%
                  </div>
                </div>
              )}

              {/* Pack Lineup & Mutated NPC Roster */}
              {result.packLineup && result.packLineup.length > 0 && (
                <div
                  data-testid="finish-pack-mutations"
                  className="rounded-lg bg-[#0d121d] border border-teal-500/25 p-2.5 space-y-1.5"
                >
                  <div className="text-[11px] font-display uppercase tracking-wider text-teal-200/90">
                    {pickLoc(language, 'Pack Lineup & Mutations', 'Построение полка и мутации')}
                  </div>
                  <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                    {result.packLineup.map((row) => {
                      const ch =
                        row.isPlayer || row.id === 'player'
                          ? CHARACTERS.taka
                          : CHARACTERS[row.id];
                      return (
                        <div
                          key={`${row.placement}:${row.id}`}
                          className={`flex items-center justify-between gap-2 rounded px-2 py-1 text-[11px] ${
                            row.isPlayer
                              ? 'bg-teal-950/55 border border-teal-400/40 text-teal-100'
                              : 'bg-[#090d16] text-amber-100/90'
                          }`}
                        >
                          <span className="truncate font-display">
                            <span className="font-mono text-amber-300 mr-1.5">#{row.placement}</span>
                            {ch ? pickLoc(language, ch.nameEn, ch.nameRu) : row.id}
                            {row.isPlayer ? (language === 'ru' ? ' (Вы)' : ' (You)') : ''}
                          </span>
                          <span className="flex items-center gap-1 shrink-0 text-[10px]">
                            <span className="font-mono text-amber-200/70">
                              {language === 'ru' ? `Ст.${row.growthStage}` : `St.${row.growthStage}`}
                            </span>
                            {row.traits.length === 0 ? (
                              <span className="text-slate-400">—</span>
                            ) : (
                              row.traits.map((tid) => (
                                <span
                                  key={tid}
                                  className="px-1.5 py-0.5 rounded bg-black/45 font-display"
                                  style={{ color: MUTATIONS[tid]?.colorHex ?? '#7FD9A6' }}
                                >
                                  {pickLoc(language, MUTATIONS[tid]?.nameEn ?? tid, MUTATIONS[tid]?.nameRu ?? tid)}
                                </span>
                              ))
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="shrink-0 flex items-center justify-between gap-3 px-3.5 py-2 sm:px-6 sm:py-4 border-t border-amber-500/25 bg-[#0c0f18]">
          {result.dnf ? (
            <>
              <button
                type="button"
                data-testid="death-restart-segment"
                onClick={onRestartSegment ?? onRetry}
                className="flux-btn px-3.5 sm:px-4 py-2 rounded-md text-xs flex items-center gap-1.5 min-h-[42px]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>{strings.fromSegmentStart}</span>
              </button>

              <button
                type="button"
                data-testid="death-from-checkpoint"
                onClick={onRecoverCheckpoint ?? onRetry}
                className="flux-btn-primary px-5 sm:px-6 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-bold flex items-center gap-2 min-h-[42px]"
              >
                <Flag className="w-4 h-4 shrink-0" />
                <span>
                  {strings.fromCheckpoint}
                  {(result.lastCheckpointKm ?? 0) > 0
                    ? ` (${(result.lastCheckpointKm ?? 0).toFixed(1)} ${strings.kmUnit})`
                    : ''}
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onRetry}
                className="flux-btn px-3.5 sm:px-4 py-2 rounded-md text-xs flex items-center gap-1.5 min-h-[42px]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>{strings.restartStage}</span>
              </button>

              <button
                type="button"
                data-start="true"
                onClick={onContinue}
                className="flux-btn-primary px-5 sm:px-6 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-bold flex items-center gap-2 min-h-[42px]"
              >
                <span>{strings.continueGame}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
