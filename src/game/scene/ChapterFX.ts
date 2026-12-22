import * as T from 'three';
import { spine, fuse, type Point } from './chitin';

type Pose = { x: number; y: number; z: number; yaw: number };
// Per-stage schedules: quake1, meteor shower, dust storm, quake2
const schedules = [
  [0.14, 0.31, 0.56, 0.80],
  [0.10, 0.27, 0.48, 0.87],
  [0.08, 0.40, 0.70, 0.92],
  [0.18, 0.35, 0.53, 0.78],
  [0.12, 0.46, 0.64, 0.85],
];
const duration = [5.2, 18.0, 26.0, 4.4];

interface ImpactRecord {
  x: number;
  y: number;
  z: number;
  bornAt: number;
  radius: number;
}

export class ChapterFX {
  private thresholds: number[];
  stormStrength = 0;
  alert: 'seismic' | 'meteors' | 'storm' | null = null;
  quakeStarted = false;
  meteorImpactShake = 0;
  windBiasX = 0;
  windBiasZ = 0;

  private root = new T.Group();
  private sky = new T.Group();
  private times = new Float32Array(4).fill(-100);
  private next = 0;
  private pulseAt = -100;
  private lastImpactSpawn = -100;
  private impactCursor = 0;
  private impacts: ImpactRecord[] = [];
  private craters: ImpactRecord[] = [];
  private craterCursor = 0;
  private heightFn: (x: number, z: number) => number;

  // Player-activated fauna repel shockwave ring (#7FD9A6 Whisper)
  private ring = new T.Mesh(
    new T.TorusGeometry(1, 0.018, 8, 72),
    new T.MeshBasicMaterial({
      color: 0x7fd9a6,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );

  // Volumetric fiery meteor shower: rocky molten bolides + tapered plasma cones + thick dark smoke plumes
  private bolideCount = 34;
  private cores = new T.InstancedMesh(
    new T.DodecahedronGeometry(2.6, 1),
    new T.MeshStandardMaterial({
      color: 0x2b1b12,
      emissive: 0xffb347,
      emissiveIntensity: 3.4,
      roughness: 0.72,
      fog: false,
      toneMapped: false,
    }),
    34,
  );
  private plasmaCones = new T.InstancedMesh(
    new T.ConeGeometry(4.2, 46, 8, 1, true).translate(0, 23, 0),
    new T.MeshBasicMaterial({
      color: 0xff7a28,
      transparent: true,
      opacity: 0.62,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      fog: false,
      toneMapped: false,
    }),
    34,
  );
  private smokePlumes = new T.InstancedMesh(
    new T.ConeGeometry(6.8, 78, 7, 1, true).translate(0, 39, 0),
    new T.MeshBasicMaterial({
      color: 0x291a14,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      side: T.DoubleSide,
      fog: false,
    }),
    34,
  );

  // Impact shockwaves, vertical debris flash & scorched ground craters
  private shockwaves = new T.InstancedMesh(
    new T.RingGeometry(0.65, 1.0, 24).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0xff9a44,
      transparent: true,
      opacity: 0.78,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    10,
  );
  private flashes = new T.InstancedMesh(
    new T.SphereGeometry(1, 10, 8),
    new T.MeshBasicMaterial({
      color: 0xffe4aa,
      transparent: true,
      opacity: 0.85,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    10,
  );
  private craterMarks = new T.InstancedMesh(
    new T.CircleGeometry(1, 16).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0x160f0b,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    }),
    18,
  );

  // Enhanced multi-layer dust storm shell + dense horizontal sand streaks
  private dust = new T.Mesh(
    new T.SphereGeometry(115, 18, 12),
    new T.MeshBasicMaterial({
      side: T.BackSide,
      color: 0xa66133,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  private dustInner = new T.Mesh(
    new T.SphereGeometry(46, 14, 10),
    new T.MeshBasicMaterial({
      side: T.BackSide,
      color: 0x804723,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  private sand = new T.InstancedMesh(
    new T.PlaneGeometry(1.0, 0.24),
    new T.MeshBasicMaterial({
      color: 0xdca165,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    620,
  );
  // Seismic quake dust plumes bursting off the ground
  private quakeDust = new T.InstancedMesh(
    new T.DodecahedronGeometry(1.2, 0),
    new T.MeshBasicMaterial({
      color: 0xc89a6a,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    }),
    42,
  );

  private dummy = new T.Object3D();
  private meteorDir = new T.Vector3(-0.62, -0.74, -0.26).normalize();
  private upVec = new T.Vector3(0, 1, 0);
  private tailQuat = new T.Quaternion();

  constructor(
    scene: T.Scene,
    route: Pose[] | { x: number; z: number }[],
    height: (x: number, z: number) => number,
    stage = 1,
  ) {
    this.heightFn = height;
    this.thresholds = schedules[(stage - 1) % schedules.length];
    this.tailQuat.setFromUnitVectors(this.upVec, this.meteorDir.clone().negate());

    this.sky.add(this.cores, this.plasmaCones, this.smokePlumes);
    this.root.add(
      this.ring,
      this.sky,
      this.dust,
      this.dustInner,
      this.sand,
      this.shockwaves,
      this.flashes,
      this.craterMarks,
      this.quakeDust,
    );

    this.sand.frustumCulled =
      this.cores.frustumCulled =
      this.plasmaCones.frustumCulled =
      this.smokePlumes.frustumCulled =
      this.shockwaves.frustumCulled =
      this.flashes.frustumCulled =
      this.craterMarks.frustumCulled =
      this.quakeDust.frustumCulled =
        false;
    this.dust.renderOrder = 900;
    this.dustInner.renderOrder = 901;
    this.ring.rotation.x = -Math.PI / 2;

    this.dust.visible =
      this.dustInner.visible =
      this.sand.visible =
      this.ring.visible =
      this.sky.visible =
      this.shockwaves.visible =
      this.flashes.visible =
      this.craterMarks.visible =
      this.quakeDust.visible =
        false;

    // Expanded desert storytelling: secret settlers' sect ruins with #7FD9A6 Whisper sigils,
    // bleached leviathan skeletons, gnarled dry trees, and hardy spiky succulents.
    const ruin: T.BufferGeometry[] = [];
    const glyph: T.BufferGeometry[] = [];
    const dead: T.BufferGeometry[] = [];
    for (const s of [-1, 1]) {
      ruin.push(spine([[s * 6, -3, 0], [s * 4.2, 5.2, 0], [s * 3.1, 10.6, 1.1], [s * 0.45, 17, 0]], 2.6, 0.72, 0.16));
      glyph.push(spine([[0, 5.2, -1.0], [s * 2.7, 8.2, -1.0], [0, 11.4, -1.0]], 0.24, 1, 0.62));
      for (let i = 0; i < 9; i++) {
        const z = i * 2.0;
        const x = 4.3 - i * 0.28;
        dead.push(spine([[0, 0.14, z], [s * x, 1.2, z - 0.3], [s * x, 4.1, z - 1.1], [s * 0.78, 6.4 - i * 0.4, z - 2.1]], 0.38, 0.8));
      }
      for (let i = 0; i < 5; i++) {
        ruin.push(spine([[s * 4.4, -2, i * 1.9], [s * 3.1, 3.2, i * 1.9], [0, 5.4, i * 1.9]], 0.94, 0.66, 0.46));
      }
    }
    // Central spinal column for bleached skeletons + sect altar obelisk
    dead.push(spine([[0, 0.5, -1], [0, 0.9, 6], [0, 0.6, 14], [0, 0.3, 19]], 0.52, 0.72, 0.25));
    glyph.push(spine([[0, 3, -1], [0, 8.5, -1], [0, 14.2, -1]], 0.16));
    glyph.push(spine([[-1.8, 12.6, -1], [0, 14.6, -1], [1.8, 12.6, -1]], 0.14));

    const tree: T.BufferGeometry[] = [];
    for (let i = 0; i < 12; i++) {
      const a = i * 2.38;
      const tip: Point = [Math.sin(a) * 4.6, 6.5 + i * 0.62, Math.cos(a) * 4.6];
      tree.push(spine([[0, -2, 0], [0.45, 3.1, 0], [tip[0] * 0.55, 4.2 + i * 0.36, tip[2] * 0.52], tip], 0.62, 0.78));
    }

    const leaves: T.BufferGeometry[] = [];
    for (let i = 0; i < 20; i++) {
      const k = i / 20;
      leaves.push(
        spine([[0, -0.45, 0], [0.58, 0.92, 0], [1.1 + k, 1.4 + k, 0], [1.4 + 2.2 * k, 4.1 - 1.9 * k, 0]], 0.52, 0.42, 0.024).rotateY(i * 2.4),
      );
    }

    // Sect cairn / idol totem with glowing Whisper eye ring
    const sectAltarParts: T.BufferGeometry[] = [
      spine([[0, -2, 0], [0.15, 2.6, 0], [-0.1, 6.8, 0], [0, 10.5, 0]], 1.45, 0.65, 0.25),
      new T.TorusGeometry(1.75, 0.18, 6, 18).translate(0, 8.8, 0),
    ];

    const stone = new T.MeshStandardMaterial({ color: 0x523b31, roughness: 0.93 });
    const bone = new T.MeshStandardMaterial({ color: 0xcab08c, roughness: 0.88 });
    const sigil = new T.MeshStandardMaterial({ color: 0x202d25, emissive: 0x7fd9a6, emissiveIntensity: 1.45 });
    const succulentMat = new T.MeshStandardMaterial({ color: 0x626b42, roughness: 0.84 });
    const sectMat = new T.MeshStandardMaterial({ color: 0x3b312d, roughness: 0.86, metalness: 0.12 });

    const models = [fuse(ruin), fuse(glyph), fuse(dead), fuse(tree), fuse(leaves), fuse(sectAltarParts)];
    const mats = [stone, sigil, bone, stone, succulentMat, sectMat];

    let mileage = 0;
    let next = 68;
    let n = 0;
    for (let i = 1; i < route.length; i++) {
      const p = route[i];
      const a = route[i - 1];
      const dx = p.x - a.x;
      const dz = p.z - a.z;
      const len = Math.hypot(dx, dz);
      mileage += len;
      if (mileage < next || len < 0.01) continue;
      const off = (n % 2 ? 1 : -1) * (24 + 22 * Math.abs(Math.cos(n * 3.7)));
      const x = p.x + (dz * off) / len;
      const z = p.z - (dx * off) / len;
      const group = new T.Group();
      group.position.set(x, height(x, z) - 0.3, z);
      group.rotation.y = Math.atan2(dx, dz) + Math.sin(n * 1.1) * 0.7;

      const roll = (n + stage * 2) % 10;
      const type = roll === 0 ? 0 : roll === 1 || roll === 5 ? 2 : roll === 3 ? 5 : roll % 2 === 0 ? 4 : 3;
      const mesh = new T.Mesh(models[type], mats[type]);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
      if (type === 0 || type === 5) {
        group.add(new T.Mesh(models[1], sigil));
      }
      group.scale.setScalar(0.84 + 0.48 * Math.abs(Math.sin(n * 1.7)));
      this.root.add(group);
      n++;
      next += n < 14 ? 76 : 240;
    }

    scene.add(this.root);
  }

  pulse(t: number, p: Pose) {
    this.pulseAt = t;
    this.ring.position.set(p.x, p.y, p.z);
  }

  update(t: number, progress: number, p: Pose, reduced: boolean) {
    this.quakeStarted = false;
    this.meteorImpactShake = 0;

    while (this.next < this.thresholds.length && progress >= this.thresholds[this.next]) {
      if (this.next === 0 || this.next === 3) this.quakeStarted = true;
      this.times[this.next++] = t;
    }

    // 1. Repel pulse shockwave ring
    const pulse = (t - this.pulseAt) / 0.78;
    this.ring.visible = pulse >= 0 && pulse < 1;
    if (this.ring.visible) {
      this.ring.scale.setScalar(1 + pulse * 72);
      (this.ring.material as T.MeshBasicMaterial).opacity = (1 - pulse) * 0.92;
    }

    // 2. Volumetric Fiery Meteor Shower (1x per chapter) with realistic angled bolides, smoke, flashes & craters
    const skyTime = t - this.times[1];
    this.sky.visible = skyTime >= 0 && skyTime < duration[1];
    if (this.sky.visible) {
      const fadeIn = Math.min(1, skyTime / 1.5);
      const fadeOut = Math.min(1, (duration[1] - skyTime) / 2.8);
      const intensity = fadeIn * fadeOut;

      this.sky.position.set(p.x, p.y, p.z);
      this.sky.rotation.y = p.yaw;
      const count = reduced ? 10 : this.bolideCount;
      this.cores.count = this.plasmaCones.count = this.smokePlumes.count = count;

      const d = this.dummy;
      for (let i = 0; i < count; i++) {
        const speed = 0.34 + (i % 5) * 0.055;
        const f = (skyTime * speed + i * 0.173) % 1;
        const spawnX = Math.sin(i * 19.3) * 240 + 185;
        const spawnY = 235 + (i % 4) * 32;
        const spawnZ = 210 + Math.cos(i * 7.1) * 165;
        const travel = f * 350;

        d.position.set(
          spawnX + this.meteorDir.x * travel,
          spawnY + this.meteorDir.y * travel,
          spawnZ + this.meteorDir.z * travel,
        );
        d.quaternion.copy(this.tailQuat);
        const sz = Math.max(0.01, Math.sin(f * Math.PI) * intensity * (i % 6 === 0 ? 1.85 : 0.78 + 0.32 * Math.sin(i * 4)));
        d.scale.set(sz, sz, sz);
        d.updateMatrix();
        this.cores.setMatrixAt(i, d.matrix);
        this.plasmaCones.setMatrixAt(i, d.matrix);
        this.smokePlumes.setMatrixAt(i, d.matrix);
      }
      this.cores.instanceMatrix.needsUpdate =
        this.plasmaCones.instanceMatrix.needsUpdate =
        this.smokePlumes.instanceMatrix.needsUpdate =
          true;

      // Spawn dramatic ground impacts ahead/alongside the track every ~1.2s
      if (t - this.lastImpactSpawn > (reduced ? 2.4 : 1.15) && intensity > 0.35) {
        this.lastImpactSpawn = t;
        const ahead = 85 + ((this.impactCursor * 47) % 190);
        const side = ((this.impactCursor % 2 === 0 ? 1 : -1) * (24 + (this.impactCursor * 13) % 68));
        const sinY = Math.sin(p.yaw);
        const cosY = Math.cos(p.yaw);
        const ix = p.x + sinY * ahead + cosY * side;
        const iz = p.z + cosY * ahead - sinY * side;
        const iy = this.heightFn(ix, iz);
        const rec: ImpactRecord = { x: ix, y: iy, z: iz, bornAt: t, radius: 14 + (this.impactCursor % 4) * 6 };
        this.impacts[this.impactCursor % 10] = rec;
        this.impactCursor++;
        this.craters[this.craterCursor % 18] = rec;
        this.craterCursor++;
        this.meteorImpactShake = 0.42;
      }
    }

    // Animate impact shockwaves & fireballs
    let activeImpacts = 0;
    const d = this.dummy;
    for (let i = 0; i < this.impacts.length; i++) {
      const imp = this.impacts[i];
      if (!imp) continue;
      const age = (t - imp.bornAt) / 1.4;
      if (age < 0 || age > 1) continue;
      d.position.set(imp.x, imp.y + 0.45, imp.z);
      d.quaternion.identity();
      const s = 1 + age * imp.radius * 2.1;
      d.scale.set(s, 1, s);
      d.updateMatrix();
      this.shockwaves.setMatrixAt(activeImpacts, d.matrix);

      const fScale = Math.max(0.01, (1 - age) * imp.radius * 0.68);
      d.position.set(imp.x, imp.y + fScale * 0.5, imp.z);
      d.scale.setScalar(fScale);
      d.updateMatrix();
      this.flashes.setMatrixAt(activeImpacts, d.matrix);
      activeImpacts++;
    }
    this.shockwaves.count = this.flashes.count = activeImpacts;
    this.shockwaves.visible = this.flashes.visible = activeImpacts > 0;
    if (activeImpacts > 0) {
      this.shockwaves.instanceMatrix.needsUpdate = this.flashes.instanceMatrix.needsUpdate = true;
    }

    // Persistent scorch craters left behind by bolides
    let activeCraters = 0;
    for (let i = 0; i < this.craters.length; i++) {
      const cr = this.craters[i];
      if (!cr) continue;
      d.position.set(cr.x, cr.y + 0.14, cr.z);
      d.quaternion.identity();
      d.scale.setScalar(cr.radius * 0.9);
      d.updateMatrix();
      this.craterMarks.setMatrixAt(activeCraters++, d.matrix);
    }
    this.craterMarks.count = activeCraters;
    this.craterMarks.visible = activeCraters > 0;
    if (activeCraters > 0) this.craterMarks.instanceMatrix.needsUpdate = true;

    // 3. Reinforced Dynamic Dust Storm (1x per chapter)
    const storm = (t - this.times[2]) / duration[2];
    const stormActive = storm >= 0 && storm < 1;
    this.dust.visible = this.dustInner.visible = this.sand.visible = stormActive;
    if (stormActive) {
      const env = Math.sin(storm * Math.PI);
      this.stormStrength = env * (reduced ? 0.52 : 1.0);
      this.dust.position.set(p.x, p.y, p.z);
      this.dustInner.position.set(p.x, p.y, p.z);
      (this.dust.material as T.MeshBasicMaterial).opacity = env * (reduced ? 0.24 : 0.54 + 0.08 * Math.sin(t * 4.5));
      (this.dustInner.material as T.MeshBasicMaterial).opacity = env * (reduced ? 0.14 : 0.28 + 0.06 * Math.cos(t * 6.2));

      this.sand.position.set(p.x, p.y, p.z);
      this.sand.rotation.y = p.yaw;
      this.sand.count = reduced ? 120 : 620;
      (this.sand.material as T.MeshBasicMaterial).opacity = this.stormStrength * 0.88;
      for (let i = 0; i < this.sand.count; i++) {
        d.position.set(
          ((i * 39.7 + t * (44 + (i % 11) * 3)) % 82) - 41,
          ((i * 6.9) % 22) - 4 + 1.6 * Math.sin(t * 3.8 + i),
          ((i * 15.17) % 58) - 8,
        );
        d.quaternion.identity();
        d.rotation.set(0.18, 0.22, 0.08 * Math.sin(t * 2 + i));
        d.scale.set(6.5 + (i % 6), 0.78 + (i % 3) * 0.25, 1);
        d.updateMatrix();
        this.sand.setMatrixAt(i, d.matrix);
      }
      this.sand.instanceMatrix.needsUpdate = true;

      // Crosswind gusts push player slightly during peak storm
      const gust = Math.sin(t * 1.1) * this.stormStrength;
      this.windBiasX = Math.cos(p.yaw) * gust * 5.2;
      this.windBiasZ = -Math.sin(p.yaw) * gust * 5.2;
    } else {
      this.stormStrength = 0;
      this.windBiasX = 0;
      this.windBiasZ = 0;
    }

    // 4. Earthquakes (1-2x per chapter) with rising fissure dust plumes
    const quake =
      (t >= this.times[0] && t - this.times[0] < duration[0]) ||
      (t >= this.times[3] && t - this.times[3] < duration[3]);
    this.quakeDust.visible = quake;
    if (quake) {
      const qCount = reduced ? 14 : 42;
      this.quakeDust.count = qCount;
      for (let i = 0; i < qCount; i++) {
        const ang = (i / qCount) * Math.PI * 2 + t * 0.12;
        const rad = 14 + ((i * 23) % 72);
        const qx = p.x + Math.sin(ang) * rad;
        const qz = p.z + Math.cos(ang) * rad;
        const qy = this.heightFn(qx, qz);
        const rise = ((t * 4.5 + i * 0.37) % 1) * 9.5;
        d.position.set(qx, qy + rise, qz);
        d.quaternion.identity();
        const sc = (1 - rise / 10) * (1.8 + (i % 3) * 0.8);
        d.scale.setScalar(Math.max(0.05, sc));
        d.updateMatrix();
        this.quakeDust.setMatrixAt(i, d.matrix);
      }
      this.quakeDust.instanceMatrix.needsUpdate = true;
    }

    this.alert = quake
      ? 'seismic'
      : skyTime >= 0 && skyTime < 5.5
        ? 'meteors'
        : stormActive && storm < 0.25
          ? 'storm'
          : null;

    return quake ? 1 : stormActive ? 2 : 0;
  }

  dispose() {
    this.root.removeFromParent();
    const geo = new Set<T.BufferGeometry>();
    const mats = new Set<T.Material>();
    this.root.traverse((o) => {
      if (o instanceof T.Mesh) {
        geo.add(o.geometry);
        mats.add(o.material);
      }
    });
    this.cores.dispose();
    this.plasmaCones.dispose();
    this.smokePlumes.dispose();
    this.shockwaves.dispose();
    this.flashes.dispose();
    this.craterMarks.dispose();
    this.sand.dispose();
    this.quakeDust.dispose();
    geo.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    this.root.clear();
  }
}
