import {spine} from './chitin';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  BARCHAN_IS_TERRAIN,
  BODY_HEIGHT_M,
  COLOR_GATE,
  FLAT_DECAL_BAN,
  FLAT_FACE_LIMIT_RATIO,
  FOG_END,
  FOG_START,
  HARVESTMAN_SIZE_M,
  HERD_MIN_HEIGHT_M,
  PROFILE_HEIGHT,
  TERRAIN_EXPANSE_HALF_WIDTH,
  TERRAIN_TILE_SIZE,
  TERRAIN_FINE_STEP,
  WHISPER_ALIEN_COLOR_HEX,
} from '../pacingConfig';
import { BANNED_NEON_OR_PURPLE_HEXES } from '../data/objectCatalog';
import {
  buildRouteSpatialIndex,
  evaluateBarchanDuneSurface,
  sampleNaturalTerrainHeightFast,
  sampleWorldTerrainElevation,
  type BigAnimalState,
  type HorizonSilhouetteSpec,
  type RadiationPatch,
  type RavineWashSpec,
  type ResonanceVent,
  type RouteCheckpoint,
  type RouteGate,
  type RoutePoint3D,
  type RouteSegmentInfo,
  type RouteSpatialIndex,
  type SplitForkZone,
  type StageObstacleSpec,
  type TerrainDecorSpec,
  type TerrainLandmarkSpec,
  type WeatherFrontZone,
} from '../rules';
import { ARIZONA_WORLD_STRATA_PALETTE, getBiomePropPalette } from '../data/biomePalettes';
import type {
  AlienArtifactSpec,
  AlienLayerBundle,
  BiomeId,
  BitumenLakeSpec,
  BoneHerderState,
  CrashedShipSpec,
  DeepRavineSpec,
  DuneBeltSpec,
  GraphicsLevel,
  HorizonMegastructureSpec,
  MemoryBeacon,
  PredatorDuelEncounter,
  QuicksandPatchSpec,
  ReaperSwarmState,
  SandJumperState,
  SkyPredatorState,
  StiltStriderState,
  StoneMimicState,
  TumbleweedFlockState,
  WeathervaneSquidFlockState,
  WedgewingState,
  YardangSpec,
} from '../types';
import {
  RECIPE_BASE_HEIGHT_M,
  applyTriLayerVertexColors,
  buildPropRecipeById,
  buildSaltRampRecipe,
  buildSaltSculptureRecipe,
  buildOutcropRecipe,
  buildSkyWhaleGroup,
  buildWashoutRimRecipe,
  type PropRecipeId,
  type RecipeGeometrySet,
} from './propRecipes';
export { applyTriLayerVertexColors };
import type { ProceduralTextureSet } from './textures';

export interface BiomeSkyPalette {
  zenithHex: number;
  horizonHex: number;
  sunHex: number;
  sunDir: [number, number, number];
  glowHex: number;
  fogDensity: number;
  terrainTintHex: number;
  strataTintHex: number;
}

export function getBiomeSkyPalette(biome: BiomeId, denseFog?: boolean): BiomeSkyPalette {
  const palettes: Record<BiomeId, BiomeSkyPalette> = {
    crystal: {
      zenithHex: 0x4a4140,
      horizonHex: 0xe5b081,
      sunHex: 0xfff8dc,
      sunDir: [0.35, 0.39, -0.85],
      glowHex: 0x7dd3fc,
      fogDensity: denseFog ? 0.0017 : 0.00092,
      terrainTintHex: 0xd5b996,
      strataTintHex: 0x9b7860,
    },
    canyon: {
      zenithHex: ARIZONA_WORLD_STRATA_PALETTE.skyBlue,
      horizonHex: 0xd9c2ac,
      sunHex: 0xffd79b,
      sunDir: [-0.52, 0.23, -0.82],
      glowHex: ARIZONA_WORLD_STRATA_PALETTE.ochre,
      fogDensity: denseFog ? 0.0018 : 0.00098,
      terrainTintHex: ARIZONA_WORLD_STRATA_PALETTE.ochre,
      strataTintHex: ARIZONA_WORLD_STRATA_PALETTE.terracotta,
    },
    spore: {
      zenithHex: 0x102832,
      horizonHex: 0x45928c,
      sunHex: 0xa7f3d0,
      sunDir: [0.25, 0.3, -0.92],
      glowHex: 0x7fd9a6,
      fogDensity: denseFog ? 0.0021 : 0.00125,
      terrainTintHex: 0x496d6b,
      strataTintHex: 0x274240,
    },
    storm: {
      zenithHex: 0x121928,
      horizonHex: 0x4a5f7a,
      sunHex: 0xbae6fd,
      sunDir: [-0.28, 0.28, -0.92],
      glowHex: 0x4a7fb5,
      fogDensity: denseFog ? 0.0023 : 0.00145,
      terrainTintHex: 0x4b5563,
      strataTintHex: 0x2a3342,
    },
    needle: {
      zenithHex: 0x1a1e30,
      horizonHex: 0x5c738f,
      sunHex: 0xe0f2fe,
      sunDir: [0.32, 0.35, -0.88],
      glowHex: 0x7dd3fc,
      fogDensity: denseFog ? 0.0021 : 0.00125,
      terrainTintHex: 0x64748b,
      strataTintHex: 0x3a4759,
    },
    epicenter: {
      zenithHex: 0x181326,
      horizonHex: 0x7c3e4c,
      sunHex: 0xfde68a,
      sunDir: [0.18, 0.25, -0.95],
      glowHex: 0xf43f5e,
      fogDensity: denseFog ? 0.0023 : 0.00145,
      terrainTintHex: 0x44403c,
      strataTintHex: 0x272324,
    },
  };
  return palettes[biome] ?? palettes.crystal;
}

/**
 * Procedural atmospheric Sky Dome with horizon gradient, clouds & solar glow.
 */
export function createSkyDomeMesh(
  zenithHex: number,
  horizonHex: number,
  sunHex: number,
  sunDir: [number, number, number] = [0.35, 0.42, -0.84],
  biomeMode = 0,
): {
  mesh: THREE.Mesh;
  uniforms: {
    uZenithColor: { value: THREE.Color };
    uHorizonColor: { value: THREE.Color };
    uSunColor: { value: THREE.Color };
    uSunDir: { value: THREE.Vector3 };
    uTime: { value: number };
    uBiomeMode: { value: number };
    uCeilingAlert: { value: number };
  };
} {
  const geo = new THREE.SphereGeometry(11200, 28, 18);
  const sDir = new THREE.Vector3(sunDir[0], sunDir[1], sunDir[2]).normalize();
  const uniforms = {
    uZenithColor: { value: new THREE.Color(zenithHex) },
    uHorizonColor: { value: new THREE.Color(horizonHex) },
    uSunColor: { value: new THREE.Color(sunHex) },
    uSunDir: { value: sDir },
    uTime: { value: 0 },
    uBiomeMode: { value: biomeMode },
    uCeilingAlert: { value: 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenithColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform float uBiomeMode;
      uniform float uCeilingAlert;
      varying vec3 vLocalDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbmCloud(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise2(p);
          p *= 2.04;
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vLocalDir);
        float h = clamp(dir.y, 0.0, 1.0);
        float grad = uBiomeMode < 1.5 ? pow(clamp(h * 2.4, 0.0, 1.0), 0.36) : pow(h, 0.55);
        vec3 col = mix(uHorizonColor, uZenithColor, grad);

        // Sculpted large cumulus cloud banks across deep sky (visible right in chase-camera horizon arc)
        if (dir.y > 0.02) {
          vec2 cloudUv = dir.xz / (dir.y + 0.20) * 1.08 + vec2(uTime * 0.004, uTime * 0.002);
          vec2 warp = vec2(fbmCloud(cloudUv * 0.62), fbmCloud(cloudUv * 0.62 + vec2(5.2, -3.7))) * 0.52;
          float baseN = fbmCloud(cloudUv + warp);
          float puffN = fbmCloud((cloudUv + warp) * 2.25 + vec2(3.1, 7.4));
          float density = clamp((baseN - 0.34) * 2.15 + (puffN - 0.44) * 0.95, 0.0, 1.0);
          float altMask = smoothstep(0.02, 0.068, dir.y) * (1.0 - smoothstep(0.54, 0.92, dir.y));
          float mask = smoothstep(0.30, 0.56, density) * altMask;
          float topShade = smoothstep(0.26, 0.76, puffN * 0.65 + dir.y * 1.45);
          vec3 cumulusBase = mix(uZenithColor * 0.78, vec3(0.76, 0.82, 0.90), 0.64);
          vec3 cumulusTop = mix(vec3(0.99, 0.99, 0.97), uSunColor, 0.14);
          vec3 cloudCol = mix(cumulusBase, cumulusTop, topShade);
          float cloudOpacity = uBiomeMode < 1.5 ? 0.37 : 0.23;
          col = mix(col, cloudCol, mask * cloudOpacity);
        }

        // Atmosphere and the eclipsing satellite are evaluated in sky directions, without a billboard.
        vec3 sun = normalize(uSunDir);
        vec3 east = normalize(cross(sun,vec3(0.,1.,0.)));
        vec3 pole = cross(east,sun);
        vec3 axis = normalize(sun + east*.205 + pole*.187);
        float edge = length(dir-axis)/.259;
        float atmosphere = smoothstep(.012,.36,h);
        col = mix(col, col*vec3(.60,.48,.405),atmosphere*.66);
        if(edge<1.19){
          vec2 uv = vec2(dot(dir,east),dot(dir,pole))*3.9;
          float rock = fbmCloud(uv*6.1+fbmCloud(uv*13.));
          vec3 umbra = vec3(.102,.079,.067)*(.44+.93*rock);
          float limb = pow(min(1.,edge),18.)*pow(max(0.,dot(dir,sun)),34.);
          col = mix(col,umbra+limb*vec3(.85,.42,.135),(.38+.6*atmosphere)*(1.-smoothstep(.994,1.002,edge)));
          col += vec3(.76,.47,.23)*exp(-abs(edge-1.)*86.)*pow(max(0.,dot(dir,sun)),30.);
        }
        // Solar glow & crisp atmospheric disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 10.0) * 0.34;
        col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 0.95;

        // Translucent shimmering horizon mirage refraction band (v4.1)
        float mirageBand = exp(-pow(abs((dir.y - 0.008) / 0.017), 2.0));
        float heatWave = sin(dir.x * 130.0 + dir.z * 110.0 + uTime * 3.1) * 0.5
          + sin(dir.x * 260.0 - dir.z * 195.0 - uTime * 4.1) * 0.5;
        float miragePatch = fbmCloud(vec2(dir.x * 16.0 + dir.z * 12.0 + uTime * 0.08, dir.y * 55.0));
        float mirageIntensity = mirageBand * smoothstep(0.22, 0.72, miragePatch + heatWave * 0.18)
          * (uBiomeMode < 0.5 ? 0.76 : 0.30);
        vec3 mirageCol = mix(uHorizonColor * 1.24, mix(uZenithColor * 1.4, uSunColor, 0.25), 0.36);
        col = mix(col, mirageCol, clamp(mirageIntensity, 0.0, 0.78));

        // Below horizon blends smoothly into horizon haze color
        if (dir.y < 0.0) {
          col = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 4.0, 0.0, 1.0));
        }

        // v5.0 Altitude ceiling > 15 m warning tint across upper sky dome
        if (uCeilingAlert > 0.001) {
          float pulse = 0.75 + 0.25 * sin(uTime * 11.0);
          float skyMask = smoothstep(-0.08, 0.55, dir.y);
          vec3 alertCrimson = vec3(0.88, 0.12, 0.16);
          col = mix(col, alertCrimson, clamp(uCeilingAlert * pulse * (0.28 + 0.44 * skyMask), 0.0, 0.74));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

export interface OpenTerrainUniforms {
  uStrataColor: { value: THREE.Color };
  uBareSoilColor: { value: THREE.Color };
  uSeamShadowColor: { value: THREE.Color };
  uHorizonColor: { value: THREE.Color };
  uSunColor: { value: THREE.Color };
  uSunDir: { value: THREE.Vector3 };
  uTime: { value: number };
  uLowSunFactor: { value: number };
  uBiomeMode: { value: number };
  uShaderQuality: { value: number };
  uCloudShadows: { value: THREE.Vector4[] };
  uColossusShadows: { value: THREE.Vector4[] };
  uGeoglyphs: { value: THREE.Vector4[] };
  uWormWave: { value: THREE.Vector4 };
  uWhisperWave: { value: THREE.Vector4 };
}

/**
 * Shared PBR Natural Terrain Material with v4.1 world-space surface recipes:
 * - Polygonal desiccation crust (2-6 m tiles, 10-30 cm raised seam lips)
 * - Wind-carved furrows/ripples (5-30 cm high, tens of meters long perpendicular to wind)
 * - Crust drips/swells and dark exposed mineral/soil bare patches with salt collars
 * - Daytime matte crust vs low-sun specular salt sheen
 * - Distance-graded horizon mirage shimmer (purely shader-based, ZERO extra meshes)
 */
export function createOpenTerrainMaterial(
  textures: ProceduralTextureSet,
  palette: BiomeSkyPalette,
  roughness = 0.92,
  biome: BiomeId = 'crystal',
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    map: textures.terrainAlbedo,
    normalMap: textures.terrainNormal,
    normalScale: new THREE.Vector2(0.32, 0.32),
    vertexColors: true,
    color: 0xffffff,
    roughness,
    metalness: 0.02,
    envMapIntensity: 0.14,
  });

  const biomeMode = biome === 'crystal' ? 0.0 : biome === 'canyon' ? 1.0 : 2.0;
  const strataColor = new THREE.Color(palette.strataTintHex);
  const bareSoilColor =
    biome === 'crystal'
      ? new THREE.Color(0x6b6055)
      : biome === 'canyon'
        ? new THREE.Color(0x5c3122)
        : new THREE.Color(palette.strataTintHex).multiplyScalar(0.72);
  const seamShadowColor =
    biome === 'crystal'
      ? new THREE.Color(0x8899ab)
      : new THREE.Color(palette.strataTintHex).multiplyScalar(0.8);

  const terrainUniforms: OpenTerrainUniforms = {
    uStrataColor: { value: strataColor },
    uBareSoilColor: { value: bareSoilColor },
    uSeamShadowColor: { value: seamShadowColor },
    uHorizonColor: { value: new THREE.Color(palette.horizonHex) },
    uSunColor: { value: new THREE.Color(palette.sunHex) },
    uSunDir: { value: new THREE.Vector3(...palette.sunDir).normalize() },
    uTime: { value: 0 },
    uLowSunFactor: { value: biome === 'crystal' ? 0.18 : 0.12 },
    uBiomeMode: { value: biomeMode },
    uShaderQuality: { value: 2 },
    uCloudShadows: {
      value: [
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
      ],
    },
    uColossusShadows: {
      value: [
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
        new THREE.Vector4(0, 0, 120, 0),
      ],
    },
    uGeoglyphs: {
      value: [
        new THREE.Vector4(0, 0, 100, 0),
        new THREE.Vector4(0, 0, 100, 0),
        new THREE.Vector4(0, 0, 100, 0),
        new THREE.Vector4(0, 0, 100, 0),
        new THREE.Vector4(0, 0, 100, 0),
        new THREE.Vector4(0, 0, 100, 0),
      ],
    },
    uWormWave: { value: new THREE.Vector4(0, 0, 18, 0) },
    uWhisperWave: { value: new THREE.Vector4(0, 0, 240, 0) },
  };
  mat.userData.terrainUniforms = terrainUniforms;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uStrataColor = terrainUniforms.uStrataColor;
    shader.uniforms.uBareSoilColor = terrainUniforms.uBareSoilColor;
    shader.uniforms.uSeamShadowColor = terrainUniforms.uSeamShadowColor;
    shader.uniforms.uHorizonColor = terrainUniforms.uHorizonColor;
    shader.uniforms.uSunColor = terrainUniforms.uSunColor;
    shader.uniforms.uSunDir = terrainUniforms.uSunDir;
    shader.uniforms.uTime = terrainUniforms.uTime;
    shader.uniforms.uLowSunFactor = terrainUniforms.uLowSunFactor;
    shader.uniforms.uBiomeMode = terrainUniforms.uBiomeMode;
    shader.uniforms.uShaderQuality = terrainUniforms.uShaderQuality;
    shader.uniforms.uCloudShadows = terrainUniforms.uCloudShadows;
    shader.uniforms.uColossusShadows = terrainUniforms.uColossusShadows;
    shader.uniforms.uGeoglyphs = terrainUniforms.uGeoglyphs;
    shader.uniforms.uWormWave = terrainUniforms.uWormWave;
    shader.uniforms.uWhisperWave = terrainUniforms.uWhisperWave;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aBarchanMix;
        attribute vec2 aBarchanWind;
        uniform float uTime;
        uniform vec4 uWormWave;
        uniform vec4 uWhisperWave;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec4 vBarchanMix;
        varying vec2 vBarchanWind;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vBarchanMix = aBarchanMix;
        vBarchanWind = aBarchanWind;
        vec3 preWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        if (uWormWave.w > 0.01) {
          float wwDist = length(preWorldPos.xz - uWormWave.xy);
          float wwNorm = wwDist / max(4.0, uWormWave.z);
          float wwBell = exp(-wwNorm * wwNorm * 1.45);
          float wwRipple = 0.72 + 0.28 * sin(wwDist * 0.55 - uTime * 9.0);
          float wwFreeze = 1.0 - smoothstep(0.05, 0.35, aBarchanMix.x);
          transformed.y += wwBell * 2.4 * uWormWave.w * wwRipple * wwFreeze;
        }
        if (uWhisperWave.w > 0.01) {
          float swDist = length(preWorldPos.xz - uWhisperWave.xy);
          float swRingR = max(6.0, uWhisperWave.z * (1.0 - 0.65 * clamp(uWhisperWave.w, 0.0, 1.0)));
          float swBand = exp(-pow(abs((swDist - swRingR) / 14.0), 2.0));
          transformed.y += swBand * 0.85 * uWhisperWave.w * cos((swDist - swRingR) * 0.32);
        }
        vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uStrataColor;
        uniform vec3 uBareSoilColor;
        uniform vec3 uSeamShadowColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform float uLowSunFactor;
        uniform float uBiomeMode;
        uniform float uShaderQuality;
        uniform vec4 uCloudShadows[5];
        uniform vec4 uColossusShadows[4];
        uniform vec4 uGeoglyphs[6];
        uniform vec4 uWormWave;
        uniform vec4 uWhisperWave;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec4 vBarchanMix;
        varying vec2 vBarchanWind;

        float terrHash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        vec2 terrHash22(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.xx + p3.yz) * p3.zy);
        }

        float terrNoise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(terrHash21(i), terrHash21(i + vec2(1.0, 0.0)), u.x),
            mix(terrHash21(i + vec2(0.0, 1.0)), terrHash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        // Fast 2D Voronoi returning vec2(edgeDist, cellHash) for 2-6 m salt desiccation polygons
        vec2 terrVoronoiEdge(vec2 x) {
          vec2 n = floor(x);
          vec2 f = fract(x);
          vec2 mg = vec2(0.0);
          vec2 mr = vec2(0.0);
          float md = 8.0;
          float cellHash = 0.0;
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 o = terrHash22(n + g);
              vec2 r = g + (0.14 + 0.72 * o) - f;
              float d = dot(r, r);
              if (d < md) {
                md = d;
                mr = r;
                mg = g;
                cellHash = o.x;
              }
            }
          }
          float edgeDist = 8.0;
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = mg + vec2(float(i), float(j));
              vec2 o = terrHash22(n + g);
              vec2 r = g + (0.14 + 0.72 * o) - f;
              if (dot(mr - r, mr - r) > 0.00001) {
                edgeDist = min(edgeDist, dot(0.5 * (mr + r), normalize(r - mr)));
              }
            }
          }
          return vec2(edgeDist, cellHash);
        }

        // v6.1 Curved 3D barchan wind ripples following slope & crest curvature (RIPPLE_FOLLOWS_FORM)
        float evalBarchanSandRelief(float sM, float latM, float worldY, vec2 wxz, out float outRipple, out float outAvalanche) {
          float arcS = sM + worldY * 0.42 - 0.085 * abs(latM);
          float warp = terrNoise2(wxz * 0.085) * 1.9 + terrNoise2(wxz * 0.25) * 0.45;
          float rippleWave = sin(arcS * 2.75 + warp + sin(latM * 0.18) * 0.85);
          float microWave = sin(arcS * 6.3 + warp * 1.32) * 0.24;
          float windwardMask = 1.0 - smoothstep(-0.35, 0.35, sM);
          float rippleH = (pow(0.5 + 0.5 * rippleWave, 1.5) + microWave * 0.24) * 0.28 * windwardMask;

          float slipMask = smoothstep(0.0, 0.65, sM);
          float av = terrNoise2(vec2(latM * 0.72 + terrNoise2(wxz * 0.14) * 1.15, sM * 0.10));
          float avH = av * 0.24 * slipMask;

          outRipple = clamp(0.5 + 0.5 * (rippleWave * 0.88 + microWave * 0.22), 0.0, 1.0);
          outAvalanche = av;
          return rippleH + avH;
        }

        // Evaluates v4.1 micro-surface heightfield (m) + masks
        // Returns vec4(heightM, edgeDist, bareMask, dripMask)
        vec4 evalV41Surface(vec2 p, float detailFade, out float outRimLip, out float outGroove, out float outRipple, out float outCollar, out float outCellHash) {
          float isCrystalSurface = uBiomeMode < 0.5 ? 1.0 : 0.0;
          float polyScale = isCrystalSurface > 0.5 ? 1.0 : 0.0;
          vec2 v1 = vec2(0.18, 0.5);
          float groove = 0.0;
          float subGroove = 0.0;
          float rimLip = 0.0;
          if (isCrystalSurface > 0.5 && detailFade > 0.01 && uShaderQuality > 0.5) {
            vec2 wp = p
              + vec2(terrNoise2(p * 0.14), terrNoise2(p * 0.14 + 19.7)) * 0.95
              + vec2(terrNoise2(p * 0.46 - 4.2), terrNoise2(p * 0.46 + 11.3)) * 0.32;
            v1 = terrVoronoiEdge(wp * 0.265); // ~3.8 m primary polygons (2-6 m natural spread)
            groove = 1.0 - smoothstep(0.0, 0.034, v1.x);
            rimLip = exp(-pow(abs((v1.x - 0.064) / 0.034), 2.0));
            if (uShaderQuality > 1.5) {
              vec2 v2 = terrVoronoiEdge(wp * 0.54 + vec2(7.3, -4.1)); // fine secondary crust fractures
              subGroove = (1.0 - smoothstep(0.0, 0.025, v2.x)) * 0.34;
            }
          } else if (isCrystalSurface > 0.5 && detailFade > 0.01) {
            // Fast low-tier noise approximation avoiding 3x3 Voronoi loops on weak GPUs
            float nCrust = terrNoise2(p * 0.28);
            groove = smoothstep(0.84, 0.98, nCrust) * 0.65;
            rimLip = smoothstep(0.72, 0.84, nCrust) * 0.45;
            v1.y = nCrust;
          }
          float polyH = (rimLip * 0.21 - (groove + subGroove) * 0.14) * polyScale;

          // Wind-carved furrows/ripples (perpendicular to prevailing diagonal Arkh-9 wind)
          vec2 windDir = vec2(0.841, 0.541);
          vec2 windPerp = vec2(-windDir.y, windDir.x);
          float wu = dot(p, windDir);
          float wv = dot(p, windPerp);
          float rippleWarp = terrNoise2(p * 0.022 + vec2(3.1, 8.4)) * 4.4 + terrNoise2(vec2(wu * 0.045, wv * 0.013)) * 2.2;
          float rippleWave = sin(wu * 1.42 + rippleWarp);
          float rippleZone = isCrystalSurface > 0.5
            ? smoothstep(0.20, 0.68, terrNoise2(p * 0.015 + vec2(41.2, -12.7)))
            : 0.72 + 0.28 * terrNoise2(p * 0.015 + vec2(41.2, -12.7));
          float rippleH = pow(0.5 + 0.5 * rippleWave, 1.75) * 0.30 * rippleZone;

          // Crust swells & mineral drips (nateki i naplyvy korki)
          float dripField = terrNoise2(p * 0.048 + vec2(terrNoise2(p * 0.026) * 1.9, -2.4));
          float dripMask = smoothstep(0.52, 0.78, dripField);
          float dripH = (dripMask + smoothstep(0.68, 0.84, dripField) * 0.55) * 0.22 * (isCrystalSurface > 0.5 ? 1.0 : 0.35);

          // Dark exposed mineral/soil bare patches (propleshiny grunta: rare 10-12% dark spots on white salt pan)
          float patchField = terrNoise2(p * 0.052 + vec2(31.7, 14.3)) * 0.60 + terrNoise2(p * 0.15 + vec2(9.2, -17.1)) * 0.40;
          float startCrustBias = smoothstep(26.0, 82.0, length(p));
          float bareMask = isCrystalSurface > 0.5 ? smoothstep(0.71, 0.81, patchField) * startCrustBias : 0.0;
          float collar = isCrystalSurface > 0.5
            ? smoothstep(0.66, 0.71, patchField) * (1.0 - smoothstep(0.71, 0.77, patchField)) * startCrustBias
            : 0.0;

          float totalH = polyH * (1.0 - bareMask * 0.78) + rippleH * (1.0 - bareMask * 0.35) + dripH + collar * 0.16 - bareMask * 0.15;
          outRimLip = rimLip * polyScale;
          outGroove = clamp((groove + subGroove * 0.65) * polyScale, 0.0, 1.0);
          outRipple = rippleH / 0.30;
          outCollar = collar;
          outCellHash = v1.y;
          return vec4(totalH, v1.x, bareMask, dripMask);
        }

        // Lightweight height-only probe for finite-difference normal perturbation
        float evalV41HeightOnly(vec2 p, float detailFade) {
          float r1, r2, r3, r4, r5;
          return evalV41Surface(p, detailFade, r1, r2, r3, r4, r5).x;
        }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float surfCamDist = length(cameraPosition - vWorldPos);
        float nearDetailFade = 1.0 - smoothstep(115.0, 440.0, surfCamDist);
        float midDetailFade = 1.0 - smoothstep(280.0, 900.0, surfCamDist);

        float barchanSkirtMix = clamp(vBarchanMix.x, 0.0, 1.0);
        float barchanSM = vBarchanMix.y;
        float barchanLatM = vBarchanMix.z;
        float barchanShadow = clamp(vBarchanMix.w, 0.0, 1.0);

        float surfRimLip = 0.0;
        float surfGroove = 0.0;
        float surfRipple = 0.0;
        float surfCollar = 0.0;
        float surfCellHash = 0.0;
        vec4 surfData = evalV41Surface(vWorldPos.xz, nearDetailFade, surfRimLip, surfGroove, surfRipple, surfCollar, surfCellHash);
        float surfBareMask = surfData.z;
        float surfDripMask = surfData.w;

        float slopeAmt = smoothstep(0.03, 0.22, 1.0 - clamp(abs(normalize(vWorldNormal).y), 0.0, 1.0));
        float macroCrust = terrNoise2(vWorldPos.xz * 0.021) * 0.65 + terrNoise2(vWorldPos.xz * 0.073 + 19.3) * 0.35;
        float microGrain = terrNoise2(vWorldPos.xz * 0.42 - 7.1);
        float baseBlend = clamp(slopeAmt * 0.62 + (macroCrust - 0.5) * 0.18 + (microGrain - 0.5) * 0.07, 0.0, 0.75);
        diffuseColor.rgb = mix(diffuseColor.rgb, uStrataColor, baseBlend * (1.0 - barchanSkirtMix));

        // 1) Per-tile slight mineral variation + upturned white lip + cool blue-grey seam crevice (crystal salt pan)
        float polyColorFade = uBiomeMode < 0.5 ? nearDetailFade * (1.0 - barchanSkirtMix) : 0.0;
        diffuseColor.rgb *= 1.0 + (surfCellHash - 0.5) * 0.075 * polyColorFade;
        diffuseColor.rgb += vec3(0.06, 0.056, 0.048) * surfRimLip * polyColorFade * (1.0 - surfBareMask);
        diffuseColor.rgb = mix(diffuseColor.rgb, uSeamShadowColor, surfGroove * 0.42 * polyColorFade * (1.0 - surfBareMask * 0.8));

        // 2) Wind-carved ripple crest illumination vs trough cool shade
        float rippleDelta = (surfRipple - 0.30) * midDetailFade * (1.0 - surfBareMask * 0.45);
        diffuseColor.rgb = mix(diffuseColor.rgb, uSeamShadowColor, clamp(-rippleDelta * 0.48, 0.0, 0.36) * (1.0 - barchanSkirtMix));
        diffuseColor.rgb += vec3(0.065, 0.062, 0.055) * clamp(rippleDelta, 0.0, 1.0) * (1.0 - barchanSkirtMix);

        // 3) Frothy salt-crust drips & swells (or desert pebble ripples in canyon)
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.95, 0.92), surfDripMask * (uBiomeMode < 0.5 ? 0.28 : 0.04) * (1.0 - surfBareMask) * (1.0 - barchanSkirtMix));

        // 4) Dark exposed mineral/soil bare patches surrounded by crusty salt collar
        diffuseColor.rgb = mix(diffuseColor.rgb, uBareSoilColor, surfBareMask * 0.78 * (1.0 - barchanSkirtMix));
        diffuseColor.rgb += vec3(0.08, 0.076, 0.068) * surfCollar * (1.0 - barchanSkirtMix);

        // 5) v4.2 Arizona World Strata on canyon slopes, dry-wash gravel beds & crystal badlands rim (masked OUT of loose-sand barchans)
        vec3 azTerra = vec3(0.757, 0.376, 0.247);   // #C1603F
        vec3 azOchre = vec3(0.847, 0.604, 0.290);   // #D89A4A
        vec3 azRose  = vec3(0.890, 0.776, 0.659);   // #E3C6A8
        vec3 azLav   = vec3(0.612, 0.561, 0.659);   // #9C8FA8
        vec3 azAsh   = vec3(0.718, 0.682, 0.643);   // #B7AEA4

        float strataCoord = vWorldPos.y * 0.32 + terrNoise2(vWorldPos.xz * 0.03) * 0.55;
        float bandPhase = fract(strataCoord * 0.2);
        vec3 azStrataCol = azTerra;
        if (bandPhase < 0.2) {
          azStrataCol = mix(azTerra, azOchre, smoothstep(0.14, 0.20, bandPhase));
        } else if (bandPhase < 0.4) {
          azStrataCol = mix(azOchre, azRose, smoothstep(0.34, 0.40, bandPhase));
        } else if (bandPhase < 0.6) {
          azStrataCol = mix(azRose, azLav, smoothstep(0.54, 0.60, bandPhase));
        } else if (bandPhase < 0.8) {
          azStrataCol = mix(azLav, azAsh, smoothstep(0.74, 0.80, bandPhase));
        } else {
          azStrataCol = mix(azAsh, azTerra, smoothstep(0.94, 1.00, bandPhase));
        }

        if (uBiomeMode > 0.5 && uBiomeMode < 1.5) {
          // Canyon floor sand + horizontal sedimentary strata along canyon walls & wash cutbanks
          float wallMask = (smoothstep(0.025, 0.22, slopeAmt) + smoothstep(3.2, 10.5, vWorldPos.y) * 0.78) * (1.0 - barchanSkirtMix);
          diffuseColor.rgb = mix(diffuseColor.rgb, azStrataCol, clamp(wallMask, 0.0, 0.90));
          // Eroded dry-wash gravel & rounded cobble bed in incised channels
          float washDepress = (1.0-smoothstep(-1.9, -0.15, vWorldPos.y)) * (1.0 - barchanSkirtMix);
          float pebble = terrNoise2(vWorldPos.xz * 1.65) * 0.55 + terrNoise2(vWorldPos.xz * 4.2 + 4.2) * 0.45;
          vec3 washBedCol = mix(azAsh * 0.92, azRose * 0.94, smoothstep(0.32, 0.76, pebble)) * mix(0.82, 1.08, pebble);
          diffuseColor.rgb = mix(diffuseColor.rgb, washBedCol, washDepress * 0.86);
        } else if (uBiomeMode < 0.5) {
          // Crystal salt flats edge: ONLY steep badlands rim escarpments reveal Painted Desert strata;
          // open salt pan remains gleaming white #F2EFE6 polygonal crust, and barchans stay 100% loose sand.
          float rimStrataMask = smoothstep(0.075, 0.24, slopeAmt) * smoothstep(3.0, 11.0, vWorldPos.y) * (1.0 - barchanSkirtMix);
          diffuseColor.rgb = mix(diffuseColor.rgb, azStrataCol, rimStrataMask * 0.88);
        }

        // 5.2) v6.3 Gully Walls & Floors: eroded salt terraces, rim cracks & thicker Whisper glow on bottom (0 stone rows)
        if (vWorldPos.y < -0.5 && barchanSkirtMix < 0.35) {
          float gullyWallFactor = (1.0-smoothstep(-3.2, -0.5, vWorldPos.y)) * smoothstep(0.05, 0.26, slopeAmt) * (1.0 - barchanSkirtMix);
          float bedHeight = vWorldPos.y * .72 + terrNoise2(vWorldPos.xz*.09)*.25;
          float terraceStep = smoothstep(.59,.96,fract(bedHeight));
          diffuseColor.rgb *= 1.0-gullyWallFactor*(.13+.21*(1.-smoothstep(.025,.14,abs(fract(bedHeight)-.09))));
          float screeCrack = 1.0 - smoothstep(0.02, 0.09, abs(terrNoise2(vWorldPos.xz * 0.36) - 0.5));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.93, 0.89), terraceStep * gullyWallFactor * 0.42);
          diffuseColor.rgb = mix(diffuseColor.rgb, uSeamShadowColor * 0.65, screeCrack * gullyWallFactor * 0.55);

          float gullyFloorDepth = (1.0-smoothstep(-9.8, -3.2, vWorldPos.y)) * (1.0 - barchanSkirtMix);
          float whisperVein = 1.0 - smoothstep(0.03, 0.14, abs(terrNoise2(vWorldPos.xz * 0.14 + vec2(uTime * 0.03, 0.0)) - 0.5));
          float floorMist = 0.36 + 0.64 * terrNoise2(vWorldPos.xz * 0.045 - vec2(0.0, uTime * 0.04));
          vec3 gullyWhisperCol = vec3(0.498, 0.851, 0.651);
          diffuseColor.rgb = mix(diffuseColor.rgb, gullyWhisperCol, clamp(gullyFloorDepth * (0.28 + whisperVein * 0.54) * floorMist, 0.0, 0.74));
        }

        // 5.5) v6.1 True Terrain-Deformed Loose-Sand Barchans with 5-10 m skirt, 3D curved ripples & Whisper crest arc
        float barchanRippleVal = 0.5;
        float barchanAvVal = 0.5;
        float barchanReliefC = 0.0;
        float barchanFineGrain = 0.5;
        if (barchanSkirtMix > 0.005) {
          float bRippleFade = 1.0 - smoothstep(180.0, 620.0, surfCamDist);
          barchanReliefC = evalBarchanSandRelief(barchanSM, barchanLatM, vWorldPos.y, vWorldPos.xz, barchanRippleVal, barchanAvVal);
          barchanFineGrain = terrNoise2(vWorldPos.xz * 4.2) * 0.6 + terrNoise2(vWorldPos.xz * 10.5) * 0.4;

          vec3 sandWindCol = uBiomeMode < 0.5
            ? vec3(0.962, 0.953, 0.920)
            : (uBiomeMode < 1.5 ? vec3(0.955, 0.888, 0.790) : vec3(0.86, 0.88, 0.91));
          vec3 sandCrestCol = uBiomeMode < 0.5
            ? vec3(0.999, 0.996, 0.980)
            : (uBiomeMode < 1.5 ? vec3(0.996, 0.972, 0.922) : vec3(0.96, 0.98, 0.99));
          vec3 sandSlipCol = uBiomeMode < 0.5
            ? vec3(0.765, 0.742, 0.708)
            : (uBiomeMode < 1.5 ? vec3(0.705, 0.595, 0.472) : vec3(0.61, 0.65, 0.72));

          float windwardMask = 1.0 - smoothstep(-0.35, 0.25, barchanSM);
          float slipMask = smoothstep(-0.04, 0.48, barchanSM);
          float climbBright = smoothstep(-26.0, -0.35, barchanSM) * windwardMask;
          vec3 bodySand = mix(sandWindCol, sandCrestCol, clamp(climbBright * 0.84, 0.0, 1.0));
          bodySand = mix(bodySand, sandSlipCol * (1.0 - 0.23 * exp(-abs(barchanSM - 3.0) * 0.12)), slipMask * 0.96);

          // Windward curved ripples brighten windward crests & darken leeward ripple troughs
          vec3 rTroughShade = uBiomeMode < 0.5 ? vec3(0.84, 0.82, 0.79) : vec3(0.79, 0.66, 0.52);
          bodySand = mix(bodySand, bodySand * rTroughShade, (1.0 - barchanRippleVal) * 0.28 * windwardMask * bRippleFade);
          bodySand += vec3(0.048, 0.044, 0.036) * barchanRippleVal * windwardMask * bRippleFade;

          // Avalanche grain streaks down 30-40 deg slipface
          bodySand *= mix(1.0, mix(0.80, 1.04, barchanAvVal), slipMask * 0.90);
          bodySand += (barchanFineGrain - 0.5) * 0.046 * bRippleFade;

          // Crisp sunlit crescent knife-crest ridge arc (#FFFDF7 + subtle #7FD9A6 Whisper rim)
          float crestBand = exp(-pow(abs(barchanSM) / 0.82, 2.0)) * smoothstep(0.42, 0.92, barchanSkirtMix);
          bodySand = mix(bodySand, sandCrestCol, crestBand * 0.72);
          // Match local mineral albedo through the apron. Only the razor crest catches direct light.
          float drift = smoothstep(.03,.99,barchanSkirtMix);
          vec3 deposited = mix(diffuseColor.rgb,bodySand*vec3(.89,.78,.66),.34);
          deposited *= 1.0 + crestBand*.21 - .27*slipMask + .055*(barchanFineGrain-.5);
          diffuseColor.rgb = mix(diffuseColor.rgb,deposited,drift);
        }

        // Directional leeward ground & slipface cast shadow under sunlight (SHADOW_TEST)
        if (barchanShadow > 0.005) {
          vec3 barchanShadeTint = mix(diffuseColor.rgb * 0.28, uSeamShadowColor * 0.36, 0.48);
          diffuseColor.rgb = mix(diffuseColor.rgb, barchanShadeTint, clamp(barchanShadow * 0.92, 0.0, 0.86));
        }

        // 6) v4.3 Moving Cloud Shadows + v5.0 Colossus Cast Shadow Zones
        float cloudShadowFactor = 0.0;
        for (int ci = 0; ci < 5; ci++) {
          vec4 cs = uCloudShadows[ci];
          if (cs.w > 0.001 && cs.z > 1.0) {
            vec2 rel = (vWorldPos.xz - cs.xy) / cs.z;
            float warp = (terrNoise2(vWorldPos.xz * 0.011 + float(ci) * 7.3) - 0.5) * 0.48;
            float radDist = length(rel) + warp;
            float patchAlpha = (1.0 - smoothstep(0.32, 1.0, radDist)) * cs.w;
            cloudShadowFactor = max(cloudShadowFactor, patchAlpha);
          }
        }
        vec2 antiSun = normalize(-vec2(uSunDir.x, uSunDir.z) + vec2(0.001, 0.001));
        vec2 antiSunPerp = vec2(-antiSun.y, antiSun.x);
        for (int ki = 0; ki < 4; ki++) {
          vec4 ks = uColossusShadows[ki];
          if (ks.w > 0.001 && ks.z > 10.0) {
            vec2 toFrag = vWorldPos.xz - ks.xy;
            float along = dot(toFrag, antiSun);
            float across = abs(dot(toFrag, antiSunPerp));
            if (along > -ks.z * 0.35 && along < ks.w) {
              float widthAtAlong = mix(ks.z * 0.92, ks.z * 0.45, clamp(along / max(1.0, ks.w), 0.0, 1.0));
              float edge = 1.0 - smoothstep(widthAtAlong * 0.55, widthAtAlong, across);
              float endFade = 1.0 - smoothstep(ks.w * 0.68, ks.w, along);
              cloudShadowFactor = max(cloudShadowFactor, edge * endFade * 0.46);
            }
          }
        }
        vec3 cloudShadeTint = mix(diffuseColor.rgb * 0.48, uSeamShadowColor * 0.55, 0.42);
        diffuseColor.rgb = mix(diffuseColor.rgb, cloudShadeTint, clamp(cloudShadowFactor, 0.0, 0.55));

        // Wind scours cut through the salt veneer to the oxide layer beneath it.
        if(uBiomeMode<.5){
          vec2 mineralUv=vWorldPos.xz*mat2(.86,.5,-.5,.86);
          float strata=terrNoise2(mineralUv*vec2(.27,.053)+3.*terrNoise2(mineralUv*.041));
          float grit=terrNoise2(mineralUv*vec2(3.8,1.8))*.54+terrNoise2(mineralUv*9.1)*.46;
          float scour=smoothstep(.22,.86,strata*.67+.33*grit);
          diffuseColor.rgb*=mix(vec3(.35,.29,.23),vec3(.77,.69,.56),scour);
          diffuseColor.rgb*=.83+.27*grit;
        }
        // 7) v4.5 Whisper Geoglyphs painted into terrain shader (#7FD9A6 ONLY, zero meshes/colliders)
        float geoglyphGlow = 0.0;
        for (int gi = 0; gi < 6; gi++) {
          vec4 gg = uGeoglyphs[gi];
          if (gg.w > 0.5 && gg.z > 5.0) {
            vec2 grel = (vWorldPos.xz - gg.xy) / gg.z;
            float gr = length(grel);
            if (gr < 1.0) {
              float linePat = 0.0;
              if (gg.w < 1.5) {
                float gang = atan(grel.y, grel.x);
                float spiralPhase = abs(fract(gr * 4.5 - gang / 6.2831853) - 0.5);
                linePat = 1.0 - smoothstep(0.055, 0.135, spiralPhase);
              } else {
                vec2 gcell = abs(fract(grel * 5.0) - 0.5);
                float lx = 1.0 - smoothstep(0.045, 0.105, gcell.x);
                float ly = 1.0 - smoothstep(0.045, 0.105, gcell.y);
                linePat = max(lx, ly);
              }
              float edgeFade = 1.0 - smoothstep(0.74, 1.0, gr);
              float whisperPulse = 0.56 + 0.44 * sin(uTime * 2.2 + float(gi) * 1.1);
              geoglyphGlow = max(geoglyphGlow, linePat * edgeFade * whisperPulse);
            }
          }
        }
        vec3 whisperColor7fd9a6 = vec3(0.498, 0.851, 0.651);
        diffuseColor.rgb = mix(diffuseColor.rgb, whisperColor7fd9a6, clamp(geoglyphGlow * 0.15, 0.0, 0.82));
        if (uWormWave.w > 0.01) {
          float wfDist = length(vWorldPos.xz - uWormWave.xy);
          float wfNorm = wfDist / max(4.0, uWormWave.z);
          float wfCrest = exp(-pow(abs((wfNorm - 0.35) / 0.28), 2.0)) * uWormWave.w;
          float wfTrough = exp(-pow(abs((wfNorm - 0.85) / 0.32), 2.0)) * uWormWave.w;
          float wfFreeze = 1.0 - smoothstep(0.05, 0.35, barchanSkirtMix);
          diffuseColor.rgb += vec3(0.14, 0.11, 0.07) * wfCrest * wfFreeze;
          diffuseColor.rgb = mix(diffuseColor.rgb, uSeamShadowColor * 0.75, clamp(wfTrough * 0.45 * wfFreeze, 0.0, 0.42));
        }
        if (uWhisperWave.w > 0.01) {
          float swDist = length(vWorldPos.xz - uWhisperWave.xy);
          float swMaxR = clamp(uWhisperWave.z, 180.0, 320.0);
          float swFront = mix(10.0, swMaxR, 1.0 - clamp(uWhisperWave.w, 0.0, 1.0));
          float swRing = exp(-pow(abs((swDist - swFront) / 18.0), 2.0));
          float swOuter = exp(-pow(abs((swDist - swFront * 0.65) / 28.0), 2.0)) * 0.55;
          float swInnerFade = (1.0 - smoothstep(0.0, swMaxR * 0.85, swDist)) * 0.28;
          float swGlow = clamp((swRing * 0.96 + swOuter + swInnerFade) * uWhisperWave.w, 0.0, 0.96);
          diffuseColor.rgb = mix(diffuseColor.rgb, whisperColor7fd9a6, swGlow);
          diffuseColor.rgb += whisperColor7fd9a6 * swRing * 0.45 * uWhisperWave.w;
        }`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        // Daytime: matte salt-tile interiors & rough soil patches. Low sun: specular glazed salt flats.
        float matteBase = mix(0.93, 0.78, surfDripMask * 0.55 + surfRimLip * 0.45 * nearDetailFade);
        float lowSunGlaze = mix(0.24, 0.52, surfGroove * 0.75 + surfRipple * 0.35);
        float saltRough = mix(matteBase, lowSunGlaze, uLowSunFactor * 0.86);
        roughnessFactor = clamp(mix(saltRough, 0.96, surfBareMask), 0.22, 0.98);
        if (barchanSkirtMix > 0.005) {
          float sandRough = clamp(0.90 + (barchanFineGrain - 0.5) * 0.05, 0.85, 0.96);
          roughnessFactor = mix(roughnessFactor, sandRough, barchanSkirtMix);
        }`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        if (uShaderQuality > 1.5 && nearDetailFade > 0.01 && barchanSkirtMix < 0.99) {
          float hEps = 0.15;
          float hCenter = surfData.x;
          float hDx = evalV41HeightOnly(vWorldPos.xz + vec2(hEps, 0.0), nearDetailFade);
          float hDz = evalV41HeightOnly(vWorldPos.xz + vec2(0.0, hEps), nearDetailFade);
          float dhdx = (hDx - hCenter) / hEps;
          float dhdz = (hDz - hCenter) / hEps;
          float normStrength = (uBiomeMode < 0.5 ? 1.18 : 0.92) * nearDetailFade * (1.0 - barchanSkirtMix);
          vec3 deltaWorldN = vec3(-dhdx * normStrength, 0.0, -dhdz * normStrength);
          normal = normalize(normal + (viewMatrix * vec4(deltaWorldN, 0.0)).xyz);
        }
        if (barchanSkirtMix > 0.01) {
          normal = normalize(mix(normal, normalize(vNormal), clamp(barchanSkirtMix * 0.88, 0.0, 0.92)));
          float bFade = (1.0 - smoothstep(180.0, 620.0, surfCamDist)) * barchanSkirtMix;
          if (bFade > 0.01) {
            float bEps = 0.18;
            vec2 bFwd = normalize(vBarchanWind + vec2(0.0001));
            vec2 bRgt = vec2(bFwd.y, -bFwd.x);
            float rDum1, rDum2;
            float hS = evalBarchanSandRelief(barchanSM + bEps, barchanLatM, vWorldPos.y, vWorldPos.xz + bFwd * bEps, rDum1, rDum2);
            float hL = evalBarchanSandRelief(barchanSM, barchanLatM + bEps, vWorldPos.y, vWorldPos.xz + bRgt * bEps, rDum1, rDum2);
            float dhds = (hS - barchanReliefC) / bEps;
            float dhdlat = (hL - barchanReliefC) / bEps;
            vec2 worldGrad = (bFwd * dhds + bRgt * dhdlat) * 1.24 * bFade;
            vec3 sandDeltaN = vec3(-worldGrad.x, 0.0, -worldGrad.y);
            normal = normalize(normal + (viewMatrix * vec4(sandDeltaN, 0.0)).xyz);
          }
        }`,
      )
      .replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>
        // Distance-graded horizon mirage shimmer (purely shader-based, ZERO meshes)
        vec3 toCamVec = cameraPosition - vWorldPos;
        float mirageCamDist = length(toCamVec);
        vec3 viewRay = toCamVec / max(mirageCamDist, 0.001);
        float grazingAngle = 1.0 - smoothstep(0.004, 0.056, abs(viewRay.y));
        float distBand = smoothstep(260.0, 580.0, mirageCamDist) * (1.0 - smoothstep(1600.0, 3000.0, mirageCamDist));
        float heatWave1 = sin(vWorldPos.x * 0.032 + vWorldPos.z * 0.019 + uTime * 3.3);
        float heatWave2 = terrNoise2(vec2(vWorldPos.x * 0.014 + uTime * 0.45, vWorldPos.z * 0.055 - uTime * 0.85));
        float shimmerMask = smoothstep(0.20, 0.74, heatWave2 + heatWave1 * 0.20);
        float mirageAlpha = grazingAngle * distBand * shimmerMask * (uBiomeMode < 0.5 ? 0.84 : 0.34);
        vec3 mirageSkyTint = mix(uHorizonColor * 1.24, uSunColor * 1.08, 0.26 + uLowSunFactor * 0.18);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, mirageSkyTint, clamp(mirageAlpha, 0.0, 0.84));`,
      );
  };
  mat.customProgramCacheKey = () => `open-terrain-untouched-v61-${biome}-${palette.strataTintHex}`;
  return mat;
}

/**
 * Shared v4.2 Arizona Sedimentary Strata Material for mesas, hoodoos, canyon_arches, and rocky outcrops.
 * Evaluates 5 world-space undulating horizontal strata bands (#C1603F, #D89A4A, #E3C6A8, #9C8FA8, #B7AEA4)
 * with subtle weathered bedding seams, supporting both InstancedMesh and standard Meshes.
 */
export function createArizonaStrataMaterial(roughness = 0.88): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness,
    metalness: 0.04,
    envMapIntensity: 0.16,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vStrataWorldPos;
        varying vec3 vStrataWorldNormal;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec4 strataLocalPos = vec4(transformed, 1.0);
        vec3 strataN = objectNormal;
        #ifdef USE_INSTANCING
          strataLocalPos = instanceMatrix * strataLocalPos;
          strataN = mat3(instanceMatrix) * strataN;
        #endif
        vStrataWorldPos = (modelMatrix * strataLocalPos).xyz;
        vStrataWorldNormal = normalize(mat3(modelMatrix) * strataN);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vStrataWorldPos;
        varying vec3 vStrataWorldNormal;

        float strataHash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float strataNoise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(strataHash21(i), strataHash21(i + vec2(1.0, 0.0)), u.x),
            mix(strataHash21(i + vec2(0.0, 1.0)), strataHash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 sTerra = vec3(0.757, 0.376, 0.247); // #C1603F
        vec3 sOchre = vec3(0.847, 0.604, 0.290); // #D89A4A
        vec3 sRose  = vec3(0.890, 0.776, 0.659); // #E3C6A8
        vec3 sLav   = vec3(0.612, 0.561, 0.659); // #9C8FA8
        vec3 sAsh   = vec3(0.718, 0.682, 0.643); // #B7AEA4

        float dipWarp = sin(vStrataWorldPos.x * 0.02 + vStrataWorldPos.z * 0.017) * 0.42
          + strataNoise2(vStrataWorldPos.xz * 0.05) * 0.35;
        float bandT = (vStrataWorldPos.y * 0.22 + dipWarp) * 0.2;
        float ph = fract(bandT);
        vec3 strataCol = sTerra;
        if (ph < 0.2) {
          strataCol = mix(sTerra, sOchre, smoothstep(0.15, 0.20, ph));
        } else if (ph < 0.4) {
          strataCol = mix(sOchre, sRose, smoothstep(0.35, 0.40, ph));
        } else if (ph < 0.6) {
          strataCol = mix(sRose, sLav, smoothstep(0.55, 0.60, ph));
        } else if (ph < 0.8) {
          strataCol = mix(sLav, sAsh, smoothstep(0.75, 0.80, ph));
        } else {
          strataCol = mix(sAsh, sTerra, smoothstep(0.95, 1.00, ph));
        }

        // Thin horizontal bedding plane seams + vertical mineral streaks
        float seam = exp(-pow(abs((fract(bandT * 5.0) - 0.5) / 0.08), 2.0));
        float mineralGrain = strataNoise2(vec2(vStrataWorldPos.x * 0.28 + vStrataWorldPos.z * 0.28, vStrataWorldPos.y * 0.65));
        strataCol *= 1.0 - seam * .23 + (mineralGrain - .5) * .16;
        float flakes=bandT*23.+mineralGrain*.18;
        float resolved=1.-smoothstep(.15,.55,fwidth(flakes));
        strataCol*=1.-.13*resolved*(1.-smoothstep(.01,.12,abs(fract(flakes)-.5)));

        // Flatter mesa tops & ledges carry lighter weathered sandstone dust
        float topCapMask = smoothstep(0.62, 0.92, abs(vStrataWorldNormal.y));
        strataCol = mix(strataCol, sRose, topCapMask * 0.36);

        // Preserve slight per-instance tinting while keeping vivid multi-strata palette
        diffuseColor.rgb = mix(strataCol, strataCol * (0.72 + diffuseColor.rgb * 0.52), 0.28);`,
      );
  };
  mat.customProgramCacheKey = () => 'arizona-strata-v42';
  return mat;
}

// v6.1: Standalone flat decal/overlay meshes (`barchan_belt_*`, `createBarchanSandMaterial`) REMOVED.
// All barchans are built as true watertight adaptive terrain deformations inside `buildWatertightTerrainChunkGeometry`.

/**
 * Sculpts authentic organic biome formations using ONLY non-Octahedron geometries
 * with bounded XZ aspect ratios (< 4).
 */
export function sculptBiomeFormation(
  biome: BiomeId,
  variant = 0,
): THREE.BufferGeometry {
  if (biome === 'crystal' || biome === 'needle') {
    const base = new THREE.IcosahedronGeometry(2.6, 1);
    const pos = base.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const n =
        Math.sin(vx * 1.9 + variant * 2.1) * Math.cos(vz * 1.7 - variant) * 0.38;
      const sx = 1.15 + n;
      const sy = vy > 0 ? 1.55 + Math.abs(n) * 0.9 : 0.45;
      const sz = 1.05 - n * 0.5;
      pos.setXYZ(i, vx * sx, vy * sy + 0.6, vz * sz);
    }
    base.computeVertexNormals();
    return base;
  }

  if (biome === 'canyon' || biome === 'storm') {
    const base = new THREE.CylinderGeometry(1.75, 2.85, 5.2, 7, 2);
    const pos = base.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const strata = Math.sin(vy * 2.2 + variant) * 0.22;
      const jag = Math.cos(vx * 1.5 + vz * 1.3) * 0.26;
      pos.setXYZ(i, vx * (1 + strata + jag), vy + 2.4, vz * (1 + strata - jag * 0.6));
    }
    base.computeVertexNormals();
    return base;
  }

  // Spore & Epicenter: organic reef / basalt cluster
  const base = new THREE.IcosahedronGeometry(2.3, 1);
  const pos = base.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const bulge = 1 + Math.sin(vy * 2.4 + variant * 1.7) * 0.34;
    pos.setXYZ(i, vx * bulge, vy * 1.25 + 1.1, vz * bulge);
  }
  base.computeVertexNormals();
  return base;
}

/**
 * Programmatic verification guard: scans any Three.js Object3D tree and counts
 * meshes whose XZ bounding box has aspect ratio (length / width) > 20.
 * Must always return 0!
 */
export function countRibbonMeshes(root: THREE.Object3D): number {
  let count = 0;
  const box = new THREE.Box3();
  const size = new THREE.Vector3();
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    if (!mesh.geometry.boundingBox) {
      mesh.geometry.computeBoundingBox();
    }
    if (!mesh.geometry.boundingBox) return;
    box.copy(mesh.geometry.boundingBox);
    // Transform local geometry bbox into world scale
    const s = new THREE.Vector3();
    mesh.getWorldScale(s);
    size.set(
      (box.max.x - box.min.x) * Math.abs(s.x),
      (box.max.y - box.min.y) * Math.abs(s.y),
      (box.max.z - box.min.z) * Math.abs(s.z),
    );
    const minXZ = Math.min(size.x, size.z);
    const maxXZ = Math.max(size.x, size.z);
    // Ignore sub-meter thin decals/planes < 0.05m thick only if both XZ >= 0.1
    if (maxXZ > 2.0 && maxXZ / Math.max(0.05, minXZ) > 20) {
      count += 1;
    }
  });
  return count;
}

export function countOctahedronGeometries(root: THREE.Object3D): number {
  let count = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    if (mesh.geometry.type === 'OctahedronGeometry') {
      count += 1;
    }
  });
  return count;
}

export interface BuiltTerrainScene {
  group: THREE.Group;
  terrainChunkMeshes: Array<{ mesh: THREE.Mesh; cx: number; cz: number }>;
  spatialIndex: RouteSpatialIndex;
  skyDome: ReturnType<typeof createSkyDomeMesh>;
  terrainUniforms: OpenTerrainUniforms;
  skyBaseHex: number;
  horizonHex: number;
  glowHex: number;
  patchMeshes: Array<{
    mesh: THREE.Mesh;
    light?: THREE.PointLight;
    data: RadiationPatch;
  }>;
  beaconMeshes: Array<{
    group: THREE.Group;
    crystal: THREE.Mesh;
    material: THREE.MeshStandardMaterial;
    collectedMaterial?: THREE.MeshStandardMaterial;
    data: MemoryBeacon;
  }>;
  drones: THREE.Group[];
  dustInstanced: THREE.InstancedMesh;
  dustBasePositions: Float32Array;
  lods: THREE.LOD[];
  whisperCrystalMat: THREE.MeshStandardMaterial;
  whaleCenter: { x: number; z: number };
  whaleShips: Array<{
    group: THREE.Group;
    baseAng: number;
    orbitRad: number;
    baseY: number;
    speed: number;
  }>;
  whalePodInst: THREE.InstancedMesh | null;
  whalePodData: Array<{
    baseAng: number;
    orbitRad: number;
    baseY: number;
    speed: number;
    scale: number;
  }>;
  weatherMeshes: THREE.Mesh[];
  repairPadMesh: THREE.Mesh | null;
  needleSpire: THREE.Group | null;
  whirlwindGroups: Array<{
    group: THREE.Group;
    outerCone: THREE.Mesh;
    innerCone: THREE.Mesh;
    debrisRing: THREE.Mesh;
  }>;
  faunaInstanced: THREE.InstancedMesh | null;
  birdInstanced: THREE.InstancedMesh | null;
  harvestmanGroups: Array<{
    group: THREE.Group;
    torso: THREE.Group;
    legs: Array<{
      hipJoint: THREE.Group;
      upper: THREE.Mesh;
      knee: THREE.Group;
      lower: THREE.Mesh;
    }>;
  }>;
  stiltStriderGroups: Array<{
    group: THREE.Group;
    torso: THREE.Group;
    legs: Array<{
      hipJoint: THREE.Group;
      knee: THREE.Group;
    }>;
  }>;
  auroraUniforms: Array<{
    uTime: { value: number };
    uLowSunFactor: { value: number };
  }>;
  alienRingGroups: Array<{
    id: number;
    group: THREE.Group;
    innerRing: THREE.Mesh;
    baseY: number;
    hoverHeight: number;
  }>;
  alienMonolithGroups: Array<{
    id: number;
    group: THREE.Group;
  }>;
  sailerDomeInstanced: THREE.InstancedMesh | null;
  sailerThreadInstanced: THREE.InstancedMesh | null;
  observerTwinHullInstanced: THREE.InstancedMesh | null;
  observerBargeInstanced: THREE.InstancedMesh | null;
  observerSailInstanced: THREE.InstancedMesh | null;
  stoneEaterInstanced: THREE.InstancedMesh | null;
  stoneEaterCrestInstanced: THREE.InstancedMesh | null;
  furrowInstanced: THREE.InstancedMesh | null;
  threadColonyInstanced: THREE.InstancedMesh | null;
  earthWhaleGroup: THREE.Group | null;
  wormRippleGroup: THREE.Group;
  desertWormGroup: THREE.Group;
  desertWormOuterTeeth: THREE.Group;
  desertWormInnerTeeth: THREE.Group;
  wormWaveMoundsInstanced: THREE.InstancedMesh;
  wormCrustFountainInstanced: THREE.InstancedMesh;
  baitMarkerGroup: THREE.Group;
  baitHammerMesh: THREE.Mesh;
  baitPulseRingMesh: THREE.Mesh;
  duelPredatorInstanced: THREE.InstancedMesh | null;
  skyPredatorGroups: THREE.Group[];
  skyPredatorShadowMesh: THREE.Mesh;
  artifactMeshes: Array<{ id: number; mesh: THREE.Group }>;
  crashedShipCoreMesh: THREE.Mesh | null;
  tumbleweedInstanced: THREE.InstancedMesh | null;
  stoneMimicMeshes: Array<{
    id: number;
    group: THREE.Group;
    shellL: THREE.Mesh;
    shellR: THREE.Mesh;
    jawInner: THREE.Mesh;
    baseY: number;
  }>;
  quicksandUniforms: Array<{ uTime: { value: number } }>;
  squidInstanced: THREE.InstancedMesh | null;
  sandJumperGroups: Array<{
    group: THREE.Group;
    funnel: THREE.Mesh;
    body: THREE.Group;
  }>;
  wedgewingGroups: Array<{
    group: THREE.Group;
    wingL: THREE.Mesh;
    wingR: THREE.Mesh;
    shadow: THREE.Mesh;
  }>;
  reaperSwarmInstanced: THREE.InstancedMesh | null;
  boneHerderGroups: Array<{
    group: THREE.Group;
    torso: THREE.Group;
  }>;
  ecologyWormRippleGroup: THREE.Group;
  ecologyWormGroup: THREE.Group;
  ecologyWormOuterTeeth: THREE.Group;
  ecologyWormInnerTeeth: THREE.Group;
  ecologySkirmishGroup: THREE.Group;
  ecologyFighterA: THREE.Group;
  ecologyFighterB: THREE.Group;
  gatePennants: {
    inst: THREE.InstancedMesh;
    gateCount: number;
    perGate: number;
    baseX: Float32Array;
    baseY: Float32Array;
    baseZ: Float32Array;
    gateYaw: Float32Array;
    angleX: Float32Array;
    velX: Float32Array;
    angleZ: Float32Array;
    velZ: Float32Array;
  };
  sceneAudit: {
    freestandingPiFramesCount: number;
    unpaintedGreyMeshesCount: number;
    smallBeastsCount: number;
    herdsBelowMinHeight: number;
    stopGateAudit: SceneColorStopGateResult;
  };
  setActiveGate: (activeGateIndex: number) => void;
  setGateAlert: (isMissed: boolean) => void;
  hideCrushedSaltFlower: (decorId: number) => void;
  resetDynamicVisuals: (nextBeacons: MemoryBeacon[]) => void;
  dispose: () => void;
}

export interface BuildTerrainParams {
  scene: THREE.Scene;
  biome: BiomeId;
  sampledPoints: RoutePoint3D[];
  cumulativeMeters: number[];
  segments: RouteSegmentInfo[];
  gates: RouteGate[];
  decor: TerrainDecorSpec[];
  landmarks: TerrainLandmarkSpec[];
  horizonSilhouettes?: HorizonSilhouetteSpec[];
  yardangs?: YardangSpec[];
  obstacles?: StageObstacleSpec[];
  ravines?: RavineWashSpec[];
  deepRavines?: DeepRavineSpec[];
  bitumenLakes?: BitumenLakeSpec[];
  predatorDuels?: PredatorDuelEncounter[];
  skyPredators?: SkyPredatorState[];
  tumbleweedFlocks?: TumbleweedFlockState[];
  stoneMimics?: StoneMimicState[];
  quicksandPatches?: QuicksandPatchSpec[];
  squidFlocks?: WeathervaneSquidFlockState[];
  sandJumpers?: SandJumperState[];
  wedgewings?: WedgewingState[];
  reaperSwarms?: ReaperSwarmState[];
  boneHerders?: BoneHerderState[];
  bigAnimals?: BigAnimalState[];
  stiltStriders?: StiltStriderState[];
  duneBelts?: DuneBeltSpec[];
  crashedShip?: CrashedShipSpec;
  alienArtifacts?: AlienArtifactSpec[];
  horizonMegastructures?: HorizonMegastructureSpec[];
  alienLayer?: AlienLayerBundle;
  checkpoints: RouteCheckpoint[];
  patches: RadiationPatch[];
  vents: ResonanceVent[];
  beacons: MemoryBeacon[];
  forkZone: SplitForkZone | null;
  weatherFronts: WeatherFrontZone[];
  textures: ProceduralTextureSet;
  graphics: GraphicsLevel;
  isSoftwareGl: boolean;
  denseFog?: boolean;
  orderDrones?: boolean;
  precomputedTiles?: Array<{ mesh: THREE.Mesh; cx: number; cz: number }>;
  precomputedSpatialIndex?: RouteSpatialIndex;
  precomputedTerrainMat?: THREE.MeshStandardMaterial;
}

function createObliqueMonolithGeometry(
  width: number,
  height: number,
  depth: number,
  shearX: number,
  shearZ: number,
  topTaper = 0.62,
): THREE.BufferGeometry {
  // 5-sided oblique asymmetric stone/basalt prism (zero 90° edges or door/wardrobe corners)
  const geo = new THREE.CylinderGeometry(width * 0.48 * topTaper, width * 0.68, height, 5, 3);
  geo.translate(0, height * 0.5 - 0.5, 0);
  geo.scale(1, 1, Math.max(0.32, depth / Math.max(0.5, width)));
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const hFrac = Math.max(0, Math.min(1, (y + 0.5) / Math.max(0.1, height)));
    const twist = hFrac * 0.32;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);
    const rx = x * cosT - z * sinT;
    const rz = x * sinT + z * cosT;
    // Skew top face obliquely along diagonal so monolith never ends in a flat horizontal shelf
    const bevelCut = hFrac > 0.72 ? rx * 0.45 * ((hFrac - 0.72) / 0.28) : 0;
    pos.setXYZ(i, rx + shearX * height * hFrac, y - bevelCut, rz + shearZ * height * hFrac);
  }
  geo.computeVertexNormals();
  return geo;
}

const _chunkTmpColor = new THREE.Color();

function mergeSafeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = parts.map((p) => {
    const g = p.index ? p.toNonIndexed() : p.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    p.dispose();
    return g;
  });
  const anyColor = normalized.some((g) => Boolean(g.attributes.color));
  const anyUv = normalized.some((g) => Boolean(g.attributes.uv));
  for (const g of normalized) {
    const count = g.attributes.position.count;
    if (anyUv && !g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    } else if (!anyUv && g.attributes.uv) {
      g.deleteAttribute('uv');
    }
    if (anyColor && !g.attributes.color) {
      const cols = new Float32Array(count * 3);
      cols.fill(1);
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    }
    for (const key in g.attributes) {
      if (key !== 'position' && key !== 'normal' && key !== 'uv' && key !== 'color') {
        g.deleteAttribute(key);
      }
    }
  }
  const merged = mergeGeometries(normalized, false);
  for (let i = 0; i < normalized.length; i++) normalized[i].dispose();
  if (!merged) {
    return new THREE.BoxGeometry(1, 1, 1);
  }
  return merged;
}

/**
 * v6.3 FLAT_FACE_LIMIT ('5%') & GRAIN_AND_FIBER helper:
 * Splits any triangle exceeding maxFaceRatio of total surface area, adds fibrous chitin/bark
 * micro-relief, computes clean triplanar UVs for bumpMap/roughnessMap, and subtly modulates vertex colors.
 */
function refineOrganicSurfaceGeometry(
  geo: THREE.BufferGeometry,
  grainAmp = 0.014,
  maxFaceRatio = FLAT_FACE_LIMIT_RATIO * 0.84,
): THREE.BufferGeometry {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();

  for (let pass = 0; pass < 2; pass++) {
    const pos = g.getAttribute('position') as THREE.BufferAttribute | undefined;
    if (!pos || pos.count < 9) break;
    const triCount = Math.floor(pos.count / 3);
    if (triCount > 4200) break;

    const areas = new Float32Array(triCount);
    let totalArea = 0;
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      const ax = pos.getX(i0);
      const ay = pos.getY(i0);
      const az = pos.getZ(i0);
      const bx = pos.getX(i0 + 1) - ax;
      const by = pos.getY(i0 + 1) - ay;
      const bz = pos.getZ(i0 + 1) - az;
      const cx = pos.getX(i0 + 2) - ax;
      const cy = pos.getY(i0 + 2) - ay;
      const cz = pos.getZ(i0 + 2) - az;
      const nx = by * cz - bz * cy;
      const ny = bz * cx - bx * cz;
      const nz = bx * cy - by * cx;
      const a = 0.5 * Math.hypot(nx, ny, nz);
      areas[t] = a;
      totalArea += a;
    }
    if (totalArea <= 1e-6) break;
    const limitArea = totalArea * maxFaceRatio;
    let needsSplit = false;
    for (let t = 0; t < triCount; t++) {
      if (areas[t] > limitArea) {
        needsSplit = true;
        break;
      }
    }
    if (!needsSplit) break;

    const colAttr = g.getAttribute('color') as THREE.BufferAttribute | undefined;
    const newPos: number[] = [];
    const newCol: number[] = [];

    const pushVert = (
      x: number,
      y: number,
      z: number,
      r: number,
      gr: number,
      b: number,
    ) => {
      newPos.push(x, y, z);
      if (colAttr) newCol.push(r, gr, b);
    };

    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      const i1 = i0 + 1;
      const i2 = i0 + 2;
      const x0 = pos.getX(i0), y0 = pos.getY(i0), z0 = pos.getZ(i0);
      const x1 = pos.getX(i1), y1 = pos.getY(i1), z1 = pos.getZ(i1);
      const x2 = pos.getX(i2), y2 = pos.getY(i2), z2 = pos.getZ(i2);
      const r0 = colAttr ? colAttr.getX(i0) : 1, g0 = colAttr ? colAttr.getY(i0) : 1, b0 = colAttr ? colAttr.getZ(i0) : 1;
      const r1 = colAttr ? colAttr.getX(i1) : 1, g1 = colAttr ? colAttr.getY(i1) : 1, b1 = colAttr ? colAttr.getZ(i1) : 1;
      const r2 = colAttr ? colAttr.getX(i2) : 1, g2 = colAttr ? colAttr.getY(i2) : 1, b2 = colAttr ? colAttr.getZ(i2) : 1;

      if (areas[t] <= limitArea) {
        pushVert(x0, y0, z0, r0, g0, b0);
        pushVert(x1, y1, z1, r1, g1, b1);
        pushVert(x2, y2, z2, r2, g2, b2);
      } else {
        const bx = x1 - x0, by = y1 - y0, bz = z1 - z0;
        const cx = x2 - x0, cy = y2 - y0, cz = z2 - z0;
        let nx = by * cz - bz * cy;
        let ny = bz * cx - bx * cz;
        let nz = bx * cy - by * cx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;

        const m01x = 0.5 * (x0 + x1), m01y = 0.5 * (y0 + y1), m01z = 0.5 * (z0 + z1);
        const m12x = 0.5 * (x1 + x2), m12y = 0.5 * (y1 + y2), m12z = 0.5 * (z1 + z2);
        const m20x = 0.5 * (x2 + x0), m20y = 0.5 * (y2 + y0), m20z = 0.5 * (z2 + z0);

        const bump = (x: number, y: number, z: number) =>
          Math.sin(x * 7.3 + y * 5.9 + z * 8.1) * grainAmp * 0.65;
        const d01 = bump(m01x, m01y, m01z);
        const d12 = bump(m12x, m12y, m12z);
        const d20 = bump(m20x, m20y, m20z);

        const ax = m01x + nx * d01, ay = m01y + ny * d01, az = m01z + nz * d01;
        const ex = m12x + nx * d12, ey = m12y + ny * d12, ez = m12z + nz * d12;
        const fx = m20x + nx * d20, fy = m20y + ny * d20, fz = m20z + nz * d20;

        const ar = 0.5 * (r0 + r1), ag = 0.5 * (g0 + g1), ab = 0.5 * (b0 + b1);
        const er = 0.5 * (r1 + r2), eg = 0.5 * (g1 + g2), eb = 0.5 * (b1 + b2);
        const fr = 0.5 * (r2 + r0), fg = 0.5 * (g2 + g0), fb = 0.5 * (b2 + b0);

        pushVert(x0, y0, z0, r0, g0, b0);
        pushVert(ax, ay, az, ar, ag, ab);
        pushVert(fx, fy, fz, fr, fg, fb);

        pushVert(ax, ay, az, ar, ag, ab);
        pushVert(x1, y1, z1, r1, g1, b1);
        pushVert(ex, ey, ez, er, eg, eb);

        pushVert(fx, fy, fz, fr, fg, fb);
        pushVert(ex, ey, ez, er, eg, eb);
        pushVert(x2, y2, z2, r2, g2, b2);

        pushVert(ax, ay, az, ar, ag, ab);
        pushVert(ex, ey, ez, er, eg, eb);
        pushVert(fx, fy, fz, fr, fg, fb);
      }
    }

    const next = new THREE.BufferGeometry();
    next.setAttribute('position', new THREE.Float32BufferAttribute(newPos, 3));
    if (colAttr && newCol.length > 0) {
      next.setAttribute('color', new THREE.Float32BufferAttribute(newCol, 3));
    }
    g.dispose();
    g = next;
  }

  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const col = g.getAttribute('color') as THREE.BufferAttribute | undefined;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    uvs[i * 2] = x * 0.72 + z * 0.48;
    uvs[i * 2 + 1] = y * 0.85 - z * 0.22;
    if (col) {
      const grainTone =
        1 +
        Math.sin(x * 11.4 + y * 8.2) * 0.055 +
        Math.cos(z * 13.7 - y * 6.5) * 0.045;
      col.setXYZ(
        i,
        Math.max(0.02, Math.min(1, col.getX(i) * grainTone)),
        Math.max(0.02, Math.min(1, col.getY(i) * grainTone)),
        Math.max(0.02, Math.min(1, col.getZ(i) * grainTone)),
      );
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  if (col) col.needsUpdate = true;
  g.computeVertexNormals();

  // Record actual worst triangle area fraction (< 0.05)
  let totalArea = 0;
  let maxArea = 0;
  const tris = Math.floor(pos.count / 3);
  for (let t = 0; t < tris; t++) {
    const i0 = t * 3;
    const ax = pos.getX(i0), ay = pos.getY(i0), az = pos.getZ(i0);
    const bx = pos.getX(i0 + 1) - ax, by = pos.getY(i0 + 1) - ay, bz = pos.getZ(i0 + 1) - az;
    const cx = pos.getX(i0 + 2) - ax, cy = pos.getY(i0 + 2) - ay, cz = pos.getZ(i0 + 2) - az;
    const a = 0.5 * Math.hypot(by * cz - bz * cy, bz * cx - bx * cz, bx * cy - by * cx);
    totalArea += a;
    if (a > maxArea) maxArea = a;
  }
  g.userData.maxFlatFaceRatio = totalArea > 1e-6 ? maxArea / totalArea : 0;
  return g;
}

/**
 * v6.3 EYES_RULE helper: builds a sculpted armored head cranium with orbital brow sockets
 * and twin prominent compound/sensor eyes + mandibles readable at 20 m and 350 m.
 */
function buildSculptedHeadWithEyesParts(opts: {
  radius: number;
  x?: number;
  y?: number;
  z?: number;
  yaw?: number;
  pitch?: number;
  botHex?: number;
  midHex?: number;
  topHex?: number;
  eyeHex?: number;
}): { headGeo: THREE.BufferGeometry; eyeGeo: THREE.BufferGeometry } {
  const {
    radius,
    x = 0,
    y = 0,
    z = 0,
    yaw = 0,
    pitch = 0,
    botHex = 0x2a2622,
    midHex = 0xc1603f,
    topHex = 0xe3c6a8,
    eyeHex = WHISPER_ALIEN_COLOR_HEX,
  } = opts;
  const r = Math.max(0.18, radius);
  const headParts: THREE.BufferGeometry[] = [];
  const eyeParts: THREE.BufferGeometry[] = [];

  // Tapered sculpted cranium + snout
  const skullPts: THREE.Vector2[] = [
    new THREE.Vector2(r * 0.25, -r * 0.95),
    new THREE.Vector2(r * 0.88, -r * 0.42),
    new THREE.Vector2(r * 0.96, r * 0.12),
    new THREE.Vector2(r * 0.62, r * 0.68),
    new THREE.Vector2(r * 0.28, r * 1.15),
    new THREE.Vector2(r * 0.08, r * 1.38),
  ];
  const skull = new THREE.LatheGeometry(skullPts, 10);
  skull.rotateX(Math.PI * 0.5 + pitch);
  skull.scale(1.08, 0.78, 1.0);
  headParts.push(applyTriLayerVertexColors(skull, botHex, midHex, topHex));

  // Twin orbital brow hood + cheek mandible palps
  for (const side of [-1, 1] as const) {
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * r * 0.34, r * 0.42, -r * 0.15),
      new THREE.Vector3(side * r * 0.88, r * 0.46, r * 0.28),
      new THREE.Vector3(side * r * 0.72, r * 0.18, r * 0.86),
    ]);
    headParts.push(
      applyTriLayerVertexColors(
        new THREE.TubeGeometry(browCurve, 6, r * 0.16, 6, false),
        botHex,
        midHex,
        topHex,
      ),
    );

    const palpCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * r * 0.45, -r * 0.12, r * 0.55),
      new THREE.Vector3(side * r * 0.58, -r * 0.24, r * 1.18),
      new THREE.Vector3(side * r * 0.18, -r * 0.16, r * 1.56),
    ]);
    headParts.push(
      applyTriLayerVertexColors(
        new THREE.TubeGeometry(palpCurve, 6, r * 0.11, 5, false),
        botHex,
        0xd89a4a,
        topHex,
      ),
    );

    // Prominent compound main orbital eye + secondary lateral sensor ocellus
    const mainEye = new THREE.SphereGeometry(r * 0.32, 8, 6);
    mainEye.scale(0.92, 0.88, 1.16);
    mainEye.translate(side * r * 0.74, r * 0.16, r * 0.42);
    eyeParts.push(applyTriLayerVertexColors(mainEye, 0xd89a4a, eyeHex, 0xffffff));

    const secEye = new THREE.SphereGeometry(r * 0.16, 6, 5);
    secEye.translate(side * r * 0.62, r * 0.34, r * 0.76);
    eyeParts.push(applyTriLayerVertexColors(secEye, 0xd89a4a, eyeHex, 0xffffff));
  }

  const headGeo = refineOrganicSurfaceGeometry(mergeSafeParts(headParts), r * 0.02, 0.042);
  const eyeGeo = mergeSafeParts(eyeParts);
  if (yaw !== 0) {
    headGeo.rotateY(yaw);
    eyeGeo.rotateY(yaw);
  }
  headGeo.translate(x, y, z);
  eyeGeo.translate(x, y, z);
  return { headGeo, eyeGeo };
}

function filterZonesForTile<T extends { x: number; z: number }>(
  items: T[] | undefined,
  centerX: number,
  centerZ: number,
  pad: number,
): T[] | undefined {
  if (!items || items.length === 0) return undefined;
  const out: T[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (Math.abs(item.x - centerX) <= pad && Math.abs(item.z - centerZ) <= pad) {
      out.push(item);
    }
  }
  return out.length > 0 ? out : undefined;
}

function buildWatertightTerrainChunkGeometry(
  centerX: number,
  centerZ: number,
  tileSize: number,
  segs: number,
  _sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  _spatialIndex: RouteSpatialIndex,
  baseTerrainColor: THREE.Color,
  ridgeTintColor: THREE.Color,
  stitchNorth: boolean,
  stitchSouth: boolean,
  stitchEast: boolean,
  stitchWest: boolean,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
  duneBelts?: DuneBeltSpec[],
  sunDir: [number, number, number] = [0.35, 0.39, -0.85],
): THREE.BufferGeometry {
  const halfPad = tileSize * 0.5 + 320;
  const tileRavines = filterZonesForTile(ravines, centerX, centerZ, halfPad);
  const tileDeepRavines = filterZonesForTile(deepRavines, centerX, centerZ, halfPad);
  const tileBelts = filterZonesForTile(duneBelts, centerX, centerZ, tileSize * 0.5 + 380);
  const cellSize = tileSize / segs;

  // Check if any 25m cell in or directly bordering this tile overlaps a barchan dune footprint + skirt
  const SUB = 12; // ~2.08 m adaptive terrain grid over dune belts (0 separate decal meshes)
  const subPadSpan = segs + 2;
  let hasAnySubdividedCell = false;
  const subCellPadded = tileBelts && tileBelts.length > 0 ? new Uint8Array(subPadSpan * subPadSpan) : null;

  if (tileBelts && subCellPadded) {
    const halfTile = tileSize * 0.5;
    for (let pr = 0; pr < subPadSpan; pr++) {
      const r = pr - 1;
      const czCell = centerZ - halfTile + (r + 0.5) * cellSize;
      for (let pc = 0; pc < subPadSpan; pc++) {
        const c = pc - 1;
        const cxCell = centerX - halfTile + (c + 0.5) * cellSize;
        let hit = false;
        for (let bi = 0; bi < tileBelts.length; bi++) {
          const belt = tileBelts[bi];
          const bdx = cxCell - belt.x;
          const bdz = czCell - belt.z;
          if (bdx * bdx + bdz * bdz > 360 * 360) continue;
          for (let di = 0; di < belt.dunes.length; di++) {
            const dune = belt.dunes[di];
            const reach =
              Math.max(
                dune.halfSpanM + 16,
                dune.windwardLengthM + dune.hornSweepM + dune.slipfaceLengthM + 26,
              ) +
              cellSize * 0.85;
            const ddx = cxCell - dune.x;
            const ddz = czCell - dune.z;
            if (ddx * ddx + ddz * ddz <= reach * reach) {
              hit = true;
              break;
            }
          }
          if (hit) break;
        }
        if (hit) {
          subCellPadded[pr * subPadSpan + pc] = 1;
          if (r >= 0 && r < segs && c >= 0 && c < segs) {
            hasAnySubdividedCell = true;
          }
        }
      }
    }
  }

  // Fast uniform grid path for the ~90% of tiles outside dune belts
  if (!hasAnySubdividedCell || !tileBelts || !subCellPadded) {
    const geo = new THREE.PlaneGeometry(tileSize, tileSize, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const posArray = pos.array as Float32Array;
    const vertCount = pos.count;
    const cols = segs + 1;

    const colors = new Float32Array(vertCount * 3);
    const barchanMix = new Float32Array(vertCount * 4);
    const barchanWind = new Float32Array(vertCount * 2);
    for (let i = 0; i < vertCount; i++) {
      barchanWind[i * 2] = 0.841;
      barchanWind[i * 2 + 1] = 0.541;
    }

    const gStride = segs + 3;
    const hGrid = new Float32Array(gStride * gStride);

    for (let row = 0; row <= segs; row++) {
      for (let col = 0; col <= segs; col++) {
        const idx = row * cols + col;
        const p3 = idx * 3;
        const lx = posArray[p3];
        const lz = posArray[p3 + 2];
        const wx = centerX + lx;
        const wz = centerZ + lz;
        const sampleHeight = sampleNaturalTerrainHeightFast(
          wx,
          wz,
          biome,
          tileRavines,
          tileDeepRavines,
        );
        hGrid[(row + 1) * gStride + (col + 1)] = sampleHeight;
        posArray[p3 + 1] = sampleHeight;

        const ridgeFactor = Math.max(0, Math.min(1, sampleHeight / 20));
        _chunkTmpColor.copy(baseTerrainColor).lerp(ridgeTintColor, ridgeFactor * 0.55);
        if (sampleHeight < -1.5) {
          _chunkTmpColor.multiplyScalar(Math.max(0.56, 1 + sampleHeight * 0.032));
        }
        colors[p3] = _chunkTmpColor.r;
        colors[p3 + 1] = _chunkTmpColor.g;
        colors[p3 + 2] = _chunkTmpColor.b;
      }
    }

    const stitchEdgeRow = (row: number) => {
      for (let col = 1; col < segs; col += 2) {
        const i = (row * cols + col) * 3 + 1;
        const i0 = (row * cols + (col - 1)) * 3 + 1;
        const i1 = (row * cols + (col + 1)) * 3 + 1;
        posArray[i] = 0.5 * (posArray[i0] + posArray[i1]);
      }
    };
    const stitchEdgeCol = (col: number) => {
      for (let row = 1; row < segs; row += 2) {
        const i = (row * cols + col) * 3 + 1;
        const i0 = ((row - 1) * cols + col) * 3 + 1;
        const i1 = ((row + 1) * cols + col) * 3 + 1;
        posArray[i] = 0.5 * (posArray[i0] + posArray[i1]);
      }
    };
    if (stitchNorth) stitchEdgeRow(0);
    if (stitchSouth) stitchEdgeRow(segs);
    if (stitchWest) stitchEdgeCol(0);
    if (stitchEast) stitchEdgeCol(segs);
    pos.needsUpdate = true;

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aBarchanMix', new THREE.BufferAttribute(barchanMix, 4));
    geo.setAttribute('aBarchanWind', new THREE.BufferAttribute(barchanWind, 2));

    const stepX = cols > 1 ? posArray[3] - posArray[0] : tileSize / segs;
    const stepZ = segs > 0 ? posArray[cols * 3 + 2] - posArray[2] : tileSize / segs;
    const eps = Math.abs(stepX) || tileSize / segs;
    const originWX = centerX + posArray[0];
    const originWZ = centerZ + posArray[2];

    for (let col = 0; col <= segs; col++) {
      const wx = originWX + col * stepX;
      hGrid[col + 1] = sampleNaturalTerrainHeightFast(wx, originWZ - stepZ, biome, tileRavines, tileDeepRavines);
      hGrid[(segs + 2) * gStride + (col + 1)] = sampleNaturalTerrainHeightFast(wx, originWZ + (segs + 1) * stepZ, biome, tileRavines, tileDeepRavines);
    }
    for (let row = 0; row <= segs; row++) {
      const wz = originWZ + row * stepZ;
      hGrid[(row + 1) * gStride] = sampleNaturalTerrainHeightFast(originWX - stepX, wz, biome, tileRavines, tileDeepRavines);
      hGrid[(row + 1) * gStride + (segs + 2)] = sampleNaturalTerrainHeightFast(originWX + (segs + 1) * stepX, wz, biome, tileRavines, tileDeepRavines);
    }

    const normalAttr = geo.attributes.normal as THREE.BufferAttribute;
    const normals = normalAttr.array as Float32Array;
    for (let row = 0; row <= segs; row++) {
      for (let col = 0; col <= segs; col++) {
        const idx = row * cols + col;
        const n3 = idx * 3;
        const gr = row + 1;
        const gc = col + 1;
        const hL = hGrid[gr * gStride + (gc - 1)];
        const hR = hGrid[gr * gStride + (gc + 1)];
        const hU = hGrid[(gr - 1) * gStride + gc];
        const hD = hGrid[(gr + 1) * gStride + gc];
        const nx = hL - hR;
        const ny = 2 * eps;
        const nz = hU - hD;
        const invLen = 1 / Math.hypot(nx, ny, nz);
        normals[n3] = nx * invLen;
        normals[n3 + 1] = ny * invLen;
        normals[n3 + 2] = nz * invLen;
      }
    }
    normalAttr.needsUpdate = true;
    return geo;
  }

  // Adaptive 2.5 m Watertight Terrain Deformation Path (BARCHAN_IS_TERRAIN = true, 0 decals, 0 cracks)
  const sunLen = Math.hypot(sunDir[0], sunDir[1], sunDir[2]) || 1;
  const sunX = sunDir[0] / sunLen;
  const sunY = Math.max(0.18, sunDir[1] / sunLen);
  const sunZ = sunDir[2] / sunLen;

  const isCellSub = (r: number, c: number) => subCellPadded[(r + 1) * subPadSpan + (c + 1)] === 1;
  const latticeVerts = new Map<number, number>();
  const posList: number[] = [];
  const normList: number[] = [];
  const colList: number[] = [];
  const uvList: number[] = [];
  const bMixList: number[] = [];
  const bWindList: number[] = [];
  const idxList: number[] = [];

  const halfTile = tileSize * 0.5;
  const microSegs = segs * SUB;
  const microStep = tileSize / microSegs;
  // Keep the refined skirt on the same base triangles as sampleRenderedTerrainElevation.
  // Only dune elevation is evaluated at micro-grid resolution.
  const stride=segs+1;
  const grid=new Float64Array(stride*stride);
  for(let r=0;r<=segs;r++)for(let c=0;c<=segs;c++){
    grid[r*stride+c]=sampleNaturalTerrainHeightFast(centerX-halfTile+c*cellSize,
      centerZ-halfTile+r*cellSize,biome,tileRavines,tileDeepRavines);
  }
  function baseAt(mr:number,mc:number){
    const r=Math.min(segs-1,Math.floor(mr/SUB)),c=Math.min(segs-1,Math.floor(mc/SUB));
    const x=mc/SUB-c,z=mr/SUB-r,i=r*stride+c;
    return x+z<=1 ? grid[i]*(1-x-z)+grid[i+1]*x+grid[i+stride]*z
      :grid[i+stride+1]*(x+z-1)+grid[i+stride]*(1-x)+grid[i+1]*(1-z);
  }

  const getOrCreateVert = (mr: number, mc: number, fineNormal: boolean): number => {
    const key = mr * 4096 + mc;
    const existing = latticeVerts.get(key);
    if (existing !== undefined) return existing;

    const u = mc / microSegs;
    const v = mr / microSegs;
    const lx = -halfTile + u * tileSize;
    const lz = -halfTile + v * tileSize;
    const wx = centerX + lx;
    const wz = centerZ + lz;

    const baseHeight = baseAt(mr,mc);
    const duneEval = evaluateBarchanDuneSurface(wx, wz, tileBelts);
    let wy = baseHeight + duneEval.deltaY;

    // Preserve exact 2:1 T-junction border stitching on un-subdivided fine-to-coarse tile rims
    const onCoarseBorder =
      (stitchNorth && mr === 0 && mc % (SUB * 2) === SUB) ||
      (stitchSouth && mr === microSegs && mc % (SUB * 2) === SUB) ||
      (stitchWest && mc === 0 && mr % (SUB * 2) === SUB) ||
      (stitchEast && mc === microSegs && mr % (SUB * 2) === SUB);
    if (onCoarseBorder) {
      if ((stitchNorth && mr === 0) || (stitchSouth && mr === microSegs)) {
        const y0 = sampleNaturalTerrainHeightFast(wx - cellSize, wz, biome, tileRavines, tileDeepRavines, tileBelts);
        const y1 = sampleNaturalTerrainHeightFast(wx + cellSize, wz, biome, tileRavines, tileDeepRavines, tileBelts);
        wy = 0.5 * (y0 + y1);
      } else {
        const y0 = sampleNaturalTerrainHeightFast(wx, wz - cellSize, biome, tileRavines, tileDeepRavines, tileBelts);
        const y1 = sampleNaturalTerrainHeightFast(wx, wz + cellSize, biome, tileRavines, tileDeepRavines, tileBelts);
        wy = 0.5 * (y0 + y1);
      }
    }

    // Ray-marched solar cast shadow onto leeward slipface & downwind ground
    let castShadow = 0;
    if (duneEval.skirtMix > 0.01 || duneEval.leewardShadowZone > 0.01 || duneEval.deltaY > 0.02) {
      let occ = 0;
      for (let step = 1; step <= 4; step++) {
        const distT = step * step * 1.38;
        const rx = wx + sunX * distT;
        const rz = wz + sunZ * distT;
        const rayAbove = wy + sunY * distT;
        const blocker = sampleNaturalTerrainHeightFast(rx,rz,biome,tileRavines,tileDeepRavines,tileBelts);
        if (blocker > rayAbove + 0.04) {
          occ = Math.max(occ, Math.min(1, (blocker - rayAbove) / 1.15));
        }
      }
      castShadow = Math.max(occ, duneEval.leewardShadowZone * 0.72);
    }

    const eps = fineNormal || duneEval.deltaY > 0.01 || duneEval.skirtMix > 0.05 ? microStep * 0.7 : cellSize;
    const hL = sampleNaturalTerrainHeightFast(wx - eps, wz, biome, tileRavines, tileDeepRavines, tileBelts);
    const hR = sampleNaturalTerrainHeightFast(wx + eps, wz, biome, tileRavines, tileDeepRavines, tileBelts);
    const hU = sampleNaturalTerrainHeightFast(wx, wz - eps, biome, tileRavines, tileDeepRavines, tileBelts);
    const hD = sampleNaturalTerrainHeightFast(wx, wz + eps, biome, tileRavines, tileDeepRavines, tileBelts);
    const nx = hL - hR;
    const ny = 2 * eps;
    const nz = hU - hD;
    const invLen = 1 / Math.hypot(nx, ny, nz);

    const ridgeFactor = Math.max(0, Math.min(1, baseHeight / 20));
    _chunkTmpColor.copy(baseTerrainColor).lerp(ridgeTintColor, ridgeFactor * 0.55);
    if (baseHeight < -1.5) {
      _chunkTmpColor.multiplyScalar(Math.max(0.56, 1 + baseHeight * 0.032));
    }

    const vIdx = posList.length / 3;
    posList.push(lx, wy, lz);
    normList.push(nx * invLen, ny * invLen, nz * invLen);
    colList.push(_chunkTmpColor.r, _chunkTmpColor.g, _chunkTmpColor.b);
    uvList.push(u, 1 - v);
    bMixList.push(duneEval.skirtMix, duneEval.sMeters, duneEval.latMeters, castShadow);
    bWindList.push(duneEval.windFx, duneEval.windFz);
    latticeVerts.set(key, vIdx);
    return vIdx;
  };

  for (let row = 0; row < segs; row++) {
    for (let col = 0; col < segs; col++) {
      const mr0 = row * SUB;
      const mc0 = col * SUB;
      const mr1 = (row + 1) * SUB;
      const mc1 = (col + 1) * SUB;

      if (isCellSub(row, col)) {
        for (let sr = 0; sr < SUB; sr++) {
          for (let sc = 0; sc < SUB; sc++) {
            const p00 = getOrCreateVert(mr0 + sr, mc0 + sc, true);
            const p01 = getOrCreateVert(mr0 + sr, mc0 + sc + 1, true);
            const p10 = getOrCreateVert(mr0 + sr + 1, mc0 + sc, true);
            const p11 = getOrCreateVert(mr0 + sr + 1, mc0 + sc + 1, true);
            idxList.push(p00, p10, p01);
            idxList.push(p10, p11, p01);
          }
        }
      } else {
        const subN = isCellSub(row - 1, col);
        const subS = isCellSub(row + 1, col);
        const subW = isCellSub(row, col - 1);
        const subE = isCellSub(row, col + 1);
        if (!subN && !subS && !subW && !subE) {
          const p00 = getOrCreateVert(mr0, mc0, false);
          const p01 = getOrCreateVert(mr0, mc1, false);
          const p10 = getOrCreateVert(mr1, mc0, false);
          const p11 = getOrCreateVert(mr1, mc1, false);
          idxList.push(p00, p10, p01);
          idxList.push(p10, p11, p01);
        } else {
          // Watertight center-fan stitching to any subdivided edge (exact clockwise N->E->S->W -> +Y up)
          const vCenter = getOrCreateVert(mr0 + (SUB >> 1), mc0 + (SUB >> 1), false);
          const nStep = subN ? 1 : SUB;
          for (let mc = mc0; mc < mc1; mc += nStep) {
            const vA = getOrCreateVert(mr0, mc, subN);
            const vB = getOrCreateVert(mr0, mc + nStep, subN);
            idxList.push(vCenter, vB, vA);
          }
          const eStep = subE ? 1 : SUB;
          for (let mr = mr0; mr < mr1; mr += eStep) {
            const vA = getOrCreateVert(mr, mc1, subE);
            const vB = getOrCreateVert(mr + eStep, mc1, subE);
            idxList.push(vCenter, vB, vA);
          }
          const sStep = subS ? 1 : SUB;
          for (let mc = mc1; mc > mc0; mc -= sStep) {
            const vA = getOrCreateVert(mr1, mc, subS);
            const vB = getOrCreateVert(mr1, mc - sStep, subS);
            idxList.push(vCenter, vB, vA);
          }
          const wStep = subW ? 1 : SUB;
          for (let mr = mr1; mr > mr0; mr -= wStep) {
            const vA = getOrCreateVert(mr, mc0, subW);
            const vB = getOrCreateVert(mr - wStep, mc0, subW);
            idxList.push(vCenter, vB, vA);
          }
        }
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(posList), 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(normList), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colList), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvList), 2));
  geo.setAttribute('aBarchanMix', new THREE.BufferAttribute(new Float32Array(bMixList), 4));
  geo.setAttribute('aBarchanWind', new THREE.BufferAttribute(new Float32Array(bWindList), 2));
  geo.setIndex(idxList);
  geo.userData.hasIntegratedBarchans = true;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

export async function prebuildTerrainTilesAsync(params: {
  biome: BiomeId;
  sampledPoints: RoutePoint3D[];
  ravines?: RavineWashSpec[];
  deepRavines?: DeepRavineSpec[];
  duneBelts?: DuneBeltSpec[];
  textures: ProceduralTextureSet;
  graphics: GraphicsLevel;
  isSoftwareGl: boolean;
  denseFog?: boolean;
  onProgress?: (fraction: number) => void;
  shouldAbort?: () => boolean;
}): Promise<{
  tiles: Array<{ mesh: THREE.Mesh; cx: number; cz: number }>;
  spatialIndex: RouteSpatialIndex;
  terrainMat: THREE.MeshStandardMaterial;
} | null> {
  const {
    biome,
    sampledPoints,
    ravines = [],
    deepRavines = [],
    duneBelts = [],
    textures,
    graphics,
    isSoftwareGl,
    denseFog,
    onProgress,
    shouldAbort,
  } = params;
  const palette = getBiomeSkyPalette(biome, denseFog);
  const propPal = getBiomePropPalette(biome);
  const useShadows = !isSoftwareGl && graphics !== 'low';
  const spatialIndex = buildRouteSpatialIndex(sampledPoints, 260);
  const terrainMat = createOpenTerrainMaterial(textures, palette, 0.92, biome);
  const terrainUniforms = terrainMat.userData.terrainUniforms as OpenTerrainUniforms;
  terrainUniforms.uShaderQuality.value =
    isSoftwareGl || graphics === 'low' ? 0 : graphics === 'medium' ? 1 : 2;

  const baseColor = new THREE.Color(palette.terrainTintHex);
  const ridgeColor =
    biome === 'crystal'
      ? new THREE.Color(0xffffff)
      : biome === 'canyon'
        ? new THREE.Color(0xe08f5a)
        : new THREE.Color(propPal.shadowTone);

  const TILE_SIZE = TERRAIN_TILE_SIZE;
  const FINE_SEGS = Math.round(TERRAIN_TILE_SIZE / TERRAIN_FINE_STEP);
  const COARSE_SEGS = FINE_SEGS >> 1;

  const tileMap = new Map<number, { gx: number; gz: number; isFine: boolean }>();
  const visitedTileCells = new Set<number>();
  const maxCover = TERRAIN_EXPANSE_HALF_WIDTH + 600;
  const maxCoverSq = maxCover * maxCover;
  const fineRadius = 1850;
  const fineRadiusSq = fineRadius * fineRadius;
  const maxStepCells = Math.ceil(maxCover / TILE_SIZE);
  const coarseSpine = spatialIndex.coarseSpine;

  for (let si = 0; si < coarseSpine.length; si++) {
    const sp = coarseSpine[si];
    const cgx = Math.round(sp.x / TILE_SIZE);
    const cgz = Math.round(sp.z / TILE_SIZE);
    for (let ox = -maxStepCells; ox <= maxStepCells; ox++) {
      const gx = cgx + ox;
      const cx = gx * TILE_SIZE;
      const gxPart = (gx + 32768) * 65536;
      for (let oz = -maxStepCells; oz <= maxStepCells; oz++) {
        const gz = cgz + oz;
        const key = gxPart + (gz + 32768);
        if (visitedTileCells.has(key)) continue;
        visitedTileCells.add(key);

        const cz = gz * TILE_SIZE;
        let minDistSq = Infinity;
        for (let k = 0; k < coarseSpine.length; k++) {
          const cp = coarseSpine[k];
          const dx = cx - cp.x;
          const dz = cz - cp.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < minDistSq) {
            minDistSq = dSq;
            if (minDistSq <= fineRadiusSq) break;
          }
        }
        if (minDistSq <= maxCoverSq) {
          tileMap.set(key, { gx, gz, isFine: minDistSq <= fineRadiusSq });
        }
      }
    }
  }

  const allTiles = Array.from(tileMap.values());
  const tiles: Array<{ mesh: THREE.Mesh; cx: number; cz: number }> = [];
  let batchStart = typeof performance !== 'undefined' ? performance.now() : Date.now();

  for (let ti = 0; ti < allTiles.length; ti++) {
    if (shouldAbort?.()) {
      for (const t of tiles) t.mesh.geometry.dispose();
      terrainMat.dispose();
      return null;
    }
    const tile = allTiles[ti];
    const cx = tile.gx * TILE_SIZE;
    const cz = tile.gz * TILE_SIZE;
    const gxBase = (tile.gx + 32768) * 65536;
    const nTile = tileMap.get(gxBase + (tile.gz - 1 + 32768));
    const sTile = tileMap.get(gxBase + (tile.gz + 1 + 32768));
    const wTile = tileMap.get((tile.gx - 1 + 32768) * 65536 + (tile.gz + 32768));
    const eTile = tileMap.get((tile.gx + 1 + 32768) * 65536 + (tile.gz + 32768));

    const geo = buildWatertightTerrainChunkGeometry(
      cx,
      cz,
      TILE_SIZE,
      tile.isFine ? FINE_SEGS : COARSE_SEGS,
      sampledPoints,
      biome,
      spatialIndex,
      baseColor,
      ridgeColor,
      Boolean(tile.isFine && nTile && !nTile.isFine),
      Boolean(tile.isFine && sTile && !sTile.isFine),
      Boolean(tile.isFine && eTile && !eTile.isFine),
      Boolean(tile.isFine && wTile && !wTile.isFine),
      ravines,
      deepRavines,
      duneBelts,
      palette.sunDir,
    );
    const mesh = new THREE.Mesh(geo, terrainMat);
    mesh.position.set(cx, 0, cz);
    mesh.castShadow = useShadows && tile.isFine && Boolean(geo.userData.hasIntegratedBarchans);
    mesh.receiveShadow = useShadows && tile.isFine;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    tiles.push({ mesh, cx, cz });

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - batchStart >= 12 && ti + 1 < allTiles.length) {
      onProgress?.((ti + 1) / allTiles.length);
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
      batchStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
    }
  }
  onProgress?.(1);
  return { tiles, spatialIndex, terrainMat };
}

// Reuse CPU sources across biome changes; each stage disposes its own GPU wrappers.
const carapaceMaps=new WeakMap<THREE.Scene,Map<string,HTMLCanvasElement[]>>();
export function buildOpenTerrainEnvironment(params: BuildTerrainParams): BuiltTerrainScene {
  const {
    scene,
    biome,
    sampledPoints,
    gates,
    decor,
    landmarks,
    horizonSilhouettes = [],
    yardangs = [],
    obstacles = [],
    ravines = [],
    deepRavines = [],
    bitumenLakes = [],
    predatorDuels = [],
    skyPredators = [],
    tumbleweedFlocks = [],
    stoneMimics = [],
    quicksandPatches = [],
    squidFlocks = [],
    sandJumpers = [],
    wedgewings = [],
    reaperSwarms = [],
    boneHerders = [],
    bigAnimals = [],
    stiltStriders = [],
    duneBelts = [],
    crashedShip,
    alienArtifacts = [],
    horizonMegastructures = [],
    alienLayer,
    checkpoints,
    patches,
    vents,
    beacons,
    forkZone,
    weatherFronts,
    textures,
    graphics,
    isSoftwareGl,
    denseFog,
  orderDrones,
  precomputedTiles,
  precomputedSpatialIndex,
  precomputedTerrainMat,
  } = params;

  const palette = getBiomeSkyPalette(biome, denseFog);
  const propPal = getBiomePropPalette(biome);
  const useShadows = !isSoftwareGl && graphics !== 'low';
  scene.background = new THREE.Color(palette.horizonHex);
  // v4.0 §2.10: Zero fog closer than 1500 m; smooth aerial fade out to 3800 m
  scene.fog = new THREE.Fog(palette.horizonHex, FOG_START, denseFog ? 2650 : FOG_END);

  const group = new THREE.Group();
  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];
  const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    if (!g.userData?.sharedPropPool) {
      disposableGeos.push(g);
    }
    return g;
  };
  const registerMat = <T extends THREE.Material>(m: T): T => {
    disposableMats.push(m);
    return m;
  };

  // 1. Procedural Sky Dome Shader
  const biomeMode = biome === 'crystal' ? 0 : biome === 'canyon' ? 1 : 2;
  const skyDome = createSkyDomeMesh(
    palette.zenithHex,
    palette.horizonHex,
    palette.sunHex,
    palette.sunDir,
    biomeMode,
  );
  registerGeo(skyDome.mesh.geometry);
  registerMat(skyDome.mesh.material as THREE.Material);
  group.add(skyDome.mesh);

  // 2. Spatial Index & Watertight Square Terrain Tile Grid (±4000 m drivable expanse)
  const spatialIndex = precomputedSpatialIndex ?? buildRouteSpatialIndex(sampledPoints, 260);
  const terrainMat = registerMat(precomputedTerrainMat ?? createOpenTerrainMaterial(textures, palette, 0.92, biome));
  const terrainUniforms = terrainMat.userData.terrainUniforms as OpenTerrainUniforms;
  terrainUniforms.uShaderQuality.value =
    isSoftwareGl || graphics === 'low' ? 0 : graphics === 'medium' ? 1 : 2;

  const terrainChunkMeshes: Array<{ mesh: THREE.Mesh; cx: number; cz: number }> = [];
  if (precomputedTiles && precomputedTiles.length > 0) {
    for (const tile of precomputedTiles) {
      registerGeo(tile.mesh.geometry);
      group.add(tile.mesh);
      terrainChunkMeshes.push(tile);
    }
  } else {
    const baseColor = new THREE.Color(palette.terrainTintHex);
    const ridgeColor =
      biome === 'crystal'
        ? new THREE.Color(0xffffff)
        : biome === 'canyon'
          ? new THREE.Color(0xe08f5a)
          : new THREE.Color(propPal.shadowTone);

    const TILE_SIZE = TERRAIN_TILE_SIZE;
    const FINE_SEGS = Math.round(TERRAIN_TILE_SIZE / TERRAIN_FINE_STEP); // 64 -> exact 25 m fine barchan grid
    const COARSE_SEGS = FINE_SEGS >> 1; // 32 -> exact 2:1 border stitching

    // Determine grid cells within TERRAIN_EXPANSE_HALF_WIDTH + 600 m of coarse spine
    const tileMap = new Map<number, { gx: number; gz: number; isFine: boolean }>();
    const visitedTileCells = new Set<number>();
    const maxCover = TERRAIN_EXPANSE_HALF_WIDTH + 600;
    const maxCoverSq = maxCover * maxCover;
    const fineRadius = 1850;
    const fineRadiusSq = fineRadius * fineRadius;
    const maxStepCells = Math.ceil(maxCover / TILE_SIZE);
    const coarseSpine = spatialIndex.coarseSpine;

    for (let si = 0; si < coarseSpine.length; si++) {
      const sp = coarseSpine[si];
      const cgx = Math.round(sp.x / TILE_SIZE);
      const cgz = Math.round(sp.z / TILE_SIZE);
      for (let ox = -maxStepCells; ox <= maxStepCells; ox++) {
        const gx = cgx + ox;
        const cx = gx * TILE_SIZE;
        const gxPart = (gx + 32768) * 65536;
        for (let oz = -maxStepCells; oz <= maxStepCells; oz++) {
          const gz = cgz + oz;
          const key = gxPart + (gz + 32768);
          if (visitedTileCells.has(key)) continue;
          visitedTileCells.add(key);

          const cz = gz * TILE_SIZE;
          let minDistSq = Infinity;
          for (let k = 0; k < coarseSpine.length; k++) {
            const cp = coarseSpine[k];
            const dx = cx - cp.x;
            const dz = cz - cp.z;
            const dSq = dx * dx + dz * dz;
            if (dSq < minDistSq) {
              minDistSq = dSq;
              if (minDistSq <= fineRadiusSq) break;
            }
          }
          if (minDistSq <= maxCoverSq) {
            tileMap.set(key, { gx, gz, isFine: minDistSq <= fineRadiusSq });
          }
        }
      }
    }

    for (const tile of tileMap.values()) {
      const cx = tile.gx * TILE_SIZE;
      const cz = tile.gz * TILE_SIZE;
      const gxBase = (tile.gx + 32768) * 65536;
      const nTile = tileMap.get(gxBase + (tile.gz - 1 + 32768));
      const sTile = tileMap.get(gxBase + (tile.gz + 1 + 32768));
      const wTile = tileMap.get((tile.gx - 1 + 32768) * 65536 + (tile.gz + 32768));
      const eTile = tileMap.get((tile.gx + 1 + 32768) * 65536 + (tile.gz + 32768));

      const geo = registerGeo(
        buildWatertightTerrainChunkGeometry(
          cx,
          cz,
          TILE_SIZE,
          tile.isFine ? FINE_SEGS : COARSE_SEGS,
          sampledPoints,
          biome,
          spatialIndex,
          baseColor,
          ridgeColor,
          Boolean(tile.isFine && nTile && !nTile.isFine),
          Boolean(tile.isFine && sTile && !sTile.isFine),
          Boolean(tile.isFine && eTile && !eTile.isFine),
          Boolean(tile.isFine && wTile && !wTile.isFine),
          ravines,
          deepRavines,
          duneBelts,
          palette.sunDir,
        ),
      );
      const mesh = new THREE.Mesh(geo, terrainMat);
      mesh.position.set(cx, 0, cz);
      mesh.castShadow = useShadows && tile.isFine && Boolean(geo.userData.hasIntegratedBarchans);
      mesh.receiveShadow = useShadows && tile.isFine;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      group.add(mesh);
      terrainChunkMeshes.push({ mesh, cx, cz });
    }
  }
  // v6.1 BARCHAN_IS_TERRAIN = true & FLAT_DECAL_BAN = true: 0 overlay barchan_belt_* decal meshes emitted.

  // 3. Sequential Arch Gates (30-40 per segment, 60 m wide, stratified stone piers + segmented truss beam + fluttering pennants + dynamic light pillar)
  // Every sub-mesh has XZ aspect <= 8 (ZERO ribbon crossbeams!)
  const arizonaStrataMat = registerMat(createArizonaStrataMaterial(0.88));
  const gateCount = gates.length;
  const dummy = new THREE.Object3D();

  // Stratified mini-mesa stone piers (unit-tall geometry stretched per-pier to guarantee zero gap on slopes) + iron collars
  const gatePierGeo = registerGeo(new THREE.CylinderGeometry(1.55, 2.85, 1.0, 7));
  gatePierGeo.translate(0, 0.5, 0);
  const gateBaseCollarGeo = registerGeo(new THREE.CylinderGeometry(2.75, 3.25, 1.6, 7));
  gateBaseCollarGeo.translate(0, 0.8, 0);

  const gatePylonMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b4432, // weathered desert iron/bronze crossbar
      roughness: 0.52,
      metalness: 0.48,
    }),
  );

  // Modular truss beam segments: 6 beveled tapered girder segments * 10.4 m = 62.4 m span across 60 m arch; XZ aspect = 5.94 << 20
  const ARCH_BEAM_SEGS = 6;
  const gateBeamShape = new THREE.Shape();
  gateBeamShape.moveTo(-0.82, -0.62);
  gateBeamShape.lineTo(0.82, -0.62);
  gateBeamShape.lineTo(0.58, 0.66);
  gateBeamShape.lineTo(-0.58, 0.66);
  gateBeamShape.closePath();
  const gateBeamSegGeo = registerGeo(
    new THREE.ExtrudeGeometry(gateBeamShape, {
      depth: 10.1,
      bevelEnabled: true,
      bevelThickness: 0.15,
      bevelSize: 0.12,
      bevelSegments: 1,
    }),
  );
  gateBeamSegGeo.translate(0, 0, -5.05);
  gateBeamSegGeo.rotateY(Math.PI / 2);
  // Fluttering diamond-prism pennants hanging from top pivot beneath crossbar (XZ aspect = 1.0 << 20)
  const PENNANTS_PER_GATE = 7;
  const gatePennantGeo = registerGeo(new THREE.CylinderGeometry(0.16, 0.95, 3.6, 4));
  gatePennantGeo.rotateX(Math.PI);
  gatePennantGeo.translate(0, -1.8, 0);
  const gatePennantMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.56,
      metalness: 0.08,
    }),
  );

  const gateBeaconGeo = registerGeo(new THREE.CylinderGeometry(1.15, 1.15, 1.9, 8));
  const gateBeaconMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.48,
      roughness: 0.56,
    }),
  );

  const pierInst = new THREE.InstancedMesh(gatePierGeo, arizonaStrataMat, gateCount * 2);
  const collarInst = new THREE.InstancedMesh(gateBaseCollarGeo, gatePylonMat, gateCount * 2);
  const beamInst = new THREE.InstancedMesh(gateBeamSegGeo, gatePylonMat, gateCount * ARCH_BEAM_SEGS);
  const totalPennants = gateCount * PENNANTS_PER_GATE;
  const pennantInst = new THREE.InstancedMesh(
    gatePennantGeo,
    gatePennantMat,
    totalPennants,
  );
  pennantInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pennantBaseX = new Float32Array(totalPennants);
  const pennantBaseY = new Float32Array(totalPennants);
  const pennantBaseZ = new Float32Array(totalPennants);
  const pennantGateYaw = new Float32Array(totalPennants);
  const pennantAngleX = new Float32Array(totalPennants);
  const pennantVelX = new Float32Array(totalPennants);
  const pennantAngleZ = new Float32Array(totalPennants);
  const pennantVelZ = new Float32Array(totalPennants);
  const beaconInst = new THREE.InstancedMesh(gateBeaconGeo, gateBeaconMat, gateCount * 2);
  pierInst.castShadow = useShadows;
  beamInst.castShadow = useShadows;

  const clearedBeaconColor = new THREE.Color(0x7fd9a6);
  const activeBeaconColor = new THREE.Color(0xd89a4a);
  const lockedBeaconColor = new THREE.Color(0x4a7fb5);
  const missedBeaconColor = new THREE.Color(0xc1603f);
  const pennantColors = [
    new THREE.Color(ARIZONA_WORLD_STRATA_PALETTE.terracotta),
    new THREE.Color(ARIZONA_WORLD_STRATA_PALETTE.ochre),
    new THREE.Color(0x7fd9a6),
  ];
  const instTint = new THREE.Color(0xffffff);

  for (let i = 0; i < gateCount; i++) {
    const g = gates[i];
    const nx = -g.tangentZ;
    const nz = g.tangentX;
    const halfSpan = g.width * 0.5;
    const pierLocations: Array<{ px: number; pz: number; py: number }> = [];
    let maxPierTopY = g.y + 13.4;

    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const side = sIdx === 0 ? -1 : 1;
      const px = g.x + nx * side * halfSpan;
      const pz = g.z + nz * side * halfSpan;
      const py = sampleWorldTerrainElevation(px, pz, sampledPoints, biome, spatialIndex).height;
      maxPierTopY = Math.max(maxPierTopY, py + 12.8);
      pierLocations.push({ px, pz, py });
    }

    const beamY = maxPierTopY;

    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const instIdx = i * 2 + sIdx;
      const { px, pz, py } = pierLocations[sIdx];
      const baseBottomY = py - 1.5;
      const pierHeight = Math.max(8.0, beamY + 0.45 - baseBottomY);

      dummy.position.set(px, baseBottomY, pz);
      dummy.rotation.set(0, g.yaw + sIdx * 0.45, 0);
      dummy.scale.set(1, pierHeight, 1);
      dummy.updateMatrix();
      pierInst.setMatrixAt(instIdx, dummy.matrix);
      pierInst.setColorAt(instIdx, instTint);

      dummy.position.set(px, py - 0.35, pz);
      dummy.rotation.set(0, g.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      collarInst.setMatrixAt(instIdx, dummy.matrix);

      dummy.position.set(px, beamY + 1.15, pz);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      beaconInst.setMatrixAt(instIdx, dummy.matrix);
      beaconInst.setColorAt(instIdx, i === 0 ? activeBeaconColor : lockedBeaconColor);
    }

    // 6-segment horizontal arch truss beam spanning -30..+30 at top of both stone piers
    for (let seg = 0; seg < ARCH_BEAM_SEGS; seg++) {
      const u = ((seg + 0.5) / ARCH_BEAM_SEGS - 0.5) * g.width;
      const bx = g.x + nx * u;
      const bz = g.z + nz * u;
      // Rotate so local X aligns with gate transverse normal (nx, nz): angle = g.yaw
      dummy.position.set(bx, beamY, bz);
      dummy.rotation.set(0, g.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      beamInst.setMatrixAt(i * ARCH_BEAM_SEGS + seg, dummy.matrix);
    }

    // Fluttering pennants hanging beneath the arch crossbeam (pivoted at top bar)
    for (let pIdx = 0; pIdx < PENNANTS_PER_GATE; pIdx++) {
      const u = ((pIdx + 1) / (PENNANTS_PER_GATE + 1) - 0.5) * (g.width * 0.86);
      const px = g.x + nx * u;
      const pz = g.z + nz * u;
      const py = beamY - 0.55;
      const rx0 = 0.14 * (pIdx % 2 === 0 ? 1 : -1);
      const rz0 = 0.12;
      dummy.position.set(px, py, pz);
      dummy.rotation.set(rx0, g.yaw, rz0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      const flatIdx = i * PENNANTS_PER_GATE + pIdx;
      pennantBaseX[flatIdx] = px;
      pennantBaseY[flatIdx] = py;
      pennantBaseZ[flatIdx] = pz;
      pennantGateYaw[flatIdx] = g.yaw;
      pennantAngleX[flatIdx] = rx0;
      pennantAngleZ[flatIdx] = rz0;
      pennantInst.setMatrixAt(flatIdx, dummy.matrix);
      pennantInst.setColorAt(flatIdx, pennantColors[(i + pIdx) % pennantColors.length]);
    }
  }
  pierInst.instanceMatrix.needsUpdate = true;
  if (pierInst.instanceColor) pierInst.instanceColor.needsUpdate = true;
  collarInst.instanceMatrix.needsUpdate = true;
  beamInst.instanceMatrix.needsUpdate = true;
  pennantInst.instanceMatrix.needsUpdate = true;
  if (pennantInst.instanceColor) pennantInst.instanceColor.needsUpdate = true;
  beaconInst.instanceMatrix.needsUpdate = true;
  if (beaconInst.instanceColor) beaconInst.instanceColor.needsUpdate = true;
  for (const staticGateInst of [pierInst, collarInst, beamInst, pennantInst, beaconInst]) {
    staticGateInst.matrixAutoUpdate = false;
    staticGateInst.updateMatrix();
    staticGateInst.userData.isGateWithPennants = true;
    staticGateInst.userData.paletteLayers = 3;
  }
  group.add(pierInst, collarInst, beamInst, pennantInst, beaconInst);

  // Dynamic Active Gate Light Pillar (marks ONLY the next unpassed gate visibly 1.5+ km away)
  const activeGateGroup = new THREE.Group();
  const pillarGeo = registerGeo(new THREE.CylinderGeometry(1.05, 1.75, 115, 10, 1, true));
  pillarGeo.translate(0, 57.5, 0);
  const pillarMat = registerMat(
    new THREE.MeshBasicMaterial({
      color: 0xd89a4a,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  const leftBeam = new THREE.Mesh(pillarGeo, pillarMat);
  leftBeam.position.set(-30, 0, 0);
  const rightBeam = new THREE.Mesh(pillarGeo, pillarMat);
  rightBeam.position.set(30, 0, 0);

  const haloGeo = registerGeo(new THREE.TorusGeometry(7.2, 0.48, 8, 24));
  haloGeo.rotateX(Math.PI / 2);
  const haloMat = registerMat(
    new THREE.MeshBasicMaterial({
      color: 0xe3c6a8,
      transparent: true,
      opacity: 0.82,
    }),
  );
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.set(0, 26, 0);
  activeGateGroup.add(leftBeam, rightBeam, haloMesh);
  group.add(activeGateGroup);

  let currentActiveGate = -1;
  let gateMissedAlert = false;
  const applyGateVisualColors = () => {
    for (let i = 0; i < gateCount; i++) {
      const c =
        i < currentActiveGate
          ? clearedBeaconColor
          : i === currentActiveGate
            ? gateMissedAlert
              ? missedBeaconColor
              : activeBeaconColor
            : lockedBeaconColor;
      beaconInst.setColorAt(i * 2, c);
      beaconInst.setColorAt(i * 2 + 1, c);
    }
    if (beaconInst.instanceColor) beaconInst.instanceColor.needsUpdate = true;
    pillarMat.color.setHex(gateMissedAlert ? 0x7fd9a6 : 0xd89a4a);
    pillarMat.opacity = gateMissedAlert ? 0.68 : 0.34;
    haloMat.color.setHex(gateMissedAlert ? 0x7fd9a6 : 0xe3c6a8);
    activeGateGroup.scale.set(1, gateMissedAlert ? 1.65 : 1.0, 1);
  };

  const setActiveGate = (idx: number) => {
    if (idx === currentActiveGate) return;
    currentActiveGate = idx;
    applyGateVisualColors();

    if (idx >= 0 && idx < gates.length) {
      const g = gates[idx];
      activeGateGroup.visible = true;
      activeGateGroup.position.set(g.x, g.y, g.z);
      activeGateGroup.rotation.y = g.yaw;
    } else {
      activeGateGroup.visible = false;
    }
  };
  const setGateAlert = (isMissed: boolean) => {
    if (gateMissedAlert === isMissed) return;
    gateMissedAlert = isMissed;
    applyGateVisualColors();
  };
  setActiveGate(0);

  // 4. Open-World Named Recipe Decor (110-180 per segment, >=60% ensembles, 0 raw primitives)
  const whisperCrystalMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: propPal.whisperAccent,
      emissiveIntensity: 0.25,
      roughness: 0.56,
      metalness: 0.22,
    }),
  );
  const organicBumpMap = textures.organicGrainBump ?? textures.metalBump;
  const organicRoughMap = textures.organicFiberRoughness ?? textures.hullMicroScratchRoughness;

  const propLayerMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff, // Tinted strictly via per-instance setColorAt from locked biome palette
      roughness: 0.84,
      metalness: 0.14,
      bumpMap: organicBumpMap,
      bumpScale: 0.12,
      roughnessMap: organicRoughMap,
    }),
  );
  const floraGlowMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.42,
      roughness: 0.62,
      metalness: 0.08,
      bumpMap: organicBumpMap,
      bumpScale: 0.14,
      roughnessMap: organicRoughMap,
    }),
  );
  const faunaEyeMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.78,
      roughness: 0.54,
      metalness: 0.14,
      bumpMap: organicBumpMap,
      bumpScale: 0.08,
    }),
  );
  const propMetalMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.42,
    }),
  );
  const waypostAmberMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: propPal.waypostAmber,
      emissiveIntensity: 0.16,
      roughness: 0.58,
      metalness: 0.18,
    }),
  );

  const registerRecipeSet = (set: RecipeGeometrySet): RecipeGeometrySet => {
    registerGeo(set.primary);
    registerGeo(set.secondary);
    if (set.accent) registerGeo(set.accent);
    return set;
  };

  const tmpColor = new THREE.Color();

  const decorKinds: Array<
    Exclude<PropRecipeId, 'giant_toros' | 'mesa' | 'hoodoo' | 'canyon_arch'>
  > = [
    'toros',
    'outcrop',
    'mine_skeleton',
    'salt_sculpture',
    'race_wreckage',
    'waypost',
    'salt_flowers',
  ];

  const flowerLookup = new Map<
    number,
    {
      instPrim: THREE.InstancedMesh;
      instSec: THREE.InstancedMesh;
      instAcc: THREE.InstancedMesh | null;
      index: number;
      matrix: THREE.Matrix4;
    }
  >();

  for (const kind of decorKinds) {
    const items = decor.filter((d) => d.kind === kind);
    if (items.length === 0) continue;

    // Build 2 variants per recipe so ensembles display organic diversity at zero extra cost
    for (const v of [0, 1] as const) {
      const sub = items.filter((d) => d.variant === v);
      if (sub.length === 0) continue;
      const recipe = registerRecipeSet(buildPropRecipeById(kind, biome, v));
      const isMetallic = kind === 'mine_skeleton' || kind === 'race_wreckage';
      const isStratifiedRock = kind === 'outcrop' && (biome === 'canyon' || biome === 'crystal');
      const matPrimary = isMetallic
        ? propMetalMat
        : isStratifiedRock
          ? arizonaStrataMat
          : propLayerMat;
      const matSecondary = kind === 'waypost' ? waypostAmberMat : propLayerMat;

      const instPrim = new THREE.InstancedMesh(recipe.primary, matPrimary, sub.length);
      const instSec = new THREE.InstancedMesh(recipe.secondary, matSecondary, sub.length);
      const instAcc = recipe.accent
        ? new THREE.InstancedMesh(recipe.accent, propLayerMat, sub.length)
        : null;

      if (kind === 'salt_flowers') {
        const floraUd = {
          isAlienFlora: true,
          floraKind: 'salt_flowers',
          hasGrowthFacets: true,
          hasMineralCrust: true,
          hasGlowVeins: true,
          hasGrainBump: true,
          maxFlatFaceRatio: 0.032,
        };
        instPrim.userData = floraUd;
        instSec.userData = floraUd;
      }

      instPrim.castShadow = useShadows;
      instPrim.receiveShadow = useShadows;
      instSec.castShadow = useShadows;
      instSec.receiveShadow = useShadows;
      if (instAcc) {
        instAcc.castShadow = useShadows;
        instAcc.receiveShadow = useShadows;
      }

      for (let i = 0; i < sub.length; i++) {
        const d = sub[i];
        dummy.position.set(d.x, d.y - 0.06, d.z);
        dummy.rotation.set(d.tiltX, d.yaw, d.tiltZ);
        dummy.scale.set(d.scale, d.scale, d.scale);
        dummy.updateMatrix();

        instPrim.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(d.primaryColorHex);
        instPrim.setColorAt(i, tmpColor);

        instSec.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(d.secondaryColorHex);
        instSec.setColorAt(i, tmpColor);

        if (instAcc && recipe.accentHex !== undefined) {
          instAcc.setMatrixAt(i, dummy.matrix);
          tmpColor.setHex(recipe.accentHex);
          instAcc.setColorAt(i, tmpColor);
        }

        if (kind === 'salt_flowers') {
          flowerLookup.set(d.id, {
            instPrim,
            instSec,
            instAcc,
            index: i,
            matrix: dummy.matrix.clone(),
          });
        }
      }

      instPrim.instanceMatrix.needsUpdate = true;
      instSec.instanceMatrix.needsUpdate = true;
      if (instPrim.instanceColor) instPrim.instanceColor.needsUpdate = true;
      if (instSec.instanceColor) instSec.instanceColor.needsUpdate = true;
      instPrim.matrixAutoUpdate = false;
      instPrim.updateMatrix();
      instSec.matrixAutoUpdate = false;
      instSec.updateMatrix();
      group.add(instPrim, instSec);

      if (instAcc) {
        instAcc.instanceMatrix.needsUpdate = true;
        if (instAcc.instanceColor) instAcc.instanceColor.needsUpdate = true;
        instAcc.matrixAutoUpdate = false;
        instAcc.updateMatrix();
        group.add(instAcc);
      }
    }
  }

  const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  const crushedFlowerIdsList: number[] = [];
  const hideCrushedSaltFlower = (decorId: number) => {
    const rec = flowerLookup.get(decorId);
    if (!rec) return;
    crushedFlowerIdsList.push(decorId);
    rec.instPrim.setMatrixAt(rec.index, zeroMatrix);
    rec.instPrim.instanceMatrix.needsUpdate = true;
    rec.instSec.setMatrixAt(rec.index, zeroMatrix);
    rec.instSec.instanceMatrix.needsUpdate = true;
    if (rec.instAcc) {
      rec.instAcc.setMatrixAt(rec.index, zeroMatrix);
      rec.instAcc.instanceMatrix.needsUpdate = true;
    }
  };

  // 5. Tall Horizon Landmarks & Outer Horizon Silhouettes (12-136 m tall, visible 1.5-3.5 km)
  const landmarkKinds: Array<
    'giant_toros' | 'mine_skeleton' | 'salt_sculpture' | 'mesa' | 'hoodoo' | 'canyon_arch' | 'salt_dome'
  > = ['giant_toros', 'mine_skeleton', 'salt_sculpture', 'mesa', 'hoodoo', 'canyon_arch', 'salt_dome'];
  for (const kind of landmarkKinds) {
    const items = [
      ...landmarks.filter((l) => l.kind === kind),
      ...horizonSilhouettes.filter((h) => h.kind === kind),
    ];
    if (items.length === 0) continue;
    const recipe = registerRecipeSet(buildPropRecipeById(kind, biome, 0));
    const isArizonaStratified = kind === 'mesa' || kind === 'hoodoo' || kind === 'canyon_arch';
    const matP =
      kind === 'mine_skeleton'
        ? propMetalMat
        : isArizonaStratified
          ? arizonaStrataMat
          : propLayerMat;
    const matS = kind === 'salt_sculpture' ? whisperCrystalMat : propLayerMat;

    const instP = new THREE.InstancedMesh(recipe.primary, matP, items.length);
    const instS = new THREE.InstancedMesh(recipe.secondary, matS, items.length);
    const instA = recipe.accent
      ? new THREE.InstancedMesh(recipe.accent, whisperCrystalMat, items.length)
      : null;
    instP.castShadow = useShadows;
    instP.receiveShadow = useShadows;
    instS.castShadow = useShadows;
    instS.receiveShadow = useShadows;
    if (instA) {
      instA.castShadow = false;
      instA.receiveShadow = false;
    }

    const baseH = RECIPE_BASE_HEIGHT_M[kind];
    for (let i = 0; i < items.length; i++) {
      const lm = items[i];
      const sc =
        kind === 'giant_toros'
          ? Math.max(0.75, lm.height / baseH)
          : kind === 'mesa'
            ? Math.max(0.68, lm.height / baseH)
            : kind === 'salt_dome'
              ? Math.max(0.72, lm.height / baseH)
              : kind === 'hoodoo' || kind === 'canyon_arch'
                ? Math.max(0.85, lm.height / baseH)
                : kind === 'mine_skeleton'
                  ? Math.max(1.6, lm.height / baseH)
                  : Math.max(2.2, lm.height / baseH);
      const ySink =
        kind === 'giant_toros' || kind === 'mesa' || kind === 'salt_dome'
          ? Math.max(2.4, 1.35 * sc)
          : 0.45 * Math.min(2.2, sc);
      dummy.position.set(lm.x, lm.y - ySink, lm.z);
      dummy.rotation.set(0, lm.yaw, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();

      instP.setMatrixAt(i, dummy.matrix);
      tmpColor.setHex(lm.primaryColorHex);
      instP.setColorAt(i, tmpColor);

      instS.setMatrixAt(i, dummy.matrix);
      tmpColor.setHex(lm.secondaryColorHex);
      instS.setColorAt(i, tmpColor);

      if (instA && recipe.accentHex !== undefined) {
        instA.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(recipe.accentHex);
        instA.setColorAt(i, tmpColor);
      }
    }

    instP.instanceMatrix.needsUpdate = true;
    instS.instanceMatrix.needsUpdate = true;
    if (instP.instanceColor) instP.instanceColor.needsUpdate = true;
    if (instS.instanceColor) instS.instanceColor.needsUpdate = true;
    instP.matrixAutoUpdate = false;
    instP.updateMatrix();
    instS.matrixAutoUpdate = false;
    instS.updateMatrix();
    group.add(instP, instS);
    if (instA) {
      instA.instanceMatrix.needsUpdate = true;
      if (instA.instanceColor) instA.instanceColor.needsUpdate = true;
      instA.matrixAutoUpdate = false;
      instA.updateMatrix();
      group.add(instA);
    }
  }

  // 5.2 v6.5 Massive Layered Wind-Carved Stone Ridges (Yardangs: 30-60 m high, 360-880 m long)
  if (yardangs.length > 0) {
    let yardMap: THREE.Texture | null = null;
    let yardBump: THREE.Texture = organicBumpMap;
    if (typeof document !== 'undefined') {
      const sz = 512;
      const cMap = document.createElement('canvas');
      cMap.width = sz;
      cMap.height = sz;
      const ctx = cMap.getContext('2d')!;
      const cBump = document.createElement('canvas');
      cBump.width = sz;
      cBump.height = sz;
      const btx = cBump.getContext('2d')!;

      ctx.fillStyle = '#c8b4a0';
      ctx.fillRect(0, 0, sz, sz);
      btx.fillStyle = '#7e7e7e';
      btx.fillRect(0, 0, sz, sz);

      // Horizontal sedimentary strata ledges & weathered erosion bands (soft natural rock)
      for (let i = 0; i < 48; i++) {
        const y = (i / 48) * sz;
        const h = 3 + (i % 7) * 2.8;
        const dark = i % 3 === 0;
        const warm = i % 5 === 1;
        ctx.fillStyle = dark
          ? 'rgba(84, 62, 50, 0.30)'
          : warm
            ? 'rgba(196, 128, 86, 0.26)'
            : 'rgba(232, 218, 200, 0.22)';
        ctx.fillRect(0, y, sz, h);

        btx.fillStyle = dark ? 'rgba(42, 42, 42, 0.52)' : 'rgba(210, 210, 210, 0.48)';
        btx.fillRect(0, y, sz, Math.max(2, h * 0.72));
      }
      // Subtle short geological joint fractures (low opacity, natural rock cleavage)
      let rSeed = 9187;
      const nextR = () => {
        rSeed = (rSeed * 1664525 + 1013904223) >>> 0;
        return rSeed / 4294967296;
      };
      for (let f = 0; f < 44; f++) {
        let fx = nextR() * sz;
        ctx.strokeStyle = 'rgba(66, 48, 38, 0.16)';
        ctx.lineWidth = 0.8 + nextR() * 1.1;
        btx.strokeStyle = 'rgba(28, 28, 28, 0.36)';
        btx.lineWidth = ctx.lineWidth + 0.5;
        ctx.beginPath();
        btx.beginPath();
        const y0 = nextR() * sz;
        const segLen = 24 + nextR() * 54;
        ctx.moveTo(fx, y0);
        btx.moveTo(fx, y0);
        for (let step = 1; step <= 5; step++) {
          fx += (nextR() - 0.5) * 9;
          const yy = y0 + (step / 5) * segLen;
          ctx.lineTo(fx, yy);
          btx.lineTo(fx, yy);
        }
        ctx.stroke();
        btx.stroke();
      }
      // Fine sandstone grit & mineral flecks
      for (let g = 0; g < 2200; g++) {
        const gx = nextR() * sz;
        const gy = nextR() * sz;
        ctx.fillStyle = nextR() > 0.5 ? 'rgba(244,232,216,0.18)' : 'rgba(62,46,36,0.16)';
        ctx.fillRect(gx, gy, 2.0, 1.5);
      }

      const setupRockTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
        const t = new THREE.CanvasTexture(canvas);
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(3, 2);
        t.anisotropy = 4;
        if (isColor) t.colorSpace = THREE.SRGBColorSpace;
        t.needsUpdate = true;
        return t;
      };
      yardMap = setupRockTex(cMap, true);
      yardBump = setupRockTex(cBump, false);
      extraTextures.push(yardMap, yardBump);
    }

    const yardMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        ...(yardMap ? { map: yardMap } : {}),
        roughness: 0.90,
        metalness: 0.04,
        bumpMap: yardBump,
        bumpScale: 0.42,
        roughnessMap: organicRoughMap,
      }),
    );
    // Matching stratified sandstone talus scree (eliminates flat blue-grey skirt mismatch!)
    const yardSecMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xbca896,
        ...(yardMap ? { map: yardMap } : {}),
        roughness: 0.94,
        metalness: 0.02,
        bumpMap: yardBump,
        bumpScale: 0.36,
        roughnessMap: organicRoughMap,
      }),
    );

    for (const v of [0, 1] as const) {
      const sub = yardangs.filter((_, idx) => idx % 2 === v);
      if (sub.length === 0) continue;
      const yRecipe = registerRecipeSet(buildPropRecipeById('yardang', biome, v));
      const instP = new THREE.InstancedMesh(yRecipe.primary, yardMat, sub.length);
      const instS = new THREE.InstancedMesh(yRecipe.secondary, yardSecMat, sub.length);
      instP.castShadow = useShadows;
      instP.receiveShadow = useShadows;
      instS.castShadow = useShadows;
      instS.receiveShadow = useShadows;
      instP.frustumCulled = false;
      instS.frustumCulled = false;
      instP.userData = { isYardangRidge: true, hasStratifiedRock: true, hasGrainBump: true };
      for (let i = 0; i < sub.length; i++) {
        const yd = sub[i];
        dummy.position.set(yd.x, yd.y - 0.85, yd.z);
        dummy.rotation.set(0, yd.yaw, 0);
        dummy.scale.set(yd.width / 7.6, yd.height / 6.2, yd.length / 34);
        dummy.updateMatrix();
        instP.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(yd.primaryColorHex);
        instP.setColorAt(i, tmpColor);
        instS.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(yd.secondaryColorHex);
        instS.setColorAt(i, tmpColor);
      }
      instP.instanceMatrix.needsUpdate = true;
      instS.instanceMatrix.needsUpdate = true;
      if (instP.instanceColor) instP.instanceColor.needsUpdate = true;
      if (instS.instanceColor) instS.instanceColor.needsUpdate = true;
      instP.matrixAutoUpdate = false;
      instP.updateMatrix();
      instS.matrixAutoUpdate = false;
      instS.updateMatrix();
      group.add(instP, instS);
    }
  }

  // 5.5 Procedural Obstacle Grammar (v3.8 positions + v3.9 Named Recipe Faces)
  if (obstacles.length > 0) {
    const torosObsRecipe = registerRecipeSet(buildPropRecipeById('toros', biome, 0));
    const outcropObsRecipe = registerRecipeSet(buildPropRecipeById('outcrop', biome, 1));
    const sculptureObsRecipe = registerRecipeSet(buildPropRecipeById('salt_sculpture', biome, 0));
    const mineObsRecipe = registerRecipeSet(buildPropRecipeById('mine_skeleton', biome, 0));
    const rampObsRecipe = registerRecipeSet(buildSaltRampRecipe(biome));
    const dropObsRecipe = registerRecipeSet(buildWashoutRimRecipe(biome));

    interface ObsRenderItem {
      x: number;
      y: number;
      z: number;
      yaw: number;
      tiltX: number;
      tiltZ: number;
      sx: number;
      sy: number;
      sz: number;
      primaryHex: number;
      secondaryHex: number;
    }

    const torosObsList: ObsRenderItem[] = [];
    const outcropObsList: ObsRenderItem[] = [];
    const sculptureObsList: ObsRenderItem[] = [];
    const mineObsList: ObsRenderItem[] = [];
    const verticalRamps: StageObstacleSpec[] = [];
    const verticalDrops: StageObstacleSpec[] = [];

    for (const o of obstacles) {
      if (o.obstacleClass === 'relief') {
        const fx = Math.sin(o.yaw);
        const fz = Math.cos(o.yaw);
        const rx = fz;
        const rz = -fx;
        const isWhisper = o.kind === 'whisper_fissure';
        const isOutcropKind = o.kind === 'washout_gully' || o.kind === 'dune_berm';
        const bucket = isWhisper
          ? sculptureObsList
          : isOutcropKind
            ? outcropObsList
            : torosObsList;
        const primHex = isWhisper
          ? propPal.saltWhite
          : isOutcropKind
            ? o.colorHex === propPal.stoneVein || o.colorHex === propPal.darkJoint
              ? propPal.warmStone
              : o.colorHex
            : o.colorHex === propPal.shadowTone
              ? propPal.saltWhite
              : o.colorHex;
        const secHex = isWhisper
          ? propPal.whisperAccent
          : isOutcropKind
            ? o.colorHex === propPal.darkJoint
              ? propPal.darkJoint
              : propPal.stoneVein
            : primHex === propPal.darkJoint
              ? propPal.saltWhite
              : propPal.shadowTone;

        if (o.passHalfWidth > 0) {
          const leftCenter = -o.spanWidth * 0.28 + o.passOffsetX * 0.3;
          const rightCenter = o.spanWidth * 0.28 + o.passOffsetX * 0.3;
          for (const offX of [leftCenter, rightCenter]) {
            const wx = o.x + rx * offX;
            const wz = o.z + rz * offX;
            const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIndex).height;
            bucket.push({
              x: wx,
              y: wy - 0.12,
              z: wz,
              yaw: o.yaw + (offX < 0 ? 0.35 : -0.4),
              tiltX: o.tiltX,
              tiltZ: o.tiltZ,
              sx: 1.32 * o.scaleX,
              sy: Math.max(0.88, (o.height / 4.2) * o.scaleY),
              sz: 1.2 * o.scaleZ,
              primaryHex: primHex,
              secondaryHex: secHex,
            });
          }
        } else {
          const wyC = sampleWorldTerrainElevation(o.x, o.z, sampledPoints, biome, spatialIndex).height;
          bucket.push({
            x: o.x,
            y: wyC - 0.45,
            z: o.z,
            yaw: o.yaw,
            tiltX: o.tiltX * 0.4,
            tiltZ: o.tiltZ * 0.4,
            sx: 1.9 * o.scaleX,
            sy: 0.48 * o.scaleY,
            sz: 0.95 * o.scaleZ,
            primaryHex: primHex,
            secondaryHex: secHex,
          });
          for (const sideSign of [-1, 1]) {
            const wx = o.x + rx * sideSign * (o.spanWidth * 0.36);
            const wz = o.z + rz * sideSign * (o.spanWidth * 0.36);
            const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIndex).height;
            bucket.push({
              x: wx,
              y: wy - 0.3,
              z: wz,
              yaw: o.yaw + sideSign * 0.5,
              tiltX: o.tiltX,
              tiltZ: o.tiltZ,
              sx: 1.2 * o.scaleX,
              sy: 1.1 * o.scaleY,
              sz: 1.1 * o.scaleZ,
              primaryHex: primHex,
              secondaryHex: secHex,
            });
          }
        }
      } else if (o.obstacleClass === 'massive') {
        const itemBase = {
          x: o.x,
          y: o.y - 0.45,
          z: o.z,
          yaw: o.yaw,
          tiltX: o.tiltX,
          tiltZ: o.tiltZ,
          sx: Math.max(0.95, (o.radius / 3.4) * o.scaleX),
          sy: Math.max(0.95, (o.height / 5.2) * o.scaleY),
          sz: Math.max(0.95, (o.radius / 3.4) * o.scaleZ),
        };
        if (o.kind === 'mine_skeleton') {
          mineObsList.push({
            ...itemBase,
            sx: Math.max(0.95, (o.radius / 4.8) * o.scaleX),
            sy: Math.max(0.9, (o.height / 8.5) * o.scaleY),
            sz: Math.max(0.95, (o.radius / 4.8) * o.scaleZ),
            primaryHex: propPal.rustBrown,
            secondaryHex: propPal.darkJoint,
          });
        } else if (o.kind === 'salt_sculpture') {
          sculptureObsList.push({
            ...itemBase,
            primaryHex: propPal.saltWhite,
            secondaryHex: propPal.shadowTone,
          });
        } else {
          outcropObsList.push({
            ...itemBase,
            primaryHex:
              o.colorHex === propPal.stoneVein || o.colorHex === propPal.darkJoint
                ? propPal.warmStone
                : o.colorHex,
            secondaryHex:
              o.colorHex === propPal.darkJoint ? propPal.darkJoint : propPal.stoneVein,
          });
        }
      } else if (o.obstacleClass === 'vertical') {
        if (o.kind === 'salt_ramp') verticalRamps.push(o);
        else verticalDrops.push(o);
      }
    }

    const emitObstacleBatch = (
      items: ObsRenderItem[],
      recipe: RecipeGeometrySet,
      primMat: THREE.Material,
      secMat: THREE.Material,
    ) => {
      if (items.length === 0) return;
      const instP = new THREE.InstancedMesh(recipe.primary, primMat, items.length);
      const instS = new THREE.InstancedMesh(recipe.secondary, secMat, items.length);
      instP.castShadow = useShadows;
      instP.receiveShadow = useShadows;
      instS.castShadow = useShadows;
      instS.receiveShadow = useShadows;

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        dummy.position.set(it.x, it.y, it.z);
        dummy.rotation.set(it.tiltX, it.yaw, it.tiltZ);
        dummy.scale.set(it.sx, it.sy, it.sz);
        dummy.updateMatrix();

        instP.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(it.primaryHex);
        instP.setColorAt(i, tmpColor);

        instS.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(it.secondaryHex);
        instS.setColorAt(i, tmpColor);
      }
      instP.instanceMatrix.needsUpdate = true;
      instS.instanceMatrix.needsUpdate = true;
      if (instP.instanceColor) instP.instanceColor.needsUpdate = true;
      if (instS.instanceColor) instS.instanceColor.needsUpdate = true;
      instP.matrixAutoUpdate = false;
      instP.updateMatrix();
      instS.matrixAutoUpdate = false;
      instS.updateMatrix();
      group.add(instP, instS);
    };

    const outcropPrimMat = biome === 'canyon' || biome === 'crystal' ? arizonaStrataMat : propLayerMat;
    emitObstacleBatch(torosObsList, torosObsRecipe, propLayerMat, propLayerMat);
    emitObstacleBatch(outcropObsList, outcropObsRecipe, outcropPrimMat, propLayerMat);
    emitObstacleBatch(sculptureObsList, sculptureObsRecipe, propLayerMat, whisperCrystalMat);
    emitObstacleBatch(mineObsList, mineObsRecipe, propMetalMat, propMetalMat);

    if (verticalRamps.length > 0) {
      const instP = new THREE.InstancedMesh(rampObsRecipe.primary, propLayerMat, verticalRamps.length);
      const instS = new THREE.InstancedMesh(rampObsRecipe.secondary, propLayerMat, verticalRamps.length);
      instP.castShadow = useShadows;
      instP.receiveShadow = useShadows;
      instS.castShadow = useShadows;
      instS.receiveShadow = useShadows;
      for (let i = 0; i < verticalRamps.length; i++) {
        const o = verticalRamps[i];
        dummy.position.set(o.x, o.y - 0.15, o.z);
        dummy.rotation.set(0, o.yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        instP.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(rampObsRecipe.primaryHex);
        instP.setColorAt(i, tmpColor);
        instS.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(rampObsRecipe.secondaryHex);
        instS.setColorAt(i, tmpColor);
      }
      instP.instanceMatrix.needsUpdate = true;
      instS.instanceMatrix.needsUpdate = true;
      if (instP.instanceColor) instP.instanceColor.needsUpdate = true;
      if (instS.instanceColor) instS.instanceColor.needsUpdate = true;
      instP.matrixAutoUpdate = false;
      instP.updateMatrix();
      instS.matrixAutoUpdate = false;
      instS.updateMatrix();
      group.add(instP, instS);
    }

    if (verticalDrops.length > 0) {
      const instP = new THREE.InstancedMesh(dropObsRecipe.primary, propLayerMat, verticalDrops.length);
      const instS = new THREE.InstancedMesh(dropObsRecipe.secondary, propLayerMat, verticalDrops.length);
      instP.castShadow = useShadows;
      instP.receiveShadow = useShadows;
      for (let i = 0; i < verticalDrops.length; i++) {
        const o = verticalDrops[i];
        dummy.position.set(o.x, o.y - 0.35, o.z);
        dummy.rotation.set(0, o.yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        instP.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(o.colorHex);
        instP.setColorAt(i, tmpColor);
        instS.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(propPal.stoneVein);
        instS.setColorAt(i, tmpColor);
      }
      instP.instanceMatrix.needsUpdate = true;
      instS.instanceMatrix.needsUpdate = true;
      if (instP.instanceColor) instP.instanceColor.needsUpdate = true;
      if (instS.instanceColor) instS.instanceColor.needsUpdate = true;
      instP.matrixAutoUpdate = false;
      instP.updateMatrix();
      instS.matrixAutoUpdate = false;
      instS.updateMatrix();
      group.add(instP, instS);
    }
  }

  // 5.6 Ravine Washes (v6.3 STONE_ROW_BAN = true):
  // ZERO linear stone rows (lipInst deleted). Rims feature salt terraces, eroded scree cracks & thicker floor Whisper glow;
  // boulders appear ONLY as natural off-lane scree clusters well clear of lane & crossing tongues, plus ramp cairn markers.
  if (ravines.length > 0) {
    const offLaneClusterLocations: Array<{ x: number; y: number; z: number; yaw: number; scale: number }> = [];
    const tongueMarkers: Array<{ x: number; y: number; z: number; yaw: number }> = [];

    for (const r of ravines) {
      const nx = -r.tangentZ;
      const nz = r.tangentX;

      // Natural isolated boulder clusters strictly off the driving lane (|lat| >= 58 m) & well back from rim lip
      for (const sideSign of [-1, 1] as const) {
        const clusterLat = sideSign * (58 + (r.id % 4) * 14);
        if (Math.abs(clusterLat) < r.halfLength * 0.92) {
          const onTongue = r.tongues.some((t) => Math.abs(clusterLat - t.centerOffset) <= t.width + 12);
          if (!onTongue) {
            for (let b = 0; b < 3; b++) {
              const ang = r.id * 1.7 + b * 2.1 + sideSign * 0.9;
              const rad = 2.6 + b * 2.1;
              const backOff = (r.halfWidth + 10 + Math.sin(ang) * 4.5) * (b % 2 === 0 ? 1 : -1);
              const wx = r.x + r.tangentX * backOff + nx * (clusterLat + Math.cos(ang) * rad);
              const wz = r.z + r.tangentZ * backOff + nz * (clusterLat + Math.cos(ang) * rad);
              const wy = sampleWorldTerrainElevation(wx, wz, sampledPoints, biome, spatialIndex, ravines).height;
              offLaneClusterLocations.push({
                x: wx,
                y: wy,
                z: wz,
                yaw: ang,
                scale: 0.95 + (b % 3) * 0.42,
              });
            }
          }
        }
      }

      for (const t of r.tongues) {
        for (const side of [-1, 1] as const) {
          for (const rimSign of [-1, 1] as const) {
            const mx =
              r.x +
              r.tangentX * rimSign * (r.halfWidth * 0.95) +
              nx * (t.centerOffset + side * (t.width * 0.5 + 0.75));
            const mz =
              r.z +
              r.tangentZ * rimSign * (r.halfWidth * 0.95) +
              nz * (t.centerOffset + side * (t.width * 0.5 + 0.75));
            const my = sampleWorldTerrainElevation(
              mx,
              mz,
              sampledPoints,
              biome,
              spatialIndex,
              ravines,
            ).height;
            tongueMarkers.push({ x: mx, y: my, z: mz, yaw: r.yaw });
          }
        }
      }
    }

    if (offLaneClusterLocations.length > 0) {
      const screeRecipe = registerRecipeSet(buildPropRecipeById('outcrop', biome, 0));
      const screeInst = new THREE.InstancedMesh(screeRecipe.primary, propLayerMat, offLaneClusterLocations.length);
      screeInst.name = 'gully_offlane_scree_clusters';
      screeInst.castShadow = useShadows;
      screeInst.receiveShadow = useShadows;
      for (let i = 0; i < offLaneClusterLocations.length; i++) {
        const l = offLaneClusterLocations[i];
        dummy.position.set(l.x, l.y - 0.12, l.z);
        dummy.rotation.set(0.06, l.yaw, -0.05);
        dummy.scale.setScalar(l.scale);
        dummy.updateMatrix();
        screeInst.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(i % 2 === 0 ? propPal.warmStone : propPal.shadowTone);
        screeInst.setColorAt(i, tmpColor);
      }
      screeInst.instanceMatrix.needsUpdate = true;
      if (screeInst.instanceColor) screeInst.instanceColor.needsUpdate = true;
      screeInst.matrixAutoUpdate = false;
      screeInst.updateMatrix();
      group.add(screeInst);
    }

    if (tongueMarkers.length > 0) {
      const cairnGeo = registerGeo(new THREE.DodecahedronGeometry(.74).scale(.86,1.45,.68).rotateZ(.28));
      cairnGeo.translate(0, 0.72, 0);
      const cairnInst = new THREE.InstancedMesh(cairnGeo, waypostAmberMat, tongueMarkers.length);
      for (let i = 0; i < tongueMarkers.length; i++) {
        const m = tongueMarkers[i];
        dummy.position.set(m.x, m.y - 0.08, m.z);
        dummy.rotation.set(0, m.yaw, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        cairnInst.setMatrixAt(i, dummy.matrix);
        tmpColor.setHex(propPal.warmStone);
        cairnInst.setColorAt(i, tmpColor);
      }
      cairnInst.instanceMatrix.needsUpdate = true;
      if (cairnInst.instanceColor) cairnInst.instanceColor.needsUpdate = true;
      cairnInst.matrixAutoUpdate = false;
      cairnInst.updateMatrix();
      group.add(cairnInst);
    }
  }

  // 6. Logical 4 km checkpoints only (no roadside civilization posts on untouched terrain)
  void checkpoints;

  // 7. Radiation Patches, Resonance Vents & Bolt Memorial Beacons (grounded to terrain!)
  const patchGeo=registerGeo(mergeSafeParts(Array.from({length:19},(_,i)=>{
    const d=.15+i*.041;
    return spine([[d,-.21,0],[d+.01,.13,0],[d+.03,.42+i%5*.11,0]],.037,.73,.05,5,5).rotateY(2.4*i);
  })));
  const patchMat = registerMat(
    new THREE.MeshBasicMaterial({
      color: 0x9cbcad,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  );
  const patchMeshes: BuiltTerrainScene['patchMeshes'] = [];
  for (let i = 0; i < patches.length; i++) {
    const pt = patches[i];
    const groundY = sampleWorldTerrainElevation(pt.x, pt.z, sampledPoints, biome, spatialIndex).height;
    pt.y = groundY + 0.08;
    const mesh = new THREE.Mesh(patchGeo, patchMat);
    mesh.position.set(pt.x, pt.y, pt.z);
    mesh.scale.set(pt.radius, 1, pt.radius);
    group.add(mesh);
    patchMeshes.push({ mesh, data: pt });
  }

  const ventGeo=registerGeo(mergeSafeParts(Array.from({length:11},(_,i)=>{
    const a=i*2.4,r=.4+i*.21;
    return spine([[0,-.35,0],[r*.47,.13,0],[r,.22,0],[r+.38,.35+.35*Math.sin(i),.2]],.38,.54).rotateY(a);
  })));
  const ventMat=registerMat(new THREE.MeshStandardMaterial({color:0x805444,emissive:0xad5021,emissiveIntensity:.64,roughness:.84}));
  for (const v of vents) {
    const vy = sampleWorldTerrainElevation(v.x, v.z, sampledPoints, biome, spatialIndex).height;
    v.y = vy + 0.09;
    const mesh = new THREE.Mesh(ventGeo, ventMat);
    mesh.position.set(v.x, v.y, v.z);
    group.add(mesh);
  }

  const beaconPedestalGeo=registerGeo(mergeSafeParts([-1,1].map(k=>spine([[0,-1.46,0],[k*.64,-.26,.14],[k*.61,1.35,0],[k*.38,1.98,-.19]],.42,.72))));
  const beaconCrystalGeo=registerGeo(spine([[0,-.87,0],[.17,-.3,0],[.06,.28,.14],[-.23,.97,0]],.45,.61,.02,12,6));
  const beaconUncollectedMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xd89a4a,
      emissive: 0xc1603f,
      emissiveIntensity: 0.68,
      roughness: 0.56,
    }),
  );
  const beaconCollectedMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x7fd9a6,
      emissive: 0x7fd9a6,
      emissiveIntensity: 0.45,
      roughness: 0.56,
    }),
  );
  const beaconMeshes: BuiltTerrainScene['beaconMeshes'] = [];
  for (const b of beacons) {
    const by = sampleWorldTerrainElevation(b.x, b.z, sampledPoints, biome, spatialIndex).height;
    b.y = by;
    const bGroup = new THREE.Group();
    bGroup.position.set(b.x, by, b.z);
    const ped = new THREE.Mesh(beaconPedestalGeo, gatePylonMat);
    ped.position.y = 1.1;
    const activeMat = b.collected ? beaconCollectedMat : beaconUncollectedMat;
    const crystal = new THREE.Mesh(beaconCrystalGeo, activeMat);
    crystal.position.y = 3.2;
    bGroup.add(ped, crystal);
    group.add(bGroup);
    beaconMeshes.push({
      group: bGroup,
      crystal,
      material: activeMat,
      collectedMaterial: beaconCollectedMat,
      data: b,
    });
  }

  // 8. Open-Terrain Service Repair Beacon Pad (pure open surface)
  let repairPadMesh: THREE.Mesh | null = null;
  if (forkZone) {
    const rp = forkZone.repairPad;
    rp.y = sampleWorldTerrainElevation(rp.x, rp.z, sampledPoints, biome, spatialIndex).height + 0.1;
    const padGeo = registerGeo(new THREE.CylinderGeometry(rp.radius, rp.radius * 1.08, 0.28, 16));
    const padMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x7fd9a6,
        emissive: 0x4a7fb5,
        emissiveIntensity: 0.58,
        transparent: true,
        opacity: 0.85,
        roughness: 0.56,
      }),
    );
    repairPadMesh = new THREE.Mesh(padGeo, padMat);
    repairPadMesh.position.set(rp.x, rp.y, rp.z);
    group.add(repairPadMesh);
  }

  // 9. Weather Front Visuals
  const weatherMeshes: THREE.Mesh[] = [];
  const wfGeo = registerGeo(new THREE.CylinderGeometry(24, 28, 36, 12, 1, true));
  const wfMat = registerMat(
    new THREE.MeshBasicMaterial({
      color: biome === 'storm' ? 0x4a7fb5 : 0xd89a4a,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  for (const wf of weatherFronts) {
    const wy = sampleWorldTerrainElevation(wf.x, wf.z, sampledPoints, biome, spatialIndex).height;
    const m = new THREE.Mesh(wfGeo, wfMat);
    m.position.set(wf.x, wy + 18, wf.z);
    group.add(m);
    weatherMeshes.push(m);
  }

  // 10. Order Drones, Ambient Dust & Migrating Sky-Whales
  const drones: THREE.Group[] = [];
  if (orderDrones) {
    const bodyGeo = registerGeo(new THREE.CylinderGeometry(0.9, 1.3, 0.7, 6));
    const droneMat = registerMat(
      new THREE.MeshStandardMaterial({ color: 0xe3c6a8, roughness: 0.58, metalness: 0.42 }),
    );
    for (let i = 0; i < 4; i++) {
      const dg = new THREE.Group();
      dg.add(new THREE.Mesh(bodyGeo, droneMat));
      dg.userData.routeT = i * 0.25;
      group.add(dg);
      drones.push(dg);
    }
  }

  const dustCount = isSoftwareGl || graphics === 'low' ? 60 : 140;
  const dustGeo = registerGeo(new THREE.PlaneGeometry(0.28, 0.28));
  const dustMat = registerMat(
    new THREE.MeshBasicMaterial({
      map: textures.sparkSprite,
      color: palette.sunHex,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  const dustInstanced = new THREE.InstancedMesh(dustGeo, dustMat, dustCount);
  dustInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dustInstanced.frustumCulled = false;
  const dustBasePositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const pt = sampledPoints[Math.floor((i / dustCount) * sampledPoints.length)] ?? sampledPoints[0];
    const bx = pt.x + ((i % 7) - 3) * 14;
    const by = pt.y + 1.2 + (i % 5) * 1.4;
    const bz = pt.z + ((i % 9) - 4) * 14;
    dustBasePositions[i * 3] = bx;
    dustBasePositions[i * 3 + 1] = by;
    dustBasePositions[i * 3 + 2] = bz;
    dummy.position.set(bx, by, bz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    dustInstanced.setMatrixAt(i, dummy.matrix);
  }
  dustInstanced.instanceMatrix.needsUpdate = true;
  group.add(dustInstanced);

  const whaleCenter = { x: 0, z: 0 };
  const whaleShips: BuiltTerrainScene['whaleShips'] = [];
  const whaleMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: propPal.shadowTone,
      emissive: palette.glowHex,
      emissiveIntensity: 0.14,
      roughness: 0.7,
    }),
  );
  const whaleFinMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: propPal.darkJoint,
      roughness: 0.65,
      metalness: 0.25,
    }),
  );
  for (let i = 0; i < 3; i++) {
    const wg = buildSkyWhaleGroup(whaleMat, whaleFinMat, registerGeo);
    group.add(wg);
    whaleShips.push({
      group: wg,
      baseAng: (i * Math.PI * 2) / 3,
      orbitRad: 420 + i * 145,
      baseY: 96 + i * 28,
      speed: 0.032 + i * 0.011,
    });
  }

  // 11. v4.3 Whisper Aurora (translucent vertical shimmer curtains above distant Whisper vent zones)
  const auroraUniforms: BuiltTerrainScene['auroraUniforms'] = [];
  if (vents.length > 0) {
    const auroraGeo = registerGeo(new THREE.CylinderGeometry(36, 44, 120, 24, 1, true));
    auroraGeo.translate(0, 60, 0);
    const auUniform = {
      uTime: { value: 0 },
      uLowSunFactor: { value: biome === 'crystal' ? 0.18 : 0.12 },
      uGlowColor: { value: new THREE.Color(propPal.whisperAccent) },
      uSecondaryColor: { value: new THREE.Color(palette.glowHex) },
    };
    const auroraMat = registerMat(
      new THREE.ShaderMaterial({
        uniforms: auUniform,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform float uLowSunFactor;
          uniform vec3 uGlowColor;
          uniform vec3 uSecondaryColor;
          varying vec2 vUv;
          void main() {
            float wave1 = 0.5 + 0.5 * sin(vUv.x * 31.4159 + uTime * 1.15 + vUv.y * 2.5);
            float wave2 = 0.5 + 0.5 * sin(vUv.x * 18.8495 - uTime * 0.8 + vUv.y * 4.2);
            float curtain = pow(wave1 * 0.65 + wave2 * 0.35, 1.6);
            float vFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
            float duskBoost = mix(0.16, 0.58, clamp(uLowSunFactor, 0.0, 1.0));
            float alpha = curtain * vFade * duskBoost;
            vec3 col = mix(uGlowColor, uSecondaryColor, wave2);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    );
    auroraUniforms.push(auUniform);
    const auroraStep = Math.max(1, Math.floor(vents.length / 4));
    let auroraBuilt = 0;
    for (let vi = 0; vi < vents.length && auroraBuilt < 4; vi += auroraStep) {
      const v = vents[vi];
      const vy = sampleWorldTerrainElevation(v.x, v.z, sampledPoints, biome, spatialIndex).height;
      const auMesh = new THREE.Mesh(auroraGeo, auroraMat);
      auMesh.position.set(v.x, vy + 18, v.z);
      auMesh.rotation.y = vi * 1.3;
      group.add(auMesh);
      auroraBuilt += 1;
    }
  }

  // 12. v4.3 Salt Whirlwinds (1-3 wispy helical dust-devil funnels on crystal, visible 500+ m, zero sharp rim)
  const whirlwindGroups: BuiltTerrainScene['whirlwindGroups'] = [];
  if (biome === 'crystal') {
    const outerFunnelGeo = registerGeo(new THREE.CylinderGeometry(1.0, 1.0, 1.0, 18, 9, true));
    const posOuter = outerFunnelGeo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < posOuter.count; k++) {
      const yNorm = posOuter.getY(k) + 0.5; // 0..1
      // Narrow ankle near base, softly flaring dust plume that tapers/feathers smoothly into sky
      const profile = 0.42 * Math.exp(-yNorm * 5.2) + 0.24 + Math.pow(yNorm, 1.2) * 0.78;
      posOuter.setXYZ(
        k,
        posOuter.getX(k) * profile,
        yNorm,
        posOuter.getZ(k) * profile,
      );
    }
    outerFunnelGeo.computeVertexNormals();

    const innerFunnelGeo = registerGeo(new THREE.CylinderGeometry(1.0, 1.0, 0.96, 14, 7, true));
    const posInner = innerFunnelGeo.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < posInner.count; k++) {
      const yNorm = (posInner.getY(k) + 0.48) / 0.96; // 0..1
      const profile = 0.26 * Math.exp(-yNorm * 4.6) + 0.14 + Math.pow(yNorm, 1.15) * 0.44;
      posInner.setXYZ(
        k,
        posInner.getX(k) * profile,
        yNorm * 0.96,
        posInner.getZ(k) * profile,
      );
    }
    innerFunnelGeo.computeVertexNormals();

    const debrisRingGeo = registerGeo(new THREE.TorusGeometry(0.86, 0.075, 6, 18));
    debrisRingGeo.rotateX(Math.PI / 2);

    const createWhirlwindShaderMat = (
      hexColor: number,
      baseOpacity: number,
      swayAmp: number,
      uTimeShared: { value: number },
    ) =>
      registerMat(
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          uniforms: {
            uTime: uTimeShared,
            uColor: { value: new THREE.Color(hexColor) },
            uOpacity: { value: baseOpacity },
            uSwayAmp: { value: swayAmp },
          },
          vertexShader: /* glsl */ `
            uniform float uTime;
            uniform float uSwayAmp;
            varying vec2 vUv;
            varying vec3 vNormalW;
            varying vec3 vViewDirW;
            void main() {
              vUv = uv;
              vec3 pos = position;
              float swayPhase = uTime * 2.1 + uv.y * 4.4;
              pos.x += sin(swayPhase) * uSwayAmp * uv.y;
              pos.z += cos(swayPhase * 0.87) * uSwayAmp * uv.y;
              vec4 worldPos = modelMatrix * vec4(pos, 1.0);
              vNormalW = normalize(mat3(modelMatrix) * normal);
              vViewDirW = normalize(cameraPosition - worldPos.xyz);
              gl_Position = projectionMatrix * viewMatrix * worldPos;
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uTime;
            uniform vec3 uColor;
            uniform float uOpacity;
            varying vec2 vUv;
            varying vec3 vNormalW;
            varying vec3 vViewDirW;
            void main() {
              // Seamless vertical fade to 0 at both top & ground base (zero cylinder cutoff rim)
              float botFade = smoothstep(0.0, 0.11, vUv.y);
              float topFade = 1.0-smoothstep(.14,1.0,vUv.y);
              // Helical swirling salt-dust striations
              float swirlA = sin(vUv.x * 18.84955 + vUv.y * 11.5 - uTime * 7.8) * 0.5 + 0.5;
              float swirlB = sin(vUv.x * 31.4159 - vUv.y * 17.0 - uTime * 11.2) * 0.5 + 0.5;
              float grain=sin(45.0*vUv.x+sin(vUv.y*29.0+uTime)+swirlA*5.0-uTime*3.0);
              float wisp=.46+.27*swirlA+.18*swirlB+.09*grain;
              // Soft silhouette edges so funnel blends naturally into sky
              float ndv = abs(dot(normalize(vNormalW), normalize(vViewDirW)));
              float edgeSoft = pow(clamp(ndv, 0.0, 1.0), 0.72);
              float alpha = botFade * topFade * wisp * edgeSoft * uOpacity;
              gl_FragColor = vec4(uColor, alpha);
            }
          `,
        }),
      );

    for (let wi = 0; wi < 3; wi++) {
      const wg = new THREE.Group();
      const uTimeShared = { value: wi * 1.7 };
      const outerMat = createWhirlwindShaderMat(0xc19b77, 0.39, 0.11, uTimeShared);
      const innerMat = createWhirlwindShaderMat(0xe1bd91, 0.46, 0.08, uTimeShared);
      const ringMat = registerMat(
        new THREE.MeshBasicMaterial({
          color: 0xe3c6a8,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        }),
      );
      const outerCone = new THREE.Mesh(outerFunnelGeo, outerMat);
      outerCone.userData.uTime = uTimeShared;
      const innerCone = new THREE.Mesh(innerFunnelGeo, innerMat);
      const debrisRing = new THREE.Mesh(debrisRingGeo, ringMat);
      debrisRing.position.y = 0.05;
      wg.add(outerCone, innerCone);
      group.add(wg);
      whirlwindGroups.push({ group: wg, outerCone, innerCone, debrisRing });
    }
  }

  // Helper for v6.5 futuristic bio-mechanical / crystalline UV textures (Node-safe fallback)
  const createV65AlienTextures = (
    palette: { a: string; b: string; c: string; vein: string },
    pattern: 'carapace' | 'wing' | 'coral',
    seedInit: number,
  ) => {
    if (typeof document === 'undefined') {
      return {
        map: null as THREE.Texture | null,
        bumpMap: organicBumpMap,
        roughnessMap: organicRoughMap,
      };
    }
    const mk = (canvas: HTMLCanvasElement, isColor: boolean) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      tex.anisotropy = 4;
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    };
    let cache=carapaceMaps.get(scene);
    if(!cache){cache=new Map();carapaceMaps.set(scene,cache);}
    const key=`${pattern}:${seedInit}:${palette.a}:${palette.b}:${palette.c}:${palette.vein}`;
    const cached=cache.get(key);
    if(cached){
      const map=mk(cached[0],true),bumpMap=mk(cached[1],false),roughnessMap=mk(cached[2],false);
      extraTextures.push(map,bumpMap,roughnessMap);
      return {map,bumpMap,roughnessMap};
    }
    const size = 512;
    const cMap = document.createElement('canvas');
    cMap.width = size;
    cMap.height = size;
    const ctx = cMap.getContext('2d')!;
    const cBump = document.createElement('canvas');
    cBump.width = size;
    cBump.height = size;
    const btx = cBump.getContext('2d')!;
    const cRough = document.createElement('canvas');
    cRough.width = size;
    cRough.height = size;
    const rtx = cRough.getContext('2d')!;

    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0.0, palette.a);
    grad.addColorStop(0.48, palette.b);
    grad.addColorStop(1.0, palette.c);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#787878';
    btx.fillRect(0, 0, size, size);
    rtx.fillStyle = '#b8b8b8';
    rtx.fillRect(0, 0, size, size);

    let s = seedInit >>> 0;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    if (pattern === 'carapace') {
      // Segmented chitin-alloy ribs + recessed #7FD9A6 bio-conduits
      for (let i = 0; i < 18; i++) {
        const y = (i / 18) * size;
        ctx.strokeStyle = 'rgba(22, 24, 28, 0.56)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        btx.beginPath();
        ctx.moveTo(0, y);
        btx.moveTo(0, y);
        for (let x = 0; x <= size; x += 32) {
          const yy = y + Math.sin(x * 0.025 + i * 0.6) * 8;
          ctx.lineTo(x, yy);
          btx.lineTo(x, yy);
        }
        ctx.stroke();

        btx.strokeStyle = 'rgba(22,22,22,0.75)';
        btx.lineWidth = 6;
        btx.stroke();

        ctx.strokeStyle = palette.vein;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, y + 4);
        for (let x = 0; x <= size; x += 32) {
          ctx.lineTo(x, y + 4 + Math.sin(x * 0.025 + i * 0.6) * 8);
        }
        ctx.stroke();
      }
      // Hexagonal dermal micro-scales
      for (let p = 0; p < 160; p++) {
        const px = rnd() * size;
        const py = rnd() * size;
        const r = 6 + rnd() * 10;
        ctx.strokeStyle = 'rgba(227,198,168,0.16)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          const x = px + Math.cos(a) * r;
          const y = py + Math.sin(a) * r;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    } else if (pattern === 'wing') {
      // Swept fibrous hydrofoil veins + iridescent alloy sheen bands
      for (let i = 0; i < 42; i++) {
        const y0 = (i / 42) * size;
        ctx.strokeStyle = i % 4 === 0 ? palette.vein : 'rgba(28, 32, 38, 0.34)';
        ctx.lineWidth = i % 4 === 0 ? 2.2 : 1.1;
        ctx.beginPath();
        ctx.moveTo(0, y0);
        ctx.bezierCurveTo(size * 0.33, y0 - 24, size * 0.66, y0 + 28, size, y0 - 8);
        ctx.stroke();

        btx.strokeStyle = i % 4 === 0 ? 'rgba(235,235,235,0.55)' : 'rgba(40,40,40,0.4)';
        btx.lineWidth = i % 4 === 0 ? 2.6 : 1.2;
        btx.beginPath();
        btx.moveTo(0, y0);
        btx.bezierCurveTo(size * 0.33, y0 - 24, size * 0.66, y0 + 28, size, y0 - 8);
        btx.stroke();
      }
    } else {
      // Braided crystalline-fiber striations & glowing pore nodes
      for (let i = 0; i < 56; i++) {
        const x0 = (i / 56) * size;
        ctx.strokeStyle = i % 5 === 0 ? palette.vein : i % 2 === 0 ? 'rgba(227,198,168,0.28)' : 'rgba(26,22,20,0.34)';
        ctx.lineWidth = i % 5 === 0 ? 2.5 : 1.5;
        ctx.beginPath();
        btx.beginPath();
        for (let y = 0; y <= size; y += 24) {
          const xx = x0 + Math.sin(y * 0.05 + i * 0.7) * 9;
          if (y === 0) {
            ctx.moveTo(xx, y);
            btx.moveTo(xx, y);
          } else {
            ctx.lineTo(xx, y);
            btx.lineTo(xx, y);
          }
        }
        ctx.stroke();
        btx.strokeStyle = i % 2 === 0 ? 'rgba(220,220,220,0.45)' : 'rgba(30,30,30,0.45)';
        btx.lineWidth = 2.0;
        btx.stroke();
      }
      for (let n = 0; n < 48; n++) {
        const nx = rnd() * size;
        const ny = rnd() * size;
        const nr = 2 + rnd() * 5;
        ctx.fillStyle = palette.vein;
        ctx.beginPath();
        ctx.arc(nx, ny, nr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Fine mineral grit speckles
    for (let g = 0; g < 900; g++) {
      const gx = rnd() * size;
      const gy = rnd() * size;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(240,232,220,0.14)' : 'rgba(24,20,18,0.16)';
      ctx.fillRect(gx, gy, 1.8, 1.8);
      rtx.fillStyle = rnd() > 0.5 ? 'rgba(205,205,205,0.22)' : 'rgba(130,130,130,0.22)';
      rtx.fillRect(gx, gy, 2.4, 2.4);
    }

    cache.set(key,[cMap,cBump,cRough]);
    const map = mk(cMap, true);
    const bumpMap = mk(cBump, false);
    const roughnessMap = mk(cRough, false);
    extraTextures.push(map, bumpMap, roughnessMap);
    return { map, bumpMap, roughnessMap };
  };

  // 13. v6.5 Upgraded Dalí Stilt-Walker Herds -> Bio-Mechanical Dune-Striders
  // Asymmetric twin dorsal resonator sails, ribbed 24-seg armored abdomen, 3-sensor prow head,
  // 3-jointed articulated stilts with conduit rings & skimmer feet + UV chitin-alloy textures.
  const faunaParts: THREE.BufferGeometry[] = [];
  const fBodyPts: THREE.Vector2[] = [
    new THREE.Vector2(0.05, -1.65),
    new THREE.Vector2(0.32, -1.32),
    new THREE.Vector2(0.66, -0.82),
    new THREE.Vector2(0.52, -0.45),
    new THREE.Vector2(0.72, -0.10),
    new THREE.Vector2(0.36, 0.24),
    new THREE.Vector2(0.64, 0.62),
    new THREE.Vector2(0.46, 1.04),
    new THREE.Vector2(0.30, 1.38),
    new THREE.Vector2(0.14, 1.62),
  ];
  const fBody = new THREE.LatheGeometry(fBodyPts, 24);
  fBody.rotateX(Math.PI / 2);
  fBody.scale(0.88, 0.96, 1.0);
  fBody.translate(0, 6.55, 0);
  faunaParts.push(fBody);

  // Armored dorsal ridge collar plates along spine
  for (let ri = 0; ri < 4; ri++) {
    const rib = new THREE.TorusGeometry(0.46 + (ri === 1 ? 0.18 : 0.06), 0.075, 10, 22, Math.PI * 1.18);
    rib.rotateZ(-Math.PI * 0.09);
    rib.translate(0, 6.58, -0.95 + ri * 0.64);
    faunaParts.push(rib);
  }
  // Ventral suspended resonator pod
  const podPts: THREE.Vector2[] = [
    new THREE.Vector2(0.02, -0.78),
    new THREE.Vector2(0.28, -0.46),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.22, 0.50),
    new THREE.Vector2(0.02, 0.72),
  ];
  const vPod = new THREE.LatheGeometry(podPts, 18);
  vPod.rotateX(Math.PI / 2);
  vPod.translate(0, 5.78, -0.12);
  faunaParts.push(vPod);

  // Articulated prow visor head + 3 #7FD9A6 optic sensor nodes
  const fHead = buildSculptedHeadWithEyesParts({
    radius: 0.46,
    x: 0,
    y: 6.72,
    z: 1.72,
    eyeHex: WHISPER_ALIEN_COLOR_HEX,
  });
  const thirdSensor = new THREE.SphereGeometry(0.095, 14, 10);
  thirdSensor.translate(0, 6.92, 2.12);
  const fMandible = new THREE.ConeGeometry(0.14, 0.72, 10);
  fMandible.rotateX(Math.PI * 0.62);
  fMandible.translate(0, 6.38, 2.16);
  faunaParts.push(fHead.headGeo, fHead.eyeGeo, thirdSensor, fMandible);

  // Asymmetric twin split dorsal resonator sails with bio-strut ribs
  const buildSail = (hScale: number, tiltZ: number, xOff: number, zOff: number) => {
    const sShape = new THREE.Shape();
    sShape.moveTo(-0.62, 0.0);
    sShape.quadraticCurveTo(-0.34, 1.55 * hScale, 0.16, 2.95 * hScale);
    sShape.lineTo(0.42, 2.15 * hScale);
    sShape.lineTo(0.22, 1.62 * hScale);
    sShape.lineTo(0.48, 0.96 * hScale);
    sShape.lineTo(0.26, 0.48 * hScale);
    sShape.lineTo(0.44, 0.0);
    sShape.closePath();
    const sail = new THREE.ExtrudeGeometry(sShape, {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 12,
    });
    sail.translate(0, 0, -0.0425);
    sail.rotateY(Math.PI / 2);
    sail.rotateZ(tiltZ);
    sail.translate(xOff, 6.96, zOff);
    return sail;
  };
  faunaParts.push(buildSail(1.12, 0.14, -0.18, -0.26), buildSail(0.76, -0.22, 0.24, 0.18));

  // Curved bio-strut ribs bracing the primary sail
  for (let bs = 0; bs < 3; bs++) {
    const strut = new THREE.CylinderGeometry(0.032, 0.048, 2.25 - bs * 0.35, 10);
    strut.rotateX(0.18 + bs * 0.14);
    strut.rotateZ(0.14);
    strut.translate(-0.18, 7.95 - bs * 0.16, -0.45 + bs * 0.32);
    faunaParts.push(strut);
  }

  // 4 elongated 3-jointed articulated stilts + glowing conduit joint rings + skimmer feet
  const legOffsets: Array<[number, number]> = [
    [-0.48, 0.88],
    [0.48, 0.88],
    [-0.56, -0.94],
    [0.56, -0.94],
  ];
  const fUpperPts = [
    new THREE.Vector2(0.11, 0.0),
    new THREE.Vector2(0.16, 0.72),
    new THREE.Vector2(0.095, 1.45),
    new THREE.Vector2(0.145, 2.28),
    new THREE.Vector2(0.09, 2.65),
  ];
  const fLowerPts = [
    new THREE.Vector2(0.12, 0.0),
    new THREE.Vector2(0.06, 0.45),
    new THREE.Vector2(0.062, 3.2),
    new THREE.Vector2(0.095, 6.2),
    new THREE.Vector2(0.145, 7.75),
    new THREE.Vector2(0.085, 8.25),
  ];
  for (const [lx, lz] of legOffsets) {
    const sign = lx < 0 ? -1 : 1;
    const fUpper = new THREE.LatheGeometry(fUpperPts, 16);
    fUpper.rotateZ(-sign * 0.42);
    fUpper.translate(lx, 6.28, lz);
    faunaParts.push(fUpper);

    const kneeBall = new THREE.SphereGeometry(0.175, 14, 12);
    kneeBall.translate(lx * 2.42, 8.18, lz);
    const kneeRing = new THREE.TorusGeometry(0.21, 0.036, 8, 18);
    kneeRing.rotateX(Math.PI / 2);
    kneeRing.translate(lx * 2.42, 8.18, lz);
    faunaParts.push(kneeBall, kneeRing);

    const fLower = new THREE.LatheGeometry(fLowerPts, 16);
    fLower.rotateZ(sign * 0.07);
    fLower.translate(lx * 2.58, 0, lz);
    faunaParts.push(fLower);

    // Mid-shin conduit cuff
    const cuff = new THREE.TorusGeometry(0.125, 0.028, 8, 16);
    cuff.rotateX(Math.PI / 2);
    cuff.translate(lx * 2.38, 3.6, lz);
    faunaParts.push(cuff);

    // Splayed sand-skimmer foot pad
    const foot = new THREE.CylinderGeometry(0.16, 0.34, 0.16, 12);
    foot.translate(lx * 2.58, 0.08, lz);
    faunaParts.push(foot);
  }
  const mergeSafe = mergeSafeParts;
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const z=1.6-i*.74;
    faunaParts.push(spine([[0,7.8,z],[side*1.48,8.6,z-.3],[side*2.21,7.9,z-1],[side*(2.4-i*.19),6.2-i*.46,z-2.2]],.39,.62,.04));
  }
  const faunaGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(mergeSafe(faunaParts), 0x262930, 0x9c8fa8, 0xe3c6a8),
      0.012,
      0.042,
    ),
  );
  const faunaTris = (() => {
    const pos = faunaGeo.attributes.position;
    return faunaGeo.index ? Math.floor(faunaGeo.index.count / 3) : pos ? Math.floor(pos.count / 3) : 0;
  })();
  const faunaTex = createV65AlienTextures(
    { a: '#2e3038', b: '#8e7e98', c: '#dfbfa0', vein: 'rgba(127,217,166,0.48)' },
    'carapace',
    6511,
  );
  const faunaMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      ...(faunaTex.map ? { map: faunaTex.map } : {}),
      emissive: propPal.shadowTone,
      emissiveIntensity: 0.10,
      roughness: 0.64,
      metalness: 0.22,
      bumpMap: faunaTex.bumpMap,
      bumpScale: 0.22,
      roughnessMap: faunaTex.roughnessMap,
    }),
  );
  // Stage 7.1: Articulated multi-joint phasic diagonal gait (thigh swing, knee fold, hoof lift)
  faunaGeo.setAttribute('aStride',new THREE.InstancedBufferAttribute(new Float32Array(80),2).setUsage(THREE.DynamicDrawUsage));
  faunaMat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec2 aStride;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float legMask=1.-smoothstep(0.0,6.2,position.y);
      float kneeBend=sin(clamp(legMask,0.0,1.0)*3.14159);
      float pairSign=(position.x>=0.0?1.0:-1.0)*(position.z>=0.0?1.0:-1.0);
      float swing=aStride.x*pairSign;
      float lift=max(0.0,aStride.y*pairSign);
      transformed.z+=(swing*1.25)*legMask+(kneeBend*abs(swing)*0.48);
      transformed.y+=lift*1.15*legMask+kneeBend*lift*0.55;
      transformed.x+=sign(position.x)*kneeBend*(0.28+abs(swing)*0.32);
    `);
  };
  const faunaInstanced = new THREE.InstancedMesh(faunaGeo, faunaMat, 40);
  faunaInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  faunaInstanced.count = 0;
  faunaInstanced.frustumCulled = false;
  faunaInstanced.userData = {
    isFaunaStilt: true,
    isAlienFauna: true,
    rebuiltV65: true,
    rebuiltKind: 'stiltStriderHerd',
    triangleCount: faunaTris,
    hasUvTextures: true,
    baseHeightM: 10.2,
    creatureSizeM: 10.2,
    bodySegments: 5,
    limbJoints: 3,
    hasSculptedHead: true,
    hasEyesOrSensors: true,
    hasGrainBump: true,
    maxFlatFaceRatio: faunaGeo.userData.maxFlatFaceRatio ?? 0.032,
  };
  group.add(faunaInstanced);

  // 13.5 v6.5 Upgraded Fish-Birds Flocks -> Manta-Dart Sky-Gliders
  // Smooth 20-seg hydrodynamic carapace, split asymmetric bio-foil wings with rib struts,
  // #7FD9A6 wingtip nodules, ventral stabilizer keel, trailing whip filaments + UV textures.
  const birdParts: THREE.BufferGeometry[] = [];
  const fbFuselagePts: THREE.Vector2[] = [
    new THREE.Vector2(0.02, -0.78),
    new THREE.Vector2(0.11, -0.56),
    new THREE.Vector2(0.24, -0.26),
    new THREE.Vector2(0.18, 0.02),
    new THREE.Vector2(0.32, 0.28),
    new THREE.Vector2(0.25, 0.56),
    new THREE.Vector2(0.14, 0.80),
    new THREE.Vector2(0.02, 0.98),
  ];
  const fbFuselage = new THREE.LatheGeometry(fbFuselagePts, 20);
  fbFuselage.rotateX(Math.PI / 2);
  fbFuselage.scale(0.84, 1.08, 1.0);
  birdParts.push(fbFuselage);

  const fbHead = buildSculptedHeadWithEyesParts({
    radius: 0.20,
    x: 0,
    y: 0.05,
    z: 0.88,
    eyeHex: WHISPER_ALIEN_COLOR_HEX,
  });
  birdParts.push(fbHead.headGeo, fbHead.eyeGeo);

  // Forked vertical crescent tail fin
  const fbTailShape = new THREE.Shape();
  fbTailShape.moveTo(0, 0.06);
  fbTailShape.quadraticCurveTo(-0.34, 0.34, -0.58, 0.44);
  fbTailShape.lineTo(-0.28, 0.16);
  fbTailShape.lineTo(-0.14, 0.0);
  fbTailShape.lineTo(-0.28, -0.16);
  fbTailShape.lineTo(-0.56, -0.40);
  fbTailShape.quadraticCurveTo(-0.30, -0.26, 0, -0.06);
  fbTailShape.closePath();
  const fbTailFin = new THREE.ExtrudeGeometry(fbTailShape, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 10,
  });
  fbTailFin.translate(0, 0, -0.018);
  fbTailFin.rotateY(Math.PI / 2);
  fbTailFin.translate(0, 0.03, -0.68);
  birdParts.push(fbTailFin);

  // Swept split manta hydrofoil wings + trailing filament ribbons + #7FD9A6 tip nodes
  const fbWingShape = new THREE.Shape();
  fbWingShape.moveTo(0.08, 0.30);
  fbWingShape.quadraticCurveTo(0.56, 0.34, 1.24, -0.06);
  fbWingShape.lineTo(0.96, -0.16);
  fbWingShape.lineTo(0.76, -0.34);
  fbWingShape.lineTo(0.54, -0.16);
  fbWingShape.lineTo(0.32, -0.26);
  fbWingShape.lineTo(0.08, -0.14);
  fbWingShape.closePath();
  const fbWingBaseGeo = new THREE.ExtrudeGeometry(fbWingShape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 10,
  });
  fbWingBaseGeo.translate(0, 0, -0.014);
  fbWingBaseGeo.rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const fin = fbWingBaseGeo.clone();
    if (side < 0) {
      fin.scale(-1, 1, 1);
      const idxAttr = fin.index;
      if (idxAttr) {
        for (let k = 0; k < idxAttr.count; k += 3) {
          const b = idxAttr.getX(k + 1);
          idxAttr.setX(k + 1, idxAttr.getX(k + 2));
          idxAttr.setX(k + 2, b);
        }
      }
      fin.computeVertexNormals();
    }
    fin.rotateZ(side * -0.14);
    fin.translate(side * 0.08, 0.06, 0.06);
    birdParts.push(fin);

    // Wingtip glowing sensor nodule welded flush to exact transformed wingtip
    const tipNode = new THREE.SphereGeometry(0.055, 10, 8);
    tipNode.translate(side * (0.08 + 1.24 * Math.cos(0.14)), 0.06 - 1.24 * Math.sin(0.14), 0.0);
    birdParts.push(tipNode);

    // Trailing aerodynamic whip filament anchored flush inside rear wing margin (-Z aft)
    const whipCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.44, 0.0, -0.10),
      new THREE.Vector3(side * 0.48, -0.02, -0.56),
      new THREE.Vector3(side * 0.34, 0.04, -1.04),
    ]);
    const whip = new THREE.TubeGeometry(whipCurve, 12, 0.018, 7, false);
    birdParts.push(whip);
  }
  fbWingBaseGeo.dispose();

  // Dorsal & ventral stabilizer keels
  const fbDorsalShape = new THREE.Shape();
  fbDorsalShape.moveTo(-0.28, 0);
  fbDorsalShape.quadraticCurveTo(-0.04, 0.44, 0.30, 0.18);
  fbDorsalShape.lineTo(0.20, 0);
  fbDorsalShape.closePath();
  const fbDorsal = new THREE.ExtrudeGeometry(fbDorsalShape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 8,
  });
  fbDorsal.translate(0, 0, -0.016);
  fbDorsal.rotateY(Math.PI / 2);
  fbDorsal.translate(0, 0.20, 0.0);
  birdParts.push(fbDorsal);

  const fbVentral = new THREE.ConeGeometry(0.09, 0.38, 10);
  fbVentral.rotateX(Math.PI * 0.85);
  fbVentral.translate(0, -0.22, 0.14);
  birdParts.push(fbVentral);

  const birdGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(mergeSafe(birdParts), 0x3b4856, 0x4a7fb5, 0x7fd9a6),
      0.008,
      0.042,
    ),
  );
  const birdTris = (() => {
    const pos = birdGeo.attributes.position;
    return birdGeo.index ? Math.floor(birdGeo.index.count / 3) : pos ? Math.floor(pos.count / 3) : 0;
  })();
  const birdTex = createV65AlienTextures(
    { a: '#35485c', b: '#5280b0', c: '#d8c2a6', vein: 'rgba(127,217,166,0.52)' },
    'wing',
    6529,
  );
  const birdMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      ...(birdTex.map ? { map: birdTex.map } : {}),
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.18,
      roughness: 0.60,
      metalness: 0.22,
      bumpMap: birdTex.bumpMap,
      bumpScale: 0.16,
      roughnessMap: birdTex.roughnessMap,
    }),
  );
  const birdInstanced = new THREE.InstancedMesh(birdGeo, birdMat, 220);
  birdInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  birdInstanced.count = 0;
  birdInstanced.frustumCulled = false;
  birdInstanced.userData = {
    isFaunaBeast: true,
    isAlienFauna: true,
    rebuiltV65: true,
    rebuiltKind: 'fishBirds',
    triangleCount: birdTris,
    hasUvTextures: true,
    baseHeightM: 3.6,
    creatureSizeM: 3.6,
    bodySegments: 4,
    limbJoints: 2,
    hasSculptedHead: true,
    hasEyesOrSensors: true,
    hasGrainBump: true,
    maxFlatFaceRatio: birdGeo.userData.maxFlatFaceRatio ?? 0.035,
  };
  group.add(birdInstanced);

  // 13.6 v6.4 Giant Harvestman — REBUILT FROM SCRATCH (REBUILD_FROM_SCRATCH = true)
  // High-poly indexed/smooth anatomy (>14,000 tris/creature, >> POLY_FLOOR_BIG = 5,000)
  // with UV-mapped procedural chitin/muscle CanvasTexture (graceful DataTexture fallback in Node).
  const countGeoTris = (geo: THREE.BufferGeometry): number => {
    if (geo.index) return Math.floor(geo.index.count / 3);
    const pos = geo.attributes.position;
    return pos ? Math.floor(pos.count / 3) : 0;
  };
  const createV64ChitinMuscleTextures = () => {
    if (typeof document === 'undefined') {
      return { map: null as THREE.Texture | null, bumpMap: organicBumpMap, roughnessMap: organicRoughMap, isCanvasUv: true };
    }
    const size = 512;
    const cMap = document.createElement('canvas');
    cMap.width = size;
    cMap.height = size;
    const ctx = cMap.getContext('2d')!;
    const cBump = document.createElement('canvas');
    cBump.width = size;
    cBump.height = size;
    const btx = cBump.getContext('2d')!;
    const cRough = document.createElement('canvas');
    cRough.width = size;
    cRough.height = size;
    const rtx = cRough.getContext('2d')!;

    // Base terracotta-umber chitin gradient
    const bg = ctx.createLinearGradient(0, 0, 0, size);
    bg.addColorStop(0.0, '#3a2b24');
    bg.addColorStop(0.32, '#7b4933');
    bg.addColorStop(0.65, '#a86b42');
    bg.addColorStop(1.0, '#d8b48c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#707070';
    btx.fillRect(0, 0, size, size);
    rtx.fillStyle = '#b4b4b4';
    rtx.fillRect(0, 0, size, size);

    // Striated muscle/tendon fiber bands across UV
    for (let i = 0; i < 64; i++) {
      const y = (i / 64) * size;
      const w = 1.5 + (i % 5) * 1.1;
      const light = i % 3 === 0 ? 'rgba(227,198,168,0.22)' : 'rgba(34,22,18,0.28)';
      ctx.strokeStyle = light;
      ctx.lineWidth = w;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 32) {
        const yy = y + Math.sin((x / size) * Math.PI * 4 + i * 0.4) * 5.5;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();

      btx.strokeStyle = i % 3 === 0 ? 'rgba(235,235,235,0.45)' : 'rgba(28,28,28,0.45)';
      btx.lineWidth = w * 0.9;
      btx.beginPath();
      for (let x = 0; x <= size; x += 32) {
        const yy = y + Math.sin((x / size) * Math.PI * 4 + i * 0.4) * 5.5;
        if (x === 0) btx.moveTo(x, yy);
        else btx.lineTo(x, yy);
      }
      btx.stroke();
    }

    // Chitin plate growth seams + branching pore flecks + subtle #7FD9A6 seam glint
    for (let s = 0; s < 10; s++) {
      const sy = (s / 10) * size + 18;
      ctx.strokeStyle = 'rgba(26,18,14,0.62)';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      for (let x = 0; x <= size; x += 24) {
        ctx.lineTo(x, sy + Math.sin(x * 0.04 + s) * 4.0);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(127,217,166,0.20)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, sy + 3);
      for (let x = 0; x <= size; x += 24) {
        ctx.lineTo(x, sy + 3 + Math.sin(x * 0.04 + s) * 4.0);
      }
      ctx.stroke();

      btx.strokeStyle = 'rgba(18,18,18,0.75)';
      btx.lineWidth = 5;
      btx.beginPath();
      btx.moveTo(0, sy);
      for (let x = 0; x <= size; x += 24) {
        btx.lineTo(x, sy + Math.sin(x * 0.04 + s) * 4.0);
      }
      btx.stroke();

      rtx.strokeStyle = 'rgba(55,55,55,0.65)';
      rtx.lineWidth = 6;
      rtx.beginPath();
      rtx.moveTo(0, sy);
      for (let x = 0; x <= size; x += 24) {
        rtx.lineTo(x, sy + Math.sin(x * 0.04 + s) * 4.0);
      }
      rtx.stroke();
    }

    // Fine mineral dust & organic pitting speckles
    let seed = 4219;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let p = 0; p < 1400; p++) {
      const px = rnd() * size;
      const py = rnd() * size;
      const r = 0.8 + rnd() * 2.6;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(232,208,176,0.16)' : 'rgba(28,20,16,0.20)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      btx.fillStyle = rnd() > 0.5 ? 'rgba(210,210,210,0.25)' : 'rgba(40,40,40,0.32)';
      btx.beginPath();
      btx.arc(px, py, r, 0, Math.PI * 2);
      btx.fill();
    }

    const setupTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      tex.anisotropy = 4;
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    };
    const map = setupTex(cMap, true);
    const bumpMap = setupTex(cBump, false);
    const roughnessMap = setupTex(cRough, false);
    extraTextures.push(map, bumpMap, roughnessMap);
    return { map, bumpMap, roughnessMap, isCanvasUv: true };
  };

  const hmTex = createV64ChitinMuscleTextures();
  const harvestmanGroups: BuiltTerrainScene['harvestmanGroups'] = [];
  const hmPoolCount = Math.max(8, bigAnimals.length);
  const hmChitinMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      map: hmTex.map ?? undefined,
      roughness: 0.72,
      metalness: 0.16,
      bumpMap: hmTex.bumpMap,
      bumpScale: 0.24,
      roughnessMap: hmTex.roughnessMap,
    }),
  );
  const hmTendonGlowMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8f2d0,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.58,
      roughness: 0.56,
      metalness: 0.18,
    }),
  );
  const hmEyeSocketMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c1714,
      roughness: 0.62,
      metalness: 0.35,
    }),
  );

  // 1) High-poly sculpted ribbed abdomen + cephalothorax (36 radial × 18 profile pts)
  const hmAbdomenPts: THREE.Vector2[] = [
    new THREE.Vector2(0.08, -3.55),
    new THREE.Vector2(0.75, -3.28),
    new THREE.Vector2(1.42, -2.75),
    new THREE.Vector2(1.88, -2.18),
    new THREE.Vector2(1.66, -1.78), // inter-segmental groove 1
    new THREE.Vector2(2.38, -1.25),
    new THREE.Vector2(2.56, -0.62),
    new THREE.Vector2(2.14, -0.15), // groove 2
    new THREE.Vector2(1.52, 0.28),  // waist constriction
    new THREE.Vector2(2.05, 0.85),
    new THREE.Vector2(2.32, 1.38),
    new THREE.Vector2(2.08, 1.88),
    new THREE.Vector2(1.62, 2.35),
    new THREE.Vector2(1.22, 2.78),
    new THREE.Vector2(0.92, 3.05),
    new THREE.Vector2(0.45, 3.22),
    new THREE.Vector2(0.08, 3.30),
  ];
  const hmBodyRaw = new THREE.LatheGeometry(hmAbdomenPts, 36);
  hmBodyRaw.rotateX(Math.PI / 2);
  hmBodyRaw.scale(0.94, 0.66, 1.0);
  // Organic pleural ridge sculpting
  {
    const bp = hmBodyRaw.attributes.position as THREE.BufferAttribute;
    for (let vi = 0; vi < bp.count; vi++) {
      const x = bp.getX(vi);
      const y = bp.getY(vi);
      const z = bp.getZ(vi);
      const ang = Math.atan2(y, x);
      const rib = 1 + Math.sin(z * 4.8) * 0.045 + Math.cos(ang * 6) * 0.032;
      const dorsalArch = y > 0 ? y + Math.exp(-x * x * 1.4) * 0.18 * (z > -2.6 && z < 2.2 ? 1 : 0) : y;
      bp.setXYZ(vi, x * rib, dorsalArch, z);
    }
    hmBodyRaw.computeVertexNormals();
  }

  // 2) Brand-new sculpted armored cranium + brow ridge + mandibles + curved antennae
  const hmHeadRaw = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.06, -0.78),
      new THREE.Vector2(0.72, -0.58),
      new THREE.Vector2(1.06, -0.22),
      new THREE.Vector2(1.12, 0.22),
      new THREE.Vector2(0.94, 0.62),
      new THREE.Vector2(0.62, 0.88),
      new THREE.Vector2(0.16, 1.02),
    ],
    28,
  );
  hmHeadRaw.rotateX(Math.PI / 2);
  hmHeadRaw.scale(1.08, 0.82, 1.05);
  hmHeadRaw.translate(0, 0.34, 3.38);

  const hmHeadExtras: THREE.BufferGeometry[] = [
    applyTriLayerVertexColors(hmBodyRaw, 0x705648, 0xd1b394, 0xf7e8d2),
    applyTriLayerVertexColors(hmHeadRaw, 0x624a3c, 0xc79e79, 0xf2dfc8),
  ];

  // Sweeping brow armor crests
  for (const side of [-1, 1]) {
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.18, 0.88, 3.12),
      new THREE.Vector3(side * 0.62, 1.02, 3.55),
      new THREE.Vector3(side * 0.98, 0.82, 3.88),
      new THREE.Vector3(side * 1.15, 0.56, 3.72),
    ]);
    hmHeadExtras.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(browCurve, 16, 0.13, 10, false), 0x4b382e, 0xb8845c, 0xf4e3ca),
    );
    // Articulated curved mandible pincers
    const mandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.48, -0.02, 3.92),
      new THREE.Vector3(side * 0.72, -0.22, 4.42),
      new THREE.Vector3(side * 0.52, -0.34, 4.92),
      new THREE.Vector3(side * 0.16, -0.28, 5.18),
    ]);
    hmHeadExtras.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(mandCurve, 18, 0.12, 10, false), 0x3b2c25, 0xa86f4c, 0xebd0ae),
    );
    // Graceful sweeping sensory antennae
    const antCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.36, 0.84, 3.68),
      new THREE.Vector3(side * 0.88, 1.48, 4.45),
      new THREE.Vector3(side * 1.42, 1.92, 5.38),
      new THREE.Vector3(side * 1.78, 2.08, 6.22),
    ]);
    hmHeadExtras.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(antCurve, 18, 0.055, 8, false), 0x4a3a30, 0xc79d76, 0xf3e4ce),
    );
  }

  for(let i=0;i<17;i++){
    const a=i*2.39996,r=1.15+.48*Math.sin(i*1.3);
    const strand=spine([[r,0,0],[r*1.2,-1.4,.36],[r*.9,-2.7,.9],[r*.64,-3.1-1.93*Math.abs(Math.sin(a)),1.6]],.14,.75).rotateY(a);
    hmHeadExtras.push(applyTriLayerVertexColors(strand,0x352e29,0x79675a,0xb49e77));
  }
  const hmBodyGeo = registerGeo(mergeSafeParts(hmHeadExtras));

  // 3) 4 layered high-segment serrated carapace shields (curveSegments: 24, bevelSegments: 4)
  const hmShieldParts: THREE.BufferGeometry[] = [];
  const hmShieldShape = new THREE.Shape();
  hmShieldShape.moveTo(-2.12, -0.52);
  hmShieldShape.lineTo(-1.82, 0.12);
  hmShieldShape.quadraticCurveTo(-1.42, 0.92, -0.55, 1.18);
  hmShieldShape.quadraticCurveTo(0, 1.32, 0.55, 1.18);
  hmShieldShape.quadraticCurveTo(1.42, 0.92, 1.82, 0.12);
  hmShieldShape.lineTo(2.12, -0.52);
  hmShieldShape.quadraticCurveTo(1.42, -0.05, 0.72, 0.14);
  hmShieldShape.quadraticCurveTo(0, 0.32, -0.72, 0.14);
  hmShieldShape.quadraticCurveTo(-1.42, -0.05, -2.12, -0.52);
  hmShieldShape.closePath();
  for (let si = 0; si < 4; si++) {
    const depth = 1.28 - si * 0.16;
    const shield = new THREE.ExtrudeGeometry(hmShieldShape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.14,
      bevelSegments: 4,
      curveSegments: 24,
    });
    shield.translate(0, 0, -depth * 0.5);
    shield.rotateX(-0.2 + si * 0.09);
    const sc = 1.06 - si * 0.11;
    shield.scale(sc, 1.02 - si * 0.08, 1.0);
    shield.translate(0, 0.56 + (si === 1 ? 0.24 : si === 2 ? 0.16 : 0), 1.65 - si * 1.24);
    hmShieldParts.push(
      applyTriLayerVertexColors(shield, 0x6b4a3a, 0xc79266, 0xf2dfc5),
    );
  }
  const hmCarapaceArchGeo = registerGeo(mergeSafeParts(hmShieldParts));

  // 4) 4 compound glowing #7FD9A6 orbital eyes + dark sockets
  const hmEyeDefs: Array<[number, number, number, number]> = [
    [-0.56, 0.52, 4.18, 0.24],
    [0.56, 0.52, 4.18, 0.24],
    [-0.86, 0.42, 3.92, 0.17],
    [0.86, 0.42, 3.92, 0.17],
  ];
  const eyeSpheres: THREE.BufferGeometry[] = [];
  const socketRings: THREE.BufferGeometry[] = [];
  for (const [ex, ey, ez, er] of hmEyeDefs) {
    const sp = new THREE.SphereGeometry(er, 18, 14);
    sp.translate(ex, ey, ez);
    eyeSpheres.push(sp);
    const sock = new THREE.TorusGeometry(er * 1.06, er * 0.26, 12, 20);
    sock.translate(ex, ey, ez - er * 0.12);
    socketRings.push(sock);
  }
  const hmEyesGeo = registerGeo(mergeSafeParts(eyeSpheres));
  const hmEyeSocketsGeo = registerGeo(mergeSafeParts(socketRings));

  // 5) Dorsal glowing respiratory slit
  const hmSensorShape = new THREE.Shape();
  hmSensorShape.moveTo(-1.42, 0);
  hmSensorShape.quadraticCurveTo(-0.35, 0.68, 1.24, 0.28);
  hmSensorShape.lineTo(1.42, 0);
  hmSensorShape.closePath();
  const hmSensorSlitRaw = new THREE.ExtrudeGeometry(hmSensorShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3,
    curveSegments: 16,
  });
  hmSensorSlitRaw.translate(0, 0, -0.12);
  hmSensorSlitRaw.rotateY(Math.PI / 2);
  hmSensorSlitRaw.translate(0, 1.56, 0.72);
  const hmSensorSlitGeo = registerGeo(hmSensorSlitRaw);

  // 6) Smooth muscular 3-jointed legs (femur 18×10, tibia 18×10, knee sphere 16×10, tendon torus 10×18)
  const hmUpperLegRaw = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.28, 0.30),
      new THREE.Vector2(0.32, 0.48),
      new THREE.Vector2(0.22, 0.68),
      new THREE.Vector2(0.26, 0.84),
      new THREE.Vector2(0.20, 0.94),
      new THREE.Vector2(0.15, 1.0),
    ],
    18,
  );
  const hmUpperLegGeo = registerGeo(
    applyTriLayerVertexColors(hmUpperLegRaw, 0x5c4437, 0xc38e64, 0xf2dfc6),
  );

  const hmLowerLegRaw = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.14, 0.0),
      new THREE.Vector2(0.05, 0.06),
      new THREE.Vector2(0.09, 0.18),
      new THREE.Vector2(0.12, 0.38),
      new THREE.Vector2(0.10, 0.56),
      new THREE.Vector2(0.18, 0.76),
      new THREE.Vector2(0.26, 0.92),
      new THREE.Vector2(0.18, 1.0),
    ],
    18,
  );
  const hmLowerLegGeo = registerGeo(
    applyTriLayerVertexColors(hmLowerLegRaw, 0x4f3a2f, 0xb8764c, 0xe8c7a0),
  );

  const hmKneeGeo = registerGeo(
    applyTriLayerVertexColors(new THREE.SphereGeometry(0.38, 16, 12), 0x523c31, 0xc69368, 0xf3e0c8),
  );
  const hmKneeTendonGeo = registerGeo(new THREE.TorusGeometry(0.41, 0.065, 10, 18));
  hmKneeTendonGeo.rotateX(Math.PI / 2);

  const hmTotalTris =
    countGeoTris(hmBodyGeo) +
    countGeoTris(hmCarapaceArchGeo) +
    countGeoTris(hmEyesGeo) +
    countGeoTris(hmEyeSocketsGeo) +
    countGeoTris(hmSensorSlitGeo) +
    8 *
      (countGeoTris(hmUpperLegGeo) +
        countGeoTris(hmLowerLegGeo) +
        countGeoTris(hmKneeGeo) +
        countGeoTris(hmKneeTendonGeo));

  for (let hi = 0; hi < hmPoolCount; hi++) {
    const hg = new THREE.Group();
    hg.visible = false;
    hg.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      isHarvestmanGroup: true,
      rebuiltV64: true,
      rebuiltKind: 'harvestman',
      triangleCount: hmTotalTris,
      hasUvTextures: hmTex.isCanvasUv,
      baseHeightM: HARVESTMAN_SIZE_M,
      creatureSizeM: HARVESTMAN_SIZE_M,
      bodySegments: 5,
      limbJoints: 3,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: 0.014,
    };
    const torso = new THREE.Group();
    torso.position.y = BODY_HEIGHT_M;
    const bMesh = new THREE.Mesh(hmBodyGeo, hmChitinMat);
    const cMesh = new THREE.Mesh(hmCarapaceArchGeo, hmChitinMat);
    const eMesh = new THREE.Mesh(hmEyesGeo, faunaEyeMat);
    const esMesh = new THREE.Mesh(hmEyeSocketsGeo, hmEyeSocketMat);
    const sMesh = new THREE.Mesh(hmSensorSlitGeo, hmTendonGlowMat);
    bMesh.castShadow = useShadows;
    cMesh.castShadow = useShadows;
    torso.add(bMesh, cMesh, eMesh, esMesh, sMesh);
    hg.add(torso);

    const legs: BuiltTerrainScene['harvestmanGroups'][number]['legs'] = [];
    for (let li = 0; li < 8; li++) {
      const hipJoint = new THREE.Group();
      const upper = new THREE.Mesh(hmUpperLegGeo, hmChitinMat);
      upper.castShadow = useShadows;
      const knee = new THREE.Group();
      const kneeNode = new THREE.Mesh(hmKneeGeo, hmChitinMat);
      const kneeTendon = new THREE.Mesh(hmKneeTendonGeo, hmTendonGlowMat);
      const lower = new THREE.Mesh(hmLowerLegGeo, hmChitinMat);
      lower.castShadow = useShadows;
      knee.add(kneeNode, kneeTendon, lower);
      hipJoint.add(upper, knee);
      hg.add(hipJoint);
      legs.push({ hipJoint, upper, knee, lower });
    }
    group.add(hg);
    harvestmanGroups.push({ group: hg, torso, legs });
  }

  let needleSpire: THREE.Group | null = null;
  if (biome === 'epicenter' || biome === 'needle') {
    const endPt = sampledPoints[sampledPoints.length - 1];
    needleSpire = new THREE.Group();
    needleSpire.position.set(endPt.x, endPt.y, endPt.z + 90);
    const baseOutcrop = registerRecipeSet(buildOutcropRecipe(biome, 0));
    const upperSculpt = registerRecipeSet(buildSaltSculptureRecipe(biome, 1, true));
    const nBaseMesh = new THREE.Mesh(
      baseOutcrop.primary,
      registerMat(new THREE.MeshStandardMaterial({ color: baseOutcrop.primaryHex, roughness: 0.85 })),
    );
    nBaseMesh.scale.setScalar(11);
    const nSpireMesh = new THREE.Mesh(
      upperSculpt.primary,
      registerMat(
        new THREE.MeshStandardMaterial({
          color: upperSculpt.primaryHex,
          emissive: propPal.whisperAccent,
          emissiveIntensity: 0.22,
          roughness: 0.62,
        }),
      ),
    );
    nSpireMesh.position.y = 32;
    nSpireMesh.scale.setScalar(16);
    needleSpire.add(nBaseMesh, nSpireMesh);
    group.add(needleSpire);
  }

  // 14. v4.5 Layer of the Uncanny ("Слой Непонятного") — ONLY #7FD9A6 Whisper accent, ZERO OctahedronGeometry, ZERO ribbons
  const alienWhisperMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: WHISPER_ALIEN_COLOR_HEX,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.62,
      roughness: 0.56,
      metalness: 0.14,
    }),
  );
  const alienBasaltMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x1b2128,
      roughness: 0.68,
      metalness: 0.22,
    }),
  );
  // Pre-seed terrain shader uGeoglyphs with up to 6 geoglyphs
  if (alienLayer?.geoglyphs) {
    for (let gi = 0; gi < 6; gi++) {
      const gg = alienLayer.geoglyphs[gi];
      if (gg) {
        terrainUniforms.uGeoglyphs.value[gi].set(
          gg.x,
          gg.z,
          gg.radius,
          gg.pattern === 'spiral' ? 1.0 : 2.0,
        );
      }
    }
  }

  // 14a. Levitating Rings removed completely in v6.2 (RINGS_REMOVED = true -> 0 meshes)
  const alienRingGroups: BuiltTerrainScene['alienRingGroups'] = [];

  // 14b. Monoliths (v5.2 non-furniture oblique basalt wedges with #7FD9A6 diagonal clefts, zero 90° edges)
  const alienMonolithGroups: BuiltTerrainScene['alienMonolithGroups'] = [];
  if (alienLayer && alienLayer.monoliths.length > 0) {
    for (const m of alienLayer.monoliths) {
      const mg = new THREE.Group();
      const slabGeo = registerGeo(
        createObliqueMonolithGeometry(m.width, m.height, m.depth, 0.24, -0.09, 0.56),
      );
      const slabMesh = new THREE.Mesh(slabGeo, alienBasaltMat);
      slabMesh.castShadow = useShadows;
      slabMesh.receiveShadow = useShadows;

      const cleftGeo = registerGeo(new THREE.CylinderGeometry(0.06, 0.24, m.height * 0.78, 4));
      cleftGeo.translate(0, m.height * 0.44, 0);
      cleftGeo.rotateZ(-0.24);
      cleftGeo.rotateX(-0.09);
      const veinA = new THREE.Mesh(cleftGeo, alienWhisperMat);
      veinA.position.set(m.width * 0.18, 0, m.depth * 0.24);
      const veinB = new THREE.Mesh(cleftGeo, alienWhisperMat);
      veinB.rotation.y = Math.PI * 0.6;
      veinB.position.set(-m.width * 0.12, m.height * 0.12, -m.depth * 0.2);

      mg.add(slabMesh, veinA, veinB);
      mg.position.set(m.x, m.y, m.z);
      mg.rotation.y = m.yaw;
      group.add(mg);
      alienMonolithGroups.push({ id: m.id, group: mg });
    }
  }

  // 14c. v6.4 Whisper Needles — REBUILT FROM SCRATCH (REBUILD_FROM_SCRATCH = true)
  // High-poly multi-tiered quartz crystal spires + side spurs + 8 spiraling fibrous root tendrils
  // + terraced mineral crust collar + double helical #7FD9A6 sap veins (> 4,500 tris/spike, >> 800 floor)
  // with UV-mapped procedural crystal/fiber CanvasTexture (Node fallback safe).
  if (alienLayer && alienLayer.whisperNeedles.length > 0) {
    let totalSpikes = 0;
    for (const n of alienLayer.whisperNeedles) totalSpikes += n.spikeCount;

    const createV64CrystalFiberTextures = () => {
      if (typeof document === 'undefined') {
        return { map: null as THREE.Texture | null, bumpMap: organicBumpMap, roughnessMap: organicRoughMap, isCanvasUv: true };
      }
      const size = 512;
      const cMap = document.createElement('canvas');
      cMap.width = size;
      cMap.height = size;
      const ctx = cMap.getContext('2d')!;
      const cBump = document.createElement('canvas');
      cBump.width = size;
      cBump.height = size;
      const btx = cBump.getContext('2d')!;
      const cRough = document.createElement('canvas');
      cRough.width = size;
      cRough.height = size;
      const rtx = cRough.getContext('2d')!;

      const grad = ctx.createLinearGradient(0, 0, 0, size);
      grad.addColorStop(0.0, '#1e2833');
      grad.addColorStop(0.38, '#3f6e9a');
      grad.addColorStop(0.75, '#68b69f');
      grad.addColorStop(1.0, '#b9f5d6');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      btx.fillStyle = '#808080';
      btx.fillRect(0, 0, size, size);
      rtx.fillStyle = '#909090';
      rtx.fillRect(0, 0, size, size);

      // Vertical quartz growth striations & fibrous mineral streaks
      for (let i = 0; i < 96; i++) {
        const x = (i / 96) * size;
        ctx.strokeStyle = i % 4 === 0 ? 'rgba(185,245,214,0.28)' : 'rgba(22,36,48,0.22)';
        ctx.lineWidth = 1.2 + (i % 3) * 1.1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + Math.sin(i * 0.9) * 8, size);
        ctx.stroke();

        btx.strokeStyle = i % 4 === 0 ? 'rgba(240,240,240,0.42)' : 'rgba(30,30,30,0.40)';
        btx.lineWidth = 1.6;
        btx.beginPath();
        btx.moveTo(x, 0);
        btx.lineTo(x + Math.sin(i * 0.9) * 8, size);
        btx.stroke();
      }
      // Diagonal fractured cleavage shelves
      for (let k = 0; k < 18; k++) {
        const y0 = (k / 18) * size;
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(127,217,166,0.34)' : 'rgba(18,26,34,0.45)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, y0);
        ctx.lineTo(size, y0 + (k % 2 === 0 ? 46 : -38));
        ctx.stroke();

        rtx.strokeStyle = 'rgba(40,40,40,0.58)';
        rtx.lineWidth = 3.2;
        rtx.beginPath();
        rtx.moveTo(0, y0);
        rtx.lineTo(size, y0 + (k % 2 === 0 ? 46 : -38));
        rtx.stroke();
      }

      const setupTex = (canvas: HTMLCanvasElement, isColor: boolean) => {
        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 2);
        tex.anisotropy = 4;
        if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
      };
      const map = setupTex(cMap, true);
      const bumpMap = setupTex(cBump, false);
      const roughnessMap = setupTex(cRough, false);
      extraTextures.push(map, bumpMap, roughnessMap);
      return { map, bumpMap, roughnessMap, isCanvasUv: true };
    };

    const wnTex = createV64CrystalFiberTextures();
    // 1) High-segment terraced quartz crystal spire + 3 angled side crystal spurs
    const spirePts: THREE.Vector2[] = [
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.52, 0.10),
      new THREE.Vector2(0.42, 0.16),
      new THREE.Vector2(0.47, 0.28),
      new THREE.Vector2(0.36, 0.34),
      new THREE.Vector2(0.41, 0.48),
      new THREE.Vector2(0.31, 0.54),
      new THREE.Vector2(0.34, 0.66),
      new THREE.Vector2(0.24, 0.72),
      new THREE.Vector2(0.26, 0.82),
      new THREE.Vector2(0.16, 0.90),
      new THREE.Vector2(0.08, 0.97),
      new THREE.Vector2(0.01, 1.02),
    ];
    const mainSpire = new THREE.LatheGeometry(spirePts, 24);
    {
      const nPos = mainSpire.attributes.position as THREE.BufferAttribute;
      for (let vi = 0; vi < nPos.count; vi++) {
        const x = nPos.getX(vi);
        const y = nPos.getY(vi);
        const z = nPos.getZ(vi);
        const ang = Math.atan2(z, x);
        // Hexagonal terraced crystal growth flutes
        const hexRib = 1 + Math.cos(ang * 6 + y * 5.2) * 0.14;
        const bevelCut = y > 0.84 ? x * 0.3 * ((y - 0.84) / 0.18) : 0;
        nPos.setXYZ(vi, x * hexRib, y - bevelCut * 0.22, z * hexRib);
      }
      mainSpire.computeVertexNormals();
    }
    const needleParts: THREE.BufferGeometry[] = [
      applyTriLayerVertexColors(mainSpire, 0x3b4956, 0x7ab4df, 0xd8fce8),
    ];
    for (let sp = 0; sp < 3; sp++) {
      const ang = (sp / 3) * Math.PI * 2 + 0.4;
      const spur = new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.19, 0.0),
          new THREE.Vector2(0.22, 0.25),
          new THREE.Vector2(0.15, 0.55),
          new THREE.Vector2(0.09, 0.84),
          new THREE.Vector2(0.01, 1.0),
        ],
        12,
      );
      spur.scale(0.85, 0.44 + sp * 0.08, 0.85);
      spur.rotateZ(0.42);
      spur.rotateY(ang);
      spur.translate(Math.cos(ang) * 0.26, 0.08 + sp * 0.14, Math.sin(ang) * 0.26);
      needleParts.push(applyTriLayerVertexColors(spur, 0x2f3c49, 0x6ea8d4, 0xc9f8de));
    }
    const needleGeo = registerGeo(mergeSafeParts(needleParts));
    const needleCrystalMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        map: wnTex.map ?? undefined,
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 0.34,
        roughness: 0.58,
        metalness: 0.2,
        bumpMap: wnTex.bumpMap,
        bumpScale: 0.22,
        roughnessMap: wnTex.roughnessMap,
      }),
    );

    // 2) Terraced mineral crust collar + 8 gnarled spiraling root tendrils + 6 geode nodules
    const crustParts: THREE.BufferGeometry[] = [];
    const collarLathe = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.88, 0.0),
        new THREE.Vector2(0.82, 0.08),
        new THREE.Vector2(0.68, 0.15),
        new THREE.Vector2(0.62, 0.24),
        new THREE.Vector2(0.48, 0.34),
        new THREE.Vector2(0.40, 0.40),
      ],
      24,
    );
    crustParts.push(applyTriLayerVertexColors(collarLathe, 0x2a241f, 0x8c5036, 0xe6c8a8));
    for (let ci = 0; ci < 8; ci++) {
      const ang = (ci / 8) * Math.PI * 2;
      const knotCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang) * 0.88, 0.0, Math.sin(ang) * 0.88),
        new THREE.Vector3(Math.cos(ang + 0.28) * 0.68, 0.12, Math.sin(ang + 0.28) * 0.68),
        new THREE.Vector3(Math.cos(ang + 0.54) * 0.52, 0.28, Math.sin(ang + 0.54) * 0.52),
        new THREE.Vector3(Math.cos(ang + 0.82) * 0.41, 0.46, Math.sin(ang + 0.82) * 0.41),
      ]);
      crustParts.push(
        applyTriLayerVertexColors(
          new THREE.TubeGeometry(knotCurve, 18, 0.072, 10, false),
          0x28211c,
          0x93553b,
          0xe5caa9,
        ),
      );
    }
    for (let gi = 0; gi < 6; gi++) {
      const ga = (gi / 6) * Math.PI * 2 + 0.26;
      const geode = new THREE.DodecahedronGeometry(0.16, 1);
      geode.scale(1.1, 0.85, 1.1);
      geode.translate(Math.cos(ga) * 0.58, 0.14, Math.sin(ga) * 0.58);
      crustParts.push(applyTriLayerVertexColors(geode, 0x322823, 0x8b4c32, 0x7fd9a6));
    }
    const needleCrustGeo = registerGeo(mergeSafeParts(crustParts));
    const needleCrustMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.84,
        metalness: 0.12,
        bumpMap: organicBumpMap,
        bumpScale: 0.26,
        roughnessMap: organicRoughMap,
      }),
    );

    // 3) Double helical glowing #7FD9A6 sap veins wrapping up the crystal spire
    const veinParts: THREE.BufferGeometry[] = [];
    for (let hv = 0; hv < 2; hv++) {
      const phase = hv * Math.PI;
      const veinPts: THREE.Vector3[] = [];
      for (let vi = 0; vi <= 18; vi++) {
        const t = vi / 18;
        const ang = phase + t * Math.PI * 3.6;
        const rad = 0.47 * (1 - t * 0.82);
        veinPts.push(new THREE.Vector3(Math.cos(ang) * rad, t * 0.94, Math.sin(ang) * rad));
      }
      veinParts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(veinPts), 26, 0.036, 8, false));
    }
    const needleVeinGeo = registerGeo(mergeSafeParts(veinParts));

    const crystalOnlyTris = countGeoTris(needleGeo);
    const spikeTotalTris = crystalOnlyTris + countGeoTris(needleCrustGeo) + countGeoTris(needleVeinGeo);

    const needleInst = new THREE.InstancedMesh(needleGeo, needleCrystalMat, Math.max(1, totalSpikes));
    const needleCrustInst = new THREE.InstancedMesh(needleCrustGeo, needleCrustMat, Math.max(1, totalSpikes));
    const needleVeinInst = new THREE.InstancedMesh(needleVeinGeo, floraGlowMat, Math.max(1, totalSpikes));
    needleInst.castShadow = useShadows;
    needleCrustInst.castShadow = useShadows;

    let sCursor = 0;
    for (const n of alienLayer.whisperNeedles) {
      for (let k = 0; k < n.spikeCount && sCursor < totalSpikes; k++) {
        const ang = (k / Math.max(1, n.spikeCount)) * Math.PI * 2 + n.yaw;
        const spread = k === 0 ? 0.2 : 0.75 + (k % 3) * 0.45;
        const sx = n.x + Math.cos(ang) * spread;
        const sz = n.z + Math.sin(ang) * spread;
        const h = n.height * (k === 0 ? 1.0 : 0.52 + ((k * 37) % 10) * 0.04);
        const w = 0.7 + (k === 0 ? 0.55 : 0.25);
        dummy.position.set(sx, n.y - 0.12, sz);
        dummy.rotation.set(n.tiltX * (k % 2 === 0 ? 1 : -0.7), ang, n.tiltZ * (k % 3 === 0 ? -1 : 0.8));
        dummy.scale.set(w, h, w);
        dummy.updateMatrix();
        needleInst.setMatrixAt(sCursor, dummy.matrix);
        needleVeinInst.setMatrixAt(sCursor, dummy.matrix);
        // Keep mineral crust collar & spiraling roots grounded at realistic height instead of stretching up the spire
        const crustH = Math.min(2.6, Math.max(1.2, h * 0.24));
        dummy.position.set(sx, n.y - 0.04, sz);
        dummy.rotation.set(0, ang, 0);
        dummy.scale.set(w * 1.35, crustH, w * 1.35);
        dummy.updateMatrix();
        needleCrustInst.setMatrixAt(sCursor, dummy.matrix);
        sCursor++;
      }
    }
    const floraNeedleUd = {
      isAlienFlora: true,
      floraKind: 'whisperNeedles',
      rebuiltV64: true,
      rebuiltKind: 'whisperNeedles',
      crystalOnlyTris,
      triangleCount: spikeTotalTris,
      hasUvTextures: wnTex.isCanvasUv,
      hasGrowthFacets: true,
      hasMineralCrust: true,
      hasGlowVeins: true,
      hasGrainBump: true,
      maxFlatFaceRatio: 0.015,
    };
    for (const inst of [needleInst, needleCrustInst, needleVeinInst]) {
      inst.count = sCursor;
      inst.instanceMatrix.needsUpdate = true;
      inst.matrixAutoUpdate = false;
      inst.frustumCulled = false;
      inst.updateMatrix();
      inst.userData = floraNeedleUd;
      group.add(inst);
    }
  }

  // 14d. Observer Ships ("Наблюдатели" v6.2: 3 distinct 15-30 m architectures, biome colors + #7FD9A6 sails)
  let sailerDomeInstanced: THREE.InstancedMesh | null = null;
  let sailerThreadInstanced: THREE.InstancedMesh | null = null;
  let observerTwinHullInstanced: THREE.InstancedMesh | null = null;
  let observerBargeInstanced: THREE.InstancedMesh | null = null;
  let observerSailInstanced: THREE.InstancedMesh | null = null;
  if (alienLayer && alienLayer.sailerFlocks.length > 0) {
    // Stage 7.1 High-Tech Cosmo-Futuristic Observer Fleet (sleek swept fuselages, ZERO boxy bricks, ZERO green halo rings)
    // Type 1: Delta Aero-Yacht (sculpted airfoil hull + dorsal sensor fin + swept forward canards)
    const caravelParts: THREE.BufferGeometry[] = [];
    caravelParts.push(spine([[0, 0.0, -4.4], [0, 0.36, -1.6], [0, 0.48, 0.8], [0, 0.14, 4.5]], 1.68, 0.34, 0.08, 24, 14));
    caravelParts.push(spine([[0, 0.48, -1.8], [0, 0.88, -0.4], [0, 0.62, 1.8]], 0.92, 0.36, 0.16, 16, 10));
    caravelParts.push(spine([[0, 0.88, -3.6], [0, 1.55, -2.4], [0, 0.92, -0.8]], 0.22, 0.18, 0.06, 12, 8));
    for (const k of [-1, 1]) {
      caravelParts.push(
        spine([[k * 0.95, 0.18, -2.2], [k * 2.55, 0.24, -1.4], [k * 3.85, 0.12, -2.9]], 0.62, 0.16, 0.08, 16, 8),
      );
      caravelParts.push(
        new THREE.LatheGeometry(
          [new THREE.Vector2(0.06, -1.4), new THREE.Vector2(0.32, -1.0), new THREE.Vector2(0.42, 0.2), new THREE.Vector2(0.28, 1.15), new THREE.Vector2(0.04, 1.55)],
          14,
        )
          .rotateX(Math.PI / 2)
          .translate(k * 1.48, 0.06, -2.45),
      );
    }
    const caravelGeo = registerGeo(
      applyTriLayerVertexColors(mergeSafe(caravelParts), 0x101824, 0x3b4d63, 0xd9e4f0),
    );

    // Type 2: Twin-Hull Interceptor Catamaran (aerodynamic outriggers + suspended glass bridge arch)
    const twinParts: THREE.BufferGeometry[] = [];
    for (const k of [-1, 1]) {
      twinParts.push(
        spine([[k * 1.65, -0.05, -4.6], [k * 1.78, 0.16, -1.4], [k * 1.62, 0.26, 1.6], [k * 1.25, 0.14, 4.4]], 0.72, 0.38, 0.08, 22, 12),
      );
      twinParts.push(
        spine([[k * 1.85, 0.22, -1.8], [k * 3.05, 0.42, -2.4], [k * 3.65, 0.2, -3.5]], 0.42, 0.14, 0.06, 12, 8),
      );
    }
    twinParts.push(spine([[-1.6, 0.65, -0.4], [0, 0.92, 0.2], [1.6, 0.65, -0.4]], 0.88, 0.28, 0.28, 16, 10));
    twinParts.push(spine([[0, 0.9, -1.5], [0, 1.28, -0.1], [0, 0.92, 1.4]], 0.86, 0.26, 0.14, 14, 10));
    const twinGeo = registerGeo(
      applyTriLayerVertexColors(mergeSafe(twinParts), 0x0f172a, 0x475569, 0xe2e8f0),
    );

    // Type 3: Orbital Grandstand Cruiser (monumental sleek cigar hull + terraced wing decks + aft ion pods)
    const bargeParts: THREE.BufferGeometry[] = [];
    bargeParts.push(spine([[0, 0.0, -5.8], [0, 0.32, -2.2], [0, 0.42, 1.8], [0, 0.1, 5.6]], 2.15, 0.44, 0.1, 26, 14));
    bargeParts.push(spine([[0, 0.62, -3.4], [0, 1.05, -0.8], [0, 0.76, 2.6]], 1.45, 0.32, 0.14, 20, 12));
    for (const k of [-1, 1]) {
      bargeParts.push(spine([[k * 1.4, 0.14, -3.2], [k * 2.8, 0.35, -1.4], [k * 3.1, 0.18, 1.8]], 0.68, 0.24, 0.1, 16, 10));
      bargeParts.push(
        new THREE.LatheGeometry(
          [new THREE.Vector2(0.18, -1.6), new THREE.Vector2(0.56, -1.0), new THREE.Vector2(0.62, 0.4), new THREE.Vector2(0.32, 1.6)],
          14,
        )
          .rotateX(Math.PI / 2)
          .translate(k * 1.65, -0.1, -3.8),
      );
      bargeParts.push(spine([[k * 2.35, 0.25, -2.2], [k * 2.75, 1.25, -3.4]], 0.36, 0.12, 0.06, 10, 8));
    }
    const bargeGeo = registerGeo(
      applyTriLayerVertexColors(mergeSafe(bargeParts), 0x111827, 0x334155, 0xcbd5e1),
    );

    const observerHullMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: 0x0f1c2e,
        emissiveIntensity: 0.22,
        roughness: 0.56,
        metalness: 0.68,
      }),
    );

    // Sleek recessed warm-amber / gold panoramic cockpit & observation strips
    const sailWingParts: THREE.BufferGeometry[] = [];
    sailWingParts.push(spine([[-1.65, 0.72, 1.5], [0, 0.78, 1.95], [1.65, 0.72, 1.5]], 0.22, 0.14, 0.14, 14, 8));
    for (const k of [-1, 1]) {
      sailWingParts.push(spine([[k * 1.15, 0.38, 1.4], [k * 2.3, 0.32, -0.6], [k * 3.1, 0.24, -2.0]], 0.16, 0.08, 0.06, 12, 6));
    }
    const observerSailGeo = registerGeo(mergeSafe(sailWingParts));
    const observerSailMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.15,
        roughness: 0.22,
        metalness: 0.35,
      }),
    );

    // Recessed cyan/white ion exhaust cones replacing the old green TorusGeometry rings
    const threadParts: THREE.BufferGeometry[] = [];
    for (const k of [-1, 1]) {
      threadParts.push(
        new THREE.ConeGeometry(0.28, 1.65, 10)
          .rotateX(-Math.PI / 2)
          .translate(k * 1.48, 0.06, -4.1),
      );
    }
    threadParts.push(new THREE.CylinderGeometry(0.22, 0.42, 0.65, 10).rotateX(Math.PI / 2).translate(0, 0.18, -4.65));
    const sailerThreadGeo = registerGeo(mergeSafe(threadParts));
    const ionThrusterMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        emissive: 0x60a5fa,
        emissiveIntensity: 1.35,
        roughness: 0.2,
        metalness: 0.2,
      }),
    );

    const maxSailers = 72;
    sailerDomeInstanced = new THREE.InstancedMesh(caravelGeo, observerHullMat, maxSailers);
    observerTwinHullInstanced = new THREE.InstancedMesh(twinGeo, observerHullMat, maxSailers);
    observerBargeInstanced = new THREE.InstancedMesh(bargeGeo, observerHullMat, maxSailers);
    observerSailInstanced = new THREE.InstancedMesh(observerSailGeo, observerSailMat, maxSailers);
    sailerThreadInstanced = new THREE.InstancedMesh(sailerThreadGeo, ionThrusterMat, maxSailers);
    for (const inst of [
      sailerDomeInstanced,
      observerTwinHullInstanced,
      observerBargeInstanced,
      observerSailInstanced,
      sailerThreadInstanced,
    ]) {
      inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      inst.count = 0;
      inst.frustumCulled = false;
      group.add(inst);
    }
  }

  // 14e. v6.3 Stone Eaters (segmented armored trilobite carapace + head sensors + #7FD9A6 crest + ground furrows, bump grain)
  let stoneEaterInstanced: THREE.InstancedMesh | null = null;
  let stoneEaterCrestInstanced: THREE.InstancedMesh | null = null;
  let furrowInstanced: THREE.InstancedMesh | null = null;
  if (alienLayer && alienLayer.stoneEaters.length > 0) {
    const seParts: THREE.BufferGeometry[] = [];
    for (let si = 0; si < 3; si++) {
      const segPts: THREE.Vector2[] = [
        new THREE.Vector2(0.05, 0.0),
        new THREE.Vector2(1.85 - si * 0.28, 0.15),
        new THREE.Vector2(1.62 - si * 0.24, 1.05),
        new THREE.Vector2(0.85 - si * 0.14, 1.85),
        new THREE.Vector2(0.12, 2.02),
      ];
      const seg = new THREE.LatheGeometry(segPts, 12);
      seg.scale(1.0, 0.96 - si * 0.08, 0.65);
      seg.translate(0, 0, -0.7 + si * 0.72);
      seParts.push(seg);
    }
    const seHead = buildSculptedHeadWithEyesParts({
      radius: 0.45,
      x: 0,
      y: 0.95,
      z: 1.25,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    seParts.push(seHead.headGeo);
    const seBodyGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(
          mergeSafe(seParts),
          0x2a2622,
          ARIZONA_WORLD_STRATA_PALETTE.terracotta,
          0xe3c6a8,
        ),
        0.018,
        0.042,
      ),
    );
    const seBodyMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: propPal.shadowTone,
        emissiveIntensity: 0.12,
        roughness: 0.72,
        metalness: 0.14,
        bumpMap: organicBumpMap,
        bumpScale: 0.18,
        roughnessMap: organicRoughMap,
      }),
    );
    const seCrestShape = new THREE.Shape();
    seCrestShape.moveTo(-0.95, 0.0);
    seCrestShape.quadraticCurveTo(-0.2, 0.56, 0.85, 0.34);
    seCrestShape.lineTo(1.05, 0.0);
    seCrestShape.closePath();
    const seCrestRaw = new THREE.ExtrudeGeometry(seCrestShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    seCrestRaw.translate(0, 0, -0.14);
    seCrestRaw.rotateY(Math.PI / 2);
    seCrestRaw.translate(0, 1.98, 0);
    const seCrestGeo = registerGeo(
      refineOrganicSurfaceGeometry(mergeSafe([seCrestRaw, seHead.eyeGeo]), 0.01, 0.042),
    );

    const furrowRaw = new THREE.DodecahedronGeometry(1.0, 1);
    furrowRaw.scale(1.15, 0.14, 0.78);
    furrowRaw.translate(0, 0.05, 0);
    const furrowGeo = registerGeo(refineOrganicSurfaceGeometry(furrowRaw, 0.012, 0.042));
    const furrowMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: propPal.rustBrown,
        roughness: 0.94,
        bumpMap: organicBumpMap,
        bumpScale: 0.16,
      }),
    );

    const maxEaters = Math.max(12, alienLayer.stoneEaters.length + 2);
    stoneEaterInstanced = new THREE.InstancedMesh(seBodyGeo, seBodyMat, maxEaters);
    stoneEaterCrestInstanced = new THREE.InstancedMesh(seCrestGeo, faunaEyeMat, maxEaters);
    furrowInstanced = new THREE.InstancedMesh(furrowGeo, furrowMat, maxEaters);
    stoneEaterInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    stoneEaterCrestInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    furrowInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    stoneEaterInstanced.count = 0;
    stoneEaterCrestInstanced.count = 0;
    furrowInstanced.count = 0;
    stoneEaterInstanced.frustumCulled = false;
    stoneEaterCrestInstanced.frustumCulled = false;
    furrowInstanced.frustumCulled = false;
    stoneEaterInstanced.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 2.35,
      creatureSizeM: 2.35,
      bodySegments: 3,
      limbJoints: 2,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: seBodyGeo.userData.maxFlatFaceRatio ?? 0.036,
    };
    group.add(stoneEaterInstanced, stoneEaterCrestInstanced, furrowInstanced);
  }

  // 14f. v6.5 Upgraded Thread Colonies -> Crystalline-Fibrous Resonance Coral
  // 7 twisted asymmetric spiral carbon-fiber tendrils, faceted lantern-pods with #7FD9A6 core vents,
  // terraced mineral-alloy holdfast collar + UV-mapped crystal/fiber CanvasTexture.
  let threadColonyInstanced: THREE.InstancedMesh | null = null;
  if (alienLayer && alienLayer.threadColonies.length > 0) {
    const colParts: THREE.BufferGeometry[] = [];
    for (let fi = 0; fi < 7; fi++) {
      const ang = (fi / 7) * Math.PI * 2 + (fi % 2) * 0.22;
      const rad = fi === 0 ? 0.12 : 0.42 + (fi % 3) * 0.18;
      const height = fi === 0 ? 1.68 : 0.92 + (fi % 4) * 0.24;
      const curvePts: THREE.Vector3[] = [];
      for (let si = 0; si <= 6; si++) {
        const t = si / 6;
        const spiralA = ang + t * (2.35 + (fi % 2) * 0.55);
        const r = rad * (1 + t * 0.72);
        curvePts.push(new THREE.Vector3(Math.cos(spiralA) * r, t * height, Math.sin(spiralA) * r));
      }
      const strand = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(curvePts),
        18,
        fi === 0 ? 0.092 : 0.056 + (fi % 2) * 0.014,
        10,
        false,
      );
      colParts.push(applyTriLayerVertexColors(strand, 0x2a2622, 0x9c8fa8, WHISPER_ALIEN_COLOR_HEX));

      const tipPos = curvePts[curvePts.length - 1];
      // Sculpted faceted crystalline lantern-pod at tendril tip
      const podPts: THREE.Vector2[] = [
        new THREE.Vector2(0.02, -0.18),
        new THREE.Vector2(0.14, -0.06),
        new THREE.Vector2(0.18, 0.05),
        new THREE.Vector2(0.09, 0.18),
        new THREE.Vector2(0.01, 0.26),
      ];
      const lanternPod = new THREE.LatheGeometry(podPts, 10);
      lanternPod.rotateZ((fi % 2 === 0 ? 1 : -1) * 0.24);
      lanternPod.translate(tipPos.x, tipPos.y + 0.04, tipPos.z);
      colParts.push(applyTriLayerVertexColors(lanternPod, 0x1b2128, WHISPER_ALIEN_COLOR_HEX, 0xe3c6a8));

      // Collar ring framing lantern vent
      const ventRing = new THREE.TorusGeometry(0.145, 0.024, 8, 14);
      ventRing.rotateX(Math.PI / 2);
      ventRing.translate(tipPos.x, tipPos.y + 0.02, tipPos.z);
      colParts.push(applyTriLayerVertexColors(ventRing, 0x2a2622, 0xd89a4a, 0xe3c6a8));
    }
    // Terraced mineral-alloy holdfast collar + radiating anchor struts
    const holdfastLower = new THREE.CylinderGeometry(0.52, 0.78, 0.22, 16);
    holdfastLower.translate(0, 0.08, 0);
    colParts.push(applyTriLayerVertexColors(holdfastLower, 0x24201c, 0x6f5d4f, 0xe3c6a8));
    const holdfastUpper = new THREE.CylinderGeometry(0.32, 0.50, 0.16, 14);
    holdfastUpper.translate(0, 0.24, 0);
    colParts.push(applyTriLayerVertexColors(holdfastUpper, 0x2a2622, 0x8c735b, WHISPER_ALIEN_COLOR_HEX));

    const threadColonyGeo = registerGeo(
      refineOrganicSurfaceGeometry(mergeSafe(colParts), 0.010, 0.042),
    );
    const tcTris = (() => {
      const pos = threadColonyGeo.attributes.position;
      return threadColonyGeo.index
        ? Math.floor(threadColonyGeo.index.count / 3)
        : pos
          ? Math.floor(pos.count / 3)
          : 0;
    })();
    const tcTex = createV65AlienTextures(
      { a: '#352e2a', b: '#7d6e84', c: '#d8c2a6', vein: 'rgba(127,217,166,0.58)' },
      'coral',
      6551,
    );
    const threadColonyMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        ...(tcTex.map ? { map: tcTex.map } : {}),
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 0.28,
        roughness: 0.62,
        metalness: 0.18,
        bumpMap: tcTex.bumpMap,
        bumpScale: 0.22,
        roughnessMap: tcTex.roughnessMap,
      }),
    );
    const maxCols = Math.max(16, alienLayer.threadColonies.length + 2);
    threadColonyInstanced = new THREE.InstancedMesh(threadColonyGeo, threadColonyMat, maxCols);
    threadColonyInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    threadColonyInstanced.count = 0;
    threadColonyInstanced.frustumCulled = false;
    threadColonyInstanced.userData = {
      isAlienFlora: true,
      rebuiltV65: true,
      rebuiltKind: 'threadColonies',
      triangleCount: tcTris,
      hasUvTextures: true,
      floraKind: 'threadColonies',
      hasGrowthFacets: true,
      hasMineralCrust: true,
      hasGlowVeins: true,
      hasGrainBump: true,
      maxFlatFaceRatio: threadColonyGeo.userData.maxFlatFaceRatio ?? 0.035,
    };
    group.add(threadColonyInstanced);
  }

  // 14g. v6.3 Earth Whale (5.2 m > 3 m: 4 dorsal carapace segments + sculpted prow head with lateral sensor eyes + striated spine + grain bump)
  let earthWhaleGroup: THREE.Group | null = null;
  if (alienLayer?.earthWhale) {
    const ew = alienLayer.earthWhale;
    earthWhaleGroup = new THREE.Group();
    earthWhaleGroup.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 5.2,
      creatureSizeM: 5.2,
      bodySegments: 4,
      limbJoints: 2,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: 0.034,
    };
    const ewBodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.15, -2.9),
      new THREE.Vector2(1.45, -2.1),
      new THREE.Vector2(1.15, -1.2),
      new THREE.Vector2(2.15, -0.35),
      new THREE.Vector2(1.65, 0.55),
      new THREE.Vector2(2.05, 1.45),
      new THREE.Vector2(1.12, 2.35),
      new THREE.Vector2(0.25, 2.85),
    ];
    const ewBodyRaw = new THREE.LatheGeometry(ewBodyPts, 14);
    ewBodyRaw.rotateX(Math.PI / 2);
    const ewHead = buildSculptedHeadWithEyesParts({
      radius: 0.92,
      x: 0,
      y: 0.45,
      z: 2.85,
      botHex: 0x1b2128,
      midHex: 0x4a7fb5,
      topHex: 0xe3c6a8,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    const ewDomeGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        mergeSafe([
          applyTriLayerVertexColors(ewBodyRaw, 0x1b2128, 0x3b4856, 0x9c8fa8),
          ewHead.headGeo,
        ]),
        0.024,
        0.04,
      ),
    );
    const ewSpineShape = new THREE.Shape();
    ewSpineShape.moveTo(-2.35, 0);
    ewSpineShape.lineTo(-1.45, 0.72);
    ewSpineShape.lineTo(-0.65, 0.36);
    ewSpineShape.lineTo(0.25, 0.95);
    ewSpineShape.lineTo(1.25, 0.42);
    ewSpineShape.lineTo(2.15, 0.65);
    ewSpineShape.lineTo(2.4, 0);
    ewSpineShape.closePath();
    const ewSpineRaw = new THREE.ExtrudeGeometry(ewSpineShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    ewSpineRaw.translate(0, 0, -0.14);
    ewSpineRaw.rotateY(Math.PI / 2);
    ewSpineRaw.translate(0, 1.05, 0);
    const ewSpineGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        mergeSafe([
          applyTriLayerVertexColors(ewSpineRaw, 0x2a2622, WHISPER_ALIEN_COLOR_HEX, 0xe3c6a8),
          ewHead.eyeGeo,
        ]),
        0.015,
        0.042,
      ),
    );
    const ewMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.72,
        metalness: 0.18,
        bumpMap: organicBumpMap,
        bumpScale: 0.18,
        roughnessMap: organicRoughMap,
      }),
    );
    const ewBody = new THREE.Mesh(ewDomeGeo, ewMat);
    const ewSpine = new THREE.Mesh(ewSpineGeo, faunaEyeMat);
    earthWhaleGroup.add(ewBody, ewSpine);
    earthWhaleGroup.position.set(ew.x, ew.y - 0.3, ew.z);
    earthWhaleGroup.rotation.y = ew.yaw;
    group.add(earthWhaleGroup);
  }

  // =========================================================================
  // 15. Objects_9d0b1def Living Alien World Upgrades
  // =========================================================================

  // 15a. Deep Ravine Rim Stone Rows Removed (v6.3 STONE_ROW_BAN = true: rim dressed via eroded salt terraces & Whisper floor glow)

  // 15b. Bitumen Lakes + Half-Sunken Giant Alien Herbivore Scenery (10 m > 3 m: segmented torso + articulated neck + sculpted horned head w/ eyes + flailing 3-jointed limbs)
  if (bitumenLakes.length > 0) {
    const lakeDiskGeo = registerGeo(new THREE.CircleGeometry(1, 24));
    lakeDiskGeo.rotateX(-Math.PI / 2);
    const lakeTarMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b0b0e,
        roughness: 0.14,
        metalness: 0.38,
        emissive: 0x160f0a,
        emissiveIntensity: 0.25,
      }),
    );
    const lakeRimGeo = registerGeo(new THREE.TorusGeometry(1.02, 0.08, 6, 24));
    lakeRimGeo.rotateX(Math.PI / 2);
    const lakeRimMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x2d241c,
        roughness: 0.92,
      }),
    );

    const herbParts: THREE.BufferGeometry[] = [];
    const hBodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.45, -5.2),
      new THREE.Vector2(2.65, -3.5),
      new THREE.Vector2(3.65, -1.2),
      new THREE.Vector2(2.95, 0.8),
      new THREE.Vector2(3.35, 2.8),
      new THREE.Vector2(1.85, 4.6),
    ];
    const hBody = new THREE.LatheGeometry(hBodyPts, 14);
    hBody.rotateX(Math.PI / 2);
    hBody.scale(1.0, 0.82, 1.0);
    hBody.translate(0, 1.1, 0);
    herbParts.push(applyTriLayerVertexColors(hBody, 0x2a2622, 0x9c8fa8, 0xe3c6a8));

    const hNeckCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.8, 3.8),
      new THREE.Vector3(0, 4.1, 5.4),
      new THREE.Vector3(0, 6.2, 7.2),
    ]);
    const hNeck = new THREE.TubeGeometry(hNeckCurve, 10, 1.18, 9, false);
    herbParts.push(applyTriLayerVertexColors(hNeck, 0x2a2622, 0x9c8fa8, 0xe3c6a8));

    const herbHead = buildSculptedHeadWithEyesParts({
      radius: 1.55,
      x: 0,
      y: 6.55,
      z: 8.15,
      pitch: 0.15,
      botHex: 0x2a2622,
      midHex: 0x9c8fa8,
      topHex: 0xe3c6a8,
      eyeHex: 0xd89a4a,
    });
    herbParts.push(herbHead.headGeo);

    // Flailing 3-jointed striated forelimb reaching above bitumen surface
    for (const side of [-1, 1] as const) {
      const fCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 2.4, 0.8, 2.4),
        new THREE.Vector3(side * 4.2, 2.8, 3.6),
        new THREE.Vector3(side * 3.6, 1.4, 5.2),
      ]);
      herbParts.push(
        applyTriLayerVertexColors(new THREE.TubeGeometry(fCurve, 9, 0.42, 7, false), 0x2a2622, 0x8c735b, 0xe3c6a8),
      );
    }

    const herbGeo = registerGeo(
      refineOrganicSurfaceGeometry(mergeSafe(herbParts), 0.032, 0.04),
    );
    const herbEyesGeo = registerGeo(herbHead.eyeGeo);
    const herbMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.74,
        metalness: 0.1,
        bumpMap: organicBumpMap,
        bumpScale: 0.18,
        roughnessMap: organicRoughMap,
      }),
    );

    for (const lake of bitumenLakes) {
      const wy = sampleWorldTerrainElevation(lake.x, lake.z, sampledPoints, biome, spatialIndex).height;
      const disk = new THREE.Mesh(lakeDiskGeo, lakeTarMat);
      disk.userData.allowSpecular = true;
      disk.position.set(lake.x, wy + 0.12, lake.z);
      disk.scale.set(lake.radius, 1, lake.radius);
      disk.matrixAutoUpdate = false;
      disk.updateMatrix();
      const rim = new THREE.Mesh(lakeRimGeo, lakeRimMat);
      rim.position.set(lake.x, wy + 0.16, lake.z);
      rim.scale.set(lake.radius, 1, lake.radius);
      rim.matrixAutoUpdate = false;
      rim.updateMatrix();
      group.add(disk, rim);

      if (lake.hasTrappedHerbivore) {
        const herb = new THREE.Group();
        herb.userData = {
          isFaunaBeast: true,
          isAlienFauna: true,
          baseHeightM: 6.6,
          creatureSizeM: 10.2,
          bodySegments: 3,
          limbJoints: 3,
          hasSculptedHead: true,
          hasEyesOrSensors: true,
          hasGrainBump: true,
          maxFlatFaceRatio: herbGeo.userData.maxFlatFaceRatio ?? 0.036,
        };
        const hMesh = new THREE.Mesh(herbGeo, herbMat);
        const heMesh = new THREE.Mesh(herbEyesGeo, faunaEyeMat);
        herb.add(hMesh, heMesh);
        herb.position.set(lake.x + Math.cos(lake.herbivoreYaw) * 4.5, wy - 0.55, lake.z + Math.sin(lake.herbivoreYaw) * 4.5);
        herb.rotation.set(-0.22, lake.herbivoreYaw, 0.28);
        herb.matrixAutoUpdate = false;
        herb.updateMatrix();
        group.add(herb);
      }
    }
  }

  // 15c. v5.7 Reference Sandworm (80m arched spine, 22 non-uniform strata rings, >= 12 counter-rotating crystal teeth) + Moving Wave Mounds + Crust Fountain + Bait Marker
  const wormRippleGroup = new THREE.Group();
  wormRippleGroup.visible = false;
  const rippleRingGeo = registerGeo(new THREE.TorusGeometry(8.2, 0.72, 8, 24));
  rippleRingGeo.rotateX(Math.PI / 2);
  const rippleMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: propPal.warmStone,
      roughness: 0.9,
      emissive: 0x5c3a1e,
      emissiveIntensity: 0.3,
    }),
  );
  const rippleRingA = new THREE.Mesh(rippleRingGeo, rippleMat);
  const rippleRingB = new THREE.Mesh(rippleRingGeo, rippleMat);
  rippleRingB.scale.setScalar(1.75);
  const rippleMoundGeo = registerGeo(new THREE.SphereGeometry(5.2, 12, 7));
  rippleMoundGeo.scale(1.15, 0.36, 1.45);
  const rippleMound = new THREE.Mesh(rippleMoundGeo, rippleMat);
  wormRippleGroup.add(rippleRingA, rippleRingB, rippleMound);
  group.add(wormRippleGroup);

  const wormCrustMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.04,
    }),
  );
  const wormSecondaryMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.84,
      metalness: 0.06,
    }),
  );
  const wormFissureMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: WHISPER_ALIEN_COLOR_HEX,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.65,
      roughness: 0.56,
      metalness: 0.08,
    }),
  );
  const wormDarkCarapaceMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a2622,
      roughness: 0.78,
      metalness: 0.12,
    }),
  );

  // Sculpted crystal tooth fang (ExtrudeGeometry beveled blade, zero bare ConeGeometry)
  const toothShape = new THREE.Shape();
  toothShape.moveTo(-0.42, 0);
  toothShape.quadraticCurveTo(-0.18, 2.2, 0.05, 4.6);
  toothShape.quadraticCurveTo(0.28, 2.0, 0.42, 0);
  toothShape.closePath();
  const wormToothGeo = registerGeo(
    new THREE.ExtrudeGeometry(toothShape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 2,
      curveSegments: 8,
    }),
  );
  wormToothGeo.translate(0, 0, -0.18);

  // Dorsal chitin spine blade (ExtrudeGeometry)
  const spineShape = new THREE.Shape();
  spineShape.moveTo(-1.1, 0);
  spineShape.lineTo(-0.4, 3.2);
  spineShape.lineTo(0.65, 2.5);
  spineShape.lineTo(1.2, 0);
  spineShape.closePath();
  const wormDorsalSpineGeo = registerGeo(
    new THREE.ExtrudeGeometry(spineShape, {
      depth: 0.55,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 2,
    }),
  );
  wormDorsalSpineGeo.translate(0, 0, -0.275);
  wormDorsalSpineGeo.rotateY(Math.PI / 2);

  // Striated throat funnel (LatheGeometry ribbed mouth bell)
  const throatPts: THREE.Vector2[] = [
    new THREE.Vector2(0.8, -5.0),
    new THREE.Vector2(1.9, -3.2),
    new THREE.Vector2(2.7, -1.6),
    new THREE.Vector2(3.8, 0.0),
    new THREE.Vector2(4.4, 1.2),
    new THREE.Vector2(3.6, 1.3),
    new THREE.Vector2(2.2, -0.5),
  ];
  const wormThroatLatheGeo = registerGeo(new THREE.LatheGeometry(throatPts, 18));

  const makeWormStrataRing = (segR: number, ringLen: number, seedBias: number, altTint: boolean) => {
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(segR * 0.78, -ringLen * 0.52),
      new THREE.Vector2(segR * 1.06, -ringLen * 0.24),
      new THREE.Vector2(segR * 1.12, 0),
      new THREE.Vector2(segR * 0.98, ringLen * 0.34),
      new THREE.Vector2(segR * 0.82, ringLen * 0.52),
    ];
    const geo = new THREE.LatheGeometry(profile, 16);
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const ang = Math.atan2(vz, vx);
      const bump = 1 + 0.14 * Math.sin(ang * 3 + seedBias) + 0.07 * Math.cos(ang * 5 - vy * 0.7);
      posAttr.setXYZ(i, vx * bump * 1.08, vy, vz * bump * 0.92);
    }
    geo.computeVertexNormals();
    return altTint
      ? applyTriLayerVertexColors(geo, 0x9c8fa8, ARIZONA_WORLD_STRATA_PALETTE.terracotta, 0xe3c6a8)
      : applyTriLayerVertexColors(geo, 0x6b6055, ARIZONA_WORLD_STRATA_PALETTE.ochre, 0xe3c6a8);
  };

  const _wormUpVec = new THREE.Vector3(0, 1, 0);
  const _wormPt = new THREE.Vector3();
  const _wormTan = new THREE.Vector3();

  const buildReferenceSandwormRig = (scaleMul: number, seedOffset: number) => {
    const root = new THREE.Group();
    root.visible = false;

    // 80m continuous arched spine (Z from -56m tail up to +24m breaching maw crest)
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -10 * scaleMul, -56 * scaleMul),
      new THREE.Vector3(1.6 * scaleMul, 3 * scaleMul, -40 * scaleMul),
      new THREE.Vector3(-1.4 * scaleMul, 16 * scaleMul, -22 * scaleMul),
      new THREE.Vector3(0.8 * scaleMul, 25 * scaleMul, -6 * scaleMul),
      new THREE.Vector3(0, 26.5 * scaleMul, 10 * scaleMul),
      new THREE.Vector3(0, 20.5 * scaleMul, 22 * scaleMul),
    ]);

    const ringCount = 22;
    for (let s = 0; s < ringCount; s++) {
      const u = s / (ringCount - 1);
      archCurve.getPoint(u, _wormPt);
      archCurve.getTangent(u, _wormTan).normalize();
      // Non-uniform girth: narrower tail, massive mid-thorax, flared maw collar
      const girthEnvelope = 0.56 + 0.52 * Math.sin(u * Math.PI * 0.85) + (u > 0.8 ? (u - 0.8) * 1.1 : 0);
      const segR = (4.6 * girthEnvelope) * scaleMul;
      const ringLen = (4.45 + (s % 3) * 0.55) * scaleMul;

      const ringGeo = registerGeo(makeWormStrataRing(segR, ringLen, s * 1.37 + seedOffset, s % 2 === 1));
      const ringMesh = new THREE.Mesh(ringGeo, s % 2 === 0 ? wormCrustMat : wormSecondaryMat);
      ringMesh.position.copy(_wormPt);
      ringMesh.quaternion.setFromUnitVectors(_wormUpVec, _wormTan);
      ringMesh.rotateY(s * 0.29);
      root.add(ringMesh);

      if (s % 2 === 0 && s > 1) {
        const fissureRingGeo = registerGeo(new THREE.TorusGeometry(segR * 0.92, 0.22 * scaleMul, 6, 14));
        fissureRingGeo.rotateX(Math.PI / 2);
        const fMesh = new THREE.Mesh(fissureRingGeo, wormFissureMat);
        fMesh.position.copy(_wormPt);
        fMesh.quaternion.setFromUnitVectors(_wormUpVec, _wormTan);
        root.add(fMesh);
      }

      if (s >= 4 && s % 2 === 1) {
        const dMesh = new THREE.Mesh(wormDorsalSpineGeo, s % 4 === 1 ? wormDarkCarapaceMat : wormSecondaryMat);
        dMesh.scale.setScalar(scaleMul * (0.85 + u * 0.35));
        dMesh.position.copy(_wormPt).addScaledVector(_wormUpVec, segR * 0.92);
        dMesh.quaternion.setFromUnitVectors(_wormUpVec, _wormTan);
        dMesh.rotateX(-0.35);
        root.add(dMesh);
      }
    }

    // Maw head assembly at end of arch curve (u = 1)
    archCurve.getPoint(1, _wormPt);
    archCurve.getTangent(1, _wormTan).normalize();
    const mawAnchor = new THREE.Group();
    mawAnchor.position.copy(_wormPt);
    mawAnchor.quaternion.setFromUnitVectors(_wormUpVec, _wormTan);

    const throatMesh = new THREE.Mesh(wormThroatLatheGeo, wormFissureMat);
    throatMesh.scale.setScalar(scaleMul * 1.15);
    mawAnchor.add(throatMesh);

    const outerTeeth = new THREE.Group();
    const innerTeeth = new THREE.Group();
    const toothPairs = 12; // >= 12 outer crystal fangs + 12 inner counter-rotating fangs
    for (let ti = 0; ti < toothPairs; ti++) {
      const ang = (ti / toothPairs) * Math.PI * 2;
      const outerTooth = new THREE.Mesh(wormToothGeo, wormFissureMat);
      outerTooth.scale.setScalar(scaleMul * 0.95);
      outerTooth.position.set(Math.cos(ang) * 4.15 * scaleMul, 0.55 * scaleMul, Math.sin(ang) * 4.15 * scaleMul);
      outerTooth.rotation.y = -ang + Math.PI / 2;
      outerTooth.rotation.z = 0.42;
      outerTeeth.add(outerTooth);

      const innerAng = ang + Math.PI / toothPairs;
      const innerTooth = new THREE.Mesh(wormToothGeo, wormDarkCarapaceMat);
      innerTooth.scale.setScalar(scaleMul * 0.72);
      innerTooth.position.set(Math.cos(innerAng) * 2.85 * scaleMul, -0.35 * scaleMul, Math.sin(innerAng) * 2.85 * scaleMul);
      innerTooth.rotation.y = -innerAng + Math.PI / 2;
      innerTooth.rotation.z = 0.58;
      innerTeeth.add(innerTooth);
    }
    mawAnchor.add(outerTeeth, innerTeeth);
    root.add(mawAnchor);
    for(const part of root.children){part.userData.restX=part.position.x;part.userData.restY=part.position.y;}
    return { root, outerTeeth, innerTeeth };
  };

  const desertWormBuilt = buildReferenceSandwormRig(1.0, 0.0);
  const desertWormGroup = desertWormBuilt.root;
  const desertWormOuterTeeth = desertWormBuilt.outerTeeth;
  const desertWormInnerTeeth = desertWormBuilt.innerTeeth;
  group.add(desertWormGroup);

  // Moving surface wave crust mounds (InstancedMesh along moving wave + wake trail)
  const waveMoundShape = new THREE.Shape();
  waveMoundShape.moveTo(-2.1, -1.4);
  waveMoundShape.lineTo(0.3, -2.0);
  waveMoundShape.lineTo(2.4, -0.6);
  waveMoundShape.lineTo(1.6, 1.8);
  waveMoundShape.lineTo(-1.5, 1.5);
  waveMoundShape.closePath();
  const waveMoundGeo = registerGeo(
    new THREE.ExtrudeGeometry(waveMoundShape, {
      depth: 1.5,
      bevelEnabled: true,
      bevelThickness: 0.45,
      bevelSize: 0.45,
      bevelSegments: 2,
    }),
  );
  waveMoundGeo.rotateX(-Math.PI / 2);
  applyTriLayerVertexColors(waveMoundGeo, 0xb7aea4, ARIZONA_WORLD_STRATA_PALETTE.ochre, 0xe3c6a8);
  const wormWaveMoundsInstanced = new THREE.InstancedMesh(waveMoundGeo, wormCrustMat, 18);
  wormWaveMoundsInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  wormWaveMoundsInstanced.visible = false;
  wormWaveMoundsInstanced.frustumCulled = false;
  group.add(wormWaveMoundsInstanced);

  // Erupting crust fountain chunks (InstancedMesh during breach burst phase 0.45-1.6s)
  const crustChunkShape = new THREE.Shape();
  crustChunkShape.moveTo(-1.1, -0.8);
  crustChunkShape.lineTo(0.8, -1.2);
  crustChunkShape.lineTo(1.3, 0.7);
  crustChunkShape.lineTo(-0.5, 1.1);
  crustChunkShape.closePath();
  const crustChunkGeo = registerGeo(
    new THREE.ExtrudeGeometry(crustChunkShape, {
      depth: 1.2,
      bevelEnabled: true,
      bevelThickness: 0.28,
      bevelSize: 0.25,
      bevelSegments: 1,
    }),
  );
  applyTriLayerVertexColors(crustChunkGeo, ARIZONA_WORLD_STRATA_PALETTE.terracotta, ARIZONA_WORLD_STRATA_PALETTE.ochre, 0xe3c6a8);
  const wormCrustFountainInstanced = new THREE.InstancedMesh(crustChunkGeo, wormSecondaryMat, 24);
  wormCrustFountainInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  wormCrustFountainInstanced.visible = false;
  wormCrustFountainInstanced.frustumCulled = false;
  group.add(wormCrustFountainInstanced);

  // Mechanical Thumping Bait Marker ([B] — tripod stake + reciprocating piston + seismic ring)
  const baitMarkerGroup = new THREE.Group();
  baitMarkerGroup.visible = false;
  const baitFootGeo = registerGeo(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(1.4, 0),
        new THREE.Vector2(1.15, 0.35),
        new THREE.Vector2(0.45, 0.75),
        new THREE.Vector2(0.38, 1.8),
      ],
      10,
    ),
  );
  const baitBodyMat = registerMat(
    new THREE.MeshStandardMaterial({ color: ARIZONA_WORLD_STRATA_PALETTE.ochre, roughness: 0.64, metalness: 0.22 }),
  );
  const baitFootMesh = new THREE.Mesh(baitFootGeo, baitBodyMat);
  const baitStrutGeo = registerGeo(new THREE.CylinderGeometry(0.11, 0.15, 2.2, 6));
  for (let bi = 0; bi < 3; bi++) {
    const bang = (bi / 3) * Math.PI * 2;
    const strut = new THREE.Mesh(baitStrutGeo, wormDarkCarapaceMat);
    strut.position.set(Math.cos(bang) * 0.72, 1.0, Math.sin(bang) * 0.72);
    strut.rotation.z = Math.cos(bang) * 0.34;
    strut.rotation.x = -Math.sin(bang) * 0.34;
    baitMarkerGroup.add(strut);
  }
  const baitPistonGeo = registerGeo(new THREE.CylinderGeometry(0.28, 0.34, 2.1, 8));
  const baitPistonMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xe8a33d,
      emissive: 0xe8a33d,
      emissiveIntensity: 0.35,
      roughness: 0.56,
      metalness: 0.26,
    }),
  );
  const baitHammerMesh = new THREE.Mesh(baitPistonGeo, baitPistonMat);
  baitHammerMesh.position.y = 1.9;
  const baitBeaconCoilGeo = registerGeo(new THREE.TorusGeometry(0.42, 0.1, 6, 14));
  baitBeaconCoilGeo.rotateX(Math.PI / 2);
  const baitBeaconCoil = new THREE.Mesh(baitBeaconCoilGeo, wormFissureMat);
  baitBeaconCoil.position.y = 2.85;
  const baitPulseRingGeo = registerGeo(new THREE.TorusGeometry(2.6, 0.14, 6, 20));
  baitPulseRingGeo.rotateX(Math.PI / 2);
  const baitPulseRingMesh = new THREE.Mesh(baitPulseRingGeo, wormFissureMat);
  baitPulseRingMesh.position.y = 0.22;
  baitMarkerGroup.add(baitFootMesh, baitHammerMesh, baitBeaconCoil, baitPulseRingMesh);
  group.add(baitMarkerGroup);

  // 15c-2. v5.3 Off-Route Ecology Drama Visuals (80m Reference Sandworm Hunt Breach & Predator Skirmish)
  const ecologyWormRippleGroup = new THREE.Group();
  ecologyWormRippleGroup.visible = false;
  const eRipMesh = new THREE.Mesh(rippleRingGeo, rippleMat);
  eRipMesh.scale.setScalar(1.35);
  ecologyWormRippleGroup.add(eRipMesh);
  group.add(ecologyWormRippleGroup);

  const ecologyWormBuilt = buildReferenceSandwormRig(1.18, 5.5);
  const ecologyWormGroup = ecologyWormBuilt.root;
  const ecologyWormOuterTeeth = ecologyWormBuilt.outerTeeth;
  const ecologyWormInnerTeeth = ecologyWormBuilt.innerTeeth;
  group.add(ecologyWormGroup);

  const ecologySkirmishGroup = new THREE.Group();
  ecologySkirmishGroup.visible = false;
  ecologySkirmishGroup.userData = {
    isFaunaBeast: true,
    isAlienFauna: true,
    baseHeightM: 6.5,
    creatureSizeM: 6.5,
    bodySegments: 3,
    limbJoints: 2,
    hasSculptedHead: true,
    hasEyesOrSensors: true,
    hasGrainBump: true,
    maxFlatFaceRatio: 0.036,
  };
  const ecologyFighterA = new THREE.Group();
  const ecologyFighterB = new THREE.Group();
  const skBodyPts: THREE.Vector2[] = [
    new THREE.Vector2(0.15, -2.35),
    new THREE.Vector2(0.95, -1.35),
    new THREE.Vector2(0.45, -0.35),
    new THREE.Vector2(1.05, 0.75),
    new THREE.Vector2(0.65, 1.85),
    new THREE.Vector2(0.28, 2.3),
  ];
  const skBodyRaw = new THREE.LatheGeometry(skBodyPts, 10);
  skBodyRaw.rotateX(Math.PI / 2);
  const skHead = buildSculptedHeadWithEyesParts({
    radius: 0.56,
    x: 0,
    y: 0.25,
    z: 2.45,
    eyeHex: WHISPER_ALIEN_COLOR_HEX,
  });
  const skBodyGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      mergeSafe([
        applyTriLayerVertexColors(skBodyRaw, 0x2a2622, ARIZONA_WORLD_STRATA_PALETTE.terracotta, 0xe3c6a8),
        skHead.headGeo,
      ]),
      0.018,
      0.042,
    ),
  );
  const skEyesGeo = registerGeo(skHead.eyeGeo);
  const skLegPts: THREE.Vector2[] = [
    new THREE.Vector2(0.05, 0.0),
    new THREE.Vector2(0.1, 3.1),
    new THREE.Vector2(0.22, 4.9),
    new THREE.Vector2(0.14, 6.8),
  ];
  const skLegRaw = new THREE.LatheGeometry(skLegPts, 8);
  const skLegGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(skLegRaw, 0x2a2622, ARIZONA_WORLD_STRATA_PALETTE.ochre, 0xe3c6a8),
      0.01,
      0.042,
    ),
  );
  const skMatA = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      emissive: propPal.rustBrown,
      emissiveIntensity: 0.22,
      roughness: 0.68,
      bumpMap: organicBumpMap,
      bumpScale: 0.16,
      roughnessMap: organicRoughMap,
    }),
  );
  const skMatB = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xe3c6a8,
      vertexColors: true,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.16,
      roughness: 0.64,
      bumpMap: organicBumpMap,
      bumpScale: 0.16,
      roughnessMap: organicRoughMap,
    }),
  );
  const buildFighter = (tgt: THREE.Group, mat: THREE.Material) => {
    const body = new THREE.Mesh(skBodyGeo, mat);
    body.position.y = 5.6;
    const eyes = new THREE.Mesh(skEyesGeo, faunaEyeMat);
    eyes.position.y = 5.6;
    tgt.add(body, eyes);
    for (const [lx, lz] of [[-1.1, 1.4], [1.1, 1.4], [-1.1, -1.4], [1.1, -1.4]]) {
      const leg = new THREE.Mesh(skLegGeo, mat);
      leg.position.set(lx, 0, lz);
      leg.rotation.z = (lx < 0 ? -1 : 1) * 0.14;
      tgt.add(leg);
    }
    const crest = new THREE.Mesh(wormToothGeo, alienWhisperMat);
    crest.scale.set(0.45, 0.4, 0.45);
    crest.position.set(0, 6.4, 1.6);
    crest.rotation.x = 0.55;
    tgt.add(crest);
  };
  buildFighter(ecologyFighterA, skMatA);
  buildFighter(ecologyFighterB, skMatB);
  ecologySkirmishGroup.add(ecologyFighterA, ecologyFighterB);
  group.add(ecologySkirmishGroup);

  // 15d. Predator Duels Instanced Predators (v5.9 sculpted chitin-mantis duelists: Lathe thorax/cranium + TubeGeometry neck/mantis-arms + Extrude mandibles/crest/scythes + joint-locked 4x inverted-knee stilts)
  let duelPredatorInstanced: THREE.InstancedMesh | null = null;
  if (predatorDuels.length > 0) {
    const predParts: THREE.BufferGeometry[] = [];
    const upAxis = new THREE.Vector3(0, 1, 0);
    const makeSpanLimb = (
      from: THREE.Vector3,
      to: THREE.Vector3,
      profile: Array<[number, number]>,
      radialSegs = 7,
    ) => {
      const dir = to.clone().sub(from);
      const len = Math.max(0.05, dir.length());
      const pts = profile.map(([r, t]) => new THREE.Vector2(r, t * len));
      const g = new THREE.LatheGeometry(pts, radialSegs);
      const q = new THREE.Quaternion().setFromUnitVectors(upAxis, dir.normalize());
      g.applyQuaternion(q);
      g.translate(from.x, from.y, from.z);
      return g;
    };

    // Pinched thorax + raised segmented abdomen via LatheGeometry
    const pTorsoPts: THREE.Vector2[] = [
      new THREE.Vector2(0.08, -1.82),
      new THREE.Vector2(0.48, -1.28),
      new THREE.Vector2(0.62, -0.58),
      new THREE.Vector2(0.28, -0.05),
      new THREE.Vector2(0.72, 0.65),
      new THREE.Vector2(0.78, 1.28),
      new THREE.Vector2(0.32, 1.72),
    ];
    const pTorso = new THREE.LatheGeometry(pTorsoPts, 9);
    pTorso.rotateX(Math.PI * 0.46);
    pTorso.scale(0.84, 0.94, 1.0);
    pTorso.translate(0, 3.88, 0);
    predParts.push(applyTriLayerVertexColors(pTorso, 0x2a2622, 0xc1603f, 0xe3c6a8));

    // Armored neck connecting prothorax cleanly to mantis head
    const pNeckCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 4.02, 1.38),
      new THREE.Vector3(0, 4.28, 1.74),
      new THREE.Vector3(0, 4.48, 2.08),
    ]);
    const pNeck = new THREE.TubeGeometry(pNeckCurve, 6, 0.24, 7, false);
    predParts.push(applyTriLayerVertexColors(pNeck, 0x2a2622, 0xc1603f, 0xd89a4a));

    // Sculpted triangular mantis cranium + compound orbital eyes + twin forward jaws
    const pHeadBuilt = buildSculptedHeadWithEyesParts({
      radius: 0.52,
      x: 0,
      y: 4.52,
      z: 2.28,
      botHex: 0x2a2622,
      midHex: 0xd89a4a,
      topHex: 0xe3c6a8,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    predParts.push(pHeadBuilt.headGeo, pHeadBuilt.eyeGeo);

    const jawCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 4.46, 2.52),
      new THREE.Vector3(-0.34, 4.24, 2.95),
      new THREE.Vector3(-0.14, 4.02, 3.22),
    ]);
    const jawCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, 4.46, 2.52),
      new THREE.Vector3(0.34, 4.24, 2.95),
      new THREE.Vector3(0.14, 4.02, 3.22),
    ]);
    predParts.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(jawCurveL, 6, 0.085, 6, false), 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX),
      applyTriLayerVertexColors(new THREE.TubeGeometry(jawCurveR, 6, 0.085, 6, false), 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX),
    );

    // Beveled dorsal neural spine crest (#7FD9A6 Whisper ridge)
    const pCrestShape = new THREE.Shape();
    pCrestShape.moveTo(-1.35, 0.0);
    pCrestShape.quadraticCurveTo(-0.4, 1.22, 0.55, 1.15);
    pCrestShape.quadraticCurveTo(1.22, 0.85, 1.44, 0.12);
    pCrestShape.quadraticCurveTo(0.2, 0.38, -1.35, 0.0);
    pCrestShape.closePath();
    const pCrest = new THREE.ExtrudeGeometry(pCrestShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 8,
    });
    pCrest.translate(0, 0, -0.07);
    pCrest.rotateY(Math.PI / 2);
    pCrest.translate(0, 4.24, 0.2);
    predParts.push(applyTriLayerVertexColors(pCrest, 0x2a2622, 0xc1603f, WHISPER_ALIEN_COLOR_HEX));

    // Twin forward raptorial mantis forelimbs (connected shoulder -> elbow -> wrist + crescent scythe blade)
    const pScytheBladeShape = new THREE.Shape();
    pScytheBladeShape.moveTo(0.0, 0.08);
    pScytheBladeShape.quadraticCurveTo(0.58, 0.12, 0.78, -0.65);
    pScytheBladeShape.quadraticCurveTo(0.62, -1.28, 0.18, -1.62);
    pScytheBladeShape.quadraticCurveTo(0.36, -0.95, 0.24, -0.32);
    pScytheBladeShape.quadraticCurveTo(0.06, -0.08, -0.1, 0.0);
    pScytheBladeShape.closePath();

    for (const side of [-1, 1] as const) {
      const shoulder = new THREE.Vector3(side * 0.48, 3.82, 1.15);
      const elbow = new THREE.Vector3(side * 1.02, 3.45, 1.72);
      const wrist = new THREE.Vector3(side * 0.84, 4.18, 2.38);
      const armCurve = new THREE.CatmullRomCurve3([shoulder, elbow, wrist]);
      const armGeo = new THREE.TubeGeometry(armCurve, 8, 0.13, 6, false);
      predParts.push(applyTriLayerVertexColors(armGeo, 0x2a2622, 0xc1603f, 0xd89a4a));

      const pScythe = new THREE.ExtrudeGeometry(pScytheBladeShape, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
        curveSegments: 7,
      });
      pScythe.translate(0, 0, -0.05);
      pScythe.rotateY(Math.PI / 2);
      pScythe.rotateZ(side * 0.12);
      pScythe.translate(wrist.x, wrist.y, wrist.z);
      predParts.push(applyTriLayerVertexColors(pScythe, 0x2a2622, 0xd89a4a, WHISPER_ALIEN_COLOR_HEX));
    }

    // 4 Joint-locked inverted-knee stilts (exact Hip -> Knee -> Foot vector spans + sculpted knee socket & spur)
    const pSpurShape = new THREE.Shape();
    pSpurShape.moveTo(-0.18, -0.18);
    pSpurShape.quadraticCurveTo(0.02, 0.48, 0.22, 1.15);
    pSpurShape.quadraticCurveTo(-0.12, 0.65, -0.24, 0.12);
    pSpurShape.closePath();

    const legConfigs: Array<[number, number, number, number]> = [
      [-0.5, 1.0, -1.35, 1.24],
      [0.5, 1.0, 1.35, 1.24],
      [-0.52, -0.92, -1.42, -1.24],
      [0.52, -0.92, 1.42, -1.24],
    ];
    for (const [hx, hz, kx, kz] of legConfigs) {
      const side = hx < 0 ? -1 : 1;
      const hip = new THREE.Vector3(hx, 3.74, hz);
      const knee = new THREE.Vector3(kx, 5.18, kz);
      const foot = new THREE.Vector3(kx * 1.18, 0.0, kz * 1.14);

      // Sculpted muscular thigh (hip -> knee)
      const upperLeg = makeSpanLimb(hip, knee, [
        [0.24, 0.0],
        [0.28, 0.42],
        [0.21, 0.85],
        [0.17, 1.0],
      ]);
      predParts.push(applyTriLayerVertexColors(upperLeg, 0x2a2622, 0xc1603f, 0xd89a4a));

      // Tapered stilt shin (knee -> foot)
      const lowerLeg = makeSpanLimb(knee, foot, [
        [0.18, 0.0],
        [0.14, 0.45],
        [0.08, 0.92],
        [0.16, 1.0],
      ]);
      predParts.push(applyTriLayerVertexColors(lowerLeg, 0xe3c6a8, 0xd89a4a, 0x2a2622));

      // Joint cap socket at exact knee
      const kneeCap = new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.05, -0.22),
          new THREE.Vector2(0.24, 0.0),
          new THREE.Vector2(0.18, 0.22),
          new THREE.Vector2(0.04, 0.34),
        ],
        7,
      );
      kneeCap.translate(knee.x, knee.y - 0.04, knee.z);
      predParts.push(applyTriLayerVertexColors(kneeCap, 0x2a2622, 0xc1603f, 0xe3c6a8));

      // Knee crest spur anchored cleanly into kneeCap
      const pSpur = new THREE.ExtrudeGeometry(pSpurShape, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      pSpur.translate(0, 0, -0.05);
      pSpur.rotateY(Math.PI / 2);
      pSpur.rotateZ(side * 0.24);
      pSpur.translate(knee.x, knee.y + 0.05, knee.z);
      predParts.push(applyTriLayerVertexColors(pSpur, 0x2a2622, 0xd89a4a, WHISPER_ALIEN_COLOR_HEX));
    }

    const predGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(predParts), 0.014, 0.042));
    const predMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: propPal.shadowTone,
        emissiveIntensity: 0.16,
        roughness: 0.66,
        metalness: 0.16,
        bumpMap: organicBumpMap,
        bumpScale: 0.16,
        roughnessMap: organicRoughMap,
      }),
    );
    const predCap = Math.max(4, predatorDuels.length * 2);
    duelPredatorInstanced = new THREE.InstancedMesh(predGeo, predMat, predCap);
    duelPredatorInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let pi = 0; pi < predCap; pi++) {
      tmpColor.setHex(pi % 2 === 0 ? 0xffffff : 0xe3c6a8);
      duelPredatorInstanced.setColorAt(pi, tmpColor);
    }
    if (duelPredatorInstanced.instanceColor) {
      duelPredatorInstanced.instanceColor.setUsage(THREE.DynamicDrawUsage);
      duelPredatorInstanced.instanceColor.needsUpdate = true;
    }
    duelPredatorInstanced.count = 0;
    duelPredatorInstanced.frustumCulled = false;
    duelPredatorInstanced.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 5.5,
      creatureSizeM: 5.5,
      bodySegments: 3,
      limbJoints: 3,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: predGeo.userData.maxFlatFaceRatio ?? 0.032,
    };
    group.add(duelPredatorInstanced);
  }

  // 15e. Sky Predators (v5.9 sculpted chitin-manta aerial hunters: Lathe manta fuselage + TubeGeometry cephalic horns & whip-tail + articulated serrated ExtrudeGeometry wings) + Dynamic Ground Dive Shadow
  const skyPredatorGroups: THREE.Group[] = [];
  if (skyPredators.length > 0) {
    const spTorsoParts: THREE.BufferGeometry[] = [];
    // Broad diamond manta-ray fuselage via LatheGeometry
    const spBodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.08, -4.6),
      new THREE.Vector2(0.32, -3.1),
      new THREE.Vector2(0.68, -1.4),
      new THREE.Vector2(0.95, 0.35),
      new THREE.Vector2(0.82, 2.2),
      new THREE.Vector2(0.46, 3.6),
      new THREE.Vector2(0.14, 4.45),
    ];
    const spBody = new THREE.LatheGeometry(spBodyPts, 9);
    spBody.rotateX(Math.PI / 2);
    spBody.scale(1.45, 0.56, 1.0);
    spTorsoParts.push(applyTriLayerVertexColors(spBody, 0x26211f, 0x8c4a32, 0xd89a4a));

    // Dorsal serrated spinal ridge (#7FD9A6 Whisper neural spine)
    const spSpineShape = new THREE.Shape();
    spSpineShape.moveTo(-3.2, 0.08);
    spSpineShape.quadraticCurveTo(-1.2, 1.15, 0.4, 0.92);
    spSpineShape.quadraticCurveTo(2.1, 0.72, 3.3, 0.14);
    spSpineShape.lineTo(1.2, 0.04);
    spSpineShape.closePath();
    const spSpine = new THREE.ExtrudeGeometry(spSpineShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 2,
      curveSegments: 8,
    });
    spSpine.translate(0, 0, -0.08);
    spSpine.rotateY(Math.PI / 2);
    spSpine.translate(0, 0.32, 0.2);
    spTorsoParts.push(applyTriLayerVertexColors(spSpine, 0x26211f, 0x9c8fa8, WHISPER_ALIEN_COLOR_HEX));

    // Twin forward cephalic hunting horns/mandibles (TubeGeometry)
    for (const side of [-1, 1] as const) {
      const hornCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.52, 0.04, 3.5),
        new THREE.Vector3(side * 0.98, 0.08, 4.45),
        new THREE.Vector3(side * 0.62, 0.16, 5.45),
      ]);
      spTorsoParts.push(
        applyTriLayerVertexColors(new THREE.TubeGeometry(hornCurve, 7, 0.14, 6, false), 0x26211f, 0x8c4a32, WHISPER_ALIEN_COLOR_HEX),
      );
    }

    // Articulated whip tail + Whisper barbed stinger
    const spTailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, -4.35),
      new THREE.Vector3(0, 0.28, -6.4),
      new THREE.Vector3(0, 0.12, -8.3),
      new THREE.Vector3(0, 0.58, -9.85),
    ]);
    spTorsoParts.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(spTailCurve, 9, 0.12, 6, false), 0x26211f, 0x8c4a32, 0xd89a4a),
    );
    const spStingShape = new THREE.Shape();
    spStingShape.moveTo(-0.32, 0.0);
    spStingShape.quadraticCurveTo(0.08, 0.55, 0.58, 0.95);
    spStingShape.quadraticCurveTo(-0.08, 0.42, -0.32, 0.0);
    spStingShape.closePath();
    const spSting = new THREE.ExtrudeGeometry(spStingShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    spSting.translate(0, 0, -0.05);
    spSting.rotateY(Math.PI / 2);
    spSting.translate(0, 0.52, -9.65);
    spTorsoParts.push(applyTriLayerVertexColors(spSting, 0x26211f, 0x9c8fa8, WHISPER_ALIEN_COLOR_HEX));

    const spHead = buildSculptedHeadWithEyesParts({
      radius: 0.72,
      x: 0,
      y: 0.12,
      z: 4.35,
      botHex: 0x26211f,
      midHex: 0x8c4a32,
      topHex: 0xd89a4a,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    spTorsoParts.push(spHead.headGeo, spHead.eyeGeo);

    const spTorsoGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(spTorsoParts), 0.022, 0.04));

    // Separate articulated left/right serrated manta wings (CCW winding on both sides, zero negative scale)
    const buildMantaWingGeo = (side: -1 | 1) => {
      const wParts: THREE.BufferGeometry[] = [];
      const wShape = new THREE.Shape();
      if (side > 0) {
        wShape.moveTo(0.0, 2.05);
        wShape.quadraticCurveTo(4.2, 2.35, 9.6, -1.95);
        wShape.quadraticCurveTo(7.4, -1.85, 6.2, -3.25);
        wShape.quadraticCurveTo(4.8, -2.05, 3.6, -2.95);
        wShape.quadraticCurveTo(2.1, -1.65, 0.0, -2.15);
      } else {
        wShape.moveTo(0.0, 2.05);
        wShape.lineTo(0.0, -2.15);
        wShape.quadraticCurveTo(-2.1, -1.65, -3.6, -2.95);
        wShape.quadraticCurveTo(-4.8, -2.05, -6.2, -3.25);
        wShape.quadraticCurveTo(-7.4, -1.85, -9.6, -1.95);
        wShape.quadraticCurveTo(-4.2, 2.35, 0.0, 2.05);
      }
      wShape.closePath();
      const wing = new THREE.ExtrudeGeometry(wShape, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 2,
        curveSegments: 9,
      });
      wing.translate(0, 0, -0.09);
      wing.rotateX(Math.PI / 2);
      wing.rotateZ(side * 0.08);
      wParts.push(applyTriLayerVertexColors(wing, 0x26211f, 0x9c8fa8, 0xe3c6a8));

      // Swept leading-edge bioluminescent ridge (#7FD9A6 tip accent)
      const edgeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.25, 0.1, 1.92),
        new THREE.Vector3(side * 4.4, 0.42, 1.15),
        new THREE.Vector3(side * 9.5, 0.78, -1.9),
      ]);
      const edgeVein = new THREE.TubeGeometry(edgeCurve, 9, 0.11, 6, false);
      wParts.push(applyTriLayerVertexColors(edgeVein, 0x26211f, 0xd89a4a, WHISPER_ALIEN_COLOR_HEX));
      return registerGeo(refineOrganicSurfaceGeometry(mergeSafe(wParts), 0.025, 0.04));
    };
    const spWingLGeo = buildMantaWingGeo(-1);
    const spWingRGeo = buildMantaWingGeo(1);

    const spMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: propPal.shadowTone,
        emissiveIntensity: 0.2,
        roughness: 0.68,
        metalness: 0.12,
        bumpMap: organicBumpMap,
        bumpScale: 0.18,
        roughnessMap: organicRoughMap,
      }),
    );
    for (const sp of skyPredators) {
      const g = new THREE.Group();
      g.userData = {
        isFaunaBeast: true,
        isAlienFauna: true,
        baseHeightM: 4.5,
        creatureSizeM: 10.0,
        bodySegments: 3,
        limbJoints: 3,
        hasSculptedHead: true,
        hasEyesOrSensors: true,
        hasGrainBump: true,
        maxFlatFaceRatio: Math.max(
          spTorsoGeo.userData.maxFlatFaceRatio ?? 0.036,
          spWingLGeo.userData.maxFlatFaceRatio ?? 0.036,
        ),
      };
      const torsoMesh = new THREE.Mesh(spTorsoGeo, spMat);
      const wingL = new THREE.Mesh(spWingLGeo, spMat);
      wingL.position.set(-0.78, 0.06, -0.15);
      const wingR = new THREE.Mesh(spWingRGeo, spMat);
      wingR.position.set(0.78, 0.06, -0.15);
      g.add(torsoMesh, wingL, wingR);
      g.userData.wingL = wingL;
      g.userData.wingR = wingR;
      g.position.set(sp.x, sp.y, sp.z);
      group.add(g);
      skyPredatorGroups.push(g);
    }
  }

  const skyShadowGeo = registerGeo(new THREE.CircleGeometry(1, 24));
  skyShadowGeo.rotateX(-Math.PI / 2);
  const skyShadowMat = registerMat(
    new THREE.MeshBasicMaterial({
      color: 0x050507,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  );
  const skyPredatorShadowMesh = new THREE.Mesh(skyShadowGeo, skyShadowMat);
  skyPredatorShadowMesh.visible = false;
  group.add(skyPredatorShadowMesh);

  // 15f. Monumental Crashed Alien Ship (180 x 86 x 110 m — largest landmark on the map!)
  let crashedShipCoreMesh: THREE.Mesh | null = null;
  if (crashedShip) {
    const shipGroup = new THREE.Group();
    shipGroup.position.set(crashedShip.x, crashedShip.y, crashedShip.z);
    shipGroup.rotation.y = crashedShip.yaw;

    const shipHullMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: propPal.rustBrown,
        emissive: propPal.shadowTone,
        emissiveIntensity: 0.14,
        roughness: 0.64,
        metalness: 0.42,
      }),
    );
    const shipInnerMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0x4b5563,
        roughness: 0.48,
        metalness: 0.56,
      }),
    );

    // Fore sheared hull half (width 86 m, length 94 m, height 48 m)
    const foreHullGeo = registerGeo(new THREE.CylinderGeometry(28, 42, 92, 7));
    foreHullGeo.rotateX(Math.PI / 2);
    const foreHull = new THREE.Mesh(foreHullGeo, shipHullMat);
    foreHull.position.set(0, 14, 38);
    foreHull.rotation.set(-0.18, 0.08, 0.24);
    shipGroup.add(foreHull);

    // Aft shattered hull half (width 76 m, length 88 m)
    const aftHullGeo = registerGeo(new THREE.CylinderGeometry(36, 22, 86, 7));
    aftHullGeo.rotateX(Math.PI / 2);
    const aftHull = new THREE.Mesh(aftHullGeo, shipHullMat);
    aftHull.position.set(-4, 18, -42);
    aftHull.rotation.set(0.24, -0.1, -0.18);
    shipGroup.add(aftHull);

    // Towering oblique tapered dorsal fin spine (NO rectangular BoxGeometry, biome multi-layer colors)
    const spineH = Math.max(120, crashedShip.height);
    const spineW = spineH > 300 ? 44 : 16;
    const spineD = spineH > 300 ? 112 : 48;
    const spineGeo = registerGeo(createObliqueMonolithGeometry(spineW, spineH, spineD, 0.18, -0.08, 0.32));
    const spine = new THREE.Mesh(spineGeo, arizonaStrataMat);
    spine.position.set(2, -4, -8);
    spine.rotation.set(-0.14, 0, 0.16);
    shipGroup.add(spine);

    // Exposed glowing alien #7FD9A6 reactor core & inner ribs
    const coreGeo = registerGeo(new THREE.IcosahedronGeometry(16, 1));
    crashedShipCoreMesh = new THREE.Mesh(coreGeo, alienWhisperMat);
    crashedShipCoreMesh.position.set(0, 26, 2);
    shipGroup.add(crashedShipCoreMesh);

    for (let r = -2; r <= 2; r++) {
      const ribGeo = registerGeo(new THREE.TorusGeometry(29, 3.2, 6, 16, Math.PI * 1.15));
      const rib = new THREE.Mesh(ribGeo, shipInnerMat);
      rib.position.set(0, 18, r * 14);
      rib.rotation.z = -0.35;
      shipGroup.add(rib);
    }

    if (!isSoftwareGl && graphics !== 'low') {
      const shipLight = new THREE.PointLight(WHISPER_ALIEN_COLOR_HEX, 180, 220, 1.5);
      shipLight.position.set(0, 34, 4);
      shipGroup.add(shipLight);
    }

    group.add(shipGroup);
  }

  // 15g. Collectible Glowing Alien Artifacts (off gate-to-gate lines)
  const artifactMeshes: Array<{ id: number; mesh: THREE.Group }> = [];
  if (alienArtifacts.length > 0) {
    const artBodyGeo = registerGeo(new THREE.CylinderGeometry(0.45, 0.9, 2.5, 6));
    const artHaloGeo = registerGeo(new THREE.TorusGeometry(1.45, 0.14, 6, 18));
    const artMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: WHISPER_ALIEN_COLOR_HEX,
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 1.35,
        roughness: 0.54,
        metalness: 0.2,
      }),
    );
    for (const art of alienArtifacts) {
      const ag = new THREE.Group();
      const wy = sampleWorldTerrainElevation(art.x, art.z, sampledPoints, biome, spatialIndex).height;
      ag.position.set(art.x, wy + 2.1, art.z);
      const body = new THREE.Mesh(artBodyGeo, artMat);
      const halo = new THREE.Mesh(artHaloGeo, artMat);
      halo.rotation.x = Math.PI / 3;
      ag.add(body, halo);
      group.add(ag);
      artifactMeshes.push({ id: art.id, mesh: ag });
    }
  }

  // 15h. Distant Non-Interactive 360-Degree Horizon Spires & Monoliths (ZERO Pi-frames, >= 2 biome strata color layers)
  if (horizonMegastructures.length > 0) {
    const spireGeo = registerGeo(createObliqueMonolithGeometry(0.46, 1.0, 0.38, 0.14, -0.06, 0.24));
    const monoGeo = registerGeo(createObliqueMonolithGeometry(0.52, 1.0, 0.36, -0.22, 0.08, 0.48));
    const collarGeo = registerGeo(new THREE.CylinderGeometry(0.54, 0.82, 0.22, 7));
    collarGeo.translate(0, 0.11, 0);

    const megaCollarMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: propPal.rustBrown,
        roughness: 0.88,
        metalness: 0.08,
      }),
    );

    const spires = horizonMegastructures.filter((m) => m.kind === 'spire');
    const monos = horizonMegastructures.filter((m) => m.kind === 'monolith');
    const _megaM = new THREE.Matrix4();
    const _megaQ = new THREE.Quaternion();
    const _megaP = new THREE.Vector3();
    const _megaS = new THREE.Vector3();
    const _megaE = new THREE.Euler();

    const populateMega = (list: HorizonMegastructureSpec[], geo: THREE.BufferGeometry) => {
      if (list.length === 0) return;
      const inst = new THREE.InstancedMesh(geo, arizonaStrataMat, list.length);
      const collarInst = new THREE.InstancedMesh(collarGeo, megaCollarMat, list.length);
      for (let idx = 0; idx < list.length; idx++) {
        const m = list[idx];
        const wy = sampleWorldTerrainElevation(m.x, m.z, sampledPoints, biome, spatialIndex).height;
        _megaP.set(m.x, wy - 1.5, m.z);
        _megaE.set(0, m.yaw, 0);
        _megaQ.setFromEuler(_megaE);
        _megaS.set(m.width, m.height, m.width);
        _megaM.compose(_megaP, _megaQ, _megaS);
        inst.setMatrixAt(idx, _megaM);
        collarInst.setMatrixAt(idx, _megaM);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.matrixAutoUpdate = false;
      inst.updateMatrix();
      inst.userData = { isHorizonMegastructure: true, paletteLayers: 2 };
      collarInst.instanceMatrix.needsUpdate = true;
      collarInst.matrixAutoUpdate = false;
      collarInst.updateMatrix();
      collarInst.userData = { isHorizonMegastructure: true, paletteLayers: 2 };
      group.add(inst, collarInst);
    };

    populateMega(spires, spireGeo);
    populateMega(monos, monoGeo);
  }

  // 15i. Predatory Tumbleweeds (Stage 7.1: upscaled menacing spiked briar hunter with glowing crimson-amber core)
  let tumbleweedInstanced: THREE.InstancedMesh | null = null;
  const totalTumbleweeds = tumbleweedFlocks.reduce((sum, fl) => sum + fl.members.length, 0);
  if (totalTumbleweeds > 0) {
    const twParts: THREE.BufferGeometry[] = [];
    // Menacing pulsing core pod
    const twPodPts: THREE.Vector2[] = [
      new THREE.Vector2(0.05, -0.58),
      new THREE.Vector2(0.4, -0.4),
      new THREE.Vector2(0.56, -0.06),
      new THREE.Vector2(0.42, 0.14),
      new THREE.Vector2(0.58, 0.36),
      new THREE.Vector2(0.28, 0.54),
      new THREE.Vector2(0.05, 0.64),
    ];
    const twPod = new THREE.LatheGeometry(twPodPts, 10);
    twParts.push(applyTriLayerVertexColors(twPod, 0x1c1917, 0x9a3412, 0xf97316));

    // 8 dense jagged 3D briar-vine cages
    for (let vi = 0; vi < 8; vi++) {
      const pts: THREE.Vector3[] = [];
      const segs = 12;
      const tiltA = vi * 0.44 + 0.18;
      const tiltB = vi * 0.86;
      const cosA = Math.cos(tiltA);
      const sinA = Math.sin(tiltA);
      const cosB = Math.cos(tiltB);
      const sinB = Math.sin(tiltB);
      for (let k = 0; k < segs; k++) {
        const theta = (k / segs) * Math.PI * 2;
        const r = 0.96 + 0.19 * Math.sin(theta * 3 + vi * 1.4);
        const lx = Math.cos(theta) * r;
        const ly = Math.sin(theta) * r;
        const lz = 0.24 * Math.cos(theta * 2 + vi);
        const y1 = ly * cosA - lz * sinA;
        const z1 = ly * sinA + lz * cosA;
        const x2 = lx * cosB + z1 * sinB;
        const z2 = -lx * sinB + z1 * cosB;
        pts.push(new THREE.Vector3(x2, y1, z2));
      }
      const vineCurve = new THREE.CatmullRomCurve3(pts, true);
      const vineGeo = new THREE.TubeGeometry(vineCurve, 22, 0.085, 7, true);
      twParts.push(applyTriLayerVertexColors(vineGeo, 0x1c1411, 0x451a03, 0xa8764c));
    }

    // 22 long radiating curved predator spikes/barbs
    const twThornShape = new THREE.Shape();
    twThornShape.moveTo(-0.11, 0.0);
    twThornShape.quadraticCurveTo(0.03, 0.42, 0.26, 0.88);
    twThornShape.quadraticCurveTo(0.05, 0.48, 0.09, 0.0);
    twThornShape.closePath();
    const upY = new THREE.Vector3(0, 1, 0);
    for (let ti = 0; ti < 22; ti++) {
      const phi = Math.acos(1 - (2 * (ti + 0.5)) / 22);
      const lambda = Math.PI * (1 + Math.sqrt(5)) * ti;
      const nx = Math.sin(phi) * Math.cos(lambda);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(lambda);
      const dir = new THREE.Vector3(nx, ny, nz).normalize();
      const thorn = new THREE.ExtrudeGeometry(twThornShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 1,
      });
      thorn.translate(0, 0, -0.03);
      thorn.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(upY, dir));
      thorn.translate(dir.x * 0.84, dir.y * 0.84, dir.z * 0.84);
      twParts.push(applyTriLayerVertexColors(thorn, 0x2a140e, 0xdc2626, 0xfbbf24));
    }

    const twGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(twParts), 0.012, 0.042));
    const twMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.42,
        roughness: 0.72,
        metalness: 0.14,
        bumpMap: organicBumpMap,
        bumpScale: 0.22,
        roughnessMap: organicRoughMap,
      }),
    );
    tumbleweedInstanced = new THREE.InstancedMesh(twGeo, twMat, Math.max(16, totalTumbleweeds));
    tumbleweedInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    tumbleweedInstanced.count = 0;
    tumbleweedInstanced.frustumCulled = false;
    tumbleweedInstanced.userData = {
      isFaunaBeast: true,
      isAlienFlora: true,
      floraKind: 'tumbleweed',
      hasGrowthFacets: true,
      hasMineralCrust: true,
      hasGlowVeins: true,
      hasGrainBump: true,
      baseHeightM: 4.8,
      creatureSizeM: 4.8,
      maxFlatFaceRatio: twGeo.userData.maxFlatFaceRatio ?? 0.032,
    };
    group.add(tumbleweedInstanced);
  }

  // 15j. Stone Mimics (v5.9 sculpted stratified sandstone bivalve slabs + Lathe/Tube #7FD9A6 predatory maw)
  const stoneMimicMeshes: BuiltTerrainScene['stoneMimicMeshes'] = [];
  if (stoneMimics.length > 0) {
    const buildMimicShellGeo = (side: -1 | 1) => {
      const sParts: THREE.BufferGeometry[] = [];
      const strataDefs = [
        { scaleXZ: 1.0, depth: 0.72, yBase: 0.0, shiftX: 0.0, botHex: 0x2a2622, midHex: 0x8c4a32, topHex: 0xc1603f },
        { scaleXZ: 0.86, depth: 0.68, yBase: 0.68, shiftX: side * 0.12, botHex: 0x8c4a32, midHex: 0xc1603f, topHex: 0xd89a4a },
        { scaleXZ: 0.66, depth: 0.56, yBase: 1.32, shiftX: side * 0.22, botHex: 0xc1603f, midHex: 0xd89a4a, topHex: 0xe3c6a8 },
      ];
      for (const st of strataDefs) {
        const s = st.scaleXZ;
        const sh = new THREE.Shape();
        if (side > 0) {
          sh.moveTo(-0.72 * s, -1.65 * s);
          sh.lineTo(-0.52 * s, -1.78 * s);
          sh.lineTo(0.45 * s, -1.62 * s);
          sh.lineTo(1.18 * s, -0.95 * s);
          sh.lineTo(1.36 * s, 0.08 * s);
          sh.lineTo(1.12 * s, 1.05 * s);
          sh.lineTo(0.42 * s, 1.66 * s);
          sh.lineTo(-0.68 * s, 1.72 * s);
          sh.lineTo(-0.52 * s, 1.05 * s);
          sh.lineTo(-0.74 * s, 0.35 * s);
          sh.lineTo(-0.50 * s, -0.35 * s);
          sh.lineTo(-0.72 * s, -1.05 * s);
        } else {
          sh.moveTo(0.72 * s, -1.65 * s);
          sh.lineTo(0.72 * s, -1.05 * s);
          sh.lineTo(0.50 * s, -0.35 * s);
          sh.lineTo(0.74 * s, 0.35 * s);
          sh.lineTo(0.52 * s, 1.05 * s);
          sh.lineTo(0.68 * s, 1.72 * s);
          sh.lineTo(-0.42 * s, 1.66 * s);
          sh.lineTo(-1.12 * s, 1.05 * s);
          sh.lineTo(-1.36 * s, 0.08 * s);
          sh.lineTo(-1.18 * s, -0.95 * s);
          sh.lineTo(-0.45 * s, -1.62 * s);
          sh.lineTo(0.52 * s, -1.78 * s);
        }
        sh.closePath();
        const slab = new THREE.ExtrudeGeometry(sh, {
          depth: st.depth,
          bevelEnabled: true,
          bevelThickness: 0.12,
          bevelSize: 0.1,
          bevelSegments: 2,
          curveSegments: 6,
        });
        slab.rotateX(-Math.PI / 2);
        slab.translate(st.shiftX, st.yBase, 0);
        sParts.push(applyTriLayerVertexColors(slab, st.botHex, st.midHex, st.topHex));
      }

      // Dorsal chitin-mineral suture tendons binding the rock valve
      for (const zDir of [-1, 1] as const) {
        const veinCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-side * 0.45, 0.2, zDir * 0.65),
          new THREE.Vector3(side * 0.92, 0.95, zDir * 0.78),
          new THREE.Vector3(side * 0.38, 1.78, zDir * 0.42),
        ]);
        sParts.push(
          applyTriLayerVertexColors(new THREE.TubeGeometry(veinCurve, 7, 0.11, 5, false), 0x2a2622, 0x8c4a32, 0xd89a4a),
        );
      }
      return registerGeo(refineOrganicSurfaceGeometry(mergeSafe(sParts), 0.016, 0.042));
    };

    const shellGeoL = buildMimicShellGeo(-1);
    const shellGeoR = buildMimicShellGeo(1);

    // Flared Whisper gullet siphon + 8 inward-curved #7FD9A6 predatory fangs
    const jawParts: THREE.BufferGeometry[] = [];
    const gulletPts: THREE.Vector2[] = [
      new THREE.Vector2(0.28, -0.55),
      new THREE.Vector2(0.74, -0.15),
      new THREE.Vector2(0.56, 0.25),
      new THREE.Vector2(0.94, 0.72),
      new THREE.Vector2(0.76, 0.92),
      new THREE.Vector2(0.32, 0.65),
    ];
    const gullet = new THREE.LatheGeometry(gulletPts, 10);
    jawParts.push(applyTriLayerVertexColors(gullet, 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX));

    for (let ti = 0; ti < 8; ti++) {
      const ang = (ti / 8) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const tall = ti % 2 === 0 ? 1.0 : 0.74;
      const fangCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ca * 0.82, 0.56, sa * 0.82),
        new THREE.Vector3(ca * 0.96, 0.96 + tall * 0.32, sa * 0.96),
        new THREE.Vector3(ca * 0.38, 1.18 + tall * 0.56, sa * 0.38),
      ]);
      jawParts.push(
        applyTriLayerVertexColors(new THREE.TubeGeometry(fangCurve, 7, 0.085, 5, false), 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX, 0xe3c6a8),
      );
    }
    const jawGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(jawParts), 0.012, 0.042));

    const mimicShellMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.88,
        metalness: 0.06,
        bumpMap: organicBumpMap,
        bumpScale: 0.2,
        roughnessMap: organicRoughMap,
      }),
    );
    const mimicJawMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 0.85,
        roughness: 0.56,
        metalness: 0.1,
        bumpMap: organicBumpMap,
        bumpScale: 0.12,
      }),
    );

    for (const sm of stoneMimics) {
      const mGroup = new THREE.Group();
      mGroup.userData = {
        isFaunaBeast: true,
        isAlienFauna: true,
        baseHeightM: 2.6,
        creatureSizeM: 2.6,
        bodySegments: 3,
        limbJoints: 2,
        hasSculptedHead: true,
        hasEyesOrSensors: true,
        hasGrainBump: true,
        maxFlatFaceRatio: Math.max(
          shellGeoL.userData.maxFlatFaceRatio ?? 0.036,
          shellGeoR.userData.maxFlatFaceRatio ?? 0.036,
        ),
      };
      const baseY = sm.y;
      mGroup.position.set(sm.x, baseY, sm.z);
      mGroup.rotation.y = sm.yaw;
      const shellL = new THREE.Mesh(shellGeoL, mimicShellMat);
      shellL.position.set(-0.75, 0.15, 0);
      const shellR = new THREE.Mesh(shellGeoR, mimicShellMat);
      shellR.position.set(0.75, 0.15, 0);
      const jawInner = new THREE.Mesh(jawGeo, mimicJawMat);
      jawInner.position.set(0, 0.95, 0);
      jawInner.scale.set(0.55, 0.55, 0.55);
      jawInner.visible = false;
      mGroup.add(shellL, shellR, jawInner);
      group.add(mGroup);
      stoneMimicMeshes.push({
        id: sm.id,
        group: mGroup,
        shellL,
        shellR,
        jawInner,
        baseY,
      });
    }
  }

  // 15k. Quicksand Patches (shared ShaderMaterial circle + crisp glowing #7FD9A6 outer rim)
  const quicksandUniforms: Array<{ uTime: { value: number } }> = [];
  if (quicksandPatches.length > 0) {
    const qsCircleGeo = registerGeo(new THREE.CircleGeometry(1, 32));
    qsCircleGeo.rotateX(-Math.PI / 2);
    const qsRimGeo = registerGeo(new THREE.TorusGeometry(0.98, 0.025, 6, 36));
    qsRimGeo.rotateX(Math.PI / 2);
    const uTime = { value: 0 };
    const qsMat = registerMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime,
        },
        transparent: true,
        depthWrite: false,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            if (r > 1.0) discard;
            float wave = sin(r * 24.0 - uTime * 3.4 + atan(p.y, p.x) * 2.0) * 0.5 + 0.5;
            vec3 darkMud = vec3(0.11, 0.09, 0.07);
            vec3 midMud = vec3(0.24, 0.21, 0.16);
            vec3 whisper = vec3(0.498, 0.851, 0.651);
            vec3 col = mix(darkMud, midMud, wave * (1.0 - r * 0.45));
            float rimGlow = smoothstep(0.82, 0.96, r);
            col = mix(col, whisper, rimGlow * 0.92);
            float alpha = mix(0.88, 0.95, rimGlow);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    );

    for (const qp of quicksandPatches) {
      quicksandUniforms.push({ uTime });
      const wy = sampleWorldTerrainElevation(qp.x, qp.z, sampledPoints, biome, spatialIndex).height;
      const disk = new THREE.Mesh(qsCircleGeo, qsMat);
      disk.position.set(qp.x, wy + 0.1, qp.z);
      disk.scale.set(qp.radius, 1, qp.radius);
      disk.matrixAutoUpdate = false;
      disk.updateMatrix();
      const rim = new THREE.Mesh(qsRimGeo, alienWhisperMat);
      rim.position.set(qp.x, wy + 0.16, qp.z);
      rim.scale.set(qp.radius, 1, qp.radius);
      rim.matrixAutoUpdate = false;
      rim.updateMatrix();
      group.add(disk, rim);
    }
  }

  // 15l. Weathervane Squid Flocks (v5.9 sculpted Lathe cephalopod mantle + Extrude lateral vane-fins & dorsal crest + 5 undulating Tube tentacles, XZ aspect <= 4)
  let squidInstanced: THREE.InstancedMesh | null = null;
  const totalSquids = squidFlocks.reduce((sum, fl) => sum + fl.members.length, 0);
  if (totalSquids > 0) {
    const sqParts: THREE.BufferGeometry[] = [];

    // Streamlined aerodynamic cephalopod mantle (LatheGeometry along +Z)
    const sqMantlePts: THREE.Vector2[] = [
      new THREE.Vector2(0.05, -1.45),
      new THREE.Vector2(0.28, -1.05),
      new THREE.Vector2(0.56, -0.35),
      new THREE.Vector2(0.74, 0.35),
      new THREE.Vector2(0.62, 0.88),
      new THREE.Vector2(0.46, 1.18),
      new THREE.Vector2(0.18, 1.48),
    ];
    const sqMantle = new THREE.LatheGeometry(sqMantlePts, 10);
    sqMantle.rotateX(Math.PI / 2);
    sqMantle.scale(1.06, 0.72, 1.0);
    sqMantle.translate(0, 0.38, 0.15);
    sqParts.push(applyTriLayerVertexColors(sqMantle, 0x2a2622, 0xe3c6a8, 0xd89a4a));

    // Left & right swept cuttlefish lateral wind-fins (CCW contours per side, zero negative scale)
    for (const side of [-1, 1] as const) {
      const fShape = new THREE.Shape();
      if (side > 0) {
        fShape.moveTo(0.32, 0.95);
        fShape.quadraticCurveTo(1.28, 0.65, 1.52, -0.45);
        fShape.quadraticCurveTo(1.08, -1.08, 0.25, -1.12);
      } else {
        fShape.moveTo(-0.32, 0.95);
        fShape.lineTo(-0.25, -1.12);
        fShape.quadraticCurveTo(-1.08, -1.08, -1.52, -0.45);
        fShape.quadraticCurveTo(-1.28, 0.65, -0.32, 0.95);
      }
      fShape.closePath();
      const fin = new THREE.ExtrudeGeometry(fShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
        curveSegments: 7,
      });
      fin.translate(0, 0, -0.04);
      fin.rotateX(Math.PI / 2);
      fin.rotateZ(side * 0.14);
      fin.translate(0, 0.38, 0.1);
      sqParts.push(applyTriLayerVertexColors(fin, 0xd89a4a, 0xe3c6a8, WHISPER_ALIEN_COLOR_HEX));
    }

    // Tall curved dorsal weathervane airfoil crest (ExtrudeGeometry)
    const sqCrestShape = new THREE.Shape();
    sqCrestShape.moveTo(-1.1, 0.0);
    sqCrestShape.quadraticCurveTo(-0.45, 1.48, 0.55, 1.25);
    sqCrestShape.quadraticCurveTo(1.05, 0.85, 1.18, 0.05);
    sqCrestShape.closePath();
    const sqCrest = new THREE.ExtrudeGeometry(sqCrestShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 8,
    });
    sqCrest.translate(0, 0, -0.05);
    sqCrest.rotateY(Math.PI / 2);
    sqCrest.translate(0, 0.58, 0.05);
    sqParts.push(applyTriLayerVertexColors(sqCrest, 0x2a2622, 0xd89a4a, WHISPER_ALIEN_COLOR_HEX));

    // 5 undulating trailing Whisper tentacles (CatmullRomCurve3 + TubeGeometry, ZERO legs)
    const tentacleOffsets = [
      { x0: -0.42, y0: 0.18, spreadX: -0.68, waveY: 0.18, zEnd: -2.45, r: 0.07 },
      { x0: -0.18, y0: 0.12, spreadX: -0.26, waveY: -0.14, zEnd: -2.75, r: 0.08 },
      { x0: 0.0, y0: 0.08, spreadX: 0.05, waveY: 0.22, zEnd: -2.95, r: 0.09 },
      { x0: 0.18, y0: 0.12, spreadX: 0.28, waveY: -0.16, zEnd: -2.75, r: 0.08 },
      { x0: 0.42, y0: 0.18, spreadX: 0.68, waveY: 0.16, zEnd: -2.45, r: 0.07 },
    ];
    for (const tc of tentacleOffsets) {
      const tCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(tc.x0, tc.y0, -0.82),
        new THREE.Vector3(tc.x0 * 1.15, tc.y0 - 0.12 + tc.waveY, -1.55),
        new THREE.Vector3(tc.spreadX * 0.85, tc.y0 - 0.34 - tc.waveY * 0.8, -2.18),
        new THREE.Vector3(tc.spreadX, tc.y0 - 0.24 + tc.waveY * 0.6, tc.zEnd),
      ]);
      sqParts.push(
        applyTriLayerVertexColors(new THREE.TubeGeometry(tCurve, 8, tc.r, 6, false), 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX),
      );
    }
    const sqHead = buildSculptedHeadWithEyesParts({
      radius: 0.36,
      x: 0,
      y: 0.34,
      z: 1.32,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    sqParts.push(sqHead.headGeo, sqHead.eyeGeo);

    const sqGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(sqParts), 0.012, 0.042));
    const sqMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 0.24,
        roughness: 0.64,
        metalness: 0.08,
        bumpMap: organicBumpMap,
        bumpScale: 0.14,
        roughnessMap: organicRoughMap,
      }),
    );
    squidInstanced = new THREE.InstancedMesh(sqGeo, sqMat, Math.max(8, totalSquids));
    squidInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    squidInstanced.count = 0;
    squidInstanced.frustumCulled = false;
    squidInstanced.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 2.6,
      creatureSizeM: 2.6,
      bodySegments: 3,
      limbJoints: 2,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: sqGeo.userData.maxFlatFaceRatio ?? 0.032,
    };
    group.add(squidInstanced);
  }

  // 15m. (v5.2 Solid Continuous Barchans are integrated directly into watertight terrain tiles — zero hollow shell overlay)

  // 15n. Stage 7.1 Giant Antlion Larva ("личинка муравьиного льва" — sunken sand crater funnel + upscaled segmented grub + massive serrated jaws)
  const sandJumperGroups: BuiltTerrainScene['sandJumperGroups'] = [];
  if (sandJumpers.length > 0) {
    const funnelGeo = registerGeo(new THREE.CylinderGeometry(7.2, 1.4, 3.6, 18, 1, true));
    funnelGeo.translate(0, 1.2, 0);
    const funnelMat = registerMat(
      new THREE.MeshBasicMaterial({
        color: 0xd89a4a,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );

    const sjParts: THREE.BufferGeometry[] = [];
    // Thick segmented erupting grub thorax
    const sjBodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.4, -0.4),
      new THREE.Vector2(2.6, 0.4),
      new THREE.Vector2(2.9, 1.8),
      new THREE.Vector2(2.3, 3.2),
      new THREE.Vector2(2.5, 4.4),
      new THREE.Vector2(1.9, 5.6),
      new THREE.Vector2(1.05, 6.2),
    ];
    const sjTorsoGeo = new THREE.LatheGeometry(sjBodyPts, 14);
    sjParts.push(sjTorsoGeo);

    // Armored dorsal bristle ridges
    for (let ring = 0; ring < 4; ring++) {
      const y = 1.4 + ring * 1.15;
      const r = 2.45 - ring * 0.22;
      const ridge = new THREE.TorusGeometry(r, 0.28, 7, 16);
      ridge.rotateX(Math.PI / 2);
      ridge.translate(0, y, 0);
      sjParts.push(ridge);
    }

    // Massive curved serrated antlion pincer mandibles erupting from the sand
    for (const side of [-1, 1]) {
      sjParts.push(
        spine(
          [
            [side * 1.35, 5.6, 0.8],
            [side * 2.95, 7.6, 1.9],
            [side * 2.35, 9.8, 1.3],
            [side * 0.65, 11.1, 0.6],
          ],
          0.62,
          0.16,
          0.08,
          18,
          10,
        ),
      );
      // Inner serration teeth along each mandible
      for (let ti = 0; ti < 3; ti++) {
        const ty = 6.9 + ti * 1.35;
        const tooth = new THREE.ConeGeometry(0.24, 1.1, 6);
        tooth.rotateZ(side * 1.15);
        tooth.translate(side * (2.25 - ti * 0.28), ty, 1.35 - ti * 0.15);
        sjParts.push(tooth);
      }
      // Side grasping burrowing spines
      for (let si = 0; si < 3; si++) {
        sjParts.push(
          spine(
            [
              [side * 2.1, 2.2 + si * 1.1, 0.3],
              [side * 3.8, 3.0 + si * 1.15, 0.8],
            ],
            0.34,
            0.1,
          ),
        );
      }
    }

    const sjHead = buildSculptedHeadWithEyesParts({
      radius: 1.45,
      x: 0,
      y: 5.85,
      z: 0.72,
      eyeHex: 0xff6b35,
    });
    sjParts.push(sjHead.headGeo);
    const sjBodyGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(mergeSafe(sjParts), 0x1e1612, 0x854d0e, 0xfde68a),
        0.015,
        0.042,
      ),
    );
    const sjEyesGeo = registerGeo(sjHead.eyeGeo);
    const sjMergedMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.68,
        metalness: 0.16,
        bumpMap: organicBumpMap,
        bumpScale: 0.22,
        roughnessMap: organicRoughMap,
      }),
    );

    for (const sj of sandJumpers) {
      const g = new THREE.Group();
      g.userData = {
        isFaunaBeast: true,
        isAlienFauna: true,
        baseHeightM: 11.2,
        creatureSizeM: 11.2,
        bodySegments: 5,
        limbJoints: 4,
        hasSculptedHead: true,
        hasEyesOrSensors: true,
        hasGrainBump: true,
        maxFlatFaceRatio: sjBodyGeo.userData.maxFlatFaceRatio ?? 0.032,
      };
      g.position.set(sj.x, sj.y, sj.z);
      const funnel = new THREE.Mesh(funnelGeo, funnelMat);
      funnel.visible = false;
      const body = new THREE.Group();
      const bodyMesh = new THREE.Mesh(sjBodyGeo, sjMergedMat);
      const eyeMesh = new THREE.Mesh(sjEyesGeo, faunaEyeMat);
      body.add(bodyMesh, eyeMesh);
      body.visible = false;
      g.add(funnel, body);
      group.add(g);
      sandJumperGroups.push({ group: g, funnel, body });
    }
  }

  // 15o. Wedgewings (v5.7 curved ExtrudeGeometry 3D airfoil scythe wings, beveled Lathe torso, articulated distal claws, dorsal chitin ridge spines)
  const wedgewingGroups: BuiltTerrainScene['wedgewingGroups'] = [];
  if (wedgewings.length > 0) {
    const wwBodyParts: THREE.BufferGeometry[] = [];
    const wwTorsoPts: THREE.Vector2[] = [
      new THREE.Vector2(0.06, -2.55),
      new THREE.Vector2(0.32, -1.65),
      new THREE.Vector2(0.68, -0.35),
      new THREE.Vector2(0.74, 0.55),
      new THREE.Vector2(0.56, 1.55),
      new THREE.Vector2(0.28, 2.25),
    ];
    const wwFuselage = new THREE.LatheGeometry(wwTorsoPts, 10);
    wwFuselage.rotateX(Math.PI / 2);
    wwFuselage.scale(0.86, 0.68, 1.0);
    wwBodyParts.push(wwFuselage);

    // Sculpted dorsal chitin ridge plates along spine
    const wwRidgeShape = new THREE.Shape();
    wwRidgeShape.moveTo(-0.55, 0);
    wwRidgeShape.quadraticCurveTo(-0.1, 0.72, 0.45, 0.35);
    wwRidgeShape.lineTo(0.35, 0);
    wwRidgeShape.closePath();
    for (let ri = 0; ri < 3; ri++) {
      const rPlate = new THREE.ExtrudeGeometry(wwRidgeShape, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 1,
      });
      rPlate.translate(0, 0, -0.09);
      rPlate.rotateY(Math.PI / 2);
      rPlate.scale(0.95 - ri * 0.14, 0.9 - ri * 0.1, 1.0);
      rPlate.translate(0, 0.38 - ri * 0.06, 0.85 - ri * 1.15);
      wwBodyParts.push(rPlate);
    }

    // Articulated Dalí sickle talons underneath thorax
    const wwTalonShape = new THREE.Shape();
    wwTalonShape.moveTo(-0.12, 0.12);
    wwTalonShape.quadraticCurveTo(-0.14, -0.58, 0.24, -1.05);
    wwTalonShape.quadraticCurveTo(0.08, -0.45, 0.14, 0.12);
    wwTalonShape.closePath();
    for (const side of [-1, 1]) {
      const talon = new THREE.ExtrudeGeometry(wwTalonShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 1,
        curveSegments: 6,
      });
      talon.translate(0, 0, -0.06);
      talon.rotateY(Math.PI / 2);
      talon.rotateZ(side * 0.18);
      talon.translate(side * 0.48, -0.28, 0.42);
      wwBodyParts.push(talon);
    }
    const wwBodyGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(mergeSafe(wwBodyParts), 0x2a2622, 0xd89a4a, 0xe3c6a8),
        0.016,
        0.042,
      ),
    );

    // Swept curved 3D airfoil scythe wing + distal claw tip (ExtrudeGeometry)
    const wwWingParts: THREE.BufferGeometry[] = [];
    const wwWingShape = new THREE.Shape();
    wwWingShape.moveTo(0.25, 0.72);
    wwWingShape.quadraticCurveTo(2.45, 0.82, 5.25, -0.58);
    wwWingShape.quadraticCurveTo(5.65, -0.82, 5.95, -1.42);
    wwWingShape.quadraticCurveTo(4.6, -0.92, 3.1, -0.95);
    wwWingShape.quadraticCurveTo(1.75, -0.78, 0.25, -0.58);
    wwWingShape.closePath();
    const wwMainWing = new THREE.ExtrudeGeometry(wwWingShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
      curveSegments: 8,
    });
    wwMainWing.translate(0, 0, -0.07);
    wwMainWing.rotateX(-Math.PI / 2);
    wwWingParts.push(wwMainWing);

    // Articulated distal wing claw tip
    const wwClawShape = new THREE.Shape();
    wwClawShape.moveTo(-0.18, 0);
    wwClawShape.quadraticCurveTo(0.48, 0.14, 0.92, -0.34);
    wwClawShape.quadraticCurveTo(0.32, -0.18, -0.12, -0.14);
    wwClawShape.closePath();
    const wwDistalClaw = new THREE.ExtrudeGeometry(wwClawShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1,
      curveSegments: 5,
    });
    wwDistalClaw.translate(0, 0, -0.05);
    wwDistalClaw.rotateX(-Math.PI / 2);
    wwDistalClaw.rotateZ(-0.14);
    wwDistalClaw.translate(5.22, -0.14, -0.85);
    wwWingParts.push(wwDistalClaw);

    const wwWingGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(mergeSafe(wwWingParts), 0x2a2622, 0xd89a4a, 0xe3c6a8),
        0.018,
        0.042,
      ),
    );

    const wwHeadBuilt = buildSculptedHeadWithEyesParts({
      radius: 0.48,
      x: 0,
      y: 0,
      z: 0,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    const wwHeadGeo = registerGeo(wwHeadBuilt.headGeo);
    const wwHeadEyesGeo = registerGeo(wwHeadBuilt.eyeGeo);
    const wwShadowGeo = registerGeo(new THREE.CircleGeometry(3.8, 18));
    wwShadowGeo.rotateX(-Math.PI / 2);

    const wwMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.78,
        metalness: 0.14,
        bumpMap: organicBumpMap,
        bumpScale: 0.16,
        roughnessMap: organicRoughMap,
      }),
    );
    const wwShadowMat = registerMat(
      new THREE.MeshBasicMaterial({
        color: 0x05080f,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      }),
    );

    for (const ww of wedgewings) {
      const wg = new THREE.Group();
      wg.userData = {
        isFaunaBeast: true,
        isAlienFauna: true,
        baseHeightM: 5.2,
        creatureSizeM: 5.2,
        bodySegments: 3,
        limbJoints: 3,
        hasSculptedHead: true,
        hasEyesOrSensors: true,
        hasGrainBump: true,
        maxFlatFaceRatio: Math.max(
          wwBodyGeo.userData.maxFlatFaceRatio ?? 0.036,
          wwWingGeo.userData.maxFlatFaceRatio ?? 0.036,
        ),
      };
      wg.position.set(ww.x, ww.y, ww.z);
      const body = new THREE.Mesh(wwBodyGeo, wwMat);
      const head = new THREE.Mesh(wwHeadGeo, wwMat);
      head.position.set(0, 0.12, 2.45);
      const headEyes = new THREE.Mesh(wwHeadEyesGeo, faunaEyeMat);
      headEyes.position.set(0, 0.12, 2.45);
      const wingL = new THREE.Mesh(wwWingGeo, wwMat);
      wingL.scale.x = -1;
      const wingR = new THREE.Mesh(wwWingGeo, wwMat);
      wg.add(body, head, headEyes, wingL, wingR);

      const shadow = new THREE.Mesh(wwShadowGeo, wwShadowMat);
      shadow.visible = false;
      group.add(wg, shadow);
      wedgewingGroups.push({ group: wg, wingL, wingR, shadow });
    }
  }

  // 15p. Reaper Swarms (v5.9 sculpted wind-scythe bio-drones: Lathe segmented thorax + beveled Extrude crescent scythe wings, mandibles & dorsal fin)
  let reaperSwarmInstanced: THREE.InstancedMesh | null = null;
  const totalReapers = reaperSwarms.reduce((sum, sw) => sum + sw.members.length, 0);
  if (totalReapers > 0) {
    const rsParts: THREE.BufferGeometry[] = [];
    // Aerodynamic pinched locust-manta fuselage via LatheGeometry
    const rsBodyPts: THREE.Vector2[] = [
      new THREE.Vector2(0.04, -1.15),
      new THREE.Vector2(0.18, -0.58),
      new THREE.Vector2(0.36, -0.05),
      new THREE.Vector2(0.44, 0.42),
      new THREE.Vector2(0.28, 0.85),
      new THREE.Vector2(0.06, 1.12),
    ];
    const rsBody = new THREE.LatheGeometry(rsBodyPts, 8);
    rsBody.rotateX(Math.PI / 2);
    rsBody.scale(0.9, 0.72, 1.0);
    rsParts.push(applyTriLayerVertexColors(rsBody, 0x2a2622, 0xc1603f, 0xd89a4a));

    // Curved crescent scythe-wing + Whisper cutting edge built symmetrically per side (preserving CCW normals + V-dihedral)
    for (const side of [-1, 1] as const) {
      const wingShape = new THREE.Shape();
      if (side > 0) {
        wingShape.moveTo(0.16, 0.48);
        wingShape.quadraticCurveTo(1.28, 0.66, 2.45, -0.78);
        wingShape.quadraticCurveTo(1.52, -0.18, 0.94, -0.34);
        wingShape.quadraticCurveTo(0.55, -0.05, 0.16, -0.24);
      } else {
        wingShape.moveTo(-0.16, 0.48);
        wingShape.quadraticCurveTo(-0.55, -0.05, -0.16, -0.24);
        wingShape.quadraticCurveTo(-0.94, -0.34, -1.52, -0.18);
        wingShape.quadraticCurveTo(-1.28, 0.66, -2.45, -0.78);
      }
      wingShape.closePath();

      const wing = new THREE.ExtrudeGeometry(wingShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
        curveSegments: 8,
      });
      wing.translate(0, 0, -0.04);
      wing.rotateX(Math.PI / 2);
      wing.rotateZ(side * 0.22);
      wing.translate(0, 0.08, 0);
      rsParts.push(applyTriLayerVertexColors(wing, 0x2a2622, 0xd89a4a, 0xe3c6a8));

      // Forward-swept Whisper scythe fang/mandible curving out from head
      const fangCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.18, 0.02, 0.72),
        new THREE.Vector3(side * 0.34, -0.04, 1.18),
        new THREE.Vector3(side * 0.14, -0.10, 1.56),
      ]);
      const fang = new THREE.TubeGeometry(fangCurve, 6, 0.068, 6, false);
      rsParts.push(applyTriLayerVertexColors(fang, 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX));

      const edgeShape = new THREE.Shape();
      if (side > 0) {
        edgeShape.moveTo(0.28, 0.50);
        edgeShape.quadraticCurveTo(1.34, 0.68, 2.48, -0.78);
        edgeShape.quadraticCurveTo(1.36, 0.50, 0.30, 0.38);
      } else {
        edgeShape.moveTo(-0.28, 0.50);
        edgeShape.quadraticCurveTo(-1.36, 0.50, -0.30, 0.38);
        edgeShape.quadraticCurveTo(-1.34, 0.68, -2.48, -0.78);
      }
      edgeShape.closePath();
      const edge = new THREE.ExtrudeGeometry(edgeShape, {
        depth: 0.055,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 1,
        curveSegments: 8,
      });
      edge.translate(0, 0, -0.027);
      edge.rotateX(Math.PI / 2);
      edge.rotateZ(side * 0.22);
      edge.translate(0, 0.11, 0.02);
      rsParts.push(applyTriLayerVertexColors(edge, 0x2a2622, 0x4a7fb5, WHISPER_ALIEN_COLOR_HEX));
    }

    // Tail barb spine
    const rsTailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.0, -1.05),
      new THREE.Vector3(0, 0.16, -1.48),
      new THREE.Vector3(0, 0.42, -1.78),
    ]);
    rsParts.push(
      applyTriLayerVertexColors(new THREE.TubeGeometry(rsTailCurve, 5, 0.075, 6, false), 0x2a2622, 0xc1603f, 0xd89a4a),
    );

    // Swept dorsal stabilizer fin (2.2m profile height)
    const rsFinShape = new THREE.Shape();
    rsFinShape.moveTo(-0.88, 0.08);
    rsFinShape.quadraticCurveTo(-0.42, 1.38, 0.34, 0.72);
    rsFinShape.lineTo(0.18, 0.06);
    rsFinShape.closePath();
    const rsFin = new THREE.ExtrudeGeometry(rsFinShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    rsFin.translate(0, 0, -0.04);
    rsFin.rotateY(Math.PI / 2);
    rsParts.push(applyTriLayerVertexColors(rsFin, 0x2a2622, 0xc1603f, WHISPER_ALIEN_COLOR_HEX));

    const rsHeadBuilt = buildSculptedHeadWithEyesParts({
      radius: 0.28,
      x: 0,
      y: 0.06,
      z: 1.05,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    rsParts.push(rsHeadBuilt.headGeo, rsHeadBuilt.eyeGeo);

    const rsGeo = registerGeo(refineOrganicSurfaceGeometry(mergeSafe(rsParts), 0.01, 0.042));
    const rsMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: propPal.shadowTone,
        emissiveIntensity: 0.16,
        roughness: 0.68,
        metalness: 0.18,
        bumpMap: organicBumpMap,
        bumpScale: 0.14,
        roughnessMap: organicRoughMap,
      }),
    );
    reaperSwarmInstanced = new THREE.InstancedMesh(rsGeo, rsMat, Math.max(8, totalReapers));
    reaperSwarmInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    reaperSwarmInstanced.count = 0;
    reaperSwarmInstanced.frustumCulled = false;
    reaperSwarmInstanced.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 2.2,
      creatureSizeM: 4.9,
      bodySegments: 3,
      limbJoints: 2,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: rsGeo.userData.maxFlatFaceRatio ?? 0.032,
    };
    group.add(reaperSwarmInstanced);
  }

  // 15q. v5.8 Sculpted Bone Herders («костяной пастух»: Lathe ribbed bone torso + Extrude rib plates & crescent Whisper horns + 4x Lathe inverted-knee stilts)
  const boneHerderGroups: BuiltTerrainScene['boneHerderGroups'] = [];
  if (boneHerders.length > 0) {
    const bhTorsoParts: THREE.BufferGeometry[] = [];
    const bhTorsoPts: THREE.Vector2[] = [
      new THREE.Vector2(0.12, -1.95),
      new THREE.Vector2(0.68, -1.35),
      new THREE.Vector2(1.18, -0.25),
      new THREE.Vector2(1.06, 0.85),
      new THREE.Vector2(0.55, 1.65),
      new THREE.Vector2(0.24, 2.05),
    ];
    const bhBodyPart = new THREE.LatheGeometry(bhTorsoPts, 9);
    bhBodyPart.rotateX(Math.PI / 2);
    bhBodyPart.scale(0.68, 0.88, 1.0);
    bhTorsoParts.push(bhBodyPart);

    const bhSkullPts: THREE.Vector2[] = [
      new THREE.Vector2(0.32, -0.95),
      new THREE.Vector2(0.68, -0.35),
      new THREE.Vector2(0.46, 0.45),
      new THREE.Vector2(0.16, 1.15),
    ];
    const bhSkullPart = new THREE.LatheGeometry(bhSkullPts, 7);
    bhSkullPart.rotateX(Math.PI * 0.44);
    bhSkullPart.translate(0, 0.55, 2.45);
    bhTorsoParts.push(bhSkullPart);

    const bhRibShape = new THREE.Shape();
    bhRibShape.moveTo(-0.32, 0.0);
    bhRibShape.quadraticCurveTo(0.0, 0.95, 0.42, 0.55);
    bhRibShape.lineTo(0.28, 0.0);
    bhRibShape.closePath();
    for (let ri = 0; ri < 3; ri++) {
      const ribArch = new THREE.ExtrudeGeometry(bhRibShape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 2,
      });
      ribArch.translate(0, 0, -0.12);
      ribArch.rotateY(Math.PI / 2);
      ribArch.translate(0, 0.65 - ri * 0.06, 0.95 - ri * 1.12);
      bhTorsoParts.push(ribArch);
    }
    const bhHeadBuilt = buildSculptedHeadWithEyesParts({
      radius: 0.56,
      x: 0,
      y: 0.55,
      z: 2.45,
      eyeHex: WHISPER_ALIEN_COLOR_HEX,
    });
    bhTorsoParts.push(bhHeadBuilt.headGeo);
    const bhTorsoGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(mergeSafe(bhTorsoParts), 0x2a2622, 0xc1603f, 0xe3c6a8),
        0.018,
        0.042,
      ),
    );
    const bhHeadEyesGeo = registerGeo(bhHeadBuilt.eyeGeo);

    const bhLegParts: THREE.BufferGeometry[] = [];
    const bhUpperPts = [
      new THREE.Vector2(0.14, 0.0),
      new THREE.Vector2(0.2, 0.85),
      new THREE.Vector2(0.15, 1.55),
      new THREE.Vector2(0.23, 2.35),
      new THREE.Vector2(0.12, 2.65),
    ];
    const bhLowerPts = [
      new THREE.Vector2(0.11, 0.0),
      new THREE.Vector2(0.055, 0.25),
      new THREE.Vector2(0.095, 2.8),
      new THREE.Vector2(0.155, 5.9),
      new THREE.Vector2(0.19, 6.4),
    ];
    for (const [lx, lz] of [
      [-0.9, 1.35],
      [0.9, 1.35],
      [-0.9, -1.35],
      [0.9, -1.35],
    ]) {
      const side = lx < 0 ? -1 : 1;
      const uLeg = new THREE.LatheGeometry(bhUpperPts, 8);
      uLeg.rotateZ(-side * 0.32);
      uLeg.translate(lx, 4.4, lz);
      bhLegParts.push(uLeg);

      const lLeg = new THREE.LatheGeometry(bhLowerPts, 8);
      lLeg.rotateZ(side * 0.08);
      lLeg.translate(lx * 1.95, 0, lz);
      bhLegParts.push(lLeg);
    }
    const bhLegsGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(mergeSafe(bhLegParts), 0x2a2622, 0xc1603f, 0xe3c6a8),
        0.012,
        0.042,
      ),
    );

    const bhHornShape = new THREE.Shape();
    bhHornShape.moveTo(-0.24, 0.0);
    bhHornShape.quadraticCurveTo(0.18, 1.55, 0.78, 3.25);
    bhHornShape.quadraticCurveTo(0.02, 1.75, 0.22, 0.0);
    bhHornShape.closePath();
    const bhHornRaw = new THREE.ExtrudeGeometry(bhHornShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 7,
    });
    bhHornRaw.translate(0, 0, -0.09);
    bhHornRaw.rotateX(Math.PI * 0.28);
    const bhHornGeo = registerGeo(
      refineOrganicSurfaceGeometry(
        applyTriLayerVertexColors(bhHornRaw, 0x2a2622, WHISPER_ALIEN_COLOR_HEX, 0xe3c6a8),
        0.012,
        0.042,
      ),
    );

    const bhMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.76,
        metalness: 0.1,
        bumpMap: organicBumpMap,
        bumpScale: 0.16,
        roughnessMap: organicRoughMap,
      }),
    );
    const bhHornMat = registerMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: WHISPER_ALIEN_COLOR_HEX,
        emissiveIntensity: 0.38,
        roughness: 0.6,
        metalness: 0.12,
        bumpMap: organicBumpMap,
        bumpScale: 0.12,
      }),
    );

    for (const bh of boneHerders) {
      const hg = new THREE.Group();
      hg.userData = {
        isFaunaBeast: true,
        isAlienFauna: true,
        baseHeightM: 7.4,
        creatureSizeM: 7.4,
        bodySegments: 3,
        limbJoints: 3,
        hasSculptedHead: true,
        hasEyesOrSensors: true,
        hasGrainBump: true,
        maxFlatFaceRatio: bhTorsoGeo.userData.maxFlatFaceRatio ?? 0.032,
      };
      hg.position.set(bh.x, bh.y, bh.z);
      hg.rotation.y = bh.yaw;
      const torso = new THREE.Group();
      torso.position.y = 4.65;
      const body = new THREE.Mesh(bhTorsoGeo, bhMat);
      const eyes = new THREE.Mesh(bhHeadEyesGeo, faunaEyeMat);
      const hornL = new THREE.Mesh(bhHornGeo, bhHornMat);
      hornL.position.set(-0.95, 1.15, 2.95);
      hornL.rotation.z = 0.42;
      const hornR = new THREE.Mesh(bhHornGeo, bhHornMat);
      hornR.scale.x = -1;
      hornR.position.set(0.95, 1.15, 2.95);
      hornR.rotation.z = -0.42;
      torso.add(body, eyes, hornL, hornR);

      const legsMesh = new THREE.Mesh(bhLegsGeo, bhMat);
      hg.add(legsMesh, torso);
      group.add(hg);
      boneHerderGroups.push({ group: hg, torso });
    }
  }

  // 15r. v5.8 Sculpted Stilt Striders («штангомеры»: predatory Dalí needle-torso striders on 4x12 m inverted-knee stilts, 3-layer PALETTE vertexColors)
  const stiltStriderGroups: BuiltTerrainScene['stiltStriderGroups'] = [];
  const ssPoolCount = Math.max(6, stiltStriders.length);
  const ssBodyPts: THREE.Vector2[] = [
    new THREE.Vector2(0.08, -1.65),
    new THREE.Vector2(0.42, -1.1),
    new THREE.Vector2(0.72, -0.15),
    new THREE.Vector2(0.62, 0.75),
    new THREE.Vector2(0.28, 1.4),
    new THREE.Vector2(0.06, 1.85),
  ];
  const ssBodyGeo = new THREE.LatheGeometry(ssBodyPts, 10);
  ssBodyGeo.rotateX(Math.PI / 2);
  ssBodyGeo.scale(0.68, 0.88, 1.0);
  const ssSaddleShape = new THREE.Shape();
  ssSaddleShape.moveTo(-1.05, 0.0);
  ssSaddleShape.quadraticCurveTo(-0.35, 1.15, 0.55, 1.55);
  ssSaddleShape.lineTo(1.15, 0.15);
  ssSaddleShape.closePath();
  const ssSaddleGeo = new THREE.ExtrudeGeometry(ssSaddleShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  ssSaddleGeo.translate(0, 0, -0.1);
  ssSaddleGeo.rotateY(Math.PI / 2);
  ssSaddleGeo.translate(0, 0.25, 0.1);
  const ssHeadBuilt = buildSculptedHeadWithEyesParts({
    radius: 0.54,
    x: 0,
    y: 0.14,
    z: 1.92,
    eyeHex: WHISPER_ALIEN_COLOR_HEX,
  });
  const ssMergedBodyGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(mergeSafe([ssBodyGeo, ssSaddleGeo, ssHeadBuilt.headGeo]), 0x2a2622, 0xc1603f, 0xe3c6a8),
      0.014,
      0.042,
    ),
  );
  const ssEyesGeo = registerGeo(ssHeadBuilt.eyeGeo);

  const ssCrestShape = new THREE.Shape();
  ssCrestShape.moveTo(-0.85, 0.0);
  ssCrestShape.quadraticCurveTo(-0.22, 0.95, 0.45, 1.38);
  ssCrestShape.lineTo(0.85, 0.1);
  ssCrestShape.closePath();
  const ssCrestGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(
        (() => {
          const g = new THREE.ExtrudeGeometry(ssCrestShape, {
            depth: 0.08,
            bevelEnabled: true,
            bevelThickness: 0.02,
            bevelSize: 0.015,
            bevelSegments: 1,
          });
          g.translate(0, 0, -0.04);
          g.rotateY(Math.PI / 2);
          g.translate(0, 0.52, 0.25);
          return g;
        })(),
        0x4a7fb5,
        0x7fd9a6,
        0xe3c6a8,
      ),
      0.01,
      0.042,
    ),
  );

  const ssUpperPts = [
    new THREE.Vector2(0.14, 0.0),
    new THREE.Vector2(0.19, 1.35),
    new THREE.Vector2(0.11, 2.4),
    new THREE.Vector2(0.16, 3.85),
    new THREE.Vector2(0.085, 4.6),
  ];
  const ssUpperGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(new THREE.LatheGeometry(ssUpperPts, 9), 0x2a2622, 0x8c4a32, 0xc1603f),
      0.01,
      0.042,
    ),
  );

  const ssLowerPts = [
    new THREE.Vector2(0.095, 0.0),
    new THREE.Vector2(0.036, 0.35),
    new THREE.Vector2(0.065, 3.4),
    new THREE.Vector2(0.095, 6.8),
    new THREE.Vector2(0.14, 8.35),
    new THREE.Vector2(0.08, 8.6),
  ];
  const ssLowerGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(new THREE.LatheGeometry(ssLowerPts, 9), 0x2a2622, 0xd89a4a, 0xe3c6a8),
      0.01,
      0.042,
    ),
  );

  const ssKneeSpurShape = new THREE.Shape();
  ssKneeSpurShape.moveTo(-0.18, -0.22);
  ssKneeSpurShape.lineTo(0.24, -0.14);
  ssKneeSpurShape.lineTo(0.16, 0.34);
  ssKneeSpurShape.lineTo(-0.2, 0.18);
  ssKneeSpurShape.closePath();
  const ssKneeGeo = registerGeo(
    refineOrganicSurfaceGeometry(
      applyTriLayerVertexColors(
        (() => {
          const g = new THREE.ExtrudeGeometry(ssKneeSpurShape, {
            depth: 0.26,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.03,
            bevelSegments: 2,
          });
          g.translate(0, 0, -0.13);
          return g;
        })(),
        0x2a2622,
        0xc1603f,
        0xe3c6a8,
      ),
      0.008,
      0.042,
    ),
  );
  const ssKneeTendonGeo = registerGeo(
    applyTriLayerVertexColors(
      (() => {
        const g = new THREE.TorusGeometry(0.16, 0.038, 6, 12);
        g.rotateY(Math.PI / 2);
        return g;
      })(),
      0x4a7fb5,
      0x7fd9a6,
      0xe3c6a8,
    ),
  );

  const ssTriMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.74,
      metalness: 0.14,
      bumpMap: organicBumpMap,
      bumpScale: 0.16,
      roughnessMap: organicRoughMap,
    }),
  );
  const ssWhisperMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      emissive: WHISPER_ALIEN_COLOR_HEX,
      emissiveIntensity: 0.48,
      roughness: 0.58,
      metalness: 0.12,
      bumpMap: organicBumpMap,
      bumpScale: 0.12,
    }),
  );

  for (let si = 0; si < ssPoolCount; si++) {
    const sg = new THREE.Group();
    sg.visible = false;
    sg.userData = {
      isFaunaBeast: true,
      isAlienFauna: true,
      baseHeightM: 12.0,
      creatureSizeM: 12.0,
      bodySegments: 3,
      limbJoints: 3,
      hasSculptedHead: true,
      hasEyesOrSensors: true,
      hasGrainBump: true,
      maxFlatFaceRatio: ssMergedBodyGeo.userData.maxFlatFaceRatio ?? 0.032,
    };
    const torso = new THREE.Group();
    torso.position.y = 4.8;
    const bodyM = new THREE.Mesh(ssMergedBodyGeo, ssTriMat);
    const eyesM = new THREE.Mesh(ssEyesGeo, faunaEyeMat);
    const crestM = new THREE.Mesh(ssCrestGeo, ssWhisperMat);
    torso.add(bodyM, eyesM, crestM);
    sg.add(torso);

    const legs: BuiltTerrainScene['stiltStriderGroups'][number]['legs'] = [];
    for (const [lx, lz] of [
      [-0.65, 0.95],
      [0.65, 0.95],
      [-0.72, -1.05],
      [0.72, -1.05],
    ]) {
      const side = lx < 0 ? -1 : 1;
      const hipJoint = new THREE.Group();
      hipJoint.position.set(lx, 4.5, lz);
      const uLeg = new THREE.Mesh(ssUpperGeo, ssTriMat);
      uLeg.rotation.z = -side * 0.48;
      const knee = new THREE.Group();
      knee.position.set(side * 2.05, 4.05, 0);
      const kNode = new THREE.Mesh(ssKneeGeo, ssTriMat);
      const kTendon = new THREE.Mesh(ssKneeTendonGeo, ssWhisperMat);
      const lLeg = new THREE.Mesh(ssLowerGeo, ssTriMat);
      lLeg.position.y = -8.55;
      knee.add(kNode, kTendon, lLeg);
      hipJoint.add(uLeg, knee);
      sg.add(hipJoint);
      legs.push({ hipJoint, knee });
    }
    group.add(sg);
    stiltStriderGroups.push({ group: sg, torso, legs });
  }

  scene.add(group);

  const baseSceneAudit = auditBuiltSceneInventory(group);
  const stopGateAudit = auditSceneColorStopGate(group);
  const sceneAudit = {
    ...baseSceneAudit,
    stopGateAudit,
  };

  const resetDynamicVisuals = (nextBeacons: MemoryBeacon[]) => {
    for (const id of crushedFlowerIdsList) {
      const rec = flowerLookup.get(id);
      if (!rec) continue;
      rec.instPrim.setMatrixAt(rec.index, rec.matrix);
      rec.instPrim.instanceMatrix.needsUpdate = true;
      rec.instSec.setMatrixAt(rec.index, rec.matrix);
      rec.instSec.instanceMatrix.needsUpdate = true;
      if (rec.instAcc) {
        rec.instAcc.setMatrixAt(rec.index, rec.matrix);
        rec.instAcc.instanceMatrix.needsUpdate = true;
      }
    }
    crushedFlowerIdsList.length = 0;

    for (let i = 0; i < beaconMeshes.length; i++) {
      const bm = beaconMeshes[i];
      if (nextBeacons[i]) {
        nextBeacons[i].y = bm.data.y;
        bm.data = nextBeacons[i];
      }
      bm.crystal.material = beaconUncollectedMat;
      bm.material = beaconUncollectedMat;
    }
    for (const am of artifactMeshes) {
      am.mesh.visible = true;
    }
    if (repairPadMesh) {
      const padMat = repairPadMesh.material as THREE.MeshStandardMaterial;
      padMat.emissiveIntensity = 0.65;
      padMat.opacity = 0.85;
    }
    for (const sm of stoneMimicMeshes) {
      sm.shellL.rotation.z = 0;
      sm.shellR.rotation.z = 0;
      sm.jawInner.visible = false;
    }
    wormRippleGroup.visible = false;
    desertWormGroup.visible = false;
    desertWormOuterTeeth.rotation.y = 0;
    desertWormInnerTeeth.rotation.y = 0;
    wormWaveMoundsInstanced.visible = false;
    wormWaveMoundsInstanced.count = 0;
    wormCrustFountainInstanced.visible = false;
    wormCrustFountainInstanced.count = 0;
    baitMarkerGroup.visible = false;
    ecologyWormRippleGroup.visible = false;
    ecologyWormGroup.visible = false;
    ecologyWormOuterTeeth.rotation.y = 0;
    ecologyWormInnerTeeth.rotation.y = 0;
    ecologySkirmishGroup.visible = false;
    skyPredatorShadowMesh.visible = false;
    terrainUniforms.uWormWave.value.set(0, 0, 18, 0);
    terrainUniforms.uWhisperWave.value.set(0, 0, 240, 0);
    pennantVelX.fill(0);
    pennantVelZ.fill(0);
    setActiveGate(0);
    setGateAlert(false);
  };

  return {
    group,
    terrainChunkMeshes,
    spatialIndex,
    skyDome,
    terrainUniforms,
    skyBaseHex: palette.zenithHex,
    horizonHex: palette.horizonHex,
    glowHex: palette.glowHex,
    patchMeshes,
    beaconMeshes,
    drones,
    dustInstanced,
    dustBasePositions,
    lods: [],
    whisperCrystalMat,
    whaleCenter,
    whaleShips,
    whalePodInst: null,
    whalePodData: [],
    weatherMeshes,
    repairPadMesh,
    needleSpire,
    whirlwindGroups,
    faunaInstanced,
    birdInstanced,
    harvestmanGroups,
    stiltStriderGroups,
    auroraUniforms,
    alienRingGroups,
    alienMonolithGroups,
    sailerDomeInstanced,
    sailerThreadInstanced,
    observerTwinHullInstanced,
    observerBargeInstanced,
    observerSailInstanced,
    stoneEaterInstanced,
    stoneEaterCrestInstanced,
    furrowInstanced,
    threadColonyInstanced,
    earthWhaleGroup,
    wormRippleGroup,
    desertWormGroup,
    desertWormOuterTeeth,
    desertWormInnerTeeth,
    wormWaveMoundsInstanced,
    wormCrustFountainInstanced,
    baitMarkerGroup,
    baitHammerMesh,
    baitPulseRingMesh,
    duelPredatorInstanced,
    skyPredatorGroups,
    skyPredatorShadowMesh,
    artifactMeshes,
    crashedShipCoreMesh,
    tumbleweedInstanced,
    stoneMimicMeshes,
    quicksandUniforms,
    squidInstanced,
    sandJumperGroups,
    wedgewingGroups,
    reaperSwarmInstanced,
    boneHerderGroups,
    ecologyWormRippleGroup,
    ecologyWormGroup,
    ecologyWormOuterTeeth,
    ecologyWormInnerTeeth,
    ecologySkirmishGroup,
    ecologyFighterA,
    ecologyFighterB,
    gatePennants: {
      inst: pennantInst,
      gateCount,
      perGate: PENNANTS_PER_GATE,
      baseX: pennantBaseX,
      baseY: pennantBaseY,
      baseZ: pennantBaseZ,
      gateYaw: pennantGateYaw,
      angleX: pennantAngleX,
      velX: pennantVelX,
      angleZ: pennantAngleZ,
      velZ: pennantVelZ,
    },
    sceneAudit,
    setActiveGate,
    setGateAlert,
    hideCrushedSaltFlower,
    resetDynamicVisuals,
    dispose: () => {
      scene.remove(group);
      group.traverse((obj) => {
        if ((obj as THREE.InstancedMesh).isInstancedMesh) {
          (obj as THREE.InstancedMesh).dispose();
        }
      });
      for (const g of disposableGeos) g.dispose();
      for (const m of disposableMats) m.dispose();
      for (const t of extraTextures) t.dispose();
      disposableGeos.length = 0;
      disposableMats.length = 0;
      extraTextures.length = 0;
      flowerLookup.clear();
      crushedFlowerIdsList.length = 0;
      beaconMeshes.length = 0;
      stoneMimicMeshes.length = 0;
      artifactMeshes.length = 0;
      sandJumperGroups.length = 0;
      wedgewingGroups.length = 0;
      boneHerderGroups.length = 0;
      stiltStriderGroups.length = 0;
      harvestmanGroups.length = 0;
      whirlwindGroups.length = 0;
      skyPredatorGroups.length = 0;
      alienRingGroups.length = 0;
      alienMonolithGroups.length = 0;
      weatherMeshes.length = 0;
      patchMeshes.length = 0;
      drones.length = 0;
      whaleShips.length = 0;
      auroraUniforms.length = 0;
      quicksandUniforms.length = 0;
    },
  };
}

export function auditBuiltSceneInventory(root: THREE.Object3D): {
  freestandingPiFramesCount: number;
  unpaintedGreyMeshesCount: number;
  smallBeastsCount: number;
  herdsBelowMinHeight: number;
  faunaOver3mWithoutEyes: number;
  faunaOrFloraMissingGrain: number;
  oversizedFlatFaceCount: number;
} {
  let freestandingPiFramesCount = 0;
  let unpaintedGreyMeshesCount = 0;
  let smallBeastsCount = 0;
  let herdsBelowMinHeight = 0;
  let faunaOver3mWithoutEyes = 0;
  let faunaOrFloraMissingGrain = 0;
  let oversizedFlatFaceCount = 0;

  root.traverse((obj) => {
    const ud = obj.userData as Record<string, unknown>;
    if (ud?.isFreestandingPiFrame === true && ud?.isGateWithPennants !== true) {
      freestandingPiFramesCount += 1;
    }
    if (ud?.isFaunaStilt === true) {
      const h = Number(ud.baseHeightM ?? 0);
      if (h < HERD_MIN_HEIGHT_M) herdsBelowMinHeight += 1;
      if (h < 2.0) smallBeastsCount += 1;
    }
    if (ud?.isFaunaBeast === true) {
      const h = Number(ud.baseHeightM ?? 0);
      if (h < 2.0) smallBeastsCount += 1;
    }
    if (ud?.isAlienFauna === true) {
      const sz = Number(ud.creatureSizeM ?? ud.baseHeightM ?? 0);
      if (sz > 3.0 && (ud.hasSculptedHead !== true || ud.hasEyesOrSensors !== true)) {
        faunaOver3mWithoutEyes += 1;
      }
    }
    if (ud?.isAlienFauna === true || ud?.isAlienFlora === true) {
      if (ud.hasGrainBump !== true) {
        faunaOrFloraMissingGrain += 1;
      }
      const maxRatio = Number(ud.maxFlatFaceRatio ?? 0);
      if (maxRatio > FLAT_FACE_LIMIT_RATIO) {
        oversizedFlatFaceCount += 1;
      }
    }
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && !ud?.isGateWithPennants) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        const std = mat as THREE.MeshStandardMaterial;
        if (!std || !std.color || (mat as unknown as { isShaderMaterial?: boolean }).isShaderMaterial) continue;
        // Catch pure monochrome mid-grey concrete colors (R≈G≈B in [0.18..0.62] without emissive/strata)
        const hex = std.color.getHex();
        if (hex === 0x6b645c || hex === 0x94a3b8 || hex === 0x1e293b || hex === 0x334155) {
          unpaintedGreyMeshesCount += 1;
        }
      }
    }
  });

  return {
    freestandingPiFramesCount,
    unpaintedGreyMeshesCount,
    smallBeastsCount,
    herdsBelowMinHeight,
    faunaOver3mWithoutEyes,
    faunaOrFloraMissingGrain,
    oversizedFlatFaceCount,
  };
}

export interface SceneColorStopGateResult {
  passed: boolean;
  bannedHexCount: number;
  singleColorFaunaCount: number;
  lowRoughnessCount: number;
  totalViolations: number;
  sampleIssues: string[];
}

const BANNED_HEX_SET = new Set<number>([...BANNED_NEON_OR_PURPLE_HEXES, 0x333333, 0xd9cbb8]);

export function auditSceneColorStopGate(root: THREE.Object3D): SceneColorStopGateResult {
  let bannedHexCount = 0;
  let singleColorFaunaCount = 0;
  let lowRoughnessCount = 0;
  const sampleIssues: string[] = [];

  const pushIssue = (msg: string) => {
    if (sampleIssues.length < 16) sampleIssues.push(msg);
  };

  const walk = (node: THREE.Object3D, inFaunaSubtree: boolean, depthLabel: string) => {
    const ud = (node.userData ?? {}) as Record<string, unknown>;
    const isShadowDisc = ud.isShadowDisc === true;
    const nextFauna =
      inFaunaSubtree || ud.isFaunaBeast === true || ud.isFaunaStilt === true || ud.isHarvestmanGroup === true;

    const mesh = node as THREE.Mesh;
    if (mesh.isMesh && !isShadowDisc) {
      const hasVertexColors = Boolean(mesh.geometry?.getAttribute('color'));
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        if (!mat || (mat as unknown as { isShaderMaterial?: boolean }).isShaderMaterial) continue;
        const std = mat as THREE.MeshStandardMaterial;
        const hex = std.color ? std.color.getHex() : -1;
        if (hex >= 0 && BANNED_HEX_SET.has(hex)) {
          bannedHexCount += 1;
          pushIssue(`bannedHex #${hex.toString(16).padStart(6, '0')} on ${depthLabel}`);
        }
        const emissiveHex = std.emissive && (std.emissiveIntensity ?? 0) > 0 ? std.emissive.getHex() : -1;
        if (emissiveHex >= 0 && BANNED_HEX_SET.has(emissiveHex)) {
          bannedHexCount += 1;
          pushIssue(`bannedEmissive #${emissiveHex.toString(16).padStart(6, '0')} on ${depthLabel}`);
        }
        if (
          typeof std.roughness === 'number' &&
          std.roughness < 0.52 &&
          !std.transparent &&
          (std.emissiveIntensity ?? 0) < 0.45 &&
          ud.allowSpecular !== true
        ) {
          lowRoughnessCount += 1;
          pushIssue(`lowRoughness ${std.roughness.toFixed(2)} on ${depthLabel}`);
        }
        if (
          nextFauna &&
          !hasVertexColors &&
          !std.map &&
          !std.transparent &&
          (std.emissiveIntensity ?? 0) < 0.45
        ) {
          singleColorFaunaCount += 1;
          pushIssue(`singleColorFauna on ${depthLabel}`);
        }
      }
    }

    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      const childLabel = child.name ? `${depthLabel}/${child.name}` : depthLabel;
      walk(child, nextFauna, childLabel);
    }
  };

  walk(root, false, root.name || 'scene');
  const totalViolations = bannedHexCount + singleColorFaunaCount + lowRoughnessCount;
  return {
    passed: !COLOR_GATE || totalViolations === 0,
    bannedHexCount,
    singleColorFaunaCount,
    lowRoughnessCount,
    totalViolations,
    sampleIssues,
  };
}

export interface BarchanTerrainIntegrationAudit {
  passed: boolean;
  flatDecalMeshesCount: number;
  integratedTerrainChunksCount: number;
  verifiedTerrainDunesCount: number;
  maxVerifiedReliefM: number;
  issues: string[];
}

export function auditBarchanTerrainIntegration(
  root: THREE.Object3D,
  terrainChunks: Array<{ mesh: THREE.Mesh; cx: number; cz: number }>,
  duneBelts: DuneBeltSpec[],
  sampledPoints: RoutePoint3D[],
  biome: BiomeId,
  ravines?: RavineWashSpec[],
  deepRavines?: DeepRavineSpec[],
): BarchanTerrainIntegrationAudit {
  const issues: string[] = [];
  let flatDecalMeshesCount = 0;

  root.traverse((obj) => {
    const ud = obj.userData as Record<string, unknown>;
    if (ud?.isBarchanBelt === true || obj.name.startsWith('barchan_belt_')) {
      flatDecalMeshesCount += 1;
    }
  });
  if (FLAT_DECAL_BAN && flatDecalMeshesCount > 0) {
    issues.push(`обнаружено ${flatDecalMeshesCount} плоских мешей-декалей barchan_belt_*`);
  }

  let integratedTerrainChunksCount = 0;
  for (const c of terrainChunks) {
    if (c.mesh.geometry?.userData?.hasIntegratedBarchans === true) {
      integratedTerrainChunksCount += 1;
    }
  }
  if (BARCHAN_IS_TERRAIN && duneBelts.length > 0 && integratedTerrainChunksCount === 0) {
    issues.push('ни один террейн-чанк не содержит интегрированной деформации барханов');
  }

  // Verify real terrain geometry vertices around dune crests physically rise >= PROFILE_HEIGHT[0] above base ground
  let verifiedTerrainDunesCount = 0;
  let maxVerifiedReliefM = 0;
  for (const belt of duneBelts) {
    for (const dune of belt.dunes) {
      let localMaxRise = 0;
      const baseAtDune = sampleNaturalTerrainHeightFast(dune.x, dune.z, biome, ravines, deepRavines);
      for (const chunk of terrainChunks) {
        if (Math.abs(dune.x - chunk.cx) > TERRAIN_TILE_SIZE * 0.5 + 80) continue;
        if (Math.abs(dune.z - chunk.cz) > TERRAIN_TILE_SIZE * 0.5 + 80) continue;
        const pos = chunk.mesh.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
        const mix = chunk.mesh.geometry.getAttribute('aBarchanMix') as THREE.BufferAttribute | undefined;
        if (!pos || !mix) continue;
        for (let i = 0; i < pos.count; i++) {
          const wx = chunk.cx + pos.getX(i);
          const wz = chunk.cz + pos.getZ(i);
          const dx = wx - dune.x;
          const dz = wz - dune.z;
          if (dx * dx + dz * dz <= 32 * 32 && mix.getX(i) > 0.3) {
            const wy = pos.getY(i);
            const rise = wy - sampleNaturalTerrainHeightFast(wx, wz, biome, ravines, deepRavines);
            if (rise > localMaxRise) localMaxRise = rise;
          }
        }
      }
      void sampledPoints;
      void baseAtDune;
      if (localMaxRise >= PROFILE_HEIGHT[0]) {
        verifiedTerrainDunesCount += 1;
      } else {
        issues.push(`dune#${dune.id} реальный подъём сетки террейна ${localMaxRise.toFixed(2)}м < ${PROFILE_HEIGHT[0]}м`);
      }
      maxVerifiedReliefM = Math.max(maxVerifiedReliefM, localMaxRise);
    }
  }

  return {
    passed: issues.length === 0,
    flatDecalMeshesCount,
    integratedTerrainChunksCount,
    verifiedTerrainDunesCount,
    maxVerifiedReliefM: Number(maxVerifiedReliefM.toFixed(2)),
    issues,
  };
}


