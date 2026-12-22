import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ArrowUpCircle, Rotate3D, Scissors } from 'lucide-react';
import { ALL_MUTATION_IDS, MUTATIONS } from '../game/data/mutations';
import { computeEffectiveShipStats } from '../game/data/seasonCatalog';
import { calculateModuleCost } from '../game/rules';
import { createProceduralTextureSet, disposeProceduralTextureSet } from '../game/scene/textures';
import {
  createVehicleGeometryPool,
  createVehicleMesh,
  disposeVehicleGeometryPool,
} from '../game/scene/vehicleBuilder';
import type { MutationId, SaveState, UpgradeModules } from '../game/types';

interface ShipPreview3DProps {
  save: SaveState;
  onUpgradeModule?: (key: keyof UpgradeModules) => void;
  onExciseTrait?: (index: number) => void;
}

export const ShipPreview3D: React.FC<ShipPreview3DProps> = ({
  save,
  onUpgradeModule,
  onExciseTrait,
}) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const hostRef = useRef<HTMLDivElement>(null);
  const [compareMutId, setCompareMutId] = useState<MutationId>('synapse');

  const currentStats = useMemo(
    () => computeEffectiveShipStats(save.modules, save.permanentTraits),
    [save.modules, save.permanentTraits],
  );
  const altTraits = useMemo(
    () =>
      save.permanentTraits.includes(compareMutId)
        ? save.permanentTraits
        : [...save.permanentTraits.slice(0, 5), compareMutId],
    [save.permanentTraits, compareMutId],
  );
  const altStats = useMemo(
    () => computeEffectiveShipStats(save.modules, altTraits),
    [save.modules, altTraits],
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
    el.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(5.4, 3.2, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.85;
    controls.minDistance = 4.0;
    controls.maxDistance = 14.0;
    controls.target.set(0, 0.7, 0);

    const key = new T.DirectionalLight(0xffe6c4, 3.4);
    key.position.set(6, 7, 5);
    const rim = new T.DirectionalLight(0x7fd9a6, 2.2);
    rim.position.set(-5, 3, -5);
    scene.add(key, rim, new T.HemisphereLight(0xdbeafe, 0x1e293b, 1.4));

    const maps = createProceduralTextureSet('canyon', 2);
    const pool = createVehicleGeometryPool(false);
    const rig = createVehicleMesh('taka', maps, false, pool);
    scene.add(rig.root);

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
    const ro = new ResizeObserver(() => {
      if (!resizeRaf) resizeRaf = requestAnimationFrame(applySize);
    });
    ro.observe(el);
    applySize();

    let raf = 0;
    const tick = () => {
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      controls.dispose();
      rig.root.traverse((obj) => {
        if ((obj as T.Mesh).isMesh) {
          const m = obj as T.Mesh;
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material?.dispose();
        }
      });
      disposeVehicleGeometryPool(pool);
      disposeProceduralTextureSet(maps);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const moduleList: Array<{ key: keyof UpgradeModules; ru: string; en: string; note: string }> = [
    { key: 'engine', ru: 'Турбина', en: 'Engine', note: '+4.2 скор./ур.' },
    { key: 'chassis', ru: 'Стабилизаторы', en: 'Chassis', note: '+7% упр./ур.' },
    { key: 'grip', ru: 'Опоры', en: 'Grip', note: '+1.8 разг./ур.' },
    { key: 'armor', ru: 'Обшивка', en: 'Armor', note: '+10 прочн./ур.' },
  ];

  const diffStr = (delta: number, suffix = '') => {
    if (Math.abs(delta) < 0.05) return `0${suffix}`;
    return `${delta > 0 ? '+' : ''}${Number(delta.toFixed(1))}${suffix}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-5 items-start">
      {/* Live 3D rotating ship viewport */}
      <div className="space-y-3">
        <div
          className="relative border border-cyan-500/30 overflow-hidden"
          style={{ background: 'radial-gradient(ellipse at 50% 45%, #1d2838 0%, #0b1019 65%, #05070c 100%)' }}
        >
          <div ref={hostRef} className="w-full h-[290px] sm:h-[340px] cursor-grab active:cursor-grabbing" />
          <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[11px] font-mono text-cyan-200/80 pointer-events-none">
            <Rotate3D className="w-4 h-4" />
            <span>{ru ? 'Ржавый Котыл · вращайте мышью' : 'Rusty Kotyl · drag to rotate'}</span>
          </div>
          <div className="absolute bottom-3 right-3 text-[11px] font-mono text-amber-300 tabular-nums pointer-events-none">
            ◆ {save.fluxite} {ru ? 'деталей' : 'parts'}
          </div>
        </div>

        {/* Effective stats comparison table */}
        <div className="p-3.5 border border-slate-800 bg-[#0b1019] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-300">
              {ru ? 'Сравнение конфигураций' : 'Configuration Comparison'}
            </h4>
            <select
              value={compareMutId}
              onChange={(e) => setCompareMutId(e.target.value as MutationId)}
              aria-label={ru ? 'Мутация для сравнения' : 'Mutation to compare'}
              className="bg-[#070b12] border border-slate-700 text-xs font-mono text-slate-100 px-2.5 py-1"
            >
              {ALL_MUTATION_IDS.filter((id) => MUTATIONS[id].category === 'boon' || MUTATIONS[id].category === 'wild').map((id) => (
                <option key={id} value={id}>
                  {ru ? MUTATIONS[id].nameRu : MUTATIONS[id].nameEn}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
            <div>
              <div className="text-slate-400">{ru ? 'Макс. скор.' : 'Top Speed'}</div>
              <div className="text-sm text-slate-100">{currentStats.topSpeed} м/с</div>
              <div className="text-[11px] text-[#7FD9A6]">Δ {diffStr(altStats.topSpeed - currentStats.topSpeed)}</div>
            </div>
            <div>
              <div className="text-slate-400">{ru ? 'Разгон' : 'Accel'}</div>
              <div className="text-sm text-slate-100">{currentStats.accel}</div>
              <div className="text-[11px] text-[#7FD9A6]">Δ {diffStr(altStats.accel - currentStats.accel)}</div>
            </div>
            <div>
              <div className="text-slate-400">{ru ? 'Управляемость' : 'Handling'}</div>
              <div className="text-sm text-slate-100">{currentStats.handlingPct}%</div>
              <div className="text-[11px] text-[#7FD9A6]">Δ {diffStr(altStats.handlingPct - currentStats.handlingPct, '%')}</div>
            </div>
            <div>
              <div className="text-slate-400">{ru ? 'Корпус' : 'Hull'}</div>
              <div className="text-sm text-slate-100">{currentStats.durability} HP</div>
              <div className="text-[11px] text-[#7FD9A6]">Δ {diffStr(altStats.durability - currentStats.durability)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Installed modules & mutations */}
      <div className="space-y-4">
        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2.5">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-amber-300">
            {ru ? 'Узлы корабля и улучшения' : 'Ship Subsystems & Upgrades'}
          </h4>
          {moduleList.map((mod) => {
            const lvl = save.modules[mod.key];
            const cost = calculateModuleCost(lvl);
            const canAfford = lvl < 5 && save.fluxite >= cost;
            return (
              <div key={mod.key} className="flex items-center justify-between gap-3 py-1.5 border-b border-slate-800/80 last:border-b-0">
                <div className="min-w-0">
                  <div className="text-xs font-display text-slate-100">
                    {ru ? mod.ru : mod.en} <span className="font-mono text-cyan-300 tabular-nums">Lv.{lvl}/5</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">{mod.note}</div>
                </div>
                {onUpgradeModule && (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onUpgradeModule(mod.key)}
                    className={`px-2.5 py-1 text-[11px] font-mono tabular-nums flex items-center gap-1 border whitespace-nowrap ${
                      canAfford
                        ? 'border-amber-400/70 text-amber-200 hover:bg-amber-500/20 cursor-pointer'
                        : 'border-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <ArrowUpCircle className="w-3.5 h-3.5" />
                    {lvl >= 5 ? 'MAX' : `◆ ${cost}`}
                  </button>
                )}
              </div>
            );
          })}
        </section>

        <section className="p-4 border border-slate-800 bg-[#0b1019] space-y-2.5">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-[#7FD9A6]">
            {ru ? `Установленные мутации (${save.permanentTraits.length}/6)` : `Installed Mutations (${save.permanentTraits.length}/6)`}
          </h4>
          {save.permanentTraits.length === 0 ? (
            <p className="text-xs text-slate-400">
              {ru
                ? 'Постоянных мутаций пока нет. Пролетайте через пятна Флукса в заездах для закрепления черт.'
                : 'No permanent traits bonded yet. Skim Flux patches during races to fixate mutations.'}
            </p>
          ) : (
            <div className="space-y-2">
              {save.permanentTraits.map((tid, idx) => {
                const m = MUTATIONS[tid];
                if (!m) return null;
                return (
                  <div key={`${tid}_${idx}`} className="flex items-start justify-between gap-2 pb-2 border-b border-slate-800 last:border-b-0">
                    <div className="min-w-0">
                      <div className="text-xs font-display text-slate-100">{ru ? m.nameRu : m.nameEn}</div>
                      <div className="text-[11px] font-mono text-cyan-200/80">
                        {ru ? m.abilityLabelRu ?? m.descRu : m.abilityLabelEn ?? m.descEn}
                      </div>
                    </div>
                    {onExciseTrait && (
                      <button
                        type="button"
                        onClick={() => onExciseTrait(idx)}
                        className="p-1.5 border border-rose-500/40 text-rose-300 hover:bg-rose-950/50 shrink-0 cursor-pointer"
                        title={ru ? 'Удалить мутацию' : 'Excise mutation'}
                      >
                        <Scissors className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
