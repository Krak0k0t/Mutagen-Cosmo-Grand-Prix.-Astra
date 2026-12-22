import React, { useEffect, useState } from 'react';
import { Copy, Check, Radio, Users, X, Play, LogOut, Link2 } from 'lucide-react';
import { sharedMultiplayer } from '../game/multiplayer';
import { CAMPAIGN_STAGES } from '../game/data/campaign';
import { pickLoc } from '../game/data/i18n';
import type { LanguageCode, MultiplayerRoomSnapshot } from '../game/types';

interface MultiplayerModalProps {
  language: LanguageCode;
  defaultStageId: string;
  onClose: () => void;
  onStartMultiplayerRace: (stageId: string, roomCode: string) => void;
}

export const MultiplayerModal: React.FC<MultiplayerModalProps> = ({
  language,
  defaultStageId,
  onClose,
  onStartMultiplayerRace,
}) => {
  const ru = language === 'ru' || language === 'uk';
  const [snap, setSnap] = useState<MultiplayerRoomSnapshot | null>(() => sharedMultiplayer.getSnapshot());
  const [callsign, setCallsign] = useState<string>(sharedMultiplayer.localCallsign || (ru ? 'Пилот Арх-9' : 'Arch-9 Pilot'));
  const [joinCode, setJoinCode] = useState('');
  const [stageId, setStageId] = useState<string>(defaultStageId || '1_1');
  const [relayUrl, setRelayUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const unsubRoom = sharedMultiplayer.subscribe(setSnap);
    const unsubStart = sharedMultiplayer.onRaceStart((sid) => {
      onStartMultiplayerRace(sid, sharedMultiplayer.roomCode ?? '');
    });
    return () => {
      unsubRoom();
      unsubStart();
    };
  }, [onStartMultiplayerRace]);

  const handleCreate = () => {
    sharedMultiplayer.setCallsign(callsign.trim() || (ru ? 'Хост' : 'Host'));
    sharedMultiplayer.createRoom(stageId, relayUrl.trim() || undefined);
  };

  const handleJoin = () => {
    const code = joinCode.trim().toUpperCase();
    if (!code) return;
    sharedMultiplayer.setCallsign(callsign.trim() || (ru ? 'Гонщик' : 'Racer'));
    sharedMultiplayer.joinRoom(code, stageId, false, relayUrl.trim() || undefined);
  };

  const handleCopy = () => {
    if (!snap?.roomCode) return;
    navigator.clipboard?.writeText(snap.roomCode).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const inRoom = Boolean(snap?.roomCode);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6"
      style={{ background: 'rgba(5, 7, 11, 0.84)' }}
      data-testid="multiplayer-modal"
    >
      <div
        className="w-full max-w-xl overflow-hidden flex flex-col max-h-[92dvh]"
        style={{
          background: 'linear-gradient(155deg, rgba(16, 19, 27, 0.98) 0%, rgba(9, 11, 16, 0.99) 100%)',
          border: '1px solid rgba(216, 154, 74, 0.34)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(127, 217, 166, 0.16)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid rgba(216, 154, 74, 0.18)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <Radio className="w-5 h-5 text-[#7FD9A6] shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-lg tracking-wider text-amber-50 uppercase truncate">
                {ru ? 'Мультиплеер · Комната заезда' : 'Multiplayer · Race Lobby'}
              </h2>
              <p className="text-[11px] font-mono text-[#7FD9A6]/80 tracking-wide">
                {ru
                  ? 'Локальные вкладки + внешний WebSocket relay · До 10 участников'
                  : 'Cross-tab live sync + optional WebSocket relay · Up to 10 racers'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ru ? 'Закрыть' : 'Close'}
            className="w-9 h-9 flex items-center justify-center text-amber-100/70 hover:text-amber-50 hover:bg-white/5 transition-colors cursor-pointer"
            style={{ border: '1px solid rgba(216, 154, 74, 0.24)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">
          {!inRoom || !snap ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300/80">
                    {ru ? 'Позывной пилота' : 'Pilot Callsign'}
                  </span>
                  <input
                    type="text"
                    value={callsign}
                    maxLength={20}
                    onChange={(e) => setCallsign(e.target.value)}
                    className="w-full px-3 py-2 text-amber-50 font-mono text-xs outline-none focus:border-[#7FD9A6]"
                    style={{
                      background: 'rgba(6, 8, 13, 0.9)',
                      border: '1px solid rgba(216, 154, 74, 0.26)',
                    }}
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-300/80">
                    {ru ? 'Этап заезда' : 'Stage Route'}
                  </span>
                  <select
                    value={stageId}
                    onChange={(e) => setStageId(e.target.value)}
                    className="w-full px-3 py-2 text-amber-50 font-mono text-xs outline-none focus:border-[#7FD9A6]"
                    style={{
                      background: 'rgba(6, 8, 13, 0.9)',
                      border: '1px solid rgba(216, 154, 74, 0.26)',
                    }}
                  >
                    {CAMPAIGN_STAGES.slice(0, 8).map((st) => (
                      <option key={st.id} value={st.id} className="bg-[#0b0e14]">
                        {st.stageNumber}. {pickLoc(language, st.titleEn, st.titleRu)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-amber-100/60 flex items-center gap-1.5">
                  <Link2 className="w-3 h-3 text-[#7FD9A6]" />
                  {ru ? 'WebSocket relay (необязательно для сети)' : 'WebSocket Relay URL (optional for internet play)'}
                </span>
                <input
                  type="url"
                  value={relayUrl}
                  placeholder="wss://..."
                  onChange={(e) => setRelayUrl(e.target.value)}
                  className="w-full px-3 py-2 text-amber-50 font-mono text-xs outline-none focus:border-[#7FD9A6]"
                  style={{
                    background: 'rgba(6, 8, 13, 0.9)',
                    border: '1px solid rgba(148, 163, 184, 0.24)',
                  }}
                />
              </label>

              <div
                className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
                style={{ borderTop: '1px solid rgba(216, 154, 74, 0.14)' }}
              >
                <button
                  type="button"
                  onClick={handleCreate}
                  className="py-3 px-4 font-display text-xs uppercase tracking-wider font-bold text-[#090d11] transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #7FD9A6 0%, #52b886 100%)',
                  }}
                  data-testid="mp-create-room"
                >
                  <Users className="w-4 h-4" />
                  <span>{ru ? 'Создать комнату' : 'Create Room'}</span>
                </button>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={joinCode}
                    maxLength={8}
                    placeholder={ru ? 'КОД КОМНАТЫ' : 'ROOM CODE'}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    className="flex-1 min-w-0 px-3 py-2 font-mono text-xs uppercase tracking-widest text-amber-50 outline-none focus:border-amber-400"
                    style={{
                      background: 'rgba(6, 8, 13, 0.9)',
                      border: '1px solid rgba(216, 154, 74, 0.28)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleJoin}
                    className="px-4 py-2 font-display text-xs uppercase tracking-wider text-amber-100 hover:bg-amber-500/15 transition-colors cursor-pointer"
                    style={{ border: '1px solid rgba(216, 154, 74, 0.45)' }}
                    data-testid="mp-join-room"
                  >
                    {ru ? 'Войти' : 'Join'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {/* Room Code Strip */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{
                  background: 'rgba(127, 217, 166, 0.06)',
                  borderLeft: '3px solid #7FD9A6',
                }}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7FD9A6]">
                    {ru ? 'Код активной комнаты' : 'Active Room Code'}
                  </div>
                  <div className="font-mono text-2xl font-bold tracking-[0.28em] text-amber-50 mt-0.5 tabular-nums">
                    {snap.roomCode}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="px-3 py-2 text-xs font-mono flex items-center gap-1.5 text-[#7FD9A6] hover:bg-[#7FD9A6]/10 cursor-pointer"
                    style={{ border: '1px solid rgba(127, 217, 166, 0.36)' }}
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? (ru ? 'Скопировано' : 'Copied') : ru ? 'Копия' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => sharedMultiplayer.leaveRoom()}
                    className="px-3 py-2 text-xs font-mono flex items-center gap-1.5 text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                    style={{ border: '1px solid rgba(244, 63, 94, 0.36)' }}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    {ru ? 'Выйти' : 'Leave'}
                  </button>
                </div>
              </div>

              {/* Roster */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-amber-200/70">
                  <span>{ru ? 'Пилоты в лобби' : 'Lobby Pilots'}</span>
                  <span className="tabular-nums">{snap.peers.length} / 10</span>
                </div>
                <div style={{ borderTop: '1px solid rgba(216, 154, 74, 0.16)' }}>
                  {snap.peers.map((peer) => {
                    const isSelf = peer.peerId === snap.localPeerId;
                    return (
                      <div
                        key={peer.peerId}
                        className="flex items-center justify-between py-2.5 px-2 text-xs font-mono"
                        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}
                      >
                        <span className={isSelf ? 'text-[#7FD9A6] font-semibold' : 'text-amber-50'}>
                          {peer.callsign}{' '}
                          {isSelf && <span className="text-amber-300/70">({ru ? 'ВЫ' : 'YOU'})</span>}
                        </span>
                        <span
                          className="text-[10px] uppercase tracking-wider"
                          style={{ color: peer.ready ? '#7FD9A6' : '#f59e0b' }}
                        >
                          {isSelf && snap.isHost
                            ? ru ? 'ХОСТ' : 'HOST'
                            : peer.ready
                              ? ru ? 'ГОТОВ' : 'READY'
                              : ru ? 'ОЖИДАНИЕ' : 'WAITING'}
                        </span>
                      </div>
                    );
                  })}
                  {snap.peers.length < 2 && (
                    <div className="py-4 px-2 text-[11px] font-mono text-amber-100/50">
                      {ru
                        ? 'Откройте вторую вкладку и введите этот код, либо начните заезд сразу с AI-пелотоном.'
                        : 'Open another tab and enter this code, or launch immediately against the AI peloton.'}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => sharedMultiplayer.setReady(true)}
                  className="px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-amber-100 hover:bg-white/5 cursor-pointer"
                  style={{ border: '1px solid rgba(216, 154, 74, 0.35)' }}
                >
                  {ru ? 'Подтвердить готовность' : 'Mark Ready'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sharedMultiplayer.startRoomRace();
                    onStartMultiplayerRace(snap.stageId || stageId, snap.roomCode);
                  }}
                  className="px-6 py-2.5 font-display text-xs uppercase tracking-wider font-bold text-[#090d11] flex items-center gap-2 cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #d89a4a 0%, #f0b76a 100%)',
                  }}
                  data-testid="mp-start-race"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{ru ? 'Старт заезда' : 'Start Race'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
