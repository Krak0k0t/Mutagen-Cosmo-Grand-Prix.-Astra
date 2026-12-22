import * as THREE from 'three';
import type { BiomeId } from '../types';

export interface BiomeTerrainTextures {
  terrainAlbedo: THREE.CanvasTexture;
  terrainNormal: THREE.CanvasTexture;
}

export interface SharedProceduralTextures {
  metalBump: THREE.CanvasTexture;
  hullNormal: THREE.CanvasTexture;
  hullMicroScratchRoughness: THREE.CanvasTexture;
  carbonAlbedo: THREE.CanvasTexture;
  pilotSuitNormal: THREE.CanvasTexture;
  cockpitHudTexture: THREE.CanvasTexture;
  brakeDiscRoughness: THREE.CanvasTexture;
  tireNormal: THREE.CanvasTexture;
  tireRoughness: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  sparkSprite: THREE.CanvasTexture;
  beamAlphaMap: THREE.CanvasTexture;
  organicGrainBump: THREE.CanvasTexture;
  organicFiberRoughness: THREE.CanvasTexture;
}

export interface ProceduralTextureSet extends BiomeTerrainTextures, SharedProceduralTextures {}

type ProceduralCanvas = HTMLCanvasElement | OffscreenCanvas;
type Procedural2DContext = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

function isGeckoEngine(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Gecko\/\d|Firefox\//i.test(ua) && !/Chrome|Chromium|Edg\//i.test(ua);
}

function createHtmlProceduralCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function createProceduralCanvasAndCtx(
  width: number,
  height: number,
  options?: { willReadFrequently?: boolean },
): { canvas: ProceduralCanvas; ctx: Procedural2DContext } {
  const preferHtml = isGeckoEngine();
  if (!preferHtml && typeof OffscreenCanvas !== 'undefined') {
    try {
      const off = new OffscreenCanvas(width, height);
      const offCtx = options?.willReadFrequently
        ? off.getContext('2d', { willReadFrequently: true })
        : off.getContext('2d');
      if (offCtx) {
        return { canvas: off, ctx: offCtx };
      }
    } catch {
      // Fall through to detached HTMLCanvasElement
    }
  }
  const htmlCanvas = createHtmlProceduralCanvas(width, height);
  const htmlCtx = options?.willReadFrequently
    ? htmlCanvas.getContext('2d', { willReadFrequently: true })
    : htmlCanvas.getContext('2d');
  if (!htmlCtx) {
    throw new Error('Failed to acquire 2D context for procedural texture');
  }
  return { canvas: htmlCanvas, ctx: htmlCtx };
}

const biomeCanvasCache = new Map<
  BiomeId,
  {
    albedoCanvas: ProceduralCanvas;
    normalCanvas: ProceduralCanvas;
    albedoBitmap: ImageBitmap | null;
    normalBitmap: ImageBitmap | null;
  }
>();

interface SharedCanvasTemplate {
  metalCanvas: ProceduralCanvas;
  hullNormalCanvas: ProceduralCanvas;
  scratchCanvas: ProceduralCanvas;
  carbonCanvas: ProceduralCanvas;
  pilotSuitNormalCanvas: ProceduralCanvas;
  hudCanvas: ProceduralCanvas;
  stubCanvas: ProceduralCanvas;
  shadowCanvas: ProceduralCanvas;
  sparkCanvas: ProceduralCanvas;
  beamCanvas: ProceduralCanvas;
  organicBumpCanvas: ProceduralCanvas;
  organicRoughCanvas: ProceduralCanvas;
}

let sharedCanvasTemplateCache: SharedCanvasTemplate | null = null;

function createTextureFromProceduralSource(
  source: ProceduralCanvas | ImageBitmap,
  options?: {
    srgb?: boolean;
    wrap?: boolean;
    repeatX?: number;
    repeatY?: number;
    maxAnisotropy?: number;
  },
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(source as unknown as HTMLCanvasElement);
  if (options?.srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (options?.wrap !== false) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  if (options?.repeatX !== undefined && options?.repeatY !== undefined) {
    tex.repeat.set(options.repeatX, options.repeatY);
  }
  if (options?.maxAnisotropy !== undefined) {
    tex.anisotropy = options.maxAnisotropy;
  }
  return tex;
}

function createNormalCanvasFromHeight(
  heightData: Float32Array,
  size: number,
  strength: number,
): ProceduralCanvas {
  const { canvas, ctx } = createProceduralCanvasAndCtx(size, size);
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const maxIdx = size - 1;

  for (let y = 0; y < size; y++) {
    const ym = y === 0 ? maxIdx : y - 1;
    const yp = y === maxIdx ? 0 : y + 1;
    const row = y * size;
    const rowM = ym * size;
    const rowP = yp * size;

    for (let x = 0; x < size; x++) {
      const xm = x === 0 ? maxIdx : x - 1;
      const xp = x === maxIdx ? 0 : x + 1;

      const dx = (heightData[row + xp] - heightData[row + xm]) * strength;
      const dy = (heightData[rowP + x] - heightData[rowM + x]) * strength;
      const nx = -dx;
      const ny = -dy;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + 1.0);

      const idx = (row + x) * 4;
      data[idx] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function blendCircleToImageData(
  pxData: Uint8ClampedArray,
  width: number,
  height: number,
  cx: number,
  cy: number,
  radius: number,
  rCol: number,
  gCol: number,
  bCol: number,
  alpha: number,
): void {
  const minX = Math.max(0, Math.floor(cx - radius));
  const maxX = Math.min(width - 1, Math.ceil(cx + radius));
  const minY = Math.max(0, Math.floor(cy - radius));
  const maxY = Math.min(height - 1, Math.ceil(cy + radius));
  const rSq = radius * radius;
  const invA = 1 - alpha;

  for (let y = minY; y <= maxY; y++) {
    const dy = y - cy;
    const dySq = dy * dy;
    const rowOffset = y * width;
    for (let x = minX; x <= maxX; x++) {
      const dx = x - cx;
      if (dx * dx + dySq <= rSq) {
        const pIdx = (rowOffset + x) * 4;
        pxData[pIdx] = Math.round(pxData[pIdx] * invA + rCol * alpha);
        pxData[pIdx + 1] = Math.round(pxData[pIdx + 1] * invA + gCol * alpha);
        pxData[pIdx + 2] = Math.round(pxData[pIdx + 2] * invA + bCol * alpha);
      }
    }
  }
}

export function createBiomeTerrainTextures(
  biome: BiomeId,
  maxAnisotropy: number,
): BiomeTerrainTextures {
  let cached = biomeCanvasCache.get(biome);
  if (!cached) {
    let texSeed = 4109 + biome.charCodeAt(0) * 131;
    const nextRand = () => {
      texSeed = (texSeed * 1664525 + 1013904223) >>> 0;
      return texSeed / 4294967296;
    };

    // 1. Untouched Planetary Terrain Albedo (512x512 seamlessly wrapped toroidal surface grain)
    // Pass willReadFrequently only here because getImageData() runs once per biome lifetime.
    const { canvas: terrCanvas, ctx: gctx } = createProceduralCanvasAndCtx(512, 512, {
      willReadFrequently: true,
    });
    const isCrystal = biome === 'crystal';
    const isCanyon = biome === 'canyon';
    gctx.fillStyle = isCrystal ? '#f5f4ee' : isCanyon ? '#e5c8a8' : '#eef1f4';
    gctx.fillRect(0, 0, 512, 512);

    // Seamless toroidal organic mineral & evaporated salt/sand washes
    for (let i = 0; i < 64; i++) {
      const cx = nextRand() * 512;
      const cy = nextRand() * 512;
      const rad = 22 + nextRand() * 48;
      const shade = isCanyon
        ? i % 3 === 0
          ? 'rgba(227,198,168,0.14)'
          : i % 3 === 1
            ? 'rgba(216,154,74,0.09)'
            : 'rgba(193,96,63,0.07)'
        : i % 3 === 0
          ? 'rgba(255,255,255,0.11)'
          : i % 3 === 1
            ? 'rgba(148,163,184,0.085)'
            : 'rgba(132,122,110,0.065)';
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const wx = cx + ox * 512;
          const wy = cy + oy * 512;
          if (wx + rad < 0 || wx - rad > 512 || wy + rad < 0 || wy - rad > 512) continue;
          const rg = gctx.createRadialGradient(wx, wy, 2, wx, wy, rad);
          rg.addColorStop(0, shade);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          gctx.fillStyle = rg;
          gctx.beginPath();
          gctx.arc(wx, wy, rad, 0, Math.PI * 2);
          gctx.fill();
        }
      }
    }

    const terrSize = 256;
    const terrHeight = new Float32Array(terrSize * terrSize);
    const imgData = gctx.getImageData(0, 0, 512, 512);
    const pxData = imgData.data;

    if (isCrystal) {
      // Single-pass 512x512 toroidal micro-polygon desiccation network + downsampled 256x256 height map
      const siteCount = 32;
      const sitesX = new Float32Array(siteCount);
      const sitesY = new Float32Array(siteCount);
      const cols = Math.round(Math.sqrt(siteCount));
      for (let i = 0; i < siteCount; i++) {
        const gx = i % cols;
        const gy = Math.floor(i / cols) % cols;
        sitesX[i] = ((gx + 0.18 + nextRand() * 0.64) / cols) * 512;
        sitesY[i] = ((gy + 0.18 + nextRand() * 0.64) / cols) * 512;
      }

      const twoPiInv512 = (Math.PI * 2) / 512;
      for (let y = 0; y < 512; y++) {
        const sampleY = (y & 1) === 0;
        const v = y * twoPiInv512;
        const hRow = (y >> 1) * terrSize;
        for (let x = 0; x < 512; x++) {
          let d1Sq = 1e18;
          let d2Sq = 1e18;
          for (let s = 0; s < siteCount; s++) {
            let dx = Math.abs(x - sitesX[s]);
            let dy = Math.abs(y - sitesY[s]);
            if (dx > 256) dx = 512 - dx;
            if (dy > 256) dy = 512 - dy;
            const dSq = dx * dx + dy * dy;
            if (dSq < d1Sq) {
              d2Sq = d1Sq;
              d1Sq = dSq;
            } else if (dSq < d2Sq) {
              d2Sq = dSq;
            }
          }
          const edgeDist = (Math.sqrt(d2Sq) - Math.sqrt(d1Sq)) / 512;
          const crackGroove = Math.max(0, 1 - edgeDist / 0.014);
          const upturnedLip = Math.exp(-Math.pow((edgeDist - 0.022) / 0.014, 2));
          const pIdx = (y * 512 + x) * 4;
          const delta = upturnedLip * 10 - crackGroove * 26;
          pxData[pIdx] = Math.max(0, Math.min(255, pxData[pIdx] + delta));
          pxData[pIdx + 1] = Math.max(0, Math.min(255, pxData[pIdx + 1] + delta * 0.92));
          pxData[pIdx + 2] = Math.max(0, Math.min(255, pxData[pIdx + 2] + delta * 0.8));

          if (sampleY && (x & 1) === 0) {
            const u = x * twoPiInv512;
            const microGrain =
              Math.sin(u * 6 + Math.cos(v * 5)) * 0.05 +
              Math.cos(v * 7 - Math.sin(u * 4)) * 0.04 +
              Math.sin((u * 0.84 + v * 0.54) * 9) * 0.03;
            terrHeight[hRow + (x >> 1)] = 0.5 + upturnedLip * 0.24 - crackGroove * 0.28 + microGrain;
          }
        }
      }
    } else {
      // Non-crystal biomes: single-pass toroidal wind ripples + downsampled 256x256 height map
      const twoPiInv512 = (Math.PI * 2) / 512;
      const shadeScale = isCanyon ? 7 : 5;
      for (let y = 0; y < 512; y++) {
        const sampleY = (y & 1) === 0;
        const v = y * twoPiInv512;
        const hRow = (y >> 1) * terrSize;
        for (let x = 0; x < 512; x++) {
          const u = x * twoPiInv512;
          const warp = Math.sin(v * 2 + Math.cos(u * 3) * 0.6) * 0.45 + Math.cos(u * 2 - v) * 0.25;
          const windRipple = Math.sin((u * 3 + v * 2) * 3 + warp * 2.2);
          const crestShade = windRipple * shadeScale;
          const pIdx = (y * 512 + x) * 4;
          pxData[pIdx] = Math.max(0, Math.min(255, pxData[pIdx] + crestShade));
          pxData[pIdx + 1] = Math.max(0, Math.min(255, pxData[pIdx + 1] + crestShade * 0.92));
          pxData[pIdx + 2] = Math.max(0, Math.min(255, pxData[pIdx + 2] + crestShade * 0.78));

          if (sampleY && (x & 1) === 0) {
            const fineGrain =
              Math.sin(u * 11 + Math.cos(v * 9)) * 0.04 +
              Math.cos(v * 13 - Math.sin(u * 8)) * 0.035;
            terrHeight[hRow + (x >> 1)] = 0.5 + windRipple * 0.14 + fineGrain;
          }
        }
      }
    }

    // Fine isotropic mineral pitting & crystalline/sandstone flecks rendered directly to ImageData
    for (let i = 0; i < 5200; i++) {
      const x = nextRand() * 512;
      const y = nextRand() * 512;
      const r = 0.65 + nextRand() * 1.45;
      const mod = i % 3;
      if (isCanyon) {
        if (mod === 0) blendCircleToImageData(pxData, 512, 512, x, y, r, 227, 198, 168, 0.18);
        else if (mod === 1) blendCircleToImageData(pxData, 512, 512, x, y, r, 183, 174, 164, 0.15);
        else blendCircleToImageData(pxData, 512, 512, x, y, r, 193, 96, 63, 0.11);
      } else {
        if (mod === 0) blendCircleToImageData(pxData, 512, 512, x, y, r, 255, 255, 255, 0.18);
        else if (mod === 1) blendCircleToImageData(pxData, 512, 512, x, y, r, 130, 145, 164, 0.12);
        else blendCircleToImageData(pxData, 512, 512, x, y, r, 107, 96, 85, 0.09);
      }
    }
    gctx.putImageData(imgData, 0, 0);

    const normalCanvas = createNormalCanvasFromHeight(terrHeight, terrSize, 2.4);
    cached = {
      albedoCanvas: terrCanvas,
      normalCanvas,
      albedoBitmap: null,
      normalBitmap: null,
    };
    biomeCanvasCache.set(biome, cached);
    if (typeof createImageBitmap === 'function') {
      const entry = cached;
      void createImageBitmap(terrCanvas).then((bmp) => {
        entry.albedoBitmap = bmp;
      }).catch(() => {});
      void createImageBitmap(normalCanvas).then((bmp) => {
        entry.normalBitmap = bmp;
      }).catch(() => {});
    }
  }

  const terrainAlbedo = createTextureFromProceduralSource(
    cached.albedoBitmap ?? cached.albedoCanvas,
    { srgb: true, wrap: true, repeatX: 48, repeatY: 48, maxAnisotropy },
  );
  const terrainNormal = createTextureFromProceduralSource(
    cached.normalBitmap ?? cached.normalCanvas,
    { srgb: false, wrap: true, repeatX: 48, repeatY: 48, maxAnisotropy },
  );

  return { terrainAlbedo, terrainNormal };
}

function getOrBuildSharedCanvasTemplate(): SharedCanvasTemplate {
  if (sharedCanvasTemplateCache) return sharedCanvasTemplateCache;

  let seed = 88211;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 4. Brushed Metal Bump
  const { canvas: metalCanvas, ctx: mctx } = createProceduralCanvasAndCtx(128, 128);
  mctx.fillStyle = '#808080';
  mctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) {
    const shade = 110 + Math.floor(nextRand() * 36);
    mctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    mctx.fillRect(0, y, 128, 1);
  }

  // 5. High-Detail Vehicle Hull Normal Map (512x512): large aerospace/armor seams, weld beads, hatch, louvers
  const hullSize = 512;
  const hullHeight = new Float32Array(hullSize * hullSize);
  hullHeight.fill(0.55);

  for (let y = 0; y < hullSize; y++) {
    const nearSeamY = Math.abs(y - 220);
    const inLouverY = y > 276 && y < 416 && y % 24 < 8;
    const inHatchY = y > 68 && y < 146;
    const onHatchEdgeY = Math.abs(y - 68) < 2 || Math.abs(y - 146) < 2;
    const inDimpleY = y % 48 >= 18 && y % 48 <= 28;
    const dimpleDy = Math.abs((y % 48) - 23);
    const cosY = Math.cos(y * 0.44) * 0.004;

    for (let x = 0; x < hullSize; x++) {
      let h = 0.55 + Math.sin(x * 0.24) * 0.005 + cosY;
      const nearSeamX = Math.abs(x - 256);
      if (nearSeamX < 3 || nearSeamY < 3) {
        h -= 0.34;
      } else if (nearSeamX < 7 || nearSeamY < 7) {
        h += 0.045 + Math.sin((x + y) * 0.65) * 0.02;
      }
      if (inLouverY && ((x > 96 && x < 188) || (x > 324 && x < 416))) {
        h -= 0.26;
      }
      if (
        inHatchY &&
        x > 296 &&
        x < 408 &&
        (Math.abs(x - 296) < 2 || Math.abs(x - 408) < 2 || onHatchEdgeY)
      ) {
        h -= 0.22;
      }
      if (inDimpleY && (Math.abs(x - 240) < 5 || Math.abs(x - 272) < 5)) {
        const dx = Math.min(Math.abs(x - 240), Math.abs(x - 272));
        if (dx * dx + dimpleDy * dimpleDy <= 14) {
          h += 0.2;
        }
      }
      hullHeight[y * hullSize + x] = h;
    }
  }
  for (let i = 0; i < 420; i++) {
    const sx = Math.floor(nextRand() * hullSize);
    const sy = Math.floor(nextRand() * hullSize);
    const len = 14 + Math.floor(nextRand() * 48);
    const dx = nextRand() > 0.5 ? 1 : -1;
    const dy = (nextRand() - 0.5) * 0.5;
    for (let s = 0; s < len; s++) {
      const px = (((sx + Math.round(s * dx)) % hullSize) + hullSize) % hullSize;
      const py = (((sy + Math.round(s * dy)) % hullSize) + hullSize) % hullSize;
      hullHeight[py * hullSize + px] -= 0.08;
    }
  }
  const hullNormalCanvas = createNormalCanvasFromHeight(hullHeight, hullSize, 3.2);

  // 6. Micro-Scratch, Weld Patina & Brushed Wear Roughness Map (512x512, linear)
  const { canvas: scratchCanvas, ctx: scCtx } = createProceduralCanvasAndCtx(512, 512);
  scCtx.fillStyle = '#6c6c6c';
  scCtx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const v = 92 + Math.floor(nextRand() * 38);
    scCtx.fillStyle = `rgb(${v},${v},${v})`;
    scCtx.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 40; i++) {
    const bx = nextRand() * 512;
    const by = nextRand() * 512;
    const br = 22 + nextRand() * 54;
    const rg = scCtx.createRadialGradient(bx, by, 2, bx, by, br);
    rg.addColorStop(0, i % 2 === 0 ? 'rgba(68,68,68,0.28)' : 'rgba(172,172,172,0.22)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    scCtx.fillStyle = rg;
    scCtx.beginPath();
    scCtx.arc(bx, by, br, 0, Math.PI * 2);
    scCtx.fill();
  }
  scCtx.fillStyle = 'rgba(195,195,195,0.26)';
  scCtx.fillRect(253, 0, 6, 512);
  scCtx.fillRect(0, 217, 512, 6);

  scCtx.lineWidth = 1;
  for (let i = 0; i < 560; i++) {
    const x1 = nextRand() * 512;
    const y1 = nextRand() * 512;
    const ang = (nextRand() - 0.5) * 0.7;
    const len = 10 + nextRand() * 48;
    scCtx.strokeStyle = i % 4 === 0 ? 'rgba(225,225,225,0.46)' : 'rgba(148,148,148,0.28)';
    scCtx.beginPath();
    scCtx.moveTo(x1, y1);
    scCtx.lineTo(x1 + Math.cos(ang) * len, y1 + Math.sin(ang) * len);
    scCtx.stroke();
  }

  // 7. Carbon Fiber Weave Albedo (128x128, SRGB)
  const { canvas: carbonCanvas, ctx: cCtx } = createProceduralCanvasAndCtx(128, 128);
  cCtx.fillStyle = '#11141c';
  cCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    for (let x = 0; x < 128; x += 8) {
      const diag = ((x + y) / 8) % 2 === 0;
      cCtx.fillStyle = diag ? '#1e2432' : '#0c0f15';
      cCtx.fillRect(x, y, 7, 4);
      cCtx.fillStyle = diag ? '#151924' : '#262d3d';
      cCtx.fillRect(x, y + 4, 7, 4);
    }
  }

  // 7b. Ribbed Kevlar/Nomex Pilot Suit Normal Map (128x128, linear)
  const suitSize = 128;
  const suitHeight = new Float32Array(suitSize * suitSize);
  for (let y = 0; y < suitSize; y++) {
    const rib = y % 16 < 3 ? -0.18 : 0.05;
    const cosY = Math.cos(y * 0.85) * 0.14;
    for (let x = 0; x < suitSize; x++) {
      suitHeight[y * suitSize + x] = 0.5 + Math.sin(x * 0.85) * cosY + rib;
    }
  }
  const pilotSuitNormalCanvas = createNormalCanvasFromHeight(suitHeight, suitSize, 2.5);

  // 7c. Cockpit Steering Yoke Digital Telemetry Display (256x128, SRGB)
  const { canvas: hudCanvas, ctx: hctx } = createProceduralCanvasAndCtx(256, 128);
  hctx.fillStyle = '#060c14';
  hctx.fillRect(0, 0, 256, 128);
  hctx.strokeStyle = '#1e293b';
  hctx.lineWidth = 4;
  hctx.strokeRect(4, 4, 248, 120);
  hctx.strokeStyle = '#2dd4bf';
  hctx.lineWidth = 8;
  hctx.beginPath();
  hctx.arc(82, 82, 46, Math.PI * 0.85, Math.PI * 1.85);
  hctx.stroke();
  hctx.strokeStyle = '#f59e0b';
  hctx.beginPath();
  hctx.arc(82, 82, 46, Math.PI * 1.85, Math.PI * 2.15);
  hctx.stroke();
  hctx.fillStyle = '#38bdf8';
  hctx.font = 'bold 20px monospace';
  hctx.fillText('DUSK-9', 146, 38);
  hctx.fillStyle = '#e6ba63';
  hctx.font = 'bold 24px monospace';
  hctx.fillText('FLUX', 146, 70);
  for (let b = 0; b < 6; b++) {
    hctx.fillStyle = b < 4 ? '#2dd4bf' : '#f59e0b';
    hctx.fillRect(146 + b * 15, 86, 11, 20);
  }

  // Lightweight 1x1 stub texture preserving legacy interface fields removed in v5.0 hovercraft rebuild
  const { canvas: stubCanvas } = createProceduralCanvasAndCtx(1, 1);

  // 9. Soft radial contact shadow footprint
  const { canvas: shadowCanvas, ctx: sctx } = createProceduralCanvasAndCtx(128, 128);
  const sg = sctx.createRadialGradient(64, 64, 12, 64, 64, 60);
  sg.addColorStop(0, 'rgba(0,0,0,0.46)');
  sg.addColorStop(0.55, 'rgba(0,0,0,0.18)');
  sg.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);

  // 10. Soft particle glow sprite
  const { canvas: sparkCanvas, ctx: spCtx } = createProceduralCanvasAndCtx(64, 64);
  const spGrad = spCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
  spGrad.addColorStop(0, 'rgba(255,255,255,1)');
  spGrad.addColorStop(0.4, 'rgba(255,230,170,0.75)');
  spGrad.addColorStop(1, 'rgba(255,200,100,0)');
  spCtx.fillStyle = spGrad;
  spCtx.fillRect(0, 0, 64, 64);

  // 11. Longitudinal fade alpha map for volumetric headlight cones
  const { canvas: beamCanvas, ctx: bCtx } = createProceduralCanvasAndCtx(16, 64);
  const bGrad = bCtx.createLinearGradient(0, 0, 0, 64);
  bGrad.addColorStop(0.0, 'rgb(255,255,255)');
  bGrad.addColorStop(0.28, 'rgb(190,190,190)');
  bGrad.addColorStop(0.7, 'rgb(65,65,65)');
  bGrad.addColorStop(0.96, 'rgb(0,0,0)');
  bGrad.addColorStop(1.0, 'rgb(0,0,0)');
  bCtx.fillStyle = bGrad;
  bCtx.fillRect(0, 0, 16, 64);

  // 12. Organic Chitin/Bark/Muscle Fiber Grain Bump + Roughness Maps (256x256, GRAIN_AND_FIBER = true)
  const orgSize = 256;
  const { canvas: organicBumpCanvas, ctx: obCtx } = createProceduralCanvasAndCtx(orgSize, orgSize);
  const { canvas: organicRoughCanvas, ctx: orCtx } = createProceduralCanvasAndCtx(orgSize, orgSize);
  obCtx.fillStyle = '#7e7e7e';
  obCtx.fillRect(0, 0, orgSize, orgSize);
  orCtx.fillStyle = '#b4b4b4';
  orCtx.fillRect(0, 0, orgSize, orgSize);

  // Longitudinal chitin / muscle / bark striations
  for (let i = 0; i < 420; i++) {
    const x = nextRand() * orgSize;
    const y = nextRand() * orgSize;
    const w = 1.1 + nextRand() * 2.4;
    const len = 18 + nextRand() * 58;
    const light = 94 + Math.floor(nextRand() * 112);
    const rgh = 138 + Math.floor(nextRand() * 94);
    obCtx.strokeStyle = `rgba(${light},${light},${light},0.55)`;
    obCtx.lineWidth = w;
    orCtx.strokeStyle = `rgba(${rgh},${rgh},${rgh},0.48)`;
    orCtx.lineWidth = w + 0.6;
    for (const ox of [-orgSize, 0, orgSize]) {
      for (const oy of [-orgSize, 0, orgSize]) {
        const sx = x + ox;
        const sy = y + oy;
        if (sx + len < 0 || sx - len > orgSize || sy + len < 0 || sy - len > orgSize) continue;
        obCtx.beginPath();
        obCtx.moveTo(sx, sy);
        obCtx.quadraticCurveTo(sx + (nextRand() - 0.5) * 8, sy + len * 0.5, sx + (nextRand() - 0.5) * 6, sy + len);
        obCtx.stroke();
        orCtx.beginPath();
        orCtx.moveTo(sx, sy);
        orCtx.lineTo(sx + (nextRand() - 0.5) * 6, sy + len);
        orCtx.stroke();
      }
    }
  }
  // Pores, chitin nodules & dry crust flecks
  for (let i = 0; i < 950; i++) {
    const x = nextRand() * orgSize;
    const y = nextRand() * orgSize;
    const rad = 0.8 + nextRand() * 2.6;
    const dark = i % 3 === 0 ? 52 : 196;
    obCtx.fillStyle = `rgba(${dark},${dark},${dark},0.42)`;
    obCtx.beginPath();
    obCtx.arc(x, y, rad, 0, Math.PI * 2);
    obCtx.fill();
    const rr = i % 2 === 0 ? 115 : 226;
    orCtx.fillStyle = `rgba(${rr},${rr},${rr},0.36)`;
    orCtx.beginPath();
    orCtx.arc(x, y, rad * 1.15, 0, Math.PI * 2);
    orCtx.fill();
  }

  sharedCanvasTemplateCache = {
    metalCanvas,
    hullNormalCanvas,
    scratchCanvas,
    carbonCanvas,
    pilotSuitNormalCanvas,
    hudCanvas,
    stubCanvas,
    shadowCanvas,
    sparkCanvas,
    beamCanvas,
    organicBumpCanvas,
    organicRoughCanvas,
  };
  return sharedCanvasTemplateCache;
}

export function createSharedProceduralTextures(maxAnisotropy: number): SharedProceduralTextures {
  const tpl = getOrBuildSharedCanvasTemplate();

  const metalBump = createTextureFromProceduralSource(tpl.metalCanvas, { wrap: true });
  const hullNormal = createTextureFromProceduralSource(tpl.hullNormalCanvas, {
    wrap: true,
    repeatX: 0.42,
    repeatY: 0.42,
    maxAnisotropy,
  });
  const hullMicroScratchRoughness = createTextureFromProceduralSource(tpl.scratchCanvas, {
    wrap: true,
    repeatX: 0.42,
    repeatY: 0.42,
    maxAnisotropy,
  });
  const carbonAlbedo = createTextureFromProceduralSource(tpl.carbonCanvas, {
    srgb: true,
    wrap: true,
    repeatX: 4,
    repeatY: 4,
    maxAnisotropy,
  });
  const pilotSuitNormal = createTextureFromProceduralSource(tpl.pilotSuitNormalCanvas, {
    wrap: true,
    repeatX: 3,
    repeatY: 3,
    maxAnisotropy,
  });
  const cockpitHudTexture = createTextureFromProceduralSource(tpl.hudCanvas, {
    srgb: true,
    wrap: false,
    maxAnisotropy,
  });

  const stubTex = new THREE.CanvasTexture(tpl.stubCanvas as unknown as HTMLCanvasElement);
  const brakeDiscRoughness = stubTex;
  const tireNormal = stubTex;
  const tireRoughness = stubTex;

  const contactShadow = createTextureFromProceduralSource(tpl.shadowCanvas, { wrap: false });
  const sparkSprite = createTextureFromProceduralSource(tpl.sparkCanvas, {
    srgb: true,
    wrap: false,
  });
  const beamAlphaMap = createTextureFromProceduralSource(tpl.beamCanvas, { wrap: false });
  const organicGrainBump = createTextureFromProceduralSource(tpl.organicBumpCanvas, {
    wrap: true,
    repeatX: 2.5,
    repeatY: 2.5,
    maxAnisotropy,
  });
  const organicFiberRoughness = createTextureFromProceduralSource(tpl.organicRoughCanvas, {
    wrap: true,
    repeatX: 2.5,
    repeatY: 2.5,
    maxAnisotropy,
  });

  return {
    metalBump,
    hullNormal,
    hullMicroScratchRoughness,
    carbonAlbedo,
    pilotSuitNormal,
    cockpitHudTexture,
    brakeDiscRoughness,
    tireNormal,
    tireRoughness,
    contactShadow,
    sparkSprite,
    beamAlphaMap,
    organicGrainBump,
    organicFiberRoughness,
  };
}

export function createProceduralTextureSet(
  biome: BiomeId,
  maxAnisotropy: number,
): ProceduralTextureSet {
  return {
    ...createBiomeTerrainTextures(biome, maxAnisotropy),
    ...createSharedProceduralTextures(maxAnisotropy),
  };
}

export function disposeBiomeTerrainTextures(set: BiomeTerrainTextures): void {
  set.terrainAlbedo.dispose();
  set.terrainNormal.dispose();
}

export function disposeSharedProceduralTextures(set: SharedProceduralTextures): void {
  set.metalBump.dispose();
  set.hullNormal.dispose();
  set.hullMicroScratchRoughness.dispose();
  set.carbonAlbedo.dispose();
  set.pilotSuitNormal.dispose();
  set.cockpitHudTexture.dispose();
  set.brakeDiscRoughness.dispose();
  if (set.tireNormal !== set.brakeDiscRoughness) set.tireNormal.dispose();
  if (set.tireRoughness !== set.brakeDiscRoughness && set.tireRoughness !== set.tireNormal) {
    set.tireRoughness.dispose();
  }
  set.contactShadow.dispose();
  set.sparkSprite.dispose();
  set.beamAlphaMap.dispose();
  set.organicGrainBump.dispose();
  set.organicFiberRoughness.dispose();
}

export function disposeProceduralTextureSet(set: ProceduralTextureSet): void {
  disposeBiomeTerrainTextures(set);
  disposeSharedProceduralTextures(set);
}
