import React from 'react';
import { Volume2, VolumeX, Play, Pause, SkipForward, SkipBack, Disc3 } from 'lucide-react';
import { MUSIC_ITEMS, type AudioEngine } from '../game/audio/AudioEngine';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import type { LanguageCode } from '../game/types';

interface AudioMiniPlayerProps {
  audio?: AudioEngine;
  isPlaying: boolean;
  audioItemIndex: number;
  volume: number;
  muted: boolean;
  language?: LanguageCode;
  strings: UiStrings;
  compact?: boolean;
  onTogglePlay: () => void;
  onPrevAudio?: () => void;
  onNextAudio: () => void;
  onSelectAudio?: (idx: number) => void;
  onVolumeChange: (v: number) => void;
  onToggleMute: () => void;
}

export const AudioMiniPlayer: React.FC<AudioMiniPlayerProps> = ({
  isPlaying,
  audioItemIndex,
  volume,
  muted,
  language = 'en',
  strings,
  compact = false,
  onTogglePlay,
  onPrevAudio,
  onNextAudio,
  onSelectAudio,
  onVolumeChange,
  onToggleMute,
}) => {
  const safeIdx = ((audioItemIndex % MUSIC_ITEMS.length) + MUSIC_ITEMS.length) % MUSIC_ITEMS.length;
  const item = MUSIC_ITEMS[safeIdx];
  const itemTitle = pickLoc(language, item.titleEn, item.titleRu);

  if (compact) {
    return (
      <div className="flux-panel-subtle rounded-lg px-2 py-1 flex items-center gap-1.5 text-xs pointer-events-auto">
        {onPrevAudio && (
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onPrevAudio();
            }}
            aria-label={strings.prevAudio}
            title={strings.prevAudio}
            className="flux-btn w-6 h-6 rounded flex items-center justify-center shrink-0"
          >
            <SkipBack className="w-3 h-3" />
          </button>
        )}

        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.currentTarget.blur();
            onTogglePlay();
          }}
          aria-label={isPlaying ? strings.pause : strings.play}
          title={isPlaying ? strings.pause : strings.play}
          className="flux-btn w-6 h-6 rounded flex items-center justify-center shrink-0"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>

        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.currentTarget.blur();
            onNextAudio();
          }}
          aria-label={strings.nextAudio}
          title={strings.nextAudio}
          className="flux-btn w-6 h-6 rounded flex items-center justify-center shrink-0"
        >
          <SkipForward className="w-3 h-3" />
        </button>

        <div
          className="min-w-0 max-w-[120px] truncate text-amber-100/90 font-display text-[10px] tracking-wide flux-text-shadow pr-0.5"
          title={itemTitle}
        >
          {safeIdx + 1}/8 · {itemTitle}
        </div>
      </div>
    );
  }

  return (
    <div className="flux-panel-subtle rounded-lg px-2.5 sm:px-3 py-2 flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 text-xs max-w-full">
      <div className="flex items-center gap-1.5 shrink-0">
        {onPrevAudio && (
          <button
            type="button"
            onClick={onPrevAudio}
            aria-label={strings.prevAudio}
            title={strings.prevAudio}
            className="flux-btn w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center shrink-0"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? strings.pause : strings.play}
          title={isPlaying ? strings.pause : strings.play}
          className="flux-btn w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center shrink-0"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={onNextAudio}
          aria-label={strings.nextAudio}
          title={strings.nextAudio}
          className="flux-btn w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center shrink-0"
        >
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <Disc3
          className={`w-3.5 h-3.5 shrink-0 ${
            isPlaying ? 'text-teal-300' : 'text-amber-200/60'
          }`}
        />
        {onSelectAudio ? (
          <select
            aria-label={strings.selectAudio}
            value={safeIdx}
            onChange={(e) => onSelectAudio(Number(e.target.value))}
            className="bg-transparent text-amber-100/95 font-display text-[10px] sm:text-[11px] tracking-wide w-full min-w-0 truncate focus:outline-none cursor-pointer"
          >
            {MUSIC_ITEMS.map((t) => (
              <option key={t.index} value={t.index} className="bg-[#0e121e] text-amber-100">
                {t.index + 1}/8 · {pickLoc(language, t.titleEn, t.titleRu)}
              </option>
            ))}
          </select>
        ) : (
          <div className="min-w-0 truncate text-amber-100/90 font-display text-[10px] sm:text-[11px] tracking-wide">
            {safeIdx + 1}/8 · {itemTitle}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="text-amber-200/80 hover:text-amber-100 p-1 shrink-0"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={muted ? 0 : volume}
          aria-label={strings.volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          className="w-20 sm:w-20 accent-amber-400 shrink-0"
        />
      </div>
    </div>
  );
};
