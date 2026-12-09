import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { collectMaterials, findPaintMaterials, findHeadlightMaterials, applyPaintTarget, stepPaint, setHeadlightGlow } from './materials.js';
import { presetFor, downgrade } from './quality-manager.js';
import { asset, HDRI_URL } from '../core/config.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Modular Three.js automotive studio engine. One instance per canvas.
export class CarScene {
  constructor(canvas, { interactive = false, preserveDrawingBuffer = false, quality = 'high', onFpsLow = null } = {}) {
    this.canvas = canvas;
    this.interactive = interactive;
    this.quality = quality;
    this.onFpsLow = onFpsLow;
    this.model = null;
    this.paintMats = [];
    this.headlightMats = [];
    this.headlightsOn = false;
    this.autoRotate = false;
    this.scrollPoseT = 0;          // 0 = hero opening pose
    this.parallax = new THREE.Vector2(0, 0);
    this.parallaxTarget = new THREE.Vector2(0, 0);
    this._inView = true;
    this._raf = null;
    this._clock = new THREE.Clock();
    this._fpsFrames = 0; this._fpsTime = 0; this._fpsCooldown = 0;
    this._camTarget = V3(0, 0.55, 0);
    this._camPosTarget = null;
    this.baseRadius = 7.4;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = null; // transparent: page typography/poster live behind the car
    this.scene.fog = new THREE.Fog(0x060607, 16, 34);
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    this.camera.position.set(4.8, 1.7, 5.2);

    // Image-based lighting: RoomEnvironment fallback, HDRI upgrade when loaded.
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this._pmrem = pmrem;
    this._loadHDRI();

    this._buildStudio();
    this.applyQuality(quality);

    if (interactive) {
      this.controls = new OrbitControls(this.camera, canvas);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.06;
      this.controls.enablePan = false;
      this.controls.minDistance = 3.2;
      this.controls.maxDistance = 14;
      this.controls.maxPolarAngle = Math.PI * 0.52;
      this.controls.target.copy(this._camTarget);
      this.controls.autoRotateSpeed = 1.4;
    }

    this._resizeObserver = new ResizeObserver(() => this._resize());
    this._resizeObserver.observe(canvas.parentElement || canvas);
    this._visibility = new IntersectionObserver(([e]) => { this._inView = e.isIntersecting; }, { threshold: 0.02 });
    this._visibility.observe(canvas);
    this._resize();
    this._loop();
  }

  async _loadHDRI() {
    try {
      const tex = await new RGBELoader().loadAsync(asset(HDRI_URL));
      tex.mapping = THREE.EquirectangularReflectionMapping;
      this.scene.environment = tex;
      if ('environmentIntensity' in this.scene) this.scene.environmentIntensity = presetFor(this.quality).envIntensity;
    } catch { /* RoomEnvironment remains — graceful degradation */ }
  }

  _buildStudio() {
    const s = this.scene;
    this.keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    this.keyLight.position.set(4, 7, 3);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.left = -6; this.keyLight.shadow.camera.right = 6;
    this.keyLight.shadow.camera.top = 6; this.keyLight.shadow.camera.bottom = -6;
    this.keyLight.shadow.radius = 6;
    s.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0xff8a96, 2.0);
    this.rimLight.position.set(-6, 2.5, -4);
    s.add(this.rimLight);

    this.fillLight = new THREE.HemisphereLight(0xdfe6ee, 0x141518, 0.55);
    s.add(this.fillLight);

    this.accentLight = new THREE.PointLight(0xc90020, 7, 16, 1.6);
    this.accentLight.position.set(0, 0.6, -5.5);
    s.add(this.accentLight);

    // Reflective studio floor (env reflection + shadow, no Reflector cost).
    // Radial alphaMap fades the disc edge into the page background — no horizon seam.
    const alphaCanvas = document.createElement('canvas');
    alphaCanvas.width = alphaCanvas.height = 256;
    const actx = alphaCanvas.getContext('2d');
    const grad = actx.createRadialGradient(128, 128, 20, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,1)');
    grad.addColorStop(0.75, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    actx.fillStyle = grad; actx.fillRect(0, 0, 256, 256);
    const floorAlpha = new THREE.CanvasTexture(alphaCanvas);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x060607, metalness: 0.1, roughness: 0.75, envMapIntensity: 0.12, transparent: true, alphaMap: floorAlpha });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    floor.name = 'studio-floor';
    s.add(floor);
    this._floorMat = floorMat;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.18, 3.24, 96),
      new THREE.MeshBasicMaterial({ color: 0xc90020, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012;
    s.add(ring);
    this._ring = ring;

    // Visible strip-light softboxes (studio character; also appear in reflections)
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xf4f6f8 });
    const mkStrip = (x, y, z, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 0.5), stripMat);
      m.position.set(x, y, z); m.rotation.set(0, ry, 0); m.lookAt(0, 0.6, 0); s.add(m); return m;
    };
    this._strips = [mkStrip(-4.8, 4.9, -3.6, 0.6), mkStrip(4.8, 4.9, -3.6, -0.6)];
    this._strips.forEach((s) => { s.visible = false; }); // env map provides reflections; visible planes only clutter frame edges
    this._stripMat = stripMat;

    // Headlight beams (toggled with material glow when supported)
    this._beams = new THREE.Group();
    const beamMat = new THREE.SpotLight(0xffe9b8, 0, 14, 0.5, 0.6, 1.2);
    this._beamL = beamMat.clone(); this._beamR = beamMat.clone();
    this._beams.add(this._beamL, this._beamR);
    this._beams.visible = false;
    s.add(this._beams);
  }

  applyQuality(q) {
    this.quality = q;
    const p = presetFor(q);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.pixelRatio));
    if (p.shadowMap === 0) { this.renderer.shadowMap.enabled = false; this.keyLight.castShadow = false; }
    else {
      this.renderer.shadowMap.enabled = true; this.keyLight.castShadow = true;
      if (this.keyLight.shadow.mapSize.x !== p.shadowMap) {
        this.keyLight.shadow.mapSize.set(p.shadowMap, p.shadowMap);
        if (this.keyLight.shadow.map) { this.keyLight.shadow.map.dispose(); this.keyLight.shadow.map = null; }
      }
    }
    this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    this._resize();
  }

  get downgradedQuality() { return downgrade(this.quality); }

  async loadModel(url, { yaw = 0, onProgress = null } = {}) {
    this._disposeModel();
    const manager = new THREE.LoadingManager();
    if (onProgress) manager.onProgress = (_u, loaded, total) => onProgress(total ? loaded / total : 0);
    const loader = new GLTFLoader(manager);
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(asset(url));
    const root = gltf.scene;

    // Normalize: longest horizontal axis -> X, target length 4.5 units, grounded at y=0.
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const horizontalLongestIsZ = size.z > size.x;
    if (horizontalLongestIsZ) root.rotation.y = Math.PI / 2;
    root.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(root);
    const size2 = box2.getSize(new THREE.Vector3());
    const scale = 4.5 / Math.max(size2.x, size2.z, 0.001);
    root.scale.setScalar(scale);
    root.updateMatrixWorld(true);
    const box3 = new THREE.Box3().setFromObject(root);
    const c = box3.getCenter(new THREE.Vector3());
    root.position.x -= c.x; root.position.z -= c.z; root.position.y -= box3.min.y;
    root.rotation.y += yaw;

    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true; o.receiveShadow = true;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (!m) continue;
          if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
            m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, 0.9);
          }
        }
      }
    });

    // Upgrade paint to physical clearcoat when the source material allows it.
    const all = collectMaterials(root);
    this.paintMats = findPaintMaterials(all);
    for (const m of this.paintMats) {
      m.metalness = m.metalness ?? 0.8;
      m.roughness = m.roughness ?? 0.35;
      m.envMapIntensity = 1.15;
      if ('clearcoat' in m) m.clearcoat = 1.0;
    }
    this.headlightMats = findHeadlightMaterials(all);
    this._allMats = all;
    this.model = root;
    this.modelDims = { length: 4.5, width: size2.z * scale, height: size2.y * scale };
    this.scene.add(root);
    this._placeBeams();
    return { paintCount: this.paintMats.length, headlightsSupported: this.headlightMats.length > 0, dims: this.modelDims };
  }

  _placeBeams() {
    if (!this.model) return;
    const y = 0.62, z = 0.78, x = 2.32;
    this._beamL.position.set(x, y, z); this._beamL.target.position.set(x + 6, 0.15, z + 1.2);
    this._beamR.position.set(x, y, -z); this._beamR.target.position.set(x + 6, 0.15, -z - 1.2);
    this._beams.add(this._beamL.target, this._beamR.target);
  }

  setPaint(paint, finish = 'glossy') { applyPaintTarget(this.paintMats, paint, finish); }
  setHeadlights(on) {
    this.headlightsOn = on;
    setHeadlightGlow(this.headlightMats, on);
    this._beams.visible = on && this.headlightMats.length > 0;
    this._beamL.intensity = this._beamR.intensity = on ? 60 : 0;
  }

  setLighting(mode) {
    const night = mode === 'studio', day = mode === 'daylight', neon = mode === 'neon';
    this.scene.fog.color.set(day ? 0x2b2e33 : 0x060607);
    this.scene.fog.far = day ? 60 : 36;
    this.keyLight.intensity = day ? 1.9 : 2.4;
    this.keyLight.color.set(day ? 0xfff2e0 : 0xffffff);
    this.rimLight.intensity = neon ? 3.4 : day ? 0.7 : 2.0;
    this.rimLight.color.set(neon ? 0x7ab8ff : 0xff8a96);
    this.fillLight.intensity = day ? 1.5 : neon ? 0.3 : 0.55;
    this.accentLight.intensity = neon ? 14 : day ? 0 : 7;
    this.accentLight.color.set(neon ? 0xff263f : 0xc90020);
    this._ring.material.color.set(neon ? 0xff263f : 0xc90020);
    this._ring.material.opacity = neon ? 0.85 : 0.38;
    this._stripMat.color.set(neon ? 0xff5a6e : day ? 0xffffff : 0xf4f6f8);
    this._strips.forEach((s) => { s.visible = false; }); // always hidden: env map provides reflections
    if ('environmentIntensity' in this.scene) this.scene.environmentIntensity = presetFor(this.quality).envIntensity * (day ? 1.35 : 1);
    this._floorMat.roughness = day ? 0.8 : 0.75;
    this._floorMat.envMapIntensity = day ? 0.22 : 0.12;
  }

  cameraView(name) {
    const R = this.baseRadius;
    const views = {
      front:    { pos: V3(R, 1.5, 0),     tgt: V3(0, 0.55, 0) },
      rear:     { pos: V3(-R, 1.5, 0),    tgt: V3(0, 0.55, 0) },
      left:     { pos: V3(0, 1.4, R),     tgt: V3(0, 0.55, 0) },
      right:    { pos: V3(0, 1.4, -R),    tgt: V3(0, 0.55, 0) },
      front34:  { pos: V3(R * 0.72, 1.7, R * 0.72), tgt: V3(0, 0.55, 0) },
      rear34:   { pos: V3(-R * 0.72, 1.8, R * 0.72), tgt: V3(0, 0.55, 0) },
      wheel:    { pos: V3(2.1, 0.55, 2.5), tgt: V3(1.45, 0.35, 0.8) },
      hero:     { pos: V3(R * 0.66, 1.55, R * 0.74), tgt: V3(0, 0.55, 0) },
    };
    const v = views[name] || views.hero;
    this._camPosTarget = v.pos; this._camTarget.copy(v.tgt);
    if (this.controls) this.controls.target.copy(v.tgt);
  }

  applyScrollPose(t) { this.scrollPoseT = THREE.MathUtils.clamp(t, 0, 1); }
  setParallax(x, y) { this.parallaxTarget.set(x, y); }

  _poseForScroll(t) {
    // Keyframed cinematic pass: front 3/4 -> side profile -> rear 3/4 -> closer detail.
    const R = this.baseRadius;
    const keys = [
      { t: 0.0, pos: V3(R * 0.66, 1.55, R * 0.74) },
      { t: 0.35, pos: V3(0.4, 1.25, R * 1.02) },
      { t: 0.7, pos: V3(-R * 0.7, 1.75, R * 0.72) },
      { t: 1.0, pos: V3(-R * 0.45, 1.1, R * 0.55) },
    ];
    let a = keys[0], b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i].t && t <= keys[i + 1].t) { a = keys[i]; b = keys[i + 1]; break; }
    const f = THREE.MathUtils.clamp((t - a.t) / Math.max(0.0001, b.t - a.t), 0, 1);
    const e = f * f * (3 - 2 * f);
    return a.pos.clone().lerp(b.pos, e);
  }

  screenshot() {
    this.renderer.render(this.scene, this.camera);
    return new Promise((res) => this.canvas.toBlob((b) => res(b), 'image/png'));
  }

  _resize() {
    const parent = this.canvas.parentElement;
    const w = parent?.clientWidth || this.canvas.clientWidth || 800;
    const h = parent?.clientHeight || this.canvas.clientHeight || 500;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Portrait phones: widen framing so the car is never clipped.
    this.camera.fov = this.camera.aspect < 0.85 ? 52 : this.camera.aspect < 1.25 ? 44 : 38;
    this.camera.updateProjectionMatrix();
  }

  _loop() {
    this._raf = requestAnimationFrame(() => this._loop());
    const dt = Math.min(this._clock.getDelta(), 0.05);
    if (!this._inView && !this.interactive) return;               // hero: pause off-screen
    if (document.hidden) return;                                  // pause hidden tab
    if (this.interactive && !this._inView) return;                // showroom: pause off-screen

    if (this.model && this.autoRotate) this.model.rotation.y += dt * 0.45;
    stepPaint(this.paintMats, dt);

    // FPS monitor -> graceful auto-downgrade (only in auto mode, set by caller via onFpsLow)
    this._fpsFrames++; this._fpsTime += dt; this._fpsCooldown -= dt;
    if (this._fpsTime >= 3) {
      const fps = this._fpsFrames / this._fpsTime;
      this._fpsFrames = 0; this._fpsTime = 0;
      if (fps < 24 && this._fpsCooldown <= 0 && this.onFpsLow) { this._fpsCooldown = 5; this.onFpsLow(fps); }
    }

    if (this.controls) {
      this.controls.autoRotate = this.autoRotate && this._inView;
      this.controls.update();
    } else if (this.model) {
      // Hero: scroll-choreographed camera + pointer parallax (lerped, never jerky)
      this.parallax.lerp(this.parallaxTarget, Math.min(1, dt * 4));
      const pos = this._poseForScroll(this.scrollPoseT);
      pos.x += this.parallax.x * 0.7; pos.y += -this.parallax.y * 0.45;
      this.camera.position.lerp(pos, Math.min(1, dt * 5));
      this.camera.lookAt(this._camTarget);
    }
    if (this._camPosTarget && this.controls) {
      this.camera.position.lerp(this._camPosTarget, Math.min(1, dt * 5));
      if (this.camera.position.distanceTo(this._camPosTarget) < 0.03) this._camPosTarget = null;
    }
    this.renderer.render(this.scene, this.camera);
  }

  _disposeModel() {
    if (!this.model) return;
    this.model.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
          if (!m) return;
          for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) m[k]?.dispose?.();
          m.dispose?.();
        });
      }
    });
    this.scene.remove(this.model);
    this.model = null; this.paintMats = []; this.headlightMats = []; this._allMats = [];
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._resizeObserver?.disconnect(); this._visibility?.disconnect();
    this.controls?.dispose();
    this._disposeModel();
    this._pmrem?.dispose();
    this.renderer.dispose();
  }
}

export { V3 };
