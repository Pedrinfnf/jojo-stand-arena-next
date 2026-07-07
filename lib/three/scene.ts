import * as THREE from "three";

export type SceneBundle = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  clock: THREE.Clock;
};

export function createMoriohScene(canvas: HTMLCanvasElement): SceneBundle {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0018);
  scene.fog = new THREE.FogExp2(0x160030, 0.022);

  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 220);
  camera.position.set(0, 5.8, 9.6);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.85));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  // JoJo dramatic 3-point
  scene.add(new THREE.AmbientLight(0x5d3a9a, 0.56));
  const key = new THREE.DirectionalLight(0xfff0d5, 1.42);
  key.position.set(9,15,7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 45;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x8f5dff, 0.92);
  rim.position.set(-10,7,-9);
  scene.add(rim);

  const center = new THREE.PointLight(0xff4d9a, 0.9, 34, 2);
  center.position.set(0,2.4,0);
  scene.add(center);

  // Arena – Morioh
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(23.5, 96),
    new THREE.MeshStandardMaterial({ color: 0x241438, roughness: 0.78, metalness: 0.14 })
  );
  floor.rotation.x = -Math.PI/2;
  floor.receiveShadow = true;
  scene.add(floor);

  // gold ring
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(22.6, 23.5, 116),
    new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.31, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI/2;
  ring.position.y = 0.015;
  scene.add(ring);

  // subtle grid
  const grid = new THREE.GridHelper(46, 46, 0x552288, 0x31164a);
  // @ts-ignore
  grid.material.opacity = 0.18;
  // @ts-ignore
  grid.material.transparent = true;
  grid.position.y = 0.012;
  scene.add(grid);

  // Morioh buildings – low poly
  const buildingMat = new THREE.MeshStandardMaterial({ color: 0x1b1430, roughness: 0.92 });
  for (let i=0;i<34;i++){
    const a = (i/34)*Math.PI*2;
    const r = 27 + Math.random()*5.5;
    const h = 3.2 + Math.random()*9;
    const w = 1.2 + Math.random()*1.1;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), buildingMat);
    b.position.set(Math.cos(a)*r, h/2, Math.sin(a)*r);
    b.castShadow = true;
    b.receiveShadow = true;
    scene.add(b);
    // windows glow
    if (Math.random() > 0.55) {
      const win = new THREE.Mesh(
        new THREE.PlaneGeometry(w*0.52, 0.42),
        new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent:true, opacity: 0.72 })
      );
      win.position.set(Math.cos(a)*r*0.995, 1.6 + Math.random()* (h-2), Math.sin(a)*r*0.995 - 0.01);
      win.lookAt(0, win.position.y, 0);
      scene.add(win);
    }
  }

  // clock tower – Morioh landmark
  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 12, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x302048, roughness: .85 })
  );
  tower.position.set(0,6, -30);
  tower.castShadow = true;
  scene.add(tower);

  const clock = new THREE.Clock();
  return { scene, camera, renderer, clock };
}

export function resizeBundle(b: SceneBundle){
  b.camera.aspect = window.innerWidth / window.innerHeight;
  b.camera.updateProjectionMatrix();
  b.renderer.setSize(window.innerWidth, window.innerHeight);
}
