import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ProceduralTextureSet } from './textures';

import type { MutationId } from '../types';
export type Point = [number, number, number];
// A curved, fluted spindle. Parallel transport along the spline avoids a twist at inflections.
export function spine(points: Point[], width: number, thickness = 1, end = 0.007, segments = 12, radial = 8) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  const g = new T.TubeGeometry(curve, segments, 1, radial, false);
  const a = g.attributes.position,
    p = new T.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, p);
    const r = width * (end * t + (0.68 + 0.48 * Math.sin(Math.PI * t)) * (1 - t ** 1.35));
    for (let k = 0; k <= radial; k++) {
      const angle = (2 * Math.PI * k) / radial;
      const n = g.normals[i],
        b = g.binormals[i];
      const u = -Math.cos(angle) * r,
        v = Math.sin(angle) * r * thickness * (1 + 0.12 * Math.cos(angle * 3));
      a.setXYZ(
        i * (radial + 1) + k,
        p.x + n.x * u + b.x * v,
        p.y + n.y * u + b.y * v,
        p.z + n.z * u + b.z * v,
      );
    }
  }
  // Close both sockets. The duplicated UV seam has the same geometric position.
  const idx=Array.from(g.index!.array), tail=segments*(radial+1);
  for(let k=1;k<radial-1;k++) idx.push(0,k,k+1,tail,tail+k+1,tail+k);
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
export function fuse(parts: T.BufferGeometry[]) {
  const geo = mergeGeometries(parts, false)!;
  for (const part of parts) part.dispose();
  return geo;
}
// Bake differential wear into chassis vertices before batching, not per frame.
function patina(g:T.BufferGeometry,hex:number,dust=0){
  const p=g.attributes.position, colors=new Float32Array(p.count*3);
  const base=new T.Color(hex), sand=new T.Color(0xad8863), c=new T.Color();
  for(let i=0;i<p.count;i++){
    const grit=.5+.5*Math.sin(p.getX(i)*32+p.getY(i)*73+p.getZ(i)*29);
    c.copy(base).lerp(sand,dust*grit).multiplyScalar(.85+.21*grit).toArray(colors,3*i);
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3));
  return g;
}
function turned(profile:number[][],segments=40,start=0,arc=Math.PI*2){
  return new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments,start,arc);
}
function tractionAssembly(plates:T.BufferGeometry[],veins:T.BufferGeometry[],x:number,z:number){
  const side=Math.sign(x), y=0; x=0;
  const fit=(g:T.BufferGeometry,shade:number,dust=0)=>plates.push(patina(g,shade,dust).rotateZ(-side*Math.PI/2).translate(x,y,z));
  // Closed carcass cross section: bead, sidewall ridges, chamfered shoulders and dual contact bands.
  fit(turned([[1.01,-.3],[1.24,-.46],[1.54,-.44],[1.72,-.34],[1.76,-.08],[1.7,0],[1.76,.08],[1.72,.34],[1.54,.44],[1.45,.46],[1.41,.42],[1.36,.46],[1.22,.47],[1.03,.32],[1.01,-.3]]),0x242625,.074);
  for(let i=0;i<28;i++)for(const row of [-1,1]){
    const lug=turned([[1.68,.025],[1.855,.06],[1.82,.32],[1.65,.445],[1.55,.39],[1.68,.025]],2,i*Math.PI/14,.134);
    const pos=lug.attributes.position;
    for(let j=0;j<pos.count;j++){
      const r=pos.getY(j)*.29, a=pos.getX(j), b=pos.getZ(j);
      pos.setXYZ(j,a*Math.cos(r)+b*Math.sin(r),pos.getY(j)*row,b*Math.cos(r)-a*Math.sin(r));
    }
    lug.computeVertexNormals();fit(lug,0x373836,.09+.055*Math.cos(i*43));
  }
  fit(turned([[.91,-.31],[1.1,-.36],[1.16,.34],[1.09,.43],[.98,.39],[.92,.29],[.91,-.31]]),0x645e53,.055);
  fit(turned([[0,-.67],[.49,-.61],[.61,.06],[.55,.39],[.39,.48],[.32,.64],[.23,.65],[.18,.56],[0,.56]],16),0x463e35);
  for(let i=0;i<9;i++){
    const angle=i*2*Math.PI/9;
    fit(spine([[0,.21,.32],[.09,.1,.76],[.33,.22,1.08]],.145,.68,.55,6,5).rotateY(angle),0x908674,.05);
    fit(new T.CylinderGeometry(.049,.066,.11,6).translate(0,.46,.425).rotateY(angle),0xaaa18a);
    veins.push(turned([[.62,.065],[.65,.065]],4,angle,.32).rotateZ(-side*Math.PI/2).translate(x,y,z));
  }

}

// Shoulder offset, fore-aft root, rake, sweep, span, lobe thickness, articulation count
const forms = [
  [0.81, -0.7, 1.42, 2.98, 0.63, 0.32, 3],
  [1.03, -1.8, 0.35, 2.9, 0.37, 0.42, 3],
  [0.57, 2.4, 0.37, 3.9, 0.28, 0.155, 4],
  [1.21, -1.5, -0.37, 3.45, 0.98, 0.19, 4],
  [1.12, 0.45, 0.76, 3.2, 1.84, 0.22, 2],
  [0.92, 1.18, 0.36, 2.65, 1.22, 0.39, 5],
  [0.69, 0.1, 0.65, 2.25, 0.52, 0.53, 4],
  [1.17, -0.2, -0.04, 1.94, 2.08, 0.44, 3],
  [0.67, 0.64, 1.11, 2.34, 0.58, 0.12, 5],
];
export type OrganCache=Map<string,[T.BufferGeometry,T.BufferGeometry]>;
export function growOrgans(parent: T.Group, W: number, L: number, textures: ProceduralTextureSet,cache?:OrganCache) {
  const chitin = new T.MeshPhysicalMaterial({
    color: 0x65534b,
    emissive: 0x44372f,
    emissiveIntensity: .19,
    metalness: 0.46,
    roughness: 0.52,
    clearcoat: 0.4,
    iridescence:.25,
    clearcoatRoughness: 0.39,
    bumpMap: textures.organicGrainBump,
    bumpScale: 0.052,
    roughnessMap: textures.organicFiberRoughness,
    side: T.DoubleSide,
  });
  const vein = new T.MeshStandardMaterial({
    color: 0x243832,
    emissive: 0x7fd9a6,
    emissiveIntensity: .72,
    roughness: 0.45,
  });
  let armor:T.MeshStandardMaterial|undefined;
  function mount(group:T.Group,key:string,pair:[T.BufferGeometry,T.BufferGeometry]) {
    if(cache && !cache.has(key)){
      pair[0].userData.sharedPool=pair[1].userData.sharedPool=true;
      cache.set(key,pair);
    }
    if(pair[0].hasAttribute('color')) armor ??= new T.MeshStandardMaterial({
      vertexColors:true,metalness:.59,roughness:.78,normalMap:textures.hullNormal,
      normalScale:new T.Vector2(.48,.48),roughnessMap:textures.hullMicroScratchRoughness,side:T.DoubleSide,
    });
    const shell=new T.Mesh(pair[0],pair[0].hasAttribute('color')?armor!:chitin);
    shell.castShadow=shell.receiveShadow=true;
    group.add(shell,new T.Mesh(pair[1],vein));
    group.visible=false;
    parent.add(group);
    return group;
  }
  const groups = forms.map(([x, z, rake, length, span, radius, count], index) => {
    const group = new T.Group(),
      shell: T.BufferGeometry[] = [],
      seams: T.BufferGeometry[] = [];
    const key=`${W}:${L}:${index}`;
    const cached=cache?.get(key);
    if(cached)return mount(group,key,cached);
    for (const sign of [-1, 1])
      for (let j = 0; j < count; j++) {
        const q = j / count,
          w = radius * (1 - q * 0.42),
          root = W * Math.min(x, z>1 ? .46 : .79) + q * .08;
        const point = (t: number, offset = 0): Point => [
          sign * (root + span * 1.32 * t * (1 - q * 0.65) + 0.12 * Math.sin(t * Math.PI * 2)),
          0.78 +
            offset +
            (0.28 + q * 0.07) * Math.sin(t * Math.PI) +
            rake * 1.12 * t * t * (1 - q * 0.72) +
            0.035 * j,
          z - q * 1.54 - length * t * (1 - q * 0.43),
        ];
        shell.push(spine([point(0), point(0.28), point(0.65), point(1)], w, index === 3 ? 0.89 : 0.66));
        // Nested scutes and exposed vascular seams at the flex joints.
        shell.push(spine([point(0), point(0.24, 0.065), point(0.54, 0.15)], w * 1.16, 0.78));
        seams.push(
          spine(
            [
              point(0.09, w * 0.65),
              point(0.26, w + 0.06),
              point(0.46, w * 0.64 + 0.08),
              point(0.72, w * 0.32),
            ],
            0.057,
            0.86,
          ),
        );
      }
    // Tapered collars sunk into the shoulder, not free-floating nose rails.
    for(const side of [-1,1]) {
      const root=side*W;
      const band=.51+index*.034;
      shell.push(spine([[root*.19,.72,L*.84],[root*.38,.94,L*.53],[root*band,1,.15],[root*band,1.03,-L*.53],[root*.38,.85,-L*.87]],.17,.87,.14,22));
      seams.push(spine([[root*.25,.79,L*.73],[root*.39,1.04,L*.5],[root*band,1.14,.15],[root*band,1.11,-L*.55],[root*.38,.9,-L*.83]],.048,1,.03,22));
      const x0 = side*W*Math.min(x,z>1?.46:.79);
      for(let k=0;k<3;k++){
        const a=z-k*.47;
        shell.push(spine([[x0*.64,.69,a+.33],[x0,.92,a],[x0*1.09,1.05,a-.42],[x0,.86,a-.85]],.32-k*.025,.83));
      }
    }
    // The rig contract uses two world units per organ-space unit.
    return mount(group,key,[fuse(shell).scale(.5,.5,.5),fuse(seams).scale(.5,.5,.5)]);
  });

  const crowns = {} as Record<MutationId,T.Group>;
  for (const id of crownIds) {
    const [base,z,reach,rise,sweep,girth,n]=crownForms[id];
    const plates:T.BufferGeometry[]=[], veins:T.BufferGeometry[]=[];
    const group=new T.Group();
    group.name=id;
    group.visible=false;
    group.position.set(0,.86,z*L);
    const key=`${W}:${L}:${id}`;
    const chassis=['sticky_core','grav_inversion','steering_spasm','self_repair','metal_whisper','panel_molt'].includes(id);
    if(chassis)group.position.set(0,0,0);
    const cached=cache?.get(key);
    if(cached){crowns[id]=mount(group,key,cached);continue;}
    if(chassis){
      // Broad structural phenotypes use the same pooled two-material draw path.
      const hoop=(r:number,t:number)=>new T.TorusGeometry(r,t,8,40);
      const ellipsoid=(x:number,y:number,z:number)=>new T.SphereGeometry(1,28,16).scale(x,y,z);
      if(id==='grav_inversion'){
        plates.push(ellipsoid(5.1,.72,4.55).translate(0,.78,0));
        for(let i=0;i<18;i++){
          const angle=i*Math.PI/9;
          plates.push(patina(turned([[2.3,.61],[3.72,.58],[5.14,.19],[5.22,.02],[4.86,-.21],[3.2,-.47],[2.3,.61]],5,angle,.325).scale(1,1,.89).translate(0,.78,0),i%3?0x564d42:0x817666,.05));
          veins.push(turned([[4.96,.2],[5.1,.17]],4,angle+.02,.19).scale(1,1,.89).translate(0,.8,0));
        }
      }else if(id==='self_repair'){
        plates.push(ellipsoid(2.69,2.35,2.83).translate(0,1.57,0));
        for(let i=-3;i<=3;i++){
          const r=2.76*Math.sqrt(1-i*i*.064);
          plates.push(hoop(r,.16).scale(1,.88,1).translate(0,1.57,i*.71));
          for(let j=0;j<10;j++){
            const angle=j*Math.PI/5+i*.18;
            plates.push(patina(turned([[r,-.22],[r+.15,-.17],[r+.21,.09],[r+.08,.21],[r,-.22]],5,angle,.54).rotateX(Math.PI/2).scale(1,.88,1).translate(0,1.57,i*.71),0x514a43,.06));
            veins.push(new T.TorusGeometry(r+.15,.026,4,6,.28).rotateZ(angle+.08).scale(1,.88,1).translate(0,1.57,i*.71+.12));
          }
        }
      }else for(const side of [-1,1]){
        const x=side*(W+1);
        if(id==='sticky_core'){
          for(const end of [-1,1]){
            const a=L*.56*end;
            const z=a,y=1.02;
  for(const k of [-1,1])plates.push(spine([[x*.25,.69,z+k*.94],[x*.59,1.42,z+k*.5],[x-side*.32,y,z]],.245,.84,.7));
  plates.push(spine([[x*.4,.7,z],[x*.66,2.14,z-.4],[x*.86,2.98,z-.5],[x,2.94,z+.72]],.32,.56,.04));
            veins.push(spine([[x*.31,.75,z],[x*.52,1.2,z],[x*.87,1.1,z]],.065));
          }
        }else if(id==='steering_spasm'){
          const ski:Point[]=[[x,.27,-L-1.8],[x,-.51,-L*.64],[x,-.48,L*.69],[x*.87,.26,L+1.15],[x*.77,1.66,L+2]];
          plates.push(spine(ski,.48,.72,.03,32));veins.push(spine(ski,.069,1,.1,32).translate(.44*side,0,0));
          plates.push(patina(spine(ski,.26,.5,.08,28).translate(0,-.26,0),0x978974,.15));
          for(const a of [-2,2])plates.push(spine([[0,1,a],[x*.88,1,a],[x,-.4,a-.67]],.27,1,.61));
        }else if(id==='metal_whisper'){
          if(side>0)for(const a of [-1,-3,-4.8])plates.push(spine([[-x,2.8,a],[-x,.4,a],[0,.16,a],[x,.4,a],[x,2.8,a]],.21,1,.7,24));
          for(const h of [.43,1.45,2.56])plates.push(spine([[x,h,-5.2],[x,h,-2],[x*.5,.76,2]],.2,1,.35));
          veins.push(spine([[x,2.72,-5],[x,2.73,-2],[x*.5,.91,2]],.07));
          plates.push(ellipsoid(.86,.93,1.92).translate(x*.58,1.44,-2.83));
        }else{
          const rail:Point[]=[[side*.5,1,2.64],[side*1.52,1.41,1],[side*1.72,2.6,-1],[side*1.32,2.97,-2.2],[side*.8,.44,-4]];
          plates.push(spine(rail,.36,.85,.32,24));veins.push(spine(rail,.062).translate(side*.32,0,0));
          plates.push(spine([[side*W,.4,1],[x,1.33,-1],[x*1.45,2.22,-3.4]],.68,.39));
        }
      }
    }else for(const side of [-1,1]) for(let i=0;i<n;i++) {
      const q=i/n, w=girth*(1-q*.45);
      const at=(t:number,edge=0):Point=>[
        side*(base*W+reach*t*(1-q*.48)+Math.sin(t*Math.PI)*.34),
        -.12+rise*t*(1-q*.42)+Math.sin(t*Math.PI)*(.22+w*.68)+edge,
        -i*.49-sweep*t*t*(1-q*.31)];
      // A folded, closed membrane with an arched trailing edge. The dorsal
      // rib and its tributaries are part of the same two draw calls.
      if(i===0 && (id==='sail_fins'||id==='grav_inversion'||id==='holo_decoy'||id==='panel_molt')) {
        const web=new T.SphereGeometry(1,18,18);
        const pos=web.attributes.position;
        const dist=id==='sail_fins'?2.85:1.98;
        const skin=(t:number,f:number):Point=>{
          const [x,y,z]=at(t);
          return [x-side*f*reach*t*.52,y-f*rise*t*.67+.08*Math.sin(f*16)*Math.sin(t*Math.PI),z-f*dist*(1-t*.65)];
        };
        for(let v=0;v<pos.count;v++){
          const t=(pos.getY(v)+1)*.5;
          const f=(pos.getZ(v)+1)*.5;
          const [x,y,z]=skin(t,f);
          pos.setXYZ(v,x+pos.getX(v)*.095,y,z);
        }
        web.computeVertexNormals();
        plates.push(web);
        for(let j=1;j<5;j++) {
          const t=.15*j;
          veins.push(spine([skin(t,.02),skin(t+.09,.36),skin(t+.14,.69),skin(t+.18,.96)],.047,.97));
        }
      }
      plates.push(spine([at(0),at(.23),at(.64),at(1)],w,.84,.012,14,id==='short_circuit'?4:9));
      veins.push(spine([at(.05,w*.72),at(.28,w*.94),at(.55,w*.66),at(.86,w*.16)],.075,.96,.04));
      plates.push(spine([at(0),at(.14,.08),at(.34,.08)],w*1.21,.97));
    }
    if(chassis){
      if(id==='panel_molt'||id==='steering_spasm'||id==='metal_whisper'){
        for(const side of [-1,1])for(let i=0;i<4;i++){
          const x=side*(W+1), a=-1.1-i*.85;
          const root:Point=id==='panel_molt'?[side*1.6,2.45,-1-i*.19]:id==='metal_whisper'?[x,2.59,a]:[x,-.44,-2+i*1.22];
          const [u,h,v]=root;
          plates.push(patina(turned([[.09,-.24],[.27,-.16],[.29,.08],[.21,.19],[.09,.19],[.09,-.24]],10).rotateZ(Math.PI/2).translate(u,h,v),0x92806b,.08));
          plates.push(spine([root,[u*.83,h*.72+.35,v-.24],[u*.46,.67,v-.83]],.14,.75,.42));
        }
      }
      for(const plate of plates)if(!plate.hasAttribute('color'))patina(plate,0x493d35,.052);
    }
    crowns[id]=mount(group,key,[fuse(plates),fuse(veins)]);
  }
  // The hubs and tires spin as a unit; suspension stays on the chassis.
  const wheels:T.Group[]=[];
  for(const side of [-1,1]){
    const key=`running-gear:${side}`;
    let pair=cache?.get(key);
    if(!pair){
      const rubber:T.BufferGeometry[]=[],inlays:T.BufferGeometry[]=[];
      tractionAssembly(rubber,inlays,side,0);
      pair=[fuse(rubber),fuse(inlays)];
    }
    for(const id of ['sticky_core','metal_whisper'] as const)for(const end of [-1,1]){
      const wheel=mount(new T.Group(),key,pair);
      crowns[id].add(wheel);wheel.visible=true;
      const scale=id==='sticky_core'?1:.71;
      wheel.position.set(side*(W+1),1.85*scale-.85,id==='sticky_core'?end*L*.56:-2+end*2.17);
      wheel.scale.setScalar(scale);wheels.push(wheel);
    }
  }
  return {groups,crowns,wheels};
}

// Root half-track, longitudinal socket, outward span, rise, sweep, thickness, ribs.
const crownForms:Record<MutationId,number[]> = {
  sail_fins:[.62,-.14,.88,2.84,2.25,.54,3],
  acid_exhaust:[.74,-.53,1.26,.79,3.43,.69,2],
  synapse:[.46,.36,1.61,1.86,-1.27,.23,4],
  sticky_core:[.81,-.27,1.94,.25,3.41,.27,5],
  holo_decoy:[.84,-.17,2.57,1.31,1.24,.44,2],
  chromophore:[.7,.04,2.06,.92,-.95,.51,4],
  self_repair:[.64,.15,.72,.65,2.55,.8,4],
  grav_inversion:[.83,-.21,2.24,1.85,.21,.55,2],
  metal_whisper:[.41,.25,.49,2.18,-1.36,.22,3],
  panel_molt:[.81,-.29,1.88,.73,1.72,.52,4],
  core_overheat:[.31,-.46,.53,1.48,2.2,.53,2],
  steering_spasm:[.71,.13,2.08,.32,-1.97,.39,2],
  short_circuit:[.56,-.33,1.09,1.97,1.24,.43,4],
};
export const crownIds=Object.keys(crownForms) as MutationId[];
