import React, { useEffect, useRef, useState } from 'react';
import { Feather, RotateCcw, ChevronUp, Hand, MoveHorizontal, Radio, Waves, Zap } from 'lucide-react';
import type { UiStrings } from '../game/data/i18n';
import type { RaceHudSnapshot } from '../game/types';

interface MobileControlsProps {
  hud: RaceHudSnapshot;
  strings: UiStrings;
  steerSensitivity?: number;
  autoGas?: boolean;
  onTouchSteer: (steer: number) => void;
  onTouchThrottle: (throttle: number) => void;
  onTouchDrift: (drift: boolean) => void;
  onTouchHop: () => void;
  onTouchAbility: () => void;
  onTouchBackflip?: () => void;
  onTouchRepel?: () => void;
  onTouchGlide?: (active: boolean) => void;
  onDeployBait?: () => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  hud,
  strings,
  steerSensitivity = 1,
  autoGas = false,
  onTouchSteer,
  onTouchThrottle,
  onTouchDrift,
  onTouchAbility,
  onTouchHop,
  onTouchBackflip,
  onTouchRepel,
  onTouchGlide,
  onDeployBait,
}) => {
  const steerPointerRef = useRef<{
    id: number;
    startX: number;
    downAt: number;
    committed: boolean;
    timer: number | null;
  } | null>(null);
  const gasPointerIdRef = useRef<number | null>(null);
  const brakePointerIdRef = useRef<number | null>(null);
  const surgeStateRef = useRef<{ id: number | null; timer: number | null }>({ id: null, timer: null });

  const [steerUi, setSteerUi] = useState<{ active: boolean; x: number; y: number; norm: number }>({
    active: false,
    x: 0,
    y: 0,
    norm: 0,
  });
  const [gasHeld, setGasHeld] = useState(false);
  const [brakeHeld, setBrakeHeld] = useState(false);
  const [surgePressed, setSurgePressed] = useState(false);
  const [showSteerHint, setShowSteerHint] = useState(true);
  const manualBrakeUntilRef = useRef<number>(0);

  // Auto-fade the steering gesture hint 3s after race start
  useEffect(() => {
    const t = window.setTimeout(() => setShowSteerHint(false), 3000);
    return () => window.clearTimeout(t);
  }, []);

  // Optional Auto-Gas mode
  useEffect(() => {
    if (!autoGas) return;
    if (gasHeld || brakeHeld) return;
    if (performance.now() < manualBrakeUntilRef.current) return;
    if (hud.speedStep === 0) {
      onTouchThrottle(0.55);
      const t = window.setTimeout(() => {
        if (gasPointerIdRef.current === null && brakePointerIdRef.current === null) {
          onTouchThrottle(0);
        }
      }, 110);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [autoGas, hud.speedStep, gasHeld, brakeHeld, onTouchThrottle]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (steerPointerRef.current?.timer) window.clearTimeout(steerPointerRef.current.timer);
      if (surgeStateRef.current.timer) window.clearTimeout(surgeStateRef.current.timer);
    };
  }, []);

  const safeCapture = (el: HTMLElement, pointerId: number) => {
    try {
      el.setPointerCapture(pointerId);
    } catch {
      // Ignore synthetic capture restrictions
    }
  };

  // --- LEFT-HALF INVISIBLE STEERING ZONE (80ms + 10px deadzone hysteresis) ---
  const computeSteerFromDx = (dx: number): number => {
    const deadzone = 10;
    if (Math.abs(dx) <= deadzone) return 0;
    const adj = dx - Math.sign(dx) * deadzone;
    const range = Math.max(36, 72 / Math.max(0.5, steerSensitivity));
    return Math.max(-1, Math.min(1, -adj / range));
  };

  const handleSteerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (steerPointerRef.current !== null) return;
    safeCapture(e.currentTarget, e.pointerId);
    const startX = e.clientX;
    const startY = e.clientY;
    const timer = window.setTimeout(() => {
      const cur = steerPointerRef.current;
      if (cur && cur.id === e.pointerId) cur.committed = true;
    }, 80);

    steerPointerRef.current = {
      id: e.pointerId,
      startX,
      downAt: performance.now(),
      committed: false,
      timer,
    };
    setSteerUi({ active: true, x: startX, y: startY, norm: 0 });
  };

  const handleSteerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cur = steerPointerRef.current;
    if (!cur || cur.id !== e.pointerId) return;
    if (performance.now() - cur.downAt < 80 && !cur.committed) return;
    cur.committed = true;
    const norm = computeSteerFromDx(e.clientX - cur.startX);
    onTouchSteer(norm);
    setSteerUi((prev) => ({ ...prev, norm }));
  };

  const handleSteerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const cur = steerPointerRef.current;
    if (!cur || cur.id !== e.pointerId) return;
    if (cur.timer !== null) window.clearTimeout(cur.timer);
    steerPointerRef.current = null;
    onTouchSteer(0);
    setSteerUi({ active: false, x: 0, y: 0, norm: 0 });
  };

  // --- RIGHT THUMB GAS PAD ---
  const handleGasDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (gasPointerIdRef.current !== null) return;
    gasPointerIdRef.current = e.pointerId;
    safeCapture(e.currentTarget, e.pointerId);
    setGasHeld(true);
    onTouchThrottle(1);
  };

  const handleGasEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (gasPointerIdRef.current !== e.pointerId) return;
    gasPointerIdRef.current = null;
    setGasHeld(false);
    if (brakePointerIdRef.current === null) {
      onTouchThrottle(0);
    }
  };

  // --- RIGHT THUMB BRAKE / DRIFT PAD ---
  const handleBrakeDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (brakePointerIdRef.current !== null) return;
    brakePointerIdRef.current = e.pointerId;
    safeCapture(e.currentTarget, e.pointerId);
    manualBrakeUntilRef.current = performance.now() + 1800;
    setBrakeHeld(true);
    onTouchThrottle(-1);
    if (hud.speedKmh > 35) {
      onTouchDrift(true);
    }
  };

  const handleBrakeEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (brakePointerIdRef.current !== e.pointerId) return;
    brakePointerIdRef.current = null;
    setBrakeHeld(false);
    onTouchDrift(false);
    if (gasPointerIdRef.current !== null) {
      onTouchThrottle(1);
    } else {
      onTouchThrottle(0);
    }
  };

  // --- RIGHT THUMB SURGE BUTTON (80ms hysteresis) ---
  const handleSurgeDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (surgeStateRef.current.id !== null) return;
    safeCapture(e.currentTarget, e.pointerId);
    surgeStateRef.current.id = e.pointerId;
    setSurgePressed(true);
    surgeStateRef.current.timer = window.setTimeout(() => {
      if (surgeStateRef.current.id === e.pointerId) {
        onTouchAbility();
        surgeStateRef.current.timer = null;
      }
    }, 80);
  };

  const handleSurgeEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (surgeStateRef.current.id !== e.pointerId) return;
    if (surgeStateRef.current.timer !== null) window.clearTimeout(surgeStateRef.current.timer);
    surgeStateRef.current = { id: null, timer: null };
    setSurgePressed(false);
  };

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none select-none touch-none"
      style={{ WebkitTouchCallout: 'none' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* LEFT THUMB: Wide Invisible Steering Zone */}
      <div
        role="application"
        aria-label={strings.swipeToSteer}
        onPointerDown={handleSteerDown}
        onPointerMove={handleSteerMove}
        onPointerUp={handleSteerEnd}
        onPointerCancel={handleSteerEnd}
        onLostPointerCapture={handleSteerEnd}
        className="fixed left-0 bottom-0 top-[18%] w-[45vw] pointer-events-auto touch-none select-none flex items-end justify-start"
        style={{
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
        }}
      >
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(10,14,20,0.45)] text-amber-100/85 transition-opacity duration-500 pointer-events-none ${
            showSteerHint ? 'opacity-80' : 'opacity-0'
          }`}
        >
          <MoveHorizontal className="w-4 h-4 text-amber-300" />
          <span className="text-[11px] font-display flux-text-shadow">{strings.swipeToSteer}</span>
        </div>

        {/* Subtle Anchor Feedback Only While Finger Is Active */}
        {steerUi.active && (
          <div
            className="fixed w-14 h-14 -ml-7 -mt-7 rounded-full border border-amber-300/40 bg-[rgba(10,14,20,0.22)] flex items-center justify-center pointer-events-none"
            style={{ left: steerUi.x, top: steerUi.y }}
          >
            <div
              className="w-4 h-4 rounded-full bg-amber-300/85 transition-transform duration-75"
              style={{ transform: `translateX(${-steerUi.norm * 18}px)` }}
            />
          </div>
        )}
      </div>

      {/* RIGHT THUMB: Clean 3-Button Ergonomic Arc (Brake/Drift + Gas + Surge) — Zero Sliders or Scoreboards */}
      <div
        className="fixed right-0 bottom-0 flex items-end gap-3 pointer-events-auto touch-none"
        style={{
          paddingRight: 'max(0.9rem, env(safe-area-inset-right))',
          paddingBottom: 'max(0.9rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex flex-col gap-2">
        {onTouchGlide && (
          <button
            type="button"
            aria-label="Планирование"
            onPointerDown={e => { e.preventDefault(); onTouchGlide(true); }}
            onPointerUp={() => onTouchGlide(false)}
            onPointerCancel={() => onTouchGlide(false)}
            className="w-11 h-11 flex justify-center items-center rounded-full bg-slate-950/65 text-[#7FD9A6] border border-[#7FD9A6]/50 touch-none active:scale-95"
          >
            <Feather className="w-4 h-4" />
          </button>
        )}
        {onTouchRepel && (
          <button
            type="button"
            aria-label="Импульс отпугивания"
            onPointerDown={e => { e.preventDefault(); onTouchRepel(); }}
            className="w-11 h-11 flex justify-center items-center rounded-full bg-slate-950/65 text-teal-200 border border-teal-300/50 touch-none active:scale-95"
          >
            <Waves className="w-4 h-4" />
          </button>
        )}
        {onTouchBackflip && (
          <button
            type="button"
            aria-label="Сальто"
            onPointerDown={e => { e.preventDefault(); onTouchBackflip(); }}
            className="w-11 h-11 flex justify-center items-center rounded-full bg-slate-950/65 text-amber-200 border border-amber-300/50 touch-none active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        <button type="button" aria-label="Прыжок" onPointerDown={e=>{e.preventDefault();onTouchHop()}} className="w-12 h-12 flex justify-center items-center rounded-full bg-slate-950/65 text-amber-100 border border-amber-200/40 touch-none active:scale-95 text-[10px] font-display font-bold">HOP</button>
        {/* Brake / Gravi-Drift */}
        <button
          type="button"
          tabIndex={-1}
          aria-label={strings.handbrake}
          aria-pressed={brakeHeld}
          onPointerDown={handleBrakeDown}
          onPointerUp={handleBrakeEnd}
          onPointerCancel={handleBrakeEnd}
          onLostPointerCapture={handleBrakeEnd}
          className={`w-14 h-14 rounded-full border flex items-center justify-center touch-none select-none transition-transform duration-75 ${
            brakeHeld
              ? 'bg-rose-500/75 border-rose-200 text-white scale-95'
              : 'bg-[rgba(10,14,20,0.48)] border-white/25 text-amber-100/90'
          }`}
        >
          <Hand className="w-5 h-5" />
        </button>

        </div>
        {/* Surge + Primary Gas Column */}
        <div className="flex flex-col items-center gap-2.5">
          {onDeployBait && (
            <button
              type="button"
              tabIndex={-1}
              aria-label={strings.baitMarker}
              onPointerDown={(e) => {
                e.preventDefault();
                onDeployBait();
              }}
              className={`w-10 h-10 rounded-full border flex items-center justify-center touch-none select-none transition-transform duration-75 ${
                (hud.baitActiveSec ?? 0) > 0
                  ? 'bg-[#7FD9A6]/30 border-[#7FD9A6] text-[#7FD9A6]'
                  : (hud.baitCooldownSec ?? 0) <= 0
                    ? 'bg-[rgba(10,14,20,0.52)] border-amber-400/70 text-amber-200'
                    : 'bg-[rgba(10,14,20,0.4)] border-white/15 text-slate-400 opacity-65'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
            </button>
          )}
          {/* Dash ("Рывок") */}
          <button
            type="button"
            tabIndex={-1}
            aria-label={strings.fluxSurge}
            onPointerDown={handleSurgeDown}
            onPointerUp={handleSurgeEnd}
            onPointerCancel={handleSurgeEnd}
            onLostPointerCapture={handleSurgeEnd}
            className={`relative w-12 h-12 rounded-full border flex flex-col items-center justify-center touch-none select-none transition-transform duration-75 overflow-hidden ${
              surgePressed || (hud.dashActiveSec ?? 0) > 0
                ? 'bg-[#7FD9A6]/75 border-[#7FD9A6] text-slate-950 scale-95'
                : hud.abilityCooldown <= 0
                  ? 'bg-[rgba(10,14,20,0.52)] border-teal-400/70 text-teal-200'
                  : 'bg-[rgba(10,14,20,0.4)] border-white/15 text-slate-400 opacity-80'
            }`}
          >
            <svg
              viewBox="0 0 36 36"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none -rotate-90"
            >
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke={hud.abilityCooldown <= 0 ? '#7FD9A6' : '#38bdf8'}
                strokeWidth="2.4"
                strokeDasharray="97.39"
                strokeDashoffset={
                  hud.abilityCooldown <= 0
                    ? 0
                    : Math.max(
                        0,
                        Math.min(
                          97.39,
                          97.39 * (hud.abilityCooldown / Math.max(1, hud.abilityMaxCooldown)),
                        ),
                      )
                }
              />
            </svg>
            <Zap className="w-3.5 h-3.5 relative z-10" />
            {hud.abilityCooldown > 0 && (
              <span className="text-[9px] font-display font-bold tabular-nums leading-none relative z-10">
                {Math.ceil(hud.abilityCooldown)}s
              </span>
            )}
          </button>

          {/* Primary Gas Pedal */}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Gas"
            aria-pressed={gasHeld}
            onPointerDown={handleGasDown}
            onPointerUp={handleGasEnd}
            onPointerCancel={handleGasEnd}
            onLostPointerCapture={handleGasEnd}
            className={`w-[68px] h-[68px] rounded-full border flex items-center justify-center touch-none select-none transition-transform duration-75 ${
              gasHeld
                ? 'bg-amber-400/80 border-amber-100 text-slate-950 scale-95'
                : 'bg-[rgba(10,14,20,0.52)] border-amber-300/60 text-amber-200'
            }`}
          >
            <ChevronUp className="w-8 h-8 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
