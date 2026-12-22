import {type OrganCache,crownIds,growOrgans,fuse,spine} from './chitin';
import * as THREE from 'three';
import { CHARACTERS, type VehicleArchetype } from '../data/characters';
import type { CharacterId, MutationId } from '../types';
import type { ProceduralTextureSet } from './textures';
import { applyTriLayerVertexColors } from './propRecipes';

export interface VehicleVisualRig {
  root: THREE.Group;
  bodyGroup: THREE.Group; // For squash & stretch and chassis pitch/roll
  wheels: THREE.Object3D[];
  rollingGear: THREE.Group[];
  frontWheelSteerGroups: THREE.Group[];
  struts: THREE.Object3D[];
  thrusters: THREE.Mesh[];
  shadowPlane: THREE.Mesh;
  exhaustPlumes: THREE.Mesh[];
  hullMaterial: THREE.MeshPhysicalMaterial;
  accentMaterial: THREE.MeshPhysicalMaterial;
  glazing: THREE.Mesh[];
  crowns: Record<MutationId,THREE.Group>;
  sailFinGroup: THREE.Group;
  acidExhaustGroup: THREE.Group;
  synapseVeinsGroup: THREE.Group;
  tendrilsGroup: THREE.Group;
  holoGhostGroup: THREE.Group;
  chromophoreGroup: THREE.Group;
  repairCarapaceGroup: THREE.Group;
  gravHaloGroup: THREE.Group;
  whisperAntennaGroup: THREE.Group;
  baseColor: THREE.Color;
  heroHeadGroup?: THREE.Group;
  steeringWheelGroup?: THREE.Group;
  headlightCones?: THREE.Mesh[];
  headlightSpot?: THREE.SpotLight;
  headlightTarget?: THREE.Object3D;
  lod?: THREE.LOD;
  nozzleMaterial?: THREE.MeshPhysicalMaterial;
  fluxCoreMaterial?: THREE.MeshStandardMaterial;
}

export interface VehicleGeometryPool {
  organCache: OrganCache;
  shared: boolean;
  bellNozzleGeo: THREE.LatheGeometry;
  skidShoeGeo: THREE.BoxGeometry;
  thrusterPodGeo: THREE.CylinderGeometry;
  thrusterGlowRingGeo: THREE.TorusGeometry;
  lugBoltGeo: THREE.CylinderGeometry;
  coilRingGeo: THREE.TorusGeometry;
  coilDamperGeo: THREE.CylinderGeometry;
  helmetShellGeo: THREE.LatheGeometry;
  visorShieldGeo: THREE.CylinderGeometry;
  upperArmGeo: THREE.CapsuleGeometry;
  forearmGeo: THREE.CapsuleGeometry;
  gloveGeo: THREE.BoxGeometry;
  torsoGeo: THREE.CylinderGeometry;
  lodProxyHullGeo: THREE.BufferGeometry;
  lodProxyCanopyGeo: THREE.BufferGeometry;
  lodProxyWingGeo: THREE.BufferGeometry;
  heroSeatBackGeo: THREE.BoxGeometry;
  heroStrapGeo: THREE.BoxGeometry;
  heroCollarGeo: THREE.TorusGeometry;
  heroPauldronGeo: THREE.BoxGeometry;
  heroYokeBodyGeo: THREE.BoxGeometry;
  heroYokeGripGeo: THREE.BoxGeometry;
  heroYokeScreenGeo: THREE.PlaneGeometry;
  npcSeatBackGeo: THREE.BoxGeometry;
  npcChestPlateGeo: THREE.BoxGeometry;
  npcChestBeaconGeo: THREE.BoxGeometry;
  npcCollarGeo: THREE.TorusGeometry;
  npcPauldronGeo: THREE.BoxGeometry;
  npcYokeGeo: THREE.BoxGeometry;
  cockpitTubGeo: THREE.CylinderGeometry;
  npcCanopyFrameGeo: THREE.BufferGeometry;
  npcCanopyGeo: THREE.BufferGeometry;
  nacelleBodyGeo: THREE.LatheGeometry;
  nacelleIntakeRingGeo: THREE.TorusGeometry;
  navLightBladeGeo: THREE.BufferGeometry;
  strobeBeaconGeo: THREE.CylinderGeometry;
  lampHousingGeo: THREE.BoxGeometry;
  lampLedGeo: THREE.BoxGeometry;
  wingMainPlaneGeo: THREE.BufferGeometry;
  wingUpperFlapGeo: THREE.BufferGeometry;
  wingEndplateGeo: THREE.BufferGeometry;
  tailBarGeo: THREE.BoxGeometry;
  exhaustCollarGeo: THREE.TorusGeometry;
  exhaustPlumeGeo: THREE.ConeGeometry;
  armUpperGeo: THREE.BoxGeometry;
  armLowerGeo: THREE.BoxGeometry;
  skidTrimGeo: THREE.BoxGeometry;
  rearStrakeGeo: THREE.BoxGeometry;
  coolingRibGeo: THREE.ExtrudeGeometry;
  sailFinMainGeo: THREE.ExtrudeGeometry;
  sailFinUpperGeo: THREE.ExtrudeGeometry;
  sailFinSeamGeo: THREE.ExtrudeGeometry;
  mutAcidNozzleGeo: THREE.LatheGeometry;
  mutAcidGillGeo: THREE.ExtrudeGeometry;
  mutAcidCoreGeo: THREE.ExtrudeGeometry;
  mutSynapseRibGeo: THREE.ExtrudeGeometry;
  mutSynapseNodeGeo: THREE.LatheGeometry;
  mutSynapseVeinGeo: THREE.ExtrudeGeometry;
  mutStickyTalonGeo: THREE.ExtrudeGeometry;
  mutStickyJointGeo: THREE.LatheGeometry;
  mutStickyPadGeo: THREE.ExtrudeGeometry;
  mutHoloWingGeo: THREE.ExtrudeGeometry;
  mutHoloFinGeo: THREE.ExtrudeGeometry;
  mutHoloProjectorGeo: THREE.ExtrudeGeometry;
  chromoWingGeo: THREE.ExtrudeGeometry;
  mutChromoTrimGeo: THREE.ExtrudeGeometry;
  repairArchGeo: THREE.ExtrudeGeometry;
  mutRepairSeamGeo: THREE.ExtrudeGeometry;
  mutGravPylonGeo: THREE.ExtrudeGeometry;
  mutGravCoreGeo: THREE.LatheGeometry;
  mutGravSlitGeo: THREE.ExtrudeGeometry;
  mutWhisperBladeGeo: THREE.ExtrudeGeometry;
  mutWhisperCollarGeo: THREE.LatheGeometry;
  heroBolsterGeo: THREE.BoxGeometry;
  heroElbowPadGeo: THREE.BoxGeometry;
  heroCommPodGeo: THREE.CylinderGeometry;
  heroOpticGeo: THREE.BoxGeometry;
  heroLedPodGeo: THREE.BoxGeometry;
  heroCrossBarGeo: THREE.CylinderGeometry;
  heroSillGeo: THREE.BoxGeometry;
  heroTrimGeo: THREE.BoxGeometry;
  heroMirrorStalkGeo: THREE.BoxGeometry;
  heroMirrorHousingGeo: THREE.BoxGeometry;
  heroValveBankGeo: THREE.BoxGeometry;
  heroValveCapGeo: THREE.BoxGeometry;
  heroIntakeHornGeo: THREE.CylinderGeometry;
  heroGussetGeo: THREE.BoxGeometry;
  heroTowRingGeo: THREE.TorusGeometry;
  npcSidePodGeo: THREE.BoxGeometry;
  npcIntakeFrameGeo: THREE.BoxGeometry;
  npcGrilleGeo: THREE.BoxGeometry;
  npcSkirtGeo: THREE.BoxGeometry;
  npcCanardGeo: THREE.BoxGeometry;
}

const _skidDummy = new THREE.Object3D();

function enableShadows(obj: THREE.Object3D, cast: boolean, receive = true): void {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function safeComputeTangents(geo: THREE.BufferGeometry): void {
  if (geo.index && geo.attributes.position && geo.attributes.normal && geo.attributes.uv) {
    geo.computeTangents();
  }
}

interface LoftStationSpec {
  z: number;
  halfW: number;
  topY: number;
  botY: number;
  chineY: number;
  deckRatio?: number;
}

function createAerospaceLoftGeometry(
  stations: LoftStationSpec[],
  radialSegs = 28,
): THREE.BufferGeometry {
  const vertsPerRing = radialSegs + 1;
  const ringCount = stations.length;
  const positions = new Float32Array(ringCount * vertsPerRing * 3);
  const uvs = new Float32Array(ringCount * vertsPerRing * 2);
  const indices: number[] = [];

  const zMin = stations[0].z;
  const zMax = stations[stations.length - 1].z;
  const zSpan = Math.max(0.001, zMax - zMin);

  for (let si = 0; si < ringCount; si++) {
    const st = stations[si];
    const vCoord = (st.z - zMin) / zSpan;
    const midY = (st.topY + st.botY) * 0.5;
    const deckPow = st.deckRatio ?? 1.45;
    for (let ri = 0; ri <= radialSegs; ri++) {
      const u = ri / radialSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Smooth aerospace chine cross-section: wide crisp lateral chine, rounded dorsal crown, sculpted ventral hull
      const absCos = Math.abs(cosT);
      const x = Math.sign(cosT) * Math.pow(absCos, 0.78) * st.halfW;
      let y: number;
      if (sinT >= 0) {
        const upT = Math.pow(sinT, deckPow);
        y = st.chineY + (st.topY - st.chineY) * upT;
      } else {
        const dnT = Math.pow(-sinT, 1.25);
        y = st.chineY - (st.chineY - st.botY) * dnT;
      }
      // Subtle inward tuck on dorsal shoulders for sleek fuselage silhouette
      const shoulderTuck = sinT > 0.25 ? 1 - 0.14 * Math.pow((sinT - 0.25) / 0.75, 1.3) : 1;
      const px = st.halfW < 0.04 ? x : x * shoulderTuck;
      const py = st.halfW < 0.04 ? midY : y;

      const idx = si * vertsPerRing + ri;
      positions[idx * 3] = px;
      positions[idx * 3 + 1] = py;
      positions[idx * 3 + 2] = st.z;
      uvs[idx * 2] = u * 2.0;
      uvs[idx * 2 + 1] = vCoord * 3.0;
    }
  }

  for (let si = 0; si < ringCount - 1; si++) {
    for (let ri = 0; ri < radialSegs; ri++) {
      const a = si * vertsPerRing + ri;
      const b = (si + 1) * vertsPerRing + ri;
      const c = (si + 1) * vertsPerRing + (ri + 1);
      const d = si * vertsPerRing + (ri + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Close the transom and blunt bows; do not leave a view into the carbon keel.
  const last=(ringCount-1)*vertsPerRing;
  for(let j=1;j<radialSegs-1;j++) indices.push(0,j+1,j,last,last+j,last+j+1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  safeComputeTangents(geo);
  return geo;
}

function createAerospaceCanopyGeometry(
  lengthM = 2.65,
  halfWidth = 0.44,
  heightM = 0.44,
): THREE.BufferGeometry {
  const halfLen = lengthM * 0.5;
  const stations: LoftStationSpec[] = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = rear, 1 = front tip
    const z = -halfLen + t * lengthM;
    // Teardrop profile: fuller forward cockpit crown around t=0.58, sharp swept tail & streamlined front brow
    const env = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const crown = Math.sin(Math.pow(t, 0.68) * Math.PI);
    stations.push({
      z,
      halfW: Math.max(0.015, halfWidth * Math.pow(env, 0.72)),
      topY: Math.max(0.01, heightM * crown),
      botY: -0.05,
      chineY: 0.02,
      deckRatio: 1.18,
    });
  }
  return createAerospaceLoftGeometry(stations, 24);
}

function createNacelleHousingGeometry(lengthM = 2.45, outerR = 0.34): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(outerR * 0.52, -lengthM * 0.5),
    new THREE.Vector2(outerR * 0.86, -lengthM * 0.45),
    new THREE.Vector2(outerR * 0.96, -lengthM * 0.28),
    new THREE.Vector2(outerR * 1.0, -lengthM * 0.04),
    new THREE.Vector2(outerR * 0.94, lengthM * 0.28),
    new THREE.Vector2(outerR * 0.82, lengthM * 0.44),
    new THREE.Vector2(outerR * 0.90, lengthM * 0.5),
    new THREE.Vector2(outerR * 0.68, lengthM * 0.5),
    new THREE.Vector2(outerR * 0.56, lengthM * 0.38),
  ];
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  safeComputeTangents(geo);
  return geo;
}

function createBellNozzleGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.14, 0.0),
    new THREE.Vector2(0.19, 0.14),
    new THREE.Vector2(0.25, 0.40),
    new THREE.Vector2(0.28, 0.58),
    new THREE.Vector2(0.23, 0.58),
    new THREE.Vector2(0.19, 0.38),
    new THREE.Vector2(0.12, 0.08),
  ];
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createSculptedHelmetGeometry(): THREE.LatheGeometry {
  // Contoured anatomical racing helmet profile (neck cuff -> jaw flare -> brow -> sleek crown)
  const pts = [
    new THREE.Vector2(0.095, -0.055),
    new THREE.Vector2(0.145, -0.045),
    new THREE.Vector2(0.172, 0.015),
    new THREE.Vector2(0.178, 0.085),
    new THREE.Vector2(0.168, 0.165),
    new THREE.Vector2(0.135, 0.228),
    new THREE.Vector2(0.072, 0.265),
    new THREE.Vector2(0.0, 0.276),
  ];
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.scale(0.95, 1.0, 1.16);
  geo.computeVertexNormals();
  safeComputeTangents(geo);
  return geo;
}

export function createVehicleGeometryPool(markShared = true): VehicleGeometryPool {
  const pool: VehicleGeometryPool = {
    shared: markShared,
    organCache: new Map(),
    bellNozzleGeo: createBellNozzleGeometry(),
    skidShoeGeo: new THREE.BoxGeometry(0.18, 0.06, 0.85),
    thrusterPodGeo: new THREE.CylinderGeometry(0.28, 0.38, 0.18, 20),
    thrusterGlowRingGeo: new THREE.TorusGeometry(0.22, 0.036, 10, 24),
    lugBoltGeo: new THREE.CylinderGeometry(0.016, 0.016, 0.045, 8),
    coilRingGeo: new THREE.TorusGeometry(0.056, 0.013, 8, 16),
    coilDamperGeo: new THREE.CylinderGeometry(0.032, 0.032, 0.32, 10),
    helmetShellGeo: createSculptedHelmetGeometry(),
    visorShieldGeo: new THREE.CylinderGeometry(
      0.176,
      0.17,
      0.092,
      20,
      1,
      true,
      -Math.PI * 0.4,
      Math.PI * 0.8,
    ),
    upperArmGeo: new THREE.CapsuleGeometry(0.052, 0.16, 4, 8),
    forearmGeo: new THREE.CapsuleGeometry(0.046, 0.16, 4, 8),
    gloveGeo: new THREE.BoxGeometry(0.076, 0.076, 0.092),
    torsoGeo: new THREE.CylinderGeometry(0.18, 0.23, 0.34, 14),
    lodProxyHullGeo: createAerospaceLoftGeometry(
      [
        { z: -3.7, halfW: 0.78, topY: 0.92, botY: 0.36, chineY: 0.62 },
        { z: -2.2, halfW: 1.56, topY: 1.06, botY: 0.34, chineY: 0.64 },
        { z: 0.4, halfW: 1.24, topY: 1.12, botY: 0.34, chineY: 0.66 },
        { z: 2.5, halfW: 0.54, topY: 0.92, botY: 0.42, chineY: 0.64 },
        { z: 3.9, halfW: 0.04, topY: 0.68, botY: 0.56, chineY: 0.62 },
      ],
      20,
    ),
    lodProxyCanopyGeo: createAerospaceCanopyGeometry(2.55, 0.42, 0.42),
    lodProxyWingGeo: createBeveledShape(
      [
        [-1.78, -0.45],
        [1.78, -0.45],
        [1.45, 0.18],
        [-1.45, 0.18],
      ],
      0.08,
      0.025,
      0.03,
      2,
    ),
    heroSeatBackGeo: new THREE.BoxGeometry(0.4, 0.5, 0.08),
    heroStrapGeo: new THREE.BoxGeometry(0.056, 0.29, 0.042),
    heroCollarGeo: new THREE.TorusGeometry(0.178, 0.038, 10, 20),
    heroPauldronGeo: new THREE.BoxGeometry(0.14, 0.11, 0.18),
    heroYokeBodyGeo: new THREE.BoxGeometry(0.26, 0.13, 0.035),
    heroYokeGripGeo: new THREE.BoxGeometry(0.048, 0.15, 0.048),
    heroYokeScreenGeo: new THREE.PlaneGeometry(0.16, 0.085),
    npcSeatBackGeo: new THREE.BoxGeometry(0.38, 0.44, 0.08),
    npcChestPlateGeo: new THREE.BoxGeometry(0.22, 0.16, 0.055),
    npcChestBeaconGeo: new THREE.BoxGeometry(0.085, 0.03, 0.02),
    npcCollarGeo: new THREE.TorusGeometry(0.165, 0.032, 8, 16),
    npcPauldronGeo: new THREE.BoxGeometry(0.13, 0.1, 0.16),
    npcYokeGeo: new THREE.BoxGeometry(0.26, 0.09, 0.04),
    cockpitTubGeo: new THREE.CylinderGeometry(0.44, 0.48, 0.24, 20),
    npcCanopyFrameGeo: new THREE.TorusGeometry(0.56, 0.034, 12, 32),
    npcCanopyGeo: createAerospaceCanopyGeometry(2.65, 0.45, 0.44),
    nacelleBodyGeo: createNacelleHousingGeometry(2.45, 0.34),
    nacelleIntakeRingGeo: new THREE.TorusGeometry(0.285, 0.034, 12, 24),
    navLightBladeGeo: createBeveledShape(
      [
        [-0.035, -0.34],
        [0.035, -0.34],
        [0.025, 0.34],
        [-0.025, 0.34],
      ],
      0.045,
      0.012,
      0.01,
      2,
    ),
    strobeBeaconGeo: new THREE.CylinderGeometry(0.055, 0.075, 0.06, 16),
    lampHousingGeo: new THREE.BoxGeometry(0.34, 0.12, 0.22),
    lampLedGeo: new THREE.BoxGeometry(0.28, 0.055, 0.08),
    wingMainPlaneGeo: createBeveledShape(
      [
        [-1.38, -0.22],
        [1.38, -0.22],
        [1.08, 0.24],
        [-1.08, 0.24],
      ],
      0.065,
      0.022,
      0.025,
      2,
    ),
    wingUpperFlapGeo: createBeveledShape(
      [
        [-1.22, -0.1],
        [1.22, -0.1],
        [1.05, 0.12],
        [-1.05, 0.12],
      ],
      0.042,
      0.014,
      0.016,
      2,
    ),
    wingEndplateGeo: createBeveledShape(
      [
        [-0.03, -0.45],
        [0.03, -0.45],
        [0.02, 0.38],
        [-0.02, 0.38],
      ],
      0.42,
      0.015,
      0.012,
      2,
    ),
    tailBarGeo: new THREE.BoxGeometry(1.18, 0.065, 0.08),
    exhaustCollarGeo: new THREE.TorusGeometry(0.23, 0.035, 10, 24),
    exhaustPlumeGeo: new THREE.ConeGeometry(0.18, 1.15, 18),
    armUpperGeo: new THREE.BoxGeometry(0.38, 0.048, 0.16),
    armLowerGeo: new THREE.BoxGeometry(0.42, 0.052, 0.18),
    skidTrimGeo: new THREE.BoxGeometry(0.05, 0.045, 0.78),
    rearStrakeGeo: new THREE.BoxGeometry(0.045, 0.18, 0.75),
    coolingRibGeo: createBeveledShape(
      [
        [-0.025, -0.09],
        [0.025, -0.09],
        [0.032, 0.08],
        [-0.018, 0.11],
      ],
      0.28,
      0.012,
      0.01,
      1,
    ),
    sailFinMainGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.62, -1.05);
      s.quadraticCurveTo(-0.35, 0.65, 0.38, 1.18);
      s.quadraticCurveTo(0.74, 0.25, 0.58, -1.05);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.05);
      g.rotateY(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0xd89a4a, 0xc1603f, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    sailFinUpperGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.42, -0.68);
      s.quadraticCurveTo(-0.18, 0.45, 0.34, 0.76);
      s.lineTo(0.42, -0.68);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.03);
      g.rotateY(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0xc1603f, 0xd89a4a, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    sailFinSeamGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.1, -0.95);
      s.quadraticCurveTo(-0.04, 0.2, 0.24, 0.96);
      s.lineTo(0.32, 0.88);
      s.quadraticCurveTo(0.06, 0.18, 0.02, -0.95);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.13,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.065);
      g.rotateY(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutAcidNozzleGeo: (() => {
      const pts = [
        new THREE.Vector2(0.18, 0.0),
        new THREE.Vector2(0.33, 0.08),
        new THREE.Vector2(0.35, 0.42),
        new THREE.Vector2(0.28, 0.82),
        new THREE.Vector2(0.21, 1.24),
        new THREE.Vector2(0.15, 1.24),
        new THREE.Vector2(0.18, 0.72),
        new THREE.Vector2(0.12, 0.12),
      ];
      const g = new THREE.LatheGeometry(pts, 14);
      g.rotateX(-Math.PI / 2);
      g.computeVertexNormals();
      return applyTriLayerVertexColors(g, 0x2a2622, 0x8c4a32, 0xd89a4a) as THREE.LatheGeometry;
    })(),
    mutAcidGillGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(0, -0.14);
      s.lineTo(0.22, -0.04);
      s.lineTo(0.16, 0.24);
      s.lineTo(-0.04, 0.16);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.76,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.016,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.38);
      return applyTriLayerVertexColors(g, 0x8c4a32, 0xd89a4a, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutAcidCoreGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.14, 0);
      s.lineTo(0.14, 0);
      s.lineTo(0.05, 0.92);
      s.lineTo(-0.05, 0.92);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.012,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.04);
      g.rotateX(-Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutSynapseRibGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.88, -0.1);
      s.quadraticCurveTo(-0.46, 0.34, 0, 0.38);
      s.quadraticCurveTo(0.46, 0.34, 0.88, -0.1);
      s.quadraticCurveTo(0.42, 0.14, 0, 0.18);
      s.quadraticCurveTo(-0.42, 0.14, -0.88, -0.1);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.09);
      return applyTriLayerVertexColors(g, 0x2a2622, 0xc1603f, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutSynapseNodeGeo: (() => {
      const pts = [
        new THREE.Vector2(0.0, -0.08),
        new THREE.Vector2(0.14, -0.04),
        new THREE.Vector2(0.16, 0.06),
        new THREE.Vector2(0.09, 0.14),
        new THREE.Vector2(0.0, 0.16),
      ];
      const g = new THREE.LatheGeometry(pts, 12);
      g.computeVertexNormals();
      return applyTriLayerVertexColors(g, 0x2a2622, 0xc1603f, 0xe3c6a8) as THREE.LatheGeometry;
    })(),
    mutSynapseVeinGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.08, -1.55);
      s.quadraticCurveTo(0.09, 0.0, -0.06, 1.55);
      s.lineTo(0.06, 1.55);
      s.quadraticCurveTo(0.18, 0.0, 0.04, -1.55);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.012,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.035);
      g.rotateX(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0xe3c6a8, 0xc1603f) as THREE.ExtrudeGeometry;
    })(),
    mutStickyTalonGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(0, -0.1);
      s.quadraticCurveTo(0.32, 0.16, 0.56, 0.02);
      s.quadraticCurveTo(0.36, -0.14, 0.04, -0.22);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.016,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.12);
      return applyTriLayerVertexColors(g, 0x2a2622, 0xd89a4a, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutStickyJointGeo: (() => {
      const pts = [
        new THREE.Vector2(0.08, -1.35),
        new THREE.Vector2(0.13, -0.9),
        new THREE.Vector2(0.1, 0.0),
        new THREE.Vector2(0.13, 0.9),
        new THREE.Vector2(0.08, 1.35),
      ];
      const g = new THREE.LatheGeometry(pts, 10);
      g.rotateX(Math.PI / 2);
      g.computeVertexNormals();
      return applyTriLayerVertexColors(g, 0x2a2622, 0xd89a4a, 0xe3c6a8) as THREE.LatheGeometry;
    })(),
    mutStickyPadGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.09, -0.16);
      s.lineTo(0.12, -0.08);
      s.lineTo(0.08, 0.16);
      s.lineTo(-0.09, 0.12);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.04);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutHoloWingGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.78, -2.05);
      s.lineTo(0.78, -2.05);
      s.lineTo(0.92, -0.45);
      s.lineTo(0.46, 1.98);
      s.lineTo(-0.46, 1.98);
      s.lineTo(-0.92, -0.45);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.12);
      g.rotateX(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x9c8fa8, 0x4a7fb5, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutHoloFinGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.62, -0.15);
      s.quadraticCurveTo(-0.18, 0.85, 0.48, 0.96);
      s.lineTo(0.62, -0.15);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.014,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.035);
      g.rotateY(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x4a7fb5, 0x9c8fa8, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutHoloProjectorGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.18, -0.4);
      s.lineTo(0.18, -0.4);
      s.lineTo(0.1, 0.55);
      s.lineTo(-0.1, 0.55);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.07);
      g.rotateX(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x4a7fb5, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    chromoWingGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.48, 0.88);
      s.quadraticCurveTo(0.28, 0.48, 0.52, -0.58);
      s.lineTo(0.16, -0.92);
      s.lineTo(-0.46, -0.78);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.035);
      g.rotateX(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0xd89a4a, 0xc1603f, 0x4a7fb5) as THREE.ExtrudeGeometry;
    })(),
    mutChromoTrimGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(0.18, -0.84);
      s.lineTo(0.5, -0.52);
      s.quadraticCurveTo(0.32, 0.36, -0.34, 0.82);
      s.lineTo(-0.44, 0.72);
      s.quadraticCurveTo(0.18, 0.3, 0.36, -0.48);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.012,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.045);
      g.rotateX(Math.PI / 2);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0x4a7fb5) as THREE.ExtrudeGeometry;
    })(),
    repairArchGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-1.02, -0.14);
      s.quadraticCurveTo(-0.55, 0.22, 0, 0.26);
      s.quadraticCurveTo(0.55, 0.22, 1.02, -0.14);
      s.quadraticCurveTo(0.45, 0.05, 0, 0.08);
      s.quadraticCurveTo(-0.45, 0.05, -1.02, -0.14);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.52,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.03,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.26);
      return applyTriLayerVertexColors(g, 0xc1603f, 0xd89a4a, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutRepairSeamGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.62, -0.02);
      s.quadraticCurveTo(0, 0.24, 0.62, -0.02);
      s.quadraticCurveTo(0, 0.14, -0.62, -0.02);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.05);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutGravPylonGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(0.18, -0.08);
      s.lineTo(1.22, 0.22);
      s.lineTo(1.04, 0.44);
      s.lineTo(0.28, 0.24);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.09);
      return applyTriLayerVertexColors(g, 0x9c8fa8, 0xd89a4a, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutGravCoreGeo: (() => {
      const pts = [
        new THREE.Vector2(0.0, -0.26),
        new THREE.Vector2(0.24, -0.18),
        new THREE.Vector2(0.32, 0.02),
        new THREE.Vector2(0.22, 0.22),
        new THREE.Vector2(0.0, 0.3),
      ];
      const g = new THREE.LatheGeometry(pts, 12);
      g.computeVertexNormals();
      return applyTriLayerVertexColors(g, 0x9c8fa8, 0xd89a4a, 0xe3c6a8) as THREE.LatheGeometry;
    })(),
    mutGravSlitGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(0.36, 0.02);
      s.lineTo(1.06, 0.25);
      s.lineTo(0.98, 0.34);
      s.lineTo(0.34, 0.11);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.21,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 1,
      });
      g.translate(0, 0, -0.105);
      return applyTriLayerVertexColors(g, 0x7fd9a6, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutWhisperBladeGeo: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.14, 0);
      s.lineTo(0.14, 0);
      s.lineTo(0.07, 1.25);
      s.lineTo(0.0, 1.65);
      s.lineTo(-0.08, 1.18);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.014,
        bevelSegments: 2,
      });
      g.translate(0, 0, -0.035);
      return applyTriLayerVertexColors(g, 0x4a7fb5, 0x7fd9a6, 0xe3c6a8) as THREE.ExtrudeGeometry;
    })(),
    mutWhisperCollarGeo: (() => {
      const pts = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.22, 0.02),
        new THREE.Vector2(0.19, 0.24),
        new THREE.Vector2(0.13, 0.36),
        new THREE.Vector2(0.0, 0.38),
      ];
      const g = new THREE.LatheGeometry(pts, 10);
      g.computeVertexNormals();
      return applyTriLayerVertexColors(g, 0x2a2622, 0xe3c6a8, 0x4a7fb5) as THREE.LatheGeometry;
    })(),
    heroBolsterGeo: new THREE.BoxGeometry(0.065, 0.36, 0.24),
    heroElbowPadGeo: new THREE.BoxGeometry(0.085, 0.085, 0.095),
    heroCommPodGeo: new THREE.CylinderGeometry(0.046, 0.046, 0.042, 12),
    heroOpticGeo: new THREE.BoxGeometry(0.052, 0.018, 0.022),
    heroLedPodGeo: new THREE.BoxGeometry(0.16, 0.06, 0.04),
    heroCrossBarGeo: new THREE.CylinderGeometry(0.036, 0.036, 1.12, 8),
    heroSillGeo: new THREE.BoxGeometry(0.24, 0.36, 2.24),
    heroTrimGeo: new THREE.BoxGeometry(0.12, 0.095, 2.15),
    heroMirrorStalkGeo: new THREE.BoxGeometry(0.22, 0.036, 0.048),
    heroMirrorHousingGeo: new THREE.BoxGeometry(0.14, 0.08, 0.11),
    heroValveBankGeo: new THREE.BoxGeometry(0.24, 0.2, 0.88),
    heroValveCapGeo: new THREE.BoxGeometry(0.22, 0.045, 0.82),
    heroIntakeHornGeo: new THREE.CylinderGeometry(0.08, 0.055, 0.18, 10),
    heroGussetGeo: new THREE.BoxGeometry(0.14, 0.28, 0.4),
    heroTowRingGeo: new THREE.TorusGeometry(0.08, 0.02, 6, 12),
    npcSidePodGeo: new THREE.BoxGeometry(0.44, 0.36, 1.78),
    npcIntakeFrameGeo: new THREE.BoxGeometry(0.4, 0.3, 0.14),
    npcGrilleGeo: new THREE.BoxGeometry(0.32, 0.22, 0.08),
    npcSkirtGeo: new THREE.BoxGeometry(0.14, 0.06, 2.24),
    npcCanardGeo: new THREE.BoxGeometry(0.32, 0.035, 0.24),
  };

  pool.thrusterGlowRingGeo.rotateX(Math.PI / 2);
  pool.coolingRibGeo.rotateX(Math.PI / 2);

  if (markShared) {
    Object.values(pool).forEach((val) => {
      if (val && typeof val === 'object' && 'isBufferGeometry' in val) {
        (val as THREE.BufferGeometry).userData.sharedPool = true;
      }
    });
  }
  return pool;
}

export function disposeVehicleGeometryPool(pool: VehicleGeometryPool): void {
  pool.organCache.forEach(([plates,veins])=>{plates.dispose();veins.dispose();});
  pool.organCache.clear();
  Object.values(pool).forEach((val) => {
    if (val && typeof val === 'object' && 'dispose' in val) {
      (val as THREE.BufferGeometry).dispose();
    }
  });
}

function createBeveledShape(
  pts: Array<[number, number]>,
  depth: number,
  bevelThickness = 0.08,
  bevelSize = 0.06,
  bevelSegments = 2,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments,
  });
  geo.rotateX(Math.PI / 2);
  safeComputeTangents(geo);
  return geo;
}

function buildHeroPilotAndCockpit(
  bodyGroup: THREE.Group,
  textures: ProceduralTextureSet,
  accentMaterial: THREE.MeshPhysicalMaterial,
  carbonMaterial: THREE.MeshPhysicalMaterial,
  matteChassisMat: THREE.MeshStandardMaterial,
  pool: VehicleGeometryPool,
  castShadows: boolean,
): { heroHeadGroup: THREE.Group; steeringWheelGroup: THREE.Group } {
  const pilotGroup = new THREE.Group();
  pilotGroup.position.set(0, 1.05, 0.14);

  const suitMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.14,
    roughness: 0.68,
    normalMap: textures.pilotSuitNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    sheen: 0.78,
    sheenRoughness: 0.44,
    sheenColor: new THREE.Color(0x7fd9a6),
  });

  const harnessMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xd97706,
    metalness: 0.24,
    roughness: 0.44,
    sheen: 0.58,
    sheenColor: new THREE.Color(0xfde68a),
  });

  const gloveMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    metalness: 0.18,
    roughness: 0.5,
    sheen: 0.42,
    sheenColor: new THREE.Color(0x94a3b8),
  });

  const helmetShellMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.44,
    roughness: 0.32,
    roughnessMap: textures.hullMicroScratchRoughness,
    normalMap: textures.hullNormal,
    normalScale: new THREE.Vector2(0.22, 0.22),
    clearcoat: 0.36,
    clearcoatRoughness: 0.2,
    anisotropy: 0.28,
    envMapIntensity: 0.36,
  });

  const visorGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0891b2,
    metalness: 0.24,
    roughness: 0.09,
    iridescence: 0.72,
    iridescenceIOR: 1.48,
    clearcoat: 0.46,
    clearcoatRoughness: 0.1,
    emissive: 0x538568,
    emissiveIntensity: 0.34,
    envMapIntensity: 0.42,
  });

  const hudDisplayMat = new THREE.MeshStandardMaterial({
    map: textures.cockpitHudTexture,
    emissiveMap: textures.cockpitHudTexture,
    emissive: 0xffffff,
    emissiveIntensity: 0.58,
    roughness: 0.24,
    metalness: 0.15,
  });

  const opticMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });

  // Sculpted carbon bucket seat + side rib bolsters + padded headrest
  const seatBack = new THREE.Mesh(pool.heroSeatBackGeo, carbonMaterial);
  seatBack.position.set(0, 0.24, -0.34);
  seatBack.rotation.x = -0.22;
  pilotGroup.add(seatBack);

  for (const sx of [-0.22, 0.22]) {
    const bolster = new THREE.Mesh(pool.heroBolsterGeo, suitMaterial);
    bolster.position.set(sx, 0.19, -0.23);
    bolster.rotation.y = sx < 0 ? 0.26 : -0.26;
    pilotGroup.add(bolster);
  }

  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.17, 0.095), suitMaterial);
  headrest.position.set(0, 0.45, -0.34);
  headrest.rotation.x = -0.18;
  pilotGroup.add(headrest);

  // Armored Torso + Ribbed Abdomen + Chest Telemetry Plate
  const torso = new THREE.Mesh(pool.torsoGeo, suitMaterial);
  torso.scale.set(1.2, 1, 0.84);
  torso.position.set(0, 0.18, -0.1);
  torso.rotation.x = 0.14;
  pilotGroup.add(torso);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.2, 0.065), carbonMaterial);
  chestPlate.position.set(0, 0.2, 0.05);
  chestPlate.rotation.x = 0.14;
  pilotGroup.add(chestPlate);

  const chestCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.036, 0.022),
    new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x2dd4bf,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    }),
  );
  chestCore.position.set(0, 0.22, 0.086);
  pilotGroup.add(chestCore);

  // 4-Point Racing Harness Straps + Aluminum Cam-Lock Buckle
  for (const sx of [-0.1, 0.1]) {
    const strap = new THREE.Mesh(pool.heroStrapGeo, harnessMaterial);
    strap.position.set(sx, 0.24, 0.02);
    strap.rotation.z = sx < 0 ? -0.14 : 0.14;
    strap.rotation.x = 0.15;
    pilotGroup.add(strap);
  }
  const buckle = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 12), accentMaterial);
  buckle.rotation.x = Math.PI / 2;
  buckle.position.set(0, 0.12, 0.08);
  pilotGroup.add(buckle);

  // Titanium HANS Neck Collar
  const collar = new THREE.Mesh(pool.heroCollarGeo, accentMaterial);
  collar.rotation.x = Math.PI / 2 + 0.1;
  collar.position.set(0, 0.34, -0.07);
  pilotGroup.add(collar);

  // Dual Corrugated Oxygen & Coolant Tubes curving to bulkhead
  for (const sx of [-1, 1]) {
    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx * 0.14, 0.38, -0.02),
      new THREE.Vector3(sx * 0.23, 0.32, -0.15),
      new THREE.Vector3(sx * 0.19, 0.26, -0.34),
    ]);
    const hose = new THREE.Mesh(
      new THREE.TubeGeometry(hoseCurve, 12, 0.021, 8, false),
      carbonMaterial,
    );
    pilotGroup.add(hose);
  }

  // Articulated Shoulder Pauldrons, Upper Arms, Elbow Armor, Forearms & Racing Gloves
  for (const sx of [-1, 1]) {
    const pauldron = new THREE.Mesh(pool.heroPauldronGeo, helmetShellMat);
    pauldron.position.set(sx * 0.25, 0.29, -0.06);
    pauldron.rotation.z = sx * -0.22;
    pilotGroup.add(pauldron);

    const upperArm = new THREE.Mesh(pool.upperArmGeo, suitMaterial);
    upperArm.position.set(sx * 0.24, 0.21, 0.04);
    upperArm.rotation.x = 0.85;
    upperArm.rotation.z = sx * 0.18;
    pilotGroup.add(upperArm);

    const elbowPad = new THREE.Mesh(pool.heroElbowPadGeo, matteChassisMat);
    elbowPad.position.set(sx * 0.23, 0.15, 0.12);
    pilotGroup.add(elbowPad);

    const forearm = new THREE.Mesh(pool.forearmGeo, suitMaterial);
    forearm.position.set(sx * 0.19, 0.18, 0.2);
    forearm.rotation.x = 1.32;
    forearm.rotation.z = sx * -0.22;
    pilotGroup.add(forearm);

    const glove = new THREE.Mesh(pool.gloveGeo, gloveMat);
    glove.position.set(sx * 0.145, 0.21, 0.31);
    pilotGroup.add(glove);
  }

  // Sculpted Hero Helmet Group (animates smoothly on steering/cursor)
  const heroHeadGroup = new THREE.Group();
  heroHeadGroup.position.set(0, 0.37, -0.05);

  const helmetBase = new THREE.Mesh(pool.helmetShellGeo, helmetShellMat);
  heroHeadGroup.add(helmetBase);

  // Recessed aero chin intake + matte-black breather grille + brow visor peak
  const chinGuard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.085, 0.14), helmetShellMat);
  chinGuard.position.set(0, 0.032, 0.115);
  chinGuard.rotation.x = 0.16;
  heroHeadGroup.add(chinGuard);

  const chinVent = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.042, 0.035), matteChassisMat);
  chinVent.position.set(0, 0.028, 0.182);
  heroHeadGroup.add(chinVent);

  const browSpoiler = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.034, 0.1), accentMaterial);
  browSpoiler.position.set(0, 0.198, 0.115);
  browSpoiler.rotation.x = 0.22;
  heroHeadGroup.add(browSpoiler);

  const helmetSpineFin = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.068, 0.24), accentMaterial);
  helmetSpineFin.position.set(0, 0.268, -0.06);
  helmetSpineFin.rotation.x = -0.18;
  heroHeadGroup.add(helmetSpineFin);

  // Curved Panoramic Visor + Dual Glowing Tactical HUD Optics Inside
  const visorShield = new THREE.Mesh(pool.visorShieldGeo, visorGlassMat);
  visorShield.position.set(0, 0.115, 0.048);
  heroHeadGroup.add(visorShield);

  for (const sx of [-0.048, 0.048]) {
    const optic = new THREE.Mesh(pool.heroOpticGeo, opticMat);
    optic.position.set(sx, 0.118, 0.185);
    optic.rotation.y = sx * -1.4;
    heroHeadGroup.add(optic);
  }

  // Twin side radio comm pods + copper micro-antenna
  for (const sx of [-1, 1]) {
    const commPod = new THREE.Mesh(pool.heroCommPodGeo, carbonMaterial);
    commPod.rotation.z = Math.PI / 2;
    commPod.position.set(sx * 0.168, 0.1, -0.02);
    heroHeadGroup.add(commPod);
  }
  const rearHaloVent = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.05), carbonMaterial);
  rearHaloVent.position.set(0, 0.14, -0.175);
  heroHeadGroup.add(rearHaloVent);
  const commAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.16, 6), accentMaterial);
  commAnt.position.set(-0.172, 0.19, -0.04);
  commAnt.rotation.z = 0.12;
  heroHeadGroup.add(commAnt);

  pilotGroup.add(heroHeadGroup);

  // Steering Column + F1 Carbon Butterfly Yoke with Live Digital HUD Canvas Screen
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.042, 0.24, 10), carbonMaterial);
  column.rotation.x = Math.PI / 2 - 0.35;
  column.position.set(0, 0.16, 0.38);
  pilotGroup.add(column);

  const steeringWheelGroup = new THREE.Group();
  steeringWheelGroup.position.set(0, 0.21, 0.31);
  steeringWheelGroup.rotation.x = -0.35;

  const yokeBody = new THREE.Mesh(pool.heroYokeBodyGeo, carbonMaterial);
  steeringWheelGroup.add(yokeBody);

  for (const sx of [-1, 1]) {
    const grip = new THREE.Mesh(pool.heroYokeGripGeo, accentMaterial);
    grip.position.set(sx * 0.14, 0, 0);
    steeringWheelGroup.add(grip);
  }

  const yokeScreen = new THREE.Mesh(pool.heroYokeScreenGeo, hudDisplayMat);
  yokeScreen.position.set(0, 0.006, -0.021);
  yokeScreen.rotation.y = Math.PI;
  steeringWheelGroup.add(yokeScreen);

  pilotGroup.add(steeringWheelGroup);
  enableShadows(pilotGroup, castShadows, true);
  bodyGroup.add(pilotGroup);

  return { heroHeadGroup, steeringWheelGroup };
}

function buildNpcPilotAndCockpit(
  parentGroup: THREE.Group,
  characterId: CharacterId,
  textures: ProceduralTextureSet,
  accentMaterial: THREE.MeshPhysicalMaterial,
  carbonMaterial: THREE.MeshPhysicalMaterial,
  matteChassisMat: THREE.MeshStandardMaterial,
  pool: VehicleGeometryPool,
  castShadows: boolean,
): THREE.Group {
  const char = CHARACTERS[characterId];
  const { portrait, archetype } = char;
  const pilotGroup = new THREE.Group();
  const baseY = archetype === 'crawler' ? 1.38 : archetype === 'hauler' ? 1.16 : 1.06;
  pilotGroup.position.set(0, baseY, archetype === 'hauler' ? 0.42 : 0.14);

  const suitMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(portrait.shellColor),
    metalness: 0.24,
    roughness: 0.56,
    normalMap: textures.pilotSuitNormal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    sheen: 0.65,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(char.accentColor),
  });

  const helmMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(portrait.shellColor).lerp(new THREE.Color(0xffffff), 0.18),
    metalness: 0.48,
    roughness: 0.28,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    envMapIntensity: 0.34,
  });

  const eyeColor = new THREE.Color(portrait.eyeColor);
  const eyeMat = new THREE.MeshStandardMaterial({
    color: eyeColor,
    emissive: eyeColor,
    emissiveIntensity: 0.95,
    roughness: 0.15,
    metalness: 0.2,
  });

  // Bucket seat + headrest
  const seatBack = new THREE.Mesh(pool.npcSeatBackGeo, carbonMaterial);
  seatBack.position.set(0, 0.22, -0.32);
  seatBack.rotation.x = -0.18;
  pilotGroup.add(seatBack);

  const torso = new THREE.Mesh(pool.torsoGeo, suitMat);
  torso.scale.set(1.12, 0.9, 0.82);
  torso.position.set(0, 0.14, -0.08);
  torso.rotation.x = 0.12;
  pilotGroup.add(torso);

  const npcChestPlate = new THREE.Mesh(pool.npcChestPlateGeo, carbonMaterial);
  npcChestPlate.position.set(0, 0.16, 0.05);
  npcChestPlate.rotation.x = 0.12;
  pilotGroup.add(npcChestPlate);

  const npcChestBeacon = new THREE.Mesh(pool.npcChestBeaconGeo, eyeMat);
  npcChestBeacon.position.set(0, 0.17, 0.082);
  pilotGroup.add(npcChestBeacon);

  const collar = new THREE.Mesh(pool.npcCollarGeo, accentMaterial);
  collar.rotation.x = Math.PI / 2 + 0.08;
  collar.position.set(0, 0.27, -0.06);
  pilotGroup.add(collar);

  // Arms + gloves gripping steering yoke
  for (const sx of [-1, 1]) {
    const pauldron = new THREE.Mesh(pool.npcPauldronGeo, helmMat);
    pauldron.position.set(sx * 0.23, 0.24, -0.05);
    pauldron.rotation.z = sx * -0.2;
    pilotGroup.add(pauldron);

    const upperArm = new THREE.Mesh(pool.upperArmGeo, suitMat);
    upperArm.position.set(sx * 0.22, 0.18, 0.04);
    upperArm.rotation.x = 0.82;
    upperArm.rotation.z = sx * 0.16;
    pilotGroup.add(upperArm);

    const forearm = new THREE.Mesh(pool.forearmGeo, suitMat);
    forearm.position.set(sx * 0.17, 0.16, 0.19);
    forearm.rotation.x = 1.28;
    forearm.rotation.z = sx * -0.2;
    pilotGroup.add(forearm);

    const glove = new THREE.Mesh(pool.gloveGeo, matteChassisMat);
    glove.position.set(sx * 0.135, 0.18, 0.29);
    pilotGroup.add(glove);
  }

  const yoke = new THREE.Mesh(pool.npcYokeGeo, accentMaterial);
  yoke.position.set(0, 0.18, 0.29);
  yoke.rotation.x = -0.35;
  pilotGroup.add(yoke);

  // Distinct Character Head / Helmet Sculpt per `portrait.headShape`
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.31, -0.04);

  if (portrait.headShape === 'monolith') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.32, 0.28), helmMat);
    slab.position.set(0, 0.13, 0);
    headGroup.add(slab);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.31), accentMaterial);
    brow.position.set(0, 0.25, 0.01);
    headGroup.add(brow);
  } else if (portrait.headShape === 'hex') {
    const hexHelm = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.29, 6), helmMat);
    hexHelm.position.set(0, 0.13, 0);
    headGroup.add(hexHelm);
    const mandible = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.14), carbonMaterial);
    mandible.position.set(0, 0.04, 0.11);
    headGroup.add(mandible);
  } else if (portrait.headShape === 'crest') {
    const aeroHelm = new THREE.Mesh(pool.helmetShellGeo, helmMat);
    aeroHelm.scale.set(0.88, 1.04, 1.15);
    headGroup.add(aeroHelm);
    const dorsal = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.28), accentMaterial);
    dorsal.position.set(0, 0.28, -0.05);
    dorsal.rotation.x = -0.24;
    headGroup.add(dorsal);
  } else if (portrait.headShape === 'angular') {
    const wedge = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 5), helmMat);
    wedge.position.set(0, 0.16, 0);
    wedge.rotation.x = 0.22;
    headGroup.add(wedge);
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.18), accentMaterial);
    cheek.position.set(0, 0.08, 0.04);
    headGroup.add(cheek);
  } else if (portrait.headShape === 'dome') {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.175, 20, 14), helmMat);
    dome.scale.set(0.95, 1.08, 1.05);
    dome.position.set(0, 0.14, 0);
    headGroup.add(dome);
  } else if (portrait.headShape === 'asymmetric') {
    const shell = new THREE.Mesh(pool.helmetShellGeo, helmMat);
    headGroup.add(shell);
    const monoclePod = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.12, 10), accentMaterial);
    monoclePod.rotation.x = Math.PI / 2;
    monoclePod.position.set(0.085, 0.14, 0.14);
    headGroup.add(monoclePod);
  } else {
    const helm = new THREE.Mesh(pool.helmetShellGeo, helmMat);
    headGroup.add(helm);
  }

  // Exact Character Optic Eye Array (1..6 glowing eyes matching portrait.eyes!)
  const eyeCount = Math.max(0, portrait.eyes);
  for (let e = 0; e < eyeCount; e++) {
    const optic = new THREE.Mesh(
      eyeCount === 1
        ? new THREE.CylinderGeometry(0.048, 0.048, 0.04, 14)
        : new THREE.SphereGeometry(eyeCount >= 5 ? 0.022 : 0.028, 10, 8),
      eyeMat,
    );
    if (eyeCount === 1) {
      optic.rotation.x = Math.PI / 2;
      optic.position.set(0, 0.14, 0.16);
    } else if (eyeCount <= 3) {
      const span = (eyeCount - 1) * 0.068;
      const ox = -span * 0.5 + e * 0.068;
      const oy = eyeCount === 3 && e === 1 ? 0.18 : 0.135;
      optic.position.set(ox, oy, 0.165);
    } else {
      const col = e % 2;
      const row = Math.floor(e / 2);
      optic.position.set((col === 0 ? -1 : 1) * 0.055, 0.095 + row * 0.046, 0.165);
    }
    headGroup.add(optic);
  }

  // Distinct Character Crown / Crest Ornamentation
  if (portrait.crest === 'halo') {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 8, 22), accentMaterial);
    halo.rotation.x = Math.PI / 2 - 0.18;
    halo.position.set(0, 0.31, -0.02);
    headGroup.add(halo);
  } else if (portrait.crest === 'antennae') {
    for (const sx of [-1, 1]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.22, 6), accentMaterial);
      ant.position.set(sx * 0.14, 0.29, -0.05);
      ant.rotation.z = sx * -0.22;
      headGroup.add(ant);
    }
  } else if (portrait.crest === 'fins') {
    for (const sx of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.22), accentMaterial);
      fin.position.set(sx * 0.14, 0.25, -0.06);
      fin.rotation.z = sx * -0.28;
      fin.rotation.x = -0.2;
      headGroup.add(fin);
    }
  } else if (portrait.crest === 'horns') {
    for (const sx of [-1, 1]) {
      const hornCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.11, 0.22, 0.0),
        new THREE.Vector3(sx * 0.18, 0.31, 0.03),
        new THREE.Vector3(sx * 0.14, 0.38, 0.09),
      ]);
      const horn = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 8, 0.018, 6, false), accentMaterial);
      headGroup.add(horn);
    }
  } else if (portrait.crest === 'shards') {
    for (let s = -1; s <= 1; s++) {
      const shard = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 5), accentMaterial);
      shard.position.set(s * 0.08, 0.31, -0.03);
      shard.rotation.z = s * -0.28;
      shard.rotation.x = -0.15;
      headGroup.add(shard);
    }
  }

  pilotGroup.add(headGroup);
  enableShadows(pilotGroup, castShadows, true);
  parentGroup.add(pilotGroup);
  return headGroup;
}


// Relative station widths, port/starboard span, tip sweep, cockpit, thrust track,
// dorsal rise, forward sponson length, oxide. Dimensions never enter the collider.
const frames: Record<VehicleArchetype, [number[],number,number,number,number,number,number,number]> = {
  racer:       [[.52,.94,1.08,.92,.74,.48,.2,.02], 1.84,-.91,.18,1.04,1.08,0,0x79766c],
  hauler:      [[.92,1.14,1.17,1.1,.96,.89,.71,.43],1.48,-.52,.32,1.16,.38,.88,0xb07336],
  swarm:       [[.45,.72,.83,.9,.97,.69,.35,.08],1.87,.21,.08,.87,1.18,.95,0x894735],
  sail:        [[.34,.69,.88,.76,.68,.46,.18,.02],2.38,-.47,.23,1.09,2.18,0,0xc1b696],
  crawler:     [[.74,1.13,1.22,1.01,.86,.5,.32,.2],1.54,-.61,-.02,1.18,.56,.96,0x667e60],
  clone:       [[.51,.78,.79,.78,.78,.75,.59,.11],1.67,.39,.31,.81,.51,.68,0xaaa599],
  interceptor: [[.38,.82,.94,.75,.56,.42,.26,.02],2.08,-.99,.02,.92,1.43,0,0x496980],
  buggy:       [[.72,1.16,1.26,1.1,.94,.78,.38,.05],1.55,-.24,.04,1.29,.47,.8,0xc7612d],
  speedster:   [[.39,.7,.73,.63,.54,.36,.13,.01],1.31,-.97,.28,.76,.93,0,0x836696],
};

export function createVehicleMesh(
  characterId: CharacterId,
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
  externalPool?: VehicleGeometryPool,
): VehicleVisualRig {
  const char = CHARACTERS[characterId];
  const [widths,span,sweep,cockpit,track,lift,prow,oxide] = frames[char.archetype];
  const isHero = characterId === 'taka';
  const castShadows = !isSoftwareGl;
  const pool = externalPool ?? createVehicleGeometryPool(false);

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  // True 1:1 world-meter aerospace hover stance (6-10 m long delta wedge)
  bodyGroup.scale.set(1.0, 1.0, 1.0);
  root.add(bodyGroup);

  // Stage 7.1: Distinct, vibrant aerospace racing liveries (all 10 peloton ships unmistakably readable)
  const rawBase = new THREE.Color(char.primaryColor);
  const rawAccent = new THREE.Color(char.accentColor);
  const aerospaceSteelTint = new THREE.Color(isHero ? 0x2a2729 : 0x262930);
  const baseColor = rawBase
    .clone()
    .lerp(aerospaceSteelTint, isHero ? 0.34 : 0.22)
    .lerp(new THREE.Color(oxide), isHero ? 0.14 : 0.08);
  const accentColor = rawAccent.clone().lerp(new THREE.Color(0xffffff), 0.12);

  // 1. Calibrated Matte Aerospace Metal / Chitin Grain PBR Materials (zero toy plastic sheen)
  const hullMaterial = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    emissive: baseColor,
    emissiveIntensity: .11,
    metalness: isHero ? 0.56 : char.archetype === 'interceptor' ? 0.48 : 0.58,
    roughness: isHero ? 0.86 : char.archetype === 'interceptor' ? 0.44 : 0.54,
    roughnessMap: textures.hullMicroScratchRoughness,
    normalMap: textures.hullNormal,
    normalScale: new THREE.Vector2(isHero ? 1.15 : 0.85, isHero ? 1.15 : 0.85),
    clearcoat: isHero ? 0.12 : char.archetype === 'interceptor' ? 0.24 : 0.14,
    clearcoatRoughness: 0.48,
    anisotropy: 0.34,
    envMapIntensity: isHero ? 0.22 : 0.28,
    reflectivity: 0.42,
  });

  const carbonMaterial = new THREE.MeshPhysicalMaterial({
    map: textures.carbonAlbedo,
    roughnessMap: textures.hullMicroScratchRoughness,
    normalMap: textures.hullNormal,
    normalScale: new THREE.Vector2(0.75, 0.75),
    color: isHero ? 0x475569 : 0x64748b,
    metalness: 0.38,
    roughness: 0.62,
    clearcoat: 0.08,
    clearcoatRoughness: 0.52,
    envMapIntensity: 0.18,
  });

  const matteChassisMat = new THREE.MeshStandardMaterial({
    color: 0x534e49,
    emissive: 0x35302b,
    emissiveIntensity: .18,
    metalness: 0.52,
    roughness: 0.76,
    bumpMap: textures.metalBump,
    bumpScale: 0.022,
  });

  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    metalness: 0.68,
    roughness: 0.38,
    anisotropy: 0.48,
    clearcoat: 0.14,
    clearcoatRoughness: 0.36,
    bumpMap: textures.metalBump,
    bumpScale: 0.018,
    emissive: accentColor,
    emissiveIntensity: 0.03,
    envMapIntensity: 0.24,
  });

  // Tech Zone 1 material: Armored panoramic canopy glazing with sharp specular highlight
  const canopyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x191d20,
    metalness: 0.14,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.68,
    transparent: true,
    opacity: isSoftwareGl ? 0.89 : 0.94,
    ior: 1.56,
    thickness: 0.42,
    attenuationColor: new THREE.Color(0x7fd9a6),
    attenuationDistance: 1.6,
    iridescence: 0.11,
    iridescenceIOR: 1.45,
    clearcoat: 0.92,
    clearcoatRoughness: 0.07,
    specularIntensity: 1.0,
    envMapIntensity: 0.55,
    depthWrite: false,
  });

  // Length & silhouette calibration per craft (all strictly in SHIP_LENGTH = [6, 10] m!)
  const archHalfLen = isHero
    ? 4.05 // 8.1 m
    : char.archetype === 'crawler'
      ? 4.55 // 9.1 m
      : char.archetype === 'hauler'
        ? 4.3 // 8.6 m
        : char.archetype === 'sail' || char.archetype === 'interceptor'
          ? 4.15 // 8.3 m
          : char.archetype === 'clone'
            ? 4.1 // 8.2 m
            : char.archetype === 'speedster'
              ? 3.85 // 7.7 m
              : char.archetype === 'swarm'
                ? 3.7 // 7.4 m
                : 3.45; // buggy scout 6.9 m

  const archHalfW =
    char.archetype === 'crawler'
      ? 1.72
      : char.archetype === 'hauler'
        ? 1.52
        : char.archetype === 'buggy'
          ? 1.18
          : 1.38;

  // Grounding contact shadow footprint matching 7-9 m wedge craft
  const shadowGeo = new THREE.PlaneGeometry(archHalfW * 2.5, archHalfLen * 2.1);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowPlane = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: isHero ? 0.69 : 0.62,
      depthWrite: false,
    }),
  );
  shadowPlane.position.y = 0.022;
  root.add(shadowPlane);

  // For NPC vehicles, mount high-detail bodywork/pilot/superstructure inside LOD0 and sleek wedge proxy inside LOD1
  let detailParent: THREE.Group = bodyGroup;
  const glazing:THREE.Mesh[]=[];
  let lod: THREE.LOD | undefined;
  if (!isHero) {
    lod = new THREE.LOD();
    detailParent = new THREE.Group();
    const proxyGroup = new THREE.Group();

    const proxyHull = new THREE.Mesh(pool.lodProxyHullGeo, hullMaterial);
    proxyHull.scale.set(archHalfW / 1.38, 1.0, archHalfLen / 3.9);
    proxyGroup.add(proxyHull);

    const proxyCanopy = new THREE.Mesh(pool.lodProxyCanopyGeo, canopyMaterial);
    glazing.push(proxyCanopy);
    proxyCanopy.position.set(0, 0.94, cockpit * archHalfLen);
    proxyGroup.add(proxyCanopy);

    const proxyWing = new THREE.Mesh(pool.lodProxyWingGeo, accentMaterial);
    proxyWing.position.set(0, 0.68, archHalfLen * sweep * .63);
    proxyWing.scale.x = span / 1.75;
    proxyGroup.add(proxyWing);

    lod.addLevel(detailParent, 0);
    lod.addLevel(proxyGroup, 155);
    bodyGroup.add(lod);
  }

  // 2. Smooth Multi-Station Lofted Aerospace Wedge Fuselage (zero facets, zero boxy rails/Baja roll-cage)
  const L = archHalfLen;
  const W = archHalfW;
  const fuselageStations: LoftStationSpec[] = [
    { z: -L * 0.92, halfW: W * 0.48, topY: 0.96, botY: 0.42, chineY: 0.64, deckRatio: 1.5 },
    { z: -L * 0.74, halfW: W * 0.96, topY: 1.02, botY: 0.36, chineY: 0.64, deckRatio: 1.5 },
    { z: -L * 0.42, halfW: W * 1.04, topY: 1.08, botY: 0.32, chineY: 0.64, deckRatio: 1.4 },
    { z: -L * 0.08, halfW: W * 0.92, topY: 1.12, botY: 0.32, chineY: 0.66, deckRatio: 1.35 },
    { z: L * 0.28, halfW: W * 0.74, topY: 1.06, botY: 0.35, chineY: 0.66, deckRatio: 1.3 },
    { z: L * 0.58, halfW: W * 0.50, topY: 0.92, botY: 0.40, chineY: 0.64, deckRatio: 1.25 },
    { z: L * 0.82, halfW: W * 0.24, topY: 0.76, botY: 0.48, chineY: 0.61, deckRatio: 1.2 },
    { z: L * 0.98, halfW: 0.035, topY: 0.64, botY: 0.55, chineY: 0.59, deckRatio: 1.2 },
  ];
  fuselageStations.forEach((station,i)=>{
    station.halfW=W*widths[i];
    if(i>4 && prow) station.topY += .22 * widths[i];
    if(i<4 && char.archetype==='hauler') station.topY += .26;
  });
  // Full-depth outriggers connect to the pressure hull at the widest station.
  if (prow) {
    const pod = createAerospaceLoftGeometry([
      {z:-L*.74,halfW:.03,topY:.77,botY:.6,chineY:.67},
      {z:-L*.42,halfW:.38*W,topY:1.16,botY:.21,chineY:.7},
      {z:0,halfW:.42*W,topY:1.34,botY:.28,chineY:.78},
      {z:L*prow*.74,halfW:W*(prow>.9?.16:.29),topY:1.08,botY:.45,chineY:.64},
      {z:L*prow,halfW:.025,topY:.82,botY:.55,chineY:.68},
    ],16);
    for (const side of [-1,1]) {
      const rail = new THREE.Mesh(pod,side<0 && char.archetype==='buggy'?accentMaterial:hullMaterial);
      rail.position.x=side*W*.93;
      rail.rotation.y=side*(char.archetype==='swarm' ? -.16 : .052);
      if(char.archetype==='buggy' && side<0) rail.scale.z=.68;
      enableShadows(rail,castShadows,true);
      bodyGroup.add(rail);
    }
  }
  const primaryFuselageGeo = createAerospaceLoftGeometry(fuselageStations, 28);
  const primaryFuselageMesh = new THREE.Mesh(primaryFuselageGeo, hullMaterial);
  enableShadows(primaryFuselageMesh, castShadows, true);
  detailParent.add(primaryFuselageMesh);

  // Tech Zone 3: Layered Dark Carbon Structural Sub-Chassis + Recessed Panel Seams & Beveled Armor Cowlings
  // Sub-chassis spine & ventral carbon keel visible inside armor plate seam channels
  const carbonSubChassisGeo = createAerospaceLoftGeometry(
    fuselageStations.map((st, idx) => ({
      z: st.z * 0.985,
      halfW: idx === fuselageStations.length - 1 ? 0.025 : st.halfW * 0.94,
      topY: st.topY + 0.025,
      botY: st.botY - 0.03,
      chineY: st.chineY,
      deckRatio: 1.4,
    })),
    24,
  );
  const carbonSubChassis = new THREE.Mesh(carbonSubChassisGeo, matteChassisMat);
  carbonSubChassis.position.set(0, -0.015, 0);
  detailParent.add(carbonSubChassis);

  // Distinct segmented armor deck panels (forward nose plate, mid-dorsal saddle plates, rear reactor hood, flank strake plates)
  // Leaving crisp 2.8 cm dark seam channels between adjacent armor cowlings!
  const fwdNoseCowlGeo = createBeveledShape(
    [
      [-W * 0.34, L * 0.26],
      [W * 0.34, L * 0.26],
      [W * 0.22, L * 0.72],
      [0.06, L * 0.95],
      [-0.06, L * 0.95],
      [-W * 0.22, L * 0.72],
    ],
    0.1,
    0.028,
    0.025,
    3,
  );
  const fwdNoseCowl = new THREE.Mesh(fwdNoseCowlGeo, hullMaterial);
  fwdNoseCowl.position.set(0, 0.96, 0);
  fwdNoseCowl.rotation.x = 0.095;
  enableShadows(fwdNoseCowl, castShadows, true);
  detailParent.add(fwdNoseCowl);

  const rearDeckArmorGeo = createBeveledShape(
    [
      [-W * 0.44, -L * 0.84],
      [W * 0.44, -L * 0.84],
      [W * 0.56, -L * 0.24],
      [W * 0.42, -L * 0.14],
      [-W * 0.42, -L * 0.14],
      [-W * 0.56, -L * 0.24],
    ],
    0.11,
    0.025,
    0.025,
    3,
  );
  const rearDeckArmor = new THREE.Mesh(rearDeckArmorGeo, hullMaterial);
  rearDeckArmor.position.set(0, 1.09, 0);
  enableShadows(rearDeckArmor, castShadows, true);
  detailParent.add(rearDeckArmor);

  // Port & Starboard swept delta wing-strake armor plates with visible recessed seam joints
  for (const sx of [-1, 1]) {
    const strakePts: Array<[number, number]> = [
      [sx * (W * 0.56), -L * 0.82],
      [sx * (W * 1.18), -L * 0.76],
      [sx * (W * 1.24), -L * 0.34],
      [sx * (W * 0.64), L * 0.32],
      [sx * (W * 0.44), L * 0.28],
    ];
    if (sx < 0) strakePts.reverse();
    const wingPlateGeo = createBeveledShape(strakePts, 0.11, 0.025, 0.025, 3);
    const wingPlate = new THREE.Mesh(wingPlateGeo, hullMaterial);
    wingPlate.position.set(0, 0.72, 0);
    enableShadows(wingPlate, castShadows, true);
    detailParent.add(wingPlate);

    // Crisp recessed dark carbon panel seam channel along wing-to-fuselage junction (ratio < 20, zero ribbons)
    const seamPts: Array<[number, number]> = [
      [sx * (W * 0.44), -L * 0.80],
      [sx * (W * 0.61), -L * 0.80],
      [sx * (W * 0.53), L * 0.24],
      [sx * (W * 0.36), L * 0.24],
    ];
    if (sx < 0) seamPts.reverse();
    const seamGeo = createBeveledShape(seamPts, 0.06, 0.01, 0.01, 1);
    const seamMesh = new THREE.Mesh(seamGeo, matteChassisMat);
    seamMesh.position.set(0, 0.77, 0);
    detailParent.add(seamMesh);

    // Brushed metallic tactical trim strip bordering the leading edge
    const trimPts: Array<[number, number]> = [
      [sx * (W * 1.09), -L * 0.74],
      [sx * (W * 1.27), -L * 0.70],
      [sx * (W * 1.29), -L * 0.34],
      [sx * (W * 0.72), L * 0.31],
      [sx * (W * 0.54), L * 0.29],
    ];
    if (sx < 0) trimPts.reverse();
    const trimGeo = createBeveledShape(trimPts, 0.06, 0.014, 0.012, 2);
    const trimMesh = new THREE.Mesh(trimGeo, accentMaterial);
    trimMesh.position.set(0, 0.68, 0);
    detailParent.add(trimMesh);

    // Forward aerodynamic canard blade (sharp nose silhouette)
    const canardPts: Array<[number, number]> = [
      [sx * (W * 0.34), L * 0.42],
      [sx * (W * 0.76), L * 0.26],
      [sx * (W * 0.68), L * 0.50],
      [sx * (W * 0.26), L * 0.72],
    ];
    if (sx < 0) canardPts.reverse();
    const canardGeo = createBeveledShape(canardPts, 0.045, 0.012, 0.012, 2);
    const canard = new THREE.Mesh(canardGeo, carbonMaterial);
    canard.position.set(0, 0.64, 0);
    canard.rotation.z = sx * -0.06;
    enableShadows(canard, castShadows, true);
    detailParent.add(canard);
  }

  // Ventral diffuser aero strakes under rear tail
  for (let i = -2; i <= 2; i++) {
    const strake = new THREE.Mesh(pool.rearStrakeGeo, carbonMaterial);
    strake.position.set(i * 0.24, 0.33, -L * 0.80);
    strake.rotation.x = 0.14;
    detailParent.add(strake);
  }

  // Recessed armored cooling louvers on upper flanks (InstancedMesh)
  const louverCount = 12;
  const louverInst = new THREE.InstancedMesh(pool.coolingRibGeo, matteChassisMat, louverCount);
  let li = 0;
  for (const side of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      _skidDummy.position.set(side * (W * 0.56), 1.04, -L * 0.58 + k * 0.28);
      _skidDummy.rotation.set(0.32, side * -0.06, side * 0.25);
      _skidDummy.scale.set(1.1, 0.68, 0.9);
      _skidDummy.updateMatrix();
      louverInst.setMatrixAt(li++, _skidDummy.matrix);
    }
  }
  louverInst.instanceMatrix.needsUpdate = true;
  detailParent.add(louverInst);

  // Micro fasteners along main cowling seams (InstancedMesh)
  const rivetInst = new THREE.InstancedMesh(pool.lugBoltGeo, accentMaterial, 12);
  let rvi = 0;
  for (const side of [-1, 1]) {
    for (const rz of [-L * 0.72, -L * 0.45, -L * 0.18, L * 0.28, L * 0.48, L * 0.66]) {
      _skidDummy.position.set(side * (W * 0.36), rz < 0 ? 1.12 : 0.97, rz);
      _skidDummy.rotation.set(0, 0, Math.PI / 2);
      _skidDummy.scale.set(1, 1, 1);
      _skidDummy.updateMatrix();
      rivetInst.setMatrixAt(rvi++, _skidDummy.matrix);
    }
  }
  rivetInst.instanceMatrix.needsUpdate = true;
  detailParent.add(rivetInst);

  // 3. Tech Zone 1: Flush Recessed Cockpit Tub + Pilot + Swept Armored Canopy Glazing
  const canopyCenterZ = L * cockpit;
  const canopyBaseY = 1.02;
  const cockpitTub = new THREE.Mesh(pool.cockpitTubGeo, matteChassisMat);
  cockpitTub.scale.set(0.96, 1, 1.85);
  cockpitTub.position.set(0, canopyBaseY - 0.04, canopyCenterZ);
  detailParent.add(cockpitTub);

  let heroHeadGroup: THREE.Group | undefined;
  let steeringWheelGroup: THREE.Group | undefined;
  if (isHero) {
    const heroCockpit = buildHeroPilotAndCockpit(
      detailParent,
      textures,
      accentMaterial,
      carbonMaterial,
      matteChassisMat,
      pool,
      castShadows,
    );
    heroHeadGroup = heroCockpit.heroHeadGroup;
    steeringWheelGroup = heroCockpit.steeringWheelGroup;
    // Align hero cockpit tub group smoothly inside forward canopy bay
    const lastAdded = detailParent.children[detailParent.children.length - 1];
    if (lastAdded) lastAdded.position.set(0, canopyBaseY - 0.12, canopyCenterZ - 0.05);
  } else {
    heroHeadGroup = buildNpcPilotAndCockpit(
      detailParent,
      characterId,
      textures,
      accentMaterial,
      carbonMaterial,
      matteChassisMat,
      pool,
      castShadows,
    );
    const lastAdded = detailParent.children[detailParent.children.length - 1];
    if (lastAdded) lastAdded.position.set(0, canopyBaseY - 0.12, canopyCenterZ - 0.05);
  }

  // Carbon canopy frame collar + smooth flushed panoramic glass dome (on BOTH Hero & NPCs!)
  const canopyCollarGeo = createBeveledShape(
    [
      [-0.46, -1.32],
      [0.46, -1.32],
      [0.48, 0.25],
      [0.24, 1.28],
      [-0.24, 1.28],
      [-0.48, 0.25],
    ],
    0.09,
    0.025,
    0.03,
    2,
  );
  const canopyCollar = new THREE.Mesh(canopyCollarGeo, carbonMaterial);
  canopyCollar.position.set(0, canopyBaseY + 0.06, canopyCenterZ);
  detailParent.add(canopyCollar);

  const canopy = new THREE.Mesh(pool.npcCanopyGeo, canopyMaterial);
  canopy.position.set(0, canopyBaseY + 0.06, canopyCenterZ + 0.06);
  glazing.push(canopy);
  canopy.renderOrder = 4;
  detailParent.add(canopy);

  // Subtle glowing cockpit HUD core under canopy glass
  const fluxCoreMat = new THREE.MeshStandardMaterial({
    color: 0x7fd9a6,
    emissive: isHero ? 0x538568 : accentColor,
    emissiveIntensity: 0.95,
    roughness: 0.18,
    metalness: 0.2,
  });
  const canopyVisorCore = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.18), fluxCoreMat);
  canopyVisorCore.position.set(0, canopyBaseY + 0.16, canopyCenterZ + 0.56);
  canopyVisorCore.rotation.x = 0.25;
  detailParent.add(canopyVisorCore);

  // 4. Tech Zone 2: 2 to 4 Sculpted Engine Thruster Nacelle Pods with Glowing Vector Nozzles
  const podCount: 2 | 3 | 4 = isHero
    ? 4
    : char.archetype === 'crawler' || char.archetype === 'hauler' || char.archetype === 'interceptor'
      ? 4
      : char.archetype === 'speedster'
        ? 3
        : 2;

  const nacelleConfigs: Array<{ x: number; y: number; z: number; scale: number }> = [];
  if (podCount === 4) {
    nacelleConfigs.push(
      { x: -W * 0.42, y: 0.80, z: -L * 0.62, scale: 1.05 },
      { x: W * 0.42, y: 0.80, z: -L * 0.62, scale: 1.05 },
      { x: -W * 1.12, y: 0.72, z: -L * 0.52, scale: 0.86 },
      { x: W * 1.12, y: 0.72, z: -L * 0.52, scale: 0.86 },
    );
  } else if (podCount === 3) {
    nacelleConfigs.push(
      { x: -W * 0.96, y: 0.74, z: -L * 0.58, scale: 0.98 },
      { x: W * 0.96, y: 0.74, z: -L * 0.58, scale: 0.98 },
      { x: 0, y: 1.12, z: -L * 0.64, scale: 0.92 },
    );
  } else {
    nacelleConfigs.push(
      { x: -W * 0.92, y: 0.76, z: -L * 0.58, scale: 1.08 },
      { x: W * 0.92, y: 0.76, z: -L * 0.58, scale: 1.08 },
    );
  }

  const exhaustPlumes: THREE.Mesh[] = [];
  const plumeMat = new THREE.MeshBasicMaterial({
    color: 0xff551d,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const nozzleMat = new THREE.MeshPhysicalMaterial({
    color: 0x352f29,
    metalness: 0.88,
    roughness: 0.24,
    anisotropy: 0.58,
    iridescence: 0.56,
    iridescenceIOR: 1.44,
    bumpMap: textures.metalBump,
    bumpScale: 0.015,
    emissive: 0xcc330a,
    emissiveIntensity: 0.24,
    envMapIntensity: 0.34,
  });

  const nozzleCoreGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xff5723,
    emissiveIntensity: 3.6,
    roughness: 0.15,
  });

  const coronaMat=new THREE.MeshBasicMaterial({map:textures.sparkSprite,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xff5314,opacity:.62,toneMapped:false});
  // A convex shock bell follows the jet axis even when seen from the side.
  const coronaGeo = new THREE.PlaneGeometry(2.25, 1.52, 14, 10);
  const jet = coronaGeo.attributes.position;
  for (let i = 0; i < jet.count; i++) {
    const r2 = (jet.getX(i) / 1.125) ** 2 + (jet.getY(i) / .76) ** 2;
    jet.setZ(i, .58 * Math.exp(-3.1 * r2) - .14);
  }
  coronaGeo.computeVertexNormals();
  coronaGeo.rotateY(Math.PI);
  for (const nc of nacelleConfigs) {
    const podGroup = new THREE.Group();
    const outer = Math.abs(nc.x)>W*.68;
    podGroup.position.set(nc.x*track, nc.y + (outer ? lift*.09 : (prow ? .36 : 0)), nc.z + (outer ? (sweep+.6)*.82 : 0));
    podGroup.scale.set(1.13*nc.scale,.73*nc.scale,nc.scale);
    const ember=new THREE.Mesh(coronaGeo,coronaMat);
    ember.position.z=-1.89;podGroup.add(ember);

    const housing = new THREE.Mesh(pool.nacelleBodyGeo, carbonMaterial);
    enableShadows(housing, castShadows, true);
    podGroup.add(housing);

    const intakeRing = new THREE.Mesh(pool.nacelleIntakeRingGeo, accentMaterial);
    intakeRing.position.set(0, 0, 1.21);
    podGroup.add(intakeRing);

    const nozzle = new THREE.Mesh(pool.bellNozzleGeo, nozzleMat);
    nozzle.position.set(0, 0, -1.16);
    enableShadows(nozzle, castShadows, true);
    podGroup.add(nozzle);

    const collar = new THREE.Mesh(pool.exhaustCollarGeo, accentMaterial);
    collar.position.set(0, 0, -1.52);
    podGroup.add(collar);

    const plasmaRing = new THREE.Mesh(pool.thrusterGlowRingGeo, nozzleCoreGlowMat);
    plasmaRing.position.set(0, 0, -1.58);
    podGroup.add(plasmaRing);

    const plume = new THREE.Mesh(pool.exhaustPlumeGeo, plumeMat);
    plume.rotation.x = -Math.PI / 2;
    plume.position.set(0, 0, -2.18);
    podGroup.add(plume);
    exhaustPlumes.push(plume);

    detailParent.add(podGroup);
  }

  // Swept Rear Stabilizers (V-fins / delta winglets flanking engine deck)
  const wingGroup = new THREE.Group();
  const finSpan = W * 0.78;
  for (const sx of [-1, 1]) {
    const vStabPts: Array<[number, number]> = [
      [0, -0.42],
      [0.44, -0.42],
      [0.24, 0.56],
      [-0.22, 0.42],
    ];
    const vStabGeo = createBeveledShape(vStabPts, 0.05, 0.012, 0.012, 2);
    vStabGeo.rotateY(Math.PI / 2);
    const vStab = new THREE.Mesh(vStabGeo, hullMaterial);
    vStab.position.set(sx * finSpan, 1.02, -L * 0.66);
    vStab.rotation.z = sx * -0.34;
    wingGroup.add(vStab);
  }

  enableShadows(wingGroup, castShadows, true);
  detailParent.add(wingGroup);

  // 5. Tech Zone 4: Navigation Lights (Port/Starboard wingtip blades, Dual Nose Projectors, Tail Vector Bar, Dorsal Strobe)
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: isHero ? 0xfbbf24 : accentColor,
    emissiveIntensity: 0.78,
    roughness: 0.2,
  });

  const portNavMat = new THREE.MeshStandardMaterial({
    color: 0xfca5a5,
    emissive: 0xef4444,
    emissiveIntensity: 1.05,
    roughness: 0.18,
  });
  const stbdNavMat = new THREE.MeshStandardMaterial({
    color: 0xa7f3d0,
    emissive: 0x7fd9a6,
    emissiveIntensity: 1.05,
    roughness: 0.18,
  });
  const strobeMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x7fd9a6,
    emissiveIntensity: 1.15,
    roughness: 0.15,
  });

  const headlightCones: THREE.Mesh[] = [];
  const beamMat = isHero
    ? new THREE.MeshBasicMaterial({
        color: 0xfef3c7,
        alphaMap: textures.beamAlphaMap,
        transparent: true,
        opacity: 0.025,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
      })
    : null;

  for (const sx of [-1, 1]) {
    // Port (left, -x) warm red-amber wingtip nav light; Starboard (right, +x) cool #7FD9A6 teal nav light
    const navBlade = new THREE.Mesh(
      pool.navLightBladeGeo,
      sx < 0 ? portNavMat : stbdNavMat,
    );
    navBlade.position.set(sx * (W * 1.24), 0.72, -L * 0.44);
    detailParent.add(navBlade);

    const lampHousing = new THREE.Mesh(pool.lampHousingGeo, matteChassisMat);
    lampHousing.position.set(sx * (W * 0.28), 0.64, L * 0.68);
    lampHousing.rotation.y = sx * -0.18;
    detailParent.add(lampHousing);

    const lampLed = new THREE.Mesh(pool.lampLedGeo, headlightMat);
    lampLed.position.set(sx * (W * 0.28), 0.64, L * 0.78);
    lampLed.rotation.y = sx * -0.18;
    detailParent.add(lampLed);

    if (isHero && beamMat) {
      const coneGeo = new THREE.ConeGeometry(1.45, 11.5, 16, 1, true);
      coneGeo.translate(0, -5.75, 0);
      coneGeo.rotateX(-Math.PI / 2);
      const beam = new THREE.Mesh(coneGeo, beamMat);
      beam.position.set(sx * (W * 0.28), 0.64, L * 0.82);
      beam.rotation.y = sx * 0.04;
      beam.visible = false;
      beam.renderOrder = 5;
      bodyGroup.add(beam);
      headlightCones.push(beam);
    }
  }

  const tailBarMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xbe123c,
    emissiveIntensity: 0.68,
    roughness: 0.28,
  });
  const tailBar = new THREE.Mesh(pool.tailBarGeo, tailBarMat);
  tailBar.position.set(0, 0.84, -L * 0.88);
  detailParent.add(tailBar);

  const dorsalStrobe = new THREE.Mesh(pool.strobeBeaconGeo, strobeMat);
  dorsalStrobe.position.set(0, 1.21, -L * 0.34);
  detailParent.add(dorsalStrobe);

  let headlightSpot: THREE.SpotLight | undefined;
  let headlightTarget: THREE.Object3D | undefined;
  if (isHero && !isSoftwareGl) {
    headlightSpot = new THREE.SpotLight(0xcffafe, 0.0, 48, Math.PI / 5.2, 0.55, 1.4);
    headlightSpot.castShadow = false;
    headlightSpot.position.set(0, 1.0, L * 0.84);
    headlightTarget = new THREE.Object3D();
    headlightTarget.position.set(0, 0.1, 24);
    bodyGroup.add(headlightSpot);
    bodyGroup.add(headlightTarget);
    headlightSpot.target = headlightTarget;
  }

  // Swept nacelle fairings and nested heat vanes, fitted to the hull stations.
  const fairings:THREE.BufferGeometry[]=[], vents:THREE.BufferGeometry[]=[];

  for(const side of [-1,1]){
    const w=W*side;
    const guard=createBeveledShape([[.4*w,L*.36],[span*w*.89,L*(sweep+.19)],[span*w,L*sweep],[1.02*w,-L*.75],[.56*w,-L*.69]],.095,.018,.016,2);
    guard.translate(0,.83,0);guard.rotateZ(side*(char.archetype==='sail'?.38:.087));fairings.push(guard.index?guard.toNonIndexed():guard);
    for(let i=0;i<(prow ? 1 : 3);i++){
      const dx=side*i*.14;
      const vane=spine([[w*.47+dx,.92,.38*L],[w*.62+dx,1.14,-.17*L],[w*.84+dx,1.18+.13*i,-L*.55],[w*(.61+span*.29)+dx,.98+lift*(1-i*.35),L*(sweep*.55-.42)]],.29-i*.039,.5);
      fairings.push(vane.toNonIndexed());vane.dispose();
    }
    for(let j=0;j<8;j++){
      const z=-L*.32-j*.243;
      vents.push(spine([[side*.037,1.21,z],[side*.34,1.29,z-.14],[w*.46,1.17,z-.28]],.083,.8));
    }
  }
  const shield=new THREE.Mesh(fuse(fairings),isHero?matteChassisMat:hullMaterial);
  enableShadows(shield,castShadows,true);bodyGroup.add(shield); detailParent.add(new THREE.Mesh(fuse(vents),carbonMaterial));

  // 7. Sleek Ventral Vectoring Strakes & Flush Underside Repulsor Vents (ZERO toy A-arms or cube wheels!)
  const wheels: THREE.Object3D[] = [];
  const frontWheelSteerGroups: THREE.Group[] = [];
  const struts: THREE.Object3D[] = [];
  const thrusters: THREE.Mesh[] = [];

  const thrusterGlowMat = new THREE.MeshStandardMaterial({
    color: isHero ? 0x7fd9a6 : char.archetype === 'buggy' ? 0xf59e0b : accentColor,
    emissive: isHero ? 0x538568 : char.archetype === 'buggy' ? 0xea580c : accentColor,
    emissiveIntensity: 0.96,
    roughness: 0.2,
  });

  // 4 Flush Ventral Hover Vector-Fins + Underside Magnetic Repulsor Pads
  const finConfigs = [
    { pos: [-W * 0.72, 0.34, L * 0.26] as [number, number, number], side: -1 },
    { pos: [W * 0.72, 0.34, L * 0.26] as [number, number, number], side: 1 },
    { pos: [-W * 0.88, 0.34, -L * 0.48] as [number, number, number], side: -1 },
    { pos: [W * 0.88, 0.34, -L * 0.48] as [number, number, number], side: 1 },
  ];
  for (const cfg of finConfigs) {
    const vaneGroup = new THREE.Group();
    vaneGroup.position.set(cfg.pos[0]*track, cfg.pos[1]+.25*lift, cfg.pos[2]*1.18);
    vaneGroup.rotation.z=cfg.side*(lift-.8)*.36;
    if(cfg.pos[2]<0){
      const turbine=new THREE.Mesh(pool.thrusterPodGeo,hullMaterial);
      turbine.rotation.x=Math.PI/2;
      turbine.scale.set(track,2.7*track,Math.max(.68,lift));
      turbine.position.set(cfg.side*.21,.36,-L*.31);
      vaneGroup.add(turbine);
      const exhaust=new THREE.Mesh(pool.thrusterGlowRingGeo,thrusterGlowMat);
      exhaust.rotation.x=Math.PI/2;exhaust.position.set(cfg.side*.21,.36,-L*.31-.26*track);
      vaneGroup.add(exhaust);thrusters.push(exhaust);
    }
    bodyGroup.add(vaneGroup);

    const repulsorDisk = new THREE.Mesh(pool.thrusterPodGeo, matteChassisMat);
    repulsorDisk.scale.set(0.88, 0.7, 1.15);
    vaneGroup.add(repulsorDisk);

    const glowRing = new THREE.Mesh(pool.thrusterGlowRingGeo, thrusterGlowMat);
    glowRing.position.set(0, -0.06, 0);
    vaneGroup.add(glowRing);
    thrusters.push(glowRing);

    const aeroVane = new THREE.Mesh(pool.skidShoeGeo, carbonMaterial);
    aeroVane.position.set(cfg.side * 0.14, -0.02, 0);
    aeroVane.rotation.z = cfg.side * 0.25;
    vaneGroup.add(aeroVane);

    struts.push(vaneGroup);
  }

  // Dual centerline ventral repulsor apertures
  for (const bz of [-L * 0.32, L * 0.36]) {
    const bellyThruster = new THREE.Mesh(pool.thrusterGlowRingGeo, thrusterGlowMat);
    bellyThruster.scale.set(1.45, 1.45, 1.45);
    bellyThruster.position.set(0, 0.28, bz);
    bodyGroup.add(bellyThruster);
    thrusters.push(bellyThruster);
  }

  // Record aerospace metadata for automated v6.3 ship verification
  root.userData.shipSpec = {
    frame: char.archetype,
    lengthM: Number((archHalfLen * 2).toFixed(2)),
    techZones: 4,
    enginePods: podCount,
    facetedHull: false,
    toyElements: 0,
  };

  const {groups,crowns,wheels:rollingGear}=growOrgans(bodyGroup,W,L,textures,pool.shared?pool.organCache:undefined);

  const [sailFinGroup,acidExhaustGroup,synapseVeinsGroup,tendrilsGroup,holoGhostGroup,
    chromophoreGroup,repairCarapaceGroup,gravHaloGroup,whisperAntennaGroup]=groups;

  return {
    root,
    bodyGroup,
    wheels,rollingGear,
    frontWheelSteerGroups,
    struts,
    thrusters,
    shadowPlane,
    exhaustPlumes,
    glazing, crowns,
    hullMaterial,
    accentMaterial,
    sailFinGroup,
    acidExhaustGroup,
    synapseVeinsGroup,
    tendrilsGroup,
    holoGhostGroup,
    chromophoreGroup,
    repairCarapaceGroup,
    gravHaloGroup,
    whisperAntennaGroup,
    baseColor,
    heroHeadGroup,
    steeringWheelGroup,
    headlightCones: headlightCones.length > 0 ? headlightCones : undefined,
    headlightSpot,
    headlightTarget,
    lod,
    nozzleMaterial: nozzleMat,
    fluxCoreMaterial: fluxCoreMat,
  };
}

export function createGhostTelemetryMesh(): THREE.Group {
  const ghostGroup = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x4a7fb5,
    emissive: 0x4a7fb5,
    emissiveIntensity: 0.42,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x7fd9a6,
    transparent: true,
    opacity: 0.32,
    wireframe: true,
    depthWrite: false,
  });

  const ghostHullGeo = createAerospaceLoftGeometry(
    [
      { z: -3.7, halfW: 0.78, topY: 0.92, botY: 0.36, chineY: 0.62 },
      { z: -2.0, halfW: 1.48, topY: 1.06, botY: 0.34, chineY: 0.64 },
      { z: 0.4, halfW: 1.22, topY: 1.12, botY: 0.34, chineY: 0.66 },
      { z: 2.5, halfW: 0.54, topY: 0.92, botY: 0.42, chineY: 0.64 },
      { z: 3.9, halfW: 0.04, topY: 0.68, botY: 0.56, chineY: 0.62 },
    ],
    18,
  );
  const body = new THREE.Mesh(ghostHullGeo, shellMat);
  ghostGroup.add(body);

  const canopy = new THREE.Mesh(createAerospaceCanopyGeometry(2.5, 0.42, 0.42), shellMat);
  canopy.position.set(0, 0.94, 0.72);
  ghostGroup.add(canopy);

  const wire = new THREE.Mesh(ghostHullGeo, wireMat);
  wire.scale.set(1.02, 1.04, 1.01);
  ghostGroup.add(wire);

  return ghostGroup;
}

type MutationVisualGroupKey =
  | 'sailFinGroup'
  | 'acidExhaustGroup'
  | 'synapseVeinsGroup'
  | 'tendrilsGroup'
  | 'holoGhostGroup'
  | 'chromophoreGroup'
  | 'repairCarapaceGroup'
  | 'gravHaloGroup'
  | 'whisperAntennaGroup';

const MUTATION_ORGAN_PAIRS: Record<MutationId, [MutationVisualGroupKey, MutationVisualGroupKey]> = {
  sail_fins: ['sailFinGroup', 'chromophoreGroup'],
  acid_exhaust: ['acidExhaustGroup', 'repairCarapaceGroup'],
  synapse: ['synapseVeinsGroup', 'whisperAntennaGroup'],
  sticky_core: ['tendrilsGroup', 'repairCarapaceGroup'],
  holo_decoy: ['holoGhostGroup', 'sailFinGroup'],
  chromophore: ['chromophoreGroup', 'gravHaloGroup'],
  self_repair: ['repairCarapaceGroup', 'tendrilsGroup'],
  grav_inversion: ['gravHaloGroup', 'sailFinGroup'],
  metal_whisper: ['whisperAntennaGroup', 'chromophoreGroup'],
  panel_molt: ['chromophoreGroup', 'tendrilsGroup'],
  core_overheat: ['acidExhaustGroup', 'synapseVeinsGroup'],
  steering_spasm: ['tendrilsGroup', 'holoGhostGroup'],
  short_circuit: ['synapseVeinsGroup', 'gravHaloGroup'],
};

const activeGrowth: Record<MutationVisualGroupKey, number> = {
    sailFinGroup: 0,
    acidExhaustGroup: 0,
    synapseVeinsGroup: 0,
    tendrilsGroup: 0,
    holoGhostGroup: 0,
    chromophoreGroup: 0,
    repairCarapaceGroup: 0,
    gravHaloGroup: 0,
    whisperAntennaGroup: 0,
  };
const groupKeys: MutationVisualGroupKey[] = [
    'sailFinGroup',
    'acidExhaustGroup',
    'synapseVeinsGroup',
    'tendrilsGroup',
    'holoGhostGroup',
    'chromophoreGroup',
    'repairCarapaceGroup',
    'gravHaloGroup',
    'whisperAntennaGroup',
  ];
const _mutMeasureBox = new THREE.Box3();
const _mutMeasureSize = new THREE.Vector3();

function getMutationBaseMaxExtent(grp: THREE.Group): number {
  if (typeof grp.userData.v64BaseMaxExtent === 'number' && grp.userData.v64BaseMaxExtent > 0.01) {
    return grp.userData.v64BaseMaxExtent;
  }
  const prevVis = grp.visible;
  const prevScaleX = grp.scale.x;
  const prevScaleY = grp.scale.y;
  const prevScaleZ = grp.scale.z;
  grp.visible = true;
  grp.scale.set(1, 1, 1);
  grp.updateMatrixWorld(true);
  _mutMeasureBox.setFromObject(grp);
  let maxExt = 1.0;
  if (!_mutMeasureBox.isEmpty()) {
    _mutMeasureBox.getSize(_mutMeasureSize);
    maxExt = Math.max(0.25, _mutMeasureSize.x, _mutMeasureSize.y, _mutMeasureSize.z);
  }
  grp.scale.set(prevScaleX, prevScaleY, prevScaleZ);
  grp.visible = prevVis;
  grp.userData.v64BaseMaxExtent = maxExt;
  return maxExt;
}

export function measureVehicleMutationSpanRatio(rig: VehicleVisualRig): {
  hullLengthM: number;
  minRatio: number;
  modules: Array<{ key: MutationVisualGroupKey; spanM: number; ratio: number }>;
} {
  const hullLengthM =
    typeof rig.root.userData?.shipSpec?.lengthM === 'number' && rig.root.userData.shipSpec.lengthM > 1
      ? rig.root.userData.shipSpec.lengthM
      : 8.1;
  const keys: MutationVisualGroupKey[] = [
    'sailFinGroup',
    'acidExhaustGroup',
    'synapseVeinsGroup',
    'tendrilsGroup',
    'holoGhostGroup',
    'chromophoreGroup',
    'repairCarapaceGroup',
    'gravHaloGroup',
    'whisperAntennaGroup',
  ];
  const modules: Array<{ key: MutationVisualGroupKey; spanM: number; ratio: number }> = [];
  let minRatio = Infinity;
  for (const key of keys) {
    const grp = rig[key];
    if (!grp.visible) continue;
    const baseExt = getMutationBaseMaxExtent(grp);
    const spanM = baseExt * grp.scale.x;
    const ratio = spanM / hullLengthM;
    modules.push({ key, spanM: Number(spanM.toFixed(2)), ratio: Number(ratio.toFixed(3)) });
    if (ratio < minRatio) minRatio = ratio;
  }
  return {
    hullLengthM,
    minRatio: Number((minRatio === Infinity ? 0 : minRatio).toFixed(3)),
    modules,
  };
}

export function applyMutationVisualsToRig(
  rig: VehicleVisualRig,
  mutations: MutationId[],
  timeSec: number,
  speedRatio = 0.5,
  surgeActive = false,
  mutGrowthById?: Partial<Record<MutationId, number>>,
): void {
  for(let i=0;i<crownIds.length;i++) rig.crowns[crownIds[i]].visible=false;
  for(let i=0;i<groupKeys.length;i++)activeGrowth[groupKeys[i]]=0;
  for (let i = 0; i < mutations.length; i++) {
    const id = mutations[i];
    const pair = MUTATION_ORGAN_PAIRS[id];
    if (!pair) continue;
    const rawG = mutGrowthById?.[id] ?? 1.0;
    const t = Math.max(0.08, Math.min(1.0, rawG));
    // Smooth overshoot pop-in over 1.0 s growth anim (MUT_MODULES = 2)
    const inv = 1 - t;
    const eased = Math.max(0.15, 1 + 2.1 * Math.pow(inv, 3) * -1 + 1.2 * Math.pow(inv, 2) * (t > 0.35 ? 1 : -1));
    const clampedGrowth = t >= 0.999 ? 1.0 : Math.min(1.16, Math.max(0.45, eased));
    const crown=rig.crowns[id];
    crown.visible=true;
    if(id==='sticky_core') crown.scale.setScalar(.36+.64*t*t*(3-2*t));
    else crown.scale.set(.91+.09*t, (.36+.64*t*t*(3-2*t))*(1+.038*Math.sin(timeSec*3+i)), .86+.14*t);
    activeGrowth[pair[0]] = Math.max(activeGrowth[pair[0]], clampedGrowth);
    activeGrowth[pair[1]] = Math.max(activeGrowth[pair[1]], clampedGrowth);
  }

  let wheelCount=0;
  for(let i=0;i<rig.rollingGear.length;i++){
    const wheel=rig.rollingGear[i];
    if(wheel.parent?.visible)rig.wheels[wheelCount++]=wheel;
  }
  rig.wheels.length=wheelCount;
  for(let i=0;i<rig.glazing.length;i++)rig.glazing[i].visible=!rig.crowns.panel_molt.visible;
  const clampedSpd=Math.min(1.4,Math.max(0,speedRatio));
  for(let i=0;i<groupKeys.length;i++){
    const key=groupKeys[i], grp=rig[key], g=activeGrowth[key];
    grp.visible=g>0;
    if(!grp.visible)continue;
    const pulse=Math.sin(timeSec*(2.2+i*.24)+i);
    const rise=g*(1+.035*pulse);
    grp.scale.set(2*(.91+.09*g),2*rise,2*(.82+.18*g));
    grp.position.y=.78*(1-rise);
    grp.rotation.x=(key==='tendrilsGroup'?.046:.012)*pulse*(.5+clampedSpd);
    (grp.children[1] as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>).material.emissiveIntensity=.58+.13*Math.sin(timeSec*3)+clampedSpd*.18;
  }
  rig.hullMaterial.color.copy(rig.baseColor);
  const surgeBoost = surgeActive ? 0.58 : 0;
  const plumeScaleZ = 0.45 + Math.min(1.6, clampedSpd * 1.4) + surgeBoost + Math.sin(timeSec * 28) * 0.1;
  for (let pi = 0; pi < rig.exhaustPlumes.length; pi++) {
    rig.exhaustPlumes[pi].scale.set(1, plumeScaleZ, 1);
    rig.exhaustPlumes[pi].position.z=-1.6-.575*plumeScaleZ;
  }
  if (rig.nozzleMaterial) {
    rig.nozzleMaterial.emissiveIntensity = 0.1 + clampedSpd * 0.68 + (surgeActive ? 0.42 : 0);
  }
  if (rig.fluxCoreMaterial) {
    rig.fluxCoreMaterial.emissiveIntensity =
      0.72 + clampedSpd * 0.78 + (surgeActive ? 0.35 : 0) + Math.sin(timeSec * 8) * 0.12;
  }
}
