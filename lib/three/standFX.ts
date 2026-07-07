import * as THREE from "three";

export function hitFlash(mesh: THREE.Mesh){
  const m = mesh.material as any;
  if(!m.emissive) return;
  const prev = m.emissive.getHex();
  m.emissive.setHex(0xffffff);
  setTimeout(()=> { try { m.emissive.setHex(prev); } catch {} }, 72);
}

export function spawnHitSparks(scene: THREE.Scene, pos: THREE.Vector3, color = 0xffd700){
  const g = new THREE.BufferGeometry();
  const c = 22;
  const p = new Float32Array(c*3);
  for(let i=0;i<c*3;i++) p[i] = (Math.random()-0.5)*0.95;
  g.setAttribute('position', new THREE.BufferAttribute(p,3));
  const mat = new THREE.PointsMaterial({ color, size:0.085, transparent:true, opacity:1 });
  const pts = new THREE.Points(g, mat);
  pts.position.copy(pos).add(new THREE.Vector3(0,1.35,0));
  scene.add(pts);
  let life = 0.22;
  const tick = () => {
    life -= 0.016;
    mat.opacity = life / 0.22;
    pts.position.y += 0.035;
    if(life > 0) requestAnimationFrame(tick);
    else scene.remove(pts);
  };
  tick();
}

export function timeStopVignette(on: boolean){
  const el = document.getElementById("timestop-fx");
  if(el) el.classList.toggle("on", on);
}
