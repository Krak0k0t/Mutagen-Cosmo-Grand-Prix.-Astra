import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw, Smartphone } from 'lucide-react';
import { AudioEngine } from './game/audio/AudioEngine';
import {
  CAMPAIGN_STAGES,
  EPILOGUE_ASLEEP_LINES,
  EPILOGUE_AWAKE_LINES,
  FINALE_PROMPT_LINES,
  getStageById,
  resolveStageEffectiveConfig,
} from './game/data/campaign';
import { unlockAllStageIds } from './game/v7Rules';
import { getUiStrings, isRtlLanguage, pickLoc } from './game/data/i18n';
import { isPointToPointStage } from './game/data/planetaryRoutes';
import { appendChronicleEntry, recordRaceInSeasonSave } from './game/data/seasonCatalog';
import {
  calculateRaceRewards,
  completeChapterProgression,
  createInitialSaveState,
  discoverMutation,
  evaluateSponsorContract,
  exciseTrait,
  getNextStageId,
  loadSaveState,
  persistSaveState,
  prepareChapterEntryState,
  rollPermanentTraits,
  upgradeModule,
} from './game/rules';
import { RaceEngine3D, type StageLoadPhase } from './game/scene/RaceEngine3D';
import type {
  AppScreen,
  AuxCameraViewportRect,
  ControlBindings,
  DifficultyLevel,
  GraphicsLevel,
  LanguageCode,
  RaceFinishResult,
  RaceHudSnapshot,
  SaveState,
  SponsorId,
  StageChoiceOption,
  StageConfig,
  UpgradeModules,
} from './game/types';
import { ActiveRaceLayer, type HudBridgeStore } from './components/ActiveRaceLayer';
import { ChapterSelectModal } from './components/ChapterSelectModal';
import { CodexModal } from './components/CodexModal';
import { DialogueOverlay } from './components/DialogueOverlay';
import { GaragePanel } from './components/GaragePanel';
import { MainMenu } from './components/MainMenu';
import { MultiplayerModal } from './components/MultiplayerModal';
import { RaceResultsModal } from './components/RaceResultsModal';
import { SettingsModal } from './components/SettingsModal';
import { useDeviceType } from './hooks/useDeviceType';

export default function App() {
  const { isMobile, isPortrait } = useDeviceType();
  const [save, setSave] = useState<SaveState>(() => loadSaveState());
  const [screen, setScreen] = useState<AppScreen>('title');
  const [activeStageId, setActiveStageId] = useState<string>('1_1');
  const [paused, setPaused] = useState(false);
  const [showFullMap, setShowFullMap] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [showChapters, setShowChapters] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCodex, setShowCodex] = useState(false);
  const [showMultiplayer, setShowMultiplayer] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioItemIndex, setAudioItemIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [finaleChoice, setFinaleChoice] = useState<'awake' | 'asleep' | null>(null);
  const [raceResult, setRaceResult] = useState<RaceFinishResult | null>(null);
  const [stageLoading, setStageLoading] = useState<{
    progress: number;
    phase: StageLoadPhase;
  } | null>(null);

  const hudRef = useRef<RaceHudSnapshot | null>(null);
  const hudListenersRef = useRef(new Set<(snapshot: RaceHudSnapshot | null) => void>());
  const hudStore = useMemo<HudBridgeStore>(
    () => ({
      getSnapshot: () => hudRef.current,
      subscribe: (listener) => {
        hudListenersRef.current.add(listener);
        return () => {
          hudListenersRef.current.delete(listener);
        };
      },
    }),
    [],
  );

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<RaceEngine3D | null>(null);
  const audioRef = useRef<AudioEngine | null>(null);
  const saveRef = useRef(save);
  saveRef.current = save;

  const showFullMapRef = useRef(showFullMap);
  showFullMapRef.current = showFullMap;
  const showJournalRef = useRef(showJournal);
  showJournalRef.current = showJournal;
  const raceResultRef = useRef(raceResult);
  raceResultRef.current = raceResult;

  const activeStageIdRef = useRef(activeStageId);
  activeStageIdRef.current = activeStageId;

  const strings = useMemo(() => getUiStrings(save.language), [save.language]);

  const activeStage: StageConfig = useMemo(() => {
    const raw = getStageById(activeStageId, save.freeSeasonWins);
    return resolveStageEffectiveConfig(raw, save.storyFlags);
  }, [activeStageId, save.freeSeasonWins, save.storyFlags]);

  // Persist save changes & sync RTL / graphics / accessibility attributes
  useEffect(() => {
    persistSaveState(save);
    document.documentElement.dir = isRtlLanguage(save.language) ? 'rtl' : 'ltr';
    document.documentElement.lang = save.language;
    document.documentElement.style.setProperty('--ui-scale', String(save.uiScale ?? 1));
    document.body.dataset.graphics = save.graphics;
    document.body.dataset.reducedEffects = save.reducedEffects ? 'true' : 'false';
    document.body.dataset.colorblind = save.colorblindMode ? 'true' : 'false';
    document.body.classList.toggle('high-contrast', Boolean(save.isHighContrast));
  }, [save]);

  // Sync device type & accessibility reducedEffects to 3D engine
  useEffect(() => {
    engineRef.current?.syncExternalState({
      isMobile,
      inputMode: isMobile ? 'touch' : 'keyboard',
      reducedEffects: Boolean(save.reducedEffects),
    });
  }, [isMobile, save.reducedEffects]);

  // Mirror game state machine to document.body.dataset.state
  useEffect(() => {
    if (screen === 'race') {
      if (raceResult) {
        document.body.dataset.state = 'gameover';
      } else if (paused) {
        document.body.dataset.state = 'paused';
      } else {
        document.body.dataset.state = 'playing';
      }
    } else if (screen === 'title') {
      document.body.dataset.state = 'title';
    } else {
      document.body.dataset.state = screen;
    }
  }, [screen, paused, raceResult]);

  const portraitGateActive = isMobile && isPortrait && screen === 'race' && !raceResult;

  // Pause 3D simulation cleanly while portrait blocker, Full Map, or Damage Journal is active
  useEffect(() => {
    if (screen !== 'race' || raceResult) return;
    engineRef.current?.setPaused(paused || portraitGateActive || showFullMap || showJournal);
  }, [screen, paused, portraitGateActive, showFullMap, showJournal, raceResult]);

  // Keep Screen Wake Lock active during an active race
  useEffect(() => {
    const activeRace = screen === 'race' && !paused && !raceResult && !portraitGateActive;
    if (!activeRace) return;
    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const acquire = async () => {
      try {
        const wl = (navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<WakeLockSentinel> } }).wakeLock;
        if (!wl || document.visibilityState !== 'visible') return;
        const next = await wl.request('screen');
        if (cancelled) {
          void next.release().catch(() => {});
          return;
        }
        sentinel = next;
      } catch {
        // Ignore unsupported / permission-denied wakeLock
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && !sentinel) {
        void acquire();
      }
    };

    void acquire();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibility);
      if (sentinel) {
        void sentinel.release().catch(() => {});
      }
    };
  }, [screen, paused, raceResult, portraitGateActive]);

  const tryLockLandscape = useCallback(() => {
    if (!isMobile) return;
    try {
      const ori = window.screen?.orientation as ScreenOrientation & {
        lock?: (o: string) => Promise<void>;
      };
      void ori?.lock?.('landscape')?.catch(() => {});
    } catch {
      // Ignore orientation lock failures on browsers without fullscreen requirement
    }
  }, [isMobile]);

  // Fullscreen listener
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = useCallback(() => {
    audioRef.current?.playUiClick(1.1);
    if (!document.fullscreenElement) {
      void document.documentElement
        .requestFullscreen?.()
        .then(() => tryLockLandscape())
        .catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, [tryLockLandscape]);

  // Initialize AudioEngine & RaceEngine3D ONCE
  useEffect(() => {
    const audio = new AudioEngine();
    audio.setVolume(saveRef.current.audioVolume);
    audio.setMuted(saveRef.current.audioMuted);
    audio.setAudioChangeListener((idx, playing) => {
      setAudioItemIndex(idx);
      setAudioPlaying(playing);
    });
    setAudioItemIndex(audio.getCurrentAudioInfo().index);
    audio.tryAutoplay();
    audioRef.current = audio;

    const handleFirstGesture = () => {
      audio.unlockAndPlayMenu();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true, passive: true });

    if (!canvasMountRef.current) {
      return () => {
        window.removeEventListener('pointerdown', handleFirstGesture);
        window.removeEventListener('keydown', handleFirstGesture);
        window.removeEventListener('touchstart', handleFirstGesture);
        audio.dispose();
      };
    }

    const engine = new RaceEngine3D(
      canvasMountRef.current,
      audio,
      saveRef.current.bindings,
      saveRef.current.graphics,
      {
        onHudUpdate: (snapshot) => {
          hudRef.current = snapshot;
          hudListenersRef.current.forEach((listener) => listener(snapshot));
        },
        onStageLoadProgress: (progress01, phase) => {
          if (phase === 'ready' || progress01 >= 1) {
            setStageLoading(null);
          } else {
            setStageLoading({ progress: progress01, phase });
          }
        },
        onMutationDiscovered: (mutId) => {
          setSave((prev) => discoverMutation(prev, mutId));
        },
        onPauseRequested: () => {
          if (showFullMapRef.current) {
            setShowFullMap(false);
            return;
          }
          if (showJournalRef.current) {
            setShowJournal(false);
            return;
          }
          setPaused((prev) => {
            const next = !prev;
            engineRef.current?.setPaused(next);
            return next;
          });
        },
        onMapToggleRequested: () => {
          if (raceResultRef.current) return;
          setShowJournal(false);
          setShowFullMap((prev) => !prev);
        },
        onJournalToggleRequested: () => {
          if (raceResultRef.current) return;
          setShowFullMap(false);
          setShowJournal((prev) => !prev);
        },
        onRaceFinish: (rawResult) => {
          const curSave = saveRef.current;
          const stage = resolveStageEffectiveConfig(
            getStageById(activeStageIdRef.current, curSave.freeSeasonWins),
            curSave.storyFlags,
          );
          const rewards = calculateRaceRewards({
            stageBaseReward: stage.baseReward,
            placement: rawResult.placement,
            dose: rawResult.totalDose,
            doubleDoseBonus: stage.doubleDoseBonus,
            dnf: rawResult.dnf,
            difficulty: curSave.difficulty,
          });

          const forceStage2Chromo = stage.id === '1_2';
          const traitRoll = rawResult.dnf
            ? { nextTraits: curSave.permanentTraits, newlyFixated: [], displaced: [] }
            : rollPermanentTraits(
                rawResult.sessionBoons,
                curSave.permanentTraits,
                forceStage2Chromo,
              );

          const hullPct =
            (rawResult.damageReport.engine +
              rawResult.damageReport.steering +
              rawResult.damageReport.suspension +
              rawResult.damageReport.armor) /
            4;
          const sponsorEval = evaluateSponsorContract(curSave.activeSponsor, {
            dnf: rawResult.dnf,
            placement: rawResult.placement,
            ramsCommitted: rawResult.ramsCommitted,
            totalDose: rawResult.totalDose,
            beaconsCollected: rawResult.beaconsCollected ?? 0,
            hullPercent: hullPct,
            nearMissCount: rawResult.nearMissCount ?? 0,
          });

          const fullResult: RaceFinishResult = {
            ...rawResult,
            ...rewards,
            sponsorId: curSave.activeSponsor ?? null,
            sponsorCompleted: sponsorEval.completed,
            sponsorBonusFluxite: sponsorEval.bonusFluxite,
            sponsorBonusReputation: sponsorEval.bonusReputation,
            totalFluxiteEarned:
              rewards.totalFluxiteEarned +
              rawResult.questBonusFluxite +
              (rawResult.beaconBonusFluxite ?? 0) +
              (rawResult.nearMissBonusFluxite ?? 0) +
              (rawResult.alienPartsBonusFluxite ?? 0) +
              (rawResult.artifactBonusFluxite ?? 0) +
              sponsorEval.bonusFluxite,
            reputationDelta:
              rawResult.reputationDelta +
              rewards.reputationDelta +
              sponsorEval.bonusReputation,
            newlyFixatedTraits: traitRoll.newlyFixated,
            displacedTraits: traitRoll.displaced,
          };

          setRaceResult(fullResult);

          if (!rawResult.dnf) {
            setSave((prev) => {
              const nextStageId = getNextStageId(stage.id);
              let updated = completeChapterProgression(
                prev,
                stage.id,
                nextStageId,
                stage.artifactId,
              );
              const nextStageNum =
                stage.id === 'free_season'
                  ? 17
                  : Math.min(17, stage.stageNumber + 1);
              const prevBestTime = prev.bestRunTimes?.[stage.id];
              const isNewBest =
                prevBestTime === undefined || rawResult.elapsedSec < prevBestTime;
              const bestRunTimes = isNewBest
                ? {
                    ...(prev.bestRunTimes ?? {}),
                    [stage.id]: Number(rawResult.elapsedSec.toFixed(2)),
                  }
                : prev.bestRunTimes;
              const bestRunGhosts =
                isNewBest && rawResult.recordedGhost && rawResult.recordedGhost.length >= 2
                  ? {
                      ...(prev.bestRunGhosts ?? {}),
                      [stage.id]: rawResult.recordedGhost,
                    }
                  : prev.bestRunGhosts;

              updated = {
                ...updated,
                fluxite: updated.fluxite + fullResult.totalFluxiteEarned,
                reputation: Math.max(
                  0,
                  Math.min(100, updated.reputation + fullResult.reputationDelta),
                ),
                permanentTraits: traitRoll.nextTraits,
                totalDose: updated.totalDose + fullResult.totalDose,
                currentStageNumber: Math.max(updated.currentStageNumber, nextStageNum),
                freeSeasonWins:
                  stage.id === 'free_season' ? updated.freeSeasonWins + 1 : updated.freeSeasonWins,
                bestRunTimes,
                bestRunGhosts,
              };
              updated = recordRaceInSeasonSave(updated, stage, fullResult);
              return updated;
            });
          }
        },
      },
    );

    engine.syncExternalState({
      isMobile,
      inputMode: isMobile ? 'touch' : 'keyboard',
      reducedEffects: Boolean(saveRef.current.reducedEffects),
    });
    engine.updateShowcaseTraits(saveRef.current.permanentTraits);
    engineRef.current = engine;

    // Support ?autostart=1(&stage=1_3) for automated test / direct play launch
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const requestedId = params.get('stage') || '1_1';
      const stage = resolveStageEffectiveConfig(
        getStageById(requestedId, saveRef.current.freeSeasonWins),
        saveRef.current.storyFlags,
      );
      setActiveStageId(stage.id);
      setScreen('race');
      setPaused(false);
      setRaceResult(null);
      document.body.dataset.state = 'playing';
      engine.startRace({
        stage,
        seasonNumber: 1 + (saveRef.current.freeSeasonWins ?? 0),
        modules: saveRef.current.modules,
        permanentTraits: saveRef.current.permanentTraits,
        difficulty: saveRef.current.difficulty,
        bestRunGhost: saveRef.current.bestRunGhosts?.[stage.id],
      });
    }

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      hudListenersRef.current.clear();
      hudRef.current = null;
      engineRef.current = null;
      audioRef.current = null;
      engine.dispose();
      audio.dispose();
    };
  }, []);

  const launchRace = useCallback(
    (stageToRun: StageConfig) => {
      audioRef.current?.unlockAndPlayMenu();
      setAudioPlaying(true);
      audioRef.current?.playStartResonance();
      setRaceResult(null);
      setPaused(false);
      setStageLoading({ progress: 0.08, phase: 'textures' });
      setScreen('race');
      document.body.dataset.state = 'playing';
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      tryLockLandscape();
      void engineRef.current?.startRaceAsync({
        stage: stageToRun,
        seasonNumber: 1 + (saveRef.current.freeSeasonWins ?? 0),
        modules: saveRef.current.modules,
        permanentTraits: saveRef.current.permanentTraits,
        difficulty: saveRef.current.difficulty,
        bestRunGhost: saveRef.current.bestRunGhosts?.[stageToRun.id],
      });
    },
    [tryLockLandscape],
  );

  const openStageDialogue = useCallback((stageId: string) => {
    audioRef.current?.unlockAndPlayMenu();
    setAudioPlaying(true);
    audioRef.current?.playUiClick();
    setSave((prev) => prepareChapterEntryState(prev, stageId));
    setActiveStageId(stageId);
    setSelectedChoiceId(null);
    setRaceResult(null);
    setShowChapters(false);
    setScreen('pre_dialogue');
  }, []);

  const handleStartNewGame = useCallback(() => {
    const fresh = {
      ...createInitialSaveState(),
      language: saveRef.current.language,
      graphics: saveRef.current.graphics,
      difficulty: saveRef.current.difficulty,
      bindings: saveRef.current.bindings,
      showHP: saveRef.current.showHP ?? true,
      autoHP: saveRef.current.autoHP ?? true,
      audioMuted: saveRef.current.audioMuted,
      audioVolume: saveRef.current.audioVolume,
      uiScale: saveRef.current.uiScale ?? 1,
      reducedEffects: saveRef.current.reducedEffects ?? false,
      colorblindMode: saveRef.current.colorblindMode ?? false,
      touchSteerSensitivity: saveRef.current.touchSteerSensitivity ?? 1,
      touchAutoGas: saveRef.current.touchAutoGas ?? false,
      touchVibration: saveRef.current.touchVibration ?? true,
    };
    setSave(fresh);
    saveRef.current = fresh;
    openStageDialogue('1_1');
  }, [openStageDialogue]);

  const handleContinueGame = useCallback(() => {
    const num = saveRef.current.currentStageNumber;
    const stageId = num > 16 ? 'free_season' : `1_${Math.max(1, Math.min(16, num))}`;
    openStageDialogue(stageId);
  }, [openStageDialogue]);

  // Enter / Space on Title triggers primary CTA; Escape closes open modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (showFullMap) {
          setShowFullMap(false);
          return;
        }
        if (showJournal) {
          setShowJournal(false);
          return;
        }
        if (showCodex) {
          setShowCodex(false);
          return;
        }
        if (showSettings) {
          setShowSettings(false);
          return;
        }
        if (showChapters) {
          setShowChapters(false);
          return;
        }
        if (screen === 'garage') {
          setScreen('title');
          return;
        }
      }
      if (screen === 'title' && !showChapters && !showSettings && !showCodex) {
        if ((e.code === 'Enter' || e.code === 'Space') && !(e.target instanceof HTMLButtonElement)) {
          e.preventDefault();
          if (saveRef.current.completedChapters.length > 0 || saveRef.current.currentStageNumber > 1) {
            handleContinueGame();
          } else {
            handleStartNewGame();
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, showFullMap, showJournal, showChapters, showSettings, showCodex, handleContinueGame, handleStartNewGame]);

  useEffect(() => {
    const active =
      screen === 'race' &&
      !paused &&
      !portraitGateActive &&
      !showFullMap &&
      !showJournal &&
      !showSettings &&
      !showChapters &&
      !showCodex &&
      !raceResult;
    engineRef.current?.setControlsActive(active);
  }, [screen, paused, portraitGateActive, showFullMap, showJournal, showSettings, showChapters, showCodex, raceResult]);

  const handleSelectPreChoice = (opt: StageChoiceOption) => {
    audioRef.current?.playUiClick(1.15);
    setSelectedChoiceId(opt.id);
    setSave((prev) => ({
      ...prev,
      fluxite: Math.max(0, prev.fluxite + opt.fluxiteDelta),
      reputation: Math.max(0, Math.min(100, prev.reputation + opt.reputationDelta)),
      storyFlags: {
        ...prev.storyFlags,
        [opt.setsFlag.key]: opt.setsFlag.value,
      },
    }));
  };

  const handleChangeDifficulty = (d: DifficultyLevel) => {
    audioRef.current?.playUiClick(0.95);
    setSave((prev) => ({ ...prev, difficulty: d }));
    engineRef.current?.setDifficulty(d);
  };

  const handleChangeGraphics = (g: GraphicsLevel) => {
    audioRef.current?.playUiClick(1.05);
    setSave((prev) => ({ ...prev, graphics: g }));
    engineRef.current?.setGraphicsLevel(g);
  };

  const handleChangeLanguage = (l: LanguageCode) => {
    audioRef.current?.playUiClick(1.0);
    setSave((prev) => ({ ...prev, language: l }));
  };

  const handleUpdateBindings = (b: ControlBindings) => {
    setSave((prev) => ({ ...prev, bindings: b }));
    engineRef.current?.setBindings(b);
  };

  const handleChangeUiScale = (uiScale: number) => {
    audioRef.current?.playUiClick(1.02);
    setSave((prev) => ({ ...prev, uiScale: Math.max(0.8, Math.min(1.5, uiScale)) }));
  };

  const handleToggleReducedEffects = () => {
    audioRef.current?.playUiClick(0.98);
    setSave((prev) => ({ ...prev, reducedEffects: !prev.reducedEffects }));
  };

  const handleToggleColorblind = () => {
    audioRef.current?.playUiClick(1.04);
    setSave((prev) => ({ ...prev, colorblindMode: !prev.colorblindMode }));
  };

  const handleToggleHighContrast = () => {
    audioRef.current?.playUiClick(1.06);
    setSave((prev) => ({ ...prev, isHighContrast: !prev.isHighContrast }));
  };

  const handleChangeSteerSensitivity = (val: number) => {
    setSave((prev) => ({
      ...prev,
      touchSteerSensitivity: Math.max(0.6, Math.min(1.6, Number(val.toFixed(2)))),
    }));
  };

  const handleToggleAutoGas = () => {
    audioRef.current?.playUiClick(1.03);
    setSave((prev) => ({ ...prev, touchAutoGas: !prev.touchAutoGas }));
  };

  const handleToggleVibration = () => {
    audioRef.current?.playUiClick(1.03);
    setSave((prev) => ({ ...prev, touchVibration: prev.touchVibration === false }));
  };

  const handleTogglePlay = useCallback(() => {
    if (!audioRef.current) return;
    const playing = audioRef.current.togglePlay();
    setAudioPlaying(playing);
  }, []);

  const handlePrevAudio = useCallback(() => {
    if (!audioRef.current) return;
    const info = audioRef.current.prevAudio();
    setAudioItemIndex(info.index);
  }, []);

  const handleNextAudio = useCallback(() => {
    if (!audioRef.current) return;
    const info = audioRef.current.nextAudio();
    setAudioItemIndex(info.index);
  }, []);

  const handleSelectAudio = useCallback((idx: number) => {
    if (!audioRef.current) return;
    const info = audioRef.current.selectAudio(idx);
    setAudioItemIndex(info.index);
  }, []);

  const handleVolumeChange = useCallback((v: number) => {
    audioRef.current?.setVolume(v, true);
    setSave((prev) => ({ ...prev, audioVolume: v }));
  }, []);

  const handleToggleMute = useCallback(() => {
    setSave((prev) => {
      const nextMuted = !prev.audioMuted;
      audioRef.current?.setMuted(nextMuted);
      return { ...prev, audioMuted: nextMuted };
    });
  }, []);

  const returnToMenu = useCallback(() => {
    setStageLoading(null);
    setPaused(false);
    setRaceResult(null);
    setScreen('title');
    audioRef.current?.setContext('menu');
    engineRef.current?.enterShowcaseMode(saveRef.current.permanentTraits,true);
  }, []);

  const handlePostRaceContinue = useCallback(() => {
    setStageLoading(null);
    setRaceResult(null);
    setScreen('post_dialogue');
    audioRef.current?.setContext('menu');
    engineRef.current?.enterShowcaseMode(saveRef.current.permanentTraits);
  }, []);

  const handleRacePause = useCallback(() => {
    setShowFullMap(false);
    setShowJournal(false);
    setPaused(true);
    engineRef.current?.setPaused(true);
  }, []);

  const handleRaceResume = useCallback(() => {
    setPaused(false);
    engineRef.current?.setPaused(false);
  }, []);

  const handleManualSave = useCallback(() => {
    const now = Date.now();
    setSave((prev) => {
      const next = { ...prev, lastSavedAt: now };
      persistSaveState(next);
      return next;
    });
    audioRef.current?.playUiClick(1.25);
  }, []);

  const handleUnlockAllChapters = useCallback(() => {
    const allIds = CAMPAIGN_STAGES.map((s) => s.id);
    const now = Date.now();
    setSave((prev) => {
      const next: SaveState = {
        ...prev,
        unlockedChapters: unlockAllStageIds(prev.unlockedChapters, allIds),
        lastSavedAt: now,
      };
      persistSaveState(next);
      return next;
    });
    audioRef.current?.playUiClick(1.65);
  }, []);

  const handleSelectFork = useCallback((stageId: string, forkId: string) => {
    audioRef.current?.playUiClick(1.1);
    setSave((prev) => {
      const next: SaveState = {
        ...prev,
        selectedForks: { ...(prev.selectedForks ?? {}), [stageId]: forkId },
        chronicle: appendChronicleEntry(prev, {
          category: 'story',
          stageId,
          titleRu: 'Выбрана развилка маршрута',
          titleEn: 'Route fork selected',
          detailRu: `Этап ${stageId.replace('1_', '')} · маршрут «${forkId}»`,
          detailEn: `Stage ${stageId.replace('1_', '')} · branch "${forkId}"`,
        }),
      };
      persistSaveState(next);
      return next;
    });
  }, []);

  const handleResetCamera = useCallback(() => engineRef.current?.resetCamera(), []);
  const handleToggleRadar = useCallback(() => engineRef.current?.toggleRadar(), []);
  const handleOpenFullMap = useCallback(() => {
    setShowJournal(false);
    setShowFullMap((prev) => !prev);
  }, []);
  const handleCloseFullMap = useCallback(() => setShowFullMap(false), []);
  const handleOpenJournal = useCallback(() => {
    setShowFullMap(false);
    setShowJournal((prev) => !prev);
  }, []);
  const handleCloseJournal = useCallback(() => setShowJournal(false), []);
  const handleOpenSettings = useCallback(() => setShowSettings(true), []);
  const handleRestartActiveStage = useCallback(() => launchRace(activeStage), [launchRace, activeStage]);
  const handleConfirmChapterSelect = useCallback(() => {
    setPaused(false);
    returnToMenu();
    setShowChapters(true);
  }, [returnToMenu]);
  const handleTouchSteer = useCallback((s: number) => engineRef.current?.setTouchSteer(s), []);
  const handleTouchThrottle = useCallback((t: number) => engineRef.current?.setTouchThrottle(t), []);
  const handleTouchDrift = useCallback((d: boolean) => engineRef.current?.setTouchDrift(d), []);
  const handleTouchHop = useCallback(() => engineRef.current?.triggerTouchHop(), []);
  const handleTouchAbility = useCallback(() => engineRef.current?.triggerTouchAbility(), []);
  const handleTouchBackflip = useCallback(() => engineRef.current?.triggerBackflip(), []);
  const handleTouchRepel = useCallback(() => engineRef.current?.triggerRepel(), []);
  const handleTouchGlide = useCallback((active: boolean) => engineRef.current?.setTouchGlide(active), []);
  const handleDeployBait = useCallback(() => engineRef.current?.deployBaitMarker(), []);
  const handleAuxViewportsChange = useCallback(
    (mirror: AuxCameraViewportRect | null, sky: AuxCameraViewportRect | null) => {
      engineRef.current?.setAuxViewports(mirror, sky);
    },
    [],
  );

  const handlePostDialogueFinish = () => {
    if (activeStage.id === '1_15') {
      setFinaleChoice(null);
      setScreen('finale_choice');
      return;
    }
    setScreen('garage');
  };

  const handleUpgrade = (key: keyof UpgradeModules) => {
    audioRef.current?.playUiClick(1.2);
    setSave((prev) => upgradeModule(prev, key).nextState);
  };

  const handleExcise = (idx: number) => {
    audioRef.current?.playUiClick(0.85);
    setSave((prev) => {
      const res = exciseTrait(prev, idx).nextState;
      engineRef.current?.updateShowcaseTraits(res.permanentTraits);
      return res;
    });
  };

  const finaleOptions: StageChoiceOption[] = [
    {
      id: 'awake',
      labelEn: strings.releaseVoice,
      labelRu: 'Отпустить Голос',
      descEn: 'Open the Needle spire and let the planetary mind speak.',
      descRu: 'Раскрыть Иглу и позволить планетарному разуму заговорить.',
      fluxiteDelta: 0,
      reputationDelta: 10,
      setsFlag: { key: 'ending', value: 'awake' },
    },
    {
      id: 'asleep',
      labelEn: strings.activateSilencer,
      labelRu: 'Активировать глушитель',
      descEn: 'Seal the Root permanently. Forty seasons of radiation end in silence.',
      descRu: 'Усыпить планету навсегда. Сорок сезонов излучения уходят в тишину.',
      fluxiteDelta: 500,
      reputationDelta: 0,
      setsFlag: { key: 'ending', value: 'asleep' },
    },
  ];

  return (
    <main className="relative w-full h-full overflow-hidden bg-[#090b12]">
      {/* Isolated WebGL Canvas Container */}
      <div
        ref={canvasMountRef}
        data-testid="flux-canvas-container"
        className="absolute inset-0 w-full h-full"
      />

      {/* Screen: Title / Main Menu */}
      {screen === 'title' && (
        <MainMenu
          onCodex={() => setShowCodex(true)}
          onChapters={() => setShowChapters(true)}
          onMultiplayer={() => {
            audioRef.current?.playUiClick();
            setShowMultiplayer(true);
          }}
          onUnlockAllChapters={handleUnlockAllChapters}
          onManualSave={handleManualSave}
          save={save}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          onStartNewGame={handleStartNewGame}
          onContinueGame={handleContinueGame}
          onOpenSettings={() => {
            audioRef.current?.playUiClick();
            setShowSettings(true);
          }}
          onChangeLanguage={handleChangeLanguage}
          onToggleMute={handleToggleMute}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Screen: Pre-Race Dialogue & Choice */}
      {screen === 'pre_dialogue' && (
        <DialogueOverlay
          title={pickLoc(save.language, activeStage.titleEn, activeStage.titleRu)}
          subtitle={(() => {
            const p2p = isPointToPointStage(activeStage.id, activeStage.stageNumber);
            return p2p
              ? `${save.language==='ru'?'Этап':'Stage'} ${activeStage.stageNumber} · ×${activeStage.intensity.toFixed(1)} · {distance} ${strings.kmUnit} · ${strings.routePointToPoint}`
              : `${save.language==='ru'?'Этап':'Stage'} ${activeStage.stageNumber} · ×${activeStage.intensity.toFixed(1)} · ${activeStage.laps} Laps · ${strings.routeQualifier}`;
          })()}
          lines={activeStage.preDialogue}
          language={save.language}
          flags={save.storyFlags}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          routeContext={{
            season: 1 + (save.freeSeasonWins ?? 0),
            intensity: activeStage.intensity,
            closed: !isPointToPointStage(activeStage.id, activeStage.stageNumber),
            stageNumber: activeStage.stageNumber,
            biome: activeStage.biome,
            unlockedChapters: save.unlockedChapters,
            completedChapters: save.completedChapters,
          }}
          choicePrompt={
            activeStage.preChoice
              ? pickLoc(save.language, activeStage.preChoice.promptEn, activeStage.preChoice.promptRu)
              : undefined
          }
          choiceOptions={activeStage.preChoice?.options}
          selectedChoiceId={selectedChoiceId}
          activeSponsor={save.activeSponsor ?? null}
          onSelectSponsor={(sid: SponsorId | null) => {
            audioRef.current?.playUiClick(1.05);
            setSave((prev) => ({ ...prev, activeSponsor: sid }));
          }}
          primaryActionLabel={strings.startRace}
          onSelectChoice={handleSelectPreChoice}
          onPrimaryAction={() => launchRace(activeStage)}
          onBack={returnToMenu}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Screen: Active 3D Race HUD & Race-Only Modals (isolated from App root re-renders) */}
      {screen === 'race' && (
        <ActiveRaceLayer
          hudStore={hudStore}
          stage={activeStage}
          activeSponsor={save.activeSponsor ?? null}
          language={save.language}
          strings={strings}
          muted={save.audioMuted}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          colorblindMode={Boolean(save.colorblindMode)}
          steerSensitivity={save.touchSteerSensitivity ?? 1}
          autoGas={Boolean(save.touchAutoGas)}
          showHP={save.showHP} autoHP={save.autoHP}
          vibration={save.touchVibration !== false}
          audioPlaying={audioPlaying}
          audioItemIndex={audioItemIndex}
          audioVolume={save.audioVolume}
          paused={paused}
          showFullMap={showFullMap}
          showJournal={showJournal}
          hasRaceResult={Boolean(raceResult)}
          portraitGateActive={portraitGateActive}
          lastSavedAt={save.lastSavedAt}
          onManualSave={handleManualSave}
          onPause={handleRacePause}
          onResume={handleRaceResume}
          onRestart={handleRestartActiveStage}
          onOpenSettings={handleOpenSettings}
          onConfirmChapterSelect={handleConfirmChapterSelect}
          onReturnMenu={returnToMenu}
          onToggleMute={handleToggleMute}
          onToggleFullscreen={toggleFullscreen}
          onResetCamera={handleResetCamera}
          onToggleRadar={handleToggleRadar}
          onOpenFullMap={handleOpenFullMap}
          onCloseFullMap={handleCloseFullMap}
          onOpenJournal={handleOpenJournal}
          onCloseJournal={handleCloseJournal}
          onTogglePlay={handleTogglePlay}
          onPrevAudio={handlePrevAudio}
          onNextAudio={handleNextAudio}
          onSelectAudio={handleSelectAudio}
          onVolumeChange={handleVolumeChange}
          onTouchSteer={handleTouchSteer}
          onTouchThrottle={handleTouchThrottle}
          onTouchDrift={handleTouchDrift}
          onTouchHop={handleTouchHop}
          onTouchAbility={handleTouchAbility}
          onTouchBackflip={handleTouchBackflip}
          onTouchRepel={handleTouchRepel}
          onTouchGlide={handleTouchGlide}
          onDeployBait={handleDeployBait}
          onAuxViewportsChange={handleAuxViewportsChange}
        />
      )}

      {/* Real Stage Preparation Progress Bar (auto-unmounts when shaders & world are ready) */}
      {screen === 'race' && stageLoading && (
        <div
          data-testid="stage-load-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(stageLoading.progress * 100)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#090b12]/90 pointer-events-auto"
        >
          <div className="flux-panel rounded-xl px-6 py-5 w-72 sm:w-80 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-display text-amber-100">
              <span>
                {stageLoading.phase === 'textures'
                  ? pickLoc(save.language, 'Procedural textures...', 'Процедурные текстуры...')
                  : stageLoading.phase === 'route'
                    ? pickLoc(save.language, 'Route & physics grid...', 'Маршрут и коллайдеры...')
                    : stageLoading.phase === 'terrain'
                      ? pickLoc(save.language, 'World terrain & ecology...', 'Генерация рельефа и фауны...')
                      : stageLoading.phase === 'racers'
                        ? pickLoc(save.language, 'Hovercraft & pilots...', 'Болиды и пилоты...')
                        : pickLoc(save.language, 'Compiling shaders...', 'Компиляция шейдеров...')}
              </span>
              <span className="tabular-nums text-amber-300 font-bold">
                {Math.round(stageLoading.progress * 100)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-900/90 overflow-hidden border border-amber-400/30">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-teal-400 transition-all duration-150"
                style={{ width: `${Math.round(stageLoading.progress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Landscape Portrait Blocker during Race */}
      {portraitGateActive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={strings.rotateDevice}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#070a10]/95 text-center"
        >
          <div className="flux-panel rounded-2xl px-6 py-8 max-w-xs w-full flex flex-col items-center gap-4">
            <div className="relative w-16 h-16 rounded-full bg-amber-500/15 border border-amber-400/45 flex items-center justify-center text-amber-300">
              <Smartphone className="w-8 h-8 -rotate-90 transition-transform" />
              <RotateCw className="w-5 h-5 absolute -top-1 -right-1 text-teal-300 animate-spin" />
            </div>
            <h2 className="text-xl font-display font-bold text-amber-100 flux-text-shadow">
              {strings.rotateDevice}
            </h2>
            <p className="text-xs text-amber-100/75 leading-relaxed">
              {strings.rotateDeviceHint}
            </p>
          </div>
        </div>
      )}

      {/* Race Results Modal */}
      {screen === 'race' && raceResult && (
        <RaceResultsModal
          result={raceResult}
          language={save.language}
          strings={strings}
          isMobile={isMobile}
          onRetry={() => launchRace(activeStage)}
          onContinue={handlePostRaceContinue}
          onRecoverCheckpoint={() => {
            setRaceResult(null);
            setPaused(false);
            setShowFullMap(false);
            setShowJournal(false);
            document.body.dataset.state = 'playing';
            engineRef.current?.recoverFromDeathCheckpoint();
          }}
          onRestartSegment={() => {
            setRaceResult(null);
            setPaused(false);
            setShowFullMap(false);
            setShowJournal(false);
            document.body.dataset.state = 'playing';
            engineRef.current?.restartFromCurrentSegment();
          }}
        />
      )}

      {/* Screen: Post-Race Dialogue */}
      {screen === 'post_dialogue' && (
        <DialogueOverlay
          title={pickLoc(save.language, activeStage.titleEn, activeStage.titleRu)}
          subtitle={`${save.language==='ru'?'Этап':'Stage'} ${activeStage.stageNumber} · Debrief`}
          lines={activeStage.postDialogue}
          language={save.language}
          flags={save.storyFlags}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          primaryActionLabel={activeStage.id === '1_15' ? 'Approach the Root' : strings.garage}
          onPrimaryAction={handlePostDialogueFinish}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Screen: Stage 15 Finale Choice */}
      {screen === 'finale_choice' && (
        <DialogueOverlay
          title="The Root of the Needle"
          subtitle="Finale · Choice"
          lines={FINALE_PROMPT_LINES(save.storyFlags)}
          language={save.language}
          flags={save.storyFlags}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          choicePrompt="Choose the fate of Planet Flux:"
          choiceOptions={finaleOptions}
          selectedChoiceId={finaleChoice}
          primaryActionLabel={strings.continueGame}
          onSelectChoice={(opt) => {
            const endingVal = opt.setsFlag.value as 'awake' | 'asleep';
            setFinaleChoice(endingVal);
            setSave((prev) => ({
              ...prev,
              fluxite: prev.fluxite + opt.fluxiteDelta,
              reputation: Math.min(100, prev.reputation + opt.reputationDelta),
              storyFlags: { ...prev.storyFlags, ending: endingVal },
              unlockedChapters: Array.from(new Set([...prev.unlockedChapters, 'free_season'])),
            }));
          }}
          onPrimaryAction={() => setScreen('epilogue')}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Screen: Finale Epilogue & Free Season Unlock */}
      {screen === 'epilogue' && (
        <DialogueOverlay
          title={
            save.storyFlags.ending === 'asleep'
              ? 'Ending B · Silenced World'
              : 'Ending A · The Conversation'
          }
          subtitle={`${save.language === 'ru' ? 'Эпилог' : 'Epilogue'} · ${save.completedChapters.filter(id=>id.startsWith('1_')).length}/16 · ◆ ${save.fluxite} · ${save.permanentTraits.length} Traits`}
          lines={
            save.storyFlags.ending === 'asleep' ? EPILOGUE_ASLEEP_LINES : EPILOGUE_AWAKE_LINES
          }
          language={save.language}
          flags={save.storyFlags}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          primaryActionLabel={save.language === 'ru' ? 'Глава 16 · Линька' : 'Chapter 16 · The Molt'}
          onPrimaryAction={() => openStageDialogue('1_16')}
          onBack={returnToMenu}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Screen: Garage & Upgrades */}
      {screen === 'garage' && (
        <GaragePanel
          save={save}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          onUpgradeModule={handleUpgrade}
          onExciseTrait={handleExcise}
          onContinueCampaign={handleContinueGame}
          onOpenCodex={() => {
            audioRef.current?.playUiClick();
            setShowCodex(true);
          }}
          onClose={() => setScreen('title')}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Modal: Chapter Select */}
      {showChapters && (
        <ChapterSelectModal
          save={save}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          onSelectChapter={openStageDialogue}
          onSelectFork={handleSelectFork}
          onUpgradeModule={handleUpgrade}
          onExciseTrait={handleExcise}
          onUnlockAllChapters={handleUnlockAllChapters}
          onClose={() => setShowChapters(false)}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Modal: Settings & Rebinding */}
      {showSettings && (
        <SettingsModal
          save={save}
          strings={strings}
          audio={audioRef.current!}
          audioPlaying={audioPlaying}
          audioItemIndex={audioItemIndex}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          onChangeGraphics={handleChangeGraphics}
          onChangeDifficulty={handleChangeDifficulty}
          onChangeLanguage={handleChangeLanguage}
          onUpdateBindings={handleUpdateBindings}
          onChangeUiScale={handleChangeUiScale}
          onToggleReducedEffects={handleToggleReducedEffects}
          onToggleColorblind={handleToggleColorblind}
          onToggleHighContrast={handleToggleHighContrast}
          onChangeSteerSensitivity={handleChangeSteerSensitivity}
          onToggleAutoGas={handleToggleAutoGas}
          onHP={key=>setSave(prev=>({...prev,[key]:prev[key]===false}))}
          onToggleVibration={handleToggleVibration}
          onTogglePlay={handleTogglePlay}
          onPrevAudio={handlePrevAudio}
          onNextAudio={handleNextAudio}
          onSelectAudio={handleSelectAudio}
          onVolumeChange={handleVolumeChange}
          onToggleMute={handleToggleMute}
          onToggleFullscreen={toggleFullscreen}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Modal: Flux Codex */}
      {showCodex && (
        <CodexModal
          save={save}
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          onToggleFullscreen={toggleFullscreen}
          onClose={() => setShowCodex(false)}
        />
      )}

      {/* Modal: Multiplayer Lobby */}
      {showMultiplayer && (
        <MultiplayerModal
          language={save.language}
          defaultStageId={activeStageId}
          onClose={() => setShowMultiplayer(false)}
          onStartMultiplayerRace={(stageId) => {
            setShowMultiplayer(false);
            setActiveStageId(stageId);
            const targetStage = resolveStageEffectiveConfig(
              getStageById(stageId, save.freeSeasonWins ?? 0),
              save.storyFlags,
            );
            launchRace(targetStage);
          }}
        />
      )}
    </main>
  );
}
