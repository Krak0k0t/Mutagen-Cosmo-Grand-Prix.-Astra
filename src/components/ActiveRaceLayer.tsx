import React, { memo, useEffect, useState } from 'react';
import type { UiStrings } from '../game/data/i18n';
import type {
  AuxCameraViewportRect,
  LanguageCode,
  RaceHudSnapshot,
  SponsorId,
  StageConfig,
} from '../game/types';
import { DamageJournalModal } from './DamageJournalModal';
import { PauseModal } from './PauseModal';
import { RaceHUD } from './RaceHUD';
import { RaceMapModal } from './RaceMapModal';

export interface HudBridgeStore {
  getSnapshot: () => RaceHudSnapshot | null;
  subscribe: (listener: (snapshot: RaceHudSnapshot | null) => void) => () => void;
}

interface ActiveRaceLayerProps {
  hudStore: HudBridgeStore;
  stage: StageConfig;
  activeSponsor: SponsorId | null;
  language: LanguageCode;
  strings: UiStrings;
  muted: boolean;
  isFullscreen: boolean;
  isMobile: boolean;
  colorblindMode: boolean;
  steerSensitivity: number;
  autoGas: boolean;
  showHP?:boolean; autoHP?:boolean;
  vibration: boolean;
  audioPlaying: boolean;
  audioItemIndex: number;
  audioVolume: number;
  paused: boolean;
  showFullMap: boolean;
  showJournal: boolean;
  hasRaceResult: boolean;
  portraitGateActive: boolean;
  lastSavedAt?: number;
  onManualSave?: () => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onConfirmChapterSelect: () => void;
  onReturnMenu: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onResetCamera: () => void;
  onToggleRadar: () => void;
  onOpenFullMap: () => void;
  onCloseFullMap: () => void;
  onOpenJournal: () => void;
  onCloseJournal: () => void;
  onTogglePlay: () => void;
  onPrevAudio: () => void;
  onNextAudio: () => void;
  onSelectAudio: (idx: number) => void;
  onVolumeChange: (v: number) => void;
  onTouchSteer: (steer: number) => void;
  onTouchThrottle: (throttle: number) => void;
  onTouchDrift: (drift: boolean) => void;
  onTouchHop: () => void;
  onTouchAbility: () => void;
  onTouchBackflip?: () => void;
  onTouchRepel?: () => void;
  onTouchGlide?: (active: boolean) => void;
  onDeployBait?: () => void;
  onAuxViewportsChange?: (
    mirror: AuxCameraViewportRect | null,
    sky: AuxCameraViewportRect | null,
  ) => void;
}

export const ActiveRaceLayer: React.FC<ActiveRaceLayerProps> = memo(({
  hudStore,
  stage,
  activeSponsor,
  language,
  strings,
  muted,
  isFullscreen,
  isMobile,
  colorblindMode,
  steerSensitivity,
  autoGas,
  showHP, autoHP, vibration,
  audioPlaying,
  audioItemIndex,
  audioVolume,
  paused,
  showFullMap,
  showJournal,
  hasRaceResult,
  portraitGateActive,
  lastSavedAt,
  onManualSave,
  onPause,
  onResume,
  onRestart,
  onOpenSettings,
  onConfirmChapterSelect,
  onReturnMenu,
  onToggleMute,
  onToggleFullscreen,
  onResetCamera,
  onToggleRadar,
  onOpenFullMap,
  onCloseFullMap,
  onOpenJournal,
  onCloseJournal,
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
  onAuxViewportsChange,
}) => {
  const [hud, setHud] = useState<RaceHudSnapshot | null>(() => hudStore.getSnapshot());

  useEffect(() => {
    setHud(hudStore.getSnapshot());
    return hudStore.subscribe(setHud);
  }, [hudStore]);

  const auxCamsSuspended = paused || showFullMap || showJournal || hasRaceResult || portraitGateActive;

  return (
    <>
      {hud && (
        <RaceHUD
          stage={stage}
          hud={hud}
          language={language}
          strings={strings}
          muted={muted}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          colorblindMode={colorblindMode}
          steerSensitivity={steerSensitivity}
          autoGas={autoGas}
          showHP={showHP} autoHP={autoHP}
          vibration={vibration}
          audioPlaying={audioPlaying}
          audioItemIndex={audioItemIndex}
          audioVolume={audioVolume}
          auxCamsSuspended={auxCamsSuspended}
          onAuxViewportsChange={onAuxViewportsChange}
          onPause={onPause}
          onToggleMute={onToggleMute}
          onToggleFullscreen={onToggleFullscreen}
          onResetCamera={onResetCamera}
          onToggleRadar={onToggleRadar}
          onOpenFullMap={onOpenFullMap}
          onOpenJournal={onOpenJournal}
          onTogglePlay={onTogglePlay}
          onPrevAudio={onPrevAudio}
          onNextAudio={onNextAudio}
          onSelectAudio={onSelectAudio}
          onVolumeChange={onVolumeChange}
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

      {showFullMap && hud && !hasRaceResult && (
        <RaceMapModal
          stage={stage}
          hud={hud}
          language={language}
          strings={strings}
          onClose={onCloseFullMap}
        />
      )}

      {showJournal && hud && !hasRaceResult && (
        <DamageJournalModal
          damageLog={hud.damageLog}
          durability={hud.durability}
          maxDurability={hud.maxDurability}
          language={language}
          strings={strings}
          onClose={onCloseJournal}
        />
      )}

      {paused && !hasRaceResult && !portraitGateActive && (
        <PauseModal
          strings={strings}
          isFullscreen={isFullscreen}
          isMobile={isMobile}
          stage={stage}
          hud={hud}
          activeSponsor={activeSponsor}
          language={language}
          lastSavedAt={lastSavedAt}
          onManualSave={onManualSave}
          onResume={onResume}
          onRestart={onRestart}
          onOpenSettings={onOpenSettings}
          onConfirmChapterSelect={onConfirmChapterSelect}
          onReturnMenu={onReturnMenu}
          onToggleFullscreen={onToggleFullscreen}
        />
      )}
    </>
  );
});

ActiveRaceLayer.displayName = 'ActiveRaceLayer';
