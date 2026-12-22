import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, X } from 'lucide-react';
import type { AudioEngine } from '../game/audio/AudioEngine';
import { LANGUAGES, type UiStrings } from '../game/data/i18n';
import { DEFAULT_BINDINGS } from '../game/rules';
import type {
  ControlBindings,
  DifficultyLevel,
  GraphicsLevel,
  LanguageCode,
  RebindableAction,
  SaveState,
} from '../game/types';
import { AudioMiniPlayer } from './AudioMiniPlayer';

interface SettingsModalProps {
  save: SaveState;
  strings: UiStrings;
  audio: AudioEngine;
  audioPlaying: boolean;
  audioItemIndex: number;
  isFullscreen: boolean;
  isMobile?: boolean;
  onChangeGraphics: (g: GraphicsLevel) => void;
  onChangeDifficulty: (d: DifficultyLevel) => void;
  onChangeLanguage: (l: LanguageCode) => void;
  onUpdateBindings: (b: ControlBindings) => void;
  onChangeUiScale: (scale: number) => void;
  onToggleReducedEffects: () => void;
  onToggleColorblind: () => void;
  onToggleHighContrast: () => void;
  onChangeSteerSensitivity?: (val: number) => void;
  onToggleAutoGas?: () => void;
  onHP:(key:'showHP'|'autoHP')=>void;
  onToggleVibration?: () => void;
  onTogglePlay: () => void;
  onPrevAudio: () => void;
  onNextAudio: () => void;
  onSelectAudio: (idx: number) => void;
  onVolumeChange: (v: number) => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  save,
  strings,
  audio,
  audioPlaying,
  audioItemIndex,
  isFullscreen,
  isMobile = false,
  onChangeGraphics,
  onChangeDifficulty,
  onChangeLanguage,
  onUpdateBindings,
  onChangeUiScale,
  onToggleReducedEffects,
  onToggleColorblind,
  onToggleHighContrast,
  onChangeSteerSensitivity,
  onToggleAutoGas,
  onHP, onToggleVibration,
  onTogglePlay,
  onPrevAudio,
  onNextAudio,
  onSelectAudio,
  onVolumeChange,
  onToggleMute,
  onToggleFullscreen,
  onClose,
}) => {
  const [capturing, setCapturing] = useState<RebindableAction | null>(null);

  useEffect(() => {
    if (!capturing) return;

    const handleKey = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onUpdateBindings({ ...save.bindings, [capturing]: e.code });
      setCapturing(null);
    };

    const handleMouse = (e: MouseEvent) => {
      if (e.button === 0) return;
      e.preventDefault();
      e.stopPropagation();
      onUpdateBindings({ ...save.bindings, [capturing]: `Mouse${e.button}` });
      setCapturing(null);
    };

    window.addEventListener('keydown', handleKey, true);
    window.addEventListener('mousedown', handleMouse, true);
    return () => {
      window.removeEventListener('keydown', handleKey, true);
      window.removeEventListener('mousedown', handleMouse, true);
    };
  }, [capturing, save.bindings, onUpdateBindings]);

  const actions: Array<{ key: RebindableAction; label: string }> = [
    { key: 'throttle', label: 'Throttle' },
    { key: 'brake', label: 'Brake / Reverse' },
    { key: 'steerLeft', label: 'Steer Left' },
    { key: 'steerRight', label: 'Steer Right' },
    { key: 'drift', label: strings.drift },
    { key: 'hop', label: strings.hop },
    { key: 'backflip', label: save.language === 'ru' ? 'Сальто-бэкфлип' : 'Backflip' },
    { key: 'repel', label: save.language === 'ru' ? 'Импульс отпугивания' : 'Repel Pulse' },
    { key: 'glide', label: save.language === 'ru' ? 'Планирование' : 'Glide' },
    { key: 'ability', label: strings.fluxSurge },
    { key: 'resetCamera', label: strings.resetCamera },
    { key: 'pause', label: strings.pause },
  ];

  const formatCode = (code: string) => {
    if (code === 'Mouse2') return 'Right Click';
    if (code === 'Mouse1') return 'Middle Click';
    return code.replace('Key', '').replace('Arrow', '');
  };

  const currentScale = save.uiScale ?? 1;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-black/75">
      <div className="terminal-panel flux-panel rounded-xl w-full max-w-2xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden">
        <div className="shrink-0 flex items-center justify-between px-4 py-2.5 sm:px-6 sm:py-4 border-b border-amber-500/25 gap-2">
          <h2 className="text-base sm:text-xl font-display text-amber-100 truncate">{strings.settings}</h2>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
              className="flux-btn w-9 h-9 rounded flex items-center justify-center"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={strings.close}
              className="flux-btn w-9 h-9 rounded flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className={`flux-scroll flex-1 min-h-0 ${isMobile ? 'p-3.5 space-y-3.5' : 'p-4 sm:p-6 space-y-5'}`}>
          {/* Language & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <label htmlFor="settings-lang" className="text-xs font-display text-amber-200/80">
                {strings.language}
              </label>
              <select
                id="settings-lang"
                value={save.language}
                onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
                className="w-full flux-panel-subtle rounded px-3 py-2 text-sm text-amber-50"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-[#0e121e] text-amber-100">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-display text-amber-200/80">{strings.difficulty}</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['story', 'classic', 'apex'] as DifficultyLevel[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onChangeDifficulty(d)}
                    className={`py-2 px-2 rounded text-xs font-display border capitalize transition-colors ${
                      save.difficulty === d
                        ? 'bg-amber-700/50 border-amber-400 text-amber-50'
                        : 'bg-[#101420] border-amber-500/20 text-amber-100/65'
                    }`}
                  >
                    {d === 'story' ? strings.diffStory : d === 'classic' ? strings.diffClassic : strings.diffApex}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <fieldset className="durability">
            <legend>{save.language==='ru'?'HUD  /  Шкалы HP (корпус и соперники)':'HUD  /  HP Bars (hull & rivals)'}</legend>
            {(['showHP','autoHP'] as const).map(key=><label key={key}>
              {key==='showHP'?(save.language==='ru'?'Показывать HP соперников и корпуса постоянно':'Always show hull & rival HP bars'):(save.language==='ru'?'Автопоказ HP ниже 25% (выкл = скрыть всегда)':'Auto-show HP below 25% (off = always hidden)')}
              <input type="checkbox" role="switch" checked={save[key]!==false} onChange={()=>onHP(key)}/>
            </label>)}
          </fieldset>
          {/* Graphics Quality */}
          <div className="space-y-1">
            <span className="text-xs font-display text-amber-200/80">{strings.graphics}</span>
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
              {(['low', 'medium', 'high', 'ultra'] as GraphicsLevel[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChangeGraphics(g)}
                  className={`py-2 px-2 sm:px-3 rounded text-[11px] sm:text-xs font-display uppercase border transition-colors ${
                    save.graphics === g
                      ? 'bg-teal-900/60 border-teal-400 text-teal-100'
                      : 'bg-[#101420] border-amber-500/20 text-amber-100/65'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Touch Controls Settings (prominent on mobile/tablet) */}
          <div className="space-y-2 pt-1 border-t border-amber-500/15">
            <span className="text-xs font-display text-amber-200/80">{strings.controls} (Touch)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-amber-100/80">
                  <label htmlFor="settings-steer-sens">{strings.steerSensitivity}</label>
                  <span className="font-display font-bold tabular-nums text-amber-300">
                    {(save.touchSteerSensitivity ?? 1).toFixed(2)}×
                  </span>
                </div>
                <input
                  id="settings-steer-sens"
                  type="range"
                  min={0.6}
                  max={1.6}
                  step={0.05}
                  value={save.touchSteerSensitivity ?? 1}
                  onChange={(e) => onChangeSteerSensitivity?.(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1.5 justify-end">
                <button
                  type="button"
                  onClick={() => onToggleAutoGas?.()}
                  className={`flex items-center justify-between px-3 py-2 sm:py-1.5 rounded border text-xs ${
                    save.touchAutoGas
                      ? 'bg-teal-900/55 border-teal-400 text-teal-100'
                      : 'bg-[#101420] border-amber-500/20 text-amber-100/75'
                  }`}
                >
                  <span className="truncate">{strings.autoGas}</span>
                  <span className="font-display font-bold ml-1">{save.touchAutoGas ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleVibration?.()}
                  className={`flex items-center justify-between px-3 py-2 sm:py-1.5 rounded border text-xs ${
                    save.touchVibration !== false
                      ? 'bg-teal-900/55 border-teal-400 text-teal-100'
                      : 'bg-[#101420] border-amber-500/20 text-amber-100/75'
                  }`}
                >
                  <span className="truncate">{strings.vibration}</span>
                  <span className="font-display font-bold ml-1">
                    {save.touchVibration !== false ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Accessibility & UI Scale */}
          <div className="space-y-2 pt-1 border-t border-amber-500/15">
            <span className="text-xs font-display text-amber-200/80">{strings.accessibility}</span>
            <div className={isMobile ? 'grid grid-cols-2 gap-1.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
              {!isMobile && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-amber-100/80">
                    <label htmlFor="settings-ui-scale">{strings.uiScale}</label>
                    <span className="font-display font-bold tabular-nums text-amber-300">
                      {Math.round(currentScale * 100)}%
                    </span>
                  </div>
                  <input
                    id="settings-ui-scale"
                    type="range"
                    min={0.8}
                    max={1.35}
                    step={0.05}
                    value={currentScale}
                    onChange={(e) => onChangeUiScale(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </div>
              )}

              <div className={isMobile ? 'contents' : 'flex flex-col gap-1.5 justify-end'}>
                <button
                  type="button"
                  onClick={onToggleReducedEffects}
                  className={`flex items-center justify-between px-3 py-1.5 rounded border text-xs ${
                    save.reducedEffects
                      ? 'bg-teal-900/55 border-teal-400 text-teal-100'
                      : 'bg-[#101420] border-amber-500/20 text-amber-100/75'
                  }`}
                >
                  <span className="truncate">{strings.reducedEffects}</span>
                  <span className="font-display font-bold ml-1">{save.reducedEffects ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleColorblind}
                  className={`flex items-center justify-between px-3 py-1.5 rounded border text-xs ${
                    save.colorblindMode
                      ? 'bg-teal-900/55 border-teal-400 text-teal-100'
                      : 'bg-[#101420] border-amber-500/20 text-amber-100/75'
                  }`}
                >
                  <span className="truncate">{strings.colorblindMode}</span>
                  <span className="font-display font-bold ml-1">{save.colorblindMode ? 'ON' : 'OFF'}</span>
                </button>
                {!isMobile && (
                  <button
                    type="button"
                    onClick={onToggleHighContrast}
                    className={`flex items-center justify-between px-3 py-1.5 rounded border text-xs ${
                      save.isHighContrast
                        ? 'bg-teal-900/55 border-teal-400 text-teal-100'
                        : 'bg-[#101420] border-amber-500/20 text-amber-100/75'
                    }`}
                  >
                    <span>{strings.highContrast}</span>
                    <span className="font-display font-bold">{save.isHighContrast ? 'ON' : 'OFF'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Audio Player (compact single bar on mobile, full player on PC) */}
          <div className="space-y-1.5 pt-1 border-t border-amber-500/15">
            <span className="text-xs font-display text-amber-200/80">{strings.audio}</span>
            <AudioMiniPlayer
              compact={isMobile}
              audio={isMobile ? undefined : audio}
              isPlaying={audioPlaying}
              audioItemIndex={audioItemIndex}
              volume={save.audioVolume}
              muted={save.audioMuted}
              language={save.language}
              strings={strings}
              onTogglePlay={onTogglePlay}
              onPrevAudio={onPrevAudio}
              onNextAudio={onNextAudio}
              onSelectAudio={onSelectAudio}
              onVolumeChange={onVolumeChange}
              onToggleMute={onToggleMute}
            />
          </div>

          {/* Key & Mouse Rebinding (Desktop Only) */}
          {!isMobile && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-display text-amber-200/80">{strings.controls}</div>
                  <div className="text-[11px] text-amber-100/55">{strings.rebindHint}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdateBindings({ ...DEFAULT_BINDINGS })}
                  className="flux-btn px-2.5 py-1.5 rounded text-[11px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{strings.resetDefaults}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {actions.map((act) => {
                  const isListening = capturing === act.key;
                  return (
                    <button
                      key={act.key}
                      type="button"
                      onClick={() => setCapturing(act.key)}
                      className={`flex items-center justify-between px-3 py-2 rounded border text-xs ${
                        isListening
                          ? 'bg-teal-900/50 border-teal-300 text-teal-100'
                          : 'bg-[#121725] border-amber-500/20 text-amber-100 hover:border-amber-400/50'
                      }`}
                    >
                      <span>{act.label}</span>
                      <span className="font-display font-bold text-amber-300">
                        {isListening ? 'Press Key / RMB...' : formatCode(save.bindings[act.key] ?? DEFAULT_BINDINGS[act.key] ?? '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
