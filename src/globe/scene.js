import {
  AmbientLight, BackSide, Color, DirectionalLight, Group, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera,
  Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';
import { destinationCoordinates } from '../data/coordinates';
import { LANDMARKS, buildClouds, buildLandmarks, buildPlane, buildTrail } from './models';

const RAD = Math.PI / 180;
const DISTANCE = 6;            // camera to globe centre; the globe's radius is 1
const FLY_DISTANCE = 2.7;
const FLY_MS = 1050;
const SPIN = 0.07;             // radians a second
const ORBIT = 1.36;
const HOME_VIEW = { lat: 20, lon: 40 };

const spotOnGlobe = (lat, lon) => new Vector3().setFromSphericalCoords(1, (90 - lat) * RAD, (lon + 90) * RAD);
const landmarkSpot = (id) => spotOnGlobe(...destinationCoordinates[id]);
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a, b, t) => a + (b - a) * t;

/**
 * The home page globe. `layout()` returns { width, height, x, y, radius } in pixels: the size of
 * the canvas and where the globe sits in it. `onFrame` gets the landmarks' places on screen.
 * Throws if the browser can't do WebGL.
 */
export async function createGlobe({ canvas, layout, onFrame, calm }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const loader = new TextureLoader();
  const [map, relief] = await Promise.all([loader.loadAsync('/globe.jpg'), loader.loadAsync('/globe-relief.jpg')]);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 20);
  const sun = new DirectionalLight('#ffe3c8', 3.1);
  sun.position.set(3.5, 3, 4);
  const rim = new DirectionalLight('#f79a6a', 1.6);
  rim.position.set(4, -1.5, -2);
  scene.add(new HemisphereLight('#dceff7', '#7d9aa8', 1.9), new AmbientLight('#ffffff', 0.35), sun, rim);

  const tilt = new Group();   // leans the globe towards or away from us
  const globe = new Group();  // turns it
  tilt.add(globe);
  scene.add(tilt);

  const solid = new MeshStandardMaterial({ vertexColors: true, roughness: 0.75, flatShading: true });
  const soft = new MeshStandardMaterial({ vertexColors: true, roughness: 1, emissive: '#7d98a6', emissiveIntensity: 0.25 });
  // The texture's left edge is longitude -180, which three.js puts at the same spot as spotOnGlobe
  const earth = new Mesh(
    new SphereGeometry(1, 72, 48),
    new MeshStandardMaterial({ map, bumpMap: relief, bumpScale: 5, roughness: 0.72 }),
  );
  const clouds = new Mesh(buildClouds(), soft);
  globe.add(earth, new Mesh(buildLandmarks(landmarkSpot), solid), clouds);

  const haze = new Mesh(new SphereGeometry(1.09, 48, 32), new ShaderMaterial({
    side: BackSide, transparent: true, depthWrite: false,
    uniforms: { tint: { value: new Color('#bfe3ee') } },
    vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform vec3 tint; varying vec3 n; varying vec3 v; void main(){ float d = max(dot(n, v), 0.); gl_FragColor = vec4(tint, smoothstep(0., .42, d) * .5); }',
  }));
  scene.add(haze);

  const orbit = new Group();
  const plane = new Mesh(buildPlane(), solid);
  plane.position.z = ORBIT;
  plane.scale.setScalar(0.3);
  const flightPath = new Group();
  flightPath.rotation.set(0.42, 0, 0.36);
  orbit.add(plane, new Mesh(buildTrail(ORBIT), soft));
  flightPath.add(orbit);
  scene.add(flightPath);

  const facing = (lat, lon) => ({ yaw: -(lon + 90) * RAD, pitch: lat * RAD });
  const view = { ...facing(HOME_VIEW.lat, HOME_VIEW.lon), zoom: 0 };
  let place = null;      // canvas layout
  let push = 0;          // leftover spin from a drag, radians a second
  let drag = null;
  let flight = null;
  let entered = calm ? 1 : 0;
  let raf = 0;
  let last = 0;
  let active = false;
  let sharpness = 1.75;  // most canvas pixels per CSS pixel; drops to 1 on a slow device
  let frames = 0;
  let slowFrames = 0;
  let disposed = false;

  const tops = Object.entries(LANDMARKS).map(([id, { size }]) => ({ id, normal: landmarkSpot(id), top: 1 + size * 1.05 }));
  const point = new Vector3();

  const resize = () => {
    place = layout();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, sharpness));
    renderer.setSize(place.width, place.height, false);
    if (!raf) draw();
  };

  function draw() {
    const { width, height, x, y, radius } = place;
    const t = view.zoom;
    const rise = 1 - (1 - entered) ** 3;
    // Focal length in pixels that makes the globe's outline exactly `radius` wide at rest
    const focal = radius * Math.sqrt(DISTANCE ** 2 - 1);
    camera.fov = (2 * Math.atan(height / 2 / focal)) / RAD;
    camera.aspect = width / height;
    camera.position.z = mix(DISTANCE, FLY_DISTANCE, t);
    camera.setViewOffset(width, height, width / 2 - mix(x, width / 2, t), height / 2 - mix(y, height / 2, t) - (1 - rise) * radius * 0.7, width, height);

    tilt.rotation.x = view.pitch;
    globe.rotation.y = view.yaw - (1 - rise) * 1.6;
    renderer.render(scene, camera);

    onFrame(tops.map(({ id, normal, top }) => {
      point.copy(normal).multiplyScalar(top);
      globe.localToWorld(point);
      const front = point.z / top;
      point.project(camera);
      return { id, front: entered < 1 || t > 0 ? 0 : front, x: (point.x + 1) * width / 2, y: (1 - point.y) * height / 2 };
    }));
  }

  function step(now) {
    raf = requestAnimationFrame(step);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (dt > 0.03) slowFrames++;
    if (++frames === 60) {
      if (slowFrames > 30 && sharpness > 1) { sharpness = 1; resize(); }
      frames = slowFrames = 0;
    }
    if (entered < 1) entered = Math.min(1, entered + dt / 1.5);
    if (flight) {
      const t = Math.min(1, (now - flight.start) / FLY_MS);
      const e = ease(t);
      view.yaw = mix(flight.from.yaw, flight.to.yaw, e);
      view.pitch = mix(flight.from.pitch, flight.to.pitch, e);
      view.zoom = e;
      if (t === 1) { flight.done(); flight = null; }
    } else if (!drag && view.zoom === 0) {
      push *= Math.exp(-3 * dt);
      view.yaw += dt * ((calm ? 0 : SPIN) + push);
    }
    if (!calm) {
      orbit.rotation.y += dt * 0.38;
      clouds.rotation.y += dt * 0.02;
    }
    plane.rotation.x = Math.sin(now / 1400) * 0.14;
    draw();
  }

  resize();
  return {
    resize,
    setActive(on) {
      if (disposed || on === active) return;
      active = on;
      cancelAnimationFrame(raf);
      raf = 0;
      last = performance.now();
      if (on) raf = requestAnimationFrame(step);
    },
    dragStart(px, py) { drag = { x: px, y: py, at: performance.now() }; push = 0; },
    dragMove(px, py) {
      if (!drag || flight) return;
      const now = performance.now();
      const turn = (px - drag.x) / place.radius;
      push = calm ? 0 : Math.max(-4, Math.min(4, (turn * 1000) / Math.max(now - drag.at, 8)));
      view.yaw += turn;
      view.pitch = Math.max(-0.7, Math.min(1.1, view.pitch + (py - drag.y) / place.radius));
      drag = { x: px, y: py, at: now };
    },
    dragEnd() {
      if (drag && performance.now() - drag.at > 80) push = 0; // held still before letting go
      drag = null;
    },
    /** Turns to a destination and moves in. Resolves straight away if we don't know where it is. */
    flyTo(id) {
      const spot = destinationCoordinates[id];
      if (!spot || !active || calm) return Promise.resolve();
      const to = facing(spot[0], spot[1]);
      to.pitch -= 0.5; // look at the landmark from the side rather than straight down
      to.yaw += Math.round((view.yaw - to.yaw) / (2 * Math.PI)) * 2 * Math.PI; // the short way round
      return new Promise(done => { flight = { from: { ...view }, to, start: performance.now(), done }; });
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      map.dispose();
      relief.dispose();
      renderer.dispose();
      // Phones allow only a few 3D canvases, so give this one back once it has left the page
      setTimeout(() => { if (!canvas.isConnected) renderer.forceContextLoss(); });
    },
  };
}
