import React, { useMemo, useState } from 'react';
import { ZoomIn, ZoomOut, Compass, Radio, AlertTriangle } from 'lucide-react';
import { CAMPAIGN_STAGES } from '../game/data/campaign';
import { PLANETARY_LEGS } from '../game/data/planetaryRoutes';
import { BIOME_LABELS, getStageDossier } from '../game/data/seasonCatalog';
import type { BiomeId, SaveState } from '../game/types';

type MapZoomLevel = 'planet' | 'region' | 'stage' | 'segment';

interface PlanetaryMapViewProps {
  save: SaveState;
  selectedStageId: string;
  onSelectStage: (stageId: string) => void;
  onInspectStage: (stageId: string) => void;
}

const REGION_ZONES: ReadonlyArray<{
  biome: BiomeId;
  x: number;
  y: number;
  rx: number;
  ry: number;
  labelRu: string;
  labelEn: string;
  whisper: 'none' | 'singing' | 'calling';
}> = [
  { biome: 'crystal', x: 46, y: 58, rx: 36, ry: 24, labelRu: 'Солончаки Кастры', labelEn: 'Kastra Salt Flats', whisper: 'singing' },
  { biome: 'canyon', x: 96, y: 42, rx: 32, ry: 22, labelRu: 'Охряное ущелье', labelEn: 'Ochre Gorge', whisper: 'none' },
  { biome: 'storm', x: 158, y: 74, rx: 36, ry: 26, labelRu: 'Ионный провал', labelEn: 'Static Trench', whisper: 'calling' },
  { biome: 'spore', x: 204, y: 76, rx: 34, ry: 24, labelRu: 'Споровое дно', labelEn: 'Spore Basin', whisper: 'singing' },
  { biome: 'needle', x: 288, y: 50, rx: 40, ry: 28, labelRu: 'Буки-Буки · Игла', labelEn: 'Buki-Buki · Needle', whisper: 'calling' },
  { biome: 'epicenter', x: 340, y: 60, rx: 28, ry: 26, labelRu: 'Корень · Юг', labelEn: 'Root · South Pole', whisper: 'calling' },
];

export const PlanetaryMapView: React.FC<PlanetaryMapViewProps> = ({
  save,
  selectedStageId,
  onSelectStage,
  onInspectStage,
}) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const [zoom, setZoom] = useState<MapZoomLevel>('planet');
  const [showWhisperZones, setShowWhisperZones] = useState(true);
  const [showHazards, setShowHazards] = useState(true);

  const selectedStage = CAMPAIGN_STAGES.find((s) => s.id === selectedStageId) ?? CAMPAIGN_STAGES[0];
  const selectedLeg = PLANETARY_LEGS[selectedStage.stageNumber] ?? PLANETARY_LEGS[1];
  const selectedDossier = getStageDossier(selectedStage.id);

  const legs = useMemo(
    () => Object.values(PLANETARY_LEGS).sort((a, b) => a.stageNumber - b.stageNumber),
    [],
  );

  const completedLegs = useMemo(
    () => legs.filter((l) => save.completedChapters.includes(`1_${l.stageNumber}`)),
    [legs, save.completedChapters],
  );

  const viewBox = useMemo(() => {
    if (zoom === 'planet') return '0 0 380 120';
    if (zoom === 'region') {
      const cx = selectedLeg.mapX;
      const cy = selectedLeg.mapY;
      return `${Math.max(0, cx - 95)} ${Math.max(0, cy - 38)} 190 76`;
    }
    if (zoom === 'stage') {
      const cx = selectedLeg.mapX;
      const cy = selectedLeg.mapY;
      return `${Math.max(0, cx - 50)} ${Math.max(0, cy - 22)} 100 44`;
    }
    const cx = selectedLeg.mapX;
    const cy = selectedLeg.mapY;
    return `${Math.max(0, cx - 28)} ${Math.max(0, cy - 14)} 56 28`;
  }, [zoom, selectedLeg]);

  const zoomLevels: Array<{ id: MapZoomLevel; ru: string; en: string }> = [
    { id: 'planet', ru: 'Вся планета', en: 'Planet' },
    { id: 'region', ru: 'Регион', en: 'Region' },
    { id: 'stage', ru: 'Этап', en: 'Stage' },
    { id: 'segment', ru: 'Сегмент', en: 'Segment' },
  ];

  const zoomIdx = zoomLevels.findIndex((z) => z.id === zoom);

  return (
    <div className="space-y-4">
      {/* Map toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-3">
        <div className="flex items-center gap-1 bg-[#0a0f18] p-1 border border-slate-700/60">
          {zoomLevels.map((lvl) => {
            const active = lvl.id === zoom;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setZoom(lvl.id)}
                className={`px-3 py-1.5 text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/60' : 'text-slate-400 hover:text-slate-100 border border-transparent'
                }`}
              >
                {ru ? lvl.ru : lvl.en}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowWhisperZones((v) => !v)}
            className={`px-2.5 py-1.5 text-[11px] font-mono border flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              showWhisperZones ? 'border-[#7FD9A6]/60 text-[#7FD9A6] bg-[#0e201d]' : 'border-slate-700 text-slate-400 bg-[#0b1019]'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            {ru ? 'Зоны «Поёт / Зовёт»' : 'Whisper Zones'}
          </button>
          <button
            type="button"
            onClick={() => setShowHazards((v) => !v)}
            className={`px-2.5 py-1.5 text-[11px] font-mono border flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              showHazards ? 'border-amber-400/60 text-amber-200 bg-[#1f170c]' : 'border-slate-700 text-slate-400 bg-[#0b1019]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {ru ? 'Опасные зоны' : 'Hazards'}
          </button>
          <button
            type="button"
            aria-label={ru ? 'Отдалить' : 'Zoom out'}
            disabled={zoomIdx <= 0}
            onClick={() => zoomIdx > 0 && setZoom(zoomLevels[zoomIdx - 1].id)}
            className="p-1.5 border border-slate-700 text-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label={ru ? 'Приблизить' : 'Zoom in'}
            disabled={zoomIdx >= zoomLevels.length - 1}
            onClick={() => zoomIdx < zoomLevels.length - 1 && setZoom(zoomLevels[zoomIdx + 1].id)}
            className="p-1.5 border border-slate-700 text-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main SVG Planetary Arc Surface */}
      <div className="relative border border-slate-700/70 bg-[#070b12] overflow-hidden">
        <svg viewBox={viewBox} className="w-full h-[270px] sm:h-[320px] select-none transition-all duration-300" aria-label={ru ? 'Карта планеты Арх-9' : 'Arch-9 Planetary Map'}>
          {/* Latitude/longitude graticule */}
          {[20, 40, 60, 80, 100].map((y) => (
            <line key={`lat-${y}`} x1="0" y1={y} x2="380" y2={y} stroke="rgba(148,163,184,0.08)" strokeWidth="0.6" />
          ))}
          {[40, 90, 140, 190, 240, 290, 340].map((x) => (
            <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="120" stroke="rgba(148,163,184,0.08)" strokeWidth="0.6" />
          ))}

          {/* Biosphere Regions */}
          {REGION_ZONES.map((rz) => {
            const bCol = BIOME_LABELS[rz.biome].color;
            const whisperStroke = rz.whisper === 'calling' ? '#c084fc' : rz.whisper === 'singing' ? '#7fd9a6' : bCol;
            return (
              <g key={rz.biome}>
                <ellipse
                  cx={rz.x}
                  cy={rz.y}
                  rx={rz.rx}
                  ry={rz.ry}
                  fill={bCol}
                  fillOpacity="0.09"
                  stroke={showWhisperZones && rz.whisper !== 'none' ? whisperStroke : bCol}
                  strokeOpacity={showWhisperZones && rz.whisper !== 'none' ? 0.55 : 0.25}
                  strokeDasharray={rz.whisper === 'calling' ? '3 2' : rz.whisper === 'singing' ? '1.5 2' : undefined}
                  strokeWidth="0.9"
                />
                {zoom !== 'segment' && (
                  <text
                    x={rz.x}
                    y={rz.y + rz.ry + 6}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize={zoom === 'planet' ? 4.4 : 3.2}
                    fontFamily="monospace"
                  >
                    {ru ? rz.labelRu : rz.labelEn}
                  </text>
                )}
                {showWhisperZones && rz.whisper !== 'none' && zoom !== 'segment' && (
                  <text
                    x={rz.x}
                    y={rz.y - rz.ry + 5}
                    textAnchor="middle"
                    fill={whisperStroke}
                    fontSize={zoom === 'planet' ? 3.5 : 2.6}
                    fontFamily="monospace"
                  >
                    {rz.whisper === 'calling' ? (ru ? '«Зовёт»' : 'Calling') : (ru ? '«Поёт»' : 'Singing')}
                  </text>
                )}
              </g>
            );
          })}

          {/* Full 16-stage route baseline */}
          <polyline
            points={legs.map((l) => `${l.mapX},${l.mapY}`).join(' ')}
            fill="none"
            stroke="rgba(148,163,184,0.34)"
            strokeWidth="1.5"
            strokeDasharray="2.5 2"
          />

          {/* Completed historical expedition path */}
          {completedLegs.length >= 1 && (
            <polyline
              points={completedLegs.map((l) => `${l.mapX},${l.mapY}`).join(' ')}
              fill="none"
              stroke="#7fd9a6"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          )}

          {/* Hazard markers on dangerous stages */}
          {showHazards &&
            CAMPAIGN_STAGES.filter((st) => st.intensity >= 1.5 || st.orderDrones || st.denseFog).map((st) => {
              const leg = PLANETARY_LEGS[st.stageNumber];
              if (!leg) return null;
              return (
                <polygon
                  key={`hz-${st.id}`}
                  points={`${leg.mapX + 5.2},${leg.mapY - 5.2} ${leg.mapX + 7.6},${leg.mapY - 1.4} ${leg.mapX + 2.8},${leg.mapY - 1.4}`}
                  fill="#f59e0b"
                  opacity="0.92"
                />
              );
            })}

          {/* Segment breakdown ticks when zoomed into Segment level */}
          {zoom === 'segment' && selectedDossier && (
            <g>
              {selectedDossier.segments.map((seg, i) => {
                const px = selectedLeg.mapX - 16 + i * 16;
                const py = selectedLeg.mapY + (i === 1 ? -4 : 2);
                return (
                  <g key={seg.index}>
                    <circle cx={px} cy={py} r={3.2} fill={i === 1 ? '#f59e0b' : '#38bdf8'} stroke="#070b12" strokeWidth="0.8" />
                    <text x={px} y={py + 6} textAnchor="middle" fill="#e2e8f0" fontSize="2.7" fontFamily="monospace">
                      {seg.index}. {ru ? seg.nameRu : seg.nameEn}
                    </text>
                  </g>
                );
              })}
              <line
                x1={selectedLeg.mapX - 16}
                y1={selectedLeg.mapY + 2}
                x2={selectedLeg.mapX}
                y2={selectedLeg.mapY - 4}
                stroke="#7fd9a6"
                strokeWidth="0.9"
              />
              <line
                x1={selectedLeg.mapX}
                y1={selectedLeg.mapY - 4}
                x2={selectedLeg.mapX + 16}
                y2={selectedLeg.mapY + 2}
                stroke="#7fd9a6"
                strokeWidth="0.9"
              />
            </g>
          )}

          {/* Clickable Stage Nodes */}
          {legs.map((leg) => {
            const stId = `1_${leg.stageNumber}`;
            const isSelected = stId === selectedStageId;
            const isCompleted = save.completedChapters.includes(stId);
            const isUnlocked = save.unlockedChapters.includes(stId);
            const fill = isCompleted ? '#7fd9a6' : isSelected ? '#38bdf8' : isUnlocked ? '#e8a33d' : '#475569';
            return (
              <g
                key={leg.stageNumber}
                onClick={() => onSelectStage(stId)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle cx={leg.mapX} cy={leg.mapY} r={6.4} fill="none" stroke="#38bdf8" strokeWidth="1.2" />
                )}
                <circle
                  cx={leg.mapX}
                  cy={leg.mapY}
                  r={isSelected ? 3.8 : isUnlocked ? 2.9 : 2.2}
                  fill={fill}
                  stroke="#070b12"
                  strokeWidth="0.9"
                />
                <text
                  x={leg.mapX}
                  y={
                    leg.mapY > 68
                      ? leg.mapY + (isSelected ? 11 : 8.5)
                      : leg.mapY - (isSelected ? 8.8 : 5.6)
                  }
                  textAnchor="middle"
                  fill={isSelected ? '#e0f2fe' : '#cbd5e1'}
                  fontSize={zoom === 'planet' ? 4.2 : 2.8}
                  fontFamily="monospace"
                >
                  {String(leg.stageNumber).padStart(2, '0')}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend strip (zero-pill unboxed typography) */}
        <div className="px-4 py-2 border-t border-slate-800 bg-[#090e16] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#7FD9A6]">● {ru ? 'Пройден' : 'Completed'}</span>
            <span className="text-amber-300">● {ru ? 'Доступен' : 'Unlocked'}</span>
            <span className="text-sky-300">◎ {ru ? 'Выбран' : 'Selected'}</span>
            <span className="text-slate-500">● {ru ? 'Закрыт' : 'Locked'}</span>
          </div>
          <span className="tabular-nums">
            {ru ? `Пройдено перегонов: ${completedLegs.length} / 16` : `Completed legs: ${completedLegs.length} / 16`}
          </span>
        </div>
      </div>

      {/* Selected stage summary strip under the map */}
      {selectedDossier && (
        <div className="p-4 border border-slate-700/70 bg-[#0c121c] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="text-xs font-mono text-cyan-300 tabular-nums">
              {String(selectedStage.stageNumber).padStart(2, '0')} · {ru ? selectedDossier.regionRu : selectedDossier.regionEn} · {ru ? BIOME_LABELS[selectedStage.biome].ru : BIOME_LABELS[selectedStage.biome].en}
            </div>
            <div className="text-base font-display font-bold text-slate-50">
              {ru ? selectedStage.titleRu : selectedStage.titleEn}
            </div>
            <div className="text-xs text-slate-300 font-mono">
              {ru ? selectedDossier.originRu : selectedDossier.originEn} → {ru ? selectedDossier.destRu : selectedDossier.destEn} · {selectedDossier.distanceKm} {ru ? 'км' : 'km'} · 3 {ru ? 'сегмента' : 'segments'}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onInspectStage(selectedStage.id)}
            className="px-4 py-2 text-xs font-display font-bold uppercase tracking-wider bg-cyan-500/20 border border-cyan-400/70 text-cyan-100 hover:bg-cyan-500/30 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            {ru ? 'Открыть карточку этапа' : 'Inspect Stage Dossier'}
          </button>
        </div>
      )}
    </div>
  );
};
