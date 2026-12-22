import React, { useEffect, useRef, useState } from 'react';
import { Camera, Radar, Wind, Zap } from 'lucide-react';
import type { UiStrings } from '../game/data/i18n';

export type RadialActionId = 'surge' | 'radar' | 'drift' | 'camera';

interface RadialMenuProps {
  strings: UiStrings;
  radarActive: boolean;
  isDrifting: boolean;
  onAction: (action: RadialActionId) => void;
}

const SECTORS: Array<{
  id: RadialActionId;
  path: string;
  labelX: number;
  labelY: number;
}> = [
  {
    id: 'surge',
    path: 'M 105 105 L 38 38 A 95 95 0 0 1 172 38 Z',
    labelX: 105,
    labelY: 41,
  },
  {
    id: 'radar',
    path: 'M 105 105 L 172 38 A 95 95 0 0 1 172 172 Z',
    labelX: 162,
    labelY: 105,
  },
  {
    id: 'drift',
    path: 'M 105 105 L 172 172 A 95 95 0 0 1 38 172 Z',
    labelX: 105,
    labelY: 166,
  },
  {
    id: 'camera',
    path: 'M 105 105 L 38 172 A 95 95 0 0 1 38 38 Z',
    labelX: 48,
    labelY: 105,
  },
];

export const RadialMenu: React.FC<RadialMenuProps> = ({
  strings,
  radarActive,
  isDrifting,
  onAction,
}) => {
  const [open, setOpen] = useState(false);
  const [center, setCenter] = useState<{ x: number; y: number }>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 360,
  });
  const [hovered, setHovered] = useState<RadialActionId | null>(null);

  const centerRef = useRef(center);
  centerRef.current = center;
  const mouseRef = useRef({ x: center.x, y: center.y });
  const hoveredRef = useRef<RadialActionId | null>(null);
  hoveredRef.current = hovered;
  const openRef = useRef(open);
  openRef.current = open;
  const onActionRef = useRef(onAction);
  onActionRef.current = onAction;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!openRef.current) return;
      const dx = e.clientX - centerRef.current.x;
      const dy = e.clientY - centerRef.current.y;
      if (dx * dx + dy * dy < 400) {
        setHovered(null);
        return;
      }
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg >= -135 && deg < -45) setHovered('surge');
      else if (deg >= -45 && deg < 45) setHovered('radar');
      else if (deg >= 45 && deg < 135) setHovered('drift');
      else setHovered('camera');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'KeyQ' && !e.repeat) {
        const clampedX = Math.max(125, Math.min(window.innerWidth - 125, mouseRef.current.x));
        const clampedY = Math.max(125, Math.min(window.innerHeight - 125, mouseRef.current.y));
        setCenter({ x: clampedX, y: clampedY });
        setHovered(null);
        setOpen(true);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyQ' && openRef.current) {
        if (hoveredRef.current) {
          onActionRef.current(hoveredRef.current);
        }
        setOpen(false);
        setHovered(null);
      }
    };

    const onBlur = () => {
      if (openRef.current) {
        setOpen(false);
        setHovered(null);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  if (!open) return null;

  const getLabel = (id: RadialActionId) => {
    switch (id) {
      case 'surge':
        return strings.fluxSurge;
      case 'radar':
        return strings.whisperRadar;
      case 'drift':
        return strings.drift;
      case 'camera':
        return strings.resetCamera;
    }
  };

  return (
    <div
      className="fixed z-30 pointer-events-none -translate-x-1/2 -translate-y-1/2 select-none"
      style={{ left: center.x, top: center.y }}
      role="menu"
      aria-label={strings.quickWheel}
    >
      <div className="relative w-[210px] h-[210px] pointer-events-auto">
        <svg width="210" height="210" viewBox="0 0 210 210" className="drop-shadow-xl">
          {SECTORS.map((sec) => {
            const isActive =
              hovered === sec.id ||
              (sec.id === 'radar' && radarActive) ||
              (sec.id === 'drift' && isDrifting);
            return (
              <path
                key={sec.id}
                d={sec.path}
                fill={
                  hovered === sec.id
                    ? 'rgba(217, 119, 6, 0.85)'
                    : isActive
                      ? 'rgba(13, 148, 136, 0.72)'
                      : 'rgba(12, 15, 24, 0.94)'
                }
                stroke="rgba(212, 168, 83, 0.72)"
                strokeWidth="1.6"
                className="cursor-pointer transition-colors duration-100"
                onMouseEnter={() => setHovered(sec.id)}
                onClick={() => {
                  onAction(sec.id);
                  setOpen(false);
                }}
              />
            );
          })}
          <circle
            cx="105"
            cy="105"
            r="24"
            fill="rgba(9, 11, 18, 0.98)"
            stroke="rgba(212, 168, 83, 0.85)"
            strokeWidth="1.8"
          />
        </svg>

        {SECTORS.map((sec) => {
          const Icon =
            sec.id === 'surge'
              ? Zap
              : sec.id === 'radar'
                ? Radar
                : sec.id === 'drift'
                  ? Wind
                  : Camera;
          return (
            <div
              key={sec.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center gap-0.5 text-amber-50"
              style={{ left: sec.labelX, top: sec.labelY }}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[8.5px] font-display leading-[1.08] text-center max-w-[60px] whitespace-normal break-words flux-text-shadow">
                {getLabel(sec.id)}
              </span>
            </div>
          );
        })}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-display font-bold text-amber-300 pointer-events-none">
          [Q]
        </div>
      </div>
    </div>
  );
};
