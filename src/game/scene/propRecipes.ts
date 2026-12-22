import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ARIZONA_WORLD_STRATA_PALETTE, getBiomePropPalette } from '../data/biomePalettes';
import type { BiomeId } from '../types';

export type PropRecipeId =
  | 'toros'
  | 'giant_toros'
  | 'outcrop'
  | 'mine_skeleton'
  | 'salt_sculpture'
  | 'race_wreckage'
  | 'waypost'
  | 'salt_flowers'
  | 'mesa'
  | 'hoodoo'
  | 'canyon_arch'
  | 'salt_dome'
  | 'yardang';

export interface RecipeGeometrySet {
  recipeId: PropRecipeId;
  primary: THREE.BufferGeometry;
  secondary: THREE.BufferGeometry;
  accent?: THREE.BufferGeometry;
  primaryHex: number;
  secondaryHex: number;
  accentHex?: number;
  partCount: number;
}

export const RECIPE_BASE_HEIGHT_M: Record<PropRecipeId, number> = {
  toros: 4.4,
  giant_toros: 30.0,
  outcrop: 4.4,
  mine_skeleton: 9.5,
  salt_sculpture: 6.4,
  race_wreckage: 1.8,
  waypost: 8.0,
  salt_flowers: 1.15,
  mesa: 48.0,
  hoodoo: 22.0,
  canyon_arch: 18.0,
  salt_dome: 72.0,
  yardang: 6.2,
};

function seededNorm(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Normalizes any BufferGeometry so mergeGeometries never mismatches index/uv/normal buffers.
 */
function prepPart(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) {
    geo.dispose();
  }
  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }
  const count = g.attributes.position.count;
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  // Strip any stray tangent/color attributes so all merged parts share exact attribute keys
  for (const key in g.attributes) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }
  return g;
}

function mergeNormalizedParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  for (let i = 0; i < parts.length; i++) {
    parts[i] = prepPart(parts[i]);
  }
  const merged = mergeGeometries(parts, false);
  for (let i = 0; i < parts.length; i++) {
    parts[i].dispose();
  }
  if (!merged) {
    throw new Error('Failed to merge normalized recipe geometry parts');
  }
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}

const _recipeTriCLow = new THREE.Color();
const _recipeTriCMid = new THREE.Color();
const _recipeTriCHigh = new THREE.Color();
const _recipeTriTmp = new THREE.Color();

export function applyTriLayerVertexColors(
  geo: THREE.BufferGeometry,
  lowHex: number,
  midHex: number,
  highHex: number,
): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const count = pos.count;
  const arr = pos.array as Float32Array;
  const stride = pos.itemSize || 3;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < count; i++) {
    const y = arr[i * stride + 1];
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const spanY = Math.max(0.001, maxY - minY);
  const invSpanY = 1 / spanY;
  _recipeTriCLow.setHex(lowHex);
  _recipeTriCMid.setHex(midHex);
  _recipeTriCHigh.setHex(highHex);
  const cols = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const base = i * stride;
    const x = arr[base];
    const y = arr[base + 1];
    const z = arr[base + 2];
    const t = Math.max(0, Math.min(1, (y - minY) * invSpanY));
    const jitter = Math.sin(x * 5.7 + z * 4.3) * 0.12;
    const u = Math.max(0, Math.min(1, t + jitter));
    if (u < 0.55) {
      _recipeTriTmp.copy(_recipeTriCLow).lerp(_recipeTriCMid, u / 0.55);
    } else {
      _recipeTriTmp.copy(_recipeTriCMid).lerp(_recipeTriCHigh, (u - 0.55) / 0.45);
    }
    const cBase = i * 3;
    cols[cBase] = _recipeTriTmp.r;
    cols[cBase + 1] = _recipeTriTmp.g;
    cols[cBase + 2] = _recipeTriTmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return geo;
}

function createDeformedSlabGeo(
  radius: number,
  squashY: number,
  seed: number,
  detail = 1,
): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const arr = pos.array as Float32Array;
  const stride = pos.itemSize || 3;
  for (let i = 0; i < pos.count; i++) {
    const base = i * stride;
    const x = arr[base];
    const y = arr[base + 1];
    const z = arr[base + 2];
    const ang = Math.atan2(z, x);
    const radialWarp =
      1 +
      Math.sin(ang * 3 + seed * 1.9) * 0.18 +
      Math.cos(ang * 5 - seed * 2.7) * 0.1;
    const flatTop = y > 0 ? y * squashY * 0.78 : y * squashY * 0.92;
    arr[base] = x * radialWarp;
    arr[base + 1] = flatTop;
    arr[base + 2] = z * (2 - radialWarp) * 0.54 + z * 0.46;
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function createOffsetApexSpireGeo(
  baseRadius: number,
  topRadius: number,
  height: number,
  sides: number,
  apexShiftX: number,
  apexShiftZ: number,
  seed: number,
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(topRadius, baseRadius, height, sides, 2);
  geo.translate(0, height * 0.5, 0);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const hFrac = Math.max(0, Math.min(1, y / height));
    const facetRipple = 1 + Math.sin(Math.atan2(z, x) * 2 + seed) * 0.14 * (1 - hFrac * 0.4);
    pos.setXYZ(
      i,
      x * facetRipple + apexShiftX * hFrac * hFrac,
      y,
      z * facetRipple + apexShiftZ * hFrac * hFrac,
    );
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Recipe 1: TOROS (5-8 flattened slabs stacked with offsets & blue-grey shadow seams)
 * Base ~3-6 m, Height ~2-8 m (at scale 0.7-1.6).
 */
export function buildTorosRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const primaryParts: THREE.BufferGeometry[] = [];
  const seamParts: THREE.BufferGeometry[] = [];

  const tierCount = 6;
  let curY = 0.35;
  let curX = 0;
  let curZ = 0;

  for (let i = 0; i < tierCount; i++) {
    const t = i / (tierCount - 1);
    const seed = variant * 17 + i * 5.3 + 1;
    const rad = THREE.MathUtils.lerp(2.75, 1.05, t) * (0.92 + seededNorm(seed) * 0.18);
    const squash = 0.32 + seededNorm(seed + 1) * 0.1;
    const slabH = rad * squash * 1.45;

    const slab = createDeformedSlabGeo(rad, squash, seed, 1);
    slab.rotateY(seededNorm(seed + 2) * Math.PI * 2);
    slab.rotateX((seededNorm(seed + 3) - 0.5) * 0.18);
    slab.rotateZ((seededNorm(seed + 4) - 0.5) * 0.18);
    slab.translate(curX, curY + slabH * 0.38, curZ);
    primaryParts.push(slab);

    // Blue-grey shadow seam / recessed salt crust collar between stacked slabs
    const seam = createDeformedSlabGeo(rad * 0.94, squash * 0.62, seed + 9, 1);
    seam.rotateY(seededNorm(seed + 5) * Math.PI * 2);
    seam.translate(curX * 0.92, curY + slabH * 0.76, curZ * 0.92);
    seamParts.push(seam);

    curY += slabH * 0.86;
    curX += (seededNorm(seed + 6) - 0.5) * 0.78;
    curZ += (seededNorm(seed + 7) - 0.5) * 0.78;
  }

  return {
    recipeId: 'toros',
    primary: mergeNormalizedParts(primaryParts),
    secondary: mergeNormalizedParts(seamParts),
    primaryHex: pal.saltWhite,
    secondaryHex: pal.shadowTone,
    partCount: tierCount * 2,
  };
}

/**
 * Recipe 2: GIANT-TOROS (Landmark recipe: same stacked recipe at 6-10x scale, visible 1-2 km)
 */
export function buildGiantTorosRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const primaryParts: THREE.BufferGeometry[] = [];
  const seamParts: THREE.BufferGeometry[] = [];

  // Wind-sheared jagged salt cliff spurs with overhangs & clefts (zero uniform pancake discs)
  const tierCount = 6;
  let curY = 1.2;
  let curX = 0;
  let curZ = 0;

  for (let i = 0; i < tierCount; i++) {
    const t = i / (tierCount - 1);
    const seed = variant * 23 + i * 7.1 + 3;
    const isOverhang = i % 2 === 1;
    const baseR = THREE.MathUtils.lerp(18.5, 5.4, t) * (0.9 + seededNorm(seed) * 0.2);
    const topR = baseR * (isOverhang ? 1.12 : 0.72);
    const slabH = 3.6 + seededNorm(seed + 1) * 2.4;

    const slab = createDeformedMesaTier(baseR, topR, slabH, 10, seed + 2.3, {
      undercut: isOverhang ? 0.22 : 0.08,
      overhang: isOverhang ? 0.14 : 0.03,
      gullyDepth: 0.24,
      tiltX: (seededNorm(seed + 3) - 0.5) * 0.22,
      tiltZ: (seededNorm(seed + 4) - 0.5) * 0.22,
    });
    slab.rotateY(seededNorm(seed + 2) * Math.PI * 2);
    slab.translate(curX, curY, curZ);
    primaryParts.push(slab);

    const seam = createDeformedMesaTier(baseR * 0.82, baseR * 0.76, slabH * 0.42, 9, seed + 11, {
      undercut: 0.18,
      gullyDepth: 0.22,
    });
    seam.rotateY(seededNorm(seed + 5) * Math.PI * 2);
    seam.translate(curX * 0.92, curY + slabH * 0.74, curZ * 0.92);
    seamParts.push(seam);

    curY += slabH * 0.86;
    curX += (seededNorm(seed + 6) - 0.42) * 5.2;
    curZ += (seededNorm(seed + 7) - 0.48) * 5.2;
  }

  // Asymmetric broken salt crag spire rising from one flank
  const crag = createOffsetApexSpireGeo(
    8.2,
    1.6,
    19.5,
    6,
    variant % 2 === 0 ? 3.8 : -3.6,
    -2.2,
    variant * 11 + 5,
  );
  crag.translate(variant % 2 === 0 ? -7.5 : 7.5, 6.0, -3.5);
  primaryParts.push(crag);

  // Lighter windblown talus scree apron grounding the toros
  const scree = createDeformedMesaTier(25.5, 15.8, 5.2, 12, variant * 17 + 9, {
    gullyDepth: 0.16,
  });
  scree.translate(0, -1.0, 0);
  seamParts.push(scree);

  return {
    recipeId: 'giant_toros',
    primary: mergeNormalizedParts(primaryParts),
    secondary: mergeNormalizedParts(seamParts),
    primaryHex: pal.saltWhite,
    secondaryHex: pal.shadowTone,
    partCount: primaryParts.length + seamParts.length,
  };
}

/**
 * Recipe 3: OUTCROP (Asymmetric wind-scoured polygonal rock pinnacles + overhanging ledge + talus apron)
 */
export function buildOutcropRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const stoneParts: THREE.BufferGeometry[] = [];
  const veinParts: THREE.BufferGeometry[] = [];

  const cols = [
    { x: -0.75, z: 0.35, rTop: 0.82, rBot: 1.55, h: 3.3, tx: 0.18, tz: -0.14 },
    { x: 0.86, z: -0.22, rTop: 1.38, rBot: 1.25, h: 4.3, tx: -0.16, tz: 0.2 },
    { x: -0.15, z: -0.78, rTop: 0.65, rBot: 1.38, h: 2.7, tx: 0.22, tz: 0.15 },
    { x: 0.22, z: 0.82, rTop: 0.58, rBot: 1.28, h: 2.15, tx: -0.2, tz: -0.16 },
  ];

  cols.forEach((c, idx) => {
    const yaw = (variant * 1.1 + idx * 1.4) % (Math.PI * 2);
    const col = createDeformedMesaTier(c.rBot, c.rTop, c.h, 7, variant * 9 + idx * 3.1, {
      undercut: idx === 1 ? 0.22 : 0.1,
      overhang: idx === 1 ? 0.16 : 0.04,
      gullyDepth: 0.18,
      tiltX: c.tx,
      tiltZ: c.tz,
    });
    col.rotateY(yaw);
    col.translate(c.x, -0.25, c.z);
    stoneParts.push(col);

    const vein = createDeformedMesaTier(
      THREE.MathUtils.lerp(c.rBot, c.rTop, 0.42) + 0.14,
      THREE.MathUtils.lerp(c.rBot, c.rTop, 0.54) + 0.1,
      0.42,
      7,
      variant * 5 + idx,
      { gullyDepth: 0.2 },
    );
    vein.rotateY(yaw);
    vein.translate(c.x, c.h * 0.44 - 0.2, c.z);
    veinParts.push(vein);
  });

  // Cantilevered wind-sheared capstone overhanging across the main column
  const cap = createDeformedMesaTier(1.25, 1.95, 0.96, 7, variant * 13 + 7, {
    undercut: 0.18,
    overhang: 0.22,
    tiltX: 0.11,
    tiltZ: -0.14,
  });
  cap.rotateY(variant * 0.8 + 0.4);
  cap.translate(0.42, 3.65, -0.1);
  stoneParts.push(cap);

  // Lighter basal talus scree cone grounding the outcrop
  const talusRing = createDeformedMesaTier(2.95, 1.78, 0.78, 9, variant * 7 + 2, {
    gullyDepth: 0.14,
  });
  talusRing.translate(0.08, -0.05, -0.06);
  veinParts.push(talusRing);

  return {
    recipeId: 'outcrop',
    primary: mergeNormalizedParts(stoneParts),
    secondary: mergeNormalizedParts(veinParts),
    primaryHex: pal.warmStone,
    secondaryHex: pal.stoneVein,
    partCount: stoneParts.length + veinParts.length,
  };
}

/**
 * Recipe 4: COLLAPSED ORE-MINE RUIN (eroded sandstone foundation piers, curved iron arch ribs, tilted ore-hopper chutes & winch drum — zero rectangular scaffold)
 */
export function buildMineSkeletonRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const ironParts: THREE.BufferGeometry[] = [];
  const stoneParts: THREE.BufferGeometry[] = [];

  // 1. Eroded asymmetric sandstone foundation piers & windblown talus drift mounds (secondary)
  const pierSpecs = [
    { x: -1.85, y: 0.9, z: -1.15, rx: 1.55, sy: 1.35, rz: 1.25, tilt: 0.14 },
    { x: 1.75, y: 1.15, z: -0.95, rx: 1.45, sy: 1.65, rz: 1.35, tilt: -0.18 },
    { x: -1.15, y: 0.55, z: 1.45, rx: 1.65, sy: 0.85, rz: 1.15, tilt: 0.09 },
    { x: 1.25, y: 0.42, z: 1.65, rx: 1.3, sy: 0.65, rz: 1.4, tilt: -0.12 },
  ];
  for (let i = 0; i < pierSpecs.length; i++) {
    const p = pierSpecs[i];
    const pier = createDeformedSlabGeo(1.0, p.sy * 0.72, variant * 13 + i * 5.7, 1);
    pier.scale(p.rx, 1.0, p.rz);
    pier.rotateZ(p.tilt);
    pier.translate(p.x, p.y, p.z);
    stoneParts.push(pier);
  }

  // Carved tapered masonry buttress cheek flanking the collapsed ore chute
  const buttressShape = new THREE.Shape();
  buttressShape.moveTo(-1.1, 0);
  buttressShape.lineTo(1.25, 0);
  buttressShape.lineTo(0.45, 2.85);
  buttressShape.lineTo(-0.75, 2.45);
  buttressShape.closePath();
  const buttressGeo = new THREE.ExtrudeGeometry(buttressShape, {
    depth: 0.95,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 2,
  });
  buttressGeo.translate(0, 0, -0.475);
  buttressGeo.rotateY(variant === 0 ? 0.28 : -0.24);
  buttressGeo.translate(-0.95, 0.25, -0.15);
  stoneParts.push(buttressGeo);

  // 2. Curved weathered iron arch-ribs (ExtrudeGeometry) replacing straight scaffold poles
  const ribShape = new THREE.Shape();
  ribShape.moveTo(-2.15, 0);
  ribShape.quadraticCurveTo(-1.75, 3.85, -0.15, 5.15);
  ribShape.quadraticCurveTo(1.25, 4.45, 1.95, 1.85);
  ribShape.lineTo(1.38, 1.65);
  ribShape.quadraticCurveTo(0.85, 3.65, -0.15, 4.35);
  ribShape.quadraticCurveTo(-1.25, 3.35, -1.55, 0);
  ribShape.closePath();
  for (let ri = 0; ri < 3; ri++) {
    const rib = new THREE.ExtrudeGeometry(ribShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
      curveSegments: 8,
    });
    rib.translate(0, 0, -0.17);
    const collapseTilt = ri === 2 ? 0.62 : ri === 1 ? -0.16 : 0.12;
    rib.rotateX(collapseTilt + (variant % 2) * 0.08);
    rib.rotateZ((ri - 1) * 0.18);
    rib.scale(1.0 - ri * 0.08, 1.0 - ri * 0.1, 1.0);
    rib.translate(ri === 2 ? 0.65 : 0, ri === 2 ? -0.4 : 0.35, (ri - 1) * 1.15);
    ironParts.push(rib);
  }

  // 3. Fractured angled ore-hopper chute plates (trapezoidal beveled ExtrudeGeometry)
  const chuteShape = new THREE.Shape();
  chuteShape.moveTo(-1.45, -0.25);
  chuteShape.lineTo(1.55, -0.15);
  chuteShape.lineTo(1.15, 1.35);
  chuteShape.lineTo(-1.05, 1.15);
  chuteShape.closePath();
  for (let ci = 0; ci < 2; ci++) {
    const chute = new THREE.ExtrudeGeometry(chuteShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 1,
    });
    chute.translate(0, 0, -0.09);
    chute.rotateX(ci === 0 ? -0.58 : 0.92);
    chute.rotateZ(ci === 0 ? -0.22 : 0.34);
    chute.translate(ci === 0 ? -0.25 : 0.72, ci === 0 ? 2.95 : 1.05, ci === 0 ? 0.15 : 0.95);
    ironParts.push(chute);
  }

  // 4. Grooved half-buried iron ore-winch drum (LatheGeometry)
  const drumPts = [
    new THREE.Vector2(0.05, -0.75),
    new THREE.Vector2(0.72, -0.72),
    new THREE.Vector2(0.72, -0.55),
    new THREE.Vector2(0.46, -0.45),
    new THREE.Vector2(0.46, 0.45),
    new THREE.Vector2(0.72, 0.55),
    new THREE.Vector2(0.72, 0.72),
    new THREE.Vector2(0.05, 0.75),
  ];
  const winchDrum = new THREE.LatheGeometry(drumPts, 12);
  winchDrum.rotateZ(Math.PI / 2 + 0.32);
  winchDrum.rotateY(0.48);
  winchDrum.translate(0.42, 0.72, 1.18);
  ironParts.push(winchDrum);

  const prim = mergeNormalizedParts(ironParts);
  const sec = mergeNormalizedParts(stoneParts);
  prim.scale(1.38, 1.38, 1.38);
  sec.scale(1.38, 1.38, 1.38);

  return {
    recipeId: 'mine_skeleton',
    primary: prim,
    secondary: sec,
    primaryHex: pal.rustBrown,
    secondaryHex: pal.warmStone,
    partCount: ironParts.length + stoneParts.length,
  };
}

/**
 * Recipe 5: SALT SCULPTURE (3-5 fused faceted vertical spires with offset apexes)
 */
export function buildSaltSculptureRecipe(
  biome: BiomeId,
  variant = 0,
  whisperTouched = false,
): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const spireParts: THREE.BufferGeometry[] = [];
  const shadowParts: THREE.BufferGeometry[] = [];

  const specs = [
    { x: 0, z: 0, rB: 1.05, rT: 0.14, h: 6.4, ax: 0.75, az: -0.35 },
    { x: -0.92, z: 0.52, rB: 0.78, rT: 0.11, h: 4.8, ax: -0.95, az: 0.55 },
    { x: 0.88, z: 0.48, rB: 0.82, rT: 0.12, h: 5.2, ax: 0.9, az: 0.65 },
    { x: 0.18, z: -0.88, rB: 0.72, rT: 0.1, h: 3.9, ax: -0.35, az: -0.85 },
    { x: -0.45, z: -0.62, rB: 0.55, rT: 0.09, h: 3.1, ax: -0.6, az: -0.4 },
  ];

  specs.forEach((sp, idx) => {
    const spire = createOffsetApexSpireGeo(
      sp.rB,
      sp.rT,
      sp.h,
      5,
      sp.ax,
      sp.az,
      variant * 9 + idx,
    );
    spire.translate(sp.x, -0.25, sp.z);
    spireParts.push(spire);

    // Base shadow collar around spire root for crisp two-layer stratification
    const collar = new THREE.CylinderGeometry(sp.rB * 0.92, sp.rB * 1.24, 1.15, 5, 1);
    collar.translate(sp.x, 0.32, sp.z);
    shadowParts.push(collar);
  });

  return {
    recipeId: 'salt_sculpture',
    primary: mergeNormalizedParts(spireParts),
    secondary: mergeNormalizedParts(shadowParts),
    primaryHex: pal.saltWhite,
    secondaryHex: whisperTouched ? pal.whisperAccent : pal.shadowTone,
    partCount: spireParts.length + shadowParts.length,
  };
}

/**
 * Recipe 6: RACE WRECKAGE (Half-buried hull + 3 mounted wheels + 1 detached wheel + salt drift)
 */
export function buildRaceWreckageRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const hullParts: THREE.BufferGeometry[] = [];
  const wheelParts: THREE.BufferGeometry[] = [];
  const saltParts: THREE.BufferGeometry[] = [];

  const wreckTilt = 0.28 * (variant % 2 === 0 ? 1 : -1);

  // Main rusted frame + slanted nose + prominent broken roll hoop (>= 1.8 m silhouette)
  const chassis = new THREE.BoxGeometry(2.35, 0.92, 4.5);
  chassis.rotateX(0.2);
  chassis.rotateZ(wreckTilt);
  chassis.translate(0, 0.52, 0);
  hullParts.push(chassis);

  const nose = new THREE.BoxGeometry(1.65, 0.62, 1.75);
  nose.rotateX(0.34);
  nose.rotateZ(wreckTilt);
  nose.translate(0, 0.28, 2.45);
  hullParts.push(nose);

  const brokenCage = new THREE.BoxGeometry(1.4, 1.05, 0.22);
  brokenCage.rotateZ(wreckTilt + 0.18);
  brokenCage.translate(0, 1.38, -0.5);
  hullParts.push(brokenCage);

  // 3 mounted wheels on wrecked hull
  const mountedPositions: Array<[number, number, number]> = [
    [-1.18, 0.32, 1.35],
    [1.18, 0.64, 1.35],
    [-1.18, 0.24, -1.3],
  ];
  for (const [wx, wy, wz] of mountedPositions) {
    const w = new THREE.CylinderGeometry(0.55, 0.55, 0.44, 12);
    w.rotateZ(Math.PI / 2 + wreckTilt * 0.6);
    w.translate(wx, wy, wz);
    wheelParts.push(w);
  }

  // 1 detached wheel lying flat/tilted next to wreck
  const detached = new THREE.CylinderGeometry(0.56, 0.56, 0.44, 12);
  detached.rotateX(0.18);
  detached.rotateZ(0.24);
  detached.translate(2.25, 0.22, -1.65);
  wheelParts.push(detached);

  // Salt encrustation drift burying one side of chassis
  const driftA = createDeformedSlabGeo(1.75, 0.44, variant * 13 + 4, 1);
  driftA.translate(-0.78, 0.28, -0.4);
  saltParts.push(driftA);
  const driftB = createDeformedSlabGeo(1.15, 0.38, variant * 13 + 7, 1);
  driftB.translate(-0.55, 0.2, 1.25);
  saltParts.push(driftB);

  return {
    recipeId: 'race_wreckage',
    primary: mergeNormalizedParts(hullParts),
    secondary: mergeNormalizedParts(wheelParts),
    accent: mergeNormalizedParts(saltParts),
    primaryHex: pal.rustBrown,
    secondaryHex: pal.darkJoint,
    accentHex: pal.saltWhite,
    partCount: hullParts.length + wheelParts.length + saltParts.length,
  };
}

/**
 * Recipe 7: WAYPOST (8 m pole + anchor foot + fluttering pennant + single bright amber band)
 */
export function buildWaypostRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const poleParts: THREE.BufferGeometry[] = [];
  const amberParts: THREE.BufferGeometry[] = [];

  // 8 m dark iron mast
  const mast = new THREE.CylinderGeometry(0.14, 0.24, 8.0, 6);
  mast.translate(0, 4.0, 0);
  poleParts.push(mast);

  // Anchoring salt/iron collar at base
  const baseCollar = new THREE.CylinderGeometry(0.48, 0.72, 0.65, 6);
  baseCollar.translate(0, 0.3, 0);
  poleParts.push(baseCollar);

  // Cross-brace spar near pennant
  const spar = new THREE.BoxGeometry(1.45, 0.14, 0.14);
  spar.rotateY(variant * 0.4);
  spar.translate(0.55, 7.35, 0);
  poleParts.push(spar);

  // Bright amber signal band wrapping upper pole + fluttering vane pennant
  const band = new THREE.CylinderGeometry(0.21, 0.22, 1.05, 6);
  band.translate(0, 6.25, 0);
  amberParts.push(band);

  const pennant = new THREE.BoxGeometry(1.55, 0.56, 0.08);
  pennant.rotateY(0.14 + (variant % 2) * 0.18);
  pennant.rotateZ(-0.08);
  pennant.translate(0.95, 7.05, 0);
  amberParts.push(pennant);

  return {
    recipeId: 'waypost',
    primary: mergeNormalizedParts(poleParts),
    secondary: mergeNormalizedParts(amberParts),
    primaryHex: pal.darkJoint,
    secondaryHex: pal.waypostAmber,
    partCount: poleParts.length + amberParts.length,
  };
}

/**
 * Recipe 8: SALT FLOWERS (Cluster of 3-7 thin crystalline needles 0.5-1.5 m tall from 1 base point)
 */
export function buildSaltFlowersRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const needleParts: THREE.BufferGeometry[] = [];
  const collarParts: THREE.BufferGeometry[] = [];

  const needleCount = 6;
  for (let i = 0; i < needleCount; i++) {
    const ang = (i / needleCount) * Math.PI * 2 + variant * 0.7;
    const tilt = 0.24 + seededNorm(variant * 11 + i) * 0.44;
    const h = 0.72 + seededNorm(variant * 19 + i + 3) * 0.78; // 0.72 - 1.50 m
    // Multi-tiered faceted crystal blade (8 sides, growth shoulders, fractured chisel tip — zero smooth cone)
    const bladePts: THREE.Vector2[] = [
      new THREE.Vector2(0.095, 0.0),
      new THREE.Vector2(0.118, h * 0.22),
      new THREE.Vector2(0.088, h * 0.28),
      new THREE.Vector2(0.098, h * 0.56),
      new THREE.Vector2(0.068, h * 0.64),
      new THREE.Vector2(0.072, h * 0.86),
      new THREE.Vector2(0.022, h),
    ];
    const needle = new THREE.LatheGeometry(bladePts, 8);
    const pos = needle.attributes.position as THREE.BufferAttribute;
    for (let vi = 0; vi < pos.count; vi++) {
      const px = pos.getX(vi);
      const py = pos.getY(vi);
      const pz = pos.getZ(vi);
      const angV = Math.atan2(pz, px);
      const facetNoise = 1 + Math.sin(angV * 4 + i * 1.1) * 0.14 + Math.cos(py * 16 + i) * 0.08;
      pos.setXYZ(vi, px * facetNoise, py, pz * facetNoise);
    }
    needle.computeVertexNormals();
    needle.rotateX(tilt);
    needle.rotateY(ang);
    needleParts.push(needle);

    // Fibrous gnarly lateral bract knot emerging off base
    const bract = new THREE.CylinderGeometry(0.018, 0.048, h * 0.42, 6, 2);
    bract.translate(0, h * 0.21, 0);
    bract.rotateZ(0.55);
    bract.rotateY(ang + 0.35);
    collarParts.push(bract);
  }

  // Knobbly stratified salt root collar + crust nodules anchoring the cluster
  const rootA = createDeformedSlabGeo(0.52, 0.38, variant + 3, 0);
  rootA.translate(0, 0.12, 0);
  const rootB = createDeformedSlabGeo(0.36, 0.28, variant + 9, 1);
  rootB.translate(0.08, 0.24, -0.06);
  collarParts.push(rootA, rootB);

  return {
    recipeId: 'salt_flowers',
    primary: mergeNormalizedParts(needleParts),
    secondary: mergeNormalizedParts(collarParts),
    primaryHex: pal.saltWhite,
    secondaryHex: pal.shadowTone,
    partCount: needleParts.length + collarParts.length,
  };
}

interface ErodedStrataOpts {
  undercut?: number;
  overhang?: number;
  gullyDepth?: number;
  tiltX?: number;
  tiltZ?: number;
  heightSegs?: number;
}

function createDeformedMesaTier(
  botR: number,
  topR: number,
  height: number,
  sides: number,
  seed: number,
  opts: ErodedStrataOpts = {},
): THREE.BufferGeometry {
  const hSegs = Math.max(opts.heightSegs ?? 4,height>7?9:4);
  const radialSegs = Math.max(height>7?18:10, sides);
  const geo = new THREE.CylinderGeometry(topR, botR, height, radialSegs, hSegs);
  geo.translate(0, height * 0.5, 0);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const undercut = opts.undercut ?? 0.16;
  const overhang = opts.overhang ?? 0.1;
  const gullyDepth = opts.gullyDepth ?? 0.2;
  const tiltX = opts.tiltX ?? 0;
  const tiltZ = opts.tiltZ ?? 0;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const hFrac = Math.max(0, Math.min(1, y / Math.max(0.1, height)));
    const ang = Math.atan2(z, x);

    // Multi-frequency eroded strata scallops & vertical canyon gullies (неравномерная кривая)
    const wavyStrata =
      1 +
      Math.sin(ang * 3 + seed * 1.7 + hFrac * 2.4) * 0.14 +
      Math.cos(ang * 5 - seed * 2.3 - hFrac * 1.9) * 0.09 +
      Math.sin(ang * 8 + seed * 3.1) * 0.045;

    // 1-2 deep vertical cleft gullies pinching the rock face asymmetrically
    const gullyAngleA = (seed * 1.37) % (Math.PI * 2);
    const gullyAngleB = (gullyAngleA + 2.25) % (Math.PI * 2);
    const dAngA = Math.abs(Math.atan2(Math.sin(ang - gullyAngleA), Math.cos(ang - gullyAngleA)));
    const dAngB = Math.abs(Math.atan2(Math.sin(ang - gullyAngleB), Math.cos(ang - gullyAngleB)));
    const gullyPinch =
      1 -
      gullyDepth * Math.exp(-(dAngA * dAngA) / 0.14) * (0.45 + 0.55 * hFrac) -
      gullyDepth * 0.72 * Math.exp(-(dAngB * dAngB) / 0.11) * (0.35 + 0.65 * hFrac);

    // Wind-carved soft-layer undercut at mid-lower height + jutting hard caprock overhang near top
    const waistCarve = 1 - undercut * Math.sin(hFrac * Math.PI * 0.92);
    const rimFlare = hFrac > 0.72 ? 1 + overhang * Math.pow((hFrac - 0.72) / 0.28, 1.3) : 1;

    // Asymmetric windward/leeward elongation & strata shear
    const windBias = 1 + 0.16 * Math.cos(ang - seed * 0.9);
    // Keep the cap and side seam on the same analytic surface. Recess
    // bands at bedding planes without splitting any boundary vertices.
    const layer = Math.sin(hFrac*18.85+seed+.28*Math.sin(ang*3));
    const bed = 1 + .045*Math.tanh(4*layer)*Math.sin(Math.PI*hFrac);
    const rScale = bed * wavyStrata * gullyPinch * waistCarve * rimFlare * windBias;

    const sheerX = tiltX * height * hFrac;
    const sheerZ = tiltZ * height * hFrac;
    // Wavy rim top elevation so no tabletop plane looks like a ruler-cut cylinder
    const rimRippleY = (x*x+z*z > 1e-8 && hFrac > 0.85) ? (Math.sin(ang * 3 + seed) * 0.065 * height) * ((hFrac - 0.85) / 0.15) : 0;

    pos.setXYZ(i, x * rScale + sheerX, y + rimRippleY, z * rScale + sheerZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Recipe 9: MESA (Eroded wind-cut strata massif with overhangs, cleft gullies & lighter basal talus scree apron)
 * Base height 48 m (scaled 30-120 m across canyon & badlands horizon).
 */
export function buildMesaRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const rockParts: THREE.BufferGeometry[] = [];
  const talusParts: THREE.BufferGeometry[] = [];

  const driftSign = variant % 2 === 0 ? 1 : -1;
  const tiers = [
    { botR: 31.5, topR: 20.5, h: 14.5, offX: 0, offZ: 0, undercut: 0.06, overhang: 0.04 },
    { botR: 19.6, topR: 19.8, h: 10.8, offX: driftSign * 1.8, offZ: 0.9, undercut: 0.22, overhang: 0.16 },
    { botR: 18.0, topR: 13.6, h: 10.0, offX: driftSign * 3.0, offZ: -0.8, undercut: 0.22, overhang: 0.12 },
    { botR: 12.6, topR: 14.2, h: 8.6, offX: driftSign * 2.5, offZ: -0.4, undercut: 0.24, overhang: 0.2 },
    { botR: 13.0, topR: 9.8, h: 7.4, offX: driftSign * 2.0, offZ: 0.5, undercut: 0.14, overhang: 0.16 },
  ];

  let curY = -2.2;
  tiers.forEach((t, idx) => {
    const tierGeo = createDeformedMesaTier(t.botR, t.topR, t.h, 12, variant * 13 + idx * 4.1, {
      undercut: t.undercut,
      overhang: t.overhang,
      gullyDepth: 0.24,
      tiltX: driftSign * 0.06 * (idx % 2 === 0 ? 1 : -0.5),
      tiltZ: 0.04 * (idx - 2),
      heightSegs: 4,
    });
    tierGeo.rotateY(variant * 0.7 + idx * 0.35);
    tierGeo.translate(t.offX, curY, t.offZ);
    rockParts.push(tierGeo);
    curY += t.h * 0.90;
  });

  // Eroded asymmetrical cliff buttresses & fractured spurs anchored deep into basal slope
  for (let b = 0; b < 3; b++) {
    const ang = (b / 3) * Math.PI * 2 + variant * 1.1 + 0.3;
    const buttress = createDeformedMesaTier(8.2, 2.4, 26.0 + b * 3.5, 8, variant * 5 + b * 3, {
      undercut: 0.12,
      overhang: 0.1,
      gullyDepth: 0.2,
      tiltX: -Math.cos(ang) * 0.14,
      tiltZ: -Math.sin(ang) * 0.14,
    });
    buttress.translate(Math.cos(ang) * 16.5, -2.0, Math.sin(ang) * 16.5);
    rockParts.push(buttress);
  }

  // Wide grounded basal talus scree apron (осыпной шлейф) + crumbled scree boulders
  const skirt = createDeformedMesaTier(41.0, 27.5, 13.2, 14, variant * 19 + 2, {
    undercut: 0.02,
    overhang: 0.0,
    gullyDepth: 0.18,
  });
  skirt.translate(driftSign * 1.0, -3.2, -0.6);
  talusParts.push(skirt);

  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2 + variant * 0.6;
    const mound = createDeformedSlabGeo(6.8, 0.36, variant * 9 + s, 1);
    mound.rotateY(ang);
    mound.rotateZ((s % 2 === 0 ? 1 : -1) * 0.16);
    mound.translate(Math.cos(ang) * 28.0, 0.5, Math.sin(ang) * 28.0);
    talusParts.push(mound);
  }

  return {
    recipeId: 'mesa',
    primary: mergeNormalizedParts(rockParts),
    secondary: mergeNormalizedParts(talusParts),
    primaryHex: ARIZONA_WORLD_STRATA_PALETTE.ochre,
    secondaryHex: pal.stoneVein === ARIZONA_WORLD_STRATA_PALETTE.ash ? ARIZONA_WORLD_STRATA_PALETTE.ash : ARIZONA_WORLD_STRATA_PALETTE.roseCream,
    partCount: rockParts.length + talusParts.length,
  };
}

/**
 * Recipe 10: HOODOO (Wind-pinched asymmetric mushroom column with jutting wider capstone & lighter talus apron)
 * Base height 22 m (10-25+ m slender silhouette).
 */
export function buildHoodooRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  void biome;
  const rockParts: THREE.BufferGeometry[] = [];
  const talusParts: THREE.BufferGeometry[] = [];

  const leanX = variant === 0 ? 0.85 : -0.78;
  const leanZ = variant === 0 ? -0.45 : 0.52;

  const segments = [
    { botR: 4.1, topR: 2.35, h: 4.9, offX: 0, offZ: 0, undercut: 0.24 },
    { botR: 2.45, topR: 1.95, h: 4.5, offX: leanX * 0.42, offZ: leanZ * 0.42, undercut: 0.28 },
    { botR: 2.25, topR: 1.12, h: 4.6, offX: leanX * 0.85, offZ: leanZ * 0.85, undercut: 0.32 },
    { botR: 1.08, topR: 1.85, h: 4.1, offX: leanX * 1.15, offZ: leanZ * 1.15, undercut: 0.22 },
    { botR: 2.25, topR: 1.55, h: 2.0, offX: leanX * 1.32, offZ: leanZ * 1.32, undercut: 0.16 },
  ];

  let curY = 1.6;
  segments.forEach((seg, idx) => {
    const col = createDeformedMesaTier(seg.botR, seg.topR, seg.h, 8, variant * 11 + idx * 3.7, {
      undercut: seg.undercut,
      overhang: idx === 3 ? 0.22 : 0.08,
      gullyDepth: 0.22,
      tiltX: leanX * 0.06,
      tiltZ: leanZ * 0.06,
    });
    col.rotateY(variant * 0.9 + idx * 0.6);
    col.translate(seg.offX, curY, seg.offZ);
    rockParts.push(col);
    curY += seg.h * 0.94;
  });

  // Dramatic cantilevered weathered capstone overhanging thin eroded neck
  const cap = createDeformedMesaTier(3.4, 4.95, 2.9, 9, variant * 17 + 9, {
    undercut: 0.2,
    overhang: 0.26,
    gullyDepth: 0.24,
    tiltX: variant === 0 ? 0.09 : -0.08,
    tiltZ: variant === 0 ? -0.07 : 0.09,
  });
  cap.translate(leanX * 1.45, curY - 0.35, leanZ * 1.45);
  rockParts.push(cap);

  // Secondary splintered side pinnacle tucked into base talus
  const twin = createDeformedMesaTier(2.4, 0.92, 9.2, 7, variant * 7 + 2, {
    undercut: 0.2,
    gullyDepth: 0.24,
    tiltX: variant === 0 ? -0.14 : 0.14,
  });
  twin.translate(variant === 0 ? -3.8 : 3.6, 1.1, variant === 0 ? 1.9 : -1.8);
  rockParts.push(twin);

  // Lighter wind-washed talus apron cone around hoodoo base
  const talus = createDeformedMesaTier(7.4, 3.4, 4.1, 10, variant * 23 + 1, {
    undercut: 0.04,
    gullyDepth: 0.16,
  });
  talus.translate(0, -0.6, 0);
  talusParts.push(talus);

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + variant * 0.8;
    const boulder = createDeformedSlabGeo(2.35, 0.38, variant * 5 + i, 1);
    boulder.translate(Math.cos(ang) * 4.8, 0.22, Math.sin(ang) * 4.8);
    talusParts.push(boulder);
  }

  return {
    recipeId: 'hoodoo',
    primary: mergeNormalizedParts(rockParts),
    secondary: mergeNormalizedParts(talusParts),
    primaryHex: ARIZONA_WORLD_STRATA_PALETTE.ochre,
    secondaryHex: ARIZONA_WORLD_STRATA_PALETTE.roseCream,
    partCount: rockParts.length + talusParts.length,
  };
}

/**
 * Recipe 11: CANYON ARCH (Wind-eroded stratified sandstone window-arch + overhangs + lighter talus aprons)
 * Base height 18 m, XZ aspect ~3.1 (zero ribbon meshes!).
 */
export function buildCanyonArchRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const rockParts: THREE.BufferGeometry[] = [];
  const talusParts: THREE.BufferGeometry[] = [];
  const whisperParts: THREE.BufferGeometry[] = [];

  for (const side of [-1, 1]) {
    const asym = side === -1 ? 1.08 : 0.94;
    const lowerPier = createDeformedMesaTier(5.5 * asym, 3.3, 8.6, 8, variant * 13 + side * 3, {
      undercut: 0.22,
      overhang: 0.1,
      gullyDepth: 0.24,
      tiltX: -side * 0.08,
    });
    lowerPier.translate(side * 6.9, 0.7, side * 0.4);
    rockParts.push(lowerPier);

    const upperPier = createDeformedMesaTier(3.4, 2.9, 6.4, 8, variant * 19 + side * 5, {
      undercut: 0.24,
      overhang: 0.18,
      gullyDepth: 0.22,
      tiltX: -side * 0.18,
    });
    upperPier.translate(side * 5.7, 8.4, side * 0.2);
    rockParts.push(upperPier);

    // Lighter scree talus apron at each pier foot
    const pierTalus = createDeformedMesaTier(7.9, 4.4, 3.8, 9, variant * 7 + side, {
      undercut: 0.05,
      gullyDepth: 0.18,
    });
    pierTalus.translate(side * 6.9, -0.7, side * 0.3);
    talusParts.push(pierTalus);
  }

  // Eroded irregular arch bridge strata spanning the open rock window
  const leftHaunch = createDeformedMesaTier(3.5, 2.7, 3.6, 8, variant + 1, {
    undercut: 0.22,
    overhang: 0.18,
    tiltX: 0.34,
  });
  leftHaunch.rotateZ(0.85);
  leftHaunch.translate(-3.6, 14.1, 0.1);
  rockParts.push(leftHaunch);

  const keystone = createDeformedSlabGeo(4.3, 0.48, variant + 4, 1);
  keystone.rotateZ(0.08 * (variant % 2 === 0 ? 1 : -1));
  keystone.translate(0.15, 15.65, 0);
  rockParts.push(keystone);

  const rightHaunch = createDeformedMesaTier(3.3, 2.5, 3.5, 8, variant + 7, {
    undercut: 0.2,
    overhang: 0.16,
    tiltX: -0.32,
  });
  rightHaunch.rotateZ(-0.85);
  rightHaunch.translate(3.5, 14.0, -0.1);
  rockParts.push(rightHaunch);

  // Subtle Whisper crystal resonance veins inside the arch ceiling
  for (const offset of [-1.4, 1.4]) {
    const spike = new THREE.CylinderGeometry(0.12, 0.42, 1.85, 5);
    spike.rotateZ(Math.PI + offset * 0.14);
    spike.translate(offset, 13.4, 0);
    whisperParts.push(spike);
  }

  return {
    recipeId: 'canyon_arch',
    primary: mergeNormalizedParts(rockParts),
    secondary: mergeNormalizedParts(talusParts),
    accent: mergeNormalizedParts(whisperParts),
    primaryHex: ARIZONA_WORLD_STRATA_PALETTE.ochre,
    secondaryHex: ARIZONA_WORLD_STRATA_PALETTE.ash,
    accentHex: pal.whisperAccent,
    partCount: rockParts.length + talusParts.length + whisperParts.length,
  };
}

const propRecipeCache = new Map<string, RecipeGeometrySet>();

function markRecipeShared(set: RecipeGeometrySet): RecipeGeometrySet {
  set.primary.userData.sharedPropPool = true;
  set.secondary.userData.sharedPropPool = true;
  if (set.accent) set.accent.userData.sharedPropPool = true;
  return set;
}

function buildUncachedPropRecipe(
  recipeId: PropRecipeId,
  biome: BiomeId,
  variant: number,
): RecipeGeometrySet {
  switch (recipeId) {
    case 'toros':
      return buildTorosRecipe(biome, variant);
    case 'giant_toros':
      return buildGiantTorosRecipe(biome, variant);
    case 'outcrop':
      return buildOutcropRecipe(biome, variant);
    case 'mine_skeleton':
      return buildMineSkeletonRecipe(biome, variant);
    case 'salt_sculpture':
      return buildSaltSculptureRecipe(biome, variant);
    case 'race_wreckage':
      return buildRaceWreckageRecipe(biome, variant);
    case 'waypost':
      return buildWaypostRecipe(biome, variant);
    case 'salt_flowers':
      return buildSaltFlowersRecipe(biome, variant);
    case 'mesa':
      return buildMesaRecipe(biome, variant);
    case 'hoodoo':
      return buildHoodooRecipe(biome, variant);
    case 'canyon_arch':
      return buildCanyonArchRecipe(biome, variant);
    case 'salt_dome':
      return buildSaltDomeRecipe(biome, variant);
    case 'yardang':
      return buildYardangRecipe(biome, variant);
  }
}

export function buildPropRecipeById(
  recipeId: PropRecipeId,
  biome: BiomeId,
  variant = 0,
): RecipeGeometrySet {
  const key = `${recipeId}:${biome}:${variant}`;
  let cached = propRecipeCache.get(key);
  if (!cached) {
    cached = markRecipeShared(buildUncachedPropRecipe(recipeId, biome, variant));
    propRecipeCache.set(key, cached);
  }
  return cached;
}

export function disposePropRecipeCache(): void {
  propRecipeCache.forEach((set) => {
    set.primary.dispose();
    set.secondary.dispose();
    set.accent?.dispose();
  });
  propRecipeCache.clear();
}

/**
 * Recipe 12: SALT DOME (Monumental wind-eroded karst salt massif with overhangs, clefts & basal scree apron)
 * Base height 72 m (scaled 60-145 m across crystal, spore, storm, needle, epicenter, and canyon vistas).
 */
export function buildSaltDomeRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const domeParts: THREE.BufferGeometry[] = [];
  const seamParts: THREE.BufferGeometry[] = [];

  const shiftSign = variant % 2 === 0 ? 1 : -1;
  const domeTiers = [
    { botR: 39.0, topR: 26.5, h: 22.5, y: -2.4, offX: 0, offZ: 0, undercut: 0.06, overhang: 0.04 },
    { botR: 25.0, topR: 23.2, h: 18.8, y: 18.2, offX: shiftSign * 2.2, offZ: -1.2, undercut: 0.22, overhang: 0.18 },
    { botR: 21.8, topR: 13.6, h: 17.8, y: 35.5, offX: shiftSign * 3.5, offZ: 1.0, undercut: 0.2, overhang: 0.14 },
    { botR: 13.2, topR: 8.6, h: 15.2, y: 52.0, offX: shiftSign * 4.2, offZ: 0.4, undercut: 0.18, overhang: 0.18 },
  ];
  domeTiers.forEach((t, idx) => {
    const tier = createDeformedMesaTier(t.botR, t.topR, t.h, 13, variant * 17 + idx * 5.2, {
      undercut: t.undercut,
      overhang: t.overhang,
      gullyDepth: 0.24,
      tiltX: shiftSign * 0.05,
      tiltZ: 0.04 * (idx % 2 === 0 ? 1 : -1),
      heightSegs: 4,
    });
    tier.rotateY(variant * 0.65 + idx * 0.42);
    tier.translate(t.offX, t.y, t.offZ);
    domeParts.push(tier);

    // Fluted mineral shadow seam collar eroded inward between tiers
    const collar = createDeformedMesaTier(t.topR * 0.94, t.topR * 0.86, 2.8, 12, variant * 7 + idx * 3, {
      undercut: 0.16,
      gullyDepth: 0.24,
    });
    collar.translate(t.offX, t.y + t.h - 1.4, t.offZ);
    seamParts.push(collar);
  });

  // Jagged overhanging crown ridge (readable from 3 km without smooth cone silhouette)
  const crown = createDeformedMesaTier(10.8, 6.2, 6.2, 9, variant * 13 + 7, {
    undercut: 0.2,
    overhang: 0.24,
    gullyDepth: 0.22,
    tiltX: shiftSign * 0.12,
  });
  crown.translate(shiftSign * 4.5, 66.2, 0.6);
  domeParts.push(crown);

  // 4 asymmetric wind-scoured salt cliff buttresses rooted below ground plane
  for (let b = 0; b < 4; b++) {
    const ang = (b / 4) * Math.PI * 2 + variant * 0.55 + (b % 2) * 0.28;
    const buttress = createOffsetApexSpireGeo(
      11.0,
      2.6,
      38.0 + (b % 2) * 5.0,
      7,
      -Math.cos(ang) * 4.6,
      -Math.sin(ang) * 4.6,
      variant + b,
    );
    buttress.translate(Math.cos(ang) * 26.8, -3.2, Math.sin(ang) * 26.8);
    domeParts.push(buttress);
  }

  // Lighter grounded basal talus & scree apron ring
  const apron = createDeformedMesaTier(47.0, 34.0, 12.0, 14, variant * 29 + 2, {
    undercut: 0.02,
    gullyDepth: 0.18,
  });
  apron.translate(0, -3.5, 0);
  seamParts.push(apron);

  return {
    recipeId: 'salt_dome',
    primary: mergeNormalizedParts(domeParts),
    secondary: mergeNormalizedParts(seamParts),
    primaryHex: biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.roseCream : pal.saltWhite,
    secondaryHex: pal.shadowTone,
    partCount: domeParts.length + seamParts.length,
  };
}

/**
 * Recipe 13: YARDANG (Wind-carved streamlined ridge 3-12 m tall, 20-80 m long, fluted strata flanks)
 * Base dimensions: width ~7.6 m, length ~34 m (XZ aspect ~4.5 < 20), height 6.2 m.
 */
export function buildYardangRecipe(biome: BiomeId, variant = 0): RecipeGeometrySet {
  const pal = getBiomePropPalette(biome);
  const bodyParts: THREE.BufferGeometry[] = [];
  const strataParts: THREE.BufferGeometry[] = [];

  // 5 stepped wind-carved keel & jagged weathered crest segments tapering leeward along +Z -> -Z
  const slices = [
    { z: 12.0, botR: 3.3, topR: 1.55, h: 4.9, sz: 2.35, crestPitch: 0.14 },
    { z: 5.5, botR: 3.9, topR: 1.9, h: 6.2, sz: 2.6, crestPitch: -0.08 },
    { z: -1.5, botR: 3.65, topR: 1.75, h: 5.7, sz: 2.55, crestPitch: 0.11 },
    { z: -8.5, botR: 3.0, topR: 1.35, h: 4.4, sz: 2.3, crestPitch: -0.1 },
    { z: -14.2, botR: 2.1, topR: 0.85, h: 2.9, sz: 1.95, crestPitch: 0.06 },
  ];
  slices.forEach((s, idx) => {
    const seg = createDeformedMesaTier(s.botR, s.topR, s.h, 12, variant * 11 + idx * 4.3);
    seg.scale(1.0, 1.0, s.sz);
    seg.rotateY((variant === 0 ? 1 : -1) * 0.045 * idx);
    seg.translate(0, -0.45, s.z);
    bodyParts.push(seg);

    // Jagged weathered spine pinnacle breaking horizontal monotony
    const fin = createDeformedMesaTier(s.topR * 0.72, s.topR * 0.24, 1.65, 9, variant * 29 + idx * 5.7);
    fin.scale(0.68, 1.0, s.sz * 0.78);
    fin.rotateZ(s.crestPitch);
    fin.translate((idx % 2 === 0 ? 0.22 : -0.22), s.h - 1.1, s.z);
    bodyParts.push(fin);

    // Eroded talus scree apron & wind-undercut strata ledges on both lower flanks
    for (const side of [-1, 1] as const) {
      const scree = createDeformedMesaTier(s.botR * 0.72, s.botR * 0.34, 1.95, 8, variant * 17 + idx * 3 + side);
      scree.scale(0.86, 1.0, s.sz * 0.92);
      scree.rotateZ(-side * 0.22);
      scree.translate(side * (s.botR * 0.64), 0.15, s.z + side * 0.45);
      strataParts.push(scree);
    }
  });

  // Windward blunt prow crest
  const prow = createDeformedSlabGeo(2.9, 0.78, variant * 5 + 3, 1);
  prow.scale(0.95, 1.0, 1.75);
  prow.rotateX(-0.12);
  prow.translate(0, 3.85, 8.8);
  bodyParts.push(prow);

  return {
    recipeId: 'yardang',
    primary: mergeNormalizedParts(bodyParts),
    secondary: mergeNormalizedParts(strataParts),
    primaryHex: biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.terracotta : pal.warmStone,
    secondaryHex: biome === 'canyon' ? ARIZONA_WORLD_STRATA_PALETTE.ash : pal.stoneVein,
    partCount: bodyParts.length + strataParts.length,
  };
}

/**
 * Sculpted stepped salt-shelf launch ramp built strictly from stacked outcrop/toros strata + ramp deck.
 */
export function buildSaltRampRecipe(biome: BiomeId): RecipeGeometrySet {
  const key = `salt_ramp:${biome}`;
  const cached = propRecipeCache.get(key);
  if (cached) return cached;

  const pal = getBiomePropPalette(biome);
  const deckParts: THREE.BufferGeometry[] = [];
  const baseParts: THREE.BufferGeometry[] = [];

  // Wind-carved crest with a continuous rideable face and eroded flanks.
  const crest=new THREE.PlaneGeometry(14,16,24,26).rotateX(-Math.PI/2);
  const v=crest.attributes.position;
  for(let i=0;i<v.count;i++){
    const x=v.getX(i),z=v.getZ(i),u=(z+8)/16;
    const lip=Math.min(1,u/.81)*Math.min(1,(1-u)*5.3);
    const shoulder=Math.pow(Math.abs(x)/7,5);
    v.setXYZ(i,x+.16*Math.sin(z+x),lip*(2.82+.09*Math.cos(x*3+z))*(1-shoulder)-.16,z+.37*Math.sin(.9*x));
  }
  crest.computeVertexNormals();deckParts.push(crest);
  for(const side of [-1,1])for(let i=0;i<7;i++){
    const rib=new THREE.IcosahedronGeometry(1,1);
    rib.scale(.54+i*.055,.5+i*.13,1.85).rotateZ(side*.42).rotateY(.12*Math.sin(i));
    rib.translate(side*(6.3+.4*Math.sin(i)),i*.18,-5+i*1.69);
    baseParts.push(rib);
  }

  const built = markRecipeShared({
    recipeId: 'toros',
    primary: mergeNormalizedParts(deckParts),
    secondary: mergeNormalizedParts(baseParts),
    primaryHex: pal.warmStone,
    secondaryHex: pal.stoneVein,
    partCount: deckParts.length+baseParts.length,
  });
  propRecipeCache.set(key, built);
  return built;
}

/**
 * Fractured stepped rim recipe for washout_drop obstacles (replaces single bare CylinderGeometry).
 */
export function buildWashoutRimRecipe(biome: BiomeId): RecipeGeometrySet {
  const key = `washout_rim:${biome}`;
  const cached = propRecipeCache.get(key);
  if (cached) return cached;

  const pal = getBiomePropPalette(biome);
  const upperParts: THREE.BufferGeometry[] = [];
  const seamParts: THREE.BufferGeometry[] = [];

  const segCount = 5;
  for (let i = 0; i < segCount; i++) {
    const ang = (i / segCount) * Math.PI * 2;
    const plate = createDeformedSlabGeo(2.8, 0.22, i * 4 + 2, 1);
    plate.rotateY(ang);
    plate.translate(Math.cos(ang) * 3.1, 0.18, Math.sin(ang) * 3.1);
    upperParts.push(plate);

    const vein = new THREE.CylinderGeometry(1.5, 1.9, 0.45, 6);
    vein.translate(Math.cos(ang) * 3.2, -0.05, Math.sin(ang) * 3.2);
    seamParts.push(vein);
  }

  const built = markRecipeShared({
    recipeId: 'outcrop',
    primary: mergeNormalizedParts(upperParts),
    secondary: mergeNormalizedParts(seamParts),
    primaryHex: pal.warmStone,
    secondaryHex: pal.stoneVein,
    partCount: segCount * 2,
  });
  propRecipeCache.set(key, built);
  return built;
}

/**
 * Multi-part sky whale leviathan recipe (hull + dorsal crest + twin pectoral fins + tail fluke).
 */
export function buildSkyWhaleGroup(
  hullMat: THREE.Material,
  finMat: THREE.Material,
  registerGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): THREE.Group {
  const g = new THREE.Group();

  const body = registerGeo(new THREE.CapsuleGeometry(2.6, 18, 4, 8));
  body.rotateX(Math.PI / 2);
  g.add(new THREE.Mesh(body, hullMat));

  const dorsal = registerGeo(new THREE.BoxGeometry(0.65, 3.4, 7.5));
  dorsal.rotateX(-0.22);
  dorsal.translate(0, 2.8, -1.5);
  g.add(new THREE.Mesh(dorsal, finMat));

  for (const side of [-1, 1]) {
    const pec = registerGeo(new THREE.BoxGeometry(6.8, 0.45, 3.2));
    pec.rotateY(side * 0.35);
    pec.rotateZ(side * -0.18);
    pec.translate(side * 4.4, -0.6, 2.2);
    g.add(new THREE.Mesh(pec, finMat));
  }

  const fluke = registerGeo(new THREE.BoxGeometry(8.5, 0.4, 2.8));
  fluke.translate(0, 0.3, -11.5);
  g.add(new THREE.Mesh(fluke, finMat));

  return g;
}

/**
 * Helper to instantiate any named recipe as a standalone multi-material THREE.Group
 * (useful for inspections, verification tests, and hero focal landmarks).
 */
export function createPropRecipeGroup(
  recipeId: PropRecipeId,
  biome: BiomeId,
  variant = 0,
): THREE.Group {
  const set = buildPropRecipeById(recipeId, biome, variant);
  const group = new THREE.Group();
  group.name = `recipe:${recipeId}`;

  const primaryMat = new THREE.MeshStandardMaterial({
    color: set.primaryHex,
    roughness: recipeId === 'mine_skeleton' || recipeId === 'race_wreckage' ? 0.72 : 0.86,
    metalness: recipeId === 'mine_skeleton' || recipeId === 'race_wreckage' ? 0.38 : 0.08,
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: set.secondaryHex,
    roughness: recipeId === 'waypost' ? 0.42 : 0.78,
    metalness: recipeId === 'waypost' ? 0.15 : 0.22,
    emissive: recipeId === 'waypost' ? set.secondaryHex : 0x000000,
    emissiveIntensity: recipeId === 'waypost' ? 0.22 : 0,
  });

  group.add(new THREE.Mesh(set.primary, primaryMat));
  group.add(new THREE.Mesh(set.secondary, secondaryMat));

  if (set.accent && set.accentHex !== undefined) {
    const accentMat = new THREE.MeshStandardMaterial({
      color: set.accentHex,
      roughness: 0.85,
      metalness: 0.05,
    });
    group.add(new THREE.Mesh(set.accent, accentMat));
  }

  return group;
}
