import React, { useMemo } from 'react';
import { FileText, ShieldAlert, X } from 'lucide-react';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import { summarizeDamageBySource } from '../game/rules';
import type { DamageLogEntry, LanguageCode } from '../game/types';

interface DamageJournalModalProps {
  damageLog: DamageLogEntry[];
  durability: number;
  maxDurability: number;
  language: LanguageCode;
  strings: UiStrings;
  onClose: () => void;
}

function formatMMSS(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const DamageJournalModal: React.FC<DamageJournalModalProps> = ({
  damageLog,
  durability,
  maxDurability,
  language,
  strings,
  onClose,
}) => {
  const summary = useMemo(() => summarizeDamageBySource(damageLog), [damageLog]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={strings.damageJournal}
      data-testid="damage-journal-modal"
      className="fixed inset-0 z-35 flex items-center justify-center p-2 sm:p-5 bg-black/82"
    >
      <div className="flux-panel rounded-xl w-full max-w-2xl max-h-[calc(100dvh-1.2rem)] flex flex-col overflow-hidden">
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-amber-500/25 px-4 py-2.5 sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-display font-bold text-amber-100 truncate">
                {strings.damageJournal}
              </h2>
              <div className="text-[11px] font-mono text-amber-200/75 tabular-nums">
                {strings.hull}: {Math.round(durability)}/{maxDurability} · Tab / Esc
              </div>
            </div>
          </div>

          <button
            type="button"
            data-testid="damage-journal-close"
            onClick={onClose}
            aria-label={strings.close}
            className="flux-btn w-9 h-9 rounded flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flux-scroll flex-1 min-h-0 p-4 sm:p-5 space-y-4">
          {damageLog.length === 0 ? (
            <div className="rounded-lg bg-[#0d121d] border border-teal-500/25 px-4 py-6 text-center text-sm text-teal-200/85">
              {strings.noDamageRecorded}
            </div>
          ) : (
            <>
              {/* Grouped Totals by Source ("Корпус") */}
              <div className="space-y-2">
                <div className="text-xs font-display uppercase tracking-wider text-amber-300/90 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{strings.hullSources}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {summary.map((item) => (
                    <div
                      key={item.sourceId}
                      className="flex items-center justify-between gap-2 rounded bg-[#0f1523] border border-amber-500/25 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-amber-100 truncate">
                          {pickLoc(language, item.nameEn, item.nameRu)}
                        </div>
                        <div className="text-[10px] font-mono text-amber-200/60 tabular-nums">
                          {item.hits} {strings.hitsLabel}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-rose-300 tabular-nums shrink-0">
                        -{item.totalDamage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chronological Hit Log */}
              <div className="space-y-1.5">
                <div className="text-xs font-display uppercase tracking-wider text-amber-200/75">
                  {pickLoc(language, 'Chronological Log', 'Хронология попаданий')}
                </div>
                <div className="rounded-lg bg-[#0b0f19] border border-amber-500/20 divide-y divide-amber-500/10 max-h-64 overflow-y-auto">
                  {[...damageLog].reverse().map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs tabular-nums"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-amber-300/80 shrink-0">
                          {formatMMSS(entry.elapsedSec)}
                        </span>
                        <span className="text-amber-50 font-display truncate">
                          {pickLoc(language, entry.nameEn, entry.nameRu)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 font-mono">
                        <span className="text-rose-300 font-bold">-{entry.damage}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
