import React, { useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Settings,
  Map,
  Home,
  Radio,
  Crosshair,
} from 'lucide-react';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import { SPONSOR_CONTRACTS, summarizeDamageBySource } from '../game/rules';
import type { LanguageCode, RaceHudSnapshot, SponsorId, StageConfig } from '../game/types';

interface PauseModalProps {
  strings: UiStrings;
  isFullscreen: boolean;
  isMobile?: boolean;
  stage?: StageConfig | null;
  hud?: RaceHudSnapshot | null;
  activeSponsor?: SponsorId | null;
  language?: LanguageCode;
  lastSavedAt?: number;
  onManualSave?: () => void;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onConfirmChapterSelect: () => void;
  onReturnMenu: () => void;
  onToggleFullscreen: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  strings,
  isFullscreen,
  isMobile = false,
  stage,
  hud,
  activeSponsor,
  language = 'en',
  lastSavedAt,
  onManualSave,
  onResume,
  onRestart,
  onOpenSettings,
  onConfirmChapterSelect,
  onReturnMenu,
  onToggleFullscreen,
}) => {
  const [confirmingChapter, setConfirmingChapter] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const ru = language === 'ru' || language === 'uk';
  const sponsorDef = activeSponsor ? SPONSOR_CONTRACTS[activeSponsor] : null;
  const subColor = (val: number) =>
    val > 65 ? '#7FD9A6' : val > 35 ? '#f5b15d' : '#ff6b52';

  const nemesisRacer = hud?.nemesisId
    ? hud.minimapRacers.find((r) => r.id === hud.nemesisId)
    : undefined;

  const savedClock = lastSavedAt
    ? `${String(new Date(lastSavedAt).getHours()).padStart(2, '0')}:${String(new Date(lastSavedAt).getMinutes()).padStart(2, '0')}:${String(new Date(lastSavedAt).getSeconds()).padStart(2, '0')}`
    : '--:--:--';

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6"
      style={{ background: 'rgba(5, 8, 13, 0.84)' }}
      data-testid="pause-modal"
    >
      {/* Dramatic asymmetric cosmo-futuristic monolith (zero backdrop-blur) */}
      <div
        className="w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] flex flex-col sm:flex-row overflow-hidden"
        style={{
          background:
            'linear-gradient(155deg, rgba(13, 19, 29, 0.98) 0%, rgba(7, 10, 16, 0.99) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.34)',
          clipPath: 'polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)',
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(127, 217, 166, 0.16)',
        }}
      >
        {/* Left Action Rail */}
        <div
          className="sm:w-64 shrink-0 flex flex-col justify-between p-5 sm:p-6"
          style={{
            borderBottom: isMobile ? '1px solid rgba(56, 189, 248, 0.16)' : undefined,
            borderRight: !isMobile ? '1px solid rgba(56, 189, 248, 0.16)' : undefined,
            background: 'linear-gradient(180deg, rgba(18, 26, 38, 0.58) 0%, rgba(8, 11, 17, 0.3) 100%)',
          }}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.26em] text-cyan-300/85">
                  {ru ? 'Арх-9 · Пауза' : 'Arch-9 · Hold'}
                </div>
                <h2 className="text-2xl font-display font-bold tracking-wide text-amber-50 uppercase mt-0.5">
                  {strings.pause}
                </h2>
              </div>
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
                className="w-8 h-8 flex items-center justify-center text-cyan-100/75 hover:text-cyan-50 hover:bg-cyan-500/10 cursor-pointer"
                style={{ border: '1px solid rgba(56, 189, 248, 0.25)' }}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
            {stage && (
              <div className="mt-3 text-xs font-mono text-cyan-100/75 leading-snug">
                {ru ? 'Этап' : 'Stage'} {stage.stageNumber} ·{' '}
                <span className="text-amber-50">
                  {pickLoc(language, stage.titleEn, stage.titleRu)}
                </span>
              </div>
            )}
            <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-[#7FD9A6]/90 tabular-nums border-t border-cyan-500/15 pt-2">
              <span>{ru ? 'АВТОСОХР.' : 'AUTOSAVE'}</span>
              <span>{savedClock}</span>
            </div>
          </div>

          {confirmingChapter ? (
            <div className="space-y-3 mt-6">
              <p className="text-xs text-amber-100/85 leading-relaxed">
                {strings.confirmChapterLeave}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmingChapter(false)}
                  className="py-2.5 text-xs font-display text-amber-100/85 hover:bg-white/5 cursor-pointer"
                  style={{ border: '1px solid rgba(56, 189, 248, 0.3)' }}
                >
                  {strings.confirmNo}
                </button>
                <button
                  type="button"
                  onClick={onConfirmChapterSelect}
                  className="py-2.5 text-xs font-display font-bold text-[#080b0f] cursor-pointer"
                  style={{ background: '#38bdf8' }}
                >
                  {strings.confirmYes}
                </button>
              </div>
            </div>
          ) : (
            <nav className="flex flex-col gap-1.5 mt-5">
              <button
                type="button"
                onClick={onResume}
                className="w-full py-3 px-4 font-display text-xs uppercase tracking-wider font-bold text-[#061014] flex items-center gap-2.5 cursor-pointer transition-transform active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #7FD9A6 0%, #38bdf8 100%)',
                  clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                }}
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{strings.resume}</span>
              </button>

              {onManualSave && (
                <button
                  type="button"
                  data-testid="pause-save-btn"
                  onClick={() => {
                    onManualSave();
                    setJustSaved(true);
                    window.setTimeout(() => setJustSaved(false), 1800);
                  }}
                  className="w-full py-2.5 px-3 text-left font-mono text-xs text-[#7FD9A6] hover:bg-emerald-500/10 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  style={{ borderBottom: '1px solid rgba(127, 217, 166, 0.22)' }}
                >
                  <span>{justSaved ? (ru ? '✓ Сохранено' : '✓ Saved') : ru ? 'Сохранить игру' : 'Save Game'}</span>
                  <span className="text-[10px] tabular-nums opacity-75">{savedClock}</span>
                </button>
              )}

              {[
                { icon: RotateCcw, label: strings.restartStage, onClick: onRestart },
                { icon: Settings, label: strings.settings, onClick: onOpenSettings },
                { icon: Map, label: strings.chapterSelect, onClick: () => setConfirmingChapter(true) },
                { icon: Home, label: strings.returnMenu, onClick: onReturnMenu },
              ].map(({ icon: Icon, label, onClick }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  className="w-full py-2.5 px-3 text-left font-mono text-xs text-slate-200 hover:text-cyan-50 hover:bg-cyan-500/10 flex items-center gap-2.5 transition-colors cursor-pointer"
                  style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-300/80 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Right Telemetry Ledger (Clean hairline rows, tabular monospace numbers) */}
        {hud && !confirmingChapter && (
          <div className="flex-1 min-w-0 p-5 sm:p-6 overflow-y-auto space-y-5">
            {/* Hero Position / Distance / Hull Readout */}
            <div className="grid grid-cols-3 gap-4 pb-4" style={{ borderBottom: '1px solid rgba(216, 154, 74, 0.16)' }}>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/60">
                  {strings.position}
                </div>
                <div className="text-3xl font-display font-bold text-amber-300 tabular-nums leading-none mt-1">
                  {hud.position}
                  <span className="text-sm text-amber-100/50">/{hud.totalRacers}</span>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/60">
                  {ru ? 'Дистанция' : 'Distance'}
                </div>
                <div className="text-xl font-mono font-bold text-amber-50 tabular-nums leading-none mt-2">
                  {hud.distanceKm.toFixed(1)}
                  <span className="text-[11px] text-amber-100/55">/{hud.totalDistanceKm} {strings.kmUnit}</span>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/60">
                  {ru ? 'Корпус' : 'Hull'}
                </div>
                <div
                  className="text-2xl font-mono font-bold tabular-nums leading-none mt-1.5"
                  style={{
                    color: subColor(Math.round((hud.durability / Math.max(1, hud.maxDurability)) * 100)),
                  }}
                >
                  {Math.round((hud.durability / Math.max(1, hud.maxDurability)) * 100)}%
                </div>
              </div>
            </div>

            {/* Active Peloton / Nemesis / Multiplayer Context */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono">
              {nemesisRacer && (
                <div className="flex items-center gap-1.5 text-rose-300">
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>
                    {ru ? 'Немезида:' : 'Nemesis:'}{' '}
                    <strong className="text-rose-200">
                      {pickLoc(language, nemesisRacer.nameEn ?? nemesisRacer.id, nemesisRacer.nameRu ?? nemesisRacer.id)}
                    </strong>
                  </span>
                </div>
              )}
              {hud.multiplayerRoomCode && (
                <div className="flex items-center gap-1.5 text-[#7FD9A6]">
                  <Radio className="w-3.5 h-3.5" />
                  <span>
                    {hud.multiplayerRoomCode} · {(hud.multiplayerPeersCount ?? 0) + 1} {ru ? 'пилот.' : 'online'}
                  </span>
                </div>
              )}
              {sponsorDef && (
                <div className="text-amber-200/75">
                  {pickLoc(language, sponsorDef.factionEn, sponsorDef.factionRu)}
                </div>
              )}
            </div>

            {/* Subsystems — sleek thin hairline bars */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-200/65">
                {strings.subsystemsTitle}
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
                {[
                  { label: strings.engine, val: Math.round(hud.subsystems.engine) },
                  { label: strings.steering, val: Math.round(hud.subsystems.steering) },
                  { label: strings.suspension, val: Math.round(hud.subsystems.suspension) },
                  { label: strings.armor, val: Math.round(hud.subsystems.armor) },
                ].map((s) => (
                  <div key={s.label} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono tabular-nums">
                      <span className="text-amber-100/70 truncate">{s.label}</span>
                      <span style={{ color: subColor(s.val) }}>{s.val}%</span>
                    </div>
                    <div className="h-[2px] w-full bg-white/10">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${s.val}%`, backgroundColor: subColor(s.val) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Field Quest & Damage Journal */}
            <div
              className="pt-3 space-y-2"
              style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)' }}
              data-testid="pause-damage-journal"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/65">
                <span>{strings.damageJournal}</span>
                <span className="tabular-nums text-amber-300/80">
                  {hud.damageLog.length} {strings.hitsLabel}
                </span>
              </div>
              {hud.damageLog.length === 0 ? (
                <div className="text-[11px] font-mono text-[#7FD9A6]/80">
                  {strings.noDamageRecorded}
                </div>
              ) : (
                <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                  {summarizeDamageBySource(hud.damageLog)
                    .slice(0, 4)
                    .map((entry) => (
                      <div
                        key={entry.sourceId}
                        className="flex items-center justify-between text-[11px] font-mono py-1"
                        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
                      >
                        <span className="text-amber-100/85 truncate">
                          {pickLoc(language, entry.nameEn, entry.nameRu)} ×{entry.hits}
                        </span>
                        <span className="text-rose-300 tabular-nums shrink-0">-{entry.totalDamage}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
