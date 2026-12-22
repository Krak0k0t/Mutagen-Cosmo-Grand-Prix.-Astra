import {memo,useMemo} from 'react';
import {Activity, Radiation} from 'lucide-react';
import {computeStageObstacleSeed,generateRadiationPatches,getOrGenerateStageRouteBlueprint} from '../game/rules';
import {getPlanetaryLegMeta} from '../game/data/planetaryRoutes';
import {pickLoc} from '../game/data/i18n';
import type {BiomeId,LanguageCode} from '../game/types';

export interface RouteInput {stageNumber:number;season:number;biome:BiomeId;intensity:number;closed:boolean}
export function useRouteProfile(input?:RouteInput){
  const {stageNumber,season,biome,intensity,closed}=input??{};
  return useMemo(()=>{
    if(stageNumber===undefined||season===undefined||biome===undefined||intensity===undefined||closed===undefined)return null;
    const seed=computeStageObstacleSeed(stageNumber,season);
    const route=getOrGenerateStageRouteBlueprint(seed,biome,stageNumber,season);
    const pts=route.sampledPoints;
    const distance=(i:number)=>route.cumulativeMeters[i]/route.totalMeters;
    const risk=Array<number>(28).fill(0);
    const patches=generateRadiationPatches(pts,seed,intensity,closed,[...route.landmarks,...route.horizonSilhouettes],[...route.ravines,...route.deepRavines]);
    for(const patch of patches){
      const i=Math.min(pts.length-1,Math.floor(patch.t*(closed?pts.length:pts.length-1)));
      risk[Math.min(27,Math.floor(distance(i)*28))]+=1/(1+Math.abs(patch.lateralOffset)/12);
    }
    const peaks=risk.map((weight,i)=>({weight,i})).sort((a,b)=>b.weight-a.weight).slice(0,3);
    const samples=Array.from({length:161},(_,n)=>Math.round((pts.length-1)*n/160));
    const heights=samples.map(i=>pts[i].y);
    const low=Math.floor(Math.min(...heights)),high=Math.max(low+1,Math.ceil(Math.max(...heights)));
    const y=(h:number)=>176-128*(h-low)/(high-low);
    const path=samples.map((i,n)=>`${n?'L':'M'}${(52+550*distance(i)).toFixed(1)} ${y(heights[n]).toFixed(1)}`).join(' ');
    return {distanceKm:closed?Math.round(route.totalMeters/1000):getPlanetaryLegMeta(stageNumber,biome).distanceKm,path,low,high,peaks,start:y(heights[0]),end:y(heights[160])};
  },[stageNumber,season,biome,intensity,closed]);
 }
export const RouteProfile=memo(function RouteProfile({stageNumber,biome,language,graph}:{stageNumber:number;biome:BiomeId;language:LanguageCode;graph:NonNullable<ReturnType<typeof useRouteProfile>>}){
  const leg=getPlanetaryLegMeta(stageNumber,biome);
  const ru=language==='ru';
  return <section className="profile">
    <div className="readout"><Activity size={17}/> ARCH-9 &nbsp; / &nbsp; {ru?'Профиль маршрута':'Planetary route arc'}</div>
    <div className="terminals"><b>{pickLoc(language,leg.originEn,leg.originRu)}</b><i/><b>{pickLoc(language,leg.destEn,leg.destRu)}</b></div>
    <svg viewBox="0 0 630 226" className="w-full" role="img" aria-label={ru?'Профиль высот':'Route elevation'}>
      <defs><linearGradient id="terrainFill" x2="0" y2="1"><stop stopColor="#7fd9a6" stopOpacity=".46"/><stop offset="1" stopColor="#7fd9a6" stopOpacity=".03"/></linearGradient><pattern id="riskZone" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path stroke="#ff9857" strokeOpacity=".55" strokeWidth="2" d="M0 0V6"/></pattern></defs>
      {[0,.25,.5,.75,1].map(t=><g key={t} fill="#bccbc6" fontSize="13"><path d={`M52 ${48+t*128}h550 M${52+t*550} 35V188`} stroke="#b0dcca" opacity=".24" strokeDasharray="3 4"/><text x="42" y={52+t*128} textAnchor="end">{Math.round(graph.high-(graph.high-graph.low)*t)}m</text><text x={52+t*550} y="211" textAnchor="middle">{+(t*graph.distanceKm).toFixed(1)} km</text></g>)}
      {graph.peaks.map(({i})=><g key={i} transform={`translate(${52+i*550/28} 0)`}><rect y="35" width="19" height="153" fill="url(#riskZone)"/><path d="M4 27h11l-5.5 6Z" fill="#ff995e"/></g>)}
      <path d={graph.path+' L602 188 H52Z'} fill="url(#terrainFill)"/><path d={graph.path} fill="none" stroke="#8bf8c2" strokeWidth="2.5" strokeLinejoin="round"/>
      {[0,1].map(t=><g key={t} fill="#edfff6"><circle cx={52+t*550} cy={t?graph.end:graph.start} r="5" stroke="#74eeb6" strokeWidth="3" fill="#081913"/><text x={52+t*550} y="18" fontWeight="bold" fontSize="14" textAnchor={t?'end':'start'}>{t?(ru?'ФИНИШ':'FINISH'):(ru?'СТАРТ':'START')}</text></g>)}
    </svg>
    <div className="readout risk"><Radiation size={16}/>{ru?'Пики радиации':'Radiation peaks'}</div>
    <p>{pickLoc(language,leg.standardEn,leg.standardRu)}</p>
  </section>;
});
