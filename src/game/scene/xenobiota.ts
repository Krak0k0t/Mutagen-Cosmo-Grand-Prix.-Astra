import * as T from 'three';
import { spine, fuse, type Point } from './chitin';
import type { SharedProceduralTextures } from './textures';

type Node = { x: number; z: number };
type Tick = (time: number, distance: number, x: number, y: number, z: number) => number;
const tau = 2 * Math.PI;
const { sin, cos } = Math;

// All stage-local geometry and materials belong to this colony. Texture maps are borrowed.
export class Xenobiota {
  private ground:(x:number,z:number)=>number;
  private previous=0;
  private clock={value:0};
  private root = new T.Group();
  private creatures: { group: T.Group; tick: Tick; phase: number }[] = [];
  private geometry = new Map<string, T.BufferGeometry>();
  private materials = new Set<T.Material>();
  constructor(
    scene: T.Scene,
    route: Node[],
    height: (x: number, z: number) => number,
    maps: SharedProceduralTextures,
    specimen?: number,
    molt = false,
  ) {
    this.ground=height;
    const shape = (name: string, build: () => T.BufferGeometry) => {
      if (!this.geometry.has(name)) this.geometry.set(name, build());
      return this.geometry.get(name)!;
    };
    const keep = <M extends T.Material>(m: M) => {
      this.materials.add(m);
      return m;
    };
    const shell = (color: number, metalness = 0.26) =>
      keep(
        new T.MeshStandardMaterial({
          color,
          metalness,
          roughness: 0.67,
          bumpMap: maps.organicGrainBump,
          bumpScale: 0.145,
          roughnessMap: maps.organicFiberRoughness,
          side: T.DoubleSide,
        }),
      );
    const bone = shell(0xa78466),
      black = shell(0x362e2b, 0.42),
      flesh = shell(0x78372c, 0.1);
    const light = keep(
      new T.MeshStandardMaterial({
        color: 0x2f413c,
        emissive: 0x7fd9a6,
        emissiveIntensity: 0.7,
        side: T.DoubleSide,
      }),
    );
    const hot = keep(
      new T.MeshStandardMaterial({
        color: 0x48130e,
        emissive: 0xe46b38,
        emissiveIntensity: 0.75,
        side: T.DoubleSide,
      }),
    );
    const film = keep(
      new T.MeshPhysicalMaterial({
        color: 0xb19e83,
        transparent: true,
        opacity: 0.53,
        depthWrite: false,
        side: T.DoubleSide,
        iridescence: 0.24,
        roughness: 0.42,
        bumpMap: maps.organicGrainBump,
        bumpScale: 0.08,
      }),
    );
    const mesh = (parent: T.Object3D, g: T.BufferGeometry, m: T.Material) => {
      const o = new T.Mesh(g, m);
      parent.add(o);
      o.castShadow = !m.transparent;
      o.receiveShadow = true;
      return o;
    };
    const batch = (parent: T.Group, g: T.BufferGeometry, m: T.Material, n: number, radius: number) => {
      const o = new T.InstancedMesh(g, m, n);
      o.instanceMatrix.setUsage(T.DynamicDrawUsage);
      o.boundingSphere = new T.Sphere(new T.Vector3(), radius);
      o.castShadow = true;
      o.receiveShadow = true;
      parent.add(o);
      return o;
    };
    const lathe = (profile: [number, number][]) =>
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        36,
      );
    const radial = (count: number, fn: (i: number) => T.BufferGeometry) =>
      fuse(Array.from({ length: count }, (_, i) => fn(i).rotateY((tau * i) / count)));
    const fang = () =>
      spine(
        [
          [0, 0, 0],
          [0.24, 0.8, 0],
          [0.13, 1.7, -0.25],
          [0, 3, -0.88],
        ],
        0.39,
        0.52,
      );
    const drift={value:0};
    const silk=keep(bone.clone());
    silk.color.setHex(0x89baac);
    silk.onBeforeCompile=shader=>{
      shader.uniforms.colonyTime=drift;
      shader.vertexShader='uniform float colonyTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        float flex=smoothstep(0.,13.,-position.y);
        transformed.xz+=flex*vec2(1.34*sin(colonyTime*1.56+position.y*.72+position.z),cos(colonyTime+position.y*.44+position.x));`);
    };
    this.clock=drift;
    const make = (kind: number, group: T.Group): Tick => {
      const d = new T.Object3D();
      if (kind === 0) {
        // Veil: contractile exumbrella, hemolymph meridians and drifting filaments
        const bell = mesh(
          group,
          shape('bell', () =>
            lathe([
              [0.01, 3],
              [1.5, 2.7],
              [3.4, 1.9],
              [4.2, 0.2],
              [4, -0.5],
              [3.6, 0.3],
              [0.1, 2.4],
            ]),
          ),
          film,
        );
        const pulse = keep(light.clone());
        mesh(
          bell,
          shape('meridians', () =>
            radial(23, (i) =>
              spine(
                [
                  [0, 3, 0],
                  [2.2, 2.5, 0.4],
                  [4, 0.9, 0.3],
                  [4.04, -0.72 - 0.24 * sin(i), 0],
                ],
                0.065,
                1,
                0.15,
              ),
            ),
          ),
          pulse,
        );
        mesh(
          bell,
          shape('heart', () =>
            lathe([
              [0.02, -2.8],
              [1.1, -0.35],
              [1.3, 0.65],
              [0.01, 2.45],
            ]),
          ),
          pulse,
        );
        const wisps = mesh(
          group,
          shape('threads', () =>
            radial(30, (i) => {
              const r = 1.44 + 2.35 * Math.abs(sin(i * 23));
              return spine(
                [
                  [r, 0.6, 0],
                  [r * 0.88, -2, 0.3],
                  [r * 0.72, -5, 0.6],
                  [r * 0.74, -8 + sin(i), -0.7],
                  [0.2, -12 + 3 * cos(i * 7), 1],
                ],
                0.115 + 0.05 * sin(i),
                0.8,
                0.05,
                20,
                5,
              );
            }),
          ),
          silk,
        );
        return (t) => {
          group.position.y = 18 + sin(t * 0.72) * 2;
          group.position.x = sin(t * 0.37) * 6;
          group.rotation.y = t * 0.1;
          const a = sin(t * 2.1);
          bell.scale.set(1 + 0.11 * a, 1 - 0.14 * a, 1 + 0.11 * a);
          wisps.scale.set(1+.1*a,1+.08*cos(t*2.1),1+.1*a);
          pulse.emissiveIntensity = 0.69 + 0.43 * a;
          wisps.rotation.z = 0.19 * sin(t * 0.94);
          wisps.rotation.x = 0.16 * cos(t);
          return 0;
        };
      }
      if (kind === 1) {
        // Rift centipede: paired legs driven with a traveling metachronal wave
        const n = 23;
        const plates = batch(
          group,
          shape('vertebra', () =>
            fuse([
              spine(
                [
                  [0, 0, 1.7],
                  [0, 0.5, 0],
                  [0, 0.1, -2.4],
                ],
                2.5,
                0.77,
                0.42,
              ),
              spine(
                [
                  [0, 0.65, 0.34],
                  [0, 2.9, 0.18],
                  [0.3, 4.6, -0.9],
                  [0, 5.36, -2.75],
                ],
                1.4,
                0.32,
              ),
              ...[-1, 1].map((s) =>
                spine(
                  [
                    [s, 0.45, 0.45],
                    [s * 2, 1, -0.13],
                    [s * 2.4, 2, -1.69],
                  ],
                  0.58,
                  0.47,
                ),
              ),
            ]),
          ),
          black,
          n,
          52,
        );
        const legs = batch(
          group,
          shape('legs', () =>
            fuse([spine(
              [
                [0, 0, 0],
                [1.4, 0.6, -0.4],
                [2.8, 1.7, -0.8],
                [3.9, -1.25, -0.04],
                [4.5, -2.55, 0.6],
              ],
              0.44,
              0.96,
              0.02,
              15,
            ),
            new T.SphereGeometry(.53,10,7).scale(1,.92,1.22).translate(2.8,1.7,-.8),
            spine([[2.7,1.74,-.8],[3.3,.63,-.53],[3.84,-1.18,-.04]],.44,.71),
            spine([[2.65,1.6,-.78],[2.85,2.14,-1],[3,2.42,-1.68]],.36),
            ]),
          ),
          bone,
          n * 2,
          52,
        );
        const ridges = batch(
          group,
          shape('crest', () =>
            spine(
              [
                [0.1, 1, 0.92],
                [0.15, 2.9, 1.04],
                [0.34, 4.6, -0.44],
                [0, 5.36, -2.75],
              ],
              0.21,
              0.62,
            ),
          ),
          hot,
          n,
          52,
        );
        group.userData.segments=plates.instanceMatrix.array;
        return (t) => {
          const a=group.parent!,strike=a.userData.strike??0;
          group.position.z = 5*sin(.45*t)+strike*10;
          const sn=sin(a.rotation.y),cs=cos(a.rotation.y);
          for (let j = 0; j < n; j++) {
            const phase = t * 1.72 - j * 0.42,
              x = 3.65 * sin(phase)+1.3*sin(phase*.58),
              y = 2.19 + 0.28 * cos(phase * 2),
              z = (n * 0.5 - j) * 2.85;
            const s = 0.41 + 0.59 * sin(Math.PI * (0.22 + (j * 0.77) / n));
            const offset=z+group.position.z;
            const floor=group.parent?.userData.kind?height(a.position.x+sn*offset+cs*x,a.position.z+cs*offset-sn*x)-a.position.y:0;
            d.position.set(x, y+floor, z);
            d.rotation.set(.08*sin(phase*2), Math.atan(.54*cos(phase)+.11*cos(phase*.58)), .16*sin(phase));
            d.scale.set(s, s, 1.14+.09*cos(phase));
            d.updateMatrix();
            plates.setMatrixAt(j, d.matrix);
            ridges.setMatrixAt(j, d.matrix);
            for (let k = 0; k < 2; k++) {
              const side = k ? 1 : -1,
                gait = t * 5 - j * 0.91 + k * Math.PI;
              d.position.set(x + side * s, y+floor, z);
              d.rotation.set(
                0,
                (side<0?Math.PI:0)+.47*cos(phase)+side*.41*cos(gait),
                .23*Math.max(0,sin(gait)), 'YXZ',
              );
              d.scale.set(s, 1, s);
              d.updateMatrix();
              legs.setMatrixAt(j * 2 + k, d.matrix);
            }
          }
          legs.instanceMatrix.needsUpdate =
            plates.instanceMatrix.needsUpdate =
            ridges.instanceMatrix.needsUpdate =
              true;
          return 0;
        };
      }
      if (kind === 2) {
        // Blood calyx
        const throat=mesh(group,shape('gullet',()=>lathe([[.02,-.6],[1.8,.23],[1.37,1.4],[1.15,1.78],[.97,1.62],[.68,.49],[.02,.3]])),hot);
        mesh(group,shape('calyxRoots',()=>radial(13,(i)=>spine([[0,-.2,0],[1.5,.52,.28],[3.3,.25,.37],[4.2+sin(i),-.44,1]],.59,.78))),black);
        const petals = batch(
          group,
          shape('calyx', () =>
            spine(
              [
                [0, -0.6, 0],
                [0.65, 1.5, 0],
                [0.35, 3.35, 0],
                [-0.4, 4.5, 0],
              ],
              1.26,
              0.67,
            ),
          ),
          flesh,
          11,
          10,
        );
        const needles = batch(
          group,
          shape('rapier', () =>
            spine(
              [
                [0.49, 1.7, 0],
                [0.14, 3.74, 0],
                [-1.28, 7.7, 0],
              ],
              0.29,
            ),
          ),
          bone,
          11,
          10,
        );
        mesh(
          group,
          shape('teeth', () => radial(16, () => fang().scale(0.36, 0.94, 0.36).translate(0.87, 0, 0))),
          black,
        );
        return (t, dist) => {
          const open = T.MathUtils.smoothstep(dist, 12, 53);
          throat.scale.y=.91+.21*sin(t*4)+.4*(1-open);
          for (let j = 0; j < 11; j++) {
            const a = (tau * j) / 11,
              r = 1.04 + (j % 2) * 0.65;
            d.position.set(cos(a) * r, 0, -sin(a) * r);
            d.rotation.set(0, a, -0.42 - open * 0.91 - 0.13 * sin(t * 2 + j), 'YXZ');
            d.scale.setScalar(0.85 + 0.17 * sin(j * 12));
            d.updateMatrix();
            petals.setMatrixAt(j, d.matrix);
            needles.setMatrixAt(j, d.matrix);
          }
          petals.instanceMatrix.needsUpdate = needles.instanceMatrix.needsUpdate = true;
          return 0;
        };
      }
      if (kind === 3) {
        // Banshee: oriented pressure front, no audio events or physics impulses
        const head = new T.Group();
        group.add(head);
        const maw = mesh(
          head,
          shape('larynx', () =>
            lathe([
              [0.03, -3],
              [1, -1],
              [1.37, 1.6],
              [2.65, 2.24],
              [2.38, 2.55],
              [1.58, 1.15],
              [0.26, -2],
            ]).rotateX(Math.PI / 2),
          ),
          flesh,
        );
        mesh(
          maw,
          shape('glottis', () =>
            radial(23, () =>
              spine(
                [
                  [2, 1.85, 0],
                  [1.54, 2.8, 0],
                  [1.29, 3.5, 0.24],
                ],
                0.189,
              ),
            ).rotateX(Math.PI / 2),
          ),
          bone,
        );
        mesh(
          head,
          shape('vane', () =>
            fuse(
              [-1, 1].flatMap((s) =>
                Array.from({ length: 8 }, (_, j) =>
                  spine(
                    [
                      [0, 0, -1],
                      [s * 2, 2 - j * 0.45, -0.7],
                      [s * (4 + j * 0.33), 4 - j * 0.78, -1.8],
                      [s * (5 + j * 0.64), 6 - j * 1.43, -5],
                    ],
                    0.83 - j * 0.05,
                    0.44,
                  ),
                ),
              ),
            ),
          ),
          black,
        );
        const wave = keep(
          new T.MeshBasicMaterial({
            transparent: true,
            opacity: 0.32,
            color: 0xffe8c2,
            blending: T.AdditiveBlending,
            depthWrite: false,
            side: T.DoubleSide,
          }),
        );
        const rings = mesh(
          head,
          shape('echo', () =>
            fuse(
              [0, 1, 2].map((j) =>
                new T.TorusGeometry(1 - j * 0.09, 0.009 + j * 0.004, 5, 60).translate(0, 0, -j * 0.23),
              ),
            ),
          ),
          wave,
        );
        const pressure = mesh(head,shape('pressure',()=>new T.RingGeometry(.87,1,64)),keep(new T.MeshBasicMaterial({color:0x9be3ce,blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,depthWrite:false})));
        const target = new T.Vector3();
        let fired = -10,
          hit = false,
          range = 0;
        return (t, dist, x, y, z) => {
          group.position.y = 10 + 1.8 * sin(t * 1.9);
          group.rotation.z = 0.19 * sin(t);
          if (t - fired > 1) {
            target.set(x, y, z);
            head.lookAt(target);
          }
          if (dist < 76 && t - fired > 5) {
            fired = t;
            hit = false;
            range = dist;
          }
          const a = Math.min(1, (t - fired) / 0.88),
            r = 1.5 + 26 * a;
          maw.scale.set(1 - 0.52 * a, 1 - 0.52 * a, 1);
          rings.visible = a < 1;
          rings.position.z = 2.6 + a * range;
          rings.scale.set(r, r, r);
          wave.opacity = .71*(1-a*a);
          pressure.visible=rings.visible;
          pressure.scale.set(r,r,1);
          pressure.position.z=rings.position.z;
          (pressure.material as T.MeshBasicMaterial).opacity=.31*(1-a);
          if (!hit && t - fired < 1 && a * range >= dist - 5) {
            hit = true;
            return 0.37;
          }
          return 0;
        };
      }
      if(kind===9){
        // Cathedral strider: high carapace, nested scutes and four reverse knees.
        const thorax=new T.Group();
        group.add(thorax);
        // Giant stilt-strider (kind 9): cathedral arachnid with huge articulated legs and readable stomp attack
        mesh(thorax,shape('strider',()=>{
          const shellParts=[spine([[0,-1,6],[0,.45,3],[0,1,0],[0,1.7,-5],[0,3,-10]],4.55,.8,.05,22,14)];
          for(const side of [-1,1]){
            for(let j=0;j<5;j++){
              const z=4-j*1.65;
              shellParts.push(spine([[0,.2,z],[side*1.6,2.3,z-1],[side*3.3,3.8-j*.42,z-3],[side*4.3,5.7-j*.72,z-6]],1.63,.54));
            }
            shellParts.push(spine([[side*1.4,.1,3],[side*1.56,-2,5],[side*.72,-4.35,6],[side*.87,-6,6.66]],.64,.91));
          }
          return fuse(shellParts);
        }),black);
        mesh(thorax,shape('ocelli',()=>fuse([-1,1].flatMap(s=>[0,1,2].map(i=>new T.SphereGeometry(.42-i*.055,10,7).scale(1,.7,1.2).translate(s*(.81+i*.5),-.56+.39*i,5.53-.43*i))))),hot);
        const limbs=batch(group,shape('stilts',()=>{
          const joint:Point=[7.6,11.6,-.6];
          return fuse([spine([[1.56,20,0],[3.8,18.1,.47],joint],1.85,.92,.52),
            new T.SphereGeometry(1.32,12,9).translate(...joint),
            spine([joint,[7.9,8.8,-.3],[10.4,4.2,.78],[11.6,-1.6,1.2]],1.3,.85,.12,18),
            spine([[6.2,12.8,-.44],joint,[8.6,10.2,-3.3]],1.1,.78)]);
        }),black,4,38);
        const feelers=mesh(thorax,shape('palps',()=>fuse([-1,1].map(s=>spine([[s*.71,-.66,5],[s*.95,-4,5.84],[s*1.16,-6,7],[s*.41,-8.3,8.7]],.21)))),bone);
        return t=>{
          const strike=group.parent?.userData.strike??0;
          const charging=(group.parent?.userData.charge??0)>.5;
          const prev=group.userData.lastT??t;
          const stride=group.userData.stride=(group.userData.stride??0)+Math.min(.06,Math.max(0,t-prev))*(charging?7.4:3.2);
          group.userData.lastT=t;
          group.position.z=2.4*sin(stride*.54)+strike*7.5;
          thorax.position.y=20+.72*cos(2*stride)-strike*9.2;
          thorax.rotation.set(strike*.56+.11*sin(stride),.15*sin(stride*.47),.07*cos(stride));
          feelers.rotation.x=.18*sin(2.4*t)+strike*.45;
          for(let k=0;k<4;k++){
            const side=k%2?1:-1,front=k<2?1:-1,phase=stride+side*front*1.57;
            const stompLift=front>0&&strike>.05?strike*8.2*Math.max(0,Math.sin(strike*Math.PI)):0;
            d.position.set(side*.65,.55*cos(stride*2)+3.6*Math.max(0,sin(phase))+stompLift,front*2.3+4.4*cos(phase));
            d.rotation.set(0.28*sin(phase),(side<0?Math.PI:0)-side*front*.48+.36*cos(phase),side*.12*Math.max(0,sin(phase)));
            d.scale.set(1,1-.14*Math.max(0,sin(phase))-.36*strike,1);
            d.updateMatrix();limbs.setMatrixAt(k,d.matrix);
          }
          limbs.instanceMatrix.needsUpdate=true;
          return 0;
        };
      }
      if (kind === 10) {
        // Termite-meerkat hybrid colony (Stage 7.1): prominent partly subterranean ribbed mound + chimneys + 5 aggressive dog-sized defenders
        const moundMat = keep(shell(0xc48a52, 0.14));
        const houndMat = keep(shell(0x523426, 0.28));
        mesh(
          group,
          shape('tm_mound', () =>
            fuse([
              lathe([
                [0.2, 8.2],
                [1.8, 6.2],
                [3.9, 3.4],
                [7.0, 0.0],
                [9.8, -2.8],
              ]),
              ...[-1, 1].map((s) =>
                lathe([
                  [0.18, 4.6],
                  [1.5, 2.8],
                  [3.0, 0.4],
                  [4.8, -2.0],
                ]).translate(s * 6.2, -0.2, s * 2.6),
              ),
              // Vertical ribbed termite chimneys
              ...Array.from({ length: 6 }, (_, i) => {
                const a = (i / 6) * Math.PI * 2;
                return new T.CylinderGeometry(0.95, 1.75, 4.6 + (i % 2) * 1.4, 7)
                  .rotateZ(0.14)
                  .rotateY(a)
                  .translate(Math.cos(a) * 5.0, 0.8, Math.sin(a) * 5.0);
              }),
            ]),
          ),
          moundMat,
        );
        mesh(
          group,
          shape('tm_burrows', () =>
            fuse(
              Array.from({ length: 5 }, (_, i) => {
                const a = (i / 5) * Math.PI * 2 + 0.3;
                return new T.TorusGeometry(1.45, 0.32, 6, 12)
                  .rotateX(Math.PI / 2)
                  .translate(Math.cos(a) * 6.2, 0.22, Math.sin(a) * 6.2);
              }),
            ),
          ),
          black,
        );
        const packCount = 5;
        const unitGeo = shape('tm_hound', () =>
          fuse([
            // Upright dog-sized meerkat sentry torso + segmented termite thorax
            spine(
              [
                [0, 0.85, -1.8],
                [0, 1.75, -0.4],
                [0, 2.75, 0.85],
                [0, 3.35, 1.65],
              ],
              0.82,
              0.92,
              0.46,
            ),
            // Narrow predator head + termite mandibles
            new T.SphereGeometry(0.62, 8, 7).scale(0.9, 0.78, 1.38).translate(0, 3.45, 2.15),
            ...[-1, 1].map((s) =>
              spine(
                [
                  [s * 0.28, 3.25, 2.55],
                  [s * 0.68, 3.18, 3.3],
                  [s * 0.2, 3.12, 3.85],
                ],
                0.18,
                0.38,
              ),
            ),
            // Segmented curved termite abdomen / tail
            spine(
              [
                [0, 0.95, -1.55],
                [0, 1.48, -2.9],
                [0, 2.65, -3.55],
              ],
              0.56,
              0.38,
            ),
            // Four agile legs
            ...[-1, 1].flatMap((s) => [
              spine([[s * 0.5, 1.45, 1.0], [s * 0.76, 0.7, 1.15], [s * 0.58, -0.1, 1.3]], 0.25, 0.65),
              spine([[s * 0.55, 1.1, -1.05], [s * 0.82, 0.55, -1.3], [s * 0.62, -0.1, -1.12]], 0.3, 0.65),
            ]),
          ]),
        );
        const pack = batch(group, unitGeo, houndMat, packCount, 48);
        const eyes = batch(
          group,
          shape('tm_eyes', () =>
            fuse([-1, 1].map((s) => new T.SphereGeometry(0.14, 6, 5).translate(s * 0.32, 3.62, 2.75))),
          ),
          hot,
          packCount,
          48,
        );
        return (t) => {
          const u = group.parent?.userData ?? {};
          const alert = Math.min(1, (u.charge ?? 0) * 1.4);
          const strike = u.strike ?? 0;
          const retreated = (u.recover ?? 0) > 1.2;
          for (let i = 0; i < packCount; i++) {
            const ang = (i / packCount) * Math.PI * 2 + t * (0.52 + alert * 1.25);
            const r = retreated
              ? 2.2 + (i % 2) * 1.1
              : 5.8 + alert * 9.5 + Math.sin(t * 2.7 + i * 1.6) * 2.4 + strike * 6.0;
            const emerge = retreated
              ? -0.45
              : Math.min(1.05, 0.78 + alert * 0.45 + 0.22 * Math.sin(t * 1.8 + i * 1.9));
            const hop = retreated
              ? 0
              : Math.abs(Math.sin(t * (4.8 + alert * 6.2) + i * 1.3)) * (0.55 + alert * 1.45);
            d.position.set(Math.cos(ang) * r, -1.0 + emerge * 1.2 + hop, Math.sin(ang) * r);
            d.rotation.set(alert > 0.2 ? 0.14 : -0.18, -ang + Math.PI * 0.5, Math.sin(t * 9 + i) * 0.08);
            const sc = 0.96 + (i % 3) * 0.1;
            d.scale.set(sc, sc * (0.94 + alert * 0.16), sc);
            d.updateMatrix();
            pack.setMatrixAt(i, d.matrix);
            eyes.setMatrixAt(i, d.matrix);
          }
          pack.instanceMatrix.needsUpdate = true;
          eyes.instanceMatrix.needsUpdate = true;
          return 0;
        };
      }
      if (kind === 11) {
        // Macro-legged predatory stegosaurus (v7.0): armored giant with hypertrophied articulated legs & glowing dorsal plates
        const body = new T.Group();
        group.add(body);
        mesh(
          body,
          shape('stego_body', () =>
            fuse([
              // Heavy muscular arched torso
              spine(
                [
                  [0, 6.2, -9.8],
                  [0, 7.6, -4.4],
                  [0, 8.8, 1.4],
                  [0, 7.2, 6.8],
                  [0, 5.4, 10.6],
                ],
                3.65,
                0.76,
                0.35,
                22,
                12,
              ),
              // Predatory hooked snout + horned brow
              new T.SphereGeometry(2.15, 10, 8).scale(0.84, 0.72, 1.58).translate(0, 5.3, 12.6),
              // Powerful armored tail with thagomizer spikes
              spine(
                [
                  [0, 6.2, -9.2],
                  [0, 5.2, -14.4],
                  [0, 4.1, -19.2],
                ],
                1.75,
                0.24,
              ),
              ...[-1, 1].flatMap((s) => [
                spine([[s * 0.5, 4.5, -15.8], [s * 2.8, 6.4, -17.4]], 0.36, 0.08),
                spine([[s * 0.4, 4.2, -17.6], [s * 3.1, 5.5, -19.8]], 0.34, 0.07),
              ]),
            ]),
          ),
          black,
        );
        // Oversized glowing dorsal plates along spine
        mesh(
          body,
          shape('stego_plates', () =>
            fuse(
              Array.from({ length: 7 }, (_, i) => {
                const z = -7.2 + i * 2.4;
                const h = 3.2 + Math.sin((i / 6) * Math.PI) * 3.6;
                const s = i % 2 ? 1 : -1;
                return new T.ConeGeometry(1.15, h, 4)
                  .scale(0.32, 1, 1.35)
                  .rotateZ(s * 0.14)
                  .translate(s * 0.85, 8.9 + h * 0.32, z);
              }),
            ),
          ),
          hot,
        );
        // Glowing predator eyes
        mesh(
          body,
          shape('stego_eyes', () =>
            fuse([-1, 1].map((s) => new T.SphereGeometry(0.34, 8, 6).translate(s * 1.15, 5.9, 13.4))),
          ),
          hot,
        );
        // Hypertrophied massive articulated legs (4 instances)
        const legGeo = shape('stego_macro_leg', () =>
          fuse([
            spine(
              [
                [0, 7.6, 0],
                [1.9, 4.4, 0.8],
                [2.3, 0.0, 0.2],
              ],
              1.68,
              0.92,
              0.68,
            ),
            new T.SphereGeometry(1.55, 10, 8).translate(1.9, 4.4, 0.8),
            new T.CylinderGeometry(1.65, 2.2, 1.2, 8).translate(2.3, -0.35, 0.45),
          ]),
        );
        const macroLegs = batch(group, legGeo, bone, 4, 48);
        return (t) => {
          const u = group.parent?.userData ?? {};
          const strike = u.strike ?? 0;
          const charging = (u.charge ?? 0) > 0.45;
          const prev = group.userData.lastT ?? t;
          const stride = (group.userData.stride =
            (group.userData.stride ?? 0) + Math.min(0.06, Math.max(0, t - prev)) * (charging ? 6.4 : 2.6));
          group.userData.lastT = t;
          body.position.y = 0.65 * Math.abs(Math.sin(stride)) - strike * 2.2;
          body.position.z = strike * 7.2;
          body.rotation.set(strike * 0.28 + 0.05 * Math.sin(stride * 2), 0.1 * Math.sin(stride * 0.5), 0.05 * Math.cos(stride));
          for (let k = 0; k < 4; k++) {
            const side = k % 2 ? 1 : -1;
            const front = k < 2 ? 1 : -1;
            const ph = stride + (side * front > 0 ? 0 : Math.PI);
            d.position.set(side * 2.85, Math.max(0, Math.sin(ph)) * 1.95, front * 4.5 + Math.cos(ph) * 2.85);
            d.rotation.set(Math.cos(ph) * 0.34, side < 0 ? Math.PI : 0, 0);
            d.scale.set(1.15, 1.12, 1.15);
            d.updateMatrix();
            macroLegs.setMatrixAt(k, d.matrix);
          }
          macroLegs.instanceMatrix.needsUpdate = true;
          return 0;
        };
      }
      if (kind === 4) {
        // The Inverted Choir: hollow stone chimes suspended from a common root
        const chimes = mesh(
          group,
          shape('choir', () =>
            radial(13, (i) =>
              lathe([
                [0, 2],
                [0.88, 0],
                [0.25, -4],
                [0.94, -6],
                [1.2, -7],
                [0.81, -6.8],
                [0.05, -4],
              ])
                .scale(1, 1 + 0.34 * sin(i), 1)
                .translate(3, 0, 0),
            ),
          ),
          bone,
        );
        mesh(
          group,
          shape('bridle', () =>
            radial(13, () =>
              spine(
                [
                  [3, 0, 0],
                  [2, 3, 0.6],
                  [0, 5, 0],
                ],
                0.22,
              ),
            ),
          ),
          black,
        );
        return (t) => {
          group.position.y = 17 + cos(t);
          group.rotation.y = t * 0.27;
          chimes.scale.y = 1 + 0.1 * sin(t * 3);
          return 0;
        };
      }
      if (kind === 5) {
        // Tide sieve: folding bilateral mineral comb
        mesh(
          group,
          shape('sieve', () =>
            fuse(
              [-1, 1].flatMap((s) =>
                Array.from({ length: 28 }, (_, i) =>
                  spine(
                    [
                      [0, -1, i * 0.34],
                      [s * 2, 4, i * 0.34],
                      [s * 4, 8 + 3 * sin(0.2 * i), i * 0.32 - 1],
                      [s * 2, 12 + 5 * sin(i * 0.19), i * 0.28 - 2],
                    ],
                    0.33,
                    0.53,
                  ),
                ),
              ),
            ),
          ),
          bone,
        );
        return (t) => {
          group.scale.x = 0.91 + 0.22 * sin(t);
          return 0;
        };
      }
      if (kind === 6) {
        // Hollow sun: a precessing wreath of calcified hooks
        mesh(
          group,
          shape('eclipse', () =>
            radial(35, (i) =>
              spine(
                [
                  [4, -0.4, 0],
                  [5, 0.7, 1],
                  [5 + 0.45 * sin(i), 1, 3],
                  [7, -1, 6],
                ],
                0.91,
                0.49,
              ),
            ).rotateX(1.57),
          ),
          black,
        );
        mesh(
          group,
          shape('halo', () => new T.TorusKnotGeometry(2.6, 0.14, 88, 5, 3, 5)),
          light,
        );
        return (t) => {
          group.position.y = 21 + 3 * sin(0.73 * t);
          group.rotation.set(0.18 * cos(t), t * 0.19, t * 0.44);
          return 0;
        };
      }
      if (kind === 7) {
        // Needle tide: shoal of asymmetric harpoons
        const shoal = batch(
          group,
          shape('harpoon', () =>
            fuse([
              spine(
                [
                  [0, 0, 2],
                  [0, 0.39, 0],
                  [0, 0, -5],
                ],
                0.57,
              ),
              spine(
                [
                  [0, 0, 1],
                  [0.7, 0.35, -1],
                  [1.76, 0.64, -2],
                ],
                0.29,
              ),
            ]),
          ),
          bone,
          39,
          42,
        );
        return (t) => {
          for (let i = 0; i < 39; i++) {
            const a = t * 0.7 + i * 2.4,
              r = 8 + i * 0.54;
            d.position.set(r * sin(a), 13 + i * 0.32 + 4 * sin(a * 2), r * cos(a));
            d.rotation.set(0.2, a + 1.57, 0.46);
            d.updateMatrix();
            shoal.setMatrixAt(i, d.matrix);
          }
          shoal.instanceMatrix.needsUpdate = true;
          return 0;
        };
      }
      // Rift spindle: rooted colony of writhing vertebral ribbons
      mesh(
        group,
        shape('spindle', () =>
          radial(9, (i) =>
            spine(
              [
                [1, -2, 0],
                [3, 5, 2],
                [0.7, 13, -1],
                [3, 18, 2],
                [6, 24 + sin(i) * 5, 4],
              ],
              1.52,
              0.49,
              0.03,
              24,
            ),
          ),
        ),
        black,
      );
      mesh(
        group,
        shape('marrow', () =>
          lathe([
            [0.1, 0],
            [0.7, 9],
            [0.4, 17],
            [2.2, 20],
            [0, 23],
          ]),
        ),
        hot,
      );
      return (t) => {
        group.rotation.y = 0.16 * t;
        group.scale.y = 1 + 0.06 * sin(t);
        return 0;
      };
    };
    if (specimen !== undefined) {
      const anchor = new T.Group(),
        body = new T.Group();
      anchor.add(body);
      this.root.add(anchor);
      const animate = make(specimen, body);
      this.creatures.push({
        group: anchor,
        phase: 0,
        tick: (t) => {
          animate(t, 35 + 21 * sin(2 * t), 0, 12, 42);
          body.position.x = body.position.z = 0;
          return 0;
        },
      });
      scene.add(this.root);
      return;
    }
    const arm=(anchor:T.Group,kind:number)=>{
      if(kind!==1&&kind!==2&&kind!==9&&kind!==10&&kind!==11)return;
      const warning=mesh(anchor,shape('threat',()=>new T.TorusGeometry(1,.036,5,42).rotateX(Math.PI/2)),hot);
      warning.visible=false;warning.position.y=1.2;
      anchor.userData={kind,warning,charge:0,recover:0};
    };
    // Termite-meerkats (10) lead early near start & recur frequently alongside stegosaurus (11)
    const order = [10, 0, 11, 2, 1, 10, 3, 4, 11, 10, 5, 6, 1, 7, 10, 8];
    let routeLength = 0;
    for (let i = 13; i < route.length; i++)
      routeLength += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
    let next = 28,
      travel = 0,
      slot = 0,
      nextStrider = molt ? 84 : 108;
    for (let i = 13; i < route.length && slot < 52; i++) {
      const p = route[i],
        a = route[i - 1],
        dx = p.x - a.x,
        dz = p.z - a.z,
        len = Math.hypot(dx, dz);
      travel += len;
      if(len < .01) continue;
      // Separate migration track: the original encounter timing stays intact.
      if(travel>=nextStrider){
        const side=slot%2 ? 1 : -1;
        const x=p.x-dz*side*34/len, z=p.z+dx*side*34/len;
        const walker=new T.Group(), animal=new T.Group();
        walker.position.set(x,height(x,z)-.32,z);
        walker.rotation.y=Math.atan2(dx,dz)+side*2.1;
        walker.add(animal);arm(walker,9);
        this.root.add(walker);
        this.creatures.push({group:walker,tick:make(9,animal),phase:slot*1.29});
        walker.visible=false;
        nextStrider += molt ? Math.max(380,routeLength/14) : Math.max(830,routeLength/5);
      }
      if (travel < next) continue;
      const kind = order[slot % order.length],
        off = [22, 26, 8, 24, 55, 36, 67, 43, 59, 34, 13, 24][kind] * (slot % 2 ? 1 : -1);
      const x = p.x - (dz * off) / len,
        z = p.z + (dx * off) / len;
      const anchor = new T.Group(),
        group = new T.Group();
      anchor.position.set(x, height(x, z) - 0.22, z);
      anchor.rotation.y = Math.atan2(dx, dz);
      anchor.add(group);arm(anchor,kind);
      this.root.add(anchor);
      const tick = make(kind, group);
      this.creatures.push({ group: anchor, tick, phase: slot * 0.73 });
      anchor.visible = false;
      next += slot < 4 ? 76 : slot < 9 ? 148 : Math.max(150, (routeLength - 1100) / 44);
      slot++;
    }
    scene.add(this.root);
  }
  update(
    t: number,
    x: number,
    y: number,
    z: number,
    targets?: Array<{ x: number; y: number; z: number }>,
  ) {
    const dt=Math.min(.065,Math.max(0,t-this.previous));this.previous=t;
    this.clock.value=t;
    let shock = 0;
    for (let i = 0; i < this.creatures.length; i++) {
      const c = this.creatures[i],
        p = c.group.position;
      const pdx = p.x - x,
        pdz = p.z - z,
        pDist2 = pdx * pdx + pdz * pdz;
      c.group.visible = pDist2 < 360000;
      const u=c.group.userData;
      // Pick the nearest active race participant (player or rival) so predators hunt the whole peloton
      let tx = x, ty = y, tz = z, dx = pdx, dz = pdz, dist2 = pDist2;
      if (u.kind && c.group.visible && targets && targets.length > 0) {
        for (let ti = 0; ti < targets.length; ti++) {
          const tgt = targets[ti];
          const tdx = p.x - tgt.x;
          const tdz = p.z - tgt.z;
          const td2 = tdx * tdx + tdz * tdz;
          if (td2 < dist2) {
            dist2 = td2;
            dx = tdx;
            dz = tdz;
            tx = tgt.x;
            ty = tgt.y;
            tz = tgt.z;
          }
        }
      }
      if(u.kind && c.group.visible){
        const dist=Math.sqrt(dist2);
        const mobile=u.kind===1||u.kind===9||u.kind===11;
        const aggroRange=u.kind===1?190:u.kind===9||u.kind===11?175:u.kind===10?92:54;
        const attackRange=u.kind===1?56:u.kind===11?40:u.kind===9?34:u.kind===10?26:20;
        u.recover=Math.max(0,u.recover-dt);
        u.charge=dist<aggroRange&&!u.recover?u.charge+dt:Math.max(0,u.charge-dt*1.2);
        u.warning.visible=u.charge>0.04&&u.charge<1.15;
        u.warning.scale.setScalar((mobile?20:u.kind===10?14:9)*(1-.52*Math.min(1,u.charge)));
        if(u.charge>0 && (mobile||u.kind===10)){
          const delta=Math.atan2(-dx,-dz)-c.group.rotation.y;
          c.group.rotation.y+=Math.atan2(sin(delta),cos(delta))*Math.min(1,dt*(u.kind===1?4.6:3.5));
        }
        if(mobile&&u.charge>.42&&dist>2){
          const speed=u.kind===1?46:u.kind===11?36:34;
          const step=Math.min(dist,speed*dt);
          p.x-=dx/dist*step;p.z-=dz/dist*step;
          p.y=this.ground(p.x,p.z)-.22;
        }
        if(dist<attackRange&&u.charge>.48&&!u.attack)u.attack=.86;
        u.attack=Math.max(0,(u.attack??0)-dt);
        u.strike=Math.pow(Math.sin(Math.PI*u.attack/.86),3);
        if(u.charge>4.4){u.recover=2.8;u.charge=0;}
      }
      if (c.group.visible) shock = Math.max(shock, c.tick(t + c.phase, Math.sqrt(dist2), tx, ty, tz));
    }
    return shock;
  }
  getThreatPositions(out: Array<{ x: number; z: number; radius: number }>): void {
    out.length = 0;
    for (let i = 0; i < this.creatures.length; i++) {
      const a = this.creatures[i].group;
      const u = a.userData;
      if (!u.kind || !a.visible) continue;
      const radius =
        u.kind === 1 ? 18 : u.kind === 9 ? 16 : u.kind === 11 ? 15 : u.kind === 10 ? 14 : 9;
      out.push({ x: a.position.x, z: a.position.z, radius });
    }
  }
  repelFrom(px: number, pz: number, radius = 78): number {
    let repelled = 0;
    const r2 = radius * radius;
    for (let i = 0; i < this.creatures.length; i++) {
      const a = this.creatures[i].group;
      const u = a.userData;
      if (!u.kind) continue;
      const dx = a.position.x - px;
      const dz = a.position.z - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 > r2) continue;
      const d = Math.sqrt(d2) || 1;
      u.recover = 6.0;
      u.charge = 0;
      u.attack = 0;
      u.strike = 0;
      if (u.warning) u.warning.visible = false;
      // Displace mobile predators & scatter colony defenders; small/medium species disengage fully
      if (u.kind === 1 || u.kind === 9 || u.kind === 11) {
        a.position.x += (dx / d) * 34;
        a.position.z += (dz / d) * 34;
        a.position.y = this.ground(a.position.x, a.position.z) - 0.22;
      }
      repelled++;
    }
    return repelled;
  }
  // Read the animated matrix stream itself, so hits follow the bending spine.
  collide(r:{x:number;y:number;z:number;speed:number;lateralVel:number;yaw:number}) {
    for(let i=0;i<this.creatures.length;i++){
      const a=this.creatures[i].group,u=a.userData;
      if(!u.kind||!a.visible)continue;
      const dx=r.x-a.position.x,dz=r.z-a.position.z,dy=r.y-a.position.y;
      const maxH = u.kind===9?19:u.kind===11?16:u.kind===10?9:8;
      if(dx*dx+dz*dz>4225||(u.kind!==1&&(dy<-2||dy>maxH)))continue;
      const body=a.children[0],sn=sin(a.rotation.y),cs=cos(a.rotation.y);
      const lx=dx*cs-dz*sn,lz=dz*cs+dx*sn-body.position.z;
      const data=body.userData.segments;
      let best=1e5,bx=0,bz=0,radius=0;
      for(let j=0;j<(data?23:1);j++){
        if(data&&Math.abs(dy-data[j*16+13])>5.4)continue;
        const ox=lx-(data?data[j*16+12]:0),oz=lz-(data?data[j*16+14]:0);
        const d=ox*ox+oz*oz;
        const hitR=data?6.0:u.kind===9?10.5+7.5*(u.strike??0):u.kind===11?9.8+6.2*(u.strike??0):u.kind===10?10.5:6.2;
        if(d<best){best=d;bx=ox;bz=oz;radius=hitR;}
      }
      if(best>radius*radius)continue;
      const d=Math.sqrt(best),nx=d>.001?(cs*bx+sn*bz)/d:1,nz=d>.001?(cs*bz-sn*bx)/d:0;
      const hard=u.recover<=0;
      const push=radius-d+(hard?2.6:.1);
      r.x+=nx*push;r.z+=nz*push;
      if(!hard)continue;
      r.speed*=u.kind===2?.78:u.kind===10?.58:.44;
      r.lateralVel+=(nx*cos(r.yaw)-nz*sin(r.yaw))*(u.kind===11?24:19);
      u.recover=2.5;u.charge=0;
      if(u.kind!==2&&u.kind!==10){a.position.x-=nx*2.5;a.position.z-=nz*2.5;}
      return u.kind as number;
    }
    return 0;
  }
  dispose() {
    this.root.removeFromParent();
    this.root.traverse((o) => {
      if (o instanceof T.InstancedMesh) o.dispose();
    });
    this.geometry.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.geometry.clear();
    this.materials.clear();
    this.creatures.length = 0;
    this.root.clear();
  }
}
