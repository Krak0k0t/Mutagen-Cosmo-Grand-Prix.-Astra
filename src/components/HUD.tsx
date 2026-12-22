import React, { useEffect, useRef, useState } from 'react';
import {
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Camera,
  Radar,
  Shield,
  Map as MapIcon,
  FileText,
  Eye,
  FlipHorizontal2,
} from 'lucide-react';
import { CHARACTERS } from '../game/data/characters';
import { MUTATIONS } from '../game/data/mutations';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import { DAMAGE_LOG_FADE_SEC, DAMAGE_LOG_LINES_VISIBLE } from '../game/pacingConfig';
import { shouldShowNpcHealthBar } from '../game/v7Rules';
import type {
  AuxCameraViewportRect,
  LanguageCode,
  RaceHudSnapshot,
  StageConfig,
} from '../game/types';
import { AudioMiniPlayer } from './AudioMiniPlayer';
import { DesktopControls } from './DesktopControls';
import { MinimapCanvas } from './MinimapCanvas';
import { MobileControls } from './MobileControls';
import { RadialMenu, type RadialActionId } from './RadialMenu';
import { WorldPrompt } from './WorldPrompt';

const MOBILE_HUD_SAFE_STYLE: React.CSSProperties = {
  paddingTop: 'max(0.5rem, env(safe-area-inset-top))',
  paddingLeft: 'max(0.65rem, env(safe-area-inset-left))',
  paddingRight: 'max(0.65rem, env(safe-area-inset-right))',
  paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
};
const CRITICAL_HULL_VIGNETTE_STYLE: React.CSSProperties = {
  boxShadow: 'inset 0 0 85px rgba(220, 38, 38, 0.42)',
};
const CEILING_ALERT_STYLE: React.CSSProperties = {
  boxShadow: 'inset 0 0 0 4px rgba(239, 68, 68, 0.94), inset 0 0 95px rgba(220, 38, 38, 0.56)',
};
const HUD_STATIC_OVERLAY_STYLE: React.CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(0deg, rgba(15, 23, 42, 0.28) 0px, rgba(15, 23, 42, 0.28) 1px, transparent 1px, transparent 4px)',
};

export interface HUDProps {
  stage: StageConfig;
  hud: RaceHudSnapshot;
  language: LanguageCode;
  strings: UiStrings;
  muted: boolean;
  isFullscreen: boolean;
  isMobile?: boolean;
  colorblindMode?: boolean;
  steerSensitivity?: number;
  autoGas?: boolean;
  showHP?:boolean; autoHP?:boolean;
  vibration?: boolean;
  audioPlaying?: boolean;
  audioItemIndex?: number;
  audioVolume?: number;
  auxCamsSuspended?: boolean;
  onAuxViewportsChange?: (
    mirror: AuxCameraViewportRect | null,
    sky: AuxCameraViewportRect | null,
  ) => void;
  onPause: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onResetCamera: () => void;
  onToggleRadar: () => void;
  onOpenFullMap?: () => void;
  onOpenJournal?: () => void;
  onTogglePlay?: () => void;
  onPrevAudio?: () => void;
  onNextAudio?: () => void;
  onSelectAudio?: (idx: number) => void;
  onVolumeChange?: (v: number) => void;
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

export const HUD: React.FC<HUDProps> = ({
  hud,
  language,
  strings,
  muted,
  isFullscreen,
  isMobile = false,
  colorblindMode = false,
  steerSensitivity = 1,
  autoGas = false,
  showHP=true, autoHP=true, vibration = true,
  audioPlaying = false,
  audioItemIndex = 0,
  audioVolume = 0.42,
  auxCamsSuspended = false,
  onAuxViewportsChange,
  onPause,
  onToggleMute,
  onToggleFullscreen,
  onResetCamera,
  onToggleRadar,
  onOpenFullMap,
  onOpenJournal,
  onTogglePlay,
  onPrevAudio,
  onNextAudio,
  onSelectAudio,
  onVolumeChange,
  onTouchSteer,
  onTouchThrottle,
  onTouchDrift,
  onTouchHop,
  onTouchAbility,
  onTouchBackflip,
  onTouchRepel,
  onTouchGlide,
  onDeployBait,
}) => {
  const [hoveredTip, setHoveredTip] = useState<string | null>(null);
  const [hullShaking, setHullShaking] = useState(false);
  const [gateFlashing, setGateFlashing] = useState(false);
  const [mirrorEnabled, setMirrorEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('aux') === '1';
  });
  const [skyEnabled, setSkyEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('aux') === '1';
  });
  const mirrorBoxRef = useRef<HTMLDivElement | null>(null);
  const skyBoxRef = useRef<HTMLDivElement | null>(null);
  const prevDurabilityRef = useRef<number>(hud.durability);
  const prevNearMissRef = useRef<number>(hud.nearMissCount);
  const prevMutationTsRef = useRef<number>(hud.lastMutationEvent?.timestamp ?? 0);
  const prevGateFlashTsRef = useRef<number>(hud.gateFlashTimestamp ?? 0);
  const lastVibeAtRef = useRef<number>(0);
  const hullShakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hullShakeTimerRef.current !== null) {
        window.clearTimeout(hullShakeTimerRef.current);
        hullShakeTimerRef.current = null;
      }
    };
  }, []);

  const showMirror = mirrorEnabled && !auxCamsSuspended && !isMobile;
  const showSky = skyEnabled && !auxCamsSuspended && !isMobile;

  useEffect(() => {
    if (!onAuxViewportsChange) return;
    if (!showMirror && !showSky) {
      onAuxViewportsChange(null, null);
      return;
    }

    const syncRects = () => {
      const mEl = showMirror ? mirrorBoxRef.current : null;
      const sEl = showSky ? skyBoxRef.current : null;
      const m = mEl ? mEl.getBoundingClientRect() : null;
      const s = sEl ? sEl.getBoundingClientRect() : null;
      onAuxViewportsChange(
        m && m.width >= 16 && m.height >= 16
          ? { left: m.left + 1, top: m.top + 1, width: m.width - 2, height: m.height - 2 }
          : null,
        s && s.width >= 16 && s.height >= 16
          ? { left: s.left + 1, top: s.top + 1, width: s.width - 2, height: s.height - 2 }
          : null,
      );
    };

    let pendingRaf = 0;
    const scheduleSync = () => {
      if (pendingRaf) return;
      pendingRaf = window.requestAnimationFrame(() => {
        pendingRaf = 0;
        syncRects();
      });
    };
    const rafId = window.requestAnimationFrame(syncRects);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleSync) : null;
    if (ro && mirrorBoxRef.current) ro.observe(mirrorBoxRef.current);
    if (ro && skyBoxRef.current) ro.observe(skyBoxRef.current);
    window.addEventListener('resize', scheduleSync);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (pendingRaf) window.cancelAnimationFrame(pendingRaf);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleSync);
      onAuxViewportsChange(null, null);
    };
  }, [showMirror, showSky, onAuxViewportsChange]);

  const hullPct = Math.max(
    0,
    Math.min(100, (hud.durability / Math.max(1, hud.maxDurability)) * 100),
  );

  // Gate counter flash pulse when passing through an arch gate
  useEffect(() => {
    const ts = hud.gateFlashTimestamp ?? 0;
    if (ts > prevGateFlashTsRef.current) {
      prevGateFlashTsRef.current = ts;
      setGateFlashing(true);
      const timer = window.setTimeout(() => setGateFlashing(false), 750);
      return () => window.clearTimeout(timer);
    }
  }, [hud.gateFlashTimestamp]);

  // Delayed trailing "ghost drain" bar + damage shake class + haptic pulse on Hull hit
  const displayHull = showHP || (autoHP && hullPct < 25);
  const [ghostHullPct, setGhostHullPct] = useState<number>(hullPct);
  useEffect(() => {
    const triggerHaptic = (pattern: number | number[]) => {
      if (!isMobile || !vibration) return;
      if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
      const now = performance.now();
      if (now - lastVibeAtRef.current < 220) return;
      lastVibeAtRef.current = now;
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore blocked vibration call
      }
    };

    if (hud.durability < prevDurabilityRef.current) {
      setHullShaking(true);
      triggerHaptic(32);
      if (hullShakeTimerRef.current !== null) {
        window.clearTimeout(hullShakeTimerRef.current);
      }
      hullShakeTimerRef.current = window.setTimeout(() => {
        hullShakeTimerRef.current = null;
        setHullShaking(false);
      }, 280);
    }
    prevDurabilityRef.current = hud.durability;

    const mutTs = hud.lastMutationEvent?.timestamp ?? 0;
    if (mutTs > prevMutationTsRef.current) {
      prevMutationTsRef.current = mutTs;
      triggerHaptic([18, 28, 22]);
    }

    if (hud.nearMissCount > prevNearMissRef.current) {
      prevNearMissRef.current = hud.nearMissCount;
      triggerHaptic(16);
    }
  }, [hud.durability, hud.lastMutationEvent?.timestamp, hud.nearMissCount, isMobile, vibration]);

  useEffect(() => {
    if (hullPct >= ghostHullPct) {
      setGhostHullPct(hullPct);
      return;
    }
    const timer = window.setTimeout(() => {
      setGhostHullPct(hullPct);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [hullPct, ghostHullPct]);

  const mins = Math.floor(hud.elapsedSec / 60);
  const secs = hud.elapsedSec % 60;
  const timerFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Single-line bottom radio strip message (v5.0: character voice only, zero system tags or pills)
  const radioMessage = (() => {
    if (hud.voiceTransmission) {
      const sp = CHARACTERS[hud.voiceTransmission.speaker];
      const speakerName = sp ? pickLoc(language, sp.nameEn, sp.nameRu) : 'RADIO';
      return {
        speaker: speakerName,
        text: pickLoc(language, hud.voiceTransmission.textEn, hud.voiceTransmission.textRu),
        tone: hud.ceilingActive
          ? 'border-rose-400/85 text-rose-100'
          : 'border-teal-400/60 text-amber-50',
      };
    }
    if (hud.ceilingActive) {
      const sp = CHARACTERS.call;
      return {
        speaker: pickLoc(language, sp.nameEn, sp.nameRu),
        text: pickLoc(language, 'Ceiling! Drop down now!', 'Потолок! Снижайся ниже!'),
        tone: 'border-rose-400/85 text-rose-100',
      };
    }
    return null;
  })();

  const handleRadialAction = (action: RadialActionId) => {
    if (action === 'surge') onTouchAbility();
    else if (action === 'radar') onToggleRadar();
    else if (action === 'drift') onTouchDrift(!hud.isDrifting);
    else if (action === 'camera') onResetCamera();
  };

  useEffect(()=>{
    if(hud.chapterAlert==='seismic'&&vibration&&isMobile)navigator.vibrate?.([130,90,180,130,90]);
  },[hud.chapterAlert,vibration,isMobile]);
  const mobileHullColor =
    hullPct > 55 ? '#22c55e' : hullPct > 28 ? '#f59e0b' : '#ef4444';

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4"
      style={isMobile ? MOBILE_HUD_SAFE_STYLE : undefined}
    >
      {hud.chapterAlert&&<div role="status" className="absolute left-1/2 -translate-x-1/2 top-[23%] bg-black/65 border-y border-amber-300/60 px-4 py-2 text-amber-100 font-display text-[10px] sm:text-sm uppercase tracking-widest text-center">
        {({seismic:['Землетрясение • держи курс','Seismic shock • hold course'],meteors:['Метеорный поток','Meteor shower'],storm:['Пылевая буря • видимость снижена','Dust storm • low visibility'],pulse:['Импульс отпугивания • 72 м','Repulsor pulse • 72 m']})[hud.chapterAlert][language==='ru'?0:1]}
      </div>}
      {/* Subtle critical hull screen vignette */}
      {hullPct < 30 && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={CRITICAL_HULL_VIGNETTE_STYLE}
        />
      )}

      {/* 15 m Altitude Ceiling Breach: pulsing red screen border */}
      {hud.ceilingActive && (
        <div
          data-testid="hud-ceiling-alert"
          className="fixed inset-0 pointer-events-none z-20 animate-pulse"
          style={CEILING_ALERT_STYLE}
        />
      )}

      {/* Screen-Edge Pre-Contact Threat Glow + Text-Free Silhouette Icon (zero text/TTC pills) */}
      {hud.incomingThreats.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-15" data-testid="hud-threat-warnings">
          {hud.incomingThreats.slice(0, 4).map((th, idx) => {
            const angle = th.relativeBearingRad;
            const ux = Math.sin(angle);
            const uy = -Math.cos(angle);
            const maxX = 0.44;
            const maxY = 0.39;
            const tx = Math.abs(ux) > 0.001 ? maxX / Math.abs(ux) : 99;
            const ty = Math.abs(uy) > 0.001 ? maxY / Math.abs(uy) : 99;
            const t = Math.min(tx, ty);
            const leftPct = 50 + ux * t * 100;
            const topPct = 50 + uy * t * 100;
            const stackPx = uy < -0.5 ? idx * 24 : 0;
            const deg = Math.round((angle * 180) / Math.PI);
            const urgent = th.timeToImpactSec <= 2.2;
            const glowColor = urgent ? 'rgba(244, 63, 94, 0.55)' : 'rgba(251, 191, 36, 0.45)';
            const strokeColor = urgent ? '#fb7185' : '#fbbf24';
            return (
              <div
                key={th.id}
                style={{
                  left: `${leftPct.toFixed(1)}%`,
                  top: `calc(${topPct.toFixed(1)}% + ${stackPx}px)`,
                  background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center ${
                  urgent ? 'animate-pulse' : ''
                }`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="drop-shadow-[0_0_6px_rgba(0,0,0,0.9)]"
                >
                  <g transform={`rotate(${deg} 12 12)`}>
                    <polygon points="12,1 15,5 9,5" fill={strokeColor} opacity="0.92" />
                  </g>
                  {th.icon === 'whirlwind' && (
                    <path
                      d="M12 7a5 5 0 1 1-4.5 7.2M12 9.5a2.5 2.5 0 1 1-2.2 3.6"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  )}
                  {th.icon === 'worm' && (
                    <path
                      d="M6 16c2-5 4-8 6-8s4 3 6 8M9 11l3-3 3 3"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  {th.icon === 'sky' && (
                    <path
                      d="M5 10l7 3 7-3-3 6-4-1.5L8 16z"
                      fill={strokeColor}
                      opacity="0.9"
                    />
                  )}
                  {th.icon === 'stone_eater' && (
                    <path
                      d="M7 9l5 2 5-2-2 8-3-2-3 2z"
                      fill={strokeColor}
                      opacity="0.9"
                    />
                  )}
                  {th.icon === 'mimic' && (
                    <polygon
                      points="12,6 17,12 15,17 9,17 7,12"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.8"
                    />
                  )}
                  {th.icon === 'tumbleweed' && (
                    <path
                      d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"
                      stroke={strokeColor}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  )}
                  {th.icon === 'rival' && (
                    <polygon points="12,6 17,16 12,14 7,16" fill={strokeColor} opacity="0.9" />
                  )}
                  {th.icon === 'storm' && (
                    <polyline
                      points="13,6 9,12 13,12 11,18"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  {th.icon === 'sand_jumper' && (
                    <path
                      d="M7 16c1.5-5.5 3.5-8.5 5-8.5s3.5 3 5 8.5M9 12.5h6"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  {th.icon === 'wedgewing' && (
                    <path
                      d="M5 10l7 2.5L19 10l-4.5 6.5L12 15l-2.5 1.5z"
                      fill={strokeColor}
                      opacity="0.92"
                    />
                  )}
                  {th.icon === 'reaper_swarm' && (
                    <path
                      d="M6.5 10.5c2-2 4.5-2 5.5 0M12 13c2-2 4.5-2 5.5 0M8 16c2-1.8 4-1.8 5 0"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  )}
                  {th.icon === 'bone_herder' && (
                    <path
                      d="M7 8c0 3 2.2 4.5 5 4.5S17 11 17 8M9 12.5l3 5 3-5"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  {th.icon === 'stilt_strider' && (
                    <path
                      d="M12 7l2.5 3.5h-5zM8 17l2.5-6.5M16 17l-2.5-6.5M10 10.5l-3-2M14 10.5l3-2"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </div>
            );
          })}
        </div>
      )}

      {/* Stage 15 brief non-blocking VOICELESS STATIC telemetry interference */}
      {hud.hudStaticActive && (
        <div
          className="fixed inset-0 pointer-events-none opacity-75"
          style={HUD_STATIC_OVERLAY_STYLE}
        />
      )}

      {/* Desktop 4-Sector Quick Wheel ([Q] hold & release) */}
      {!isMobile && (
        <RadialMenu
          strings={strings}
          radarActive={hud.radar.active}
          isDrifting={hud.isDrifting}
          onAction={handleRadialAction}
        />
      )}

      {/* TOP-CENTER COMPACT GATE COMPASS + REARVIEW MIRROR & SKY-WATCH CAMERA CUTOUTS */}
      {hud.totalGates > 0 && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 z-15 pointer-events-none ${
            isMobile ? 'top-[max(0.45rem,env(safe-area-inset-top))]' : 'top-[54px] sm:top-[56px]'
          }`}
        >
          <div
            data-gate-flash={gateFlashing ? '1' : '0'}
            className={`bg-[rgba(10,14,20,0.72)] rounded-md px-2.5 py-1 flex items-center gap-2 border transition-all duration-200 ${
              gateFlashing
                ? 'border-teal-300 text-teal-50 scale-110 ring-2 ring-amber-300/80'
                : 'border-amber-400/40 text-amber-50'
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-100"
              style={{
                transform: `rotate(${Math.round((hud.nextGateBearingRad * 180) / Math.PI)}deg)`,
              }}
            >
              <polygon
                points="8,1 14,14 8,10.5 2,14"
                fill={gateFlashing ? '#2dd4bf' : '#fbbf24'}
              />
            </svg>
            <div className="flex items-baseline gap-1.5 font-display text-[11px] sm:text-xs tabular-nums leading-none flux-text-shadow">
              <span className={`font-semibold ${gateFlashing ? 'text-teal-300' : 'text-amber-300/90'}`}>
                {strings.nextGateLabel} {hud.segmentGateNumber}/{hud.segmentGateTotal}
              </span>
            </div>
          </div>
        </div>
      )}

      {(showMirror || showSky) && (
        <div
          data-testid="hud-aux-cameras"
          className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-15 pointer-events-none flex items-end gap-2.5"
        >
          {/* Rearview Mirror Cutout (bottom-left; transparent inside aperture so WebGL scissor pass renders cleanly) */}
          {showMirror && (
            <div
              ref={mirrorBoxRef}
              data-testid="hud-rearview-mirror"
              className="relative w-[178px] h-[94px] rounded-md border border-amber-400/65 bg-transparent shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 px-1.5 py-0.5 bg-[#060911]/78 flex items-center justify-between border-b border-amber-400/30">
                <span className="text-[9px] font-display font-semibold tracking-wider text-amber-200 leading-none">
                  {strings.rearviewMirror}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/85" />
              </div>
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-amber-300/40" />
            </div>
          )}

          {/* External / Sky Observation Camera Cutout (bottom-left; upward sky pitch) */}
          {showSky && (
            <div
              ref={skyBoxRef}
              data-testid="hud-sky-camera"
              className="relative w-[178px] h-[94px] rounded-md border border-[#7FD9A6]/70 bg-transparent shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 px-1.5 py-0.5 bg-[#060911]/78 flex items-center justify-between border-b border-[#7FD9A6]/30">
                <span className="text-[9px] font-display font-semibold tracking-wider text-[#7FD9A6] leading-none">
                  {strings.skyCamera}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7FD9A6]/90" />
              </div>
              <div className="absolute inset-x-4 bottom-2 border-t border-dashed border-[#7FD9A6]/30" />
            </div>
          )}
        </div>
      )}

      {/* TOP CORNERS ONLY — Center 100% clear */}
      <div className="flex items-start justify-between gap-2">
        {isMobile ? (
          /* MOBILE TOP-LEFT FEATHERWEIGHT CLUSTER */
          <div className="bg-[rgba(10,14,20,0.58)] rounded-xl px-2.5 py-1.5 flex flex-col gap-1 min-w-[144px]">
            <div className="flex items-baseline justify-between gap-2.5">
              <div className="text-base font-display font-bold text-amber-300 tabular-nums leading-none flux-text-shadow">
                {hud.position}
                <span className="text-[10px] text-amber-100/65">/{hud.totalRacers}</span>
              </div>

              <span className="text-amber-200/35 text-xs" aria-hidden="true">·</span>

              <div className="text-xs font-mono font-bold text-amber-50 tabular-nums leading-none flux-text-shadow">
                {timerFormatted}
              </div>

              <span className="text-amber-200/35 text-xs" aria-hidden="true">·</span>

              <div className="text-xs font-display font-bold text-amber-100 tabular-nums leading-none flux-text-shadow">
                {hud.isPointToPoint ? hud.segment : hud.lap}
                <span className="text-[10px] text-amber-100/60">
                  /{hud.isPointToPoint ? hud.totalSegments : hud.totalLaps}
                </span>
              </div>
            </div>

            <div style={{display:displayHull?undefined:"none"}} className={`flex items-center gap-1.5 ${hullShaking ? 'flux-hull-shake' : ''}`}>
              <Shield
                className="w-3 h-3 shrink-0"
                style={{ color: mobileHullColor }}
                aria-hidden="true"
              />
              {colorblindMode && (
                <span className="text-[9px] font-bold leading-none" style={{ color: mobileHullColor }}>
                  {hullPct > 55 ? '◆' : hullPct > 28 ? '▲' : '✕'}
                </span>
              )}
              <div className="relative flex-1 h-[3px] bg-slate-950/80 rounded-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-amber-200/70 origin-left transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${ghostHullPct / 100})` }}
                />
                <div
                  className="relative h-full w-full origin-left transition-transform duration-150"
                  style={{
                    transform: `scaleX(${hullPct / 100})`,
                    backgroundColor: mobileHullColor,
                  }}
                />
              </div>
            </div>
            <div className="flex gap-1">
              {hud.minimapRacers.map(r=>r.isPlayer||!shouldShowNpcHealthBar({hullPct:r.hull??100,showHP:showHP!==false,autoHP:autoHP!==false,isPlayer:Boolean(r.isPlayer)})?null:
                <div key={r.id} className="flex-1 bg-white/20 h-1" title={`${r.nameRu} ${r.hull}%`}><div className="h-full" style={{width:`${r.hull??100}%`,background:(r.hull??100)<25?'#ff6142':r.id===hud.nemesisId?'#f43f5e':r.color}}/></div>)}
            </div>
          </div>
        ) : (
          /* DESKTOP TOP-LEFT: Timer, Position, Lap/Seg & Thin Hull Bar */
          <div className="instrument flux-panel-subtle rounded-md px-3 py-2 flex flex-col gap-1.5 min-w-[178px] sm:min-w-[216px]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[9px] font-display text-amber-200/75 tracking-wider flux-text-shadow">
                  {strings.timer}
                </div>
                <div className="text-base sm:text-xl font-display font-bold text-amber-50 tabular-nums leading-none flux-text-shadow">
                  {timerFormatted}
                </div>
              </div>

              <div className="h-6 w-px bg-amber-500/20" />

              <div>
                <div className="text-[9px] font-display text-amber-200/75 tracking-wider flux-text-shadow">
                  {strings.position}
                </div>
                <div className="text-base sm:text-xl font-display font-bold text-amber-300 tabular-nums leading-none flux-text-shadow">
                  {hud.position}
                  <span className="text-[11px] text-amber-100/60">/{hud.totalRacers}</span>
                </div>
              </div>

              <div className="h-6 w-px bg-amber-500/20" />

              <div>
                <div className="text-[9px] font-display text-amber-200/75 tracking-wider flux-text-shadow">
                  {hud.isPointToPoint ? strings.segment : strings.lap}
                </div>
                <div className="text-base sm:text-xl font-display font-bold text-amber-50 tabular-nums leading-none flux-text-shadow">
                  {hud.isPointToPoint ? hud.segment : hud.lap}
                  <span className="text-[11px] text-amber-100/60">
                    /{hud.isPointToPoint ? hud.totalSegments : hud.totalLaps}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-2.5 gap-y-0.5 empty:hidden">
              {hud.minimapRacers.map(r=>{
                const hp=r.hull??100;
                if(r.isPlayer||!shouldShowNpcHealthBar({hullPct:hp,showHP:showHP!==false,autoHP:autoHP!==false,isPlayer:Boolean(r.isPlayer)}))return null;
                const isNemesis=r.id===hud.nemesisId;
                return <div key={r.id} className="flex gap-1 items-center font-mono text-[8.5px] leading-tight text-white/80 min-w-0">
                  <span className={`truncate w-11 ${isNemesis?'text-rose-300 font-bold':''}`}>{isNemesis?'✦':''}{language==='ru'?r.nameRu:r.nameEn}</span>
                  <div className="flex-1 bg-white/20 h-[2.5px] min-w-[20px]"><div className="h-full" style={{width:`${hp}%`,background:hp<25?'#ff6142':isNemesis?'#f43f5e':r.color}}/></div>
                </div>;
              })}
            </div>
            {/* Thin Hull Bar with Ghost-Drain, Invuln Badge & Damage Shake */}
            <div hidden={!displayHull} className={hullShaking ? 'flux-hull-shake' : ''}>
              <div className="flex items-center justify-between text-[9px] font-display mb-0.5 gap-1.5">
                <span className="text-amber-200/80 flux-text-shadow flex items-center gap-1.5">
                  <span>
                    {colorblindMode ? `${hullPct > 55 ? '◆' : hullPct > 28 ? '▲' : '✕'} ` : ''}
                    {strings.hull}
                  </span>
                  {hud.invulnRemainingSec > 0 && (
                    <Shield
                      data-testid="hud-invuln-badge"
                      className="w-3 h-3 text-sky-300 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="tabular-nums text-amber-50 font-semibold flux-text-shadow">
                  {Math.round(hud.durability)}/{hud.maxDurability}
                </span>
              </div>
              <div className="relative h-1.5 bg-slate-900 rounded-sm overflow-hidden border border-amber-500/25">
                <div
                  className="absolute inset-0 bg-amber-200/75 origin-left transition-transform duration-700 ease-out"
                  style={{ transform: `scaleX(${ghostHullPct / 100})` }}
                />
                <div
                  className="relative h-full w-full origin-left transition-transform duration-150"
                  style={{
                    transform: `scaleX(${hullPct / 100})`,
                    backgroundColor:
                      hud.invulnRemainingSec > 0
                        ? '#38bdf8'
                        : hullPct > 55
                          ? '#2dd4bf'
                          : hullPct > 28
                            ? '#f59e0b'
                            : '#ef4444',
                  }}
                />
              </div>
            </div>

            {/* Live 3-line Named Damage Log Strip directly below Hull Bar (fades after 5s) */}
            {hud.damageLog.length > 0 && (() => {
              const recentHits: typeof hud.damageLog = [];
              for (let di = hud.damageLog.length - 1; di >= 0 && recentHits.length < DAMAGE_LOG_LINES_VISIBLE; di--) {
                const entry = hud.damageLog[di];
                if (Math.max(0, hud.elapsedSec - entry.elapsedSec) <= DAMAGE_LOG_FADE_SEC) {
                  recentHits.unshift(entry);
                } else {
                  break;
                }
              }
              if (recentHits.length === 0) return null;
              return (
                <div
                  data-testid="hud-damage-log"
                  className="flex flex-col gap-0.5 pt-0.5 border-t border-rose-500/20"
                >
                  {recentHits.map((entry) => {
                    const age = Math.max(0, hud.elapsedSec - entry.elapsedSec);
                    const fading = age > DAMAGE_LOG_FADE_SEC - 1.2;
                    return (
                      <div
                        key={entry.id}
                        className={`flex items-center justify-between gap-2 text-[10px] font-mono leading-tight transition-opacity duration-300 ${
                          fading ? 'opacity-50' : 'opacity-95'
                        }`}
                      >
                        <span className="text-amber-100/90 truncate max-w-[148px]">
                          {pickLoc(language, entry.nameEn, entry.nameRu)}
                        </span>
                        <span className="text-rose-300 font-bold tabular-nums shrink-0">
                          -{entry.damage}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })()}

            <WorldPrompt prompt={hud.worldPrompt} language={language} />

            {/* Route Mini-Map (Canvas2D): route spline, fork, gates, checkpoints, hazards, threats & racers */}
            {(() => {
              const radarBoosted = (hud.radarHighlightSec ?? 0) > 0;
              return (
                <div
                  className={`mt-1 flex items-center gap-2 pt-1.5 border-t ${
                    radarBoosted ? 'border-[#7FD9A6]/80' : 'border-amber-500/20'
                  }`}
                  data-testid="hud-minimap"
                  data-radar-boosted={radarBoosted ? '1' : '0'}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onOpenFullMap?.();
                    }}
                    title={`${strings.fullMap} [M]`}
                    className={`pointer-events-auto relative rounded-md overflow-hidden border bg-[#080d16]/85 hover:border-amber-300/70 transition-colors shrink-0 ${
                      radarBoosted
                        ? 'border-[#7FD9A6] ring-2 ring-[#7FD9A6]/65'
                        : 'border-amber-500/35'
                    }`}
                  >
                    <MinimapCanvas hud={hud} ariaLabel={strings.miniMap} />
                    <span className="absolute bottom-1 right-1 px-1 rounded bg-black/75 text-[8px] font-mono text-amber-300 border border-amber-500/30">
                      M
                    </span>
                  </button>

                  <div className="flex flex-col gap-0.5 text-[9px] font-display leading-tight text-amber-100/85 min-w-[54px] max-w-[138px]">
                    <span className="text-amber-300 font-bold tracking-wider uppercase">
                      {strings.miniMap}
                    </span>
                    <span className="text-amber-100/80 font-mono tabular-nums">
                      {hud.distanceKm.toFixed(1)} / {hud.totalDistanceKm.toFixed(0)} {strings.kmUnit}
                    </span>
                    {hud.nearbyMutatedRival && (
                      <span
                        data-testid="hud-radar-npc-mutation"
                        className="text-[8.5px] font-display text-[#7FD9A6] truncate"
                        title={pickLoc(
                          language,
                          hud.nearbyMutatedRival.calloutEn,
                          hud.nearbyMutatedRival.calloutRu,
                        )}
                      >
                        {pickLoc(language, hud.nearbyMutatedRival.nameEn, hud.nearbyMutatedRival.nameRu)}
                        {': '}
                        {hud.nearbyMutatedRival.traits
                          .map((tid) => pickLoc(language, MUTATIONS[tid].nameEn, MUTATIONS[tid].nameRu))
                          .join('+')}
                        {` · ${hud.nearbyMutatedRival.distanceM}м`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TOP-RIGHT: On mobile minimal Speed readout + 48x48 Pause circle; on desktop full utility cluster */}
        {isMobile ? (
          <div className="flex items-center gap-2 shrink-0">
            <div className="instrument bg-[rgba(10,14,20,0.56)] rounded-xl px-2.5 py-1 flex flex-col items-end pointer-events-none">
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-mono font-bold tabular-nums leading-none text-amber-50 flux-text-shadow">
                  {hud.speedKmh}
                </span>
                <span className="text-[9px] font-display text-amber-200/85 flux-text-shadow">
                  {strings.speed}
                </span>
              </div>
              <span className="altimeter" data-warning={hud.altitudeM>=12}>ALT {hud.altitudeM.toFixed(1)} / 15 m</span>
              <div className="text-[9px] font-mono tabular-nums text-amber-100/90 leading-tight flux-text-shadow">
                {hud.distanceKm.toFixed(1)} / {hud.totalDistanceKm} {strings.kmUnit}
              </div>
              <div className="w-16 h-[3px] bg-slate-950/80 rounded-full overflow-hidden mt-0.5">
                <div
                  className={`h-full transition-all duration-150 ${
                    hud.segmentGateOpen ? 'bg-teal-300' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.round(Math.max(0, Math.min(1, hud.distanceKm / Math.max(1,hud.totalDistanceKm))) * 100)}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onPause();
              }}
              aria-label={strings.pause}
              title={strings.pause}
              className="pointer-events-auto min-w-[48px] min-h-[48px] w-12 h-12 rounded-full bg-[rgba(10,14,20,0.58)] border border-white/25 text-amber-100 flex items-center justify-center active:scale-95 transition-transform"
            >
              <Pause className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 pointer-events-auto shrink-0">
            {onTogglePlay && onNextAudio && onVolumeChange && (
              <div className="hidden lg:flex">
                <AudioMiniPlayer
                  compact
                  isPlaying={audioPlaying}
                  audioItemIndex={audioItemIndex}
                  volume={audioVolume}
                  muted={muted}
                  language={language}
                  strings={strings}
                  onTogglePlay={onTogglePlay}
                  onPrevAudio={onPrevAudio}
                  onNextAudio={onNextAudio}
                  onSelectAudio={onSelectAudio}
                  onVolumeChange={onVolumeChange}
                  onToggleMute={onToggleMute}
                />
              </div>
            )}

            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-map-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                onOpenFullMap?.();
              }}
              aria-label={`${strings.fullMap} [M]`}
              title={`${strings.fullMap} [M]`}
              className="flux-btn h-9 rounded flex items-center justify-center gap-1 px-2 hover:scale-105 active:scale-95 transition-transform"
            >
              <MapIcon className="w-4 h-4 text-amber-300" />
              <span className="text-[10px] font-mono text-amber-200/85">M</span>
            </button>

            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-journal-btn"
              onClick={(e) => {
                e.currentTarget.blur();
                onOpenJournal?.();
              }}
              aria-label={`${strings.damageJournal} [Tab]`}
              title={`${strings.damageJournal} [Tab]`}
              className="flux-btn h-9 rounded flex items-center justify-center gap-1 px-2 hover:scale-105 active:scale-95 transition-transform"
            >
              <FileText className="w-4 h-4 text-rose-300" />
              {hud.damageLog.length > 0 && (
                <span className="text-[10px] font-mono tabular-nums text-rose-200">
                  {hud.damageLog.length}
                </span>
              )}
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleRadar();
              }}
              aria-label={strings.whisperRadar}
              title={strings.whisperRadar}
              className={`flux-btn h-9 rounded flex items-center justify-center gap-1 px-2 hover:scale-110 active:scale-95 transition-transform ${
                hud.radar.active ? 'border-teal-400 text-teal-200 bg-teal-950/75' : ''
              }`}
            >
              <Radar className="w-4 h-4" />
            </button>

            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-mirror-btn"
              aria-pressed={mirrorEnabled}
              onClick={(e) => {
                e.currentTarget.blur();
                setMirrorEnabled((prev) => !prev);
              }}
              aria-label={strings.mirrorToggle}
              title={strings.mirrorToggle}
              className={`flux-btn h-9 rounded flex items-center justify-center gap-1 px-2 hover:scale-105 active:scale-95 transition-transform ${
                mirrorEnabled ? 'border-amber-400/85 text-amber-200 bg-amber-950/55' : 'text-slate-300'
              }`}
            >
              <FlipHorizontal2 className="w-3.5 h-3.5" />
              <span className="text-[9px] font-mono tracking-tight">{strings.mirrorShort}</span>
            </button>

            <button
              type="button"
              tabIndex={-1}
              data-testid="hud-sky-btn"
              aria-pressed={skyEnabled}
              onClick={(e) => {
                e.currentTarget.blur();
                setSkyEnabled((prev) => !prev);
              }}
              aria-label={strings.skyToggle}
              title={strings.skyToggle}
              className={`flux-btn h-9 rounded flex items-center justify-center gap-1 px-2 hover:scale-105 active:scale-95 transition-transform ${
                skyEnabled ? 'border-[#7FD9A6]/85 text-[#7FD9A6] bg-teal-950/60' : 'text-slate-300'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="text-[9px] font-mono tracking-tight">{strings.skyShort}</span>
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onResetCamera();
              }}
              aria-label={`${strings.resetCamera} [C]`}
              title={`${strings.resetCamera} [C]`}
              className={`flux-btn w-9 h-9 rounded flex items-center justify-center hover:scale-110 active:scale-95 transition-transform ${
                hud.cameraInspecting ? 'border-teal-400 text-teal-200' : ''
              }`}
            >
              <Camera className="w-4 h-4" />
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleMute();
              }}
              aria-label="Mute"
              title="Mute"
              className="flux-btn w-9 h-9 rounded flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleFullscreen();
              }}
              aria-label={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
              title={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
              className="flux-btn w-9 h-9 rounded flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onPause();
              }}
              aria-label={`${strings.pause} [Esc]`}
              title={`${strings.pause} [Esc]`}
              className="flux-btn w-9 h-9 rounded flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            >
              <Pause className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {hud.overtakeDrama?.active && (
        <div
          data-testid="hud-overtake-drama"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-[rgba(10,18,22,0.82)] border border-[#7FD9A6]/75 rounded-md px-3.5 py-1.5 flex items-center gap-2 text-xs font-display text-[#7FD9A6]"
        >
          <span className="font-bold tracking-wide">
            {pickLoc(language, hud.overtakeDrama.captionEn, hud.overtakeDrama.captionRu)}
          </span>
        </div>
      )}

      {/* Bottom character radio line — strictly character voice, zero system pills/tags */}
      {radioMessage && (
        <div
          data-testid="hud-radio-strip"
          className={`fixed left-1/2 -translate-x-1/2 z-15 pointer-events-none ${
            isMobile
              ? 'top-[max(2.65rem,calc(env(safe-area-inset-top)+2.2rem))] max-w-[74vw]'
              : 'bottom-3 max-w-[min(30rem,calc(100vw-2rem))] md:max-w-[min(30rem,calc(100vw-30rem))] w-full'
          }`}
        >
          <div
            className={`bg-[rgba(10,14,20,0.72)] rounded-md px-3 py-1.5 flex items-center gap-1.5 border ${radioMessage.tone}`}
          >
            <span className="text-[10px] sm:text-[11px] font-display font-bold text-amber-300 shrink-0">
              {radioMessage.speaker}:
            </span>
            <span className="text-[10px] sm:text-[11px] font-display leading-snug line-clamp-1 sm:line-clamp-2 flux-text-shadow">
              {radioMessage.text}
            </span>
          </div>
        </div>
      )}

      {/* BOTTOM BAR CORNERS */}
      <div className="flex flex-col gap-2">
        {!isMobile && (
          <div className="flex items-end justify-end relative">
            {hoveredTip && (
              <div className="absolute bottom-full right-0 mb-2 w-64 flux-panel rounded px-2.5 py-1.5 text-[11px] text-amber-100 pointer-events-none z-20">
                {hoveredTip}
              </div>
            )}
            <DesktopControls
              hud={hud}
              language={language}
              strings={strings}
              colorblindMode={colorblindMode}
              onTouchAbility={onTouchAbility}
              onTouchBackflip={onTouchBackflip}
              onTouchRepel={onTouchRepel}
              onTouchGlide={onTouchGlide}
              onDeployBait={onDeployBait}
              onHoverTip={setHoveredTip}
            />
          </div>
        )}

        {isMobile && (
          <MobileControls
            hud={hud}
            strings={strings}
            steerSensitivity={steerSensitivity}
            autoGas={autoGas}
            onTouchSteer={onTouchSteer}
            onTouchThrottle={onTouchThrottle}
            onTouchDrift={onTouchDrift}
            onTouchHop={onTouchHop}
            onTouchAbility={onTouchAbility}
            onTouchBackflip={onTouchBackflip}
            onTouchRepel={onTouchRepel}
            onTouchGlide={onTouchGlide}
            onDeployBait={onDeployBait}
          />
        )}
      </div>
    </div>
  );
};

