import React, { memo, useEffect, useRef } from 'react';
import type { RaceHudSnapshot } from '../game/types';

interface MinimapCanvasProps {
  hud: RaceHudSnapshot;
  ariaLabel: string;
}

const MAP_W = 128;
const MAP_H = 104;
const CX = MAP_W * 0.5;
const CY = MAP_H * 0.56;
const RANGE_M = 950;
const SCALE_PX = 46;
const PX_PER_M = SCALE_PX / RANGE_M;

const RANGE_125_SQ = (RANGE_M * 1.25) * (RANGE_M * 1.25);
const RANGE_130_SQ = (RANGE_M * 1.3) * (RANGE_M * 1.3);
const RANGE_135_SQ = (RANGE_M * 1.35) * (RANGE_M * 1.35);
const RANGE_145_SQ = (RANGE_M * 1.45) * (RANGE_M * 1.45);
const RANGE_SQ = RANGE_M * RANGE_M;
const FORK_DASH: number[] = [3, 2];
const NO_DASH: number[] = [];

export const MinimapCanvas: React.FC<MinimapCanvasProps> = memo(({ hud, ariaLabel }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const dprConfiguredRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (dprConfiguredRef.current !== dpr) {
      dprConfiguredRef.current = dpr;
      canvas.width = Math.round(MAP_W * dpr);
      canvas.height = Math.round(MAP_H * dpr);
    }

    let ctx = ctxRef.current;
    if (!ctx) {
      ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctxRef.current = ctx;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Background & Crosshairs
    ctx.fillStyle = 'rgba(8, 13, 22, 0.88)';
    ctx.fillRect(0, 0, MAP_W, MAP_H);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(CX, 0);
    ctx.lineTo(CX, MAP_H);
    ctx.moveTo(0, CY);
    ctx.lineTo(MAP_W, CY);
    ctx.stroke();

    const playerX = hud.playerX || 0;
    const playerZ = hud.playerZ || 0;
    const playerYaw = hud.playerYaw || 0;
    const fwdX = Math.sin(playerYaw);
    const fwdZ = Math.cos(playerYaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;

    // 2. Weather Fronts
    const weatherFronts = hud.minimapWeatherFronts;
    if (weatherFronts.length > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i < weatherFronts.length; i++) {
        const wf = weatherFronts[i];
        const dx = wf.x - playerX;
        const dz = wf.z - playerZ;
        if (dx * dx + dz * dz > RANGE_135_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        const r = Math.max(4, wf.radius * PX_PER_M);
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 3. Bitumen Lakes
    const lakes = hud.minimapBitumenLakes;
    if (lakes.length > 0) {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < lakes.length; i++) {
        const lk = lakes[i];
        const dx = lk.x - playerX;
        const dz = lk.z - playerZ;
        if (dx * dx + dz * dz > RANGE_130_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 4. Quicksand Patches
    const quicksands = hud.minimapQuicksands;
    if (quicksands && quicksands.length > 0) {
      ctx.fillStyle = 'rgba(26, 22, 18, 0.78)';
      ctx.strokeStyle = '#7FD9A6';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < quicksands.length; i++) {
        const qs = quicksands[i];
        const dx = qs.x - playerX;
        const dz = qs.z - playerZ;
        if (dx * dx + dz * dz > RANGE_130_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        const r = Math.max(2.6, qs.radius * PX_PER_M);
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 5. Alternate Fork Polyline
    const forkPts = hud.minimapForkPoints;
    if (forkPts && forkPts.length > 1) {
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.65)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.setLineDash(FORK_DASH);
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < forkPts.length; i++) {
        const pt = forkPts[i];
        const dx = pt.x - playerX;
        const dz = pt.z - playerZ;
        if (dx * dx + dz * dz > RANGE_145_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      if (started) ctx.stroke();
      ctx.setLineDash(NO_DASH);
    }

    // 6. Main Route Polyline
    const routePts = hud.minimapPoints;
    if (routePts.length > 1) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.78)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < routePts.length; i++) {
        const pt = routePts[i];
        const dx = pt.x - playerX;
        const dz = pt.z - playerZ;
        if (dx * dx + dz * dz > RANGE_145_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      if (started) ctx.stroke();
    }

    // 7. Ravines
    const ravines = hud.radar.ravines;
    if (ravines && ravines.length > 0) {
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (let i = 0; i < ravines.length; i++) {
        const rv = ravines[i];
        const dx = rv.x - playerX;
        const dz = rv.z - playerZ;
        if (dx * dx + dz * dz > RANGE_125_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        const halfLen = Math.min(8, Math.max(3.5, (rv.spanWidth * PX_PER_M) * 0.5));
        const angle = rv.yaw - playerYaw;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(px - halfLen * cosA, py - halfLen * sinA);
        ctx.lineTo(px + halfLen * cosA, py + halfLen * sinA);
        ctx.stroke();
      }
    }

    // 7b. Barchan Dune Belts (Whisper-green crescent arcs facing downwind)
    const duneBelts = hud.minimapDuneBelts;
    if (duneBelts && duneBelts.length > 0) {
      ctx.strokeStyle = '#7FD9A6';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (let i = 0; i < duneBelts.length; i++) {
        const db = duneBelts[i];
        const dx = db.x - playerX;
        const dz = db.z - playerZ;
        if (dx * dx + dz * dz > RANGE_130_SQ) continue;
        const px = CX - (dx * rightX + dz * fwdZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        const wx = Math.sin(db.yaw);
        const wz = Math.cos(db.yaw);
        const dirX = -(wx * rightX + wz * fwdZ);
        const dirY = -(wx * fwdX + wz * fwdZ);
        const ang = Math.atan2(dirY, dirX);
        ctx.beginPath();
        ctx.arc(px, py, 4.4, ang - 1.05, ang + 1.05);
        ctx.stroke();
      }
    }

    // 8. Checkpoints (45-deg rotated square)
    const checkpoints = hud.minimapCheckpoints;
    if (checkpoints.length > 0) {
      const halfDiag = 2.3 * Math.SQRT2;
      for (let i = 0; i < checkpoints.length; i++) {
        const cp = checkpoints[i];
        const dx = cp.x - playerX;
        const dz = cp.z - playerZ;
        if (dx * dx + dz * dz > RANGE_125_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        ctx.fillStyle = cp.reached ? '#34d399' : '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(px, py - halfDiag);
        ctx.lineTo(px + halfDiag, py);
        ctx.lineTo(px, py + halfDiag);
        ctx.lineTo(px - halfDiag, py);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 9. Gates
    const gates = hud.minimapGates;
    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      const dx = g.x - playerX;
      const dz = g.z - playerZ;
      const dSq = dx * dx + dz * dz;
      if (!g.active && dSq > RANGE_125_SQ) continue;
      let localRight = dx * rightX + dz * rightZ;
      let localFwd = dx * fwdX + dz * fwdZ;
      if (g.active && dSq > RANGE_SQ) {
        const s = RANGE_M / Math.sqrt(dSq);
        localRight *= s;
        localFwd *= s;
      }
      const px = CX - localRight * PX_PER_M;
      const py = CY - localFwd * PX_PER_M;
      ctx.fillStyle = g.passed ? '#2dd4bf' : g.active ? '#f59e0b' : '#64748b';
      ctx.beginPath();
      ctx.arc(px, py, g.active ? 3.3 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // 10. Memory Beacons
    const beacons = hud.minimapBeacons;
    if (beacons.length > 0) {
      ctx.fillStyle = '#4a7fb5';
      for (let i = 0; i < beacons.length; i++) {
        const b = beacons[i];
        if (b.collected) continue;
        const dx = b.x - playerX;
        const dz = b.z - playerZ;
        if (dx * dx + dz * dz > RANGE_125_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 11. Alien Artifacts
    const artifacts = hud.minimapArtifacts;
    if (artifacts.length > 0) {
      ctx.fillStyle = '#7fd9a6';
      for (let i = 0; i < artifacts.length; i++) {
        const a = artifacts[i];
        if (a.collected) continue;
        const dx = a.x - playerX;
        const dz = a.z - playerZ;
        if (dx * dx + dz * dz > RANGE_125_SQ) continue;
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        ctx.beginPath();
        ctx.moveTo(px, py - 3);
        ctx.lineTo(px + 2.5, py);
        ctx.lineTo(px, py + 3);
        ctx.lineTo(px - 2.5, py);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 12. Crashed Ship
    const ship = hud.minimapCrashedShip;
    if (ship) {
      const dx = ship.x - playerX;
      const dz = ship.z - playerZ;
      if (dx * dx + dz * dz <= RANGE_130_SQ) {
        const px = CX - (dx * rightX + dz * rightZ) * PX_PER_M;
        const py = CY - (dx * fwdX + dz * fwdZ) * PX_PER_M;
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.moveTo(px, py - 4);
        ctx.lineTo(px + 3.5, py + 3);
        ctx.lineTo(px - 3.5, py + 3);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 13. Active Whirlwinds
    const whirlwinds = hud.radar.whirlwinds;
    if (whirlwinds && whirlwinds.length > 0) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1;
      for (let i = 0; i < whirlwinds.length; i++) {
        const w = whirlwinds[i];
        if (w.strength <= 0.1) continue;
        const dx = w.x - playerX;
        const dz = w.z - playerZ;
        const dSq = dx * dx + dz * dz;
        let localRight = dx * rightX + dz * rightZ;
        let localFwd = dx * fwdX + dz * fwdZ;
        if (dSq > RANGE_SQ) {
          const s = RANGE_M / Math.sqrt(dSq);
          localRight *= s;
          localFwd *= s;
        }
        const px = CX - localRight * PX_PER_M;
        const py = CY - localFwd * PX_PER_M;
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 14. Incoming Threat Blips
    const threats = hud.incomingThreats;
    if (threats.length > 0) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < threats.length; i++) {
        const th = threats[i];
        const dx = th.worldX - playerX;
        const dz = th.worldZ - playerZ;
        const dSq = dx * dx + dz * dz;
        let localRight = dx * rightX + dz * rightZ;
        let localFwd = dx * fwdX + dz * fwdZ;
        if (dSq > RANGE_SQ) {
          const s = RANGE_M / Math.sqrt(dSq);
          localRight *= s;
          localFwd *= s;
        }
        const px = CX - localRight * PX_PER_M;
        const py = CY - localFwd * PX_PER_M;
        ctx.beginPath();
        ctx.arc(px, py, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 15. Rival Racers
    const racers = hud.minimapRacers;
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      if (r.isPlayer) continue;
      const dx = r.x - playerX;
      const dz = r.z - playerZ;
      const dSq = dx * dx + dz * dz;
      let localRight = dx * rightX + dz * rightZ;
      let localFwd = dx * fwdX + dz * fwdZ;
      if (dSq > RANGE_SQ) {
        const s = RANGE_M / Math.sqrt(dSq);
        localRight *= s;
        localFwd *= s;
      }
      const px = CX - localRight * PX_PER_M;
      const py = CY - localFwd * PX_PER_M;
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 16. Active Whisper Locator Target
    if (hud.radar.active && hud.radar.distance > 0) {
      const dx = hud.radar.x - playerX;
      const dz = hud.radar.z - playerZ;
      const dSq = dx * dx + dz * dz;
      let localRight = dx * rightX + dz * rightZ;
      let localFwd = dx * fwdX + dz * fwdZ;
      if (dSq > RANGE_SQ) {
        const s = RANGE_M / Math.sqrt(dSq);
        localRight *= s;
        localFwd *= s;
      }
      const px = CX - localRight * PX_PER_M;
      const py = CY - localFwd * PX_PER_M;
      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.moveTo(px, py - 4);
      ctx.lineTo(px + 3.2, py);
      ctx.lineTo(px, py + 4);
      ctx.lineTo(px - 3.2, py);
      ctx.closePath();
      ctx.fill();
    }

    // 17. Player Heading Arrow
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(CX, CY - 5);
    ctx.lineTo(CX + 3.5, CY + 4);
    ctx.lineTo(CX, CY + 2);
    ctx.lineTo(CX - 3.5, CY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }, [hud]);

  return (
    <canvas
      ref={canvasRef}
      width={MAP_W}
      height={MAP_H}
      aria-label={ariaLabel}
      className="block w-[128px] h-[104px]"
    />
  );
});

MinimapCanvas.displayName = 'MinimapCanvas';
