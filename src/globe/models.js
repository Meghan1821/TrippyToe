import {
  BoxGeometry, Color, ConeGeometry, CylinderGeometry, Float32BufferAttribute, IcosahedronGeometry,
  Matrix4, Quaternion, SphereGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Small landmarks, clouds and the plane, built from simple shapes. Colours are stored on the
 * vertices and each group is merged into one shape, so the whole globe is a handful of draw calls.
 * Landmarks stand on y = 0 and are about 1 unit tall.
 */
const paint = (geometry, color) => {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const { r, g: green, b } = new Color(color);
  const count = g.attributes.position.count;
  g.setAttribute('color', new Float32BufferAttribute(Array.from({ length: count }, () => [r, green, b]).flat(), 3));
  g.deleteAttribute('uv');
  return g;
};
const box = (color, w, h, d, x = 0, y = 0, z = 0) => paint(new BoxGeometry(w, h, d).translate(x, y + h / 2, z), color);
const tube = (color, top, bottom, h, x = 0, y = 0, z = 0, sides = 12) =>
  paint(new CylinderGeometry(top, bottom, h, sides).translate(x, y + h / 2, z), color);
const pyramid = (color, width, h, x = 0, y = 0, z = 0) =>
  paint(new ConeGeometry(width * Math.SQRT1_2, h, 4).rotateY(Math.PI / 4).translate(x, y + h / 2, z), color);
const dome = (color, r, x = 0, y = 0, z = 0, stretch = 1) =>
  paint(new SphereGeometry(r, 16, 10).scale(1, stretch, 1).translate(x, y, z), color);
const corners = (d, make) => [[-d, -d], [d, -d], [-d, d], [d, d]].flatMap(([x, z]) => make(x, z));

const eiffelTower = () => {
  const iron = '#cf9468';
  const leg = (x, z) => {
    const g = new CylinderGeometry(0.05, 0.075, 0.46, 4);
    g.rotateX(-Math.sign(z) * 0.2).rotateZ(Math.sign(x) * 0.2).translate(x, 0.19, z);
    return paint(g, iron);
  };
  return [
    ...corners(0.13, leg),
    box('#eebd93', 0.3, 0.035, 0.3, 0, 0.36), tube(iron, 0.07, 0.15, 0.27, 0, 0.39, 0, 4),
    box('#eebd93', 0.17, 0.03, 0.17, 0, 0.65), tube(iron, 0.02, 0.075, 0.45, 0, 0.68, 0, 4),
  ];
};

const tajMahal = () => [
  box('#d98f6d', 1.05, 0.06, 1.05), box('#fffaf2', 0.6, 0.34, 0.6, 0, 0.06),
  box('#cfd9dc', 0.17, 0.24, 0.62, 0, 0.06), box('#cfd9dc', 0.62, 0.24, 0.17, 0, 0.06),
  tube('#fffaf2', 0.17, 0.17, 0.1, 0, 0.4), dome('#fffaf2', 0.22, 0, 0.6, 0, 1.15), tube('#d9a441', 0.004, 0.016, 0.14, 0, 0.84),
  ...corners(0.22, (x, z) => dome('#fffaf2', 0.08, x, 0.44, z)),
  ...corners(0.46, (x, z) => [tube('#fffaf2', 0.028, 0.038, 0.58, x, 0.06, z), dome('#fffaf2', 0.045, x, 0.66, z)]),
];

const pyramids = () => [
  pyramid('#e5b670', 0.85, 0.62), pyramid('#d9a55d', 0.55, 0.4, 0.6, 0, 0.22), pyramid('#ecc384', 0.36, 0.26, -0.42, 0, 0.5),
];

const skyscraper = () => [
  tube('#c5dbe2', 0.2, 0.24, 0.3, 0, 0, 0, 6), tube('#dcebef', 0.14, 0.18, 0.35, 0.02, 0.3, 0, 6),
  tube('#c5dbe2', 0.085, 0.12, 0.3, 0, 0.65, 0, 6), tube('#f7fbfc', 0.008, 0.05, 0.4, 0, 0.95, 0, 6),
];

const palmIsland = () => {
  const leaf = (i) => paint(new ConeGeometry(0.09, 0.42, 4).scale(1, 1, 0.3).rotateX(Math.PI / 2 + 0.35).translate(0, 0, 0.2)
    .rotateY((i * Math.PI * 2) / 6).translate(0.13, 0.7, 0), i % 2 ? '#3f8f68' : '#57a87d');
  return [
    dome('#f6dfb0', 0.42, 0, 0, 0, 0.22), paint(new CylinderGeometry(0.03, 0.05, 0.72, 6).rotateZ(-0.18).translate(0.06, 0.36, 0), '#9b6b45'),
    ...Array.from({ length: 6 }, (_, i) => leaf(i)),
  ];
};

const pagoda = () => [0, 1, 2, 3].flatMap((i) => {
  const s = 1 - i * 0.18;
  return [
    box('#fff4e6', 0.34 * s, 0.2, 0.34 * s, 0, i * 0.23),
    tube('#c4431a', 0.12 * s, 0.42 * s, 0.09, 0, i * 0.23 + 0.17, 0, 4),
  ];
}).concat(tube('#d9a441', 0.006, 0.02, 0.25, 0, 0.93));

const newYork = () => [
  box('#e9d8c4', 0.34, 0.45, 0.34), box('#dcc5ab', 0.24, 0.28, 0.24, 0, 0.45), box('#e9d8c4', 0.14, 0.12, 0.14, 0, 0.73),
  tube('#8aa4ae', 0.006, 0.03, 0.28, 0, 0.85), box('#8fb0bd', 0.2, 0.42, 0.2, 0.32, 0, 0.12), box('#b9ced6', 0.17, 0.32, 0.2, -0.3, 0, 0.18),
];

const machuPicchu = () => [
  tube('#6f9f7c', 0.42, 0.52, 0.12, 0, 0, 0, 7), tube('#cdbf9f', 0.34, 0.42, 0.1, 0, 0.12, 0, 7),
  tube('#6f9f7c', 0.27, 0.34, 0.1, 0, 0.22, 0, 7), tube('#4f8563', 0.02, 0.24, 0.62, -0.1, 0.32, -0.1, 6),
  box('#e6d9bd', 0.14, 0.1, 0.1, 0.14, 0.32, 0.08),
];

const operaHouse = () => {
  const sail = (x, s) => paint(new SphereGeometry(0.34 * s, 14, 8, 0, Math.PI).scale(0.62, 1.25, 1).rotateY(Math.PI / 2).rotateZ(-0.5).translate(x, 0.12, 0), '#fffaf2');
  return [box('#d8a98a', 1.05, 0.12, 0.55), sail(-0.25, 1), sail(0.05, 0.82), sail(0.3, 0.62)];
};

const christStatue = () => [
  tube('#5b946d', 0.08, 0.42, 0.42, 0, 0, 0, 7), box('#dfe6e4', 0.13, 0.1, 0.13, 0, 0.42),
  tube('#fffaf2', 0.05, 0.075, 0.36, 0, 0.52), box('#fffaf2', 0.52, 0.06, 0.07, 0, 0.77), dome('#fffaf2', 0.052, 0, 0.93),
];

const tableMountain = () => [
  tube('#8d9f7c', 0.42, 0.62, 0.36, 0, 0, 0, 8), tube('#c9b48f', 0.4, 0.43, 0.06, 0, 0.36, 0, 8), pyramid('#7c9470', 0.34, 0.34, 0.58, 0, 0.1),
];

export const LANDMARKS = {
  'paris': { build: eiffelTower, size: 0.3 },
  'taj-mahal': { build: tajMahal, size: 0.21 },
  'egypt-cairo': { build: pyramids, size: 0.21 },
  'uae-dubai': { build: skyscraper, size: 0.2 },
  'maldives': { build: palmIsland, size: 0.2 },
  'tokyo': { build: pagoda, size: 0.23 },
  'new-york': { build: newYork, size: 0.23 },
  'peru-machu-picchu': { build: machuPicchu, size: 0.21 },
  'australia-sydney': { build: operaHouse, size: 0.19 },
  'brazil-rio': { build: christStatue, size: 0.24 },
  'south-africa-cape-town': { build: tableMountain, size: 0.18 },
};

const UP = new Vector3(0, 1, 0);
const standingOn = (normal, size, spin = 0) => new Matrix4()
  .makeTranslation(normal)
  .multiply(new Matrix4().makeRotationFromQuaternion(new Quaternion().setFromUnitVectors(UP, normal)))
  .multiply(new Matrix4().makeRotationY(spin))
  .scale(new Vector3(size, size, size));

/** All landmarks as one shape. `at(id)` gives the spot on the unit globe. */
export const buildLandmarks = (at) => mergeGeometries(Object.entries(LANDMARKS).map(([id, { build, size }]) =>
  mergeGeometries(build()).applyMatrix4(standingOn(at(id), size))));

export function buildClouds() {
  const spots = [[52, -30], [12, -48], [-14, 8], [8, 52], [42, 100], [-22, 92], [22, 150], [-38, -110], [30, -140], [58, 40]];
  return mergeGeometries(spots.map(([lat, lon], i) => {
    const puffs = [[0, 0, 0, 0.055], [0.055, -0.006, 0.01, 0.042], [-0.058, -0.008, 0, 0.04], [0.02, -0.004, 0.045, 0.036]]
      .map(([x, y, z, r]) => paint(new IcosahedronGeometry(r, 2).scale(1, 0.72, 1).translate(x, y, z), '#ffffff'));
    const normal = new Vector3().setFromSphericalCoords(1, ((90 - lat) * Math.PI) / 180, (lon * Math.PI) / 180);
    return mergeGeometries(puffs).applyMatrix4(standingOn(normal, 1 + (i % 3) * 0.18, i)).translate(...normal.multiplyScalar(0.13));
  }));
}

/** Seen from above: nose towards +x, wings along y, top towards +z */
export function buildPlane() {
  const white = '#ffffff', ember = '#c4431a';
  const wing = (side) => {
    const g = new BoxGeometry(0.2, 0.62, 0.025, 1, 1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { // taper and sweep the wing back towards its tip
      const outer = p.getY(i) > 0;
      p.setXYZ(i, (outer ? p.getX(i) * 0.42 - 0.3 : p.getX(i)), (p.getY(i) + 0.31) * side, p.getZ(i));
    }
    if (side < 0) { // mirroring turns the faces inside out, so swap two corners of each
      const index = g.index.array;
      for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
    }
    g.computeVertexNormals();
    return g;
  };
  return mergeGeometries([
    paint(new CylinderGeometry(0.075, 0.075, 0.72, 14).rotateZ(Math.PI / 2), white),
    paint(new SphereGeometry(0.075, 14, 10).scale(2.1, 1, 1).translate(0.36, 0, 0), white),
    paint(new ConeGeometry(0.075, 0.34, 14).rotateZ(Math.PI / 2).translate(-0.53, 0, 0), white),
    ...[1, -1].flatMap(side => [
      paint(wing(side).translate(0.08, 0, 0), '#e4edf0'),
      paint(wing(side).scale(0.55, 0.42, 1).translate(-0.52, 0, 0.02), ember),
      paint(new CylinderGeometry(0.036, 0.03, 0.17, 10).rotateZ(Math.PI / 2).translate(0.1, side * 0.22, -0.045), ember),
    ]),
    paint(new BoxGeometry(0.17, 0.022, 0.2).translate(-0.6, 0, 0.12), ember),
  ]);
}

/** Dotted route behind the plane, on the circle it flies */
export const buildTrail = (radius) => mergeGeometries(Array.from({ length: 26 }, (_, i) => {
  const angle = -0.17 - i * 0.052;
  return paint(new SphereGeometry(0.0085 * (1 - i / 30), 6, 5).translate(Math.sin(angle) * radius, 0, Math.cos(angle) * radius), '#ffd9c2');
}));
