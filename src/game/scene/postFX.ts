import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/**
 * Arch-9 cinematic grade — the final "lens" between the world and the eye.
 *
 * Runs AFTER OutputPass, i.e. in display-referred sRGB space, where a film
 * grade belongs. It bundles four effects into a single pass so the frame is
 * touched only once:
 *
 *  1. Radial velocity smear (4 weighted taps toward the frame centre) that
 *     opens up with speed — the ship feels fast without smearing the HUD.
 *  2. Radial chromatic fringing that grows at the frame edge, with speed and
 *     on impact — glass imperfection rather than RGB-split gimmickry.
 *  3. Split-tone grade: cool shadow lift against warm highlight roll-off,
 *     an S-curve and a touch of saturation — terracotta/ochre reads richer
 *     and the Whisper green stays the only cool accent in the scene.
 *  4. Fine film grain + a soft optical vignette (replaces the flat
 *     VignetteShader pass, which sat before tone mapping and crushed the
 *     whole frame uniformly).
 *
 * Uniform writes only — zero allocations inside the frame loop.
 */
export const ArchGradeShader = {
  name: 'ArchGradeShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uSpeed: { value: 0 },
    uImpact: { value: 0 },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uGrain: { value: 1 },
    uVignette: { value: 1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uImpact;
    uniform vec2 uResolution;
    uniform float uGrain;
    uniform float uVignette;
    varying vec2 vUv;

    float archHash(vec2 p) {
      p = fract(p * vec2(443.897, 441.423));
      p += dot(p, p + 19.19);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float r = length(centered) * 1.41421356;

      // --- 1. Radial velocity smear -------------------------------------
      float smear = clamp(uSpeed, 0.0, 1.4) * 0.019;
      vec3 col = vec3(0.0);
      float wSum = 0.0;
      for (int i = 0; i < 4; i++) {
        float f = float(i) / 3.0;
        float tapW = 1.0 - f * 0.58;
        col += texture2D(tDiffuse, uv - centered * smear * f).rgb * tapW;
        wSum += tapW;
      }
      col /= wSum;

      // --- 2. Radial chromatic fringing ---------------------------------
      float ab = (0.00085 + clamp(uSpeed, 0.0, 1.4) * 0.0031 + uImpact * 0.0055) * r * r;
      vec2 dir = centered / max(r, 0.0001);
      col.r = texture2D(tDiffuse, uv - dir * ab).r;
      col.b = texture2D(tDiffuse, uv + dir * ab).b;

      // --- 3. Split-tone grade ------------------------------------------
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col += vec3(0.040, 0.058, 0.086) * (1.0 - smoothstep(0.0, 0.52, luma)) * 0.85;
      col += vec3(0.085, 0.042, -0.012) * smoothstep(0.32, 1.0, luma);

      vec3 sc = col * col * (3.0 - 2.0 * col);
      col = mix(col, sc, 0.20);
      float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l2), col, 1.085);

      // --- 4. Grain + vignette ------------------------------------------
      float g = archHash(uv * uResolution * 0.75 + fract(uTime * 0.87) * 211.0) - 0.5;
      col += g * (0.026 + clamp(uSpeed, 0.0, 1.4) * 0.011) * uGrain;

      float vig = smoothstep(1.18, 0.30, r);
      col *= mix(1.0, mix(0.70, 1.0, vig), uVignette);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export interface ArchPostFX {
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  grade: ShaderPass;
}

/**
 * Builds the post-processing chain:
 *   RenderPass → UnrealBloom (pre-tonemap, thresholded so only sun disc,
 *   Whisper veins, beacons and engine glow bloom) → OutputPass (ACES + sRGB)
 *   → ArchGrade (display-referred lens pass).
 */
export function createArchPostFX(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  pixelRatio: number,
  width: number,
  height: number,
): ArchPostFX {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);

  composer.addPass(new RenderPass(scene, camera));

  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.42, 0.62, 0.78);
  composer.addPass(bloom);

  composer.addPass(new OutputPass());

  const grade = new ShaderPass(ArchGradeShader);
  composer.addPass(grade);

  return { composer, bloom, grade };
}
