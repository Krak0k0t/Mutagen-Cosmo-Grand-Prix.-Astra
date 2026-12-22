import React, { useMemo } from 'react';
import { Feather, Lock, Radio, RotateCcw, Unlock, Waves, Zap } from 'lucide-react';
import { MUTATIONS } from '../game/data/mutations';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import type { LanguageCode, MutationId, RaceHudSnapshot } from '../game/types';

const SPEED_STEPS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const KEY_HINT_RU = 'W/S Ступень · A/D Крен · Shift Грави-дрейф · F Прыжок · Q Сальто · X Импульс · G Прыжок+План. · E Форсаж';
const KEY_HINT_EN = 'W/S Step · A/D Bank · Shift Gravi-Drift · F Jump · Q Flip · X Repel · G Jump+Glide · E Surge';

function categoryShape(category: string, colorblindMode: boolean): string | null {
  if (!colorblindMode) return null;
  if (category === 'boon') return '◆';
  if (category === 'wild') return '▲';
  if (category === 'incident') return '✕';
  return '●';
}

interface DesktopControlsProps {
  hud: RaceHudSnapshot;
  language: LanguageCode;
  strings: UiStrings;
  colorblindMode?: boolean;
  onTouchAbility: () => void;
  onTouchBackflip?: () => void;
  onTouchRepel?: () => void;
  onTouchGlide?: (active: boolean) => void;
  onDeployBait?: () => void;
  onHoverTip: (tip: string | null) => void;
}

export const DesktopControls: React.FC<DesktopControlsProps> = ({
  hud,
  language,
  strings,
  colorblindMode = false,
  onTouchAbility,
  onTouchBackflip,
  onTouchRepel,
  onTouchGlide,
  onDeployBait,
  onHoverTip,
}) => {
  const dosePct = Math.max(0, Math.min(100, hud.dose));
  const keyHintText = language === 'ru' || language === 'uk' ? KEY_HINT_RU : KEY_HINT_EN;

  const boonsKey = hud.sessionBoons.join(',');
  const buffsKey = hud.activeBuffs.map((b) => b.id).join(',');
  const visibleMutationIds = useMemo(() => {
    const out: MutationId[] = [];
    if (boonsKey) {
      const parts = boonsKey.split(',');
      for (let i = 0; i < parts.length && out.length < 4; i++) {
        const id = parts[i] as MutationId;
        if (id && !out.includes(id)) out.push(id);
      }
    }
    if (buffsKey) {
      const parts = buffsKey.split(',');
      for (let i = 0; i < parts.length && out.length < 4; i++) {
        const id = parts[i] as MutationId;
        if (id && !out.includes(id)) out.push(id);
      }
    }
    return out;
  }, [boonsKey, buffsKey]);

  const baitActiveSec = hud.baitActiveSec ?? 0;
  const baitCooldownSec = hud.baitCooldownSec ?? 0;

  return (
    <div className="flex flex-col items-end gap-1.5 pointer-events-auto">
      <div className="flex items-end gap-2.5">
        {/* Persistent Visible Mutation Strip & [E] Flux Surge Slot (§2.20) */}
        <div
          data-testid="hud-mutations-surge-strip"
          className="flex items-end gap-2 pointer-events-auto"
        >
          {visibleMutationIds.length > 0 && (
            <div
              data-testid="hud-active-mutations"
              className="flex flex-col items-end gap-1 pointer-events-none"
            >
              {visibleMutationIds.map((id) => {
                const def = MUTATIONS[id];
                if (!def) return null;
                let activeBuff: (typeof hud.activeBuffs)[number] | undefined;
                for (let bi = 0; bi < hud.activeBuffs.length; bi++) {
                  if (hud.activeBuffs[bi].id === id) {
                    activeBuff = hud.activeBuffs[bi];
                    break;
                  }
                }
                const shape = categoryShape(def.category, colorblindMode) ?? (def.category === 'boon' ? '◆' : '▲');
                const abilityLabel = pickLoc(
                  language,
                  def.abilityLabelEn ?? def.descEn,
                  def.abilityLabelRu ?? def.descRu,
                );
                return (
                  <div
                    key={id}
                    data-testid={`hud-mutation-${id}`}
                    className="flux-panel-subtle rounded px-2 py-0.5 text-[11px] flex items-center gap-1.5"
                    style={{ borderColor: `${def.colorHex}66` }}
                  >
                    <span className="font-bold text-[10px]" style={{ color: def.colorHex }}>
                      {shape}
                    </span>
                    <span
                      className="font-display font-semibold flux-text-shadow"
                      style={{ color: def.colorHex }}
                    >
                      {pickLoc(language, def.nameEn, def.nameRu)}
                    </span>
                    <span className="text-[9px] font-mono text-amber-100/80">
                      {abilityLabel}
                    </span>
                    {activeBuff && activeBuff.durationSec > 0 && (
                      <span className="text-[9px] font-mono text-teal-300 tabular-nums">
                        {Math.ceil(activeBuff.remainingSec)}s
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {onTouchBackflip && (
            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-backflip-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                onTouchBackflip();
              }}
              onMouseEnter={() =>
                onHoverTip(language === 'ru' ? 'Сальто-бэкфлип [Q] (отдельно от прыжка)' : 'Backflip [Q] (separate from jump)')
              }
              onMouseLeave={() => onHoverTip(null)}
              aria-label="Backflip"
              className={`flux-btn rounded-md w-12 h-14 flex flex-col items-center justify-center gap-0.5 ${
                hud.backflipActive
                  ? 'border-amber-300 text-amber-200'
                  : (hud.backflipCooldownSec ?? 0) <= 0
                    ? 'border-amber-500/50 text-amber-100'
                    : 'border-slate-700 text-slate-400'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="text-[9px] font-display font-semibold tabular-nums">
                {(hud.backflipCooldownSec ?? 0) > 0 ? `${Math.ceil(hud.backflipCooldownSec ?? 0)}s` : '[Q]'}
              </span>
            </button>
          )}

          {onTouchRepel && (
            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-repel-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                onTouchRepel();
              }}
              onMouseEnter={() =>
                onHoverTip(language === 'ru' ? 'Импульс отпугивания фауны [X] (72 м)' : 'Fauna repel pulse [X] (72 m)')
              }
              onMouseLeave={() => onHoverTip(null)}
              aria-label="Repel pulse"
              className={`flux-btn rounded-md w-12 h-14 flex flex-col items-center justify-center gap-0.5 ${
                (hud.repelCooldownSec ?? 0) <= 0
                  ? 'border-[#7FD9A6]/70 text-[#7FD9A6]'
                  : 'border-slate-700 text-slate-400'
              }`}
            >
              <Waves className="w-3.5 h-3.5" />
              <span className="text-[9px] font-display font-semibold tabular-nums">
                {(hud.repelCooldownSec ?? 0) > 0 ? `${Math.ceil(hud.repelCooldownSec ?? 0)}s` : '[X]'}
              </span>
            </button>
          )}

          {onTouchGlide && (
            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-glide-btn"
              onPointerDown={(e) => {
                e.currentTarget.blur();
                onTouchGlide(true);
              }}
              onPointerUp={() => onTouchGlide(false)}
              onPointerLeave={() => onTouchGlide(false)}
              onMouseEnter={() =>
                onHoverTip(language === 'ru' ? 'Планирование [G] (удерживать над обрывами)' : 'Glide [G] (hold over ravines)')
              }
              onMouseLeave={() => onHoverTip(null)}
              aria-label="Glide"
              className={`flux-btn rounded-md w-12 h-14 flex flex-col items-center justify-center gap-0.5 overflow-hidden relative ${
                hud.isGliding
                  ? 'border-[#7FD9A6] text-[#7FD9A6]'
                  : 'border-sky-400/50 text-sky-200'
              }`}
            >
              <Feather className="w-3.5 h-3.5 relative z-10" />
              <span className="text-[9px] font-display font-semibold tabular-nums relative z-10">
                [G]
              </span>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900">
                <div
                  className="h-full bg-[#7FD9A6]"
                  style={{ width: `${Math.max(0, Math.min(100, hud.glideFuelPct ?? 100))}%` }}
                />
              </div>
            </button>
          )}

          {onDeployBait && (
            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-bait-marker-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                onDeployBait();
              }}
              onMouseEnter={() =>
                onHoverTip(
                  `${strings.baitMarker} [B] (${
                    baitActiveSec > 0
                      ? `${Math.ceil(baitActiveSec)}s`
                      : baitCooldownSec > 0
                        ? `${Math.ceil(baitCooldownSec)}s`
                        : '15s'
                  })`,
                )
              }
              onMouseLeave={() => onHoverTip(null)}
              aria-label={strings.baitMarker}
              className={`flux-btn rounded-md w-12 h-14 flex flex-col items-center justify-center gap-0.5 ${
                baitActiveSec > 0
                  ? 'border-[#7FD9A6] text-[#7FD9A6]'
                  : baitCooldownSec <= 0
                    ? 'border-amber-400/75 text-amber-200'
                    : 'border-slate-600/60 text-slate-300'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span className="text-[9px] font-display font-semibold tabular-nums flux-text-shadow">
                {baitActiveSec > 0
                  ? `${Math.ceil(baitActiveSec)}s`
                  : baitCooldownSec > 0
                    ? `${Math.ceil(baitCooldownSec)}s`
                    : '[B]'}
              </span>
            </button>
          )}

          <button
            type="button"
            tabIndex={-1}
            data-testid="hud-flux-surge-btn"
            onClick={(e) => {
              e.currentTarget.blur();
              onTouchAbility();
            }}
            onMouseEnter={() =>
              onHoverTip(`${strings.fluxSurge} [E] · ${strings.quickWheel}`)
            }
            onMouseLeave={() => onHoverTip(null)}
            aria-label={strings.fluxSurge}
            className={`relative flux-btn rounded-md w-14 h-14 flex flex-col items-center justify-center gap-0.5 overflow-hidden ${
              (hud.dashActiveSec ?? 0) > 0
                ? 'border-[#7FD9A6] text-[#7FD9A6]'
                : hud.abilityCooldown <= 0
                  ? 'border-teal-400/75 text-teal-200'
                  : 'border-slate-600/60 text-slate-300'
            }`}
          >
            <svg
              viewBox="0 0 36 36"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none -rotate-90 opacity-85"
            >
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth="2.4"
              />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke={hud.abilityCooldown <= 0 ? '#7FD9A6' : '#38bdf8'}
                strokeWidth="2.4"
                strokeDasharray="94.25"
                strokeDashoffset={
                  hud.abilityCooldown <= 0
                    ? 0
                    : Math.max(
                        0,
                        Math.min(
                          94.25,
                          94.25 * (hud.abilityCooldown / Math.max(1, hud.abilityMaxCooldown)),
                        ),
                      )
                }
              />
            </svg>
            <Zap className="w-3.5 h-3.5 relative z-10" />
            <span className="text-[9px] font-display font-bold tabular-nums leading-none flux-text-shadow relative z-10">
              {hud.abilityCooldown > 0
                ? `${Math.ceil(hud.abilityCooldown)}s`
                : hud.dashForm === 'escape_teleport'
                  ? '30M'
                  : hud.dashForm === 'air_flash'
                    ? '+5M'
                    : '[E]'}
            </span>
          </button>
        </div>

        {/* Stepped Speedometer (0..8) & Dosimeter */}
        <div className="instrument flux-panel-subtle rounded-md px-3.5 py-2 min-w-[208px] pointer-events-none">
          {hud.wormWaveSurfing && (
            <div
              data-testid="hud-wave-surf-active"
              className="text-[10px] font-display font-semibold text-[#7FD9A6] tracking-wide mb-0.5 flux-text-shadow"
            >
              {strings.waveSurfBonus}
            </div>
          )}
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <div className="text-[10px] font-display text-amber-200/75 tabular-nums flux-text-shadow">
                {strings.speed} · {strings.speedStep} {hud.speedStep}/8
              </div>
              <div className="velocity text-2xl sm:text-3xl font-display font-bold text-amber-50 tabular-nums leading-none flux-text-shadow">
                {hud.speedKmh}
              </div>
            </div>
            <div className="text-right">
              <span className="altimeter" data-warning={hud.altitudeM>=12}>ALT {hud.altitudeM.toFixed(1)} / 15 m</span>
              <div className="text-[10px] font-display text-teal-300/85 flux-text-shadow">
                {strings.dose}
              </div>
              <div className="text-lg font-display font-bold text-teal-300 tabular-nums leading-none flux-text-shadow">
                {dosePct}
                <span className="text-xs text-teal-200/65">/100</span>
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-8 gap-1 mt-1.5"
            aria-label={`${strings.speedStep} ${hud.speedStep}/8`}
          >
            {SPEED_STEPS.map((step) => (
              <div
                key={step}
                className={`h-1.5 rounded-xs transition-colors duration-75 ${
                  step <= hud.speedStep
                    ? step >= 7
                      ? 'bg-teal-300'
                      : 'bg-amber-400'
                    : 'bg-slate-800'
                }`}
              />
            ))}
          </div>

          <div className="h-1.5 bg-slate-900 rounded-sm overflow-hidden border border-teal-500/25 mt-1.5">
            <div
              className="h-full bg-teal-400 transition-all duration-100"
              style={{ width: `${dosePct}%` }}
            />
          </div>

          {/* Honesty Segment Distance Counter & Thin Route Progress Bar */}
          <div className="mt-1.5 pt-1 border-t border-amber-500/15">
            <div className="flex items-center justify-between text-[10px] font-mono text-amber-100/85 tabular-nums">
              <span className="flex items-center gap-1">
                {hud.segmentGateOpen ? (
                  <Unlock className="w-3 h-3 text-teal-300" aria-hidden="true" />
                ) : (
                  <Lock className="w-3 h-3 text-amber-400" aria-hidden="true" />
                )}
                <span>
                  {hud.distanceKm.toFixed(1)} / {hud.totalDistanceKm} {strings.kmUnit}
                </span>
              </span>
              <span className="text-amber-200/65 text-[9px] font-display">
                {strings.segment} {hud.segment}/{hud.totalSegments}
              </span>
            </div>
            <div className="h-1 bg-slate-900 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full transition-all duration-150 ${
                  hud.segmentGateOpen ? 'bg-teal-300' : 'bg-amber-400'
                }`}
                style={{ width: `${Math.round(Math.max(0, Math.min(1, hud.distanceKm/Math.max(1,hud.totalDistanceKm))) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Compact Unobtrusive PC Keybinding Hint Row */}
      <div className="flux-panel-subtle rounded px-2.5 py-1 text-[10px] font-display text-amber-100/80 tracking-wide leading-tight text-right max-w-[224px] pointer-events-none flux-text-shadow">
        {keyHintText}
      </div>
    </div>
  );
};
