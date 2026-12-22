import React, { useMemo, useState } from 'react';
import { Award, BookOpen, ScrollText, Trophy } from 'lucide-react';
import { CAMPAIGN_STAGES } from '../game/data/campaign';
import { MUTATIONS } from '../game/data/mutations';
import {
  BIOME_LABELS,
  buildAtlasEntries,
  computeChampionshipStandings,
  type AtlasCategory,
  type AtlasStudyState,
  type ChronicleCategory,
} from '../game/data/seasonCatalog';
import type { BiomeId, SaveState } from '../game/types';
import { RacePortrait } from './RacePortrait';

function formatMMSS(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}

export const StandingsTab: React.FC<{ save: SaveState }> = ({ save }) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const rows = useMemo(() => computeChampionshipStandings(save), [save]);
  const completedCount = save.completedChapters.filter((id) => id.startsWith('1_')).length;
  const nextLocked = CAMPAIGN_STAGES.find((s) => !save.unlockedChapters.includes(s.id));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-800 pb-4 text-xs font-mono">
        <div>
          <div className="text-slate-400">{ru ? 'Очки сезона (чемпионат)' : 'Season Points'}</div>
          <div className="text-2xl font-bold text-amber-300 tabular-nums mt-0.5">{save.seasonPoints ?? 0}</div>
        </div>
        <div>
          <div className="text-slate-400">{ru ? 'Очки достоверности (репутация)' : 'Credibility (Reputation)'}</div>
          <div className="text-2xl font-bold text-cyan-300 tabular-nums mt-0.5">{save.reputation}/100</div>
        </div>
        <div>
          <div className="text-slate-400">{ru ? 'Порог следующего этапа' : 'Next Unlock Gate'}</div>
          <div className="text-sm text-slate-100 mt-1">
            {nextLocked
              ? ru
                ? `Этап ${nextLocked.stageNumber}: завершить этап ${nextLocked.stageNumber - 1}`
                : `Stage ${nextLocked.stageNumber}: finish Stage ${nextLocked.stageNumber - 1}`
              : ru
                ? 'Все 16 этапов открыты'
                : 'All 16 stages unlocked'}
          </div>
        </div>
      </div>

      {/* Championship Table */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
          <Trophy className="w-4 h-4" />
          {ru ? 'Общий зачёт сезона (10 участников)' : 'Season Standings (10 Racers)'}
        </h3>
        <div className="overflow-x-auto border border-slate-800">
          <table className="w-full text-xs font-mono border-collapse">
            <thead>
              <tr className="bg-[#0b1019] text-slate-400 border-b border-slate-800">
                <th className="text-left px-3 py-2">#</th>
                <th className="text-left px-3 py-2">{ru ? 'Пилот' : 'Pilot'}</th>
                <th className="text-left px-3 py-2">{ru ? 'Фракция' : 'Faction'}</th>
                <th className="text-right px-3 py-2">{ru ? 'Победы' : 'Wins'}</th>
                <th className="text-right px-3 py-2">{ru ? 'Очки' : 'Pts'}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.id}
                  className={`border-b border-slate-800/70 ${r.id === 'player' ? 'bg-cyan-950/30 text-cyan-50' : 'text-slate-200'}`}
                >
                  <td className="px-3 py-2 tabular-nums">{i + 1}</td>
                  <td className="px-3 py-2">
                    <span className="inline-block w-2.5 h-2.5 mr-2 align-middle" style={{ backgroundColor: r.color }} />
                    {ru ? r.nameRu : r.nameEn}
                  </td>
                  <td className="px-3 py-2 text-slate-400">{ru ? r.factionRu : r.factionEn}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.wins}</td>
                  <td className="px-3 py-2 text-right font-bold text-amber-300 tabular-nums">{r.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Run History (Best vs Last) */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
          <Award className="w-4 h-4" />
          {ru ? `История результатов (${completedCount}/16)` : `Stage Records (${completedCount}/16)`}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono">
          {CAMPAIGN_STAGES.map((st) => {
            const rec = save.stageRecords?.[st.id];
            return (
              <div key={st.id} className="px-3 py-2 border border-slate-800 bg-[#0b1019] flex items-center justify-between gap-2">
                <span className="truncate text-slate-200">
                  {String(st.stageNumber).padStart(2, '0')} · {ru ? st.titleRu : st.titleEn}
                </span>
                {rec ? (
                  <span className="text-[#7FD9A6] tabular-nums shrink-0">
                    #{rec.bestPlacement} · {formatMMSS(rec.bestElapsedSec)} · +{rec.maxSeasonPoints}
                  </span>
                ) : (
                  <span className="text-slate-500 shrink-0">{ru ? 'Не пройден' : '—'}</span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export const RacersTab: React.FC<{ save: SaveState }> = ({ save }) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const rows = useMemo(() => computeChampionshipStandings(save), [save]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      {rows.map((r, idx) => {
        const portraitId = r.id === 'player' ? 'taka' : r.id;
        return (
          <article key={r.id} className="p-3.5 border border-slate-800 bg-[#0b1019] flex gap-3.5">
            <div className="shrink-0 space-y-1.5 text-center">
              <div className="w-14 h-14 border border-slate-700 bg-[#070b12] flex items-center justify-center overflow-hidden">
                <RacePortrait characterId={portraitId} size={52} />
              </div>
              <div className="h-1.5 w-14" style={{ backgroundColor: r.color }} title={r.color} />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-display font-bold text-slate-50 truncate">{ru ? r.nameRu : r.nameEn}</h4>
                <span className="text-xs font-mono text-amber-300 tabular-nums shrink-0">
                  #{idx + 1} · {r.points} {ru ? 'очк.' : 'pts'}
                </span>
              </div>
              <div className="text-[11px] font-mono text-cyan-200/80">
                {ru ? r.vehicleRu : r.vehicleEn} · {ru ? r.factionRu : r.factionEn}
              </div>
              <p className="text-xs text-slate-300 leading-snug">{ru ? r.styleRu : r.styleEn}</p>
              <div className="text-[11px] font-mono text-slate-400 pt-1">
                {ru ? 'Мутации:' : 'Traits:'}{' '}
                <span className="text-[#7FD9A6]">
                  {r.traits.length > 0
                    ? r.traits.map((t) => (ru ? MUTATIONS[t].nameRu : MUTATIONS[t].nameEn)).join(' · ')
                    : ru ? 'Базовая конфигурация' : 'Stock hull'}
                </span>
                {' · '}
                {ru ? `Стадия роста ${r.growthStage}/3` : `Growth ${r.growthStage}/3`}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export const AtlasTab: React.FC<{ save: SaveState }> = ({ save }) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const [biome, setBiome] = useState<BiomeId>('crystal');
  const [category, setCategory] = useState<AtlasCategory | 'all'>('all');

  const allEntries = useMemo(() => buildAtlasEntries(save), [save]);
  const filtered = useMemo(
    () => allEntries.filter((e) => e.biome === biome && (category === 'all' || e.category === category)),
    [allEntries, biome, category],
  );

  const stateLabel: Record<AtlasStudyState, { ru: string; en: string; cls: string }> = {
    unknown: { ru: 'Неизвестен', en: 'Unknown', cls: 'text-slate-500' },
    discovered: { ru: 'Обнаружен', en: 'Discovered', cls: 'text-amber-300' },
    studied: { ru: 'Изучен', en: 'Studied', cls: 'text-cyan-300' },
    mastered: { ru: 'Изучен полностью', en: 'Fully Studied', cls: 'text-[#7FD9A6]' },
  };

  const cats: Array<{ id: AtlasCategory | 'all'; ru: string; en: string }> = [
    { id: 'all', ru: 'Все', en: 'All' },
    { id: 'biomes', ru: 'Биомы', en: 'Biomes' },
    { id: 'flora', ru: 'Флора', en: 'Flora' },
    { id: 'fauna', ru: 'Фауна', en: 'Fauna' },
    { id: 'objects', ru: 'Неживые объекты', en: 'Objects' },
    { id: 'anomalies', ru: 'Аномалии', en: 'Anomalies' },
    { id: 'threats', ru: 'Угрозы', en: 'Threats' },
  ];

  const biomes: BiomeId[] = ['crystal', 'canyon', 'spore', 'storm', 'needle', 'epicenter'];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
        {biomes.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBiome(b)}
            className={`px-3 py-1.5 text-xs font-mono border whitespace-nowrap cursor-pointer ${
              biome === b
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                : 'border-slate-700 bg-[#0b1019] text-slate-400 hover:text-slate-100'
            }`}
          >
            {ru ? BIOME_LABELS[b].ru : BIOME_LABELS[b].en}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`px-2.5 py-1 text-[11px] font-mono border whitespace-nowrap cursor-pointer ${
              category === c.id
                ? 'border-amber-400/70 text-amber-200 bg-[#1e170c]'
                : 'border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {ru ? c.ru : c.en}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {filtered.map((item) => {
          const st = stateLabel[item.state];
          return (
            <div key={item.id} className="p-3 border border-slate-800 bg-[#0b1019] space-y-1">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-display font-bold text-slate-100">
                  {item.state === 'unknown' ? (ru ? 'Неисследованный объект' : 'Uncharted Entry') : ru ? item.nameRu : item.nameEn}
                </span>
                <BookOpen className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </div>
              <div className="text-[11px] text-slate-400">{ru ? item.noteRu : item.noteEn}</div>
              <div className={`text-[10px] font-mono ${st.cls}`}>{ru ? st.ru : st.en}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ChronicleTab: React.FC<{ save: SaveState }> = ({ save }) => {
  const ru = save.language === 'ru' || save.language === 'uk';
  const [cat, setCat] = useState<ChronicleCategory | 'all'>('all');
  const entries = (save.chronicle ?? []).filter((e) => cat === 'all' || e.category === cat);

  const tabs: Array<{ id: ChronicleCategory | 'all'; ru: string; en: string }> = [
    { id: 'all', ru: 'Вся хроника', en: 'All' },
    { id: 'racing', ru: 'Гоночная хроника', en: 'Racing Log' },
    { id: 'research', ru: 'Исследовательская хроника', en: 'Research Log' },
    { id: 'story', ru: 'Сюжетная хроника', en: 'Story Log' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setCat(t.id)}
            className={`px-3 py-1.5 text-xs font-mono border whitespace-nowrap cursor-pointer ${
              cat === t.id
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                : 'border-slate-700 bg-[#0b1019] text-slate-400 hover:text-slate-100'
            }`}
          >
            {ru ? t.ru : t.en}
          </button>
        ))}
      </div>

      {entries.length === 0 ? (
        <div className="p-6 border border-slate-800 bg-[#0b1019] text-center space-y-2">
          <ScrollText className="w-6 h-6 text-slate-500 mx-auto" />
          <p className="text-xs text-slate-400 font-mono">
            {ru
              ? 'Хроника сезона пока пуста. Завершите первый заезд, чтобы зафиксировать события.'
              : 'The season chronicle is empty. Finish your first stage to record events.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry) => (
            <div key={entry.id} className="p-3 border border-slate-800 bg-[#0b1019] flex flex-wrap items-baseline justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-display font-bold text-slate-100">
                  {ru ? entry.titleRu : entry.titleEn}
                </div>
                <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                  {ru ? entry.detailRu : entry.detailEn}
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-500 tabular-nums shrink-0">
                {new Date(entry.timestamp).toLocaleTimeString(ru ? 'ru-RU' : 'en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
