import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronsRight,
  Orbit,
  ScanLine,
  Layers3,
  Globe,
  Maximize2,
  Minimize2,
  Play,
  Settings,
  Users,
  Volume2,
  VolumeX,
  Save,
  Unlock,
} from 'lucide-react';
import { LANGUAGES, type UiStrings } from '../game/data/i18n';
import type { LanguageCode, SaveState } from '../game/types';
import { formatSaveTimestamp, SECRET_UNLOCK_CLICKS_REQUIRED } from '../game/v7Rules';

interface MainMenuProps {
  onCodex: () => void;
  onChapters: () => void;
  onMultiplayer?: () => void;
  onUnlockAllChapters?: () => void;
  onManualSave?: () => void;
  save: SaveState;
  strings: UiStrings;
  isFullscreen?: boolean;
  isMobile?: boolean;
  onStartNewGame: () => void;
  onContinueGame: () => void;
  onOpenSettings: () => void;
  onChangeLanguage: (l: LanguageCode) => void;
  onToggleMute: () => void;
  onToggleFullscreen?: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  save,
  strings,
  isFullscreen = false,
  onCodex,
  onChapters,
  onMultiplayer,
  onUnlockAllChapters,
  onManualSave,
  onStartNewGame,
  onContinueGame,
  onOpenSettings,
  onChangeLanguage,
  onToggleMute,
  onToggleFullscreen,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [secretNotice, setSecretNotice] = useState(false);
  const secretClicksRef = useRef(0);
  const secretTimerRef = useRef<number>(0);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const hasProgress = save.completedChapters.length > 0 || save.currentStageNumber > 1;
  const playLabel = hasProgress ? `${strings.continueGame} · ${save.currentStageNumber}` : strings.newGame;
  const ru = save.language === 'ru' || save.language === 'uk';
  const soundLabel = ru
    ? save.audioMuted
      ? 'Звук выкл.'
      : 'Звук вкл.'
    : save.audioMuted
      ? 'Sound Off'
      : 'Sound On';

  useEffect(() => {
    if (!langOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [langOpen]);

  useEffect(() => {
    return () => {
      if (secretTimerRef.current) window.clearTimeout(secretTimerRef.current);
    };
  }, []);

  const handleSecretTap = () => {
    if (!onUnlockAllChapters) return;
    secretClicksRef.current += 1;
    if (secretTimerRef.current) window.clearTimeout(secretTimerRef.current);
    if (secretClicksRef.current >= SECRET_UNLOCK_CLICKS_REQUIRED) {
      secretClicksRef.current = 0;
      onUnlockAllChapters();
      setSecretNotice(true);
      secretTimerRef.current = window.setTimeout(() => setSecretNotice(false), 3200);
      return;
    }
    secretTimerRef.current = window.setTimeout(() => {
      secretClicksRef.current = 0;
    }, 2200);
  };

  return (
    <div className="launch fixed inset-0 z-10" dir="ltr">
      <header>
        <button
          type="button"
          className="insignia cursor-pointer bg-transparent border-0 p-0"
          onClick={handleSecretTap}
          title={ru ? 'FLUX GP · Арх-9' : 'FLUX GP · Arch-9'}
        >
          <svg viewBox="0 0 72 34" width="64" fill="currentColor" aria-hidden>
            <path d="M0 32 23 2h11L11 32zm17 0L40 2h11L28 32zm17 0L57 2h11L45 32z" />
          </svg>
          <span>FLUX GP</span>
        </button>
        <div className="tools">
          {onManualSave && (
            <>
              <button
                type="button"
                onClick={onManualSave}
                title={ru ? 'Сохранить прогресс' : 'Save Progress'}
                aria-label={ru ? 'Сохранить' : 'Save'}
                data-testid="menu-save-btn"
              >
                <Save size={15} />
                <span className="hidden sm:inline font-mono text-[11px] tabular-nums">
                  {formatSaveTimestamp(save.lastSavedAt, ru)}
                </span>
              </button>
              <i />
            </>
          )}
          <div className="relative" ref={langMenuRef}>
            <button
              aria-label={strings.language}
              aria-expanded={langOpen}
              onClick={() => setLangOpen(!langOpen)}
            >
              <Globe />
              {save.language}
              <ChevronDown size={14} />
            </button>
            {langOpen && (
              <div className="languages">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    aria-pressed={save.language === l.code}
                    onClick={() => {
                      onChangeLanguage(l.code);
                      setLangOpen(false);
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <i />
          <button onClick={onToggleMute} aria-label={soundLabel} title={soundLabel}>
            {save.audioMuted ? <VolumeX /> : <Volume2 />}
          </button>
          <i />
          <button
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? strings.exitFullscreen : strings.fullscreen}
          >
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
          </button>
        </div>
      </header>

      {secretNotice && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-100 border border-cyan-400/70"
          style={{
            background: 'rgba(8, 16, 26, 0.94)',
            clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
          }}
        >
          <Unlock size={14} className="text-[#7FD9A6]" />
          <span>{ru ? 'Все главы и этапы открыты' : 'All chapters and stages unlocked'}</span>
        </div>
      )}

      <section>
        <h1 aria-label="Mutagen Cosmo Grand Prix">
          <svg viewBox="0 0 654 76" fill="currentColor" aria-hidden>
            <g transform="translate(16 1) skewX(-12)" fillRule="evenodd">
              <path d="M0 74V0h32l21 39L75 0h31v74H82V30L60 70H46L24 30v44zM115 0h25v54h40V0h25v57l-17 17h-56l-17-17zM212 0h86v20h-31v54h-25V20h-30zM279 74l42-74h30l40 74h-27l-6-12h-46l-6 12zm43-30h26l-13-25zM392 16l16-16h71v19h-62v36h39v-9h-26V30h50v44h-72l-16-16zM489 0h78v18h-53v10h48v17h-48v11h53v18h-78z" />
            </g>
            <path transform="translate(16 1) skewX(-12)" d="M575 74V0h21l22 36V0h21v74h-21l-22-36v36z" />
          </svg>
          <span>Cosmo Grand Prix</span>
        </h1>
        <nav className="launch-rail">
          <button className="go" onClick={hasProgress ? onContinueGame : onStartNewGame}>
            <Play fill="currentColor" />
            {playLabel}
            <ChevronsRight className="ml-auto" />
          </button>
          <button onClick={onChapters}>
            <Layers3 />
            {strings.chapterSelect}
          </button>
          {onMultiplayer && (
            <button onClick={onMultiplayer} data-testid="menu-multiplayer-btn">
              <Users />
              {ru ? 'Мультиплеер' : 'Multiplayer'}
            </button>
          )}
          <button onClick={onCodex}>
            <ScanLine />
            {strings.codex}
          </button>
          <button onClick={onOpenSettings}>
            <Settings />
            {strings.settings}
          </button>
        </nav>
      </section>
      <footer>
        <div className="hint">
          <kbd>Enter</kbd>
          {ru ? 'Выбрать' : 'Select'}
          <kbd>Esc</kbd>
          {ru ? 'Назад' : 'Back'}
          <kbd>G</kbd>
          {ru ? 'Прыжок+План.' : 'Jump+Glide'}
        </div>
        <button
          type="button"
          className="location cursor-pointer bg-transparent border-0 p-0 text-right"
          onClick={handleSecretTap}
        >
          <div>
            {ru ? 'Планета Арх-9' : 'Planet Arch-9'}
            <small>18° 42′ N &nbsp; 73° 09′ E</small>
          </div>
          <Orbit />
        </button>
      </footer>
    </div>
  );
};
