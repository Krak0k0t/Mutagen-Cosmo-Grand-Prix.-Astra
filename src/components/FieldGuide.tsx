import { useEffect, useMemo, useRef, useState } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ChevronLeft, ChevronRight, Rotate3D, ShieldAlert } from 'lucide-react';
import { Xenobiota } from '../game/scene/xenobiota';
import { createSharedProceduralTextures, disposeSharedProceduralTextures } from '../game/scene/textures';
import type { FaunaAggressionTier } from '../game/v7Rules';

type BiomeSectionId = 'desert' | 'canyon' | 'crystal' | 'spore' | 'storm' | 'needle';

interface CatalogSpecimen {
  id: string;
  xenobiotaKind?: number;
  previewPreset?: 'antlion' | 'tumbleweed';
  biome: BiomeSectionId;
  tier: FaunaAggressionTier;
  nameRu: string;
  nameEn: string;
  descRu: string;
  descEn: string;
  centerY: number;
  distance: number;
  repelNoteRu: string;
  repelNoteEn: string;
}

const BIOME_SECTIONS: ReadonlyArray<{ id: BiomeSectionId; labelRu: string; labelEn: string }> = [
  { id: 'desert', labelRu: 'Пустыня и барханы', labelEn: 'Desert & Dunes' },
  { id: 'canyon', labelRu: 'Каньоны и разломы', labelEn: 'Canyons & Rifts' },
  { id: 'spore', labelRu: 'Сады спор', labelEn: 'Spore Gardens' },
  { id: 'crystal', labelRu: 'Кристальный бассейн', labelEn: 'Crystal Basin' },
  { id: 'storm', labelRu: 'Ионный шторм', labelEn: 'Ion Storm' },
  { id: 'needle', labelRu: 'Подступы к Игле', labelEn: 'Needle Approach' },
];

const SPECIMENS: readonly CatalogSpecimen[] = [
  // DESERT
  {
    id: 'termite_meerkat',
    xenobiotaKind: 10,
    biome: 'desert',
    tier: 'aggressive',
    nameRu: 'Колония термито-сурикатов',
    nameEn: 'Termite-Meerkat Colony',
    descRu:
      'Частично подземный ребристый термитник с вертикальными дымоходами и пятью прямоходящими защитниками размером с собаку. Мгновенно атакуют при приближении к норам.',
    descEn:
      'Partly subterranean ribbed mound with vertical chimneys and five upright dog-sized sentries. Swarm defenders lunge aggressively when racers enter their territory.',
    centerY: 2.8,
    distance: 28,
    repelNoteRu: 'Импульс [X] отбрасывает стаю в норы',
    repelNoteEn: 'Repel [X] scatters pack into burrows',
  },
  {
    id: 'predatory_stegosaurus',
    xenobiotaKind: 11,
    biome: 'desert',
    tier: 'aggressive',
    nameRu: 'Макроногий хищный стегозавр',
    nameEn: 'Macro-Legged Stegosaurus',
    descRu:
      'Бронированный гигант с гипертрофированными шарнирными ногами и светящимися спинными пластинами. Преследует ближайший корабль в пелотоне и бьёт с разбега.',
    descEn:
      'Armored apex giant with hypertrophied articulated legs and glowing dorsal plates. Tracks the nearest ship in the peloton and charges with devastating momentum.',
    centerY: 6.5,
    distance: 46,
    repelNoteRu: 'Импульс [X] срывает бросок',
    repelNoteEn: 'Repel [X] breaks charge',
  },
  {
    id: 'antlion_larva',
    previewPreset: 'antlion',
    biome: 'desert',
    tier: 'aggressive',
    nameRu: 'Гигантская личинка муравьиного льва',
    nameEn: 'Giant Antlion Larva',
    descRu:
      'Засадный хищник в широкой песчаной воронке. Выбрасывается из-под бархана с зазубренными серповидными челюстями при вибрации двигателей.',
    descEn:
      'Ambush predator beneath a wide sand crater funnel. Erupts violently with massive serrated pincer mandibles when engine vibrations cross the rim.',
    centerY: 4.5,
    distance: 22,
    repelNoteRu: 'Импульс [X] загоняет обратно в песок',
    repelNoteEn: 'Repel [X] forces burrow retreat',
  },
  {
    id: 'predatory_tumbleweed',
    previewPreset: 'tumbleweed',
    biome: 'desert',
    tier: 'aggressive',
    nameRu: 'Хищное перекати-поле',
    nameEn: 'Predatory Briar Tumbleweed',
    descRu:
      'Крупный колючий охотник из скрученных волокон с пульсирующим горячим ядром. Наводится на ближайших пилотов и таранит шипами на высокой скорости.',
    descEn:
      'Large barbed alien hunter woven from jagged briars around a hot pulsing core. Actively hunts nearby racers with accelerated lunges and piercing collisions.',
    centerY: 1.6,
    distance: 10,
    repelNoteRu: 'Импульс [X] отбрасывает стаю',
    repelNoteEn: 'Repel [X] scatters rolling pack',
  },
  // CANYON
  {
    id: 'rift_centipede',
    xenobiotaKind: 1,
    biome: 'canyon',
    tier: 'aggressive',
    nameRu: 'Гребневая сколопендра',
    nameEn: 'Rift centipede',
    descRu:
      'Волна движения бежит от первого сегмента к хвосту. Раскалённые кромки хитиновых пластин видны сквозь каньонную пыль на большом расстоянии.',
    descEn:
      'A metachronal wave sweeps down the segmented carapace. Glowing ridges pierce canyon dust well before contact.',
    centerY: 3,
    distance: 91,
    repelNoteRu: 'Импульс [X] временно отпугивает',
    repelNoteEn: 'Repel [X] breaks pursuit',
  },
  // SPORE
  {
    id: 'blood_calyx',
    xenobiotaKind: 2,
    biome: 'spore',
    tier: 'semi',
    nameRu: 'Кровавая чаша',
    nameEn: 'Blood calyx',
    descRu:
      'Территориальный хищный суккулент. Реагирует на приближение двигателя: толстые створки сходятся, выставляя костяные рапиры изнутри.',
    descEn:
      'Territorial carnivorous succulent. Engine proximity snaps its thick valves shut, exposing internal bone rapiers.',
    centerY: 3,
    distance: 24,
    repelNoteRu: 'Импульс [X] раскрывает пасть',
    repelNoteEn: 'Repel [X] forces valves open',
  },
  {
    id: 'veil_drifter',
    xenobiotaKind: 0,
    biome: 'spore',
    tier: 'low',
    nameRu: 'Летучая медуза',
    nameEn: 'Veil drifter',
    descRu:
      'Фильтратор верхних потоков. Реагирует на шум и близость — сокращает купол и подтягивает ловчие нити, создавая турбулентность.',
    descEn:
      'High-stream filter-feeder. Reacts to engine noise and proximity by contracting its bell and shifting trailing filaments.',
    centerY: 13,
    distance: 34,
    repelNoteRu: 'Импульс [X] сдувает нити',
    repelNoteEn: 'Repel [X] shifts filaments',
  },
  // CRYSTAL
  {
    id: 'inverted_choir',
    xenobiotaKind: 4,
    biome: 'crystal',
    tier: 'low',
    nameRu: 'Перевёрнутый хор',
    nameEn: 'Inverted choir',
    descRu:
      'Полые минеральные глотки на общем сухожилии. Резонируют от вибрации трассы и меняют ритм сжатия при пролёте кораблей.',
    descEn:
      'Hollow mineral throats suspended from a shared tendon. Resonate dynamically to craft vibrations along the crystal basin.',
    centerY: 14,
    distance: 32,
    repelNoteRu: 'Импульс [X] сбивает резонанс',
    repelNoteEn: 'Repel [X] disrupts resonance',
  },
  {
    id: 'tide_sieve',
    xenobiotaKind: 5,
    biome: 'crystal',
    tier: 'low',
    nameRu: 'Сито прилива',
    nameEn: 'Tide sieve',
    descRu:
      'Двусторонний минеральный гребень-фильтратор. При шуме двигателей быстрее смыкает упругие рёбра, защищая полость.',
    descEn:
      'Bilateral mineral filter comb. Clamps its elastic ribs sharply in response to passing shockwaves and dust.',
    centerY: 6,
    distance: 33,
    repelNoteRu: 'Импульс [X] заставляет сжаться',
    repelNoteEn: 'Repel [X] triggers defensive fold',
  },
  // STORM
  {
    id: 'stilt_strider',
    xenobiotaKind: 9,
    biome: 'storm',
    tier: 'aggressive',
    nameRu: 'Соборный ходульный страйдер',
    nameEn: 'Cathedral Stilt-Strider',
    descRu:
      'Гигантский четвероногий хищник бури на высоких шарнирных ходулях. Выполняет сокрушительный удар передними лапами с предупреждающей волной.',
    descEn:
      'Towering storm arachnid striding on cathedral-tall articulated stilts. Telegraphs a heavy front-leg stomp attack.',
    centerY: 12,
    distance: 52,
    repelNoteRu: 'Импульс [X] сбивает атаку',
    repelNoteEn: 'Repel [X] cancels stomp',
  },
  {
    id: 'banshee',
    xenobiotaKind: 3,
    biome: 'storm',
    tier: 'aggressive',
    nameRu: 'Баньши',
    nameEn: 'Banshee',
    descRu:
      'Акустический хищник: разворачивает пасть к близкой цели и выбрасывает кольца давления, сотрясающие кабину.',
    descEn:
      'Acoustic predator that locks onto nearby craft and blasts shockwave rings capable of rattling the cockpit.',
    centerY: 10,
    distance: 39,
    repelNoteRu: 'Импульс [X] рассеивает фронт',
    repelNoteEn: 'Repel [X] dissipates wavefront',
  },
  {
    id: 'hollow_sun',
    xenobiotaKind: 6,
    biome: 'storm',
    tier: 'low',
    nameRu: 'Полое солнце',
    nameEn: 'Hollow sun',
    descRu:
      'Венец костяных крюков вокруг узла живого сплава. Ускоряет вращение, чувствуя электромагнитный след форсажа.',
    descEn:
      'Crown of calcified hooks orbiting a living alloy knot. Spins faster when disturbed by boost signatures.',
    centerY: 21,
    distance: 31,
    repelNoteRu: 'Импульс [X] гасит вращение',
    repelNoteEn: 'Repel [X] slows precession',
  },
  // NEEDLE
  {
    id: 'needle_tide',
    xenobiotaKind: 7,
    biome: 'needle',
    tier: 'semi',
    nameRu: 'Игольчатый рой',
    nameEn: 'Needle tide',
    descRu:
      'Агрессивный рой гарпуноподобных тел. Смыкает спираль над трассой, реагируя на скопления гонщиков.',
    descEn:
      'Tightening spiral of asymmetric harpoon bodies that reacts defensively to peloton clusters.',
    centerY: 19,
    distance: 118,
    repelNoteRu: 'Импульс [X] разрывает спираль',
    repelNoteEn: 'Repel [X] scatters spiral',
  },
  {
    id: 'rift_spindle',
    xenobiotaKind: 8,
    biome: 'needle',
    tier: 'semi',
    nameRu: 'Веретено разлома',
    nameEn: 'Rift spindle',
    descRu:
      'Корневая колония на двадцать метров над грунтом: вращает ленты панциря вокруг горячего стержня, реагируя на вторжение.',
    descEn:
      'Rooted twenty-metre colony twisting armored ribbons around a glowing core when encroached upon.',
    centerY: 12,
    distance: 54,
    repelNoteRu: 'Устойчив к слабому импульсу',
    repelNoteEn: 'Resistant to light pulse',
  },
];

function tierBadge(tier: FaunaAggressionTier, ru: boolean) {
  if (tier === 'aggressive') {
    return {
      label: ru ? 'Агрессивный' : 'Aggressive',
      cls: 'text-rose-300 border-rose-400/50 bg-rose-950/50',
    };
  }
  if (tier === 'semi') {
    return {
      label: ru ? 'Полуагрессивный' : 'Semi-Aggressive',
      cls: 'text-amber-200 border-amber-400/50 bg-amber-950/50',
    };
  }
  return {
    label: ru ? 'Слабоагрессивный' : 'Low-Aggressive',
    cls: 'text-[#7FD9A6] border-[#7FD9A6]/50 bg-emerald-950/40',
  };
}

function buildCustomPreview(preset: 'antlion' | 'tumbleweed'): { group: T.Group; dispose: () => void } {
  const group = new T.Group();
  const geos: T.BufferGeometry[] = [];
  const mats: T.Material[] = [];

  if (preset === 'antlion') {
    const bodyMat = new T.MeshStandardMaterial({ color: 0x7c3f14, roughness: 0.62, metalness: 0.16 });
    const ridgeMat = new T.MeshStandardMaterial({ color: 0x451a03, roughness: 0.72, metalness: 0.2 });
    const jawMat = new T.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.36, metalness: 0.32 });
    const eyeMat = new T.MeshStandardMaterial({ color: 0xff6b35, emissive: 0xff4500, emissiveIntensity: 1.6 });
    const funnelMat = new T.MeshStandardMaterial({ color: 0xc28a48, roughness: 0.92, metalness: 0.02, transparent: true, opacity: 0.42, side: T.DoubleSide });
    mats.push(bodyMat, ridgeMat, jawMat, eyeMat, funnelMat);

    // Wide terraced sandy crater funnel
    const funnelGeo = new T.CylinderGeometry(7.6, 1.9, 3.0, 28, 2, true);
    funnelGeo.translate(0, 1.1, 0);
    geos.push(funnelGeo);
    group.add(new T.Mesh(funnelGeo, funnelMat));

    const rimGeo = new T.TorusGeometry(7.6, 0.42, 8, 28);
    rimGeo.rotateX(Math.PI / 2);
    rimGeo.translate(0, 2.55, 0);
    geos.push(rimGeo);
    group.add(new T.Mesh(rimGeo, funnelMat));

    // Closed segmented larva abdomen + thorax + domed carapace head
    const bodyGeo = new T.LatheGeometry(
      [
        new T.Vector2(0.01, -0.4),
        new T.Vector2(1.9, 0.1),
        new T.Vector2(2.75, 1.4),
        new T.Vector2(2.55, 2.9),
        new T.Vector2(2.15, 4.1),
        new T.Vector2(2.35, 5.15),
        new T.Vector2(1.85, 6.05),
        new T.Vector2(0.95, 6.45),
        new T.Vector2(0.01, 6.55),
      ],
      20,
    );
    geos.push(bodyGeo);
    group.add(new T.Mesh(bodyGeo, bodyMat));

    // Armored chitinous segment bands
    for (const [y, r] of [
      [1.2, 2.72],
      [2.4, 2.66],
      [3.6, 2.3],
      [4.8, 2.3],
    ]) {
      const bandGeo = new T.TorusGeometry(r, 0.22, 8, 20);
      bandGeo.rotateX(Math.PI / 2);
      bandGeo.translate(0, y, 0);
      geos.push(bandGeo);
      group.add(new T.Mesh(bandGeo, ridgeMat));
    }

    // Serrated tapered pincer mandibles + glowing amber-crimson eyes
    const toothGeo = new T.ConeGeometry(0.18, 0.85, 6);
    geos.push(toothGeo);
    for (const side of [-1, 1]) {
      const curve = new T.CatmullRomCurve3([
        new T.Vector3(side * 1.15, 5.85, 0.45),
        new T.Vector3(side * 2.85, 7.65, 1.35),
        new T.Vector3(side * 2.45, 9.55, 1.1),
        new T.Vector3(side * 0.72, 10.95, 0.5),
      ]);
      const jawGeo = new T.TubeGeometry(curve, 20, 0.36, 8, false);
      geos.push(jawGeo);
      group.add(new T.Mesh(jawGeo, jawMat));

      for (const frac of [0.28, 0.48, 0.68, 0.84]) {
        const pt = curve.getPoint(frac);
        const tooth = new T.Mesh(toothGeo, jawMat);
        tooth.position.set(pt.x - side * 0.42, pt.y + 0.08, pt.z);
        tooth.rotation.z = side * Math.PI * 0.58;
        group.add(tooth);
      }

      const eyeGeo = new T.SphereGeometry(0.38, 10, 8);
      geos.push(eyeGeo);
      const eye = new T.Mesh(eyeGeo, eyeMat);
      eye.position.set(side * 0.92, 5.95, 1.48);
      group.add(eye);
    }
  } else {
    const coreMat = new T.MeshStandardMaterial({ color: 0x9a3412, emissive: 0xea580c, emissiveIntensity: 0.7, roughness: 0.55 });
    const vineMat = new T.MeshStandardMaterial({ color: 0x451a03, roughness: 0.78, metalness: 0.14 });
    const spikeMat = new T.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x991b1b, emissiveIntensity: 0.35, roughness: 0.4 });
    mats.push(coreMat, vineMat, spikeMat);

    const coreGeo = new T.IcosahedronGeometry(0.85, 1);
    geos.push(coreGeo);
    group.add(new T.Mesh(coreGeo, coreMat));

    for (let i = 0; i < 6; i++) {
      const torusGeo = new T.TorusGeometry(1.5 + (i % 2) * 0.25, 0.12, 7, 20);
      torusGeo.rotateX(i * 0.58);
      torusGeo.rotateY(i * 0.92);
      geos.push(torusGeo);
      group.add(new T.Mesh(torusGeo, vineMat));
    }
    const spikeGeo = new T.ConeGeometry(0.18, 1.15, 6);
    geos.push(spikeGeo);
    const up = new T.Vector3(0, 1, 0);
    for (let i = 0; i < 18; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 18);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dir = new T.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
      const spike = new T.Mesh(spikeGeo, spikeMat);
      spike.quaternion.setFromUnitVectors(up, dir);
      spike.position.copy(dir.multiplyScalar(1.85));
      group.add(spike);
    }
  }

  return {
    group,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}

export function FieldGuide({ ru }: { ru: boolean }) {
  const [selectedBiome, setSelectedBiome] = useState<BiomeSectionId>('desert');
  const [selectedId, setSelectedId] = useState<string>(SPECIMENS[0].id);
  const host = useRef<HTMLDivElement>(null);
  const selectedIdRef = useRef<string>(selectedId);
  selectedIdRef.current = selectedId;
  const show = useRef<(spec: CatalogSpecimen) => void>(() => {});

  const biomeList = useMemo(
    () => SPECIMENS.filter((s) => s.biome === selectedBiome),
    [selectedBiome],
  );
  const currentIndex = Math.max(
    0,
    SPECIMENS.findIndex((s) => s.id === selectedId),
  );
  const info = SPECIMENS[currentIndex];
  const badge = tierBadge(info.tier, ru);

  useEffect(() => {
    const el = host.current!;
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
    el.appendChild(renderer.domElement);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(39, 1, 0.05, 600);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.72;
    const key = new T.DirectionalLight(0xffe0bc, 3.8);
    const rim = new T.DirectionalLight(0x7fd9a6, 3.6);
    key.position.set(4, 3, 2);
    rim.position.set(-3, 2, -2);
    scene.add(key, rim, new T.HemisphereLight(0xf1f5f9, 0x3b2416, 1.35));
    const maps = createSharedProceduralTextures(2);

    // Stage 7.1: rAF-throttled ResizeObserver to eliminate loop notification warning
    let resizeRaf = 0;
    const applySize = () => {
      resizeRaf = 0;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w && h) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };
    const resize = new ResizeObserver(() => {
      if (!resizeRaf) resizeRaf = requestAnimationFrame(applySize);
    });
    resize.observe(el);
    applySize();

    let colony: Xenobiota | undefined;
    let customPreview: { group: T.Group; dispose: () => void } | undefined;
    let frame = 0;

    show.current = (spec: CatalogSpecimen) => {
      colony?.dispose();
      colony = undefined;
      if (customPreview) {
        scene.remove(customPreview.group);
        customPreview.dispose();
        customPreview = undefined;
      }
      if (spec.xenobiotaKind !== undefined) {
        colony = new Xenobiota(scene, [], () => 0, maps, spec.xenobiotaKind);
      } else if (spec.previewPreset) {
        customPreview = buildCustomPreview(spec.previewPreset);
        scene.add(customPreview.group);
      }
      const r = spec.distance;
      const y = spec.centerY;
      controls.target.set(0, y, 0);
      camera.position.set(r * 0.42, y + r * 0.24, r * 0.9);
      controls.minDistance = r * 0.28;
      controls.maxDistance = r * 2.5;
      controls.update();
    };

    const tick = (ms: number) => {
      const t = ms * 0.001;
      colony?.update(t, 0, 0, 0);
      if (customPreview) {
        customPreview.group.rotation.y = t * 0.55;
        if (customPreview.group.children.length > 0 && selectedIdRef.current === 'predatory_tumbleweed') {
          customPreview.group.position.y = 1.6 + Math.abs(Math.sin(t * 3.5)) * 0.45;
        }
      }
      controls.update();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resize.disconnect();
      controls.dispose();
      colony?.dispose();
      if (customPreview) {
        scene.remove(customPreview.group);
        customPreview.dispose();
      }
      disposeSharedProceduralTextures(maps);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    show.current(info);
  }, [info]);

  const handleSelectBiome = (biome: BiomeSectionId) => {
    setSelectedBiome(biome);
    const first = SPECIMENS.find((s) => s.biome === biome);
    if (first) setSelectedId(first.id);
  };

  const stepSpecimen = (delta: number) => {
    const next = SPECIMENS[(currentIndex + delta + SPECIMENS.length) % SPECIMENS.length];
    setSelectedBiome(next.biome);
    setSelectedId(next.id);
  };

  return (
    <div className="space-y-4">
      {/* Biome Habitat Section Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-cyan-500/20 pb-3">
        {BIOME_SECTIONS.map((sec) => {
          const active = sec.id === selectedBiome;
          const count = SPECIMENS.filter((s) => s.biome === sec.id).length;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleSelectBiome(sec.id)}
              className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-100'
                  : 'bg-[#0b1019] border-slate-700/60 text-slate-300 hover:border-cyan-400/40'
              }`}
              style={{ clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)' }}
            >
              {ru ? sec.labelRu : sec.labelEn} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Main 3D Specimen Viewer & Telemetry Card */}
      <div className="grid sm:grid-cols-[1.65fr_1fr] gap-4 sm:gap-6 items-start">
        <div
          className="relative border border-cyan-500/25"
          style={{
            background: 'radial-gradient(ellipse at 55% 55%, #1d2733, #0b0f17 68%, #05070b)',
            clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
          }}
        >
          <div
            ref={host}
            className="h-[30dvh] sm:h-[min(42dvh,380px)] w-full overflow-hidden cursor-grab active:cursor-grabbing"
          />
          <Rotate3D className="absolute top-3 left-3 pointer-events-none text-cyan-200/60" size={19} />
          <div className={`absolute top-3 right-3 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest border ${badge.cls}`}>
            {badge.label}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-cyan-500/25 pb-2">
            <span className="font-mono text-xs tracking-[.18em] text-cyan-300 tabular-nums">
              ARC-9 · {String(currentIndex + 1).padStart(2, '0')} / {String(SPECIMENS.length).padStart(2, '0')}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                className="p-1.5 hover:text-cyan-300 cursor-pointer"
                aria-label={ru ? 'Предыдущий вид' : 'Previous species'}
                onClick={() => stepSpecimen(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="p-1.5 hover:text-cyan-300 cursor-pointer"
                aria-label={ru ? 'Следующий вид' : 'Next species'}
                onClick={() => stepSpecimen(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <h3 className="text-lg font-display font-bold uppercase tracking-wider text-amber-50">
            {ru ? info.nameRu : info.nameEn}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed min-h-[5.5rem]">
            {ru ? info.descRu : info.descEn}
          </p>
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#7FD9A6] border-t border-slate-700/60 pt-2">
            <ShieldAlert size={14} className="shrink-0" />
            <span>{ru ? info.repelNoteRu : info.repelNoteEn}</span>
          </div>

          {/* Species in Current Biome */}
          <div className="pt-2 space-y-1.5">
            {biomeList.map((s) => {
              const active = s.id === info.id;
              const b = tierBadge(s.tier, ru);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  className={`w-full px-3 py-2 text-left text-xs font-mono border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-cyan-500/15 border-cyan-400/65 text-cyan-50'
                      : 'bg-[#0b0f17] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span className="truncate">{ru ? s.nameRu : s.nameEn}</span>
                  <span className={`text-[9px] uppercase px-1.5 py-0.5 border shrink-0 ${b.cls}`}>
                    {ru ? (s.tier === 'aggressive' ? 'Агр.' : s.tier === 'semi' ? 'Полу.' : 'Слаб.') : s.tier}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
