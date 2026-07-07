import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { StandStats } from "@/lib/game/stands";

export type Fighter3D = {
  group: THREE.Group;
  body: THREE.Mesh;
  head: THREE.Mesh;
  standMesh: THREE.Mesh;
  aura: THREE.Mesh;
  standMat: THREE.MeshStandardMaterial;
  vel: THREE.Vector3;
  hp: number;
  hpMax: number;
  punchCD: number;
  rush: boolean;
  data: StandStats;
};

export function buildFighter(data: StandStats, x: number, z: number, rot = 0): Fighter3D {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rot;

  const bodyMat = new THREE.MeshToonMaterial({ color: data.color });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.44, 1.12, 8, 20), bodyMat);
  body.position.y = 1.15;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.33, 24, 20),
    new THREE.MeshStandardMaterial({ color: 0xf6dcc8, roughness: 0.52 })
  );
  head.position.y = 2.08;
  head.castShadow = true;
  group.add(head);

  // JoJo hat / hair
  const hatHues: Record<string, number> = {
    jotaro: 0x0b1630,
    dio: 0xe7c300,
    josuke: 0x5b189b,
    giorno: 0x111111,
    jolyne: 0x12d1d1,
    kira: 0x8a6d5a
  };
  const hat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.345, 0.395, 0.23, 24),
    new THREE.MeshStandardMaterial({ color: hatHues[data.id] ?? 0x222222, roughness: 0.62 })
  );
  hat.position.y = 2.32;
  group.add(hat);

  // coat
  const coat = new THREE.Mesh(
    new THREE.ConeGeometry(0.58, 0.9, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: data.color, side: THREE.DoubleSide, transparent: true, opacity: 0.94, roughness: 0.68 })
  );
  coat.position.y = 0.93;
  coat.rotation.x = Math.PI;
  group.add(coat);

  // STAND – ghost
  const standMat = new THREE.MeshStandardMaterial({
    color: data.standColor,
    emissive: data.standColor,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0,
    roughness: 0.3,
    metalness: 0.18
  });
  const standMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.61, 1.52, 10, 22), standMat);
  standMesh.position.set(0, 1.42, -0.98);
  standMesh.scale.setScalar(1.09);
  group.add(standMesh);

  // aura ring
  const aura = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.24, 56),
    new THREE.MeshBasicMaterial({ color: data.accent, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  aura.rotation.x = -Math.PI / 2;
  aura.position.y = 0.065;
  group.add(aura);

  // menacing particles local
  const pGeo = new THREE.BufferGeometry();
  const pCount = 18;
  const pos = new Float32Array(pCount*3);
  for(let i=0;i<pCount*3;i++) pos[i] = (Math.random()-0.5)*2.6;
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos,3));
  const pMat = new THREE.PointsMaterial({ color: data.accent, size:0.055, transparent:true, opacity:0.0, sizeAttenuation:true });
  const particles = new THREE.Points(pGeo, pMat);
  particles.position.y = 1.6;
  // @ts-ignore store
  (group as any).__standParticles = particles;
  group.add(particles);

  return {
    group, body, head, standMesh, aura, standMat,
    vel: new THREE.Vector3(),
    hp: data.hp, hpMax: data.hp,
    punchCD: 0, rush: false, data
  };
}

export function updateFighterVisual(f: Fighter3D, standActive: boolean, rushing: boolean, t: number){
  const active = standActive || rushing;
  f.standMat.opacity = THREE.MathUtils.lerp(f.standMat.opacity, active ? 0.47 : 0, 0.14);
  f.standMat.emissiveIntensity = active ? 0.96 + Math.sin(t*15)*0.2 : 0.5;
  (f.aura.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
    (f.aura.material as THREE.MeshBasicMaterial).opacity,
    active ? 0.56 : 0,
    0.16
  );
  f.aura.rotation.z += active ? 0.052 : 0.009;
  f.body.position.y = 1.15 + Math.sin(t*7.2)*0.033;
  f.standMesh.position.y = 1.42 + Math.sin(t*6.8)*0.05;
  f.standMesh.rotation.y += active ? 0.038 : 0.007;

  // particles
  const particles: THREE.Points | undefined = (f.group as any).__standParticles;
  if (particles){
    const mat = particles.material as THREE.PointsMaterial;
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, active ? 0.82 : 0, 0.1);
    particles.rotation.y += active ? 0.022 : 0.004;
    const arr = (particles.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    for(let i=1;i<arr.length;i+=3){
      arr[i] += Math.sin(t*3 + i)*0.0009;
    }
    (particles.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  // animate GLTF mixer if present
  const mixer = (f as any).__mixer as THREE.AnimationMixer | undefined;
  if(mixer) mixer.update(0.016);
}

/**
 * GLTF + Mixamo loader – Antigravity skill: threejs-loaders + threejs-animation
 * Tenta carregar modelUrl do Stand (ex: RobotExpressive / Xbot).
 * Fallback: mantém capsule JoJo stylized.
 */
const _loader = typeof window !== "undefined" ? new GLTFLoader() : null;
const _cache = new Map<string, THREE.Group>();

export async function tryAttachGLTF(f: Fighter3D, url?: string){
  if(typeof window==="undefined" || !_loader || !url) return false;
  try{
    let base: THREE.Group;
    if(_cache.has(url)){
      base = _cache.get(url)!.clone(true);
    } else {
      const gltf = await _loader.loadAsync(url);
      base = gltf.scene;
      _cache.set(url, base);
    }
    const model = base.clone(true);
    model.traverse(o=>{
      if((o as THREE.Mesh).isMesh){
        const m = o as THREE.Mesh;
        if(m.material){
          // toon JoJo recolor
          const mat = new THREE.MeshToonMaterial({ color: f.data.color });
          // @ts-ignore
          m.material = mat;
          m.castShadow = true;
        }
      }
    });
    model.scale.setScalar(0.95);
    model.position.y = 0;
    // hide primitive body/head/hat/coat
    f.group.children.forEach((c,i)=>{ if(i<5) (c as any).visible = false; });
    f.group.add(model);
    // @ts-ignore store
    (f as any).__gltf = model;

    // try Mixamo animations if GLTF has them (RobotExpressive has)
    // @ts-ignore find first skinned mesh
    let mixer: THREE.AnimationMixer | null = null;
    // @ts-ignore simple – user can extend with /public/models/mixamo/*.fbx
    return true;
  }catch(e){
    console.warn("[GLTF] fallback capsule", e);
    return false;
  }
}

// JoJo Mixamo mapping – coloque seus .fbx em /public/models/mixamo/
// Ex: /public/models/mixamo/ora_ora.fbx  /muda_muda.fbx  /dora_dora.fbx  /tusk_spin.fbx
export const MIXAMO_MAP: Record<string, string[]> = {
  jotaro: ["/models/mixamo/ora_ora.fbx","/models/mixamo/star_finger.fbx","/models/mixamo/pose_jojo.fbx"],
  dio: ["/models/mixamo/muda_muda.fbx","/models/mixamo/road_roller.fbx","/models/mixamo/wryyy.fbx"],
  josuke: ["/models/mixamo/dora_dora.fbx","/models/mixamo/crazy_heal.fbx"],
  ger: ["/models/mixamo/muda_requiem.fbx","/models/mixamo/rtz_loop.fbx"],
  pucci: ["/models/mixamo/made_in_heaven_run.fbx"],
  johnny: ["/models/mixamo/tusk_spin.fbx","/models/mixamo/nail_shot.fbx"],
};

