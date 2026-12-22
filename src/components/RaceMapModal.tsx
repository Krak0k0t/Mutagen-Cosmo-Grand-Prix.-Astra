import React, { useMemo, useState } from 'react';
import { Map as MapIcon, X, ZoomIn, ZoomOut, Compass } from 'lucide-react';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import type { LanguageCode, RaceHudSnapshot, StageConfig } from '../game/types';

interface RaceMapModalProps {
  stage: StageConfig;
  hud: RaceHudSnapshot;
  language: LanguageCode;
  strings: UiStrings;
  onClose: () => void;
}

export const RaceMapModal: React.FC<RaceMapModalProps> = ({
  stage,
  hud,
  language,
  strings,
  onClose,
}) => {
  const [zoomMode, setZoomMode] = useState<'overview' | 'local'>('overview');

  const layout = useMemo(() => {
    const pts = hud.minimapPoints;
    const allX: number[] = [];
    const allZ: number[] = [];

    if (zoomMode === 'local') {
      const span = 1400;
      return {
        minX: hud.playerX - span,
        maxX: hud.playerX + span,
        minZ: hud.playerZ - span,
        maxZ: hud.playerZ + span,
        width: span * 2,
        height: span * 2,
        viewBoxW: 720,
        viewBoxH: 460,
        toSvg: (wx: number, wz: number) => {
          const pad = 28;
          const x = pad + ((wx - (hud.playerX - span)) / (span * 2)) * (720 - pad * 2);
          const y = pad + ((wz - (hud.playerZ - span)) / (span * 2)) * (460 - pad * 2);
          return { x, y };
        },
      };
    }

    for (const p of pts) {
      allX.push(p.x);
      allZ.push(p.z);
    }
    if (hud.minimapForkPoints) {
      for (const p of hud.minimapForkPoints) {
        allX.push(p.x);
        allZ.push(p.z);
      }
    }
    if (hud.minimapCrashedShip) {
      allX.push(hud.minimapCrashedShip.x);
      allZ.push(hud.minimapCrashedShip.z);
    }
    allX.push(hud.playerX);
    allZ.push(hud.playerZ);

    const minX = allX.length ? Math.min(...allX) : -500;
    const maxX = allX.length ? Math.max(...allX) : 500;
    const minZ = allZ.length ? Math.min(...allZ) : -500;
    const maxZ = allZ.length ? Math.max(...allZ) : 500;
    const spanX = Math.max(400, maxX - minX);
    const spanZ = Math.max(400, maxZ - minZ);
    const viewBoxW = 720;
    const viewBoxH = 460;
    const pad = 34;
    const scale = Math.min((viewBoxW - pad * 2) / spanX, (viewBoxH - pad * 2) / spanZ);
    const drawnW = spanX * scale;
    const drawnH = spanZ * scale;
    const offX = (viewBoxW - drawnW) * 0.5;
    const offY = (viewBoxH - drawnH) * 0.5;

    return {
      minX,
      maxX,
      minZ,
      maxZ,
      width: spanX,
      height: spanZ,
      viewBoxW,
      viewBoxH,
      toSvg: (wx: number, wz: number) => ({
        x: offX + (wx - minX) * scale,
        y: offY + (wz - minZ) * scale,
      }),
    };
  }, [hud.minimapPoints, hud.minimapForkPoints, hud.minimapCrashedShip, hud.playerX, hud.playerZ, zoomMode]);

  const mainPolyline = useMemo(
    () =>
      hud.minimapPoints
        .map((p) => {
          const s = layout.toSvg(p.x, p.z);
          return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
        })
        .join(' '),
    [hud.minimapPoints, layout],
  );

  const forkPolyline = useMemo(() => {
    if (!hud.minimapForkPoints || hud.minimapForkPoints.length < 2) return '';
    return hud.minimapForkPoints
      .map((p) => {
        const s = layout.toSvg(p.x, p.z);
        return `${s.x.toFixed(1)},${s.y.toFixed(1)}`;
      })
      .join(' ');
  }, [hud.minimapForkPoints, layout]);

  const playerSvg = layout.toSvg(hud.playerX, hud.playerZ);
  // In screen/SVG (+X right, +Y down corresponding to +Z), yaw=0 points along +Z (+Y down)
  // Angle in SVG clockwise from up (-Y) is atan2(+sin(yaw), -cos(yaw))
  const playerDeg = ((Math.atan2(Math.sin(hud.playerYaw || 0), -Math.cos(hud.playerYaw || 0)) * 180) / Math.PI).toFixed(1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={strings.fullMap}
      data-testid="full-map-modal"
      className="fixed inset-0 z-35 flex items-center justify-center p-2 sm:p-5 bg-black/82"
    >
      <div className="flux-panel rounded-xl w-full max-w-4xl max-h-[calc(100dvh-1.2rem)] flex flex-col overflow-hidden">
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-amber-500/25 px-4 py-2.5 sm:px-5 sm:py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <MapIcon className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-display font-bold text-amber-100 truncate">
                {strings.fullMap} · {pickLoc(language, stage.titleEn, stage.titleRu)}
              </h2>
              <div className="text-[11px] font-mono text-amber-200/70 tabular-nums">
                {hud.distanceKm.toFixed(1)} / {hud.totalDistanceKm.toFixed(1)} {strings.kmUnit} ·{' '}
                {strings.nextGateLabel} {hud.segmentGateNumber}/{hud.segmentGateTotal} · {strings.fullMapHint}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomMode((prev) => (prev === 'overview' ? 'local' : 'overview'))}
              className="flux-btn px-2.5 py-1.5 rounded text-xs flex items-center gap-1.5"
            >
              {zoomMode === 'overview' ? (
                <>
                  <ZoomIn className="w-3.5 h-3.5 text-teal-300" />
                  <span>{pickLoc(language, 'Local 2.8km', 'Ближний вид')}</span>
                </>
              ) : (
                <>
                  <ZoomOut className="w-3.5 h-3.5 text-amber-300" />
                  <span>{pickLoc(language, 'Full Route', 'Весь маршрут')}</span>
                </>
              )}
            </button>
            <button
              type="button"
              data-testid="full-map-close"
              onClick={onClose}
              aria-label={strings.close}
              className="flux-btn w-9 h-9 rounded flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-4 flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
          <div className="relative flex-1 min-h-[260px] rounded-lg bg-[#090d16] border border-amber-500/25 overflow-hidden">
            <svg
              viewBox={`0 0 ${layout.viewBoxW} ${layout.viewBoxH}`}
              className="w-full h-full select-none"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Subtle telemetry grid */}
              <defs>
                <pattern id="mapGrid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path
                    d="M 36 0 L 0 0 0 36"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.08)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width={layout.viewBoxW} height={layout.viewBoxH} fill="url(#mapGrid)" />

              {/* Weather Front Zones */}
              {hud.minimapWeatherFronts.map((wf, idx) => {
                const s = layout.toSvg(wf.x, wf.z);
                const rPx = zoomMode === 'local' ? Math.max(8, (wf.radius / 2800) * 660) : 14;
                return (
                  <circle
                    key={`wf-${idx}`}
                    cx={s.x.toFixed(1)}
                    cy={s.y.toFixed(1)}
                    r={rPx.toFixed(1)}
                    fill="rgba(56, 189, 248, 0.10)"
                    stroke="rgba(56, 189, 248, 0.45)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Bitumen Lakes */}
              {hud.minimapBitumenLakes.map((lk, idx) => {
                const s = layout.toSvg(lk.x, lk.z);
                return (
                  <circle
                    key={`lk-${idx}`}
                    cx={s.x.toFixed(1)}
                    cy={s.y.toFixed(1)}
                    r={zoomMode === 'local' ? 9 : 4.2}
                    fill="rgba(20, 24, 32, 0.9)"
                    stroke="#94a3b8"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* Deep Ravines */}
              {hud.minimapDeepRavines.map((rv, idx) => {
                const s = layout.toSvg(rv.x, rv.z);
                return (
                  <rect
                    key={`drv-${idx}`}
                    x={(s.x - 5).toFixed(1)}
                    y={(s.y - 2).toFixed(1)}
                    width="10"
                    height="4"
                    rx="1"
                    fill="#fb7185"
                    opacity="0.85"
                  />
                );
              })}

              {/* Barchan Dune Belts */}
              {(hud.minimapDuneBelts ?? []).map((db, idx) => {
                const s = layout.toSvg(db.x, db.z);
                const deg = ((Math.atan2(Math.sin(db.yaw), -Math.cos(db.yaw)) * 180) / Math.PI).toFixed(1);
                return (
                  <g key={`db-${idx}`} transform={`translate(${s.x.toFixed(1)}, ${s.y.toFixed(1)}) rotate(${deg})`}>
                    <path
                      d="M -6,2 Q 0,-5 6,2"
                      fill="none"
                      stroke="#7FD9A6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}

              {/* Alternate Fork */}
              {forkPolyline && (
                <polyline
                  points={forkPolyline}
                  fill="none"
                  stroke="rgba(45, 212, 191, 0.55)"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Main Expedition Route */}
              {mainPolyline && (
                <polyline
                  points={mainPolyline}
                  fill="none"
                  stroke="rgba(251, 191, 36, 0.72)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Gates */}
              {hud.minimapGates.map((g) => {
                const s = layout.toSvg(g.x, g.z);
                return (
                  <circle
                    key={`gate-${g.index}`}
                    cx={s.x.toFixed(1)}
                    cy={s.y.toFixed(1)}
                    r={g.active ? 5.2 : 3.2}
                    fill={g.passed ? '#2dd4bf' : g.active ? '#f59e0b' : '#475569'}
                    stroke="#0b0e17"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Checkpoints */}
              {hud.minimapCheckpoints.map((cp, idx) => {
                const s = layout.toSvg(cp.x, cp.z);
                return (
                  <rect
                    key={`cp-${idx}`}
                    x={(s.x - 3.5).toFixed(1)}
                    y={(s.y - 3.5).toFixed(1)}
                    width="7"
                    height="7"
                    transform={`rotate(45 ${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
                    fill={cp.reached ? '#34d399' : '#e2e8f0'}
                    stroke="#090d16"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Memory Beacons & Alien Artifacts */}
              {hud.minimapBeacons.map((b, idx) => {
                const s = layout.toSvg(b.x, b.z);
                return (
                  <circle
                    key={`mb-${idx}`}
                    cx={s.x.toFixed(1)}
                    cy={s.y.toFixed(1)}
                    r="3.2"
                    fill={b.collected ? '#475569' : '#38bdf8'}
                  />
                );
              })}
              {hud.minimapArtifacts.map((a, idx) => {
                const s = layout.toSvg(a.x, a.z);
                return (
                  <polygon
                    key={`art-${idx}`}
                    points={`${s.x},${s.y - 4} ${s.x + 3.5},${s.y} ${s.x},${s.y + 4} ${s.x - 3.5},${s.y}`}
                    fill={a.collected ? '#475569' : '#c084fc'}
                  />
                );
              })}

              {/* Crashed Alien Ship */}
              {hud.minimapCrashedShip && (() => {
                const s = layout.toSvg(hud.minimapCrashedShip.x, hud.minimapCrashedShip.z);
                return (
                  <g transform={`translate(${s.x.toFixed(1)}, ${s.y.toFixed(1)})`}>
                    <polygon
                      points="0,-7 6,5 -6,5"
                      fill="#f43f5e"
                      stroke="#fef2f2"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })()}

              {/* Active Moving Whirlwinds */}
              {(hud.radar.whirlwinds ?? []).map((w, idx) => {
                if (w.strength <= 0.1) return null;
                const s = layout.toSvg(w.x, w.z);
                return (
                  <circle
                    key={`mww-${idx}`}
                    cx={s.x.toFixed(1)}
                    cy={s.y.toFixed(1)}
                    r="5.5"
                    fill="rgba(251, 191, 36, 0.25)"
                    stroke="#fde68a"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* Incoming Threat Blips */}
              {hud.incomingThreats.map((th) => {
                const s = layout.toSvg(th.worldX, th.worldZ);
                return (
                  <g key={`mth-${th.id}`} transform={`translate(${s.x.toFixed(1)}, ${s.y.toFixed(1)})`}>
                    <circle r="7" fill="rgba(239, 68, 68, 0.28)" stroke="#f87171" strokeWidth="1.4" />
                  </g>
                );
              })}

              {/* Rival Racers */}
              {hud.minimapRacers
                .filter((r) => !r.isPlayer)
                .map((r) => {
                  const s = layout.toSvg(r.x, r.z);
                  return (
                    <circle
                      key={`mr-${r.id}`}
                      cx={s.x.toFixed(1)}
                      cy={s.y.toFixed(1)}
                      r="3.8"
                      fill={r.color}
                      stroke="#090d16"
                      strokeWidth="1"
                    />
                  );
                })}

              {/* Player Heading Arrow */}
              <g transform={`translate(${playerSvg.x.toFixed(1)}, ${playerSvg.y.toFixed(1)}) rotate(${playerDeg})`}>
                <circle r="9" fill="rgba(251, 191, 36, 0.18)" />
                <polygon
                  points="0,-8 6,6 0,3 -6,6"
                  fill="#ffffff"
                  stroke="#f59e0b"
                  strokeWidth="1.4"
                />
              </g>
            </svg>

            <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded bg-black/60 border border-amber-500/20 text-[10px] font-mono text-amber-100/80">
              <Compass className="w-3.5 h-3.5 text-teal-300" />
              <span>N ↑</span>
            </div>
          </div>

          {/* Compact Legend */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-1 text-[11px] font-display text-amber-100/80">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white border border-amber-400 inline-block" />
                {pickLoc(language, 'You', 'Вы')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                {pickLoc(language, 'Next Gate', 'След. ворота')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rotate-45 bg-emerald-400 inline-block" />
                {pickLoc(language, 'Checkpoint', 'Чекпоинт')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-1.5 bg-rose-400 inline-block rounded-sm" />
                {pickLoc(language, 'Deep Ravine', 'Глубокий овраг')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-400 inline-block" />
                {pickLoc(language, 'Bitumen', 'Битум')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rotate-45 bg-purple-400 inline-block" />
                {pickLoc(language, 'Artifact', 'Артефакт')}
              </span>
            </div>
            <span className="text-amber-200/65 font-mono text-[10px]">
              {strings.checkpointSaved}: {hud.lastCheckpointKm.toFixed(1)} {strings.kmUnit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
