import {
  Ce,
  I,
  R,
  Se,
  Te,
  ee,
  t,
  ve,
  we
} from "./chunk-JN3JMODA.js";
import {
  GLTFLoader,
  estimateBytesUsed
} from "./chunk-JXJQJDWF.js";
import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  DefaultLoadingManager,
  Euler,
  EventDispatcher,
  Frustum,
  Group,
  ImageBitmapLoader,
  InstancedMesh,
  Loader,
  LoadingManager,
  MathUtils,
  Matrix3,
  Matrix4,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  Ray,
  Raycaster,
  ShaderMaterial,
  Sphere,
  Spherical,
  Texture,
  TextureLoader,
  TextureUtils,
  Vector2,
  Vector3
} from "./chunk-YKMHCETW.js";

// ../../../../../../../abanasiömulasyonv2/node_modules/3d-tiles-renderer/build/renderer-DoMgZse-.js
var ye = class extends Se {
  constructor(e = DefaultLoadingManager) {
    super(), this.manager = e, this.adjustmentTransform = new Matrix4();
  }
  parse(e) {
    let t2 = super.parse(e), n = t2.glbBytes.slice().buffer;
    return new Promise((e2, r) => {
      let i = this.manager, a = this.fetchOptions, o = i.getHandler("path.gltf") || new GLTFLoader(i);
      a.credentials === "include" && a.mode === "cors" && o.setCrossOrigin("use-credentials"), "credentials" in a && o.setWithCredentials(a.credentials === "include"), a.headers && o.setRequestHeader(a.headers);
      let s = this.workingPath;
      !/[\\/]$/.test(s) && s.length && (s += "/");
      let c = this.adjustmentTransform;
      o.parse(n, s, (n2) => {
        let { batchTable: r2, featureTable: i2 } = t2, { scene: a2 } = n2, o2 = i2.getData("RTC_CENTER", 1, "FLOAT", "VEC3");
        o2 && (a2.position.x += o2[0], a2.position.y += o2[1], a2.position.z += o2[2]), n2.scene.updateMatrix(), n2.scene.matrix.multiply(c), n2.scene.matrix.decompose(n2.scene.position, n2.scene.quaternion, n2.scene.scale), n2.batchTable = r2, n2.featureTable = i2, a2.batchTable = r2, a2.featureTable = i2, e2(n2);
      }, r);
    });
  }
};
function be(e) {
  let t2 = e >> 11, n = e >> 5 & 63, r = e & 31;
  return [
    Math.round(t2 / 31 * 255),
    Math.round(n / 63 * 255),
    Math.round(r / 31 * 255)
  ];
}
var xe = new Vector2();
function Se2(e, t2, n = new Vector3()) {
  xe.set(e, t2).divideScalar(255).multiplyScalar(2).subScalar(1), n.set(xe.x, xe.y, 1 - Math.abs(xe.x) - Math.abs(xe.y));
  let r = MathUtils.clamp(-n.z, 0, 1);
  return n.x >= 0 ? n.setX(n.x - r) : n.setX(n.x + r), n.y >= 0 ? n.setY(n.y - r) : n.setY(n.y + r), n.normalize(), n;
}
var Ce2 = {
  RGB: "color",
  POSITION: "position"
};
var we2 = class extends we {
  constructor(e = DefaultLoadingManager) {
    super(), this.manager = e;
  }
  parse(e) {
    return super.parse(e).then(async (e2) => {
      let { featureTable: t2, batchTable: n } = e2, r = new PointsMaterial(), i = t2.header.extensions, a = new Vector3(), o;
      if (i && i["3DTILES_draco_point_compression"]) {
        let { byteOffset: e3, byteLength: n2, properties: a2 } = i["3DTILES_draco_point_compression"], s2 = this.manager.getHandler("draco.drc");
        if (s2 == null) throw Error("PNTSLoader: dracoLoader not available.");
        let c2 = {};
        for (let e4 in a2) if (e4 in Ce2 && e4 in a2) {
          let t3 = Ce2[e4];
          c2[t3] = a2[e4];
        }
        let l = {
          attributeIDs: c2,
          attributeTypes: {
            position: "Float32Array",
            color: "Uint8Array"
          },
          useUniqueIDs: true
        }, u = t2.getBuffer(e3, n2);
        o = await s2.decodeGeometry(u, l), o.attributes.color && (r.vertexColors = true);
      } else {
        let e3 = t2.getData("POINTS_LENGTH"), n2 = t2.getData("POSITION", e3, "FLOAT", "VEC3"), i2 = t2.getData("NORMAL", e3, "FLOAT", "VEC3"), s2 = t2.getData("NORMAL_OCT16P", e3, "UNSIGNED_BYTE", "VEC2"), c2 = t2.getData("RGB", e3, "UNSIGNED_BYTE", "VEC3"), l = t2.getData("RGBA", e3, "UNSIGNED_BYTE", "VEC4"), f = t2.getData("RGB565", e3, "UNSIGNED_SHORT", "SCALAR"), m = t2.getData("CONSTANT_RGBA", e3, "UNSIGNED_BYTE", "VEC4"), h = t2.getData("POSITION_QUANTIZED", e3, "UNSIGNED_SHORT", "VEC3"), g = t2.getData("QUANTIZED_VOLUME_SCALE", e3, "FLOAT", "VEC3"), _ = t2.getData("QUANTIZED_VOLUME_OFFSET", e3, "FLOAT", "VEC3");
        if (o = new BufferGeometry(), h) {
          let t3 = new Float32Array(e3 * 3);
          for (let n3 = 0; n3 < e3; n3++) for (let e4 = 0; e4 < 3; e4++) {
            let r2 = 3 * n3 + e4;
            t3[r2] = h[r2] / 65535 * g[e4];
          }
          a.x = _[0], a.y = _[1], a.z = _[2], o.setAttribute("position", new BufferAttribute(t3, 3, false));
        } else o.setAttribute("position", new BufferAttribute(n2, 3, false));
        if (i2 !== null) o.setAttribute("normal", new BufferAttribute(i2, 3, false));
        else if (s2 !== null) {
          let t3 = new Float32Array(e3 * 3), n3 = new Vector3();
          for (let r2 = 0; r2 < e3; r2++) {
            let e4 = Se2(s2[r2 * 2], s2[r2 * 2 + 1], n3);
            t3[r2 * 3] = e4.x, t3[r2 * 3 + 1] = e4.y, t3[r2 * 3 + 2] = e4.z;
          }
          o.setAttribute("normal", new BufferAttribute(t3, 3, false));
        }
        if (l !== null) o.setAttribute("color", new BufferAttribute(l, 4, true)), r.vertexColors = true, r.transparent = true, r.depthWrite = false;
        else if (c2 !== null) o.setAttribute("color", new BufferAttribute(c2, 3, true)), r.vertexColors = true;
        else if (f !== null) {
          let t3 = new Uint8Array(e3 * 3);
          for (let n3 = 0; n3 < e3; n3++) {
            let e4 = be(f[n3]);
            for (let r2 = 0; r2 < 3; r2++) {
              let i3 = 3 * n3 + r2;
              t3[i3] = e4[r2];
            }
          }
          o.setAttribute("color", new BufferAttribute(t3, 3, true)), r.vertexColors = true;
        } else if (m !== null) {
          r.color = new Color(m[0], m[1], m[2]);
          let e4 = m[3] / 255;
          e4 < 1 && (r.opacity = e4, r.transparent = true, r.depthWrite = false);
        }
      }
      let s = new Points(o, r);
      s.position.copy(a), e2.scene = s, e2.scene.featureTable = t2, e2.scene.batchTable = n;
      let c = t2.getData("RTC_CENTER", 1, "FLOAT", "VEC3");
      return c && (e2.scene.position.x += c[0], e2.scene.position.y += c[1], e2.scene.position.z += c[2]), e2;
    });
  }
};
var Te2 = t({
  latitudeToSphericalPhi: () => Me,
  sphericalPhiToLatitude: () => je,
  swapToGeoFrame: () => ke,
  swapToThreeFrame: () => Ae,
  toLatLonString: () => Fe
});
var Ee = new Spherical();
var De = new Vector3();
var Oe = {};
function ke(e) {
  let { x: t2, y: n, z: r } = e;
  e.x = r, e.y = t2, e.z = n;
}
function Ae(e) {
  let { x: t2, y: n, z: r } = e;
  e.z = t2, e.x = n, e.y = r;
}
function je(e) {
  return -(e - Math.PI / 2);
}
function Me(e) {
  return -e + Math.PI / 2;
}
function Ne(e, t2, n = {}) {
  return Ee.theta = t2, Ee.phi = Me(e), De.setFromSpherical(Ee), Ee.setFromVector3(De), n.lat = je(Ee.phi), n.lon = Ee.theta, n;
}
function Pe(e, t2 = "E", n = "W") {
  let r = e < 0 ? n : t2;
  e = Math.abs(e);
  let i = ~~e, a = (e - i) * 60, o = ~~a;
  return `${i}° ${o}' ${~~((a - o) * 60)}" ${r}`;
}
function Fe(e, t2, n = false) {
  let r = Ne(e, t2, Oe), i, a;
  return n ? (i = `${(MathUtils.RAD2DEG * r.lat).toFixed(4)}°`, a = `${(MathUtils.RAD2DEG * r.lon).toFixed(4)}°`) : (i = Pe(MathUtils.RAD2DEG * r.lat, "N", "S"), a = Pe(MathUtils.RAD2DEG * r.lon, "E", "W")), `${i} ${a}`;
}
var Ie = new Spherical();
var Le = new Vector3();
var D = new Vector3();
var Re = new Vector3();
var O = new Matrix4();
var k = new Matrix4();
var ze = new Sphere();
var A = new Euler();
var Be = new Vector3();
var Ve = new Vector3();
var He = new Vector3();
var Ue = new Vector3();
var We = new Ray();
var Ge = 1e-12;
var Ke = 0.1;
var qe = 0;
var Je = 1;
var Ye = 2;
var Xe = class {
  constructor(e = 1, t2 = 1, n = 1) {
    this.isEllipsoid = true, this.name = "", this.radius = new Vector3(e, t2, n);
  }
  intersectRay(e, t2) {
    return O.makeScale(...this.radius).invert(), ze.center.set(0, 0, 0), ze.radius = 1, We.copy(e).applyMatrix4(O), We.intersectSphere(ze, t2) ? (O.makeScale(...this.radius), t2.applyMatrix4(O), t2) : null;
  }
  getEastNorthUpFrame(e, t2, n, r) {
    return n.isMatrix4 && (r = n, n = 0, console.warn('Ellipsoid: The signature for "getEastNorthUpFrame" has changed.')), this.getEastNorthUpAxes(e, t2, Be, Ve, He), this.getCartographicToPosition(e, t2, n, Ue), r.makeBasis(Be, Ve, He).setPosition(Ue);
  }
  getOrientedEastNorthUpFrame(e, t2, n, r, i, a, o) {
    return this.getObjectFrame(e, t2, n, r, i, a, o, 0);
  }
  getObjectFrame(e, t2, n, r, i, a, o, s = 2) {
    return this.getEastNorthUpFrame(e, t2, n, O), A.set(i, a, -r, "ZXY"), o.makeRotationFromEuler(A).premultiply(O), s === 1 ? (A.set(Math.PI / 2, 0, 0, "XYZ"), k.makeRotationFromEuler(A), o.multiply(k)) : s === 2 && (A.set(-Math.PI / 2, 0, Math.PI, "XYZ"), k.makeRotationFromEuler(A), o.multiply(k)), o;
  }
  getCartographicFromObjectFrame(e, t2, n = 2) {
    return n === 1 ? (A.set(-Math.PI / 2, 0, 0, "XYZ"), k.makeRotationFromEuler(A).premultiply(e)) : n === 2 ? (A.set(-Math.PI / 2, 0, Math.PI, "XYZ"), k.makeRotationFromEuler(A).premultiply(e)) : k.copy(e), Ue.setFromMatrixPosition(k), this.getPositionToCartographic(Ue, t2), this.getEastNorthUpFrame(t2.lat, t2.lon, 0, O).invert(), k.premultiply(O), A.setFromRotationMatrix(k, "ZXY"), t2.azimuth = -A.z, t2.elevation = A.x, t2.roll = A.y, t2;
  }
  getEastNorthUpAxes(e, t2, n, r, i, a = Ue) {
    this.getCartographicToPosition(e, t2, 0, a), this.getCartographicToNormal(e, t2, i), n.set(-a.y, a.x, 0).normalize(), r.crossVectors(i, n).normalize();
  }
  getCartographicToPosition(e, t2, n, r) {
    this.getCartographicToNormal(e, t2, Le);
    let i = this.radius;
    D.copy(Le), D.x *= i.x ** 2, D.y *= i.y ** 2, D.z *= i.z ** 2;
    let a = Math.sqrt(Le.dot(D));
    return D.divideScalar(a), r.copy(D).addScaledVector(Le, n);
  }
  getPositionToCartographic(e, t2) {
    this.getPositionToSurfacePoint(e, D), this.getPositionToNormal(D, Le);
    let n = Re.subVectors(e, D);
    return t2.lon = Math.atan2(Le.y, Le.x), t2.lat = Math.asin(Le.z), t2.height = Math.sign(n.dot(e)) * n.length(), t2;
  }
  getCartographicToNormal(e, t2, n) {
    return Ie.set(1, Me(e), t2), n.setFromSpherical(Ie).normalize(), ke(n), n;
  }
  getPositionToNormal(e, t2) {
    let n = this.radius;
    return t2.copy(e), t2.x /= n.x ** 2, t2.y /= n.y ** 2, t2.z /= n.z ** 2, t2.normalize(), t2;
  }
  getPositionToSurfacePoint(e, t2) {
    let n = this.radius, r = 1 / n.x ** 2, i = 1 / n.y ** 2, a = 1 / n.z ** 2, o = e.x * e.x * r, s = e.y * e.y * i, c = e.z * e.z * a, l = o + s + c, u = Math.sqrt(1 / l), d = D.copy(e).multiplyScalar(u);
    if (l < Ke) return isFinite(u) ? t2.copy(d) : null;
    let f = Re.set(d.x * r * 2, d.y * i * 2, d.z * a * 2), p = (1 - u) * e.length() / (0.5 * f.length()), m = 0, h, g, _, v, y, ee2, b, x, S, te, C;
    do {
      p -= m, _ = 1 / (1 + p * r), v = 1 / (1 + p * i), y = 1 / (1 + p * a), ee2 = _ * _, b = v * v, x = y * y, S = ee2 * _, te = b * v, C = x * y, h = o * ee2 + s * b + c * x - 1, g = o * S * r + s * te * i + c * C * a;
      let e2 = -2 * g;
      m = h / e2;
    } while (Math.abs(h) > Ge);
    return t2.set(e.x * _, e.y * v, e.z * y);
  }
  calculateHorizonDistance(e, t2) {
    let n = this.calculateEffectiveRadius(e);
    return Math.sqrt(2 * n * t2 + t2 ** 2);
  }
  calculateEffectiveRadius(e) {
    let t2 = this.radius.x, n = 1 - this.radius.z ** 2 / t2 ** 2, r = e * MathUtils.DEG2RAD, i = Math.sin(r) ** 2;
    return t2 / Math.sqrt(1 - n * i);
  }
  getPositionElevation(e) {
    this.getPositionToSurfacePoint(e, D);
    let t2 = Re.subVectors(e, D);
    return Math.sign(t2.dot(e)) * t2.length();
  }
  closestPointToRayEstimate(e, t2) {
    return this.intersectRay(e, t2) ? t2 : (O.makeScale(...this.radius).invert(), We.copy(e).applyMatrix4(O), D.set(0, 0, 0), We.closestPointToPoint(D, t2).normalize(), O.makeScale(...this.radius), t2.applyMatrix4(O));
  }
  copy(e) {
    return this.radius.copy(e.radius), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var Ze = new Xe(...ee);
Ze.name = "WGS84 Earth";
var Qe = new Vector3();
var $e = new Vector3();
var et = new Vector3();
var tt = new Vector3();
var nt = new Quaternion();
var rt = new Vector3();
var it = new Matrix4();
var at = new Matrix4();
var ot = new Vector3();
var st = new Matrix4();
var ct = new Quaternion();
var lt = {};
function ut(e, t2, n, r) {
  if (e = e / n * 2 - 1, t2 = t2 / n * 2 - 1, r.x = e, r.y = t2, r.z = 1 - Math.abs(e) - Math.abs(t2), r.z < 0) {
    let e2 = r.x;
    r.x = (1 - Math.abs(r.y)) * (e2 >= 0 ? 1 : -1), r.y = (1 - Math.abs(e2)) * (r.y >= 0 ? 1 : -1);
  }
  return r.normalize(), r;
}
var dt = class extends Ce {
  constructor(e = DefaultLoadingManager) {
    super(), this.manager = e, this.adjustmentTransform = new Matrix4(), this.ellipsoid = Ze.clone();
  }
  resolveExternalURL(e) {
    return this.manager.resolveURL(super.resolveExternalURL(e));
  }
  parse(e) {
    return super.parse(e).then((e2) => {
      let { featureTable: t2, batchTable: n } = e2, r = e2.glbBytes.slice().buffer;
      return new Promise((i, a) => {
        let o = this.fetchOptions, s = this.manager, c = s.getHandler("path.gltf") || new GLTFLoader(s);
        o.credentials === "include" && o.mode === "cors" && c.setCrossOrigin("use-credentials"), "credentials" in o && c.setWithCredentials(o.credentials === "include"), o.headers && c.setRequestHeader(o.headers);
        let l = e2.gltfWorkingPath ?? this.workingPath;
        /[\\/]$/.test(l) || (l += "/");
        let u = this.adjustmentTransform;
        c.parse(r, l, (e3) => {
          let r2 = t2.getData("INSTANCES_LENGTH"), a2 = t2.getData("POSITION", r2, "FLOAT", "VEC3"), o2 = t2.getData("POSITION_QUANTIZED", r2, "UNSIGNED_SHORT", "VEC3"), s2 = t2.getData("QUANTIZED_VOLUME_OFFSET", 1, "FLOAT", "VEC3"), c2 = t2.getData("QUANTIZED_VOLUME_SCALE", 1, "FLOAT", "VEC3"), l2 = t2.getData("NORMAL_UP", r2, "FLOAT", "VEC3"), d = t2.getData("NORMAL_RIGHT", r2, "FLOAT", "VEC3"), f = t2.getData("NORMAL_UP_OCT32P", r2, "UNSIGNED_SHORT", "VEC2"), p = t2.getData("NORMAL_RIGHT_OCT32P", r2, "UNSIGNED_SHORT", "VEC2"), m = t2.getData("SCALE_NON_UNIFORM", r2, "FLOAT", "VEC3"), h = t2.getData("SCALE", r2, "FLOAT", "SCALAR"), g = t2.getData("RTC_CENTER", 1, "FLOAT", "VEC3"), _ = t2.getData("EAST_NORTH_UP");
          if (!a2 && o2) {
            a2 = new Float32Array(r2 * 3);
            for (let e4 = 0; e4 < r2; e4++) a2[e4 * 3 + 0] = s2[0] + o2[e4 * 3 + 0] / 65535 * c2[0], a2[e4 * 3 + 1] = s2[1] + o2[e4 * 3 + 1] / 65535 * c2[1], a2[e4 * 3 + 2] = s2[2] + o2[e4 * 3 + 2] / 65535 * c2[2];
          }
          let v = new Vector3();
          for (let e4 = 0; e4 < r2; e4++) v.x += a2[e4 * 3 + 0] / r2, v.y += a2[e4 * 3 + 1] / r2, v.z += a2[e4 * 3 + 2] / r2;
          let y = [], b = [];
          e3.scene.updateMatrixWorld(), e3.scene.traverse((e4) => {
            if (e4.isMesh) {
              b.push(e4);
              let { geometry: t3, material: n2 } = e4, i2 = new InstancedMesh(t3, n2, r2);
              i2.position.copy(v), g && (i2.position.x += g[0], i2.position.y += g[1], i2.position.z += g[2]), y.push(i2);
            }
          });
          for (let e4 = 0; e4 < r2; e4++) {
            tt.set(a2[e4 * 3 + 0] - v.x, a2[e4 * 3 + 1] - v.y, a2[e4 * 3 + 2] - v.z), nt.identity(), l2 && d ? ($e.set(l2[e4 * 3 + 0], l2[e4 * 3 + 1], l2[e4 * 3 + 2]), et.set(d[e4 * 3 + 0], d[e4 * 3 + 1], d[e4 * 3 + 2]), Qe.crossVectors(et, $e).normalize(), it.makeBasis(et, $e, Qe), nt.setFromRotationMatrix(it)) : f && p && (ut(f[e4 * 2 + 0], f[e4 * 2 + 1], 65535, $e), ut(p[e4 * 2 + 0], p[e4 * 2 + 1], 65535, et), Qe.crossVectors(et, $e).normalize(), it.makeBasis(et, $e, Qe), nt.setFromRotationMatrix(it)), rt.set(1, 1, 1), m && rt.set(m[e4 * 3 + 0], m[e4 * 3 + 1], m[e4 * 3 + 2]), h && rt.multiplyScalar(h[e4]);
            for (let t3 = 0, n2 = y.length; t3 < n2; t3++) {
              let n3 = y[t3];
              ct.copy(nt), _ && (n3.updateMatrixWorld(), ot.copy(tt).applyMatrix4(n3.matrixWorld), this.ellipsoid.getPositionToCartographic(ot, lt), this.ellipsoid.getEastNorthUpFrame(lt.lat, lt.lon, st), ct.setFromRotationMatrix(st)), it.compose(tt, ct, rt).multiply(u);
              let r3 = b[t3];
              at.multiplyMatrices(it, r3.matrixWorld), n3.setMatrixAt(e4, at);
            }
          }
          e3.scene.clear(), e3.scene.add(...y), e3.batchTable = n, e3.featureTable = t2, e3.scene.batchTable = n, e3.scene.featureTable = t2, i(e3);
        }, a);
      });
    });
  }
};
var ft = class extends Te {
  constructor(e = DefaultLoadingManager) {
    super(), this.manager = e, this.adjustmentTransform = new Matrix4(), this.ellipsoid = Ze.clone();
  }
  parse(e) {
    let t2 = super.parse(e), { manager: n, ellipsoid: r, adjustmentTransform: i } = this, a = [];
    for (let e2 in t2.tiles) {
      let { type: o, buffer: s } = t2.tiles[e2];
      switch (o) {
        case "b3dm": {
          let e3 = s.slice(), t3 = new ye(n);
          t3.workingPath = this.workingPath, t3.fetchOptions = this.fetchOptions, t3.adjustmentTransform.copy(i);
          let r2 = t3.parse(e3.buffer);
          a.push(r2);
          break;
        }
        case "pnts": {
          let e3 = s.slice(), t3 = new we2(n);
          t3.workingPath = this.workingPath, t3.fetchOptions = this.fetchOptions;
          let r2 = t3.parse(e3.buffer);
          a.push(r2);
          break;
        }
        case "i3dm": {
          let e3 = s.slice(), t3 = new dt(n);
          t3.workingPath = this.workingPath, t3.fetchOptions = this.fetchOptions, t3.ellipsoid.copy(r), t3.adjustmentTransform.copy(i);
          let o2 = t3.parse(e3.buffer);
          a.push(o2);
          break;
        }
      }
    }
    return Promise.all(a).then((e2) => {
      let t3 = new Group();
      return e2.forEach((e3) => {
        t3.add(e3.scene);
      }), {
        tiles: e2,
        scene: t3
      };
    });
  }
};
var pt = new Matrix4();
var mt = class extends Group {
  constructor(e) {
    super(), this.isTilesGroup = true, this.name = "TilesRenderer.TilesGroup", this.tilesRenderer = e, this.matrixWorldInverse = new Matrix4();
  }
  raycast(e, t2) {
    return this.tilesRenderer.raycast(e, t2), false;
  }
  updateMatrixWorld(e) {
    if (this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldNeedsUpdate || e) {
      this.parent === null ? pt.copy(this.matrix) : pt.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = false;
      let e2 = pt.elements, t2 = this.matrixWorld.elements, n = false;
      for (let r = 0; r < 16; r++) {
        let i = e2[r], a = t2[r];
        if (Math.abs(i - a) > 2 ** -52) {
          n = true;
          break;
        }
      }
      if (n) {
        this.matrixWorld.copy(pt), this.matrixWorldInverse.copy(pt).invert();
        let e3 = this.children;
        for (let t4 = 0, n3 = e3.length; t4 < n3; t4++) e3[t4].updateMatrixWorld(true);
        let { tilesRenderer: t3 } = this, { activeTiles: n2, visibleTiles: r } = t3;
        n2.forEach((e4) => {
          r.has(e4) || e4.engineData.scene.updateMatrixWorld(true);
        });
      }
    }
  }
  updateWorldMatrix(e, t2) {
    this.parent && e && this.parent.updateWorldMatrix(e, false), this.updateMatrixWorld(true);
  }
};
var ht = new Ray();
function gt(e, t2, n, r) {
  let { scene: i } = e.engineData;
  n.invokeOnePlugin((n2) => n2.raycastTile && n2.raycastTile(e, i, t2, r)) || t2.intersectObject(i, true, r);
}
function _t(e) {
  return "traversal" in e;
}
function vt(e, t2, n, r, i = null) {
  if (!_t(t2)) return;
  let { group: a, activeTiles: o } = e, { boundingVolume: s } = t2.engineData;
  if (i === null && (i = ht, i.copy(n.ray).applyMatrix4(a.matrixWorldInverse)), !t2.traversal.used || !s.intersectsRay(i)) return;
  o.has(t2) && gt(t2, n, e, r);
  let c = t2.children;
  for (let t3 = 0, a2 = c.length; t3 < a2; t3++) vt(e, c[t3], n, r, i);
}
var yt = new Vector3();
var bt = new Vector3();
var j = new Vector3();
var xt = new Ray();
var St = class {
  constructor(e = new Box3(), t2 = new Matrix4()) {
    this.box = e.clone(), this.transform = t2.clone(), this.inverseTransform = new Matrix4(), this.points = Array(8).fill().map(() => new Vector3()), this.planes = [
      ,
      ,
      ,
      ,
      ,
      ,
    ].fill().map(() => new Plane());
  }
  copy(e) {
    return this.box.copy(e.box), this.transform.copy(e.transform), this.update(), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  clampPoint(e, t2) {
    return t2.copy(e).applyMatrix4(this.inverseTransform).clamp(this.box.min, this.box.max).applyMatrix4(this.transform);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, j).distanceTo(e);
  }
  containsPoint(e) {
    return j.copy(e).applyMatrix4(this.inverseTransform), this.box.containsPoint(j);
  }
  intersectsRay(e) {
    return xt.copy(e).applyMatrix4(this.inverseTransform), xt.intersectsBox(this.box);
  }
  intersectRay(e, t2) {
    return xt.copy(e).applyMatrix4(this.inverseTransform), xt.intersectBox(this.box, t2) ? (t2.applyMatrix4(this.transform), t2) : null;
  }
  update() {
    let { points: e, inverseTransform: t2, transform: n, box: r } = this;
    t2.copy(n).invert();
    let { min: i, max: a } = r, o = 0;
    for (let t3 = -1; t3 <= 1; t3 += 2) for (let r2 = -1; r2 <= 1; r2 += 2) for (let s = -1; s <= 1; s += 2) e[o].set(t3 < 0 ? i.x : a.x, r2 < 0 ? i.y : a.y, s < 0 ? i.z : a.z).applyMatrix4(n), o++;
    this.updatePlanes();
  }
  updatePlanes() {
    yt.copy(this.box.min).applyMatrix4(this.transform), bt.copy(this.box.max).applyMatrix4(this.transform), j.set(0, 0, 1).transformDirection(this.transform), this.planes[0].setFromNormalAndCoplanarPoint(j, yt), this.planes[1].setFromNormalAndCoplanarPoint(j, bt).negate(), j.set(0, 1, 0).transformDirection(this.transform), this.planes[2].setFromNormalAndCoplanarPoint(j, yt), this.planes[3].setFromNormalAndCoplanarPoint(j, bt).negate(), j.set(1, 0, 0).transformDirection(this.transform), this.planes[4].setFromNormalAndCoplanarPoint(j, yt), this.planes[5].setFromNormalAndCoplanarPoint(j, bt).negate();
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, j), j.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsFrustum(e) {
    return this._intersectsPlaneShape(e.planes, e.points);
  }
  intersectsOBB(e) {
    return this._intersectsPlaneShape(e.planes, e.points);
  }
  _intersectsPlaneShape(e, t2) {
    let n = this.points, r = this.planes;
    for (let t3 = 0; t3 < 6; t3++) {
      let r2 = e[t3], i = -Infinity;
      for (let e2 = 0; e2 < 8; e2++) {
        let t4 = n[e2], a = r2.distanceToPoint(t4);
        i = i < a ? a : i;
      }
      if (i < 0) return false;
    }
    for (let e2 = 0; e2 < 6; e2++) {
      let n2 = r[e2], i = -Infinity;
      for (let e3 = 0; e3 < 8; e3++) {
        let r2 = t2[e3], a = n2.distanceToPoint(r2);
        i = i < a ? a : i;
      }
      if (i < 0) return false;
    }
    return true;
  }
};
var Ct = Math.PI;
var wt = Ct / 2;
var Tt = new Vector3();
var Et = new Vector3();
var M = new Vector3();
var N = new Vector3();
var P = new Matrix4();
var Dt = new Box3();
var Ot = new Matrix4();
function kt(e, t2) {
  t2.radius = Math.max(t2.radius, e.distanceToSquared(t2.center));
}
function At(e) {
  return e.x !== e.y;
}
var jt = class extends Xe {
  constructor(e = 1, t2 = 1, n = 1, r = -wt, i = wt, a = 0, o = 2 * Ct, s = 0, c = 0) {
    super(e, t2, n), this.latStart = r, this.latEnd = i, this.lonStart = a, this.lonEnd = o, this.heightStart = s, this.heightEnd = c;
  }
  getBoundingBox(e, t2) {
    At(this.radius) && console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported.");
    let { latStart: n, latEnd: r, lonStart: i, lonEnd: a, heightStart: o, heightEnd: s } = this, c = (n + r) * 0.5, l = (i + a) * 0.5, u = n > 0, d = r < 0, f;
    f = u ? n : d ? r : 0;
    let { min: p, max: m } = e;
    p.setScalar(Infinity), m.setScalar(-Infinity), a - i <= Ct ? (this.getCartographicToNormal(c, l, M), Et.set(0, 0, 1), Tt.crossVectors(Et, M).normalize(), Et.crossVectors(M, Tt).normalize(), t2.makeBasis(Tt, Et, M), P.copy(t2).invert(), this.getCartographicToPosition(f, i, s, N).applyMatrix4(P), m.x = Math.abs(N.x), p.x = -m.x, this.getCartographicToPosition(r, i, s, N).applyMatrix4(P), m.y = N.y, this.getCartographicToPosition(r, l, s, N).applyMatrix4(P), m.y = Math.max(N.y, m.y), this.getCartographicToPosition(n, i, s, N).applyMatrix4(P), p.y = N.y, this.getCartographicToPosition(n, l, s, N).applyMatrix4(P), p.y = Math.min(N.y, p.y), this.getCartographicToPosition(c, l, s, N).applyMatrix4(P), m.z = N.z, this.getCartographicToPosition(n, i, o, N).applyMatrix4(P), p.z = N.z, this.getCartographicToPosition(r, i, o, N).applyMatrix4(P), p.z = Math.min(N.z, p.z)) : (this.getCartographicToPosition(f, l, s, M), M.z = 0, M.length() < 1e-10 ? M.set(1, 0, 0) : M.normalize(), Et.set(0, 0, 1), Tt.crossVectors(M, Et).normalize(), t2.makeBasis(Tt, Et, M), P.copy(t2).invert(), this.getCartographicToPosition(f, l + wt, s, N).applyMatrix4(P), m.x = Math.abs(N.x), p.x = -m.x, this.getCartographicToPosition(r, 0, d ? o : s, N).applyMatrix4(P), m.y = N.y, this.getCartographicToPosition(n, 0, u ? o : s, N).applyMatrix4(P), p.y = N.y, this.getCartographicToPosition(f, l, s, N).applyMatrix4(P), m.z = N.z, this.getCartographicToPosition(f, a, s, N).applyMatrix4(P), p.z = N.z), e.getCenter(N), e.min.sub(N).multiplyScalar(1.0000000000001), e.max.sub(N).multiplyScalar(1.0000000000001), N.applyMatrix4(t2), t2.setPosition(N);
  }
  getBoundingSphere(e) {
    At(this.radius) && console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported."), this.getBoundingBox(Dt, Ot), e.center.setFromMatrixPosition(Ot), e.radius = 0;
    let { latStart: t2, latEnd: n, lonStart: r, lonEnd: i, heightStart: a, heightEnd: o } = this, s = (t2 + n) * 0.5, c = (r + i) * 0.5, l = t2 > 0, u = n < 0, d;
    d = l ? t2 : u ? n : 0, this.getCartographicToPosition(d, r, o, N), kt(N, e), this.getCartographicToPosition(n, r, o, N), kt(N, e), this.getCartographicToPosition(n, c, o, N), kt(N, e), this.getCartographicToPosition(t2, r, o, N), kt(N, e), this.getCartographicToPosition(t2, c, o, N), kt(N, e), this.getCartographicToPosition(s, c, o, N), kt(N, e), this.getCartographicToPosition(t2, r, a, N), kt(N, e), i - r > Ct && (this.getCartographicToPosition(d, c + Ct, o, N), kt(N, e)), e.radius = Math.sqrt(e.radius) * 1.0000000000001;
  }
};
var F = new Vector3();
var I2 = new Vector3();
var L = new Vector3();
var Mt = new Vector3();
var Nt = new Vector3();
var Pt = class {
  constructor() {
    this.sphere = null, this.obb = null, this.region = null, this.regionObb = null;
  }
  intersectsRay(e) {
    let t2 = this.sphere, n = this.obb || this.regionObb;
    return !(t2 && !e.intersectsSphere(t2) || n && !n.intersectsRay(e));
  }
  intersectRay(e, t2 = null) {
    let n = this.sphere, r = this.obb || this.regionObb, i = -Infinity, a = -Infinity;
    n && e.intersectSphere(n, Mt) && (i = n.containsPoint(e.origin) ? 0 : e.origin.distanceToSquared(Mt)), r && r.intersectRay(e, Nt) && (a = r.containsPoint(e.origin) ? 0 : e.origin.distanceToSquared(Nt));
    let o = Math.max(i, a);
    return o === -Infinity ? null : (e.at(Math.sqrt(o), t2), t2);
  }
  distanceToPoint(e) {
    let t2 = this.sphere, n = this.obb || this.regionObb, r = -Infinity, i = -Infinity;
    return t2 && (r = Math.max(t2.distanceToPoint(e), 0)), n && (i = n.distanceToPoint(e)), r > i ? r : i;
  }
  intersectsFrustum(e) {
    let t2 = this.obb || this.regionObb, n = this.sphere;
    return n && !e.intersectsSphere(n) || t2 && !t2.intersectsFrustum(e) ? false : !!(n || t2);
  }
  intersectsSphere(e) {
    let t2 = this.obb || this.regionObb, n = this.sphere;
    return n && !n.intersectsSphere(e) || t2 && !t2.intersectsSphere(e) ? false : !!(n || t2);
  }
  intersectsOBB(e) {
    let t2 = this.obb || this.regionObb, n = this.sphere;
    return n && !e.intersectsSphere(n) || t2 && !t2.intersectsOBB(e) ? false : !!(n || t2);
  }
  getOBB(e, t2) {
    let n = this.obb || this.regionObb;
    n ? (e.copy(n.box), t2.copy(n.transform)) : (this.getAABB(e), t2.identity());
  }
  getAABB(e) {
    if (this.sphere) this.sphere.getBoundingBox(e);
    else {
      let t2 = this.obb || this.regionObb;
      e.copy(t2.box).applyMatrix4(t2.transform);
    }
  }
  getSphere(e) {
    if (this.sphere) e.copy(this.sphere);
    else if (this.region) this.region.getBoundingSphere(e);
    else {
      let t2 = this.obb || this.regionObb;
      t2.box.getBoundingSphere(e), e.applyMatrix4(t2.transform);
    }
  }
  setObbData(e, t2) {
    let n = new St();
    F.set(e[3], e[4], e[5]), I2.set(e[6], e[7], e[8]), L.set(e[9], e[10], e[11]);
    let r = F.length(), i = I2.length(), a = L.length();
    F.normalize(), I2.normalize(), L.normalize(), r === 0 && F.crossVectors(I2, L), i === 0 && I2.crossVectors(F, L), a === 0 && L.crossVectors(F, I2), n.transform.set(F.x, I2.x, L.x, e[0], F.y, I2.y, L.y, e[1], F.z, I2.z, L.z, e[2], 0, 0, 0, 1).premultiply(t2), n.box.min.set(-r, -i, -a), n.box.max.set(r, i, a), n.update(), this.obb = n;
  }
  setSphereData(e, t2, n, r, i) {
    let a = new Sphere();
    a.center.set(e, t2, n), a.radius = r, a.applyMatrix4(i), this.sphere = a;
  }
  setRegionData(e, t2, n, r, i, a, o) {
    let s = new jt(...e.radius, n, i, t2, r, a, o), c = new St();
    s.getBoundingBox(c.box, c.transform), c.update(), this.region = s, this.regionObb = c;
  }
};
var Ft = new Matrix3();
function It(e, t2, n, r) {
  let i = Ft.set(e.normal.x, e.normal.y, e.normal.z, t2.normal.x, t2.normal.y, t2.normal.z, n.normal.x, n.normal.y, n.normal.z);
  return r.set(-e.constant, -t2.constant, -n.constant), r.applyMatrix3(i.invert()), r;
}
var Lt = class extends Frustum {
  constructor() {
    super(), this.points = Array(8).fill().map(() => new Vector3());
  }
  setFromProjectionMatrix(...e) {
    return super.setFromProjectionMatrix(...e), this.calculateFrustumPoints(), this;
  }
  calculateFrustumPoints() {
    let { planes: e, points: t2 } = this;
    [
      [
        e[0],
        e[3],
        e[4]
      ],
      [
        e[1],
        e[3],
        e[4]
      ],
      [
        e[0],
        e[2],
        e[4]
      ],
      [
        e[1],
        e[2],
        e[4]
      ],
      [
        e[0],
        e[3],
        e[5]
      ],
      [
        e[1],
        e[3],
        e[5]
      ],
      [
        e[0],
        e[2],
        e[5]
      ],
      [
        e[1],
        e[2],
        e[5]
      ]
    ].forEach((e2, n) => {
      It(e2[0], e2[1], e2[2], t2[n]);
    });
  }
};
var Rt = t({
  estimateBytesUsed: () => Ht,
  getTextureByteLength: () => Vt
});
var zt = 0;
function Bt(e, t2, n, r) {
  try {
    return TextureUtils.getByteLength(e, t2, n, r);
  } catch {
    return zt;
  }
}
function Vt(e) {
  if (!e) return 0;
  if (e.isExternalTexture) return e.userData?.byteLength ?? zt;
  let { format: t2, type: n, image: r, mipmaps: i } = e;
  if (e.isCompressedTexture && Array.isArray(i) && i.length > 0) {
    let e2 = 0;
    for (let r2 of i) r2?.data?.byteLength ? e2 += r2.data.byteLength : e2 += Bt(r2.width, r2.height, t2, n);
    return e2;
  }
  if (!r) return zt;
  let a = Bt(r.width, r.height, t2, n);
  return a *= e.generateMipmaps ? 4 / 3 : 1, a;
}
function Ht(e) {
  let t2 = /* @__PURE__ */ new Set(), n = 0;
  return e.traverse((e2) => {
    if (e2.geometry && !t2.has(e2.geometry) && (n += estimateBytesUsed(e2.geometry), t2.add(e2.geometry)), e2.material) {
      let r = e2.material;
      for (let e3 in r) {
        let i = r[e3];
        i && i.isTexture && !t2.has(i) && (n += Vt(i), t2.add(i));
      }
    }
  }), n;
}
var Ut = /^(?!data:|blob:).*\.(png|jpe?g|webp|avif|gif|bmp)([?#].*)?$/i;
function Wt(e) {
  try {
    let t2 = typeof location < "u" ? location.href : void 0;
    return new URL(e, t2).href;
  } catch {
    return e;
  }
}
function Gt() {
  if (typeof createImageBitmap > "u") return false;
  if (typeof navigator < "u") {
    let { userAgent: e } = navigator, t2 = e.match(/Version\/(\d+)/);
    if (/^((?!chrome|android).)*safari/i.test(e) && t2 && parseInt(t2[1], 10) < 17) return false;
    let n = e.match(/Firefox\/([0-9]+)\./);
    if (n && parseInt(n[1], 10) < 98) return false;
  }
  return true;
}
var Kt = class extends Loader {
  constructor(e, t2) {
    super(e), this.cache = t2, this.imageLoader = Gt() ? new ImageBitmapLoader(e) : new TextureLoader(e);
  }
  load(e, t2, n, r) {
    let { imageLoader: i } = this;
    i.setRequestHeader(this.requestHeader), i.setCrossOrigin(this.crossOrigin), this.cache.load(e, i, t2, r);
  }
};
var qt = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map(), this.sources = /* @__PURE__ */ new WeakMap(), this.activeParses = 0, this.unused = /* @__PURE__ */ new Set();
  }
  beginParse() {
    this.activeParses++;
  }
  endParse() {
    this.activeParses--, this.disposeUnused();
  }
  load(e, t2, n, r) {
    e = Wt(e);
    let i = this.cache.get(e);
    i || (i = {
      url: e,
      locked: /* @__PURE__ */ new Set(),
      promise: null
    }, i.promise = t2.loadAsync(e).then((e2) => {
      let t3 = e2.isTexture ? e2 : new Texture(e2);
      return this.sources.set(t3.source, i), t3;
    }), this.cache.set(e, i), this.unused.add(i)), i.promise.then((e2) => n(e2.clone())).catch((t3) => {
      this.cache.get(e) === i && (this.cache.delete(e), this.unused.delete(i)), r(t3);
    });
  }
  lockTexture(e) {
    let t2 = this.sources.get(e.source);
    t2 && (t2.locked.add(e), this.unused.delete(t2));
  }
  releaseTexture(e) {
    let t2 = this.sources.get(e.source);
    return !t2 || (t2.locked.delete(e), t2.locked.size === 0 && (this.unused.add(t2), this.disposeUnused()), false);
  }
  disposeUnused() {
    this.activeParses === 0 && (this.unused.forEach((e) => {
      this.cache.get(e.url) === e && this.cache.delete(e.url), e.promise.then((e2) => {
        e2.image instanceof ImageBitmap && e2.image.close(), e2.dispose();
      }).catch(() => {
      });
    }), this.unused.clear());
  }
};
var Jt = /* @__PURE__ */ Symbol("INITIAL_FRUSTUM_CULLED");
var Yt = new Matrix4();
var Xt = new Vector3();
var Zt = new Vector2();
var Qt = new Vector3(1, 0, 0);
var $t = new Vector3(0, 1, 0);
var en = () => null;
var tn = new qt();
var nn = (e) => {
  e.dispose();
};
var rn = (e) => {
  tn.releaseTexture(e) && e.image instanceof ImageBitmap && e.image.close(), e.dispose();
};
function an(e, t2) {
  e.traverse((e2) => {
    e2.frustumCulled = e2[Jt] && t2;
  });
}
var on = class extends ve {
  get autoDisableRendererCulling() {
    return this._autoDisableRendererCulling;
  }
  set autoDisableRendererCulling(e) {
    this._autoDisableRendererCulling !== e && (super._autoDisableRendererCulling = e, this.forEachLoadedModel((t2) => {
      an(t2, !e);
    }));
  }
  constructor(...e) {
    super(...e), this.accelerateRaycast = true, this.group = new mt(this), this.ellipsoid = Ze.clone(), this.surface = this.ellipsoid, this.cameras = [], this.cameraMap = /* @__PURE__ */ new Map(), this.cameraInfo = [], this._upRotationMatrix = new Matrix4(), this._autoDisableRendererCulling = true, this.manager = new LoadingManager(), this._sharedImageLoader = new Kt(this.manager, tn), this.manager.addHandler(Ut, this._sharedImageLoader), this._listeners = {};
  }
  addEventListener(e, t2) {
    EventDispatcher.prototype.addEventListener.call(this, e, t2);
  }
  hasEventListener(e, t2) {
    return EventDispatcher.prototype.hasEventListener.call(this, e, t2);
  }
  removeEventListener(e, t2) {
    EventDispatcher.prototype.removeEventListener.call(this, e, t2);
  }
  dispatchEvent(e) {
    EventDispatcher.prototype.dispatchEvent.call(this, e);
  }
  getBoundingBox(e) {
    if (!this.root) return false;
    let t2 = this.root.engineData.boundingVolume;
    return t2 ? (t2.getAABB(e), true) : false;
  }
  getOrientedBoundingBox(e, t2) {
    if (!this.root) return false;
    let n = this.root.engineData.boundingVolume;
    return n ? (n.getOBB(e, t2), true) : false;
  }
  getBoundingSphere(e) {
    if (!this.root) return false;
    let t2 = this.root.engineData.boundingVolume;
    return t2 ? (t2.getSphere(e), true) : false;
  }
  forEachLoadedModel(e) {
    this.traverse((t2) => {
      let n = t2.engineData && t2.engineData.scene;
      n && e(n, t2);
    }, null, false);
  }
  raycast(e, t2) {
    if (this.root) {
      if (this.accelerateRaycast) vt(this, this.root, e, t2);
      else {
        let n = e.firstHitOnly ? [] : t2;
        for (let t3 of this.activeTiles) {
          let { scene: r } = t3.engineData;
          this.invokeOnePlugin((i) => i.raycastTile && i.raycastTile(t3, r, e, n)) || e.intersectObject(r, true, n);
        }
        e.firstHitOnly && n.length > 0 && (n.sort((e2, t3) => e2.distance - t3.distance), t2.push(n[0]));
      }
      this.invokeAllPlugins((n) => n !== this && n.raycast && n.raycast(e, t2));
    }
  }
  hasCamera(e) {
    return this.cameraMap.has(e);
  }
  setCamera(e) {
    let t2 = this.cameras, n = this.cameraMap;
    return !n.has(e) && (n.set(e, new Vector2()), t2.push(e), this.dispatchEvent({
      type: "add-camera",
      camera: e
    }), true);
  }
  setResolution(e, t2, n) {
    let r = this.cameraMap;
    if (!r.has(e)) return false;
    let i = t2.isVector2 ? t2.x : t2, a = t2.isVector2 ? t2.y : n, o = r.get(e);
    return (o.width !== i || o.height !== a) && (o.set(i, a), this.dispatchEvent({ type: "camera-resolution-change" })), true;
  }
  getResolution(e, t2) {
    let n = this.cameraMap.get(e);
    return n ? t2.copy(n) : null;
  }
  setResolutionFromRenderer(e, t2) {
    return t2.getSize(Zt), this.setResolution(e, Zt.x, Zt.y);
  }
  deleteCamera(e) {
    let t2 = this.cameras, n = this.cameraMap;
    if (n.has(e)) {
      let r = t2.indexOf(e);
      return t2.splice(r, 1), n.delete(e), this.dispatchEvent({
        type: "delete-camera",
        camera: e
      }), true;
    }
    return false;
  }
  loadRootTileset(...e) {
    return super.loadRootTileset(...e).then((e2) => {
      let { asset: t2, extensions: n = {} } = e2;
      switch ((t2 && t2.gltfUpAxis || "y").toLowerCase()) {
        case "x":
          this._upRotationMatrix.makeRotationAxis($t, -Math.PI / 2);
          break;
        case "y":
          this._upRotationMatrix.makeRotationAxis(Qt, Math.PI / 2);
      }
      if ("3DTILES_ellipsoid" in n) {
        let e3 = n["3DTILES_ellipsoid"], { ellipsoid: t3 } = this;
        t3.name = e3.body, e3.radii ? t3.radius.set(...e3.radii) : t3.radius.set(1, 1, 1);
      }
      return e2;
    });
  }
  prepareForTraversal() {
    let e = this.group, t2 = this.cameras, n = this.cameraMap, r = this.cameraInfo;
    for (; r.length > t2.length; ) r.pop();
    for (; r.length < t2.length; ) r.push({
      frustum: new Lt(),
      isOrthographic: false,
      sseDenominator: -1,
      position: new Vector3(),
      invScale: -1,
      pixelSize: 0
    });
    Xt.setFromMatrixScale(e.matrixWorldInverse), Math.abs(Math.max(Xt.x - Xt.y, Xt.x - Xt.z)) > 1e-6 && console.warn("ThreeTilesRenderer : Non uniform scale used for tile which may cause issues when calculating screen space error.");
    for (let i = 0, a = r.length; i < a; i++) {
      let a2 = t2[i], o = r[i], s = o.frustum, c = o.position, l = n.get(a2);
      (l.width === 0 || l.height === 0) && console.warn("TilesRenderer: resolution for camera error calculation is not set.");
      let u = a2.projectionMatrix.elements;
      if (o.isOrthographic = u[15] === 1, o.isOrthographic) {
        let e2 = 2 / u[0], t3 = 2 / u[5];
        o.pixelSize = Math.max(t3 / l.height, e2 / l.width);
      } else o.sseDenominator = 2 / u[5] / l.height;
      Yt.copy(e.matrixWorld), Yt.premultiply(a2.matrixWorldInverse), Yt.premultiply(a2.projectionMatrix), s.setFromProjectionMatrix(Yt, a2.coordinateSystem, a2.reversedDepth), c.set(0, 0, 0), c.applyMatrix4(a2.matrixWorld), c.applyMatrix4(e.matrixWorldInverse);
    }
  }
  update() {
    if (super.update(), this.cameras.length === 0 && this.root) {
      let e = false;
      this.invokeAllPlugins((t2) => e ||= !!(t2 !== this && t2.calculateTileViewError)), e === false && console.warn("TilesRenderer: no cameras defined. Cannot update 3d tiles.");
    }
  }
  preprocessNode(e, t2, n = null) {
    super.preprocessNode(e, t2, n);
    let r = new Matrix4();
    if (e.transform) {
      let t3 = e.transform;
      for (let e2 = 0; e2 < 16; e2++) r.elements[e2] = t3[e2];
    }
    n && r.premultiply(n.engineData.transform);
    let i = new Matrix4().copy(r).invert(), a = new Pt();
    "sphere" in e.boundingVolume && a.setSphereData(...e.boundingVolume.sphere, r), "box" in e.boundingVolume && a.setObbData(e.boundingVolume.box, r), "region" in e.boundingVolume && a.setRegionData(this.ellipsoid, ...e.boundingVolume.region), e.engineData.transform = r, e.engineData.transformInverse = i, e.engineData.boundingVolume = a, e.toJSON = en;
  }
  async parseTile(e, t2, n, r, i) {
    tn.beginParse();
    try {
      await this._parseTile(e, t2, n, r, i);
    } finally {
      tn.endParse();
    }
  }
  async _parseTile(e, t2, n, r, a) {
    let s = t2.engineData, c = R(r), l = this.fetchOptions, u = l.credentials === "include" && l.mode === "cors" ? "use-credentials" : "anonymous", d = this._sharedImageLoader;
    d.setRequestHeader(l.headers || {}), d.setCrossOrigin(u);
    let f = this.manager, p = null, m = s.transform, h = this._upRotationMatrix, g = (I(e) || n).toLowerCase();
    switch (g) {
      case "b3dm": {
        let t3 = new ye(f);
        t3.workingPath = c, t3.fetchOptions = l, t3.adjustmentTransform.copy(h), p = t3.parse(e);
        break;
      }
      case "pnts": {
        let t3 = new we2(f);
        t3.workingPath = c, t3.fetchOptions = l, p = t3.parse(e);
        break;
      }
      case "i3dm": {
        let t3 = new dt(f);
        t3.workingPath = c, t3.fetchOptions = l, t3.adjustmentTransform.copy(h), t3.ellipsoid.copy(this.ellipsoid), p = t3.parse(e);
        break;
      }
      case "cmpt": {
        let t3 = new ft(f);
        t3.workingPath = c, t3.fetchOptions = l, t3.adjustmentTransform.copy(h), t3.ellipsoid.copy(this.ellipsoid), p = t3.parse(e).then((e2) => e2.scene);
        break;
      }
      case "gltf":
      case "glb": {
        let t3 = f.getHandler("path.gltf") || f.getHandler("path.glb") || new GLTFLoader(f);
        t3.setWithCredentials(l.credentials === "include"), t3.setRequestHeader(l.headers || {}), t3.setCrossOrigin(u);
        let n2 = t3.resourcePath || t3.path || c;
        !/[\\/]$/.test(n2) && n2.length && (n2 += "/"), p = t3.parseAsync(e, n2).then((e2) => {
          e2.scene = e2.scene || new Group();
          let { scene: t4 } = e2;
          return t4.updateMatrix(), t4.matrix.multiply(h).decompose(t4.position, t4.quaternion, t4.scale), t4.matrixAutoUpdate = false, e2;
        });
        break;
      }
      default:
        p = this.invokeOnePlugin((i) => i.parseToMesh && i.parseToMesh(e, t2, n, r, a));
    }
    let _ = await p;
    if (_ === null) throw Error(`TilesRenderer: Content type "${g}" not supported.`);
    let y, ee2;
    _.isObject3D ? (y = _, ee2 = null) : (y = _.scene, ee2 = _), y.matrixAutoUpdate && y.updateMatrix(), y.matrix.premultiply(m), y.matrix.decompose(y.position, y.quaternion, y.scale), y.matrixAutoUpdate = false, y.matrixWorldNeedsUpdate = true, await this.invokeAllPlugins((e2) => e2.processTileModel && e2.processTileModel(y, t2)), y.traverse((e2) => {
      e2[Jt] = e2.frustumCulled, e2.userData.tile = t2;
    }), an(y, !this.autoDisableRendererCulling);
    let { resourceTracker: b } = this, x = a.aborted ? {} : t2, S = [];
    y.traverse((e2) => {
      if (e2.geometry && b.track(x, e2.geometry, {
        label: "geometry",
        bytes: estimateBytesUsed(e2.geometry),
        dispose: nn
      }), e2.material) {
        let t4 = e2.material;
        b.track(x, t4, {
          label: "material",
          dispose: nn
        });
        for (let e3 in t4) {
          let n3 = t4[e3];
          n3 && n3.isTexture && S.push(n3);
        }
      }
      let { meshFeatures: t3, structuralMetadata: n2 } = e2.userData;
      t3 && S.push(...t3.textures.filter((e3) => e3)), n2 && S.push(...n2.textures.filter((e3) => e3));
    });
    for (let e2 = 0, t3 = S.length; e2 < t3; e2++) {
      let t4 = S[e2];
      tn.lockTexture(t4), b.track(x, t4, {
        label: "texture",
        dispose: rn
      }), b.track(x, t4.source, {
        label: "texture",
        bytes: Vt(t4)
      });
    }
    a.aborted ? b.releaseAll(x) : (s.scene = y, s.metadata = ee2);
  }
  disposeTile(e) {
    super.disposeTile(e);
    let t2 = e.engineData;
    if (t2.scene) {
      let e2 = t2.scene.parent;
      e2 && e2.remove(t2.scene), t2.scene = null, t2.metadata = null;
    }
  }
  setTileActive(e, t2) {
    super.setTileActive(e, t2);
    let n = e.engineData.scene;
    n && (t2 ? (n.parent = this.group, n.updateMatrixWorld(true)) : this.visibleTiles.has(e) || (n.parent = null));
  }
  setTileVisible(e, t2) {
    let n = e.engineData.scene, { activeTiles: r, group: i } = this;
    n && (t2 ? i.add(n) : (i.remove(n), r.has(e) && (n.parent = i))), super.setTileVisible(e, t2);
  }
  calculateTileViewError(e, t2) {
    let n = e.engineData, r = this.cameras, i = this.cameraInfo, a = n.boundingVolume, o = false, s = 0, c = Infinity, l = 0, u = Infinity;
    for (let t3 = 0, n2 = r.length; t3 < n2; t3++) {
      let n3 = i[t3], r2, d;
      if (n3.isOrthographic) {
        let t4 = n3.pixelSize;
        r2 = e.geometricError / t4, d = Infinity;
      } else {
        let t4 = n3.sseDenominator;
        d = a.distanceToPoint(n3.position), r2 = d === 0 ? Infinity : e.geometricError / (d * t4);
      }
      let f = i[t3].frustum;
      a.intersectsFrustum(f) && (o = true, s = Math.max(s, r2), c = Math.min(c, d)), l = Math.max(l, r2), u = Math.min(u, d);
    }
    o ? (t2.inView = true, t2.error = s, t2.distanceFromCamera = c) : (t2.inView = false, t2.error = l, t2.distanceFromCamera = u);
  }
  dispose() {
    super.dispose(), this.group.removeFromParent();
  }
};
var sn = class extends Mesh {
  constructor() {
    super(new PlaneGeometry(0, 0), new cn()), this.renderOrder = Infinity;
  }
  onBeforeRender(e) {
    let t2 = this.material.uniforms;
    e.getSize(t2.resolution.value);
  }
  updateMatrixWorld() {
    this.matrixWorld.makeTranslation(this.position);
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
};
var cn = class extends ShaderMaterial {
  constructor() {
    super({
      depthWrite: false,
      depthTest: false,
      transparent: true,
      uniforms: {
        resolution: { value: new Vector2() },
        size: { value: 15 },
        thickness: { value: 2 },
        opacity: { value: 1 }
      },
      vertexShader: "\n\n				uniform float size;\n				uniform float thickness;\n				uniform vec2 resolution;\n				varying vec2 vUv;\n\n				void main() {\n\n					vUv = uv;\n\n					float aspect = resolution.x / resolution.y;\n					vec2 offset = uv * 2.0 - vec2( 1.0 );\n					offset.y *= aspect;\n\n					vec4 screenPoint = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n					screenPoint.xy += offset * ( size + thickness ) * screenPoint.w / resolution.x;\n\n					gl_Position = screenPoint;\n\n				}\n			",
      fragmentShader: "\n\n				uniform float size;\n				uniform float thickness;\n				uniform float opacity;\n\n				varying vec2 vUv;\n				void main() {\n\n					float ht = 0.5 * thickness;\n					float planeDim = size + thickness;\n					float offset = ( planeDim - ht - 2.0 ) / planeDim;\n					float texelThickness = ht / planeDim;\n\n					vec2 vec = vUv * 2.0 - vec2( 1.0 );\n					float dist = abs( length( vec ) - offset );\n					float fw = fwidth( dist ) * 0.5;\n					float a = smoothstep( texelThickness - fw, texelThickness + fw, dist );\n\n					gl_FragColor = vec4( 1, 1, 1, opacity * ( 1.0 - a ) );\n\n				}\n			"
    });
  }
};
var ln = new Vector2();
var un = new Vector2();
var dn = class {
  constructor() {
    this.domElement = null, this.buttons = 0, this.pointerType = null, this.pointerOrder = [], this.previousPositions = {}, this.pointerPositions = {}, this.startPositions = {}, this.pointerSetThisFrame = {}, this.hoverPosition = new Vector2(), this.hoverSet = false;
  }
  reset() {
    this.buttons = 0, this.pointerType = null, this.pointerOrder = [], this.previousPositions = {}, this.pointerPositions = {}, this.startPositions = {}, this.pointerSetThisFrame = {}, this.hoverPosition = new Vector2(), this.hoverSet = false;
  }
  updateFrame() {
    let { previousPositions: e, pointerPositions: t2 } = this;
    for (let n in t2) e[n].copy(t2[n]);
  }
  setHoverEvent(e) {
    (e.pointerType === "mouse" || e.type === "wheel") && (this.getAdjustedPointer(e, this.hoverPosition), this.hoverSet = true);
  }
  getLatestPoint(e) {
    return this.pointerType === null ? this.hoverSet ? (e.copy(this.hoverPosition), e) : null : (this.getCenterPoint(e), e);
  }
  getAdjustedPointer(e, t2) {
    let n = (this.domElement ? this.domElement : e.target).getBoundingClientRect(), r = e.clientX - n.left, i = e.clientY - n.top;
    t2.set(r, i);
  }
  addPointer(e) {
    let t2 = e.pointerId, n = new Vector2();
    this.getAdjustedPointer(e, n), this.pointerOrder.push(t2), this.pointerPositions[t2] = n, this.previousPositions[t2] = n.clone(), this.startPositions[t2] = n.clone(), this.getPointerCount() === 1 && (this.pointerType = e.pointerType, this.buttons = e.buttons);
  }
  updatePointer(e) {
    let t2 = e.pointerId;
    return t2 in this.pointerPositions && (this.getAdjustedPointer(e, this.pointerPositions[t2]), true);
  }
  deletePointer(e) {
    let t2 = e.pointerId, n = this.pointerOrder;
    n.splice(n.indexOf(t2), 1), delete this.pointerPositions[t2], delete this.previousPositions[t2], delete this.startPositions[t2], this.getPointerCount() === 0 && (this.buttons = 0, this.pointerType = null);
  }
  getPointerCount() {
    return this.pointerOrder.length;
  }
  getCenterPoint(e, t2 = this.pointerPositions) {
    let n = this.pointerOrder;
    if (this.getPointerCount() === 1 || this.getPointerType() === "mouse") {
      let r = n[0];
      return e.copy(t2[r]), e;
    }
    if (this.getPointerCount() === 2) {
      let n2 = this.pointerOrder[0], r = this.pointerOrder[1], i = t2[n2], a = t2[r];
      return e.addVectors(i, a).multiplyScalar(0.5), e;
    }
    return null;
  }
  getPreviousCenterPoint(e) {
    return this.getCenterPoint(e, this.previousPositions);
  }
  getStartCenterPoint(e) {
    return this.getCenterPoint(e, this.startPositions);
  }
  getMoveDistance() {
    return this.getCenterPoint(ln), this.getPreviousCenterPoint(un), ln.sub(un).length();
  }
  getTouchPointerDistance(e = this.pointerPositions) {
    if (this.getPointerCount() <= 1 || this.getPointerType() === "mouse") return 0;
    let { pointerOrder: t2 } = this, n = t2[0], r = t2[1], i = e[n], a = e[r];
    return i.distanceTo(a);
  }
  getPreviousTouchPointerDistance() {
    return this.getTouchPointerDistance(this.previousPositions);
  }
  getStartTouchPointerDistance() {
    return this.getTouchPointerDistance(this.startPositions);
  }
  getPointerType() {
    return this.pointerType;
  }
  isPointerTouch() {
    return this.getPointerType() === "touch";
  }
  getPointerButtons() {
    return this.buttons;
  }
  isLeftClicked() {
    return !!(this.buttons & 1);
  }
  isRightClicked() {
    return !!(this.buttons & 2);
  }
};
var fn = new Matrix4();
function pn(e, t2, n) {
  return n.makeTranslation(-e.x, -e.y, -e.z), fn.makeRotationFromQuaternion(t2), n.premultiply(fn), fn.makeTranslation(e.x, e.y, e.z), n.premultiply(fn), n;
}
function mn(e, t2, n) {
  n.x = e.x / t2.clientWidth * 2 - 1, n.y = -(e.y / t2.clientHeight) * 2 + 1, n.isVector3 && (n.z = 0);
}
function R2(e, t2, n) {
  let { origin: r, direction: i } = e instanceof Ray ? e : e.ray;
  r.set(t2.x, t2.y, -1).unproject(n), i.set(t2.x, t2.y, 1).unproject(n).sub(r), e.isRay || (e.near = 0, e.far = i.length(), e.camera = n), i.normalize();
}
var hn = 0.05;
var gn = 0.025;
var _n = new Matrix4();
var vn = new Matrix4();
var z = new Vector3();
var B = new Vector3();
var yn = new Vector3();
var bn = new Vector3();
var V = new Vector3();
var H = new Vector3();
var xn = new Vector3();
var Sn = new Vector3();
var U = new Quaternion();
var Cn = new Plane();
var W = new Vector3();
var wn = new Vector3();
var Tn = new Vector3();
var En = new Quaternion();
var G = new Ray();
var Dn = new Vector3();
var On = new Vector2();
var K = new Vector2();
var kn = new Vector2();
var An = new Vector2();
var jn = new Vector2();
var Mn = new Vector2();
var Nn = { type: "change" };
var Pn = { type: "start" };
var Fn = { type: "end" };
var In = 300;
var Ln = 30;
var Rn = 5;
var zn = 25e-4;
var Bn = class extends EventDispatcher {
  get enabled() {
    return this._enabled;
  }
  set enabled(e) {
    e !== this.enabled && (this._enabled = e, this.resetState(), this.pointerTracker.reset(), this.enabled || (this.dragInertia.set(0, 0, 0), this.rotationInertia.set(0, 0)));
  }
  constructor(e = null, t2 = null, n = null) {
    super(), this.isEnvironmentControls = true, this.domElement = null, this.camera = null, this.scene = null, this.tilesRenderer = null, this._enabled = true, this.cameraRadius = 5, this.rotationSpeed = 1, this.minAltitude = 0, this.maxAltitude = 0.45 * Math.PI, this.minDistance = 10, this.maxDistance = Infinity, this.minZoom = 0, this.maxZoom = Infinity, this.zoomSpeed = 1, this.adjustHeight = true, this.enableDamping = false, this.dampingFactor = 0.15, this.enableDoubleTapZoom = true, this.doubleTapZoomScale = 2, this.doubleTapZoomDuration = 0.25, this.fallbackPlane = new Plane(new Vector3(0, 1, 0), 0), this.useFallbackPlane = true, this.enableFlight = false, this.flightSpeed = 10, this.flightSpeedMultiplier = 4, this.scaleZoomOrientationAtEdges = false, this.autoAdjustCameraRotation = true, this.state = 0, this.pointerTracker = new dn(), this.needsUpdate = false, this.actionHeightOffset = 0, this.pivotPoint = new Vector3(), this.zoomDirectionSet = false, this.zoomPointSet = false, this.zoomDirection = new Vector3(), this.zoomPoint = new Vector3(), this.zoomDelta = 0, this.rotationInertiaPivot = new Vector3(), this.rotationInertia = new Vector2(), this.dragInertia = new Vector3(), this.inertiaTargetDistance = Infinity, this.inertiaStableFrames = 0, this.pivotMesh = new sn(), this.pivotMesh.raycast = () => {
    }, this.pivotMesh.scale.setScalar(0.25), this.raycaster = new Raycaster(), this.raycaster.firstHitOnly = true, this.up = new Vector3(0, 1, 0), this._lastTime = performance.now(), this._keysDown = /* @__PURE__ */ new Set(), this._detachCallback = null, this._upInitialized = false, this._lastUsedState = 0, this._zoomPointWasSet = false, this._doubleTapZoomActive = false, this._doubleTapZoomElapsed = 0, this._doubleTapPoint = new Vector2(), this._lastTapTime = -Infinity, this._lastTapPoint = new Vector2(), this._tilesOnChangeCallback = () => this.zoomPointSet = false, n && this.attach(n), t2 && this.setCamera(t2), e && this.setScene(e);
  }
  _getDeltaTime() {
    let e = performance.now(), t2 = e - this._lastTime;
    return this._lastTime = e, t2 * 1e-3;
  }
  setScene(e) {
    this.scene = e;
  }
  setCamera(e) {
    this.camera = e, this._upInitialized = false, this.zoomDirectionSet = false, this.zoomPointSet = false, this.needsUpdate = true, this.raycaster.camera = e, this.resetState();
  }
  attach(e) {
    if (this.domElement) throw Error("EnvironmentControls: Controls already attached to element");
    this.domElement = e, this.pointerTracker.domElement = e, e.style.touchAction = "none", e.hasAttribute("tabindex") || (e.tabIndex = -1);
    let t2 = (e2) => {
      this.enabled && e2.preventDefault();
    }, n = (e2) => {
      let { camera: t3, raycaster: n2, domElement: r2, up: i2, pivotMesh: a2, pointerTracker: o2, scene: s2, pivotPoint: c2, enabled: l2, enableFlight: u2, _keysDown: d2 } = this;
      if (!this.enabled) return;
      if (e2.preventDefault(), r2.focus(), o2.addPointer(e2), this.needsUpdate = true, this._cancelDoubleTapZoom(), o2.isPointerTouch()) {
        if (a2.visible = false, o2.getPointerCount() === 0) r2.setPointerCapture(e2.pointerId);
        else if (o2.getPointerCount() > 2) {
          this.resetState();
          return;
        }
      }
      o2.getCenterPoint(K), mn(K, r2, K), R2(n2, K, t3);
      let f = Math.abs(n2.ray.direction.dot(i2));
      if (f < hn || f < gn) return;
      let p = d2.has("w") || d2.has("s") || d2.has("a") || d2.has("d") || d2.has("q") || d2.has("e") || d2.has("arrowup") || d2.has("arrowdown") || d2.has("arrowleft") || d2.has("arrowright") || d2.has("shift");
      if (u2 && p && !o2.isPointerTouch() && (o2.isRightClicked() || o2.isLeftClicked())) {
        c2.copy(t3.position), this.setState(5);
        return;
      }
      let m = this._raycast(n2);
      m && (o2.getPointerCount() === 2 || o2.isRightClicked() || o2.isLeftClicked() && e2.shiftKey ? (c2.copy(m.point), a2.position.copy(m.point), a2.visible = !o2.isPointerTouch() && l2, a2.updateMatrixWorld(), s2.add(a2), this.setState(o2.isPointerTouch() ? 4 : 2)) : o2.isLeftClicked() && (c2.copy(m.point), a2.position.copy(m.point), a2.updateMatrixWorld(), s2.add(a2), this.setState(1)));
    }, r = false, i = (e2) => {
      let { pointerTracker: t3 } = this;
      if (!this.enabled) return;
      e2.preventDefault();
      let { pivotMesh: n2, enabled: i2 } = this;
      this.zoomDirectionSet = false, this.zoomPointSet = false, this.state !== 0 && (this.needsUpdate = true), t3.setHoverEvent(e2), t3.updatePointer(e2) && (t3.isPointerTouch() && t3.getPointerCount() === 2 && (r || (r = true, queueMicrotask(() => {
        r = false, t3.getCenterPoint(jn);
        let e3 = t3.getStartTouchPointerDistance(), a2 = t3.getTouchPointerDistance(), o2 = a2 - e3;
        if (this.state === 0 || this.state === 4) {
          t3.getCenterPoint(jn), t3.getStartCenterPoint(Mn);
          let e4 = 2 * window.devicePixelRatio, n3 = jn.distanceTo(Mn);
          (Math.abs(o2) > e4 || n3 > e4) && (Math.abs(o2) > n3 ? (this.setState(3), this.zoomDirectionSet = false) : this.setState(2));
        }
        if (this.state === 3) {
          let e4 = t3.getPreviousTouchPointerDistance();
          this.zoomDelta += a2 - e4, n2.visible = false;
        } else this.state === 2 && (n2.visible = i2);
      }))), this.dispatchEvent(Nn));
    }, a = (t3) => {
      let { pointerTracker: n2 } = this;
      if (this.enabled && n2.getPointerCount() !== 0) {
        if (this.enableDoubleTapZoom && t3.button === 0 && n2.getPointerCount() === 1 && (n2.getCenterPoint(K), n2.getStartCenterPoint(jn), K.distanceTo(jn) < Rn * window.devicePixelRatio)) {
          let e2 = performance.now();
          e2 - this._lastTapTime < In && K.distanceTo(this._lastTapPoint) < Ln * window.devicePixelRatio ? (this._lastTapTime = -Infinity, this._beginDoubleTapZoom(K)) : (this._lastTapTime = e2, this._lastTapPoint.copy(K));
        }
        n2.deletePointer(t3), n2.getPointerType() === "touch" && n2.getPointerCount() === 0 && e.releasePointerCapture(t3.pointerId), this.resetState(), this.needsUpdate = true;
      }
    }, o = (e2) => {
      if (!this.enabled) return;
      e2.preventDefault(), this._cancelDoubleTapZoom();
      let { pointerTracker: t3 } = this;
      t3.setHoverEvent(e2), t3.updatePointer(e2), this.dispatchEvent(Pn);
      let n2;
      switch (e2.deltaMode) {
        case 2:
          n2 = e2.deltaY * 800;
          break;
        case 1:
          n2 = e2.deltaY * 40;
          break;
        case 0:
          n2 = e2.deltaY;
      }
      let r2 = Math.sign(n2), i2 = Math.abs(n2);
      this.zoomDelta -= 0.25 * r2 * i2, this.needsUpdate = true, this._lastUsedState = 3, this.dispatchEvent(Fn);
    }, s = (e2) => {
      this.enabled && this.resetState();
    };
    e.addEventListener("contextmenu", t2), e.addEventListener("pointerdown", n), e.addEventListener("wheel", o, { passive: false });
    let c = e.getRootNode();
    c.addEventListener("pointermove", i), c.addEventListener("pointerup", a), c.addEventListener("pointerleave", s);
    let l = (e2) => {
      let { _keysDown: t3, state: n2 } = this;
      t3.add(e2.key.toLowerCase()), (t3.has("w") || t3.has("s") || t3.has("a") || t3.has("d") || t3.has("q") || t3.has("e") || t3.has("arrowup") || t3.has("arrowdown") || t3.has("arrowleft") || t3.has("arrowright")) && n2 !== 5 && this.resetState();
    }, u = (e2) => {
      this._keysDown.delete(e2.key.toLowerCase());
    }, d = () => {
      this._keysDown.clear();
    };
    e.addEventListener("keydown", l), window.addEventListener("keyup", u), window.addEventListener("blur", d), this._detachCallback = () => {
      e.removeEventListener("contextmenu", t2), e.removeEventListener("pointerdown", n), e.removeEventListener("wheel", o), c.removeEventListener("pointermove", i), c.removeEventListener("pointerup", a), c.removeEventListener("pointerleave", s), e.removeEventListener("keydown", l), window.removeEventListener("keyup", u), window.removeEventListener("blur", d);
    };
  }
  detach() {
    this.domElement = null, this._detachCallback && (this._detachCallback(), this._detachCallback = null, this.pointerTracker.reset());
  }
  getUpDirection(e, t2) {
    t2.copy(this.up);
  }
  getCameraUpDirection(e) {
    this.getUpDirection(this.camera.position, e);
  }
  getPivotPoint(e) {
    let t2 = null;
    this._lastUsedState === 3 ? this._zoomPointWasSet && (t2 = e.copy(this.zoomPoint)) : (this._lastUsedState === 2 || this._lastUsedState === 1) && (t2 = e.copy(this.pivotPoint));
    let { camera: n, raycaster: r } = this;
    t2 !== null && (B.copy(t2).project(n), (B.x < -1 || B.x > 1 || B.y < -1 || B.y > 1) && (t2 = null)), R2(r, {
      x: 0,
      y: 0
    }, n);
    let i = this._raycast(r);
    return i && (t2 === null || i.distance < t2.distanceTo(r.ray.origin)) && (t2 = e.copy(i.point)), t2;
  }
  resetState() {
    this.state !== 0 && this.dispatchEvent(Fn), this.state = 0, this.pivotMesh.removeFromParent(), this.pivotMesh.visible = this.enabled, this.actionHeightOffset = 0, this.pointerTracker.reset();
  }
  setState(e = this.state, t2 = true) {
    this.state !== e && (this.state === 0 && t2 && this.dispatchEvent(Pn), this.pivotMesh.visible = this.enabled, this.dragInertia.set(0, 0, 0), this.rotationInertia.set(0, 0), this.inertiaStableFrames = 0, this.state = e, e !== 0 && e !== 4 && (this._lastUsedState = e));
  }
  update(e = Math.min(this._getDeltaTime(), 0.064)) {
    if (!this.enabled || !this.camera || e === 0) return;
    let { camera: t2, cameraRadius: n, pivotPoint: r, up: i, state: a, adjustHeight: o, autoAdjustCameraRotation: s } = this;
    t2.quaternion.normalize(), t2.updateMatrixWorld(), this.getCameraUpDirection(W), this._upInitialized || (this._upInitialized = true, this.up.copy(W)), this.zoomPointSet = false, this._updateDoubleTapZoom(e);
    let c = this._inertiaNeedsUpdate(), l = this.needsUpdate || c;
    if (this.needsUpdate || c) {
      let n2 = this.zoomDelta;
      this._updateZoom(), this._updatePosition(e), this._updateRotation(e), a === 1 || a === 2 || a === 5 ? (V.set(0, 0, -1).transformDirection(t2.matrixWorld), this.inertiaTargetDistance = B.copy(r).sub(t2.position).dot(V)) : a === 0 && this._updateInertia(e), (a !== 0 || n2 !== 0 || c) && this.dispatchEvent(Nn), this.needsUpdate = false;
    }
    let u = this._updateFlight(e);
    u && (this.dragInertia.set(0, 0, 0), this.rotationInertia.set(0, 0, 0), this.dispatchEvent(Nn));
    let d = t2.isOrthographicCamera ? null : o && !u && this._getPointBelowCamera() || null;
    if (this.getCameraUpDirection(W), this._setFrame(W), (this.state === 1 || this.state === 2 || this.state === 5) && this.actionHeightOffset !== 0) {
      let { actionHeightOffset: e2 } = this;
      t2.position.addScaledVector(i, -e2), r.addScaledVector(i, -e2), d && (d.distance -= e2);
    }
    if (this.actionHeightOffset = 0, d) {
      let e2 = d.distance;
      if (e2 < n) {
        let a2 = n - e2;
        t2.position.addScaledVector(i, a2), r.addScaledVector(i, a2), this.actionHeightOffset = a2;
      }
    }
    this.pointerTracker.updateFrame(), (l && s || u) && (this.getCameraUpDirection(W), this._alignCameraUp(W, 1), this.getCameraUpDirection(W), this._clampRotation(W));
  }
  adjustCamera(e) {
    let { adjustHeight: t2, cameraRadius: n } = this;
    if (e.isPerspectiveCamera) {
      this.getUpDirection(e.position, W);
      let r = t2 && this._getPointBelowCamera(e.position, W) || null;
      if (r) {
        let t3 = r.distance;
        t3 < n && e.position.addScaledVector(W, n - t3);
      }
    }
  }
  dispose() {
    this.detach();
  }
  _updateInertia(e) {
    let { rotationInertia: t2, pivotPoint: n, dragInertia: r, enableDamping: i, dampingFactor: a, camera: o, cameraRadius: s, minDistance: c, inertiaTargetDistance: l } = this;
    if (!this.enableDamping || this.inertiaStableFrames > 1) {
      r.set(0, 0, 0), t2.set(0, 0, 0);
      return;
    }
    let u = 2 ** (-e / a), d = Math.max(o.near, s, c, l), f = 25e-5;
    if (t2.lengthSq() > 0) {
      R2(G, B.set(0, 0, -1), o), G.applyMatrix4(o.matrixWorldInverse), G.direction.normalize(), G.recast(-G.direction.dot(G.origin)).at(d / G.direction.z, B), B.applyMatrix4(o.matrixWorld), R2(G, z.set(f, f, -1), o), G.applyMatrix4(o.matrixWorldInverse), G.direction.normalize(), G.recast(-G.direction.dot(G.origin)).at(d / G.direction.z, z), z.applyMatrix4(o.matrixWorld), B.sub(n).normalize(), z.sub(n).normalize();
      let r2 = B.angleTo(z) / e;
      t2.multiplyScalar(u), (t2.lengthSq() < r2 ** 2 || !i) && t2.set(0, 0);
    }
    if (r.lengthSq() > 0) {
      R2(G, B.set(0, 0, -1), o), G.applyMatrix4(o.matrixWorldInverse), G.direction.normalize(), G.recast(-G.direction.dot(G.origin)).at(d / G.direction.z, B), B.applyMatrix4(o.matrixWorld), R2(G, z.set(f, f, -1), o), G.applyMatrix4(o.matrixWorldInverse), G.direction.normalize(), G.recast(-G.direction.dot(G.origin)).at(d / G.direction.z, z), z.applyMatrix4(o.matrixWorld);
      let t3 = B.distanceTo(z) / e;
      r.multiplyScalar(u), (r.lengthSq() < t3 ** 2 || !i) && r.set(0, 0, 0);
    }
    t2.lengthSq() > 0 && this._applyRotation(t2.x * e, t2.y * e, n), r.lengthSq() > 0 && (o.position.addScaledVector(r, e), o.updateMatrixWorld());
  }
  _inertiaNeedsUpdate() {
    let { rotationInertia: e, dragInertia: t2 } = this;
    return e.lengthSq() !== 0 || t2.lengthSq() !== 0;
  }
  _getFlightSpeedScale() {
    return 1;
  }
  _updateFlight(e) {
    let { camera: t2, enableFlight: n, flightSpeed: r, flightSpeedMultiplier: i, _keysDown: a } = this;
    if (!n || t2.isOrthographicCamera) return false;
    let o = a.has("w") || a.has("arrowup"), s = a.has("s") || a.has("arrowdown"), c = a.has("a") || a.has("arrowleft"), l = a.has("d") || a.has("arrowright"), u = a.has("q"), d = a.has("e"), f = (a.has("shift") ? i : 1) * r * this._getFlightSpeedScale() * e;
    return Dn.set(!!l - +!!c, !!u - +!!d, !!s - +!!o), Dn.lengthSq() !== 0 && (Dn.normalize().transformDirection(t2.matrixWorld), t2.position.addScaledVector(Dn, f), t2.updateMatrixWorld(), true);
  }
  _updateZoom() {
    let { zoomPoint: e, zoomDirection: t2, camera: n, minDistance: r, maxDistance: i, pointerTracker: a, domElement: o, minZoom: s, maxZoom: c, zoomSpeed: l, state: u } = this, d = this.zoomDelta;
    if (this.zoomDelta = 0, !(!a.getLatestPoint(K) || d === 0 && u !== 3)) {
      if (this.rotationInertia.set(0, 0), this.dragInertia.set(0, 0, 0), n.isOrthographicCamera) {
        this._updateZoomDirection();
        let e2 = this.zoomPointSet || this._updateZoomPoint();
        mn(K, o, wn), wn.unproject(n);
        let t3 = 0.95 ** (-l * d * 0.05);
        t3 > 1 ? c < n.zoom * t3 && (t3 = 1) : s > n.zoom * t3 && (t3 = 1), n.zoom *= t3, n.updateProjectionMatrix(), e2 && (mn(K, o, Tn), Tn.unproject(n), n.position.sub(Tn).add(wn), n.updateMatrixWorld());
      } else {
        this._updateZoomDirection();
        let a2 = B.copy(t2);
        if (this.zoomPointSet || this._updateZoomPoint()) {
          let a3 = e.distanceTo(n.position);
          if (d < 0) {
            let e2 = Math.min(0, a3 - i);
            d = d * a3 * l * zn, d = Math.max(d, e2);
          } else {
            let e2 = Math.max(0, a3 - r);
            d = d * Math.max(a3 - r, 0) * l * zn, d = Math.min(d, e2);
          }
          n.position.addScaledVector(t2, d), n.updateMatrixWorld();
        } else {
          let e2 = this._getPointBelowCamera();
          if (e2) {
            let t3 = e2.distance;
            a2.set(0, 0, -1).transformDirection(n.matrixWorld), n.position.addScaledVector(a2, d * t3 * 0.01), n.updateMatrixWorld();
          } else n.position.addScaledVector(t2, d), n.updateMatrixWorld();
        }
      }
    }
  }
  _beginDoubleTapZoom(e) {
    let { camera: t2, raycaster: n, domElement: r } = this;
    mn(e, r, jn), R2(n, jn, t2);
    let i = this._raycast(n);
    i !== null && (this.zoomPoint.copy(i.point), this.zoomPointSet = true, this.zoomDirection.copy(n.ray.direction).normalize(), this.zoomDirectionSet = true, this._doubleTapPoint.copy(e), this._doubleTapZoomActive = true, this._doubleTapZoomElapsed = 0, this.needsUpdate = true, this.dispatchEvent(Pn));
  }
  _updateDoubleTapZoom(e) {
    if (!this._doubleTapZoomActive) return;
    let { doubleTapZoomDuration: t2, doubleTapZoomScale: n, zoomSpeed: r, pointerTracker: i } = this;
    i.getLatestPoint(K) === null && (i.hoverPosition.copy(this._doubleTapPoint), i.hoverSet = true);
    let a = Math.log(n) / (zn * r), o = (e2) => 1 - (1 - MathUtils.clamp(e2, 0, 1)) ** 3, s = o(this._doubleTapZoomElapsed / t2);
    this._doubleTapZoomElapsed += e;
    let c = o(this._doubleTapZoomElapsed / t2);
    this.zoomDelta += a * (c - s), this.needsUpdate = true, this._doubleTapZoomElapsed >= t2 && (this._doubleTapZoomActive = false, this.dispatchEvent(Fn));
  }
  _cancelDoubleTapZoom() {
    this._doubleTapZoomActive && (this._doubleTapZoomActive = false, this.dispatchEvent(Fn));
  }
  _updateZoomDirection() {
    if (this.zoomDirectionSet) return;
    let { domElement: e, raycaster: t2, camera: n, zoomDirection: r, pointerTracker: i } = this;
    i.getLatestPoint(K), mn(K, e, wn), R2(t2, wn, n), r.copy(t2.ray.direction).normalize(), this.zoomDirectionSet = true;
  }
  _updateZoomPoint() {
    let { camera: e, zoomDirectionSet: t2, zoomDirection: n, raycaster: r, zoomPoint: i, pointerTracker: a, domElement: o } = this;
    if (this._zoomPointWasSet = false, !t2) return false;
    e.isOrthographicCamera && a.getLatestPoint(On) ? (mn(On, o, On), R2(r, On, e)) : (r.ray.origin.copy(e.position), r.ray.direction.copy(n), r.near = 0, r.far = Infinity);
    let s = this._raycast(r);
    return s ? (i.copy(s.point), this.zoomPointSet = true, this._zoomPointWasSet = true, true) : false;
  }
  _getPointBelowCamera(e = this.camera.position, t2 = this.up) {
    let { raycaster: n } = this;
    n.ray.direction.copy(t2).multiplyScalar(-1), n.ray.origin.copy(e).addScaledVector(t2, 1e5), n.near = 0, n.far = Infinity;
    let r = this._raycast(n);
    return r && (r.distance -= 1e5), r;
  }
  _updatePosition(e) {
    let { raycaster: t2, camera: n, pivotPoint: r, up: i, pointerTracker: a, domElement: o, state: s, dragInertia: c } = this;
    if (s === 1) {
      if (a.getCenterPoint(K), mn(K, o, K), Cn.setFromNormalAndCoplanarPoint(i, r), R2(t2, K, n), Math.abs(t2.ray.direction.dot(i)) < hn) {
        let e2 = Math.acos(hn);
        Sn.crossVectors(t2.ray.direction, i).normalize(), t2.ray.direction.copy(i).applyAxisAngle(Sn, e2).multiplyScalar(-1);
      }
      if (this.getUpDirection(r, W), Math.abs(t2.ray.direction.dot(W)) < gn) {
        let e2 = Math.acos(gn);
        Sn.crossVectors(t2.ray.direction, W).normalize(), t2.ray.direction.copy(W).applyAxisAngle(Sn, e2).multiplyScalar(-1);
      }
      t2.ray.intersectPlane(Cn, B) && (z.subVectors(r, B), n.position.add(z), n.updateMatrixWorld(), z.multiplyScalar(1 / e), a.getMoveDistance() / e < 2 * window.devicePixelRatio ? this.inertiaStableFrames++ : (c.copy(z), this.inertiaStableFrames = 0));
    }
  }
  _updateRotation(e) {
    let { pivotPoint: t2, pointerTracker: n, domElement: r, state: i, rotationInertia: a } = this;
    (i === 2 || i === 5) && (i === 5 && t2.copy(this.camera.position), n.getCenterPoint(K), n.getPreviousCenterPoint(kn), An.subVectors(K, kn).multiplyScalar(2 * Math.PI / r.clientHeight), this._applyRotation(An.x, An.y, t2), An.multiplyScalar(1 / e), n.getMoveDistance() / e < 2 * window.devicePixelRatio ? this.inertiaStableFrames++ : (a.copy(An), this.inertiaStableFrames = 0));
  }
  _applyRotation(e, t2, n) {
    if (e === 0 && t2 === 0) return;
    let { camera: r, minAltitude: i, maxAltitude: a, rotationSpeed: o } = this, s = -e * o, c = t2 * o;
    V.set(0, 0, 1).transformDirection(r.matrixWorld), H.set(1, 0, 0).transformDirection(r.matrixWorld), this.getUpDirection(n, W);
    let l;
    W.dot(V) > 1 - 1e-10 ? l = 0 : (B.crossVectors(W, V).normalize(), l = Math.sign(B.dot(H)) * W.angleTo(V)), c > 0 ? (c = Math.min(l - i, c), c = Math.max(0, c)) : (c = Math.max(l - a, c), c = Math.min(0, c)), U.setFromAxisAngle(W, s), pn(n, U, _n), r.matrixWorld.premultiply(_n), H.set(1, 0, 0).transformDirection(r.matrixWorld), U.setFromAxisAngle(H, -c), pn(n, U, _n), r.matrixWorld.premultiply(_n), r.matrixWorld.decompose(r.position, r.quaternion, B);
  }
  _setFrame(e) {
    let { up: t2, camera: n, zoomPoint: r, zoomDirectionSet: i, zoomPointSet: a, scaleZoomOrientationAtEdges: o } = this;
    if (i && (a || this._updateZoomPoint())) {
      if (U.setFromUnitVectors(t2, e), o) {
        this.getUpDirection(r, B);
        let e2 = Math.max(B.dot(t2) - 0.6, 0) / 0.4;
        e2 = MathUtils.mapLinear(e2, 0, 0.5, 0, 1), e2 = Math.min(e2, 1), n.isOrthographicCamera && (e2 *= 0.1), U.slerp(En, 1 - e2);
      }
      pn(r, U, _n), n.updateMatrixWorld(), n.matrixWorld.premultiply(_n), n.matrixWorld.decompose(n.position, n.quaternion, B), this.zoomDirectionSet = false, this._updateZoomDirection();
    }
    t2.copy(e), n.updateMatrixWorld();
  }
  _raycast(e) {
    let { scene: t2, useFallbackPlane: n, fallbackPlane: r } = this, i = e.intersectObject(t2)[0] || null;
    if (i) return i;
    if (n) {
      let t3 = r;
      if (e.ray.intersectPlane(t3, B)) return {
        point: B.clone(),
        distance: e.ray.origin.distanceTo(B)
      };
    }
    return null;
  }
  _alignCameraUp(e, t2 = 1) {
    let { camera: n, state: r, pivotPoint: i, zoomPoint: a, zoomPointSet: o } = this;
    n.updateMatrixWorld(), V.set(0, 0, -1).transformDirection(n.matrixWorld), H.set(-1, 0, 0).transformDirection(n.matrixWorld);
    let s = MathUtils.mapLinear(1 - Math.abs(V.dot(e)), 0, 0.2, 0, 1);
    s = MathUtils.clamp(s, 0, 1), t2 *= s, xn.crossVectors(e, V), xn.lerp(H, 1 - t2).normalize(), U.setFromUnitVectors(H, xn), n.quaternion.premultiply(U);
    let c = null;
    r === 1 || r === 2 || r === 5 ? c = yn.copy(i) : o && (c = yn.copy(a)), c && (vn.copy(n.matrixWorld).invert(), B.copy(c).applyMatrix4(vn), n.updateMatrixWorld(), B.applyMatrix4(n.matrixWorld), bn.subVectors(c, B), n.position.add(bn)), n.updateMatrixWorld();
  }
  _clampRotation(e) {
    let { camera: t2, minAltitude: n, maxAltitude: r, state: i, pivotPoint: a, zoomPoint: o, zoomPointSet: s } = this;
    t2.updateMatrixWorld(), V.set(0, 0, 1).transformDirection(t2.matrixWorld), H.set(1, 0, 0).transformDirection(t2.matrixWorld);
    let c;
    e.dot(V) > 1 - 1e-10 ? c = 0 : (B.crossVectors(e, V), c = Math.sign(B.dot(H)) * e.angleTo(V));
    let l;
    if (c > r) l = r;
    else if (c < n) l = n;
    else return;
    V.copy(e), U.setFromAxisAngle(H, l), V.applyQuaternion(U).normalize(), B.crossVectors(V, H).normalize(), _n.makeBasis(H, B, V), t2.quaternion.setFromRotationMatrix(_n);
    let u = null;
    i === 1 || i === 2 || i === 5 ? u = yn.copy(a) : s && (u = yn.copy(o)), u && (vn.copy(t2.matrixWorld).invert(), B.copy(u).applyMatrix4(vn), t2.updateMatrixWorld(), B.applyMatrix4(t2.matrixWorld), bn.subVectors(u, B), t2.position.add(bn)), t2.updateMatrixWorld();
  }
};
var Vn = new Matrix4();
var Hn = new Matrix4();
var q = new Vector3();
var J = new Vector3();
var Y = new Vector3();
var X = new Vector3();
var Un = new Vector3();
var Wn = new Vector3();
var Z = new Quaternion();
var Gn = new Quaternion();
var Kn = new Vector3();
var qn = new Vector3();
var Q = new Ray();
var Jn = new Xe();
var Yn = new Vector2();
var Xn = {};
var Zn = 2550;
var Qn = class extends Bn {
  get ellipsoidFrame() {
    return this.ellipsoidGroup.matrixWorld;
  }
  get ellipsoidFrameInverse() {
    let { ellipsoidGroup: e, ellipsoidFrame: t2, _ellipsoidFrameInverse: n } = this;
    return e.matrixWorldInverse ? e.matrixWorldInverse : n.copy(t2).invert();
  }
  constructor(e = null, t2 = null, n = null) {
    super(e, t2, n), this.isGlobeControls = true, this._dragMode = 0, this._rotationMode = 0, this.maxZoom = 0.01, this._dragBaselineMatrix = new Matrix4(), this._dragBaselineRotation = new Quaternion(), this._dragBaselineSet = false, this.nearMargin = 0.25, this.farMargin = 0, this.useFallbackPlane = false, this.autoAdjustCameraRotation = false, this.globeInertia = new Quaternion(), this.globeInertiaFactor = 0, this.ellipsoid = Ze.clone(), this.ellipsoidGroup = new Group(), this._ellipsoidFrameInverse = new Matrix4();
  }
  setEllipsoid(e, t2) {
    this.ellipsoid = e || Ze.clone(), this.ellipsoidGroup = t2 || new Group();
  }
  getPivotPoint(e) {
    let { camera: t2, ellipsoidFrame: n, ellipsoidFrameInverse: r, ellipsoid: i } = this;
    return X.set(0, 0, -1).transformDirection(t2.matrixWorld), Q.origin.copy(t2.position), Q.direction.copy(X), Q.applyMatrix4(r), i.closestPointToRayEstimate(Q, J).applyMatrix4(n), (super.getPivotPoint(e) === null || q.subVectors(e, Q.origin).dot(Q.direction) > q.subVectors(J, Q.origin).dot(Q.direction)) && e.copy(J), e;
  }
  getVectorToCenter(e) {
    let { ellipsoidFrame: t2, camera: n } = this;
    return e.setFromMatrixPosition(t2).sub(n.position);
  }
  getDistanceToCenter() {
    return this.getVectorToCenter(J).length();
  }
  getUpDirection(e, t2) {
    let { ellipsoidFrame: n, ellipsoidFrameInverse: r, ellipsoid: i } = this;
    J.copy(e).applyMatrix4(r), i.getPositionToNormal(J, t2), t2.transformDirection(n);
  }
  getCameraUpDirection(e) {
    let { ellipsoidFrame: t2, ellipsoidFrameInverse: n, ellipsoid: r, camera: i } = this;
    i.isOrthographicCamera ? (this._getVirtualOrthoCameraPosition(J), J.applyMatrix4(n), r.getPositionToNormal(J, e), e.transformDirection(t2)) : this.getUpDirection(i.position, e);
  }
  update(e = Math.min(this._getDeltaTime(), 0.064)) {
    if (!this.enabled || !this.camera || e === 0) return;
    let { camera: t2, pivotMesh: n } = this;
    this._isNearControls() ? this.scaleZoomOrientationAtEdges = this.zoomDelta < 0 : (this.state !== 0 && this._dragMode !== 1 && this._rotationMode !== 1 && (n.visible = false), this.scaleZoomOrientationAtEdges = false);
    let r = this.needsUpdate || this._inertiaNeedsUpdate();
    super.update(e), this.adjustCamera(t2), r && (this._isNearControls() || this.state === 5) && (this.getCameraUpDirection(Wn), this._alignCameraUp(Wn, 1), this.getCameraUpDirection(Wn), this._clampRotation(Wn));
  }
  adjustCamera(e) {
    super.adjustCamera(e);
    let { ellipsoidFrame: t2, ellipsoidFrameInverse: n, ellipsoid: r, nearMargin: i, farMargin: a } = this, o = this._getMaxWorldRadius();
    if (e.isPerspectiveCamera) {
      let s = J.setFromMatrixPosition(t2).sub(e.position).length(), c = i * o, l = MathUtils.clamp((s - o) / c, 0, 1), u = MathUtils.lerp(1, 1e3, l);
      e.near = Math.max(u, s - o - c), q.copy(e.position).applyMatrix4(n), r.getPositionToCartographic(q, Xn);
      let d = Math.max(r.getPositionElevation(q), Zn);
      e.far = r.calculateHorizonDistance(Xn.lat, d) + 0.1 + o * a, e.updateProjectionMatrix();
    } else {
      this._getVirtualOrthoCameraPosition(e.position, e), e.updateMatrixWorld(), Vn.copy(e.matrixWorld).invert(), J.setFromMatrixPosition(t2).applyMatrix4(Vn);
      let n2 = -J.z;
      e.near = n2 - o * (1 + i), e.far = n2 + 0.1 + o * a, e.position.addScaledVector(X, e.near), e.far -= e.near, e.near = 0, e.updateProjectionMatrix(), e.updateMatrixWorld();
    }
  }
  setState(...e) {
    super.setState(...e), this._dragMode = 0, this._rotationMode = 0, this._dragBaselineSet = false;
  }
  _updateInertia(e) {
    super._updateInertia(e);
    let { globeInertia: t2, enableDamping: n, dampingFactor: r, camera: i, cameraRadius: a, minDistance: o, inertiaTargetDistance: s, ellipsoidFrame: c } = this;
    if (!this.enableDamping || this.inertiaStableFrames > 1) {
      this.globeInertiaFactor = 0, this.globeInertia.identity();
      return;
    }
    let l = 2 ** (-e / r), u = Math.max(i.near, a, o, s), d = 25e-5;
    if (Y.setFromMatrixPosition(c), this.globeInertiaFactor !== 0) {
      R2(Q, J.set(0, 0, -1), i), Q.applyMatrix4(i.matrixWorldInverse), Q.direction.normalize(), Q.recast(-Q.direction.dot(Q.origin)).at(u / Q.direction.z, J), J.applyMatrix4(i.matrixWorld), R2(Q, q.set(d, d, -1), i), Q.applyMatrix4(i.matrixWorldInverse), Q.direction.normalize(), Q.recast(-Q.direction.dot(Q.origin)).at(u / Q.direction.z, q), q.applyMatrix4(i.matrixWorld), J.sub(Y).normalize(), q.sub(Y).normalize(), this.globeInertiaFactor *= l;
      let r2 = J.angleTo(q) / e;
      (2 * Math.acos(t2.w) * this.globeInertiaFactor < r2 || !n) && (this.globeInertiaFactor = 0, t2.identity());
    }
    this.globeInertiaFactor !== 0 && (t2.w === 1 && (t2.x !== 0 || t2.y !== 0 || t2.z !== 0) && (t2.w = Math.min(t2.w, 1 - 1e-9)), Y.setFromMatrixPosition(c), Z.identity().slerp(t2, this.globeInertiaFactor * e), pn(Y, Z, Hn), i.matrixWorld.premultiply(Hn), i.matrixWorld.decompose(i.position, i.quaternion, J));
  }
  _inertiaNeedsUpdate() {
    return super._inertiaNeedsUpdate() || this.globeInertiaFactor !== 0;
  }
  _getFlightSpeedScale() {
    let e = this.getDistanceToCenter() - this._getMaxWorldRadius();
    return 2 * Math.max(e, 1e3);
  }
  _updateFlight(e) {
    let { camera: t2 } = this, n = super._updateFlight(e);
    if (n) {
      this._dragBaselineSet = false;
      let e2 = this._getMaxPerspectiveDistance(), n2 = this.getDistanceToCenter();
      if (n2 > e2 && (this.getVectorToCenter(J).normalize(), t2.position.addScaledVector(J, n2 - e2), t2.updateMatrixWorld()), !this._isNearControls()) {
        let t3 = MathUtils.clamp(MathUtils.mapLinear(this.getDistanceToCenter(), this._getPerspectiveTransitionDistance(), e2, 0, 1), 0, 1);
        this._tiltTowardsCenter(0.02 * t3), this._alignCameraUpToNorth(0.01 * t3);
      }
    }
    return n;
  }
  _updatePosition(e) {
    if (this.state === 1) {
      this._dragMode === 0 && (this._dragMode = this._isNearControls() ? 1 : -1);
      let { raycaster: t2, camera: n, pivotPoint: r, pointerTracker: i, domElement: a, ellipsoidFrame: o, ellipsoidFrameInverse: s } = this, c = q, l = Un;
      this._dragBaselineSet ||= (this._dragBaselineMatrix.copy(n.matrixWorld), this._dragBaselineRotation.identity(), true), i.getCenterPoint(Yn), mn(Yn, a, Yn), Vn.copy(n.matrixWorld), n.matrixWorld.copy(this._dragBaselineMatrix), R2(t2, Yn, n), n.matrixWorld.copy(Vn), t2.ray.applyMatrix4(s);
      let u = J.copy(r).applyMatrix4(s).length();
      if (Jn.radius.setScalar(u), !Jn.intersectRay(t2.ray, J)) {
        let { origin: e2, direction: n2 } = t2.ray, r2 = c.copy(e2).normalize(), i2 = l.copy(n2).addScaledVector(r2, -r2.dot(n2)).normalize(), a2 = e2.length(), o2 = u * Math.sqrt(Math.max(1 - (u / a2) ** 2, 0));
        J.copy(r2).multiplyScalar(u * u / a2).addScaledVector(i2, o2);
      }
      J.applyMatrix4(o), Y.setFromMatrixPosition(o), c.subVectors(r, Y).normalize(), l.subVectors(J, Y).normalize(), Z.setFromUnitVectors(l, c), Gn.copy(this._dragBaselineRotation).invert().premultiply(Z), this._dragBaselineRotation.copy(Z), pn(Y, Z, Hn), n.matrixWorld.copy(this._dragBaselineMatrix).premultiply(Hn), n.matrixWorld.decompose(n.position, n.quaternion, J), i.getMoveDistance() / e < 2 * window.devicePixelRatio ? this.inertiaStableFrames++ : (this.globeInertia.copy(Gn), this.globeInertiaFactor = 1 / e, this.inertiaStableFrames = 0);
    }
  }
  _updateRotation(...e) {
    this.state === 5 ? super._updateRotation(...e) : this._rotationMode === 1 || this._isNearControls() ? (this._rotationMode = 1, super._updateRotation(...e)) : (this.pivotMesh.visible = false, this._rotationMode = -1);
  }
  _updateZoom() {
    let { zoomDelta: e, zoomSpeed: t2, zoomPoint: n, camera: r, maxZoom: i, state: a } = this;
    if (a !== 3 && e === 0) return;
    this.rotationInertia.set(0, 0), this.dragInertia.set(0, 0, 0), this.globeInertia.identity(), this.globeInertiaFactor = 0, this._dragBaselineSet = false;
    let o = MathUtils.clamp(MathUtils.mapLinear(Math.abs(e), 0, 20, 0, 1), 0, 1);
    if (this._isNearControls() || e > 0) {
      if (this._updateZoomDirection(), e < 0 && (this.zoomPointSet || this._updateZoomPoint())) {
        X.set(0, 0, -1).transformDirection(r.matrixWorld).normalize(), qn.copy(this.up).multiplyScalar(-1), this.getUpDirection(n, Kn);
        let e2 = MathUtils.clamp(MathUtils.mapLinear(-Kn.dot(qn), 1, 0.95, 0, 1), 0, 1), t3 = 1 - X.dot(qn), i2 = r.isOrthographicCamera ? 0.05 : 1, a2 = MathUtils.clamp(o * 3, 0, 1), s = Math.min(e2 * t3 * i2 * a2, 0.1);
        qn.lerpVectors(X, qn, s).normalize(), Z.setFromUnitVectors(X, qn), pn(n, Z, Hn), r.matrixWorld.premultiply(Hn), r.matrixWorld.decompose(r.position, r.quaternion, qn), this.zoomDirection.subVectors(n, r.position).normalize();
      }
      super._updateZoom();
    } else if (r.isPerspectiveCamera) {
      let n2 = this._getPerspectiveTransitionDistance(), r2 = this._getMaxPerspectiveDistance(), i2 = MathUtils.mapLinear(this.getDistanceToCenter(), n2, r2, 0, 1);
      this._tiltTowardsCenter(MathUtils.lerp(0, 0.4, i2 * o)), this._alignCameraUpToNorth(MathUtils.lerp(0, 0.2, i2 * o));
      let a2 = e * (this.getDistanceToCenter() - this._getMaxWorldRadius()) * t2 * zn, s = Math.max(a2, Math.min(this.getDistanceToCenter() - r2, 0));
      this.getVectorToCenter(J).normalize(), this.camera.position.addScaledVector(J, s), this.camera.updateMatrixWorld(), this.zoomDelta = 0;
    } else {
      let e2 = this._getOrthographicTransitionZoom(), n2 = this._getMinOrthographicZoom(), a2 = MathUtils.mapLinear(r.zoom, e2, n2, 0, 1);
      this._tiltTowardsCenter(MathUtils.lerp(0, 0.4, a2 * o)), this._alignCameraUpToNorth(MathUtils.lerp(0, 0.2, a2 * o));
      let s = this.zoomDelta, c = 0.95 ** (-t2 * s * 0.05), l = n2 / r.zoom, u = Math.max(c, Math.min(l, 1));
      r.zoom = Math.min(i, r.zoom * u), r.updateProjectionMatrix(), this.zoomDelta = 0, this.zoomDirectionSet = false;
    }
  }
  _alignCameraUpToNorth(e) {
    let { ellipsoidFrame: t2 } = this;
    Wn.set(0, 0, 1).transformDirection(t2), this._alignCameraUp(Wn, e);
  }
  _tiltTowardsCenter(e) {
    let { camera: t2, ellipsoidFrame: n } = this;
    X.set(0, 0, -1).transformDirection(t2.matrixWorld).normalize(), J.setFromMatrixPosition(n).sub(t2.position).normalize(), J.lerp(X, 1 - e).normalize(), Z.setFromUnitVectors(X, J), t2.quaternion.premultiply(Z), t2.updateMatrixWorld();
  }
  _getPerspectiveTransitionDistance() {
    let { camera: e } = this;
    if (!e.isPerspectiveCamera) throw Error();
    let t2 = this._getMaxWorldRadius(), n = 2 * Math.atan(Math.tan(MathUtils.DEG2RAD * e.fov * 0.5) * e.aspect), r = t2 / Math.tan(MathUtils.DEG2RAD * e.fov * 0.5), i = t2 / Math.tan(n * 0.5);
    return Math.max(r, i);
  }
  _getMaxPerspectiveDistance() {
    let { camera: e } = this;
    if (!e.isPerspectiveCamera) throw Error();
    let t2 = this._getMaxWorldRadius(), n = 2 * Math.atan(Math.tan(MathUtils.DEG2RAD * e.fov * 0.5) * e.aspect), r = t2 / Math.tan(MathUtils.DEG2RAD * e.fov * 0.5), i = t2 / Math.tan(n * 0.5);
    return 2 * Math.max(r, i);
  }
  _getOrthographicTransitionZoom() {
    let { camera: e } = this;
    if (!e.isOrthographicCamera) throw Error();
    let t2 = e.top - e.bottom, n = e.right - e.left, r = Math.max(t2, n), i = 2 * this._getMaxWorldRadius();
    return 2 * r / i;
  }
  _getMinOrthographicZoom() {
    let { camera: e } = this;
    if (!e.isOrthographicCamera) throw Error();
    let t2 = e.top - e.bottom, n = e.right - e.left, r = Math.min(t2, n), i = 2 * this._getMaxWorldRadius();
    return 0.7 * r / i;
  }
  _getVirtualOrthoCameraPosition(e, t2 = this.camera) {
    let { ellipsoidFrame: n, ellipsoidFrameInverse: r, ellipsoid: i } = this;
    if (!t2.isOrthographicCamera) throw Error();
    Q.origin.copy(t2.position), Q.direction.set(0, 0, -1).transformDirection(t2.matrixWorld), Q.applyMatrix4(r), i.closestPointToRayEstimate(Q, q).applyMatrix4(n);
    let a = t2.top - t2.bottom, o = t2.right - t2.left, s = Math.max(a, o) / t2.zoom;
    X.set(0, 0, -1).transformDirection(t2.matrixWorld);
    let c = q.sub(t2.position).dot(X);
    e.copy(t2.position).addScaledVector(X, c - s * 4);
  }
  _isNearControls() {
    let { camera: e } = this;
    return e.isPerspectiveCamera ? this.getDistanceToCenter() < this._getPerspectiveTransitionDistance() : e.zoom > this._getOrthographicTransitionZoom();
  }
  _raycast(e) {
    let t2 = super._raycast(e);
    if (t2 === null) {
      let { ellipsoid: t3, ellipsoidFrame: n, ellipsoidFrameInverse: r } = this;
      Q.copy(e.ray).applyMatrix4(r);
      let i = t3.intersectRay(Q, J);
      return i === null ? null : (i.applyMatrix4(n), {
        point: i.clone(),
        distance: i.distanceTo(e.ray.origin)
      });
    }
    return t2;
  }
  _getMaxWorldRadius() {
    let { ellipsoid: e, ellipsoidFrame: t2 } = this;
    return Math.max(...e.radius) * t2.getMaxScaleOnAxis();
  }
};
var $ = new Vector3();
var $n = new Vector3();
var er = new OrthographicCamera();
var tr = new Vector3();
var nr = new Vector3();
var rr = new Vector3();
var ir = new Quaternion();
var ar = new Quaternion();
var or = class extends EventDispatcher {
  get animating() {
    return this._alpha !== 0 && this._alpha !== 1;
  }
  get alpha() {
    return this._target === 0 ? 1 - this._alpha : this._alpha;
  }
  get camera() {
    return this._alpha === 0 ? this.perspectiveCamera : this._alpha === 1 ? this.orthographicCamera : this.transitionCamera;
  }
  get mode() {
    return this._target === 0 ? "perspective" : "orthographic";
  }
  set mode(e) {
    if (e === this.mode) return;
    let t2 = this.camera;
    e === "perspective" ? (this._target = 0, this._alpha = 0) : (this._target = 1, this._alpha = 1), this.dispatchEvent({
      type: "camera-change",
      camera: this.camera,
      prevCamera: t2
    });
  }
  constructor(e = new PerspectiveCamera(), t2 = new OrthographicCamera()) {
    super(), this.perspectiveCamera = e, this.orthographicCamera = t2, this.transitionCamera = new PerspectiveCamera(), this.orthographicPositionalZoom = true, this.orthographicOffset = 50, this.fixedPoint = new Vector3(), this.duration = 200, this.autoSync = true, this.easeFunction = (e2) => e2, this._target = 0, this._alpha = 0, this._clock = new Clock();
  }
  toggle() {
    this._target = this._target === 1 ? 0 : 1, this._clock.getDelta(), this.dispatchEvent({ type: "toggle" });
  }
  update(e = Math.min(this._clock.getDelta(), 0.064)) {
    this.autoSync && this.syncCameras();
    let { perspectiveCamera: t2, orthographicCamera: n, transitionCamera: r, camera: i } = this, a = e * 1e3;
    if (this._alpha !== this._target) {
      let e2 = Math.sign(this._target - this._alpha) * a / this.duration;
      this._alpha = MathUtils.clamp(this._alpha + e2, 0, 1), this.dispatchEvent({
        type: "change",
        alpha: this.alpha
      });
    }
    let o = i, s = null;
    this._alpha === 0 ? s = t2 : this._alpha === 1 ? s = n : (s = r, this._updateTransitionCamera()), o !== s && (s === r && this.dispatchEvent({ type: "transition-start" }), this.dispatchEvent({
      type: "camera-change",
      camera: s,
      prevCamera: o
    }), o === r && this.dispatchEvent({ type: "transition-end" }));
  }
  syncCameras() {
    let e = this._getFromCamera(), { perspectiveCamera: t2, orthographicCamera: n, transitionCamera: r, fixedPoint: i } = this;
    if ($.set(0, 0, -1).transformDirection(e.matrixWorld).normalize(), e.isPerspectiveCamera) {
      if (this.orthographicPositionalZoom) n.position.copy(t2.position).addScaledVector($, -this.orthographicOffset), n.rotation.copy(t2.rotation), n.updateMatrixWorld();
      else {
        let e3 = $n.subVectors(i, n.position).dot($), r3 = $n.subVectors(i, t2.position).dot($);
        $n.copy(t2.position).addScaledVector($, r3), n.rotation.copy(t2.rotation), n.position.copy($n).addScaledVector($, -e3), n.updateMatrixWorld();
      }
      let e2 = Math.abs($n.subVectors(t2.position, i).dot($)), r2 = 2 * Math.tan(MathUtils.DEG2RAD * t2.fov * 0.5) * e2;
      n.zoom = (n.top - n.bottom) / r2, n.updateProjectionMatrix();
    } else {
      let e2 = Math.abs($n.subVectors(n.position, i).dot($)), r2 = (n.top - n.bottom) / n.zoom * 0.5 / Math.tan(MathUtils.DEG2RAD * t2.fov * 0.5);
      t2.rotation.copy(n.rotation), t2.position.copy(n.position).addScaledVector($, e2).addScaledVector($, -r2), t2.updateMatrixWorld(), this.orthographicPositionalZoom && (n.position.copy(t2.position).addScaledVector($, -this.orthographicOffset), n.updateMatrixWorld());
    }
    r.position.copy(t2.position), r.rotation.copy(t2.rotation);
  }
  _getTransitionDirection() {
    return Math.sign(this._target - this._alpha);
  }
  _getToCamera() {
    let e = this._getTransitionDirection();
    return e === 0 ? this._target === 0 ? this.perspectiveCamera : this.orthographicCamera : e > 0 ? this.orthographicCamera : this.perspectiveCamera;
  }
  _getFromCamera() {
    let e = this._getTransitionDirection();
    return e === 0 ? this._target === 0 ? this.perspectiveCamera : this.orthographicCamera : e > 0 ? this.perspectiveCamera : this.orthographicCamera;
  }
  _updateTransitionCamera() {
    let { perspectiveCamera: e, orthographicCamera: t2, transitionCamera: n, fixedPoint: r } = this, i = this.easeFunction(this._alpha);
    $.set(0, 0, -1).transformDirection(t2.matrixWorld).normalize(), er.copy(t2), er.position.addScaledVector($, t2.near), t2.far -= t2.near, t2.near = 0, $.set(0, 0, -1).transformDirection(e.matrixWorld).normalize();
    let a = Math.abs($n.subVectors(e.position, r).dot($)), o = 2 * Math.tan(MathUtils.DEG2RAD * e.fov * 0.5) * a, s = ar.slerpQuaternions(e.quaternion, er.quaternion, i), c = MathUtils.lerp(e.fov, 1, i), l = o * 0.5 / Math.tan(MathUtils.DEG2RAD * c * 0.5), u = rr.copy(er.position).sub(r).applyQuaternion(ir.copy(er.quaternion).invert()), d = nr.copy(e.position).sub(r).applyQuaternion(ir.copy(e.quaternion).invert()), f = tr.lerpVectors(d, u, i);
    f.z -= Math.abs(f.z) - l;
    let p = -(d.z - f.z), m = -(u.z - f.z), h = MathUtils.lerp(p + e.near, m + er.near, i), g = MathUtils.lerp(p + e.far, m + er.far, i), _ = Math.max(g, 0) - Math.max(h, 0);
    n.aspect = e.aspect, n.fov = c, n.near = Math.max(h, _ * 1e-5), n.far = g, n.position.copy(f).applyQuaternion(s).add(r), n.quaternion.copy(s), n.updateProjectionMatrix(), n.updateMatrixWorld();
  }
};

export {
  ye,
  we2 as we,
  Te2 as Te,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  dt,
  ft,
  St,
  jt,
  Rt,
  Vt,
  on,
  Bn,
  Qn,
  or
};
//# sourceMappingURL=chunk-MVNFGH5F.js.map
