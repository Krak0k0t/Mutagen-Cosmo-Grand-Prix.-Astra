import type { MultiplayerPeerState, MultiplayerRoomSnapshot } from './types';

type NetMessage =
  | { kind: 'presence'; roomCode: string; peer: MultiplayerPeerState }
  | { kind: 'start'; roomCode: string; stageId: string; hostPeerId: string; at: number }
  | { kind: 'leave'; roomCode: string; peerId: string };

const PEER_STALE_MS = 6500;
const CHANNEL_PREFIX = 'mcgp_astra_mp_';

const PEER_COLORS = [
  '#7fd9a6',
  '#e6ba63',
  '#38bdf8',
  '#fb923c',
  '#c084fc',
  '#f472b6',
  '#a3e635',
  '#facc15',
  '#f87171',
];

function randomCode(len = 6): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export class MultiplayerSession {
  private channel: BroadcastChannel | null = null;
  private socket: WebSocket | null = null;
  private peers = new Map<string, MultiplayerPeerState>();
  private listeners = new Set<(snap: MultiplayerRoomSnapshot | null) => void>();
  private startListeners = new Set<(stageId: string) => void>();
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;

  public readonly localPeerId: string = `pilot_${randomCode(6)}`;
  public localCallsign: string = 'DUSK-9';
  public localColor: string = PEER_COLORS[Math.floor(Math.random() * PEER_COLORS.length)];
  public roomCode: string | null = null;
  public isHost = false;
  public stageId = '1_1';
  public raceStarted = false;
  public ready = true;
  public transport: 'broadcast' | 'ws' = 'broadcast';

  private lastLocalState: Pick<
    MultiplayerPeerState,
    'x' | 'y' | 'z' | 'yaw' | 'speed' | 'progress' | 'hull' | 'retired'
  > = {
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    speed: 0,
    progress: 0,
    hull: 100,
    retired: false,
  };

  public subscribe(listener: (snap: MultiplayerRoomSnapshot | null) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  public onRaceStart(listener: (stageId: string) => void): () => void {
    this.startListeners.add(listener);
    return () => this.startListeners.delete(listener);
  }

  public getSnapshot(): MultiplayerRoomSnapshot | null {
    if (!this.roomCode) return null;
    this.pruneStalePeers();
    const list: MultiplayerPeerState[] = [
      {
        peerId: this.localPeerId,
        callsign: this.localCallsign,
        color: this.localColor,
        stageId: this.stageId,
        ready: this.ready,
        ...this.lastLocalState,
        updatedAt: Date.now(),
      },
    ];
    for (const p of this.peers.values()) {
      list.push(p);
    }
    return {
      roomCode: this.roomCode,
      isHost: this.isHost,
      stageId: this.stageId,
      raceStarted: this.raceStarted,
      transport: this.transport,
      localPeerId: this.localPeerId,
      localCallsign: this.localCallsign,
      peers: list,
    };
  }

  public getRemotePeers(): MultiplayerPeerState[] {
    this.pruneStalePeers();
    return Array.from(this.peers.values());
  }

  public setCallsign(name: string): void {
    const clean = name.trim().slice(0, 18);
    if (!clean) return;
    this.localCallsign = clean;
    if (this.roomCode) {
      this.broadcastPresence();
      this.emit();
    }
  }

  public setStage(stageId: string): void {
    this.stageId = stageId;
    if (this.roomCode) {
      this.broadcastPresence();
      this.emit();
    }
  }

  public setReady(ready: boolean): void {
    this.ready = ready;
    if (this.roomCode) {
      this.broadcastPresence();
      this.emit();
    }
  }

  public createRoom(stageId: string, wsUrl?: string): string {
    const code = randomCode(6);
    this.joinRoom(code, stageId, true, wsUrl);
    return code;
  }

  public joinRoom(code: string, stageId: string, host = false, wsUrl?: string): boolean {
    const normalized = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
    if (normalized.length < 3) return false;
    this.leaveRoom();
    this.roomCode = normalized;
    this.stageId = stageId;
    this.isHost = host;
    this.raceStarted = false;
    this.ready = true;
    this.peers.clear();

    if (wsUrl && wsUrl.trim().startsWith('ws')) {
      this.transport = 'ws';
      try {
        const ws = new WebSocket(`${wsUrl.trim()}?room=${encodeURIComponent(normalized)}`);
        this.socket = ws;
        ws.onopen = () => this.broadcastPresence();
        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data)) as NetMessage;
            this.handleMessage(msg);
          } catch {
            // ignore malformed frame
          }
        };
        ws.onerror = () => {
          this.transport = 'broadcast';
          this.attachBroadcastChannel(normalized);
        };
      } catch {
        this.transport = 'broadcast';
        this.attachBroadcastChannel(normalized);
      }
    } else {
      this.transport = 'broadcast';
      this.attachBroadcastChannel(normalized);
    }

    this.heartbeatTimer = setInterval(() => {
      if (!this.roomCode) return;
      this.pruneStalePeers();
      this.broadcastPresence();
      this.emit();
    }, 1000);

    this.broadcastPresence();
    this.emit();
    return true;
  }

  public startRoomRace(): void {
    if (!this.roomCode) return;
    this.raceStarted = true;
    const msg: NetMessage = {
      kind: 'start',
      roomCode: this.roomCode,
      stageId: this.stageId,
      hostPeerId: this.localPeerId,
      at: Date.now(),
    };
    this.sendRaw(msg);
    this.emit();
    for (const fn of this.startListeners) fn(this.stageId);
  }

  public publishTelemetry(
    state: Pick<
      MultiplayerPeerState,
      'x' | 'y' | 'z' | 'yaw' | 'speed' | 'progress' | 'hull' | 'retired'
    >,
  ): void {
    this.lastLocalState = state;
    if (!this.roomCode) return;
    this.broadcastPresence();
  }

  public leaveRoom(): void {
    if (this.roomCode) {
      this.sendRaw({ kind: 'leave', roomCode: this.roomCode, peerId: this.localPeerId });
    }
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.channel) {
      this.channel.close();
      this.channel = null;
    }
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    this.roomCode = null;
    this.isHost = false;
    this.raceStarted = false;
    this.peers.clear();
    this.emit();
  }

  private attachBroadcastChannel(code: string): void {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      const ch = new BroadcastChannel(`${CHANNEL_PREFIX}${code}`);
      ch.onmessage = (ev) => this.handleMessage(ev.data as NetMessage);
      this.channel = ch;
    } catch {
      this.channel = null;
    }
  }

  private sendRaw(msg: NetMessage): void {
    if (this.channel) {
      try {
        this.channel.postMessage(msg);
      } catch {
        // ignore closed channel
      }
    }
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify(msg));
      } catch {
        // ignore send errors
      }
    }
  }

  private broadcastPresence(): void {
    if (!this.roomCode) return;
    this.sendRaw({
      kind: 'presence',
      roomCode: this.roomCode,
      peer: {
        peerId: this.localPeerId,
        callsign: this.localCallsign,
        color: this.localColor,
        stageId: this.stageId,
        ready: this.ready,
        ...this.lastLocalState,
        updatedAt: Date.now(),
      },
    });
  }

  private handleMessage(msg: NetMessage | null | undefined): void {
    if (!msg || !this.roomCode || msg.roomCode !== this.roomCode) return;
    if (msg.kind === 'presence') {
      if (msg.peer.peerId === this.localPeerId) return;
      this.peers.set(msg.peer.peerId, { ...msg.peer, updatedAt: Date.now() });
      this.emit();
    } else if (msg.kind === 'leave') {
      if (this.peers.delete(msg.peerId)) this.emit();
    } else if (msg.kind === 'start') {
      this.raceStarted = true;
      this.stageId = msg.stageId;
      this.emit();
      for (const fn of this.startListeners) fn(msg.stageId);
    }
  }

  private pruneStalePeers(): void {
    const now = Date.now();
    for (const [id, p] of this.peers) {
      if (now - p.updatedAt > PEER_STALE_MS) {
        this.peers.delete(id);
      }
    }
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }
}

export const sharedMultiplayer = new MultiplayerSession();
