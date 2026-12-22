import React from 'react';
import { Maximize2, Minimize2, ArrowLeft, Radio, Crosshair, Check, ChevronsRight } from 'lucide-react';
import { CHARACTERS } from '../game/data/characters';
import { pickLoc, type UiStrings } from '../game/data/i18n';
import { SPONSOR_CONTRACTS } from '../game/rules';
import type {
  BiomeId,
  DialogueLine,
  LanguageCode,
  SponsorId,
  StageChoiceOption,
  StoryFlags,
} from '../game/types';
import { RouteProfile, useRouteProfile } from './RouteProfile';
import { RacePortrait } from './RacePortrait';

interface DialogueOverlayProps {
  title: string;
  subtitle: string;
  lines: DialogueLine[];
  language: LanguageCode;
  flags: StoryFlags;
  strings: UiStrings;
  isFullscreen: boolean;
  isMobile?: boolean;
  routeContext?: {
    stageNumber: number;
    season:number;
    intensity:number;
    closed:boolean;
    biome: BiomeId;
    unlockedChapters: string[];
    completedChapters: string[];
  };
  choicePrompt?: string;
  choiceOptions?: StageChoiceOption[];
  selectedChoiceId?: string | null;
  activeSponsor?: SponsorId | null;
  onSelectSponsor?: (id: SponsorId | null) => void;
  primaryActionLabel: string;
  onSelectChoice?: (opt: StageChoiceOption) => void;
  onPrimaryAction: () => void;
  onBack?: () => void;
  onToggleFullscreen: () => void;
}

export const DialogueOverlay: React.FC<DialogueOverlayProps> = ({
  title,
  subtitle,
  lines,
  language,
  flags,
  strings,
  isFullscreen,
  isMobile = false,
  routeContext,
  choicePrompt,
  choiceOptions,
  selectedChoiceId,
  activeSponsor,
  onSelectSponsor,
  primaryActionLabel,
  onSelectChoice,
  onPrimaryAction,
  onBack,
  onToggleFullscreen,
}) => {
  const visibleLines = lines.filter((l) => {
    if (l.condition === 'sold') return flags.sold === true;
    if (l.condition === 'not_sold') return flags.sold !== true;
    if (l.condition === 'collider') return flags.collider === true;
    if (l.condition === 'not_collider') return flags.collider !== true;
    return true;
  });

  const needsChoice = Boolean(choiceOptions && choiceOptions.length > 0 && !selectedChoiceId);

  const ru=language==='ru';
  const graph=useRouteProfile(routeContext);
  return (
    <div className={`tactical fixed inset-0 z-20 ${routeContext?'brief':'story'}`}>
      <div className="console">
        <header>
          <div><div className="readout">{graph?subtitle.replace('{distance}',String(graph.distanceKm)):subtitle}</div><h2>{title}</h2></div>
          {!isMobile && <button type="button" onClick={onToggleFullscreen} aria-label={isFullscreen?strings.exitFullscreen:strings.fullscreen}>
            {isFullscreen?<Minimize2/>:<Maximize2/>}
          </button>}
        </header>
        <div className="flux-scroll mission">
          {routeContext && graph && <RouteProfile graph={graph} {...routeContext} language={language}/>}
          <div className="comms">
            <div className="readout"><Radio size={17}/>{ru?'Бортовая связь':'Comms link'}<i/><span aria-hidden className="signal-wave">{Array.from({length:24},(_,n)=><b key={n} style={{height:4+Math.abs(Math.sin(n*2.1))*13,animationDelay:`${-n*.17}s`}}/>)}</span> ARC–09</div>
            {visibleLines.map((line,idx)=>{
              const char=CHARACTERS[line.speaker];
              const tint=line.speaker==='call'?'#ffb373':line.speaker==='taka'?'#7fd9a6':char.accentColor;
              return <article key={idx} style={{color:tint,animationDelay:`${Math.min(idx,5)*.095}s`}}>
                <RacePortrait characterId={line.speaker} size={isMobile?36:46}/>
                <div><div className="speaker"><strong>{pickLoc(language,char.nameEn,char.nameRu)}</strong>
                  <span>{pickLoc(language,char.factionEn,char.factionRu)}</span>
                  <small>CH.{String(idx+1).padStart(2,'0')}</small></div>
                  <p>{pickLoc(language,line.textEn,line.textRu)}</p>
                </div>
              </article>;
            })}
          {/* Narrative Decision Block */}
          {choiceOptions && choiceOptions.length > 0 && (
            <div className="pt-2.5 border-t border-amber-500/25 space-y-2">
              {choicePrompt && (
                <p className="text-xs sm:text-sm font-display text-amber-200">{choicePrompt}</p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {choiceOptions.map((opt) => {
                  const chosen = selectedChoiceId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectChoice?.(opt)}
                      className={`text-left rounded-md border transition-colors ${
                        isMobile ? 'p-2.5' : 'p-3.5'
                      } ${
                        chosen
                          ? 'bg-amber-900/50 border-amber-300 text-amber-50'
                          : 'bg-[#141a29] border-amber-500/30 hover:border-amber-400 text-amber-100'
                      }`}
                    >
                      <div className="font-display text-xs sm:text-sm font-bold">
                        {pickLoc(language, opt.labelEn, opt.labelRu)}
                      </div>
                      <div className="text-[11px] sm:text-xs text-amber-100/70 mt-0.5">
                        {pickLoc(language, opt.descEn, opt.descRu)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          </div>
          {onSelectSponsor && <section className="contracts">
            <div className="readout"><Crosshair size={17}/>{strings.sponsorContract}<i/>
              {activeSponsor && <button onClick={()=>onSelectSponsor(null)}>{ru?'Сбросить':'Clear'}</button>}
            </div>
            <div className="bids">
                {(['league', 'nomads', 'artisan'] as SponsorId[]).map((sid) => {
                  const sp = SPONSOR_CONTRACTS[sid];
                  const selected = activeSponsor === sid;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onSelectSponsor(selected ? null : sid)}
                      aria-pressed={selected}
                    >
                      <div className="bid-title"><span>{selected?<Check size={16}/>:null}</span>{pickLoc(language,sp.factionEn,sp.factionRu)}</div>
                      <b>{pickLoc(language,sp.titleEn,sp.titleRu)}</b>
                      <p>{pickLoc(language,sp.descEn,sp.descRu).split(' (+')[0]}</p>
                      <strong>+{sp.bonusFluxite} ◆ <small>+{sp.bonusReputation} {ru?'Реп':'Rep'}</small></strong>
                    </button>
                  );
                })}
              </div>
            </section>}
        </div>

        {/* Footer Actions */}
        <footer>
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="retreat"
            >
              <ArrowLeft size={17}/>{strings.back}
            </button>
          ) : (
            <div />
          )}
          <button
            type="button"
            data-start="true"
            disabled={needsChoice}
            onClick={onPrimaryAction}
            className="ignite"
          >
            <span>{primaryActionLabel}</span>
            <ChevronsRight/>
          </button>
        </footer>
      </div>
    </div>
  );
};
