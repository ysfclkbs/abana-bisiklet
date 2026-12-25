import {
  E,
  d,
  i,
  o,
  w,
  x
} from "./chunk-73WRQV6T.js";
import {
  St,
  Vt,
  Xe,
  Ze,
  jt
} from "./chunk-MVNFGH5F.js";
import {
  N,
  _,
  fe,
  j,
  l,
  s,
  z
} from "./chunk-JN3JMODA.js";
import {
  GLTFLoader
} from "./chunk-JXJQJDWF.js";
import {
  BatchedMesh,
  Box2,
  Box3,
  Box3Helper,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CustomBlending,
  DataTexture,
  DefaultLoadingManager,
  DoubleSide,
  EventDispatcher,
  ExtrudeGeometry,
  FileLoader,
  Float32BufferAttribute,
  FloatType,
  Frustum,
  GreaterDepth,
  Group,
  LineBasicMaterial,
  LineSegments,
  LinearFilter,
  LinearMipMapLinearFilter,
  LoaderUtils,
  MathUtils,
  Matrix2,
  Matrix3,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshStandardMaterial,
  MirroredRepeatWrapping,
  NearestFilter,
  OneFactor,
  OrthographicCamera,
  Path,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  REVISION,
  RGBAIntegerFormat,
  RGFormat,
  Ray,
  Raycaster,
  RedFormat,
  RepeatWrapping,
  SRGBColorSpace,
  ShaderMaterial,
  Shape,
  ShapeUtils,
  Source,
  Sphere,
  SphereGeometry,
  Texture,
  TextureUtils,
  Triangle,
  UnsignedByteType,
  Vector2,
  Vector3,
  Vector4,
  WebGLArrayRenderTarget,
  WebGLRenderTarget,
  WebGLRenderer,
  ZeroFactor
} from "./chunk-YKMHCETW.js";

// ../../../../../../../abanasiömulasyonv2/node_modules/three/examples/jsm/postprocessing/Pass.js
var _camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
var FullscreenTriangleGeometry = class extends BufferGeometry {
  constructor() {
    super();
    this.setAttribute("position", new Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3));
    this.setAttribute("uv", new Float32BufferAttribute([0, 2, 0, 0, 2, 0], 2));
  }
};
var _geometry = new FullscreenTriangleGeometry();
var FullScreenQuad = class {
  /**
   * Constructs a new full screen quad.
   *
   * @param {?Material} material - The material to render te full screen quad with.
   */
  constructor(material) {
    this._mesh = new Mesh(_geometry, material);
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever the instance is no longer used in your app.
   */
  dispose() {
    this._mesh.geometry.dispose();
  }
  /**
   * Renders the full screen quad.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  render(renderer) {
    renderer.render(this._mesh, _camera);
  }
  /**
   * The quad's material.
   *
   * @type {?Material}
   */
  get material() {
    return this._mesh.material;
  }
  set material(value) {
    this._mesh.material = value;
  }
};

// ../../../../../../../abanasiömulasyonv2/node_modules/3d-tiles-renderer/build/plugins-Ch6kIg5v.js
var Ye = new Vector3();
var Xe2 = new Vector3();
function Ze2(e2, t, n) {
  let r = 1e-5, i2 = n + r, a = t + r;
  Math.abs(a) > Math.PI / 2 && (a -= r), e2.getCartographicToPosition(t, n, 0, Ye), e2.getCartographicToPosition(a, n, 0, Xe2);
  let o2 = Ye.distanceTo(Xe2) / r;
  return e2.getCartographicToPosition(t, i2, 0, Xe2), [Ye.distanceTo(Xe2) / r, o2];
}
var Qe = 1e-5;
var $e = 1.340264;
var et = -0.081106;
var tt = 893e-6;
var nt = 3796e-6;
var rt = Math.sqrt(3) / 2;
var it = 1e-12;
var at = 12;
function ot(e2, t, n) {
  let r = Math.asin(rt * Math.sin(t)), i2 = r * r, a = i2 * i2 * i2;
  return n[0] = e2 * Math.cos(r) / (rt * ($e + 3 * et * i2 + a * (7 * tt + 9 * nt * i2))), n[1] = r * ($e + et * i2 + a * (tt + nt * i2)), n;
}
function st(e2, t, n) {
  let r = t, i2 = r * r, a = i2 * i2 * i2;
  for (let e3 = 0; e3 < at; e3++) {
    let e4 = (r * ($e + et * i2 + a * (tt + nt * i2)) - t) / ($e + 3 * et * i2 + a * (7 * tt + 9 * nt * i2));
    if (r -= e4, i2 = r * r, a = i2 * i2 * i2, Math.abs(e4) < it) break;
  }
  return n[0] = rt * e2 * ($e + 3 * et * i2 + a * (7 * tt + 9 * nt * i2)) / Math.cos(r), n[1] = Math.asin(Math.sin(r) / rt), n;
}
var ct = ot(Math.PI, 0, [0, 0])[0];
var lt = ot(0, Math.PI / 2, [0, 0])[1];
var ut = [0, 0];
var dt = [0, 0];
var L = class {
  get isMercator() {
    return this.scheme === "EPSG:3857";
  }
  get isCartographic() {
    return this.scheme !== "none";
  }
  constructor(e2 = "EPSG:4326") {
    this.scheme = e2, this.tileCountX = 1, this.tileCountY = 1, this.setScheme(e2);
  }
  setScheme(e2) {
    switch (this.scheme = e2, e2) {
      case "CRS:84":
      case "EPSG:4326":
        this.tileCountX = 2, this.tileCountY = 1;
        break;
      case "EPSG:3857":
      case "EPSG:8857":
      case "none":
        this.tileCountX = 1, this.tileCountY = 1;
        break;
      default:
        throw Error(`ProjectionScheme: Unknown projection scheme "${e2}"`);
    }
  }
  getDerivativeAtNormalizedPoint(e2, t, n = [0, 0]) {
    let r = Math.max(e2 - Qe, 0), i2 = Math.min(e2 + Qe, 1), a = Math.max(t - Qe, 0), o2 = Math.min(t + Qe, 1), s2 = this.fromNormalizedToCartographic(r, t, dt)[0], c = this.fromNormalizedToCartographic(i2, t, dt)[0];
    n[0] = Math.abs(c - s2) / (i2 - r);
    let l2 = this.fromNormalizedToCartographic(e2, a, dt)[1], u = this.fromNormalizedToCartographic(e2, o2, dt)[1];
    return n[1] = Math.abs(u - l2) / (o2 - a), n;
  }
  getBounds() {
    return this.scheme === "none" ? [
      0,
      0,
      1,
      1
    ] : [
      this.fromNormalizedToCartographic(0, 0.5, ut)[0],
      this.fromNormalizedToCartographic(0.5, 0, ut)[1],
      this.fromNormalizedToCartographic(1, 0.5, ut)[0],
      this.fromNormalizedToCartographic(0.5, 1, ut)[1]
    ];
  }
  fromCartographicToNormalized(e2, t, n = [0, 0]) {
    switch (this.scheme) {
      case "none":
        n[0] = e2, n[1] = t;
        break;
      case "EPSG:3857": {
        let r = Math.log(Math.tan(Math.PI / 4 + t / 2));
        n[0] = (e2 + Math.PI) / (2 * Math.PI), n[1] = 0.5 + 1 * r / (2 * Math.PI);
        break;
      }
      case "EPSG:8857":
        ot(e2, t, n), n[0] = MathUtils.mapLinear(n[0], -ct, ct, 0, 1), n[1] = MathUtils.mapLinear(n[1], -lt, lt, 0, 1);
        break;
      default:
        n[0] = (e2 + Math.PI) / (2 * Math.PI), n[1] = MathUtils.mapLinear(t, -Math.PI / 2, Math.PI / 2, 0, 1);
    }
    return n;
  }
  fromCartographicToNormalizedRange(e2) {
    return [...this.fromCartographicToNormalized(e2[0], e2[1]), ...this.fromCartographicToNormalized(e2[2], e2[3])];
  }
  fromNormalizedToCartographic(e2, t, n = [0, 0]) {
    switch (this.scheme) {
      case "none":
        n[0] = e2, n[1] = t;
        break;
      case "EPSG:3857": {
        let r = MathUtils.mapLinear(t, 0, 1, -1, 1);
        n[0] = MathUtils.mapLinear(e2, 0, 1, -Math.PI, Math.PI), n[1] = 2 * Math.atan(Math.exp(r * Math.PI)) - Math.PI / 2;
        break;
      }
      case "EPSG:8857":
        st(MathUtils.mapLinear(e2, 0, 1, -ct, ct), MathUtils.mapLinear(t, 0, 1, -lt, lt), n);
        break;
      default:
        n[0] = MathUtils.mapLinear(e2, 0, 1, -Math.PI, Math.PI), n[1] = MathUtils.mapLinear(t, 0, 1, -Math.PI / 2, Math.PI / 2);
    }
    return n;
  }
  fromNormalizedToCartographicRange(e2) {
    return [...this.fromNormalizedToCartographic(e2[0], e2[1]), ...this.fromNormalizedToCartographic(e2[2], e2[3])];
  }
  getProjectedExtents() {
    switch (this.scheme) {
      case "EPSG:3857":
        return [2 * Math.PI, 2 * Math.PI];
      case "EPSG:8857":
        return [2 * ct, 2 * lt];
      case "none":
        return [1, 1];
      default:
        return [2 * Math.PI, Math.PI];
    }
  }
  clampToBounds(e2, t = false) {
    let n = [...e2], r;
    r = t ? [
      0,
      0,
      1,
      1
    ] : this.getBounds();
    let [i2, a, o2, s2] = r;
    return n[0] = MathUtils.clamp(n[0], i2, o2), n[2] = MathUtils.clamp(n[2], i2, o2), n[1] = MathUtils.clamp(n[1], a, s2), n[3] = MathUtils.clamp(n[3], a, s2), n;
  }
};
var ft = [0, 0];
function pt(e2, t) {
  let [n, r, i2, a] = e2, [o2, s2, c, l2] = t;
  return !(n >= c || i2 <= o2 || r >= l2 || a <= s2);
}
var mt = class {
  get levelCount() {
    return this._levels.length;
  }
  get maxLevel() {
    return this.levelCount - 1;
  }
  get minLevel() {
    let e2 = this._levels;
    for (let t = 0; t < e2.length; t++) if (e2[t] !== null) return t;
    return -1;
  }
  get contentBounds() {
    return this._contentBounds ?? this.projection.getBounds();
  }
  get aspectRatio() {
    let { pixelWidth: e2, pixelHeight: t } = this.getLevel(this.maxLevel);
    return e2 / t;
  }
  constructor() {
    this.flipY = false, this.pixelOverlap = 0, this._contentBounds = null, this.projection = new L("none"), this._levels = [];
  }
  setLevel(e2, t = {}) {
    let n = this._levels;
    for (; n.length < e2; ) n.push(null);
    let { tileSplitX: r = 2, tileSplitY: i2 = 2 } = t, { tilePixelWidth: a = 256, tilePixelHeight: o2 = 256, tileCountX: s2 = r ** e2, tileCountY: c = i2 ** e2, tileBounds: l2 = null } = t, { pixelWidth: u = a * s2, pixelHeight: d2 = o2 * c } = t;
    n[e2] = {
      tilePixelWidth: a,
      tilePixelHeight: o2,
      pixelWidth: u,
      pixelHeight: d2,
      tileCountX: s2,
      tileCountY: c,
      tileSplitX: r,
      tileSplitY: i2,
      tileBounds: l2
    };
  }
  generateLevels(e2, t, n, r = {}) {
    let { minLevel: i2 = 0, tilePixelWidth: a = 256, tilePixelHeight: o2 = 256 } = r, s2 = e2 - 1, { pixelWidth: c = a * t * 2 ** s2, pixelHeight: l2 = o2 * n * 2 ** s2 } = r;
    for (let t2 = i2; t2 < e2; t2++) {
      let n2 = e2 - t2 - 1, r2 = Math.ceil(c * 2 ** -n2), i3 = Math.ceil(l2 * 2 ** -n2), s3 = Math.ceil(r2 / a), u = Math.ceil(i3 / o2);
      this.setLevel(t2, {
        tilePixelWidth: a,
        tilePixelHeight: o2,
        pixelWidth: r2,
        pixelHeight: i3,
        tileCountX: s3,
        tileCountY: u
      });
    }
  }
  getLevel(e2) {
    return this._levels[e2];
  }
  setContentBounds(e2, t, n, r) {
    this._contentBounds = [
      e2,
      t,
      n,
      r
    ];
  }
  setProjection(e2) {
    this.projection = e2;
  }
  getTileAtPoint(e2, t, n, r = false) {
    let { flipY: i2 } = this, { tileCountY: a, tileBounds: o2, pixelHeight: s2, pixelWidth: c, tilePixelHeight: l2, tilePixelWidth: u } = this.getLevel(n), d2 = u / c, f = l2 / s2;
    if (r || ([e2, t] = this.fromCartographicToNormalized(e2, t, ft)), o2) {
      let n2 = this.fromCartographicToNormalizedRange(o2);
      e2 = MathUtils.mapLinear(e2, n2[0], n2[2], 0, 1), t = MathUtils.mapLinear(t, n2[1], n2[3], 0, 1);
    }
    let p = Math.floor(e2 / d2), m = Math.floor(t / f);
    return i2 && (m = a - 1 - m), [p, m];
  }
  getTilesInRange(e2, t, n, r, i2, a = false) {
    let o2 = [
      e2,
      t,
      n,
      r
    ], s2 = this.getContentBounds(a), c = this.getLevel(i2).tileBounds;
    if (!pt(o2, s2) || c && (a && (c = this.fromCartographicToNormalizedRange(c)), !pt(o2, c))) return [
      0,
      0,
      -1,
      -1
    ];
    let [l2, u, d2, f] = this.clampToContentBounds(o2, a), p = this.getTileAtPoint(l2, u, i2, a), m = this.getTileAtPoint(d2, f, i2, a);
    this.flipY && ([p[1], m[1]] = [m[1], p[1]]);
    let { tileCountX: h, tileCountY: g } = this.getLevel(i2), [_2, v] = p, [y, b] = m;
    return y < 0 || b < 0 || _2 >= h || v >= g ? [
      0,
      0,
      -1,
      -1
    ] : [
      MathUtils.clamp(_2, 0, h - 1),
      MathUtils.clamp(v, 0, g - 1),
      MathUtils.clamp(y, 0, h - 1),
      MathUtils.clamp(b, 0, g - 1)
    ];
  }
  getTileExists(e2, t, n) {
    let r = this.getTileBounds(e2, t, n), [i2, a, o2, s2] = r;
    return !(i2 >= o2 || a >= s2) && pt(r, this.contentBounds);
  }
  getContentBounds(e2 = false) {
    return e2 ? this.fromCartographicToNormalizedRange(this.contentBounds) : [...this.contentBounds];
  }
  getTileContentUVBounds(e2, t, n) {
    let [r, i2, a, o2] = this.getTileBounds(e2, t, n, true, true), [s2, c, l2, u] = this.getTileBounds(e2, t, n, true, false);
    return [
      MathUtils.mapLinear(r, s2, l2, 0, 1),
      MathUtils.mapLinear(i2, c, u, 0, 1),
      MathUtils.mapLinear(a, s2, l2, 0, 1),
      MathUtils.mapLinear(o2, c, u, 0, 1)
    ];
  }
  getTileBounds(e2, t, n, r = false, i2 = true) {
    let { flipY: a, pixelOverlap: o2 } = this, { tilePixelWidth: s2, tilePixelHeight: c, pixelWidth: l2, pixelHeight: u, tileBounds: d2 } = this.getLevel(n), f = s2 * e2 - o2, p = c * t - o2, m = f + s2 + o2 * 2, h = p + c + o2 * 2;
    if (f = Math.max(f, 0), p = Math.max(p, 0), m = Math.min(m, l2), h = Math.min(h, u), f /= l2, m /= l2, p /= u, h /= u, a) {
      let e3 = (h - p) / 2, t2 = 1 - (p + h) / 2;
      p = t2 - e3, h = t2 + e3;
    }
    let g = [
      f,
      p,
      m,
      h
    ];
    if (d2) {
      let e3 = this.fromCartographicToNormalizedRange(d2);
      g[0] = MathUtils.mapLinear(g[0], 0, 1, e3[0], e3[2]), g[2] = MathUtils.mapLinear(g[2], 0, 1, e3[0], e3[2]), g[1] = MathUtils.mapLinear(g[1], 0, 1, e3[1], e3[3]), g[3] = MathUtils.mapLinear(g[3], 0, 1, e3[1], e3[3]);
    }
    return i2 && (g = this.clampToBounds(g, true)), r || (g = this.fromNormalizedToCartographicRange(g)), g;
  }
  fromCartographicToNormalized(e2, t, n) {
    return this.projection.fromCartographicToNormalized(e2, t, n);
  }
  fromCartographicToNormalizedRange(e2) {
    return this.projection.fromCartographicToNormalizedRange(e2);
  }
  fromNormalizedToCartographic(e2, t, n) {
    return this.projection.fromNormalizedToCartographic(e2, t, n);
  }
  fromNormalizedToCartographicRange(e2) {
    return this.projection.fromNormalizedToCartographicRange(e2);
  }
  clampToContentBounds(e2, t = false) {
    let n = [...e2], [r, i2, a, o2] = this.getContentBounds(t);
    return n[0] = MathUtils.clamp(n[0], r, a), n[1] = MathUtils.clamp(n[1], i2, o2), n[2] = MathUtils.clamp(n[2], r, a), n[3] = MathUtils.clamp(n[3], i2, o2), n;
  }
  clampToBounds(e2, t = false) {
    return this.projection.clampToBounds(e2, t);
  }
};
var ht = [0, 0];
var gt = new Vector3();
var _t = class {
  constructor(e2 = new L()) {
    this.isProjectedSurface = true, this.projection = e2, this.scale = new Vector2(1, 1), this.offset = new Vector2(0, 0);
  }
  getCartographicToPosition(e2, t, n, r) {
    let { projection: i2 } = this;
    if (!i2.isCartographic) throw Error("ProjectedSurface: The projection is not cartographic.");
    let [a, o2] = i2.fromCartographicToNormalized(t, e2, ht);
    return this.getNormalizedToPosition(a, o2, n, r);
  }
  getPositionToCartographic(e2, t) {
    let { projection: n, scale: r, offset: i2 } = this;
    if (!n.isCartographic) throw Error("ProjectedSurface: The projection is not cartographic.");
    let a = (e2.x - i2.x) / r.x, o2 = (e2.y - i2.y) / r.y, [s2, c] = n.fromNormalizedToCartographic(a, o2, ht);
    return t.lon = s2, t.lat = c, t.height = e2.z, t;
  }
  getNormalizedToPosition(e2, t, n, r) {
    let { scale: i2, offset: a } = this;
    return r.set(e2 * i2.x + a.x, t * i2.y + a.y, n);
  }
  getCartographicToNormal(e2, t, n) {
    return n.set(0, 0, 1);
  }
  getPositionToNormal(e2, t) {
    return t.set(0, 0, 1);
  }
  getEastNorthUpFrame(e2, t, n, r) {
    return this.getCartographicToPosition(e2, t, n, gt), r.identity().setPosition(gt);
  }
};
var vt = /* @__PURE__ */ Symbol("TILE_X");
var yt = /* @__PURE__ */ Symbol("TILE_Y");
var bt = /* @__PURE__ */ Symbol("TILE_LEVEL");
var xt = 30;
var St2 = 15;
var Ct = 20;
var wt = /* @__PURE__ */ Symbol("OVERLAY_RANGE");
var Tt = /* @__PURE__ */ Symbol("OVERLAY_LEVEL");
var R = new Vector3();
var Et = new Vector3();
var Dt = new Sphere();
var Ot = [0, 0];
var kt = class {
  get shape() {
    return console.warn('GeneratedSurfacePlugin: "shape" is deprecated. Use "projection" instead.'), this.projection === "ellipsoid" ? "ellipsoid" : "planar";
  }
  set shape(e2) {
    console.warn('GeneratedSurfacePlugin: "shape" is deprecated. Use "projection" instead.'), this.projection = e2 === "planar" ? "source" : "ellipsoid";
  }
  constructor(e2 = {}) {
    let { overlay: t = null, shape: n = null, projection: r = null, endCaps: i2 = true, center: a = true, useRecommendedSettings: o2 = true, applyOverlayTexture: s2 = false } = e2;
    this.priority = -10, this.tiles = null, this.overlay = t, this.projection = r ?? "ellipsoid", n !== null && (console.warn('GeneratedSurfacePlugin: "shape" is deprecated. Use "projection" instead.'), r === null && (this.projection = n === "planar" ? "source" : "ellipsoid")), this.endCaps = i2, this.center = a, this.useRecommendedSettings = o2, this.applyOverlayTexture = s2, this._tiling = null;
  }
  init(e2) {
    this.useRecommendedSettings && (e2.errorTarget = 1), this.tiles = e2;
  }
  async loadRootTileset() {
    let { overlay: e2 } = this;
    e2 ? (await e2.init(), this._tiling = e2.tiling || this._createDefaultTiling()) : this._tiling = this._createDefaultTiling();
    let { projection: t } = this, n = t === "ellipsoid" || t === "source" ? this._tiling.projection : new L(t), r;
    if (n.isCartographic) {
      let [e3, t2] = n.getProjectedExtents();
      r = e3 / t2;
    } else r = this._tiling.aspectRatio;
    if (!(n.isCartographic && this.projection === "ellipsoid")) {
      let e3 = new _t(n);
      e3.scale.set(r, 1), this.center && e3.offset.set(-r / 2, -0.5), this.tiles.surface = e3;
    }
    return this.getTileset();
  }
  async parseToMesh(e2, t, n, r, i2) {
    if (n !== "generated_surface") return null;
    let a = this._createSurfaceMesh(t), { overlay: o2, applyOverlayTexture: s2 } = this;
    if (o2 && s2) {
      let e3 = t[vt], n2 = t[yt], r2 = t[bt], s3 = this._tiling.getTileBounds(e3, n2, r2, true, false);
      if (o2.hasContent(s3, r2)) {
        try {
          await o2.lockTexture(s3, r2);
        } catch (e5) {
          if (e5.name !== "AbortError") throw e5;
          return null;
        }
        let e4 = o2.getTexture(s3, r2);
        if (t[wt] = s3, t[Tt] = r2, i2.aborted) return o2.releaseTexture(s3, r2), delete t[wt], delete t[Tt], null;
        a.material.map = e4, a.material.needsUpdate = true;
      }
    }
    return a;
  }
  preprocessNode(e2) {
    let t = this._tiling.maxLevel;
    e2[bt] < t && e2.parent !== null && this.expandChildren(e2);
  }
  disposeTile(e2) {
    let t = e2[wt];
    this.overlay && t && (this.overlay.releaseTexture(t, e2[Tt]), delete e2[wt], delete e2[Tt]);
  }
  dispose() {
    this.tiles.forEachLoadedModel((e2, t) => {
      this.disposeTile(t);
    });
  }
  getCartographicFromPosition(e2, t = {}) {
    return console.warn('GeneratedSurfacePlugin: "getCartographicFromPosition" is deprecated. Use "TilesRenderer.surface" instead.'), this.tiles.surface.getPositionToCartographic(e2, t);
  }
  getPositionFromCartographic(e2, t, n = new Vector3()) {
    return console.warn('GeneratedSurfacePlugin: "getPositionFromCartographic" is deprecated. Use "TilesRenderer.surface" instead.'), this.tiles.surface.getCartographicToPosition(e2, t, 0, n);
  }
  _createSurfaceMesh(e2) {
    let { tiles: t, endCaps: n, _tiling: r } = this, { surface: i2 } = t, { projection: a } = r, o2 = e2[bt], s2 = e2[vt], c = e2[yt], [l2, u, d2, f] = r.getTileBounds(s2, c, o2), p = Math.max(St2, Math.ceil((f - u) * MathUtils.RAD2DEG * 0.25)), m = Math.max(xt, Math.ceil((d2 - l2) * MathUtils.RAD2DEG * 0.25)), h = m + 3, g = p + 3, _2 = new PlaneGeometry(1, 1, m + 2, p + 2), [v, y, b, x2] = r.getTileBounds(s2, c, o2, true, true), S = r.getTileContentUVBounds(s2, c, o2), C = n && !(i2.projection && i2.projection.isMercator), { position: w2, normal: T, uv: E2 } = _2.attributes, D = w2.count;
    e2.engineData.boundingVolume.getSphere(Dt);
    for (let t2 = 0; t2 < D; t2++) {
      let n2 = t2 % h, r2 = Math.floor(t2 / h), o3 = n2 === 0 || n2 === h - 1 || r2 === 0 || r2 === g - 1, s3 = Math.max(1, Math.min(h - 2, n2)), c2 = Math.max(1, Math.min(g - 2, r2)), l3 = (s3 - 1) / m, d3 = 1 - (c2 - 1) / p, _3 = MathUtils.mapLinear(l3, 0, 1, v, b), D2 = MathUtils.mapLinear(d3, 0, 1, y, x2), O2 = _3, ee = D2;
      if (a.isCartographic) {
        let e3 = a.fromNormalizedToCartographic(_3, D2, Ot), t3 = e3[0], n3 = e3[1];
        if (a.isMercator && C && (x2 === 1 && d3 === 1 && (n3 = Math.PI / 2), y === 0 && d3 === 0 && (n3 = -Math.PI / 2)), a.isMercator && d3 !== 0 && d3 !== 1) {
          let e4 = a.fromNormalizedToCartographic(0.5, 1, Ot)[1], t4 = 1 / p, r3 = MathUtils.mapLinear(d3 - t4, 0, 1, u, f), i3 = MathUtils.mapLinear(d3 + t4, 0, 1, u, f);
          n3 > e4 && r3 < e4 && (n3 = e4), n3 < -e4 && i3 > -e4 && (n3 = -e4);
        }
        i2.getCartographicToPosition(n3, t3, 0, R).sub(Dt.center), i2.getCartographicToNormal(n3, t3, Et), a.fromCartographicToNormalized(t3, n3, Ot), O2 = Ot[0], ee = Ot[1];
      } else i2.getNormalizedToPosition(_3, D2, 0, R).sub(Dt.center), i2.getCartographicToNormal(0, 0, Et);
      o3 && R.addScaledVector(Et, -e2.geometricError);
      let k = MathUtils.mapLinear(O2, v, b, S[0], S[2]), j2 = MathUtils.mapLinear(ee, y, x2, S[1], S[3]);
      w2.setXYZ(t2, R.x, R.y, R.z), T.setXYZ(t2, Et.x, Et.y, Et.z), E2.setXY(t2, k, j2);
    }
    let O = new Mesh(_2, new MeshBasicMaterial());
    return O.position.copy(Dt.center), O;
  }
  async getTileset() {
    let { tiles: e2, _tiling: t } = this, n = t.minLevel, { tileCountX: r, tileCountY: i2 } = t.getLevel(n), a = [];
    for (let e3 = 0; e3 < r; e3++) for (let t2 = 0; t2 < i2; t2++) {
      let r2 = this.createChild(e3, t2, n);
      r2 !== null && a.push(r2);
    }
    let o2 = {
      asset: { version: "1.1" },
      geometricError: Infinity,
      root: {
        refine: "REPLACE",
        geometricError: Infinity,
        boundingVolume: this.createBoundingVolume(0, 0, -1),
        children: a,
        [bt]: -1,
        [vt]: 0,
        [yt]: 0
      }
    };
    return await e2.preprocessTileset(o2, ""), o2;
  }
  getUrl() {
    return "tile.generated_surface";
  }
  fetchData(e2) {
    if (/generated_surface/.test(e2)) return new ArrayBuffer();
  }
  createBoundingVolume(e2, t, n, r = 0) {
    let { _tiling: i2, endCaps: a } = this, { surface: o2 } = this.tiles, s2 = n === -1;
    if (o2.isEllipsoid) {
      let o3, c;
      return s2 ? (o3 = i2.getContentBounds(true), c = i2.getContentBounds()) : (o3 = i2.getTileBounds(e2, t, n, true, true), c = i2.getTileBounds(e2, t, n, false, true)), a && (o3[3] === 1 && (c[3] = Math.PI / 2), o3[1] === 0 && (c[1] = -Math.PI / 2)), { region: [
        ...c,
        -r,
        1
      ] };
    }
    {
      let r2;
      r2 = s2 ? i2.getContentBounds(true) : i2.getTileBounds(e2, t, n, true);
      let [c, l2, u, d2] = r2, f = MathUtils.clamp(i2.projection.fromCartographicToNormalized(0, 0, Ot)[1], l2, d2), p = Infinity, m = Infinity, h = -Infinity, g = -Infinity;
      for (let e3 of [
        l2,
        d2,
        f
      ]) for (let t2 of [c, u]) {
        if (i2.projection.isCartographic) {
          let [n2, r3] = i2.projection.fromNormalizedToCartographic(t2, e3, Ot), s3 = r3;
          a && !o2.projection.isMercator && (e3 === 1 && (s3 = Math.PI / 2), e3 === 0 && (s3 = -Math.PI / 2)), o2.getCartographicToPosition(s3, n2, 0, R);
        } else o2.getNormalizedToPosition(t2, e3, 0, R);
        p = Math.min(p, R.x), m = Math.min(m, R.y), h = Math.max(h, R.x), g = Math.max(g, R.y);
      }
      let _2 = { box: [
        (p + h) / 2,
        (m + g) / 2,
        0,
        (h - p) / 2,
        0,
        0,
        0,
        (g - m) / 2,
        0,
        0,
        0,
        0
      ] };
      return i2.projection.isCartographic && (_2.cartographicRange = s2 ? i2.getContentBounds() : i2.getTileBounds(e2, t, n)), _2;
    }
  }
  createChild(e2, t, n) {
    let { _tiling: r } = this, { projection: i2 } = r;
    if (!r.getTileExists(e2, t, n)) return null;
    let a, { surface: o2 } = this.tiles, s2 = o2.isEllipsoid;
    if (s2) {
      let [o3, s3, c, l2] = r.getTileBounds(e2, t, n, true), { tilePixelWidth: u, tilePixelHeight: d2 } = r.getLevel(n), f = (c - o3) / u, p = (l2 - s3) / d2, [, m, h, g] = r.getTileBounds(e2, t, n), _2 = m > 0 == g > 0 ? Math.min(Math.abs(m), Math.abs(g)) : 0, v = i2.fromCartographicToNormalized(0, _2, Ot)[1], [y, b] = i2.getDerivativeAtNormalizedPoint(o3, v, Ot), [x2, S] = Ze2(this.tiles.ellipsoid, _2, h);
      a = Math.max(f * y * x2, p * b * S);
    } else {
      let { pixelWidth: e3, pixelHeight: t2 } = r.getLevel(n);
      a = Math.max(o2.scale.x / e3, o2.scale.y / t2);
    }
    return {
      refine: "REPLACE",
      geometricError: a,
      boundingVolume: this.createBoundingVolume(e2, t, n, s2 ? a : 0),
      content: { uri: this.getUrl(e2, t, n) },
      children: [],
      [vt]: e2,
      [yt]: t,
      [bt]: n
    };
  }
  expandChildren(e2) {
    let t = e2[bt], n = e2[vt], r = e2[yt], { tileSplitX: i2, tileSplitY: a } = this._tiling.getLevel(t);
    for (let o2 = 0; o2 < i2; o2++) for (let s2 = 0; s2 < a; s2++) {
      let c = this.createChild(i2 * n + o2, a * r + s2, t + 1);
      c && e2.children.push(c);
    }
  }
  _createDefaultTiling() {
    let e2 = new mt();
    if (this.projection === "ellipsoid") {
      let t = new L("EPSG:3857");
      e2.setProjection(t), e2.generateLevels(Ct, t.tileCountX, t.tileCountY);
    } else {
      let t = new L("none");
      e2.setProjection(t), e2.generateLevels(Ct, 1, 1);
    }
    return e2;
  }
};
var At = class extends DOMException {
  constructor() {
    super("DataCache: Item removed", "AbortError");
  }
};
function jt2(...e2) {
  return e2.join("_");
}
var Mt = class {
  constructor() {
    this.cache = {}, this.count = 0, this.cachedBytes = 0, this.active = 0;
  }
  fetchItem(e2, t) {
  }
  disposeItem(e2, t) {
  }
  getMemoryUsage(e2) {
    return 0;
  }
  setData(...e2) {
    let { cache: t } = this, n = e2.pop(), r = jt2(...e2);
    if (r in t) throw Error(`DataCache: "${r}" is already present.`);
    return this.cache[r] = {
      abortController: new AbortController(),
      result: n,
      count: 1,
      bytes: this.getMemoryUsage(n)
    }, this.count++, this.cachedBytes += this.cache[r].bytes, n;
  }
  lock(...e2) {
    let { cache: t } = this, n = jt2(...e2);
    if (n in t) t[n].count++;
    else {
      let t2 = new AbortController(), r = {
        abortController: t2,
        result: null,
        count: 1,
        bytes: 0,
        args: e2
      };
      this.active++, r.result = this.fetchItem(e2, t2.signal), r.result instanceof Promise ? r.result = r.result.then((e3) => (t2.signal.throwIfAborted(), r.result = e3, r.bytes = this.getMemoryUsage(e3), this.cachedBytes += r.bytes, e3)).finally(() => {
        this.active--;
      }) : (this.active--, r.bytes = this.getMemoryUsage(r.result), this.cachedBytes += r.bytes), this.cache[n] = r, this.count++;
    }
    return t[n].result;
  }
  release(...e2) {
    let t = jt2(...e2);
    this.releaseViaFullKey(t);
  }
  get(...e2) {
    let { cache: t } = this, n = jt2(...e2);
    return n in t && t[n].count > 0 ? t[n].result : null;
  }
  has(...e2) {
    let { cache: t } = this;
    return jt2(...e2) in t;
  }
  forEachItem(e2) {
    let { cache: t } = this;
    for (let n in t) {
      let r = t[n];
      r.result instanceof Promise || e2(r.result, r.args);
    }
  }
  dispose() {
    let { cache: e2 } = this;
    for (let t in e2) {
      let { abortController: n } = e2[t];
      n.abort(new At()), this.releaseViaFullKey(t, true);
    }
    this.cache = {};
  }
  releaseViaFullKey(e2, t = false) {
    let { cache: n } = this;
    if (e2 in n && n[e2].count > 0) {
      let r = n[e2];
      if (r.count--, r.count === 0 || t) {
        let i2 = () => {
          if (n[e2] !== r) return;
          let { result: t2, abortController: i3 } = r;
          i3.abort(new At()), t2 instanceof Promise ? t2.then((e3) => {
            this.disposeItem(e3, r.args);
          }).catch(() => {
            this.disposeItem(null, r.args);
          }).finally(() => {
            this.count--, this.cachedBytes -= r.bytes;
          }) : (this.disposeItem(t2, r.args), this.count--, this.cachedBytes -= r.bytes), delete n[e2];
        };
        t ? i2() : queueMicrotask(() => {
          r.count === 0 && i2();
        });
      }
      return true;
    }
    throw Error("DataCache: Attempting to release key that does not exist");
  }
};
var Nt = class extends Mt {
  constructor(e2 = {}) {
    super();
    let { fetchOptions: t = {} } = e2;
    this.tiling = new mt(), this.fetchOptions = t, this.fetchData = (...e3) => fetch(...e3);
  }
  init() {
  }
  async processBufferToTexture(e2) {
    let t = new Blob([e2]), n = await createImageBitmap(t, {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none",
      imageOrientation: "flipY"
    }), r = new Texture(n);
    return r.generateMipmaps = false, r.colorSpace = SRGBColorSpace, r.needsUpdate = true, r;
  }
  getMemoryUsage(e2) {
    let { format: t, type: n, image: r, generateMipmaps: i2 } = e2, { width: a, height: o2 } = r, s2 = TextureUtils.getByteLength(a, o2, t, n);
    return i2 ? s2 * 4 / 3 : s2;
  }
  fetchItem(e2, t) {
    let n = {
      ...this.fetchOptions,
      signal: t
    }, r = this.getUrl(...e2);
    return this.fetchData(r, n).then((e3) => e3.arrayBuffer()).then((e3) => this.processBufferToTexture(e3));
  }
  disposeItem(e2) {
    e2 && (e2.dispose(), e2.image instanceof ImageBitmap && e2.image.close());
  }
  getUrl(...e2) {
  }
};
var Pt = class extends Nt {
  constructor(e2 = {}) {
    let { levels: t = 20, tileDimension: n = 256, projection: r = "EPSG:3857", url: i2 = null, ...a } = e2;
    super(a), this.tileDimension = n, this.levels = t, this.projection = r, this.url = i2;
  }
  getUrl(e2, t, n) {
    return this.url.replace(/{\s*z\s*}/gi, n).replace(/{\s*x\s*}/gi, e2).replace(/{\s*(y|reverseY|-\s*y)\s*}/gi, t);
  }
  init() {
    let { tiling: e2, tileDimension: t, levels: n, url: r, projection: i2 } = this;
    return e2.flipY = !/{\s*reverseY|-\s*y\s*}/g.test(r), e2.setProjection(new L(i2)), e2.setContentBounds(...e2.projection.getBounds()), Array.isArray(n) ? n.forEach((n2, r2) => {
      n2 !== null && e2.setLevel(r2, {
        tilePixelWidth: t,
        tilePixelHeight: t,
        ...n2
      });
    }) : e2.generateLevels(n, e2.projection.tileCountX, e2.projection.tileCountY, {
      tilePixelWidth: t,
      tilePixelHeight: t
    }), this.url = r, Promise.resolve();
  }
};
var Ft = class extends Pt {
  constructor(e2 = {}) {
    let { subdomains: t = ["t0"], ...n } = e2;
    super(n), this.subdomains = t, this.subDomainIndex = 0;
  }
  getUrl(e2, t, n) {
    return this.url.replace(/{\s*subdomain\s*}/gi, this._getSubdomain()).replace(/{\s*quadkey\s*}/gi, this._tileToQuadKey(e2, t, n));
  }
  _tileToQuadKey(e2, t, n) {
    let r = "";
    for (let i2 = n; i2 > 0; i2--) {
      let n2 = 0, a = 1 << i2 - 1;
      (e2 & a) !== 0 && (n2 += 1), (t & a) !== 0 && (n2 += 2), r += n2.toString();
    }
    return r;
  }
  _getSubdomain() {
    return this.subDomainIndex = (this.subDomainIndex + 1) % this.subdomains.length, this.subdomains[this.subDomainIndex];
  }
};
var It = class extends Nt {
  constructor(e2 = {}) {
    let { url: t = null, ...n } = e2;
    super(n), this.tileSets = null, this.extension = null, this.url = t;
  }
  getUrl(e2, t, n) {
    let { url: r, extension: i2, tileSets: a, tiling: o2 } = this;
    return new URL(`${parseInt(a[n - o2.minLevel].href)}/${e2}/${t}.${i2}`, r).toString();
  }
  init() {
    let { url: e2 } = this;
    return this.fetchData(new URL("tilemapresource.xml", e2), this.fetchOptions).then((e3) => e3.text()).then((t) => {
      let { tiling: n } = this, r = new DOMParser().parseFromString(t, "text/xml"), i2 = r.querySelector("BoundingBox"), a = r.querySelector("TileFormat"), o2 = [...r.querySelector("TileSets").querySelectorAll("TileSet")].map((e3) => ({
        href: parseInt(e3.getAttribute("href")),
        unitsPerPixel: parseFloat(e3.getAttribute("units-per-pixel")),
        order: parseInt(e3.getAttribute("order"))
      })).sort((e3, t2) => e3.order - t2.order), s2 = parseFloat(i2.getAttribute("minx")) * MathUtils.DEG2RAD, c = parseFloat(i2.getAttribute("maxx")) * MathUtils.DEG2RAD, l2 = parseFloat(i2.getAttribute("miny")) * MathUtils.DEG2RAD, u = parseFloat(i2.getAttribute("maxy")) * MathUtils.DEG2RAD, d2 = parseInt(a.getAttribute("width")), f = parseInt(a.getAttribute("height")), p = a.getAttribute("extension"), m = r.querySelector("SRS").textContent;
      this.extension = p, this.url = e2, this.tileSets = o2, n.setProjection(new L(m)), n.setContentBounds(s2, l2, c, u), o2.forEach(({ order: e3 }) => {
        n.setLevel(e3, {
          tileCountX: n.projection.tileCountX * 2 ** e3,
          tilePixelWidth: d2,
          tilePixelHeight: f
        });
      });
    });
  }
};
function Lt(e2, t, n, r) {
  let [i2, a, o2, s2] = e2, c = (o2 - i2) * 1e-4, l2 = (s2 - a) * 1e-4;
  a += l2, i2 += c, s2 -= l2, o2 -= c;
  let u = Math.max(Math.min(t, n.maxLevel), n.minLevel), [d2, f, p, m] = n.getTilesInRange(i2, a, o2, s2, u, true);
  for (let e3 = d2; e3 <= p; e3++) for (let t2 = f; t2 <= m; t2++) r(e3, t2, u);
}
function Rt(e2, t, n) {
  let r = new Vector3(), i2 = {}, a = [], o2 = e2.getAttribute("position");
  e2.computeBoundingBox(), e2.boundingBox.getCenter(r).applyMatrix4(t), n.getPositionToCartographic(r, i2);
  let s2 = i2.lat || 0, c = i2.lon || 0, l2 = Infinity, u = Infinity, d2 = Infinity, f = -Infinity, p = -Infinity, m = -Infinity;
  for (let e3 = 0; e3 < o2.count; e3++) r.fromBufferAttribute(o2, e3).applyMatrix4(t), n.getPositionToCartographic(r, i2), Math.abs(Math.abs(i2.lat) - Math.PI / 2) < 1e-5 && (i2.lon = c), Math.abs(c - i2.lon) > Math.PI && (i2.lon += Math.sign(c - i2.lon) * Math.PI * 2), Math.abs(s2 - i2.lat) > Math.PI && (i2.lat += Math.sign(s2 - i2.lat) * Math.PI * 2), a.push(i2.lon, i2.lat, i2.height), l2 = Math.min(l2, i2.lat), f = Math.max(f, i2.lat), u = Math.min(u, i2.lon), p = Math.max(p, i2.lon), d2 = Math.min(d2, i2.height), m = Math.max(m, i2.height);
  let h = [
    u,
    l2,
    p,
    f
  ];
  return {
    uv: a,
    range: h,
    region: [
      ...h,
      d2,
      m
    ]
  };
}
function zt(e2, t, n = null, r = null, i2 = null) {
  let a = Infinity, o2 = Infinity, s2 = Infinity, c = -Infinity, l2 = -Infinity, u = -Infinity, d2 = [], f = new Matrix4();
  if (e2.forEach((e3) => {
    f.copy(e3.matrixWorld), n && f.premultiply(n);
    let { uv: r2, region: i3 } = Rt(e3.geometry, f, t);
    d2.push(r2), a = Math.min(a, i3[1]), c = Math.max(c, i3[3]), o2 = Math.min(o2, i3[0]), l2 = Math.max(l2, i3[2]), s2 = Math.min(s2, i3[4]), u = Math.max(u, i3[5]);
  }), r !== null) {
    i2 === null && (i2 = r.clampToBounds([
      o2,
      a,
      l2,
      c
    ]), i2 = r.fromCartographicToNormalizedRange(i2));
    let [e3, t2, n2, f2] = i2, p = u - s2;
    d2.forEach((i3) => {
      for (let a2 = 0, o3 = i3.length; a2 < o3; a2 += 3) {
        let o4 = i3[a2 + 0], c2 = i3[a2 + 1], l3 = i3[a2 + 2], [d3, m] = r.fromCartographicToNormalized(o4, c2);
        d3 = MathUtils.clamp(d3, 0, 1), m = MathUtils.clamp(m, 0, 1), i3[a2 + 0] = MathUtils.mapLinear(d3, e3, n2, 0, 1), i3[a2 + 1] = MathUtils.mapLinear(m, t2, f2, 0, 1), i3[a2 + 2] = p === 0 ? 0.5 : MathUtils.mapLinear(l3, s2, u, 0, 1);
      }
    });
  }
  return {
    uvs: d2,
    range: i2,
    region: [
      o2,
      a,
      l2,
      c,
      s2,
      u
    ]
  };
}
function Bt(e2, t) {
  let n = new Vector3(), r = [], i2 = e2.getAttribute("position"), a = Infinity, o2 = Infinity, s2 = Infinity, c = -Infinity, l2 = -Infinity, u = -Infinity;
  for (let e3 = 0; e3 < i2.count; e3++) n.fromBufferAttribute(i2, e3).applyMatrix4(t), r.push(n.x, n.y, n.z), a = Math.min(a, n.x), c = Math.max(c, n.x), o2 = Math.min(o2, n.y), l2 = Math.max(l2, n.y), s2 = Math.min(s2, n.z), u = Math.max(u, n.z);
  return {
    uv: r,
    range: [
      a,
      o2,
      c,
      l2
    ],
    heightRange: [s2, u]
  };
}
function Vt2(e2, t) {
  let n = Infinity, r = Infinity, i2 = Infinity, a = -Infinity, o2 = -Infinity, s2 = -Infinity, c = [], l2 = new Matrix4();
  return e2.forEach((e3) => {
    l2.copy(e3.matrixWorld), t && l2.premultiply(t);
    let { uv: u, range: d2, heightRange: f } = Bt(e3.geometry, l2);
    c.push(u), n = Math.min(n, d2[0]), a = Math.max(a, d2[2]), r = Math.min(r, d2[1]), o2 = Math.max(o2, d2[3]), i2 = Math.min(i2, f[0]), s2 = Math.max(s2, f[1]);
  }), c.forEach((e3) => {
    for (let t2 = 0, i3 = e3.length; t2 < i3; t2 += 3) {
      let i4 = e3[t2 + 0], s3 = e3[t2 + 1];
      e3[t2 + 0] = MathUtils.mapLinear(i4, n, a, 0, 1), e3[t2 + 1] = MathUtils.mapLinear(s3, r, o2, 0, 1);
    }
  }), {
    uvs: c,
    range: [
      n,
      r,
      a,
      o2
    ],
    heightRange: [i2, s2]
  };
}
var Ht = /* @__PURE__ */ Symbol("OVERLAY_PARAMS");
function Ut(e2, t) {
  if (e2[Ht]) return e2[Ht];
  let n = {
    layerMaps: { value: [] },
    layerInfo: { value: [] }
  };
  return e2[Ht] = n, e2.defines = {
    ...e2.defines || {},
    LAYER_COUNT: 0
  }, e2.onBeforeCompile = (e3) => {
    t && t(e3), e3.uniforms = {
      ...e3.uniforms,
      ...n
    }, e3.vertexShader = e3.vertexShader.replace(/void main\(\s*\)\s*{/, (e4) => `

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							attribute vec3 layer_uv_UNROLLED_LOOP_INDEX;
							varying vec3 v_layer_uv_UNROLLED_LOOP_INDEX;

						#endif


					}
				#pragma unroll_loop_end

				${e4}

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							v_layer_uv_UNROLLED_LOOP_INDEX = layer_uv_UNROLLED_LOOP_INDEX;

						#endif

					}
				#pragma unroll_loop_end

			`), e3.fragmentShader = e3.fragmentShader.replace(/void main\(/, (e4) => `

				#if LAYER_COUNT != 0
					struct LayerInfo {
						vec3 color;
						float opacity;

						int alphaMask;
						int alphaInvert;
					};

					uniform sampler2D layerMaps[ LAYER_COUNT ];
					uniform LayerInfo layerInfo[ LAYER_COUNT ];
				#endif

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							varying vec3 v_layer_uv_UNROLLED_LOOP_INDEX;

						#endif

					}
				#pragma unroll_loop_end

				${e4}

			`).replace(/#include <color_fragment>/, (e4) => `

				${e4}

				#if LAYER_COUNT != 0
				{
					vec4 tint;
					vec3 layerUV;
					float layerOpacity;
					float wOpacity;
					float wDelta;
					#pragma unroll_loop_start
						for ( int i = 0; i < 10; i ++ ) {

							#if UNROLLED_LOOP_INDEX < LAYER_COUNT

								layerUV = v_layer_uv_UNROLLED_LOOP_INDEX;
								tint = texture( layerMaps[ i ], layerUV.xy );

								// discard texture outside 0, 1 on w - offset the stepped value by an epsilon to avoid cases
								// where wDelta is near 0 (eg a flat surface) at the w boundary, resulting in artifacts on some
								// hardware.
								wDelta = max( fwidth( layerUV.z ), 1e-7 );
								wOpacity =
									smoothstep( - wDelta, 0.0, layerUV.z ) *
									smoothstep( 1.0 + wDelta, 1.0, layerUV.z );

								// apply tint & opacity
								tint.rgb *= layerInfo[ i ].color;
								tint.rgba *= layerInfo[ i ].opacity * wOpacity;

								// invert the alpha
								if ( layerInfo[ i ].alphaInvert > 0 ) {

									tint.a = 1.0 - tint.a;

								}

								// apply the alpha across all existing layers if alpha mask is true
								if ( layerInfo[ i ].alphaMask > 0 ) {

									diffuseColor.a *= tint.a;

								} else {

									tint.rgb *= tint.a;
									diffuseColor = tint + diffuseColor * ( 1.0 - tint.a );

								}

							#endif

						}
					#pragma unroll_loop_end
				}
				#endif
			`);
  }, n;
}
var z2 = 0;
var Wt = [
  "a",
  "b",
  "c"
];
var B = new Vector4();
var Gt = new Vector4();
var Kt = new Vector4();
var qt = new Vector4();
var Jt = class {
  constructor() {
    this.attributeList = null, this.splitOperations = [], this.trianglePool = new Yt();
  }
  forEachSplitPermutation(e2) {
    let { splitOperations: t } = this, n = (r = 0) => {
      r >= t.length ? e2() : (t[r].keepPositive = true, n(r + 1), t[r].keepPositive = false, n(r + 1));
    };
    n();
  }
  addSplitOperation(e2, t = true) {
    this.splitOperations.push({
      callback: e2,
      keepPositive: t
    });
  }
  clearSplitOperations() {
    this.splitOperations.length = 0;
  }
  clipObject(e2) {
    let t = e2.clone(), n = [];
    return t.traverse((e3) => {
      e3.isMesh && (e3.geometry = this.clip(e3).geometry, (e3.geometry.index ? e3.geometry.index.count / 3 : e3.attributes.position.count / 3) == 0 && n.push(e3));
    }), n.forEach((e3) => {
      e3.removeFromParent();
    }), t;
  }
  clip(e2, t = null) {
    let n = this.getClippedData(e2, t);
    return this.constructMesh(n.attributes, n.index, e2);
  }
  getClippedData(e2, t = null, n = {}) {
    let { trianglePool: r, splitOperations: i2, attributeList: a } = this, o2 = e2.geometry, s2 = o2.attributes.position, c = o2.index, l2 = 0, u = {};
    n.index = n.index || [], n.vertexIsClipped = n.vertexIsClipped || [], n.attributes = n.attributes || {};
    for (let e3 in o2.attributes) a !== null && (a instanceof Function && !a(e3) || Array.isArray(a) && !a.includes(e3)) || (n.attributes[e3] = []);
    let d2 = 0, f = c ? c.count : s2.count;
    t !== null && (d2 = t.start, f = t.count);
    for (let t2 = d2, n2 = d2 + f; t2 < n2; t2 += 3) {
      let n3 = t2 + 0, a2 = t2 + 1, s3 = t2 + 2;
      c && (n3 = c.getX(n3), a2 = c.getX(a2), s3 = c.getX(s3));
      let l3 = r.get();
      l3.initFromIndices(n3, a2, s3);
      let u2 = [l3];
      for (let t3 = 0; t3 < i2.length; t3++) {
        let { keepPositive: n4, callback: r2 } = i2[t3], a3 = [];
        for (let t4 = 0; t4 < u2.length; t4++) {
          let i3 = u2[t4], { indices: s4, barycoord: c2 } = i3;
          i3.clipValues.a = r2(o2, s4.a, s4.b, s4.c, c2.a, e2.matrixWorld), i3.clipValues.b = r2(o2, s4.a, s4.b, s4.c, c2.b, e2.matrixWorld), i3.clipValues.c = r2(o2, s4.a, s4.b, s4.c, c2.c, e2.matrixWorld), this.splitTriangle(i3, !n4, a3);
        }
        u2 = a3;
      }
      for (let e3 = 0, t3 = u2.length; e3 < t3; e3++) p(u2[e3], o2);
      r.reset();
    }
    return n;
    function p(e3, t2) {
      for (let r2 = 0; r2 < 3; r2++) {
        let i3 = e3.getVertexHash(r2, t2);
        i3 in u || (u[i3] = l2, l2++, e3.getVertexData(r2, t2, n.attributes), n.vertexIsClipped.push(e3.clipValues[Wt[r2]] === z2));
        let a2 = u[i3];
        n.index.push(a2);
      }
    }
  }
  constructMesh(e2, t, n) {
    let r = n.geometry, i2 = new BufferGeometry(), a = e2.position.length / 3 > 65535 ? new Uint32Array(t) : new Uint16Array(t);
    i2.setIndex(new BufferAttribute(a, 1, false));
    for (let t2 in e2) {
      let n2 = r.getAttribute(t2), a2 = new n2.array.constructor(e2[t2]), o3 = new BufferAttribute(a2, n2.itemSize, n2.normalized);
      o3.gpuType = n2.gpuType, i2.setAttribute(t2, o3);
    }
    let o2 = new Mesh(i2, n.material.clone());
    return o2.position.copy(n.position), o2.quaternion.copy(n.quaternion), o2.scale.copy(n.scale), o2;
  }
  splitTriangle(e2, t, n) {
    let { trianglePool: r } = this, i2 = [], a = [], o2 = [];
    for (let t2 = 0; t2 < 3; t2++) {
      let n2 = Wt[t2], r2 = Wt[(t2 + 1) % 3], s2 = e2.clipValues[n2], c = e2.clipValues[r2];
      (s2 < z2 != c < z2 || s2 === z2) && (i2.push(t2), a.push([n2, r2]), s2 === c ? o2.push(0) : o2.push(MathUtils.mapLinear(z2, s2, c, 0, 1)));
    }
    if (i2.length !== 2) Math.min(e2.clipValues.a, e2.clipValues.b, e2.clipValues.c) < z2 === t && n.push(e2);
    else if (i2.length === 2) {
      let s2 = r.get().initFromTriangle(e2), c = r.get().initFromTriangle(e2), l2 = r.get().initFromTriangle(e2);
      (i2[0] + 1) % 3 === i2[1] ? (s2.lerpVertexFromEdge(e2, a[0][0], a[0][1], o2[0], "a"), s2.copyVertex(e2, a[0][1], "b"), s2.lerpVertexFromEdge(e2, a[1][0], a[1][1], o2[1], "c"), s2.clipValues.a = z2, s2.clipValues.c = z2, c.lerpVertexFromEdge(e2, a[0][0], a[0][1], o2[0], "a"), c.copyVertex(e2, a[1][1], "b"), c.copyVertex(e2, a[0][0], "c"), c.clipValues.a = z2, l2.lerpVertexFromEdge(e2, a[0][0], a[0][1], o2[0], "a"), l2.lerpVertexFromEdge(e2, a[1][0], a[1][1], o2[1], "b"), l2.copyVertex(e2, a[1][1], "c"), l2.clipValues.a = z2, l2.clipValues.b = z2) : (s2.lerpVertexFromEdge(e2, a[0][0], a[0][1], o2[0], "a"), s2.lerpVertexFromEdge(e2, a[1][0], a[1][1], o2[1], "b"), s2.copyVertex(e2, a[0][0], "c"), s2.clipValues.a = z2, s2.clipValues.b = z2, c.lerpVertexFromEdge(e2, a[0][0], a[0][1], o2[0], "a"), c.copyVertex(e2, a[0][1], "b"), c.lerpVertexFromEdge(e2, a[1][0], a[1][1], o2[1], "c"), c.clipValues.a = z2, c.clipValues.c = z2, l2.copyVertex(e2, a[0][1], "a"), l2.copyVertex(e2, a[1][0], "b"), l2.lerpVertexFromEdge(e2, a[1][0], a[1][1], o2[1], "c"), l2.clipValues.c = z2);
      let u, d2;
      u = Math.min(s2.clipValues.a, s2.clipValues.b, s2.clipValues.c), d2 = u < z2, d2 === t && n.push(s2), u = Math.min(c.clipValues.a, c.clipValues.b, c.clipValues.c), d2 = u < z2, d2 === t && n.push(c), u = Math.min(l2.clipValues.a, l2.clipValues.b, l2.clipValues.c), d2 = u < z2, d2 === t && n.push(l2);
    }
  }
};
var Yt = class {
  constructor() {
    this.pool = [], this.index = 0;
  }
  get() {
    if (this.index >= this.pool.length) {
      let e3 = new Xt();
      this.pool.push(e3);
    }
    let e2 = this.pool[this.index];
    return this.index++, e2;
  }
  reset() {
    this.index = 0;
  }
};
var Xt = class {
  constructor() {
    this.indices = {
      a: -1,
      b: -1,
      c: -1
    }, this.clipValues = {
      a: -1,
      b: -1,
      c: -1
    }, this.barycoord = new Triangle();
  }
  getVertexHash(e2, t) {
    let { barycoord: n, indices: r } = this, i2 = n[Wt[e2]];
    if (i2.x === 1) return r[Wt[0]];
    if (i2.y === 1) return r[Wt[1]];
    if (i2.z === 1) return r[Wt[2]];
    {
      let { attributes: e3 } = t, n2 = "";
      for (let t2 in e3) {
        let a = e3[t2];
        switch (Zt(a, r.a, r.b, r.c, i2, B), (t2 === "normal" || t2 === "tangent" || t2 === "bitangent") && B.normalize(), a.itemSize) {
          case 4:
            n2 += Qt(B.x, B.y, B.z, B.w);
            break;
          case 3:
            n2 += Qt(B.x, B.y, B.z);
            break;
          case 2:
            n2 += Qt(B.x, B.y);
            break;
          case 1:
            n2 += Qt(B.x);
        }
        n2 += "|";
      }
      return n2;
    }
  }
  getVertexData(e2, t, n) {
    let { barycoord: r, indices: i2 } = this, a = r[Wt[e2]], { attributes: o2 } = t;
    for (let e3 in o2) {
      if (!n[e3]) continue;
      let t2 = o2[e3], r2 = n[e3];
      switch (Zt(t2, i2.a, i2.b, i2.c, a, B), (e3 === "normal" || e3 === "tangent" || e3 === "bitangent") && B.normalize(), t2.itemSize) {
        case 4:
          r2.push(B.x, B.y, B.z, B.w);
          break;
        case 3:
          r2.push(B.x, B.y, B.z);
          break;
        case 2:
          r2.push(B.x, B.y);
          break;
        case 1:
          r2.push(B.x);
      }
    }
  }
  initFromTriangle(e2) {
    return this.initFromIndices(e2.indices.a, e2.indices.b, e2.indices.c);
  }
  initFromIndices(e2, t, n) {
    return this.indices.a = e2, this.indices.b = t, this.indices.c = n, this.clipValues.a = -1, this.clipValues.b = -1, this.clipValues.c = -1, this.barycoord.a.set(1, 0, 0), this.barycoord.b.set(0, 1, 0), this.barycoord.c.set(0, 0, 1), this;
  }
  lerpVertexFromEdge(e2, t, n, r, i2) {
    this.clipValues[i2] = MathUtils.lerp(e2.clipValues[t], e2.clipValues[n], r), this.barycoord[i2].lerpVectors(e2.barycoord[t], e2.barycoord[n], r);
  }
  copyVertex(e2, t, n) {
    this.clipValues[n] = e2.clipValues[t], this.barycoord[n].copy(e2.barycoord[t]);
  }
};
function Zt(e2, t, n, r, i2, a) {
  switch (Gt.fromBufferAttribute(e2, t), Kt.fromBufferAttribute(e2, n), qt.fromBufferAttribute(e2, r), a.set(0, 0, 0, 0).addScaledVector(Gt, i2.x).addScaledVector(Kt, i2.y).addScaledVector(qt, i2.z), e2.itemSize) {
    case 3:
      B.w = 0;
      break;
    case 2:
      B.w = 0, B.z = 0;
      break;
    case 1:
      B.w = 0, B.z = 0, B.y = 0;
  }
  return a;
}
function Qt(...e2) {
  let t = "";
  for (let n = 0, r = e2.length; n < r; n++) t += ~~(e2[n] * 1e5 + 0.5), n !== r - 1 && (t += "_");
  return t;
}
var $t = class extends Nt {
  constructor(e2 = {}) {
    let { layer: t = null, tileMatrixSet: n = "default", style: r = "default", url: i2 = null, format: a = "image/jpeg", dimensions: o2 = null, tileMatrixLabels: s2 = null, tileMatrices: c = null, projection: l2 = null, levels: u = 20, tileDimension: d2 = 256, contentBoundingBox: f = null, ...p } = e2;
    super(p), this.layer = t, this.tileMatrixSet = n, this.style = r, this.url = i2, this.format = a, this.dimensions = o2, this.tileMatrixLabels = s2, this.tileMatrices = c, this.projection = l2, this.levels = u, this.tileDimension = d2, this.contentBoundingBox = f, this._useKvp = false;
  }
  _detectRequestMode(e2) {
    return !/\{/.test(e2);
  }
  init() {
    let { tiling: e2, tileDimension: t, levels: n, dimensions: r, contentBoundingBox: i2, tileMatrices: a, style: o2, tileMatrixSet: s2 } = this, { url: c } = this, l2 = this.projection || "EPSG:3857";
    if (e2.flipY = true, e2.setProjection(new L(l2)), i2 === null ? e2.setContentBounds(...e2.projection.getBounds()) : e2.setContentBounds(i2[0], i2[1], i2[2], i2[3]), Array.isArray(a) ? a.forEach((n2, r2) => {
      let i3 = n2.tileWidth || t, a2 = n2.tileHeight || t;
      e2.setLevel(r2, {
        tilePixelWidth: i3,
        tilePixelHeight: a2,
        tileCountX: n2.matrixWidth,
        tileCountY: n2.matrixHeight,
        tileBounds: n2.tileBounds || n2.bounds
      });
    }) : e2.generateLevels(n, e2.projection.tileCountX, e2.projection.tileCountY, {
      tilePixelWidth: t,
      tilePixelHeight: t
    }), this._useKvp = this._detectRequestMode(c), !this._useKvp && (c = c.replace(/{\s*TileMatrixSet\s*}/gi, s2).replace(/{\s*Style\s*}/gi, o2), r)) for (let e3 in r) c = c.replace(RegExp(`{\\s*${e3}\\s*}`, "gi"), r[e3]);
    return this.url = c, Promise.resolve();
  }
  getUrl(e2, t, n) {
    let { tileMatrices: r, tileMatrixLabels: i2 } = this, a;
    return a = r !== null && r.length > 0 ? r[n].identifier : i2 ? i2[n] : n.toString(), this._useKvp ? this._buildKvpUrl(e2, t, a) : this._buildRestfulUrl(e2, t, a);
  }
  _buildRestfulUrl(e2, t, n) {
    return this.url.replace(/{\s*TileMatrix\s*}/gi, n).replace(/{\s*TileCol\s*}/gi, e2).replace(/{\s*TileRow\s*}/gi, t);
  }
  _buildKvpUrl(e2, t, n) {
    let { dimensions: r, format: i2 } = this, a = this.url, o2 = new URLSearchParams({
      SERVICE: "WMTS",
      VERSION: "1.0.0",
      REQUEST: "GetTile",
      LAYER: this.layer,
      STYLE: this.style,
      TILEMATRIXSET: this.tileMatrixSet,
      TILEMATRIX: n,
      TILEROW: t,
      TILECOL: e2,
      FORMAT: i2
    });
    if (r) for (let e3 in r) o2.set(e3, r[e3]);
    return a + (a.includes("?") ? "&" : "?") + o2.toString();
  }
};
var en = class {
  constructor() {
    this.canvas = null, this.context = null, this.range = [
      0,
      0,
      1,
      1
    ];
  }
  setTarget(e2, t) {
    this.canvas = e2.image, this.context = e2.image.getContext("2d"), this.range = [...t];
  }
  draw(e2, t) {
    let { canvas: n, range: r, context: i2 } = this, { width: a, height: o2 } = n, { image: s2 } = e2, c = Math.round(MathUtils.mapLinear(t[0], r[0], r[2], 0, a)), l2 = Math.round(MathUtils.mapLinear(t[1], r[1], r[3], 0, o2)), u = Math.round(MathUtils.mapLinear(t[2], r[0], r[2], 0, a)), d2 = Math.round(MathUtils.mapLinear(t[3], r[1], r[3], 0, o2)), f = u - c, p = d2 - l2;
    s2 instanceof ImageBitmap ? (i2.save(), i2.translate(c, o2 - l2), i2.scale(1, -1), i2.drawImage(s2, 0, 0, f, p), i2.restore()) : i2.drawImage(s2, c, o2 - l2, f, -p);
  }
  clear() {
    let { context: e2, canvas: t } = this;
    e2.clearRect(0, 0, t.width, t.height);
  }
};
var tn = 1e-10;
function nn(e2, t, n = 0) {
  if (e2.length !== t.length) return false;
  for (let r = 0, i2 = e2.length; r < i2; r++) if (Math.abs(e2[r] - t[r]) > n) return false;
  return true;
}
var rn = class extends Mt {
  hasContent(...e2) {
    return true;
  }
};
var an = class extends rn {
  constructor(e2) {
    super(), this.tiledImageSource = e2, this.tileComposer = new en(), this.resolution = 256;
  }
  hasContent(e2, t, n, r, i2) {
    let a = this.tiledImageSource.tiling, o2 = 0;
    return Lt([
      e2,
      t,
      n,
      r
    ], i2, a, () => {
      o2++;
    }), o2 !== 0;
  }
  async fetchItem([e2, t, n, r, i2], a) {
    let { tiledImageSource: o2, tileComposer: s2 } = this, c = [
      e2,
      t,
      n,
      r
    ], l2 = o2.tiling;
    await this._markImages(c, i2, false), a?.throwIfAborted();
    let u = null;
    if (Lt(c, i2, l2, (e3, t2, n2) => {
      nn(l2.getTileBounds(e3, t2, n2, true, false), c, tn) && (u = [
        e3,
        t2,
        n2
      ]);
    }), u !== null) {
      let [e3, t2, n2] = u;
      return o2.get(e3, t2, n2).clone();
    }
    let d2 = document.createElement("canvas");
    d2.width = this.resolution, d2.height = this.resolution;
    let f = new CanvasTexture(d2);
    return f.colorSpace = SRGBColorSpace, f.generateMipmaps = false, s2.setTarget(f, c), s2.clear(16777215, 0), Lt(c, i2, l2, (e3, t2, n2) => {
      let r2 = l2.getTileBounds(e3, t2, n2, true, false), i3 = o2.get(e3, t2, n2);
      s2.draw(i3, r2);
    }), f;
  }
  disposeItem(e2, [t, n, r, i2, a]) {
    e2 && e2.dispose(), this._markImages([
      t,
      n,
      r,
      i2
    ], a, true);
  }
  dispose() {
    super.dispose(), this.tiledImageSource.dispose();
  }
  _markImages(e2, t, n = false) {
    let r = this.tiledImageSource, i2 = r.tiling, a = [];
    Lt(e2, t, i2, (e3, t2, i3) => {
      n ? r.release(e3, t2, i3) : a.push(r.lock(e3, t2, i3));
    });
    let o2 = a.filter((e3) => e3 instanceof Promise);
    return o2.length === 0 ? null : Promise.all(o2);
  }
};
var on = Object.freeze({
  fill: "#cccccc",
  stroke: "transparent",
  strokeWidth: 1,
  radius: 2,
  order: 0,
  visible: true
});
var sn = class {
  static get DEFAULT_STYLE() {
    return on;
  }
  get fill() {
    return this._ctx.fillStyle;
  }
  set fill(e2) {
    this._ctx.fillStyle = e2;
  }
  get stroke() {
    return this._ctx.strokeStyle;
  }
  set stroke(e2) {
    this._ctx.strokeStyle = e2;
  }
  get strokeWidth() {
    return this._ctx.lineWidth;
  }
  set strokeWidth(e2) {
    this._ctx.lineWidth = e2;
  }
  constructor(e2 = {}) {
    let { getX: t = (e3) => e3.x, getY: n = (e3) => e3.y, flipY: r = false, tileExtent: i2 = null } = e2;
    this.getX = t, this.getY = n, this.flipY = r, this.tileExtent = i2, this.radius = on.radius, this.visible = true, this._invScale = 1, this._ctx = null, this._originX = 0, this._originY = 0;
  }
  setFrame(e2, t, n) {
    e2.restore();
    let [r, i2, a, o2] = t, [s2, c, l2, u] = n, { width: d2, height: f } = e2.canvas, { flipY: p, tileExtent: m } = this, h = m ?? a - r, g = m ?? o2 - i2, _2 = Math.round(d2 * (r - s2) / (l2 - s2)), v = Math.round(d2 * (a - s2) / (l2 - s2)), y = Math.round(f * (u - o2) / (u - c)), b = Math.round(f * (u - i2) / (u - c)), x2 = (v - _2) / h, S = (p ? -1 : 1) * (b - y) / g, C = m ? 0 : r, w2 = m ? 0 : p ? o2 : i2, T = p && !m ? -g : 0;
    e2.save(), e2.setTransform(x2, 0, 0, S, _2, y), e2.beginPath(), e2.rect(0, T, h, g), e2.clip(), e2.clearRect(0, T, h, g), this._ctx = e2, this._invScale = 1 / x2, this._originX = C, this._originY = w2;
  }
  setStyle(e2) {
    let { _invScale: t } = this;
    this.fill = e2?.fill ?? on.fill, this.stroke = e2?.stroke ?? on.stroke, this.strokeWidth = (e2?.strokeWidth ?? on.strokeWidth) * t, this.radius = (e2?.radius ?? on.radius) * t, this.visible = e2 ? e2?.visible ?? on.visible : false;
  }
  _renderPoints(e2, t = 1) {
    let { _ctx: n, radius: r, getX: i2, getY: a, visible: o2, _originX: s2, _originY: c } = this;
    if (o2) {
      for (let o3 of e2) for (let e3 of o3) {
        let o4 = i2(e3) - s2, l2 = a(e3) - c;
        n.beginPath(), n.ellipse(o4, l2, r / t, r, 0, 0, Math.PI * 2), n.fill();
      }
      n.stroke();
    }
  }
  _renderLines(e2) {
    let { _ctx: t, getX: n, getY: r, visible: i2, _originX: a, _originY: o2 } = this;
    if (i2) {
      if (e2 instanceof Path2D) t.stroke(e2);
      else {
        t.beginPath();
        for (let i3 of e2) for (let e3 = 0; e3 < i3.length; e3++) e3 === 0 ? t.moveTo(n(i3[e3]) - a, r(i3[e3]) - o2) : t.lineTo(n(i3[e3]) - a, r(i3[e3]) - o2);
        t.stroke();
      }
    }
  }
  _renderPolygons(e2) {
    let { _ctx: t, getX: n, getY: r, visible: i2, _originX: a, _originY: o2 } = this;
    if (i2) {
      if (e2 instanceof Path2D) t.fill(e2, "evenodd"), t.stroke(e2);
      else {
        t.beginPath();
        for (let i3 of e2) {
          for (let e3 = 0; e3 < i3.length; e3++) e3 === 0 ? t.moveTo(n(i3[e3]) - a, r(i3[e3]) - o2) : t.lineTo(n(i3[e3]) - a, r(i3[e3]) - o2);
          t.closePath();
        }
        t.fill("evenodd"), t.stroke();
      }
    }
  }
};
var cn = /* @__PURE__ */ new Set([
  "Point",
  "MultiPoint",
  "LineString",
  "MultiLineString",
  "Polygon",
  "MultiPolygon"
]);
var ln = new Vector3();
var un = new Vector3();
function dn(e2, t, n) {
  let r = 0.01;
  e2.getCartographicToPosition(t, n, 0, ln), e2.getCartographicToPosition(t + r, n, 0, un);
  let i2 = ln.distanceTo(un);
  return e2.getCartographicToPosition(t, n + r, 0, un), ln.distanceTo(un) / i2;
}
var fn = class extends rn {
  constructor({ geojson: e2 = null, url: t = null, resolution: n = 256, pointRadius: r = 6, strokeStyle: i2 = "white", strokeWidth: a = 2, fillStyle: o2 = "rgba( 255, 255, 255, 0.5 )", getStyle: s2 = ((e3, t2) => ({
    fill: t2.fillStyle || this.fillStyle,
    stroke: t2.strokeStyle || this.strokeStyle,
    strokeWidth: t2.strokeWidth || this.strokeWidth,
    radius: t2.pointRadius || this.pointRadius
  })), ...c } = {}) {
    super(c), this.geojson = e2, this.url = t, this.resolution = n, this.pointRadius = r, this.strokeStyle = i2, this.strokeWidth = a, this.fillStyle = o2, this.getStyle = s2, this.features = null, this.featureBounds = /* @__PURE__ */ new Map(), this.contentBounds = null, this.projection = new L(), this.fetchData = (...e3) => fetch(...e3), this._canvasRenderer = new sn({
      flipY: true,
      getX: (e3) => e3[0],
      getY: (e3) => e3[1]
    });
  }
  async init() {
    let { geojson: e2, url: t } = this;
    if (!e2 && t) {
      let e3 = await this.fetchData(t);
      this.geojson = await e3.json();
    }
    this._updateCache(true);
  }
  hasContent(e2, t, n, r) {
    let { projection: i2 } = this, a = i2.fromNormalizedToCartographicRange([
      e2,
      t,
      n,
      r
    ]).map((e3) => e3 * MathUtils.RAD2DEG);
    return this._boundsIntersectBounds(a, this.contentBounds);
  }
  fetchItem(e2, t) {
    let n = document.createElement("canvas"), r = new CanvasTexture(n);
    return r.colorSpace = SRGBColorSpace, r.generateMipmaps = false, this._drawToCanvas(n, e2), r.needsUpdate = true, r;
  }
  disposeItem(e2) {
    e2 && e2.dispose();
  }
  redraw(...e2) {
    let t = this.get(...e2);
    t && (this._drawToCanvas(t.image, e2), t.needsUpdate = true);
  }
  _updateCache(e2 = false) {
    let { geojson: t, featureBounds: n } = this;
    if (!t || this.features && !e2) return;
    n.clear();
    let r = Infinity, i2 = Infinity, a = -Infinity, o2 = -Infinity;
    this.features = this._featuresFromGeoJSON(t);
    for (let e3 of this.features) {
      let t2 = this._getFeatureBounds(e3);
      if (n.set(e3, t2), t2 === null) continue;
      let [s2, c, l2, u] = t2;
      r = Math.min(r, s2), i2 = Math.min(i2, c), a = Math.max(a, l2), o2 = Math.max(o2, u);
    }
    this.contentBounds = [
      r,
      i2,
      a,
      o2
    ];
  }
  _drawToCanvas(e2, t) {
    this._updateCache();
    let [n, r, i2, a] = t, { projection: o2, resolution: s2, features: c, _canvasRenderer: l2 } = this;
    e2.width = s2, e2.height = s2;
    let [u, d2, f, p] = o2.fromNormalizedToCartographicRange([
      n,
      r,
      i2,
      a
    ]), m = [
      u * MathUtils.RAD2DEG,
      d2 * MathUtils.RAD2DEG,
      f * MathUtils.RAD2DEG,
      p * MathUtils.RAD2DEG
    ], h = e2.getContext("2d");
    l2.setFrame(h, m, m);
    for (let e3 of c) this._featureIntersectsTile(e3, m) && this._drawFeatureOnCanvas(e3, m, s2);
  }
  _featureIntersectsTile(e2, t) {
    let n = this.featureBounds.get(e2);
    return n ? this._boundsIntersectBounds(n, t) : false;
  }
  _boundsIntersectBounds(e2, t) {
    let [n, r, i2, a] = e2, [o2, s2, c, l2] = t;
    return !(i2 < o2 || n > c || a < s2 || r > l2);
  }
  _getFeatureBounds(e2) {
    let { geometry: t } = e2;
    if (!t) return null;
    let { type: n, coordinates: r } = t, i2 = Infinity, a = Infinity, o2 = -Infinity, s2 = -Infinity, c = (e3, t2) => {
      i2 = Math.min(i2, e3), o2 = Math.max(o2, e3), a = Math.min(a, t2), s2 = Math.max(s2, t2);
    };
    return n === "Point" ? c(r[0], r[1]) : n === "MultiPoint" || n === "LineString" ? r.forEach((e3) => c(e3[0], e3[1])) : n === "MultiLineString" || n === "Polygon" ? r.forEach((e3) => e3.forEach((e4) => c(e4[0], e4[1]))) : n === "MultiPolygon" && r.forEach((e3) => e3.forEach((e4) => e4.forEach((e5) => c(e5[0], e5[1])))), [
      i2,
      a,
      o2,
      s2
    ];
  }
  _featuresFromGeoJSON(e2) {
    let t = e2.type;
    return t === "FeatureCollection" ? e2.features : t === "Feature" ? [e2] : t === "GeometryCollection" ? e2.geometries.map((e3) => ({
      type: "Feature",
      geometry: e3,
      properties: {}
    })) : cn.has(t) ? [{
      type: "Feature",
      geometry: e2,
      properties: {}
    }] : [];
  }
  _drawFeatureOnCanvas(e2, t, n) {
    let { geometry: r = null } = e2, i2 = e2.properties || {};
    if (!r) return;
    let [, a, , o2] = t, { _canvasRenderer: s2 } = this, c = this.getStyle(e2, i2);
    s2.setStyle(c);
    let l2 = r.type;
    if (l2 === "Point" || l2 === "MultiPoint") {
      s2.radius = c.radius * (o2 - a) / n;
      let e3 = l2 === "Point" ? [r.coordinates] : r.coordinates;
      for (let t2 of e3) {
        let e4 = dn(Ze, t2[1] * MathUtils.DEG2RAD, t2[0] * MathUtils.DEG2RAD), n2 = [t2];
        s2._renderPoints([n2], e4);
      }
    } else l2 === "LineString" ? s2._renderLines([r.coordinates]) : l2 === "MultiLineString" ? s2._renderLines(r.coordinates) : l2 === "Polygon" ? s2._renderPolygons(r.coordinates) : l2 === "MultiPolygon" && r.coordinates.forEach((e3) => s2._renderPolygons(e3));
  }
};
var pn = class extends Nt {
  constructor(e2 = {}) {
    let { url: t = null, layer: n = null, styles: r = null, contentBoundingBox: i2 = null, version: a = "1.3.0", crs: o2 = "EPSG:4326", format: s2 = "image/png", transparent: c = false, levels: l2 = 18, tileDimension: u = 256, ...d2 } = e2;
    super(d2), this.url = t, this.layer = n, this.crs = o2, this.format = s2, this.tileDimension = u, this.styles = r, this.version = a, this.levels = l2, this.transparent = c, this.contentBoundingBox = i2;
  }
  init() {
    let { tiling: e2, levels: t, tileDimension: n, contentBoundingBox: r } = this;
    return e2.setProjection(new L(this.crs)), e2.flipY = true, e2.generateLevels(t, e2.projection.tileCountX, e2.projection.tileCountY, {
      tilePixelWidth: n,
      tilePixelHeight: n
    }), r === null ? e2.setContentBounds(...e2.projection.getBounds()) : e2.setContentBounds(...r), Promise.resolve();
  }
  normalizedToMercatorX(e2) {
    return MathUtils.mapLinear(e2, 0, 1, -20037508342789244e-9, 20037508342789244e-9);
  }
  normalizedToMercatorY(e2) {
    return MathUtils.mapLinear(e2, 0, 1, -20037508342789244e-9, 20037508342789244e-9);
  }
  getUrl(e2, t, n) {
    let { tiling: r, layer: i2, crs: a, format: o2, tileDimension: s2, styles: c, version: l2, transparent: u } = this, d2 = l2 === "1.1.1" ? "SRS" : "CRS", f;
    if (a === "EPSG:3857") {
      let i3 = r.getTileBounds(e2, t, n, true, false);
      f = [
        this.normalizedToMercatorX(i3[0]),
        this.normalizedToMercatorY(i3[1]),
        this.normalizedToMercatorX(i3[2]),
        this.normalizedToMercatorY(i3[3])
      ];
    } else {
      let [i3, o3, s3, c2] = r.getTileBounds(e2, t, n, false, false).map((e3) => e3 * MathUtils.RAD2DEG);
      f = a === "EPSG:4326" ? l2 === "1.1.1" ? [
        i3,
        o3,
        s3,
        c2
      ] : [
        o3,
        i3,
        c2,
        s3
      ] : [
        i3,
        o3,
        s3,
        c2
      ];
    }
    let p = new URLSearchParams({
      SERVICE: "WMS",
      REQUEST: "GetMap",
      VERSION: l2,
      LAYERS: i2,
      [d2]: a,
      BBOX: f.join(","),
      WIDTH: s2,
      HEIGHT: s2,
      FORMAT: o2,
      TRANSPARENT: u ? "TRUE" : "FALSE"
    });
    return c != null && p.set("STYLES", c), new URL("?" + p.toString(), this.url).toString();
  }
};
var mn = class extends Nt {
  constructor(e2 = {}) {
    let { url: t = null, ...n } = e2;
    super(n), this.url = t, this.format = null, this.stem = null;
  }
  getUrl(e2, t, n) {
    return `${this.stem}_files/${n}/${e2}_${t}.${this.format}`;
  }
  init() {
    let { url: e2 } = this;
    return this.fetchData(e2, this.fetchOptions).then((e3) => e3.text()).then((t) => {
      let n = new DOMParser().parseFromString(t, "text/xml");
      if (n.querySelector("DisplayRects") || n.querySelector("Collection")) throw Error("DeepZoomImagesPlugin: DisplayRect and Collection DZI files not supported.");
      let r = n.querySelector("Image"), i2 = r.querySelector("Size"), a = parseInt(i2.getAttribute("Width")), o2 = parseInt(i2.getAttribute("Height")), s2 = parseInt(r.getAttribute("TileSize")), c = parseInt(r.getAttribute("Overlap")), l2 = r.getAttribute("Format");
      this.format = l2, this.stem = e2.split(/\.[^.]+$/g)[0];
      let { tiling: u } = this, d2 = Math.ceil(Math.log2(Math.max(a, o2))) + 1;
      u.flipY = true, u.pixelOverlap = c, u.generateLevels(d2, 1, 1, {
        tilePixelWidth: s2,
        tilePixelHeight: s2,
        pixelWidth: a,
        pixelHeight: o2
      });
    });
  }
};
var hn = new Matrix4();
var gn = new Vector3();
var _n = new Vector3();
var vn = new Vector3();
var V = new Vector3();
var yn = new Box3();
var bn = /* @__PURE__ */ Symbol("SPLIT_TILE_DATA");
var xn = /* @__PURE__ */ Symbol("SPLIT_HASH");
var Sn = /* @__PURE__ */ Symbol("ORIGINAL_REFINE");
var Cn = /* @__PURE__ */ Symbol("ORIGINAL_GEOMETRIC_ERROR");
var wn = new l();
wn.maxJobs = 10, wn.priorityCallback = (e2, t) => {
  let n = e2.tile, r = t.tile, i2 = n.internal.renderer, a = r.internal.renderer, o2 = i2.visibleTiles.has(n);
  return o2 === a.visibleTiles.has(r) ? j(n, r) : o2 ? 1 : -1;
};
var Tn = class {
  get enableTileSplitting() {
    return this._enableTileSplitting;
  }
  set enableTileSplitting(e2) {
    this._enableTileSplitting !== e2 && (this._enableTileSplitting = e2, this._markNeedsUpdate());
  }
  constructor(e2 = {}) {
    let { overlays: t = [], resolution: n = 256, enableTileSplitting: r = true } = e2;
    this.name = "IMAGE_OVERLAY_PLUGIN", this.priority = -15, this.resolution = n, this._enableTileSplitting = r, this.overlays = [], this.needsUpdate = false, this.tiles = null, this.tileComposer = null, this.tileControllers = /* @__PURE__ */ new Map(), this.overlayInfo = /* @__PURE__ */ new Map(), this.meshParams = /* @__PURE__ */ new WeakMap(), this.tileScenes = /* @__PURE__ */ new Map(), this.processedTiles = /* @__PURE__ */ new Set(), this.processQueue = null, this._onUpdateAfter = null, this._onTileDownloadStart = null, this._onTileVisibilityChange = null, this._virtualChildResetId = 0, t.forEach((e3) => {
      this.addOverlay(e3);
    });
  }
  init(e2) {
    let t = new en();
    this.tiles = e2, this.tileComposer = t, this.processQueue = wn, e2.forEachLoadedModel((e3, t2) => {
      this._processTileModel(e3, t2);
    }), this._onUpdateAfter = async () => {
      let t2 = false;
      if (this.overlayInfo.forEach((e3, n) => {
        if (!!n.frame != !!e3.frame || n.frame && e3.frame && !e3.frame.equals(n.frame)) {
          let r = e3.order;
          this.deleteOverlay(n), this.addOverlay(n, r), t2 = true;
        }
      }), t2) {
        let { processQueue: t3 } = this, n = t3.maxJobs, r = 0;
        t3.items.forEach((t4) => {
          e2.visibleTiles.has(t4.tile) && r++;
        }), t3.maxJobs = r + t3.currJobs, t3.tryRunJobs(), t3.maxJobs = n, this.needsUpdate = true;
      }
      if (this.needsUpdate) {
        this.needsUpdate = false;
        let { overlays: t3, overlayInfo: n } = this;
        t3.sort((e3, t4) => n.get(e3).order - n.get(t4).order), this.processedTiles.forEach((e3) => {
          this._updateLayers(e3);
        }), this.resetVirtualChildren(!this.enableTileSplitting), e2.dispatchEvent({ type: "needs-render" });
      }
    }, this._onTileDownloadStart = ({ tile: e3, url: t2 }) => {
      !/\.json$/i.test(t2) && !/\.subtree/i.test(t2) && (this.processedTiles.add(e3), this._initTileOverlayInfo(e3));
    }, this._onTileVisibilityChange = ({ tile: e3, visible: t2 }) => {
      this.overlayInfo.forEach(({ tileInfo: n }, r) => {
        let i2 = n.get(e3);
        i2 && i2.range !== null && r.setRegionVisible(i2.range, t2, e3);
      });
    }, e2.addEventListener("update-after", this._onUpdateAfter), e2.addEventListener("tile-download-start", this._onTileDownloadStart), e2.addEventListener("tile-visibility-change", this._onTileVisibilityChange), this.overlays.forEach((e3) => {
      this._initOverlay(e3);
    });
  }
  _removeVirtualChildren(e2) {
    if (!(Sn in e2)) return;
    let { tiles: t } = this, { virtualChildCount: n } = e2.internal, r = e2.children.length, i2 = r - n;
    for (let n2 = i2; n2 < r; n2++) {
      let r2 = e2.children[n2];
      t.processNodeQueue.remove(r2), t.lruCache.remove(r2), r2.parent = null;
    }
    e2.children.length -= n, e2.internal.virtualChildCount = 0, e2.refine = e2[Sn], delete e2[Sn], delete e2[xn], Cn in e2 && (e2.geometricError = e2[Cn], delete e2[Cn]);
  }
  disposeTile(e2) {
    let { overlayInfo: t, tileControllers: n, processQueue: r, tileScenes: i2, processedTiles: a } = this;
    a.delete(e2), i2.delete(e2), this._removeVirtualChildren(e2), n.has(e2) && (n.get(e2).abort(), n.delete(e2)), t.forEach((({ tileInfo: t2 }, n2) => {
      if (t2.has(e2)) {
        let { meshInfo: r2, range: i3 } = t2.get(e2);
        i3 !== null && n2.releaseTexture(i3), t2.delete(e2), r2.clear();
      }
    })), r.removeByFilter((t2) => t2.tile === e2);
  }
  processTileModel(e2, t) {
    return this._processTileModel(e2, t);
  }
  async _processTileModel(e2, t) {
    let { tileControllers: n, processedTiles: r, tileScenes: i2 } = this;
    n.set(t, new AbortController()), i2.set(t, e2), r.add(t), this._wrapMaterials(e2), this._initTileOverlayInfo(t), await this._initTileSceneOverlayInfo(e2, t), this.expandVirtualChildren(e2, t), this._updateLayers(t);
  }
  dispose() {
    let { tiles: e2 } = this;
    [...this.overlays].forEach((e3) => {
      this.deleteOverlay(e3);
    }), this.processedTiles.forEach((e3) => {
      this._updateLayers(e3), this.disposeTile(e3);
    }), e2.removeEventListener("update-after", this._onUpdateAfter), e2.removeEventListener("tile-download-start", this._onTileDownloadStart), e2.removeEventListener("tile-visibility-change", this._onTileVisibilityChange), this.resetVirtualChildren(true);
  }
  getAttributions(e2) {
    this.overlays.forEach((t) => {
      t.opacity > 0 && t.getAttributions(e2);
    });
  }
  parseToMesh(e2, t, n, r) {
    if (n === "image_overlay_tile_split") return t[bn];
  }
  async resetVirtualChildren(e2 = false) {
    this._virtualChildResetId++;
    let t = this._virtualChildResetId;
    if (await Promise.all(this.overlays.map((e3) => e3.whenReady())), t !== this._virtualChildResetId) return;
    let { tiles: n } = this, r = [];
    this.processedTiles.forEach((e3) => {
      xn in e3 && r.push(e3);
    }), r.sort((e3, t2) => t2.internal.depth - e3.internal.depth), r.forEach((t2) => {
      let n2 = this.tileScenes.get(t2).clone();
      n2.updateMatrixWorld(true), (e2 || t2[xn] !== this._getSplitVectors(n2, t2).hash) && this._removeVirtualChildren(t2);
    }), e2 || n.forEachLoadedModel((e3, t2) => {
      this.expandVirtualChildren(e3, t2);
    });
  }
  _getSplitVectors(e2, t, n = _n) {
    let { tiles: r, overlayInfo: i2 } = this, a = new Box3();
    a.setFromObject(e2), a.getCenter(n);
    let o2 = [], s2 = [];
    i2.forEach(({ tileInfo: e3 }, i3) => {
      let a2 = e3.get(t);
      if (a2 && a2.target && i3.shouldSplit(a2.range)) {
        i3.frame ? V.set(0, 0, 1).transformDirection(i3.frame) : (r.surface.getPositionToNormal(n, V), V.length() < 1e-6 && V.set(1, 0, 0));
        let e4 = `${V.x.toFixed(3)},${V.y.toFixed(3)},${V.z.toFixed(3)}_`;
        s2.includes(e4) || s2.push(e4);
        let t2 = gn.set(0, 0, 1);
        Math.abs(V.dot(t2)) > 0.9999 && t2.set(1, 0, 0);
        let a3 = new Vector3().crossVectors(V, t2).normalize(), c = new Vector3().crossVectors(V, a3).normalize();
        o2.push(a3, c);
      }
    });
    let l2 = [];
    for (; o2.length !== 0; ) {
      let e3 = o2.pop().clone(), t2 = e3.clone();
      for (let n2 = 0; n2 < o2.length; n2++) {
        let r2 = o2[n2], i3 = e3.dot(r2);
        Math.abs(i3) > Math.cos(Math.PI / 8) && (t2.addScaledVector(r2, Math.sign(i3)), e3.copy(t2).normalize(), o2.splice(n2, 1), n2--);
      }
      l2.push(t2.normalize());
    }
    return {
      directions: l2,
      hash: s2.join("")
    };
  }
  async expandVirtualChildren(e2, t) {
    let { refine: n } = t, r = n === "REPLACE" && t.children.length === 0 || n === "ADD", i2 = t.internal.virtualChildCount !== 0;
    if (this.enableTileSplitting === false || !r || i2) return;
    let a = e2.clone();
    a.updateMatrixWorld(true);
    let { directions: o2, hash: s2 } = this._getSplitVectors(a, t, _n);
    if (o2.length === 0) return;
    t[xn] = s2;
    let c = new Jt();
    if (c.attributeList = (e3) => !/^layer_uv_\d+/.test(e3), o2.map((e3) => {
      c.addSplitOperation((t2, n2, r2, i3, a2, o3) => (Triangle.getInterpolatedAttribute(t2.attributes.position, n2, r2, i3, a2, gn), gn.applyMatrix4(o3).sub(_n).dot(e3)));
    }), t.refine !== "ADD" && !(Cn in t)) {
      let e3 = yn.setFromObject(a).getSize(gn).length() / this.resolution;
      t[Cn] = t.geometricError, t.geometricError = Math.max(t.geometricError, e3);
    }
    let l2 = [];
    c.forEachSplitPermutation(() => {
      let e3 = c.clipObject(a);
      e3.matrix.premultiply(t.engineData.transformInverse).decompose(e3.position, e3.quaternion, e3.scale);
      let n2 = [];
      if (e3.traverse((e4) => {
        if (e4.isMesh) {
          let t2 = e4.material.clone();
          e4.material = t2;
          for (let e5 in t2) {
            let n3 = t2[e5];
            if (n3 && n3.isTexture && n3.source.data instanceof ImageBitmap) {
              let r3 = document.createElement("canvas");
              r3.width = n3.image.width, r3.height = n3.image.height;
              let i3 = r3.getContext("2d");
              i3.scale(1, -1), i3.drawImage(n3.source.data, 0, 0, r3.width, -r3.height);
              let a2 = new CanvasTexture(r3);
              a2.mapping = n3.mapping, a2.wrapS = n3.wrapS, a2.wrapT = n3.wrapT, a2.minFilter = n3.minFilter, a2.magFilter = n3.magFilter, a2.format = n3.format, a2.type = n3.type, a2.anisotropy = n3.anisotropy, a2.colorSpace = n3.colorSpace, a2.generateMipmaps = n3.generateMipmaps, t2[e5] = a2;
            }
          }
          n2.push(e4);
        }
      }), n2.length === 0) return;
      let r2 = {};
      if (t.boundingVolume.region && (r2.region = zt(n2, this.tiles.surface).region), t.boundingVolume.box || t.boundingVolume.sphere) {
        yn.setFromObject(e3, true).getCenter(vn);
        let t2 = 0;
        e3.traverse((e4) => {
          let n3 = e4.geometry;
          if (n3) {
            let r3 = n3.attributes.position;
            for (let n4 = 0, i3 = r3.count; n4 < i3; n4++) {
              let i4 = gn.fromBufferAttribute(r3, n4).applyMatrix4(e4.matrixWorld).distanceToSquared(vn);
              t2 = Math.max(t2, i4);
            }
          }
        }), r2.sphere = [...vn, Math.sqrt(t2)];
      }
      l2.push({
        internal: { isVirtual: true },
        refine: "REPLACE",
        geometricError: t.geometricError * 0.5,
        boundingVolume: r2,
        content: { uri: "./child.image_overlay_tile_split" },
        children: [],
        [bn]: e3
      });
    }), t[Sn] = t.refine, t.refine = "REPLACE", t.children.push(...l2), t.internal.virtualChildCount += l2.length;
  }
  fetchData(e2, t) {
    if (/image_overlay_tile_split/.test(e2)) return new ArrayBuffer();
  }
  addOverlay(e2, t = null) {
    let { tiles: n, overlays: r, overlayInfo: i2 } = this;
    t === null && (t = r.reduce((e3, t2) => Math.max(e3, i2.get(t2).order + 1), 0));
    let a = new AbortController();
    r.push(e2), i2.set(e2, {
      order: t,
      uniforms: {},
      tileInfo: /* @__PURE__ */ new Map(),
      controller: a,
      frame: e2.frame ? e2.frame.clone() : null
    }), n !== null && this._initOverlay(e2);
  }
  setOverlayOrder(e2, t) {
    this.overlays.indexOf(e2) !== -1 && (this.overlayInfo.get(e2).order = t, this._markNeedsUpdate());
  }
  deleteOverlay(e2) {
    let { overlays: t, overlayInfo: n, processQueue: r, processedTiles: i2, tiles: a } = this, o2 = t.indexOf(e2);
    if (o2 !== -1) {
      let { tileInfo: s2, controller: c } = n.get(e2);
      i2.forEach((t2) => {
        if (!s2.has(t2)) return;
        let { meshInfo: n2, range: r2, target: i3 } = s2.get(t2);
        r2 !== null && (a.visibleTiles.has(t2) && e2.setRegionVisible(r2, false), e2.releaseTexture(r2)), i3 && a.resourceTracker.release(t2, i3), s2.delete(t2), n2.clear();
      }), s2.clear(), n.delete(e2), c.abort(), r.removeByFilter((t2) => t2.overlay === e2 && i2.has(t2.tile)), t.splice(o2, 1), i2.forEach((e3) => {
        this._updateLayers(e3);
      }), this._markNeedsUpdate();
    }
  }
  _initOverlay(e2) {
    let { processedTiles: t, tileScenes: n } = this;
    e2.init().then(() => {
      e2.setResolution(this.resolution);
    });
    let r = [];
    t.forEach(async (t2) => {
      let i2 = n.get(t2);
      if (this._initTileOverlayInfo(t2, e2), !i2) return;
      let a = this._initTileSceneOverlayInfo(i2, t2, e2);
      r.push(a), await a, this._updateLayers(t2);
    }), Promise.all(r).then(() => {
      this._markNeedsUpdate();
    });
  }
  _wrapMaterials(e2) {
    e2.traverse((e3) => {
      if (e3.material) {
        let t = Ut(e3.material, e3.material.onBeforeCompile);
        this.meshParams.set(e3, t);
      }
    });
  }
  _initTileOverlayInfo(e2, t = this.overlays) {
    if (Array.isArray(t)) {
      t.forEach((t2) => this._initTileOverlayInfo(e2, t2));
      return;
    }
    let { overlayInfo: n } = this;
    if (n.get(t).tileInfo.has(e2)) return;
    let r = {
      range: null,
      target: null,
      meshInfo: /* @__PURE__ */ new Map(),
      failed: false
    };
    if (n.get(t).tileInfo.set(e2, r), t.isReady && !t.isPlanarProjection) {
      let n2 = e2.boundingVolume.region ?? e2.boundingVolume.cartographicRange;
      if (n2) {
        let [e3, i2, a, o2] = n2, s2 = [
          e3,
          i2,
          a,
          o2
        ];
        s2 = t.projection.clampToBounds(s2), s2 = t.projection.fromCartographicToNormalizedRange(s2), r.range = s2, t.lockTextureSafe(s2);
      }
    }
  }
  async _initTileSceneOverlayInfo(e2, t, n = this.overlays) {
    if (Array.isArray(n)) return Promise.all(n.map((n2) => this._initTileSceneOverlayInfo(e2, t, n2)));
    let { tiles: r, overlayInfo: i2, tileControllers: a } = this, { surface: o2 } = r, { controller: s2, tileInfo: c } = i2.get(n), l2 = a.get(t);
    if (n.isReady || await n.whenReady(), s2.signal.aborted || l2.signal.aborted) return;
    let u = [];
    e2.updateMatrixWorld(true), e2.traverse((e3) => {
      e3.isMesh && u.push(e3);
    });
    let { aspectRatio: f, projection: p } = n, m = c.get(t), h, g, _2;
    if (n.isPlanarProjection) {
      hn.makeScale(1 / f, 1, 1).multiply(n.frame), e2.parent !== null && hn.multiply(r.group.matrixWorldInverse);
      let t2;
      ({ range: h, uvs: g, heightRange: t2 } = Vt2(u, hn)), _2 = !(t2[0] > 1 || t2[1] < 0);
    } else hn.identity(), e2.parent !== null && hn.copy(r.group.matrixWorldInverse), { range: h, uvs: g } = zt(u, o2, hn, p, m.range), _2 = true;
    m.range === null && (m.range = h, n.lockTextureSafe(h)), r.visibleTiles.has(t) && n.setRegionVisible(m.range, true), _2 && n.hasContent(h) && await this._fetchTileOverlayTexture(t, n, m), u.forEach((e3, t2) => {
      let n2 = new Float32Array(g[t2]), r2 = new BufferAttribute(n2, 3);
      m.meshInfo.set(e3, { attribute: r2 });
    });
  }
  async _fetchTileOverlayTexture(e2, t, n) {
    let { tiles: r, overlayInfo: i2, tileControllers: a, processQueue: o2 } = this, { controller: s2 } = i2.get(t), c = a.get(e2), { range: l2 } = n;
    n.target = await o2.add({
      tile: e2,
      overlay: t
    }, async () => {
      if (s2.signal.aborted || c.signal.aborted) return null;
      let e3 = await t.getTexture(l2);
      return s2.signal.aborted || c.signal.aborted ? null : e3;
    }).catch((i3) => (i3.name === "AbortError" || (n.failed = true, r.dispatchEvent({
      type: "load-error",
      tile: e2,
      overlay: t,
      error: i3,
      url: null
    })), null)), n.target && !s2.signal.aborted && !c.signal.aborted && r.resourceTracker.track(e2, n.target, {
      label: "ImageOverlayPlugin",
      bytes: Vt(n.target)
    });
  }
  resetFailedOverlays() {
    let { processedTiles: e2, overlayInfo: t, overlays: n } = this, r = [];
    e2.forEach((e3) => {
      n.forEach((n2) => {
        let { tileInfo: i2 } = t.get(n2), a = i2.get(e3);
        a.failed && (a.failed = false, n2.releaseTexture(a.range), r.push({
          tile: e3,
          overlay: n2,
          info: a
        }));
      });
    }), requestAnimationFrame(() => {
      r.forEach(({ tile: e3, overlay: t2, info: n2 }) => {
        t2.lockTextureSafe(n2.range), this._fetchTileOverlayTexture(e3, t2, n2).then(() => {
          this._updateLayers(e3);
        }).catch((e4) => {
          if (e4.name !== "AbortError") throw e4;
        });
      });
    });
  }
  _updateLayers(e2) {
    let { overlayInfo: t, overlays: n, tileControllers: r, tileScenes: i2, meshParams: a } = this, o2 = r.get(e2);
    o2 && !o2.signal.aborted && i2.get(e2).traverse((r2) => {
      if (!r2.isMesh || !a.has(r2)) return;
      let { geometry: i3, material: o3 } = r2, { layerMaps: s2, layerInfo: c } = a.get(r2);
      s2.value.length = n.length, c.value.length = n.length, n.forEach((n2, a2) => {
        let { meshInfo: l2, target: u } = t.get(n2).tileInfo.get(e2), d2 = l2.get(r2), f = `layer_uv_${a2}`;
        d2 && i3.getAttribute(f) !== d2.attribute && (i3.setAttribute(f, d2.attribute), i3.dispose()), s2.value[a2] = d2 ? u : null, c.value[a2] = n2, o3.defines[`LAYER_${a2}_EXISTS`] = Number(!!d2 && u !== null), o3.defines[`LAYER_${a2}_ALPHA_INVERT`] = Number(n2.alphaInvert), o3.defines[`LAYER_${a2}_ALPHA_MASK`] = Number(n2.alphaMask);
      }), o3.defines.LAYER_COUNT = n.length, o3.needsUpdate = true;
    });
  }
  _markNeedsUpdate() {
    this.needsUpdate === false && (this.needsUpdate = true, this.tiles !== null && this.tiles.dispatchEvent({ type: "needs-update" }));
  }
};
var En = class {
  get isPlanarProjection() {
    return !!this.frame;
  }
  get downloadQueue() {
    return this._downloadQueue;
  }
  set downloadQueue(e2) {
    e2 instanceof l ? console.warn('ImageOverlay: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.') : this._downloadQueue = e2;
  }
  constructor(e2 = {}) {
    let { opacity: t = 1, color: n = 16777215, frame: r = null, preprocessURL: i2 = null, alphaMask: a = false, alphaInvert: o2 = false } = e2;
    this.preprocessURL = i2, this.opacity = t, this.color = new Color(n), this.frame = r === null ? null : r.clone(), this.alphaMask = a, this.alphaInvert = o2, this.downloadQueue = N, this._whenReady = null, this.isReady = false, this.isInitialized = false, this._visibleRegionCounts = /* @__PURE__ */ new Map();
  }
  init() {
    return this.isInitialized || (this.isInitialized = true, this._whenReady = this._init().then(() => this.isReady = true)), this._whenReady;
  }
  whenReady() {
    return this._whenReady;
  }
  _init() {
    return Promise.resolve();
  }
  fetch(e2, t = {}) {
    this.preprocessURL && (e2 = this.preprocessURL(e2));
    let n = { priority: -performance.now() };
    return this.downloadQueue.add(e2, n, () => fetch(e2, t), t.signal);
  }
  getAttributions(e2) {
  }
  hasContent(e2, t = null) {
    return false;
  }
  async getTexture(e2, t = null) {
    return null;
  }
  async lockTexture(e2, t = null) {
    return null;
  }
  lockTextureSafe(e2) {
    let t = this.lockTexture(e2);
    return t instanceof Promise && t.catch((e3) => {
      if (e3.name !== "AbortError") throw e3;
    }), t;
  }
  releaseTexture(e2, t = null) {
  }
  shouldSplit(e2, t = null) {
    return false;
  }
  setResolution(e2) {
  }
  setRegionVisible(e2, t) {
    let { _visibleRegionCounts: n } = this, r = e2.join("_"), i2 = n.get(r);
    if (i2 || (i2 = {
      range: [...e2],
      count: 0
    }, n.set(r, i2)), i2.count += t ? 1 : -1, i2.count < 0) throw Error();
    i2.count === 0 && n.delete(r);
  }
};
var Dn = class extends En {
  get tiling() {
    return this.imageSource.tiling;
  }
  get projection() {
    return this.tiling.projection;
  }
  get aspectRatio() {
    return this.tiling && this.isReady ? this.tiling.aspectRatio : 1;
  }
  get fetchOptions() {
    return this.imageSource.fetchOptions;
  }
  set fetchOptions(e2) {
    this.imageSource.fetchOptions = e2;
  }
  constructor(e2 = {}) {
    let { imageSource: t = null, ...n } = e2;
    super(n), this.imageSource = t, this.regionImageSource = null;
  }
  _init() {
    return this._initImageSource().then(() => {
      this.imageSource.fetchData = (...e2) => this.fetch(...e2), this.regionImageSource = new an(this.imageSource);
    });
  }
  _initImageSource() {
    return this.imageSource.init();
  }
  calculateLevel(e2, t = null) {
    let [n, r, i2, a] = e2, o2 = i2 - n, s2 = a - r;
    t === null && (t = this.regionImageSource.resolution);
    let c = 0, l2 = this.tiling.maxLevel;
    for (; c < l2; c++) {
      let e3 = t / o2, n2 = t / s2, r2 = this.tiling.getLevel(c);
      if (r2 == null) continue;
      let { pixelWidth: i3, pixelHeight: a2 } = r2;
      if (i3 >= e3 || a2 >= n2) break;
    }
    return c;
  }
  hasContent(e2, t = this.calculateLevel(e2)) {
    return this.regionImageSource.hasContent(...e2, t);
  }
  getTexture(e2, t = this.calculateLevel(e2)) {
    return this.regionImageSource.get(...e2, t);
  }
  lockTexture(e2, t = this.calculateLevel(e2)) {
    return this.regionImageSource.lock(...e2, t);
  }
  releaseTexture(e2, t = this.calculateLevel(e2)) {
    this.regionImageSource.release(...e2, t);
  }
  shouldSplit(e2, t = this.calculateLevel(e2)) {
    return this.tiling.maxLevel > t;
  }
  setResolution(e2) {
    this.regionImageSource.resolution = e2;
  }
};
var On = class extends Dn {
  constructor(e2 = {}) {
    super(e2), this.imageSource = new Pt(e2);
  }
};
var kn = class extends Dn {
  constructor(e2) {
    super(e2), this.imageSource = new mn(e2);
  }
};
var An = class extends En {
  get projection() {
    return this.imageSource.projection;
  }
  get aspectRatio() {
    return 2;
  }
  get pointRadius() {
    return this.imageSource.pointRadius;
  }
  set pointRadius(e2) {
    this.imageSource.pointRadius = e2;
  }
  get strokeStyle() {
    return this.imageSource.strokeStyle;
  }
  set strokeStyle(e2) {
    this.imageSource.strokeStyle = e2;
  }
  get strokeWidth() {
    return this.imageSource.strokeWidth;
  }
  set strokeWidth(e2) {
    this.imageSource.strokeWidth = e2;
  }
  get fillStyle() {
    return this.imageSource.fillStyle;
  }
  set fillStyle(e2) {
    this.imageSource.fillStyle = e2;
  }
  get geojson() {
    return this.imageSource.geojson;
  }
  set geojson(e2) {
    this.imageSource.geojson = e2;
  }
  constructor(e2 = {}) {
    super(e2), this.imageSource = new fn(e2), this._redrawQueue = new l(), this._redrawQueue.maxJobs = 4, this._redrawQueue.priorityCallback = () => 0;
  }
  _init() {
    return this.imageSource.init();
  }
  hasContent(e2) {
    return this.imageSource.hasContent(...e2);
  }
  getTexture(e2) {
    return this.imageSource.get(...e2);
  }
  lockTexture(e2) {
    return this.imageSource.lock(...e2);
  }
  releaseTexture(e2) {
    this.imageSource.release(...e2);
  }
  setResolution(e2) {
    this.imageSource.resolution = e2;
  }
  shouldSplit(e2) {
    return true;
  }
  setRegionVisible(e2, t) {
    if (super.setRegionVisible(e2, t), t) {
      let { _redrawQueue: t2 } = this, n = e2.join("_");
      t2.has(n) && t2.flush(n);
    }
  }
  redraw() {
    let { imageSource: e2, _redrawQueue: t, _visibleRegionCounts: n } = this;
    for (let { range: t2 } of n.values()) e2.redraw(...t2);
    e2.forEachItem((r, i2) => {
      let a = i2.join("_");
      !n.has(a) && !t.has(a) && t.add(a, () => {
        e2.redraw(...i2);
      });
    });
  }
};
var jn = class extends Dn {
  constructor(e2 = {}) {
    super(e2), this.imageSource = new pn(e2);
  }
};
var Mn = class extends Dn {
  constructor(e2 = {}) {
    super(e2), this.imageSource = new $t(e2);
  }
};
var Nn = class extends Dn {
  constructor(e2 = {}) {
    super(e2), this.imageSource = new It(e2);
  }
};
var Pn = class extends Dn {
  constructor(e2 = {}) {
    super(e2);
    let { apiToken: n, autoRefreshToken: r, assetId: i2 } = e2;
    this.options = e2, this.assetId = i2, this.auth = new i({
      apiToken: n,
      autoRefreshToken: r
    }), this.auth.authURL = `https://api.cesium.com/v1/assets/${i2}/endpoint`, this._attributions = [], this.externalType = false;
  }
  _initImageSource() {
    return this.auth.refreshToken().then(async (e2) => {
      if (this._attributions = e2.attributions.map((e3) => ({
        value: e3.html,
        type: "html",
        collapsible: e3.collapsible
      })), e2.type !== "IMAGERY") throw Error("CesiumIonOverlay: Only IMAGERY is supported as overlay type.");
      switch (this.externalType = !!e2.externalType, e2.externalType) {
        case "GOOGLE_2D_MAPS": {
          let { url: t, session: n, key: r, tileWidth: i2 } = e2.options, a = `${t}/v1/2dtiles/{z}/{x}/{y}?session=${n}&key=${r}`;
          this.imageSource = new Pt({
            ...this.options,
            url: a,
            tileDimension: i2,
            levels: 22
          });
          break;
        }
        case "BING": {
          let { url: t, mapStyle: n, key: r } = e2.options, i2 = `${t}/REST/v1/Imagery/Metadata/${n}?incl=ImageryProviders&key=${r}&uriScheme=https`, a = (await fetch(i2).then((e3) => e3.json())).resourceSets[0].resources[0];
          this.imageSource = new Ft({
            ...this.options,
            url: a.imageUrl,
            subdomains: a.imageUrlSubdomains,
            tileDimension: a.tileWidth,
            levels: a.zoomMax
          });
          break;
        }
        default:
          this.imageSource = new It({
            ...this.options,
            url: e2.url
          });
      }
      return this.imageSource.fetchData = (...e3) => this.fetch(...e3), this.imageSource.init();
    });
  }
  fetch(e2, t = {}) {
    if (this.externalType) return super.fetch(e2, t);
    this.preprocessURL && (e2 = this.preprocessURL(e2));
    let n = { priority: -performance.now() };
    return this.downloadQueue.add(e2, n, () => this.auth.fetch(e2, t), t.signal);
  }
  getAttributions(e2) {
    e2.push(...this._attributions);
  }
};
var Fn = class extends Dn {
  constructor(t = {}) {
    super(t);
    let { apiToken: n, sessionOptions: r, autoRefreshToken: i2, logoUrl: a } = t;
    this.logoUrl = a, this.auth = new o({
      apiToken: n,
      sessionOptions: r,
      autoRefreshToken: i2
    }), this.imageSource = new Pt(), this.imageSource.fetchData = (...e2) => this.fetch(...e2), this._logoAttribution = {
      value: "",
      type: "image",
      collapsible: false
    };
  }
  _initImageSource() {
    return this.auth.refreshToken().then((e2) => (this.imageSource.tileDimension = e2.tileWidth, this.imageSource.url = "https://tile.googleapis.com/v1/2dtiles/{z}/{x}/{y}", this.imageSource.init()));
  }
  fetch(e2, t = {}) {
    this.preprocessURL && (e2 = this.preprocessURL(e2));
    let n = { priority: -performance.now() };
    return this.downloadQueue.add(e2, n, () => this.auth.fetch(e2, t), t.signal);
  }
  getAttributions(e2) {
    this.logoUrl && (this._logoAttribution.value = this.logoUrl, e2.push(this._logoAttribution));
  }
};
var In = new Vector3();
var Ln = new Triangle();
var H = new Vector3();
var Rn = new Vector3();
var zn = class extends E {
  constructor(e2 = DefaultLoadingManager) {
    super(), this.manager = e2, this.ellipsoid = new Xe(), this.skirtLength = 1e3, this.smoothSkirtNormals = true, this.generateNormals = true, this.solid = false, this.minLat = -Math.PI / 2, this.maxLat = Math.PI / 2, this.minLon = -Math.PI, this.maxLon = Math.PI;
  }
  parse(e2) {
    let { ellipsoid: t, solid: n, skirtLength: r, smoothSkirtNormals: i2, generateNormals: a, minLat: o2, maxLat: s2, minLon: c, maxLon: l2 } = this, { header: u, indices: p, vertexData: m, edgeIndices: h, extensions: _2 } = super.parse(e2), v = new BufferGeometry(), y = new MeshStandardMaterial(), b = new Mesh(v, y);
    b.position.set(...u.center);
    let x2 = "octvertexnormals" in _2, S = x2 || a, C = m.u.length, w2 = [], T = [], E2 = [], D = [], k = 0, j2 = 0;
    for (let e3 = 0; e3 < C; e3++) M(e3, H), N2(H.x, H.y, H.z, Rn), T.push(H.x, H.y), w2.push(...Rn);
    for (let e3 = 0, t2 = p.length; e3 < t2; e3++) E2.push(p[e3]);
    if (S) {
      if (x2) {
        let e3 = _2.octvertexnormals.normals;
        for (let t2 = 0, n2 = e3.length; t2 < n2; t2++) D.push(e3[t2]);
      } else {
        let e3 = new BufferGeometry(), t2 = p.length > 21845 ? new Uint32Array(p) : new Uint16Array(p);
        e3.setIndex(new BufferAttribute(t2, 1, false)), e3.setAttribute("position", new BufferAttribute(new Float32Array(w2), 3, false)), e3.computeVertexNormals();
        let n2 = e3.getAttribute("normal").array;
        _2.octvertexnormals = { normals: n2 };
        for (let e4 = 0, t3 = n2.length; e4 < t3; e4++) D.push(n2[e4]);
      }
    }
    if (v.addGroup(k, p.length, j2), k += p.length, j2++, n) {
      let e3 = w2.length / 3;
      for (let e4 = 0; e4 < C; e4++) M(e4, H), N2(H.x, H.y, H.z, Rn, -r), T.push(H.x, H.y), w2.push(...Rn);
      for (let t2 = p.length - 1; t2 >= 0; t2--) E2.push(p[t2] + e3);
      if (S) {
        let e4 = _2.octvertexnormals.normals;
        for (let t2 = 0, n2 = e4.length; t2 < n2; t2++) D.push(-e4[t2]);
      }
      v.addGroup(k, p.length, j2), k += p.length, j2++;
    }
    if (r > 0) {
      let { westIndices: e3, eastIndices: t2, southIndices: n2, northIndices: r2 } = h, i3, a2 = re(e3);
      i3 = w2.length / 3, T.push(...a2.uv), w2.push(...a2.positions);
      for (let e4 = 0, t3 = a2.indices.length; e4 < t3; e4++) E2.push(a2.indices[e4] + i3);
      let o3 = re(t2);
      i3 = w2.length / 3, T.push(...o3.uv), w2.push(...o3.positions);
      for (let e4 = 0, t3 = o3.indices.length; e4 < t3; e4++) E2.push(o3.indices[e4] + i3);
      let s3 = re(n2);
      i3 = w2.length / 3, T.push(...s3.uv), w2.push(...s3.positions);
      for (let e4 = 0, t3 = s3.indices.length; e4 < t3; e4++) E2.push(s3.indices[e4] + i3);
      let c2 = re(r2);
      i3 = w2.length / 3, T.push(...c2.uv), w2.push(...c2.positions);
      for (let e4 = 0, t3 = c2.indices.length; e4 < t3; e4++) E2.push(c2.indices[e4] + i3);
      S && (D.push(...a2.normals), D.push(...o3.normals), D.push(...s3.normals), D.push(...c2.normals)), v.addGroup(k, p.length, j2), k += p.length, j2++;
    }
    for (let e3 = 0, t2 = w2.length; e3 < t2; e3 += 3) w2[e3 + 0] -= u.center[0], w2[e3 + 1] -= u.center[1], w2[e3 + 2] -= u.center[2];
    let te = w2.length / 3 > 65535 ? new Uint32Array(E2) : new Uint16Array(E2);
    if (v.setIndex(new BufferAttribute(te, 1, false)), v.setAttribute("position", new BufferAttribute(new Float32Array(w2), 3, false)), v.setAttribute("uv", new BufferAttribute(new Float32Array(T), 2, false)), S && v.setAttribute("normal", new BufferAttribute(new Float32Array(D), 3, false)), "watermask" in _2) {
      let { mask: e3, size: t2 } = _2.watermask, n2 = new Uint8Array(2 * t2 * t2);
      for (let t3 = 0, r3 = e3.length; t3 < r3; t3++) {
        let r4 = e3[t3] === 255 ? 0 : 255;
        n2[2 * t3 + 0] = r4, n2[2 * t3 + 1] = r4;
      }
      let r2 = new DataTexture(n2, t2, t2, RGFormat, UnsignedByteType);
      r2.flipY = true, r2.minFilter = LinearMipMapLinearFilter, r2.magFilter = LinearFilter, r2.needsUpdate = true, y.roughnessMap = r2;
    }
    return b.userData.minHeight = u.minHeight, b.userData.maxHeight = u.maxHeight, "metadata" in _2 && (b.userData.metadata = _2.metadata.json), b;
    function M(e3, t2) {
      return t2.x = m.u[e3], t2.y = m.v[e3], t2.z = m.height[e3], t2;
    }
    function N2(e3, n2, r2, i3, a2 = 0) {
      let d2 = MathUtils.lerp(u.minHeight, u.maxHeight, r2), f = MathUtils.lerp(c, l2, e3), p2 = MathUtils.lerp(o2, s2, n2);
      return t.getCartographicToPosition(p2, f, d2 + a2, i3), i3;
    }
    function re(e3) {
      let t2 = [], n2 = [], a2 = [], o3 = [], s3 = [];
      for (let i3 = 0, s4 = e3.length; i3 < s4; i3++) M(e3[i3], H), t2.push(H.x, H.y), a2.push(H.x, H.y), N2(H.x, H.y, H.z, Rn), n2.push(...Rn), N2(H.x, H.y, H.z, Rn, -r), o3.push(...Rn);
      let c2 = e3.length - 1;
      for (let t3 = 0; t3 < c2; t3++) {
        let n3 = t3, r2 = t3 + 1, i3 = t3 + e3.length, a3 = t3 + e3.length + 1;
        s3.push(n3, i3, r2), s3.push(r2, i3, a3);
      }
      let l3 = null;
      if (S) {
        let t3 = (n2.length + o3.length) / 3;
        if (i2) {
          l3 = Array(t3 * 3);
          let n3 = _2.octvertexnormals.normals, r2 = l3.length / 2;
          for (let i3 = 0, a3 = t3 / 2; i3 < a3; i3++) {
            let t4 = e3[i3], a4 = 3 * i3, o4 = n3[3 * t4 + 0], s4 = n3[3 * t4 + 1], c3 = n3[3 * t4 + 2];
            l3[a4 + 0] = o4, l3[a4 + 1] = s4, l3[a4 + 2] = c3, l3[r2 + a4 + 0] = o4, l3[r2 + a4 + 1] = s4, l3[r2 + a4 + 2] = c3;
          }
        } else {
          l3 = [], Ln.a.fromArray(n2, 0), Ln.b.fromArray(o3, 0), Ln.c.fromArray(n2, 3), Ln.getNormal(In);
          for (let e4 = 0; e4 < t3; e4++) l3.push(...In);
        }
      }
      return {
        uv: [...t2, ...a2],
        positions: [...n2, ...o3],
        indices: s3,
        normals: l3
      };
    }
  }
};
var Bn = {};
var Vn = new Vector3();
var Hn = new Vector3();
var Un = new Vector3();
var Wn = new Vector3();
var Gn = new Vector3();
var U = new Vector3();
var Kn = new Vector3();
var W = new Vector2();
var qn = new Vector2();
var Jn = new Vector2();
var Yn = class extends Jt {
  constructor() {
    super(), this.ellipsoid = new Xe(), this.skirtLength = 1e3, this.smoothSkirtNormals = true, this.solid = false, this.minLat = -Math.PI / 2, this.maxLat = Math.PI / 2, this.minLon = -Math.PI, this.maxLon = Math.PI, this.attributeList = [
      "position",
      "normal",
      "uv"
    ];
  }
  clipToQuadrant(e2, t, n) {
    let { solid: r, skirtLength: i2, ellipsoid: a, smoothSkirtNormals: o2 } = this;
    this.clearSplitOperations(), this.addSplitOperation(Xn("x"), !t), this.addSplitOperation(Xn("y"), !n);
    let s2, c, l2 = e2.geometry.groups[0], u = this.getClippedData(e2, l2);
    if (this.adjustVertices(u, e2.position, 0), r) {
      s2 = {
        index: u.index.slice().reverse(),
        attributes: {}
      };
      for (let e3 in u.attributes) s2.attributes[e3] = u.attributes[e3].slice();
      let t2 = s2.attributes.normal;
      if (t2) for (let e3 = 0; e3 < t2.length; e3 += 3) t2[e3 + 0] *= -1, t2[e3 + 1] *= -1, t2[e3 + 2] *= -1;
      this.adjustVertices(s2, e2.position, -i2);
    }
    if (i2 > 0) {
      c = {
        index: [],
        attributes: {
          position: [],
          normal: [],
          uv: []
        }
      };
      let t2 = 0, n2 = {}, r2 = (e3, r3, i3) => {
        let a2 = Qt(...e3, ...i3, ...r3);
        a2 in n2 || (n2[a2] = t2, t2++, c.attributes.position.push(...e3), c.attributes.normal.push(...i3), c.attributes.uv.push(...r3)), c.index.push(n2[a2]);
      }, s3 = u.index, l3 = u.attributes.uv, d3 = u.attributes.position, f2 = u.attributes.normal, p2 = u.index.length / 3;
      for (let t3 = 0; t3 < p2; t3++) {
        let n3 = 3 * t3;
        for (let t4 = 0; t4 < 3; t4++) {
          let c2 = (t4 + 1) % 3, u2 = s3[n3 + t4], p3 = s3[n3 + c2];
          if (W.fromArray(l3, u2 * 2), qn.fromArray(l3, p3 * 2), W.x === qn.x && (W.x === 0 || W.x === 0.5 || W.x === 1) || W.y === qn.y && (W.y === 0 || W.y === 0.5 || W.y === 1)) {
            Hn.fromArray(d3, u2 * 3), Un.fromArray(d3, p3 * 3);
            let t5 = Hn, n4 = Un, s4 = Wn.copy(Hn), c3 = Gn.copy(Un);
            U.copy(s4).add(e2.position), a.getPositionToNormal(U, U), s4.addScaledVector(U, -i2), U.copy(c3).add(e2.position), a.getPositionToNormal(U, U), c3.addScaledVector(U, -i2), o2 && f2 ? (U.fromArray(f2, u2 * 3), Kn.fromArray(f2, p3 * 3)) : (U.subVectors(t5, n4), Kn.subVectors(t5, s4).cross(U).normalize(), U.copy(Kn)), r2(n4, qn, Kn), r2(t5, W, U), r2(s4, W, U), r2(n4, qn, Kn), r2(s4, W, U), r2(c3, qn, Kn);
          }
        }
      }
    }
    let d2 = u.index.length, f = u;
    if (s2) {
      let { index: e3, attributes: t2 } = s2, n2 = f.attributes.position.length / 3;
      for (let t3 = 0, r2 = e3.length; t3 < r2; t3++) f.index.push(e3[t3] + n2);
      for (let e4 in u.attributes) f.attributes[e4].push(...t2[e4]);
    }
    if (c) {
      let { index: e3, attributes: t2 } = c, n2 = f.attributes.position.length / 3;
      for (let t3 = 0, r2 = e3.length; t3 < r2; t3++) f.index.push(e3[t3] + n2);
      for (let e4 in u.attributes) f.attributes[e4].push(...t2[e4]);
    }
    let p = t ? 0 : -0.5, m = n ? 0 : -0.5, h = f.attributes.uv;
    for (let e3 = 0, t2 = h.length; e3 < t2; e3 += 2) h[e3] = (h[e3] + p) * 2, h[e3 + 1] = (h[e3 + 1] + m) * 2;
    let g = this.constructMesh(f.attributes, f.index, e2);
    g.userData.minHeight = e2.userData.minHeight, g.userData.maxHeight = e2.userData.maxHeight;
    let _2 = 0, v = 0;
    return g.geometry.addGroup(v, d2, _2), v += d2, _2++, s2 && (g.geometry.addGroup(v, s2.index.length, _2), v += s2.index.length, _2++), c && (g.geometry.addGroup(v, c.index.length, _2), v += c.index.length, _2++), g;
  }
  adjustVertices(e2, t, n) {
    let { ellipsoid: r, minLat: i2, maxLat: a, minLon: o2, maxLon: s2 } = this, { attributes: c, vertexIsClipped: l2 } = e2, u = c.position, d2 = c.uv, f = u.length / 3;
    for (let e3 = 0; e3 < f; e3++) {
      let c2 = W.fromArray(d2, e3 * 2);
      l2 && l2[e3] && (Math.abs(c2.x - 0.5) < 1e-10 && (c2.x = 0.5), Math.abs(c2.y - 0.5) < 1e-10 && (c2.y = 0.5), W.toArray(d2, e3 * 2));
      let f2 = MathUtils.lerp(i2, a, c2.y), p = MathUtils.lerp(o2, s2, c2.x), m = Vn.fromArray(u, e3 * 3).add(t);
      r.getPositionToCartographic(m, Bn), r.getCartographicToPosition(f2, p, Bn.height + n, m), m.sub(t), m.toArray(u, e3 * 3);
    }
  }
};
function Xn(e2) {
  return (t, n, r, i2, a) => {
    let o2 = t.attributes.uv;
    return W.fromBufferAttribute(o2, n), qn.fromBufferAttribute(o2, r), Jn.fromBufferAttribute(o2, i2), W[e2] * a.x + qn[e2] * a.y + Jn[e2] * a.z - 0.5;
  };
}
var Zn = /* @__PURE__ */ Symbol("TILE_X");
var Qn = /* @__PURE__ */ Symbol("TILE_Y");
var $n = /* @__PURE__ */ Symbol("TILE_LEVEL");
var er = /* @__PURE__ */ Symbol("TILE_AVAILABLE");
var tr = /* @__PURE__ */ Symbol("TILE_SPLIT_SOURCE_SCENE");
var nr = 1e4;
var rr = new Vector3();
function ir(e2, t, n, r) {
  if (e2 && t < e2.length) {
    let i2 = e2[t];
    for (let e3 = 0, t2 = i2.length; e3 < t2; e3++) {
      let { startX: t3, startY: a, endX: o2, endY: s2 } = i2[e3];
      if (n >= t3 && n <= o2 && r >= a && r <= s2) return true;
    }
  }
  return false;
}
function ar(e2) {
  let { available: t = null, maxzoom: n = null } = e2;
  return n === null ? t.length - 1 : n;
}
function or(e2) {
  let { metadataAvailability: t = -1 } = e2;
  return t;
}
function sr(e2, t) {
  let n = e2[$n], r = or(t);
  return n < ar(t) && r !== -1 && n % r === 0;
}
function cr(e2, t, n, r, i2) {
  return i2.tiles[0].replace(/{\s*z\s*}/g, n).replace(/{\s*x\s*}/g, e2).replace(/{\s*y\s*}/g, t).replace(/{\s*version\s*}/g, r);
}
var lr = class {
  constructor(e2 = {}) {
    let { useRecommendedSettings: t = true, skirtLength: n = null, smoothSkirtNormals: r = true, generateNormals: i2 = true, solid: a = false } = e2;
    this.name = "QUANTIZED_MESH_PLUGIN", this.priority = -1e3, this.tiles = null, this.layer = null, this.useRecommendedSettings = t, this.skirtLength = n, this.smoothSkirtNormals = r, this.solid = a, this.generateNormals = i2, this.attribution = null, this.tiling = new mt(), this.projection = new L();
  }
  init(e2) {
    e2.fetchOptions.headers = e2.fetchOptions.headers || {}, e2.fetchOptions.headers.Accept = E.getAcceptHeader(), this.useRecommendedSettings && (e2.errorTarget = 2), this.tiles = e2;
  }
  loadRootTileset() {
    let { tiles: e2 } = this, t = new URL("layer.json", new URL(e2.rootURL, location.href));
    return e2.invokeAllPlugins((e3) => t = e3.preprocessURL ? e3.preprocessURL(t, null) : t), e2.invokeOnePlugin((e3) => e3.fetchData && e3.fetchData(t, this.tiles.fetchOptions)).then((e3) => e3.json()).then((e3) => {
      this.layer = e3;
      let { projection: t2 = "EPSG:4326", extensions: n = [], attribution: r = "", available: i2 = null } = e3, { tiling: o2, tiles: s2, projection: c } = this;
      r && (this.attribution = {
        value: r,
        type: "string",
        collapsible: true
      }), s2.fetchOptions.headers.Accept = E.getAcceptHeader(n), c.setScheme(t2);
      let { tileCountX: l2, tileCountY: u } = c;
      o2.setProjection(c), o2.generateLevels(ar(e3) + 1, l2, u);
      let d2 = [];
      for (let e4 = 0; e4 < l2; e4++) {
        let t3 = this.createChild(0, e4, 0, i2);
        t3 && d2.push(t3);
      }
      let f = {
        asset: { version: "1.1" },
        geometricError: Infinity,
        root: {
          refine: "REPLACE",
          geometricError: Infinity,
          boundingVolume: { region: [
            ...this.tiling.getContentBounds(),
            -1e4,
            nr
          ] },
          children: d2,
          [er]: i2,
          [$n]: -1
        }
      }, p = s2.rootURL;
      return s2.invokeAllPlugins((e4) => p = e4.preprocessURL ? e4.preprocessURL(p, null) : p), s2.preprocessTileset(f, p).then(() => f);
    });
  }
  parseToMesh(e2, t, n, r) {
    let { skirtLength: i2, solid: a, smoothSkirtNormals: o2, generateNormals: s2, tiles: c } = this, l2 = c.ellipsoid, u;
    if (n === "quantized_tile_split") {
      let e3 = new URL(r).searchParams, n2 = e3.get("left") === "true", s3 = e3.get("bottom") === "true", c2 = new Yn();
      c2.ellipsoid.copy(l2), c2.solid = a, c2.smoothSkirtNormals = o2, c2.skirtLength = i2 === null ? t.geometricError : i2;
      let [d3, f2, p2, m] = t.parent.boundingVolume.region;
      c2.minLat = f2, c2.maxLat = m, c2.minLon = d3, c2.maxLon = p2;
      let h = t.parent.engineData.scene || t.parent[tr];
      u = c2.clipToQuadrant(h, n2, s3);
    } else if (n === "terrain") {
      let n2 = new zn(c.manager);
      n2.ellipsoid.copy(l2), n2.solid = a, n2.smoothSkirtNormals = o2, n2.generateNormals = s2, n2.skirtLength = i2 === null ? t.geometricError : i2;
      let [r2, d3, f2, p2] = t.boundingVolume.region;
      n2.minLat = d3, n2.maxLat = p2, n2.minLon = r2, n2.maxLon = f2, u = n2.parse(e2);
    } else return;
    let { minHeight: d2, maxHeight: f, metadata: p } = u.userData;
    return t.boundingVolume.region[4] = d2, t.boundingVolume.region[5] = f, t.engineData.boundingVolume.setRegionData(l2, ...t.boundingVolume.region), p && ("geometricerror" in p && (t.geometricError = p.geometricerror), sr(t, this.layer) && "available" in p && t.children.length === 0 && (t[er] = [...Array(t[$n] + 1).fill(null), ...p.available])), t[tr] = u, this.expandChildren(t), u;
  }
  getAttributions(e2) {
    this.attribution && e2.push(this.attribution);
  }
  createChild(e2, t, n, r) {
    let { tiles: i2, layer: a, tiling: o2, projection: s2 } = this, c = i2.ellipsoid, l2 = r === null && e2 === 0 || ir(r, e2, t, n), u = cr(t, n, e2, 1, a), d2 = [
      ...o2.getTileBounds(t, n, e2),
      -1e4,
      nr
    ], [, f, , p, , m] = d2, h = f > 0 == p > 0 ? Math.min(Math.abs(f), Math.abs(p)) : 0;
    c.getCartographicToPosition(h, 0, m, rr), rr.z = 0;
    let g = s2.tileCountX, _2 = Math.max(...c.radius) * 2 * Math.PI * 0.25 / (65 * g) / 2 ** e2, v = {
      [er]: null,
      [$n]: e2,
      [Zn]: t,
      [Qn]: n,
      refine: "REPLACE",
      geometricError: _2,
      boundingVolume: { region: d2 },
      content: l2 ? { uri: u } : null,
      children: []
    };
    return sr(v, a) || (v[er] = r), v;
  }
  expandChildren(e2) {
    let t = e2[$n], n = e2[Zn], r = e2[Qn], i2 = e2[er];
    if (t >= this.tiling.maxLevel) return;
    let a = false;
    for (let o2 = 0; o2 < 2; o2++) for (let s2 = 0; s2 < 2; s2++) {
      let c = this.createChild(t + 1, 2 * n + o2, 2 * r + s2, i2);
      c.content === null ? (c.content = { uri: `tile.quantized_tile_split?bottom=${s2 === 0}&left=${o2 === 0}` }, c.internal = { isVirtual: true }, e2.internal.virtualChildCount++, e2.children.push(c)) : (e2.children.push(c), a = true);
    }
    a || (e2.children.length -= e2.internal.virtualChildCount, e2.internal.virtualChildCount = 0);
  }
  fetchData(e2, t) {
    if (/quantized_tile_split/.test(e2)) return new ArrayBuffer();
  }
  disposeTile(e2) {
    let { tiles: t, layer: n } = this;
    if (delete e2[tr], sr(e2, n) && (e2[er] = null), er in e2) {
      let { virtualChildCount: n2 } = e2.internal, r = e2.children.length, i2 = r - n2;
      for (let n3 = i2; n3 < r; n3++) t.processNodeQueue.remove(e2.children[n3]);
      e2.children.length = 0, e2.internal.virtualChildCount = 0;
    }
  }
};
var ur = class extends d {
  constructor(e2 = {}) {
    super({
      assetTypeHandler: (e3, t, n) => {
        if (e3 === "TERRAIN" && t.getPluginByName("QUANTIZED_MESH_PLUGIN") === null) t.registerPlugin(new lr({ useRecommendedSettings: this.useRecommendedSettings }));
        else if (e3 === "IMAGERY" && t.getPluginByName("GENERATED_SURFACE_PLUGIN") === null) {
          let e4 = new Nn({ url: t.rootURL });
          t.registerPlugin(new kt({
            projection: "ellipsoid",
            overlay: e4
          }));
        } else console.warn(`CesiumIonAuthPlugin: Cesium Ion asset type "${e3}" unhandled.`);
      },
      ...e2
    });
  }
};
var dr = new Matrix4();
var fr = class {
  constructor() {
    this.name = "UPDATE_ON_CHANGE_PLUGIN", this.tiles = null, this.needsUpdate = false, this.cameraMatrices = /* @__PURE__ */ new Map();
  }
  init(e2) {
    this.tiles = e2, this._needsUpdateCallback = () => {
      this.needsUpdate = true;
    }, this._onCameraAdd = ({ camera: e3 }) => {
      this.needsUpdate = true, this.cameraMatrices.set(e3, new Matrix4());
    }, this._onCameraDelete = ({ camera: e3 }) => {
      this.needsUpdate = true, this.cameraMatrices.delete(e3);
    }, e2.addEventListener("needs-update", this._needsUpdateCallback), e2.addEventListener("add-camera", this._onCameraAdd), e2.addEventListener("delete-camera", this._onCameraDelete), e2.addEventListener("camera-resolution-change", this._needsUpdateCallback), e2.cameras.forEach((e3) => {
      this._onCameraAdd({ camera: e3 });
    });
  }
  doTilesNeedUpdate() {
    let e2 = this.tiles, t = false;
    this.cameraMatrices.forEach((n2, r) => {
      dr.copy(e2.group.matrixWorld).premultiply(r.matrixWorldInverse).premultiply(r.projectionMatrixInverse), t ||= !dr.equals(n2), n2.copy(dr);
    });
    let n = this.needsUpdate;
    return this.needsUpdate = false, n || t;
  }
  preprocessNode() {
    this.needsUpdate = true;
  }
  dispose() {
    let e2 = this.tiles;
    e2.removeEventListener("camera-resolution-change", this._needsUpdateCallback), e2.removeEventListener("needs-update", this._needsUpdateCallback), e2.removeEventListener("add-camera", this._onCameraAdd), e2.removeEventListener("delete-camera", this._onCameraDelete);
  }
};
var pr = new Vector3();
var mr = new Vector3();
var hr = new Matrix4();
function gr(e2, t) {
  if (e2.isInterleavedBufferAttribute || e2.array instanceof t) return e2;
  let n = t === Int8Array || t === Int16Array || t === Int32Array ? -1 : 0, r = new t(e2.count * e2.itemSize), i2 = new BufferAttribute(r, e2.itemSize, true), a = e2.itemSize, o2 = e2.count;
  for (let t2 = 0; t2 < o2; t2++) for (let r2 = 0; r2 < a; r2++) {
    let a2 = MathUtils.clamp(e2.getComponent(t2, r2), n, 1);
    i2.setComponent(t2, r2, a2);
  }
  return i2;
}
function _r(e2, t = Int16Array) {
  let n = e2.geometry, r = n.attributes, i2 = r.position;
  if (i2.isInterleavedBufferAttribute || i2.array instanceof t) return i2;
  let a = new t(i2.count * i2.itemSize), o2 = new BufferAttribute(a, i2.itemSize, false), s2 = i2.itemSize, c = i2.count;
  n.computeBoundingBox();
  let l2 = n.boundingBox, { min: u, max: f } = l2, p = 2 ** (8 * t.BYTES_PER_ELEMENT - 1) - 1, m = -p;
  for (let e3 = 0; e3 < c; e3++) for (let t2 = 0; t2 < s2; t2++) {
    let n2 = t2 === 0 ? "x" : t2 === 1 ? "y" : "z", r2 = u[n2], a2 = f[n2], s3 = MathUtils.mapLinear(i2.getComponent(e3, t2), r2, a2, m, p);
    o2.setComponent(e3, t2, s3);
  }
  mr.set(0.5 * (f.x - u.x) / p, 0.5 * (f.y - u.y) / p, 0.5 * (f.z - u.z) / p), hr.makeTranslation(l2.getCenter(pr)).scale(mr), e2.matrixAutoUpdate && e2.updateMatrix(), e2.matrix.multiply(hr).decompose(e2.position, e2.quaternion, e2.scale), r.position = o2, e2.geometry.boundingBox = null, e2.geometry.boundingSphere = null, e2.updateMatrixWorld(true);
}
var vr = class {
  constructor(e2) {
    this._options = {
      generateNormals: false,
      disableMipmaps: true,
      compressIndex: true,
      compressNormals: false,
      compressUvs: false,
      compressPosition: false,
      uvType: Int8Array,
      normalType: Int8Array,
      positionType: Int16Array,
      ...e2
    }, this.name = "TILES_COMPRESSION_PLUGIN", this.priority = -100;
  }
  processTileModel(e2, t) {
    let { generateNormals: n, disableMipmaps: r, compressIndex: i2, compressUvs: a, compressNormals: o2, compressPosition: s2, uvType: c, normalType: l2, positionType: u } = this._options;
    e2.traverse((e3) => {
      if (e3.material && r) {
        let t2 = e3.material;
        for (let e4 in t2) {
          let n2 = t2[e4];
          n2 && n2.isTexture && n2.generateMipmaps && (n2.generateMipmaps = false, n2.minFilter = LinearFilter);
        }
      }
      if (e3.geometry) {
        let t2 = e3.geometry, r2 = t2.attributes;
        if (a) {
          let { uv: e4, uv1: t3, uv2: n2, uv3: i3 } = r2;
          e4 && (r2.uv = gr(e4, c)), t3 && (r2.uv1 = gr(t3, c)), n2 && (r2.uv2 = gr(n2, c)), i3 && (r2.uv3 = gr(i3, c));
        }
        if (n && !r2.normals && t2.computeVertexNormals(), o2 && r2.normals && (r2.normals = gr(r2.normals, l2)), s2 && _r(e3, u), i2 && t2.index) {
          let e4 = r2.position.count, n2 = t2.index, i3 = e4 > 65535 ? Uint32Array : e4 > 255 ? Uint16Array : Uint8Array;
          if (!(n2.array instanceof i3)) {
            let e5 = new i3(t2.index.count);
            e5.set(n2.array);
            let r3 = new BufferAttribute(e5, 1);
            t2.setIndex(r3);
          }
        }
      }
    });
  }
};
function G(e2, t, n) {
  return e2 && t in e2 ? e2[t] : n;
}
function yr(e2, t) {
  return Array.isArray(e2) ? e2[t] : e2;
}
function br(e2) {
  return e2 !== "BOOLEAN" && e2 !== "STRING" && e2 !== "ENUM";
}
function xr(e2) {
  return /^FLOAT/.test(e2);
}
function Sr(e2) {
  return /^VEC/.test(e2);
}
function Cr(e2) {
  return /^MAT/.test(e2);
}
function wr(e2, t, n, r = null) {
  return Cr(n) || Sr(n) ? r.fromArray(e2, t) : e2[t];
}
function Tr(e2) {
  let { type: t, componentType: n } = e2;
  switch (t) {
    case "SCALAR":
      return n === "INT64" ? 0n : 0;
    case "VEC2":
      return new Vector2();
    case "VEC3":
      return new Vector3();
    case "VEC4":
      return new Vector4();
    case "MAT2":
      return new Matrix2();
    case "MAT3":
      return new Matrix3();
    case "MAT4":
      return new Matrix4();
    case "BOOLEAN":
      return false;
    case "STRING":
      return "";
    case "ENUM":
      return 0;
  }
}
function Er(e2, t) {
  if (t == null) return false;
  switch (e2) {
    case "SCALAR":
      return typeof t == "number" || typeof t == "bigint";
    case "VEC2":
      return t.isVector2;
    case "VEC3":
      return t.isVector3;
    case "VEC4":
      return t.isVector4;
    case "MAT2":
      return t.isMatrix2;
    case "MAT3":
      return t.isMatrix3;
    case "MAT4":
      return t.isMatrix4;
    case "BOOLEAN":
      return typeof t == "boolean";
    case "STRING":
      return typeof t == "string";
    case "ENUM":
      return typeof t == "number" || typeof t == "bigint";
  }
  throw Error("ClassProperty: invalid type.");
}
function Dr(e2, t = null) {
  switch (e2) {
    case "INT8":
      return Int8Array;
    case "INT16":
      return Int16Array;
    case "INT32":
      return Int32Array;
    case "INT64":
      return BigInt64Array;
    case "UINT8":
      return Uint8Array;
    case "UINT16":
      return Uint16Array;
    case "UINT32":
      return Uint32Array;
    case "UINT64":
      return BigUint64Array;
    case "FLOAT32":
      return Float32Array;
    case "FLOAT64":
      return Float64Array;
  }
  switch (t) {
    case "BOOLEAN":
    case "STRING":
      return Uint8Array;
  }
  throw Error("ClassProperty: invalid type.");
}
function Or(e2, t = null) {
  if (e2.array) {
    let n = e2.default;
    t = t && Array.isArray(t) ? t : [], t.length = n === null ? e2.count : n.length;
    for (let r = 0, i2 = t.length; r < i2; r++) t[r] = kr(e2, t[r], n === null ? null : n[r]);
  } else t = kr(e2, t);
  return t;
}
function kr(e2, t = null, n = e2.default) {
  let r = e2.type;
  if (t ||= Tr(e2), n === null) {
    switch (r) {
      case "SCALAR":
        return 0;
      case "VEC2":
        return t.set(0, 0);
      case "VEC3":
        return t.set(0, 0, 0);
      case "VEC4":
        return t.set(0, 0, 0, 0);
      case "MAT2":
      case "MAT3":
      case "MAT4":
        return t.identity();
      case "BOOLEAN":
        return false;
      case "STRING":
      case "ENUM":
        return "";
    }
    throw Error("ClassProperty: invalid type.");
  }
  return Cr(r) || Sr(r) ? t.fromArray(n) : n;
}
function Ar(e2, t) {
  let { noData: n, type: r } = e2;
  if (n === null) return false;
  if (e2.array) {
    if (t.length !== n.length) return false;
    for (let e3 = 0, r2 = t.length; e3 < r2; e3++) if (!i2(t[e3], n[e3])) return false;
    return true;
  }
  return i2(t, n);
  function i2(e3, t2) {
    if (Cr(r)) {
      let n2 = e3.elements;
      for (let e4 = 0, r2 = t2.length; e4 < r2; e4++) if (t2[e4] !== n2[e4]) return false;
      return true;
    }
    if (Sr(r)) {
      for (let n2 = 0, r2 = t2.length; n2 < r2; n2++) if (t2[n2] !== e3.getComponent(n2)) return false;
      return true;
    }
    return t2 === e3;
  }
}
function jr(e2, t) {
  switch (e2) {
    case "INT8":
      return Math.max(t / 127, -1);
    case "INT16":
      return Math.max(t / 32767, -1);
    case "INT32":
      return Math.max(t / 2147483647, -1);
    case "INT64":
      return Math.max(Number(t) / 9223372036854776e3, -1);
    case "UINT8":
      return t / 255;
    case "UINT16":
      return t / 65535;
    case "UINT32":
      return t / 4294967295;
    case "UINT64":
      return Number(t) / 18446744073709552e3;
  }
}
function Mr(e2, t) {
  let { type: n, componentType: r, scale: i2, offset: a, normalized: o2 } = e2;
  if (Array.isArray(t)) for (let e3 = 0, n2 = t.length; e3 < n2; e3++) t[e3] = s2(t[e3], yr(a, e3), yr(i2, e3));
  else t = s2(t, a, i2);
  return t;
  function s2(e3, t2, r2) {
    return e3 = Cr(n) ? l2(e3, t2, r2) : Sr(n) ? c(e3, t2, r2) : u(e3, t2, r2), e3;
  }
  function c(e3, t2, r2) {
    for (let i3 = 0, a2 = Fr(n); i3 < a2; i3++) e3.setComponent(i3, u(e3.getComponent(i3), yr(t2, i3), yr(r2, i3)));
    return e3;
  }
  function l2(e3, t2, n2) {
    let r2 = e3.elements;
    for (let e4 = 0, i3 = r2.length; e4 < i3; e4++) r2[e4] = u(r2[e4], yr(t2, e4), yr(n2, e4));
    return e3;
  }
  function u(e3, t2, n2) {
    return o2 && (e3 = jr(r, e3)), (o2 || xr(r)) && (e3 = e3 * n2 + t2), e3;
  }
}
function Nr(e2, t, n = null) {
  if (e2.array) {
    Array.isArray(t) || (t = Array(e2.count || 0)), t.length = n === null ? e2.count : n;
    for (let n2 = 0, r = t.length; n2 < r; n2++) Er(e2.type, t[n2]) || (t[n2] = Tr(e2));
  } else Er(e2.type, t) || (t = Tr(e2));
  return t;
}
function Pr(e2, t) {
  for (let n in t) n in e2 || delete t[n];
  for (let n in e2) t[n] = Nr(e2[n], t[n]);
}
function Fr(e2) {
  switch (e2) {
    case "ENUM":
    case "SCALAR":
      return 1;
    case "VEC2":
      return 2;
    case "VEC3":
      return 3;
    case "VEC4":
    case "MAT2":
      return 4;
    case "MAT3":
      return 9;
    case "MAT4":
      return 16;
    default:
      return -1;
  }
}
var Ir = class {
  constructor(e2, t, n = null) {
    this.name = t.name || null, this.description = t.description || null, this.type = t.type, this.componentType = t.componentType || null, this.enumType = t.enumType || null, this.array = t.array || false, this.count = t.count || 0, this.normalized = t.normalized || false, this.offset = t.offset || 0, this.scale = G(t, "scale", 1), this.max = G(t, "max", Infinity), this.min = G(t, "min", -Infinity), this.required = t.required || false, this.noData = G(t, "noData", null), this.default = G(t, "default", null), this.semantic = G(t, "semantic", null), this.enumSet = null, this.accessorProperty = n, n && (this.offset = G(n, "offset", this.offset), this.scale = G(n, "scale", this.scale), this.max = G(n, "max", this.max), this.min = G(n, "min", this.min)), t.type === "ENUM" && (this.enumSet = e2[this.enumType], this.componentType === null && (this.componentType = G(this.enumSet, "valueType", "UINT16")));
  }
  shapeToProperty(e2, t = null) {
    return Nr(this, e2, t);
  }
  resolveDefaultElement(e2) {
    return kr(this, e2);
  }
  resolveDefault(e2) {
    return Or(this, e2);
  }
  isNoData(e2) {
    return Ar(this, e2);
  }
  resolveEnumsToStrings(e2) {
    let t = this.enumSet;
    if (this.type === "ENUM") {
      if (Array.isArray(e2)) for (let t2 = 0, r = e2.length; t2 < r; t2++) e2[t2] = n(e2[t2]);
      else e2 = n(e2);
    }
    return e2;
    function n(e3) {
      let n2 = t.values.find((t2) => t2.value === e3);
      return n2 ? n2.name : "";
    }
  }
  adjustValueScaleOffset(e2) {
    return br(this.type) ? Mr(this, e2) : e2;
  }
};
var Lr = class {
  constructor(e2, t = {}, n = {}, r = null) {
    this.definition = e2, this.class = t[e2.class], this.className = e2.class, this.enums = n, this.data = r, this.name = "name" in e2 ? e2.name : null, this.properties = null;
  }
  getPropertyNames() {
    return Object.keys(this.class.properties);
  }
  includesData(e2) {
    return e2 in this.definition.properties;
  }
  dispose() {
  }
  _initProperties(e2 = Ir) {
    let t = {};
    for (let n in this.class.properties) t[n] = new e2(this.enums, this.class.properties[n], this.definition.properties[n]);
    this.properties = t;
  }
};
function Rr(e2, t, n) {
  if (e2.isInterleavedBufferAttribute) {
    let { data: r, offset: i2 } = e2;
    return r.array[t * r.stride + i2 + n];
  }
  return e2.array[t * e2.itemSize + n];
}
var zr = class extends Ir {
  constructor(e2, t, n = null) {
    super(e2, t, n), this.attribute = n?.attribute ?? null;
  }
};
var Br = class extends Lr {
  constructor(...e2) {
    super(...e2), this.isPropertyAttributeAccessor = true, this._initProperties(zr);
  }
  getData(e2, t, n = {}) {
    let r = this.properties;
    Pr(r, n);
    for (let i2 in r) n[i2] = this.getPropertyValue(i2, e2, t, n[i2]);
    return n;
  }
  getPropertyValue(e2, t, n, r = null) {
    let i2 = this.properties[e2];
    if (!i2) throw Error("PropertyAttributeAccessor: Requested class property does not exist.");
    if (!this.definition.properties[e2]) return i2.resolveDefault(r);
    let a = i2.type, o2 = n.getAttribute(i2.attribute.toLowerCase());
    if (t >= o2.count) throw Error("PropertyAttributeAccessor: Requested index is outside the range of the buffer.");
    if (r = i2.shapeToProperty(r), Cr(a)) {
      let e3 = r.elements;
      for (let n2 = 0, r2 = e3.length; n2 < r2; n2++) e3[n2] = Rr(o2, t, n2);
    } else if (Sr(a)) for (let e3 = 0, n2 = Fr(a); e3 < n2; e3++) r.setComponent(e3, Rr(o2, t, e3));
    else if (a === "SCALAR" || a === "ENUM") r = Rr(o2, t, 0);
    else throw Error("StructuredMetadata.PropertyAttributeAccessor: BOOLEAN and STRING types are not supported by property attributes.");
    return r = i2.resolveEnumsToStrings(r), r = i2.isNoData(r) ? i2.resolveDefault(r) : i2.adjustValueScaleOffset(r), r;
  }
};
var Vr = class extends Ir {
  constructor(e2, t, n = null) {
    super(e2, t, n), this.values = n?.values ?? null, this.valueLength = Fr(this.type), this.arrayOffsets = G(n, "arrayOffsets", null), this.stringOffsets = G(n, "stringOffsets", null), this.arrayOffsetType = G(n, "arrayOffsetType", "UINT32"), this.stringOffsetType = G(n, "stringOffsetType", "UINT32");
  }
  getArrayLengthFromId(e2, t) {
    let n = this.count;
    if (this.arrayOffsets !== null) {
      let { arrayOffsets: r, arrayOffsetType: i2 } = this, a = new (Dr(i2))(e2[r]);
      n = a[t + 1] - a[t];
    }
    return n;
  }
  getIndexOffsetFromId(e2, t) {
    let n = t;
    if (this.arrayOffsets) {
      let { arrayOffsets: t2, arrayOffsetType: r } = this;
      n = new (Dr(r))(e2[t2])[n];
    } else this.array && (n *= this.count);
    return n;
  }
};
var Hr = class extends Lr {
  constructor(...e2) {
    super(...e2), this.isPropertyTableAccessor = true, this.count = this.definition.count, this._initProperties(Vr);
  }
  getData(e2, t = {}) {
    let n = this.properties;
    Pr(n, t);
    for (let r in n) t[r] = this.getPropertyValue(r, e2, t[r]);
    return t;
  }
  _readValueAtIndex(e2, t, n, r = null) {
    let i2 = this.properties[e2], { componentType: a, type: o2 } = i2, s2 = this.data, c = s2[i2.values], l2 = new (Dr(a, o2))(c), u = i2.getIndexOffsetFromId(s2, t);
    if (br(o2) || o2 === "ENUM") return wr(l2, (u + n) * i2.valueLength, o2, r);
    if (o2 === "STRING") {
      let e3 = u + n, t2 = 0;
      if (i2.stringOffsets !== null) {
        let { stringOffsets: n2, stringOffsetType: r2 } = i2, a3 = new (Dr(r2))(s2[n2]);
        t2 = a3[e3 + 1] - a3[e3], e3 = a3[e3];
      }
      let a2 = new Uint8Array(l2.buffer, e3, t2);
      r = new TextDecoder().decode(a2);
    } else if (o2 === "BOOLEAN") {
      let e3 = u + n, t2 = Math.floor(e3 / 8), i3 = e3 % 8;
      r = (l2[t2] >> i3 & 1) == 1;
    }
    return r;
  }
  getPropertyValue(e2, t, n = null) {
    if (t >= this.count) throw Error("PropertyTableAccessor: Requested index is outside the range of the table.");
    let r = this.properties[e2];
    if (!r) throw Error("PropertyTableAccessor: Requested property does not exist.");
    if (!this.definition.properties[e2]) return r.resolveDefault(n);
    let i2 = r.array, a = this.data, o2 = r.getArrayLengthFromId(a, t);
    if (n = r.shapeToProperty(n, o2), i2) for (let r2 = 0, i3 = n.length; r2 < i3; r2++) n[r2] = this._readValueAtIndex(e2, t, r2, n[r2]);
    else n = this._readValueAtIndex(e2, t, 0, n);
    return n = r.resolveEnumsToStrings(n), n = r.isNoData(n) ? r.resolveDefault(n) : r.adjustValueScaleOffset(n), n;
  }
};
var Ur = new Box2();
var Wr = class {
  constructor() {
    this._renderer = new WebGLRenderer(), this._target = new WebGLRenderTarget(1, 1), this._texTarget = new WebGLRenderTarget(), this._quad = new FullScreenQuad(new ShaderMaterial({
      blending: CustomBlending,
      blendDst: ZeroFactor,
      blendSrc: OneFactor,
      uniforms: {
        map: { value: null },
        pixel: { value: new Vector2() }
      },
      vertexShader: "\n				void main() {\n\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n				}\n			",
      fragmentShader: "\n				uniform sampler2D map;\n				uniform ivec2 pixel;\n\n				void main() {\n\n					gl_FragColor = texelFetch( map, pixel, 0 );\n\n				}\n			"
    }));
  }
  increaseSizeTo(e2) {
    this._target.setSize(Math.max(this._target.width, e2), 1);
  }
  readDataAsync(e2) {
    let { _renderer: t, _target: n } = this;
    return t.readRenderTargetPixelsAsync(n, 0, 0, e2.length / 4, 1, e2);
  }
  readData(e2) {
    let { _renderer: t, _target: n } = this;
    t.readRenderTargetPixels(n, 0, 0, e2.length / 4, 1, e2);
  }
  renderPixelToTarget(e2, t, n) {
    let { _renderer: r, _target: i2 } = this;
    Ur.min.copy(t), Ur.max.copy(t), Ur.max.x += 1, Ur.max.y += 1, r.initRenderTarget(i2), r.copyTextureToTexture(e2, i2.texture, Ur, n, 0);
  }
};
var Gr = new class {
  constructor() {
    let e2 = null;
    Object.getOwnPropertyNames(Wr.prototype).forEach((t) => {
      t !== "constructor" && (this[t] = (...n) => (e2 ||= new Wr(), e2[t](...n)));
    });
  }
}();
var Kr = new Vector2();
var qr = new Vector2();
var Jr = new Vector2();
function Yr(e2, t) {
  return t === 0 ? e2.getAttribute("uv") : e2.getAttribute(`uv${t}`);
}
function Xr(e2, t, n = [
  ,
  ,
  ,
]) {
  let r = 3 * t, i2 = 3 * t + 1, a = 3 * t + 2;
  return e2.index && (r = e2.index.getX(r), i2 = e2.index.getX(i2), a = e2.index.getX(a)), n[0] = r, n[1] = i2, n[2] = a, n;
}
function Zr(e2, t, n, r, i2) {
  let [a, o2, s2] = r, c = Yr(e2, t);
  Kr.fromBufferAttribute(c, a), qr.fromBufferAttribute(c, o2), Jr.fromBufferAttribute(c, s2), i2.set(0, 0, 0).addScaledVector(Kr, n.x).addScaledVector(qr, n.y).addScaledVector(Jr, n.z);
}
function Qr(e2, t) {
  if (t === RepeatWrapping) return e2 - Math.floor(e2);
  if (t === MirroredRepeatWrapping) {
    let t2 = e2 - 2 * Math.floor(e2 / 2);
    return t2 > 1 ? 2 - t2 : t2;
  }
  return MathUtils.clamp(e2, 0, 1);
}
function $r(e2, t, n) {
  let { width: r, height: i2 } = t.image, a = Math.min(Math.floor(Qr(e2.x, t.wrapS) * r), r - 1), o2 = Math.min(Math.floor(Qr(e2.y, t.wrapT) * i2), i2 - 1);
  return n.set(a, o2), n;
}
var ei = new Vector2();
var ti = new Vector2();
var ni = new Vector2();
var ri = class extends Ir {
  constructor(e2, t, n = null) {
    super(e2, t, n), this.channels = G(n, "channels", [0]), this.index = G(n, "index", null), this.texCoord = G(n, "texCoord", 0), this.valueLength = Math.max(Fr(this.type), 1);
  }
  readDataFromBuffer(e2, t, n = null) {
    let r = this.type;
    if (r === "BOOLEAN" || r === "STRING") throw Error("PropertyTextureAccessor: BOOLEAN and STRING types not supported.");
    return wr(e2, t * this.valueLength, r, n);
  }
};
var ii = class extends Lr {
  constructor(...e2) {
    super(...e2), this.isPropertyTextureAccessor = true, this._asyncRead = false, this._initProperties(ri);
  }
  getData(e2, t, n, r = {}) {
    let i2 = this.properties;
    Pr(i2, r);
    let a = Object.keys(i2), o2 = a.map((e3) => r[e3]);
    return this.getPropertyValuesAtTexel(a, e2, t, n, o2), a.forEach((e3, t2) => r[e3] = o2[t2]), r;
  }
  async getDataAsync(e2, t, n, r = {}) {
    let i2 = this.properties;
    Pr(i2, r);
    let a = Object.keys(i2), o2 = a.map((e3) => r[e3]);
    return await this.getPropertyValuesAtTexelAsync(a, e2, t, n, o2), a.forEach((e3, t2) => r[e3] = o2[t2]), r;
  }
  getPropertyValuesAtTexelAsync(...e2) {
    this._asyncRead = true;
    let t = this.getPropertyValuesAtTexel(...e2);
    return this._asyncRead = false, t;
  }
  getPropertyValuesAtTexel(e2, t, n, r, i2 = []) {
    for (; i2.length < e2.length; ) i2.push(null);
    i2.length = e2.length, Gr.increaseSizeTo(i2.length);
    let a = this.data, o2 = this.definition.properties, s2 = this.properties, c = Xr(r, t);
    for (let t2 = 0, i3 = e2.length; t2 < i3; t2++) {
      let i4 = e2[t2];
      if (!o2[i4]) continue;
      let l3 = s2[i4], u2 = a[l3.index];
      Zr(r, l3.texCoord, n, c, ei), $r(ei, u2, ti), ni.set(t2, 0), Gr.renderPixelToTarget(u2, ti, ni);
    }
    let l2 = new Uint8Array(e2.length * 4);
    return this._asyncRead ? Gr.readDataAsync(l2).then(() => (u.call(this), i2)) : (Gr.readData(l2), u.call(this), i2);
    function u() {
      for (let t2 = 0, n2 = e2.length; t2 < n2; t2++) {
        let n3 = e2[t2], r2 = s2[n3];
        if (!r2) throw Error("PropertyTextureAccessor: Requested property does not exist.");
        if (!o2[n3]) {
          i2[t2] = r2.resolveDefault(i2[t2]);
          continue;
        }
        let a2 = r2.type;
        i2[t2] = Nr(r2, i2[t2]);
        let c2 = r2.valueLength * (r2.count || 1), u2 = r2.channels.map((e3) => l2[4 * t2 + e3]), d2 = new (Dr(r2.componentType, a2))(c2);
        if (new Uint8Array(d2.buffer).set(u2), r2.array) {
          let e3 = i2[t2];
          for (let t3 = 0, n4 = e3.length; t3 < n4; t3++) e3[t3] = r2.readDataFromBuffer(d2, t3, e3[t3]);
        } else i2[t2] = r2.readDataFromBuffer(d2, 0, i2[t2]);
        i2[t2] = r2.resolveEnumsToStrings(i2[t2]), r2.isNoData(i2[t2]) ? i2[t2] = r2.resolveDefault(i2[t2]) : i2[t2] = r2.adjustValueScaleOffset(i2[t2]);
      }
    }
  }
  dispose() {
    this.data.forEach((e2) => {
      e2 && (e2.dispose(), e2.image instanceof ImageBitmap && e2.image.close());
    });
  }
};
var ai = class {
  constructor(e2, t, n, r = null, i2 = null) {
    let { schema: a, propertyTables: o2 = [], propertyTextures: s2 = [], propertyAttributes: c = [] } = e2, { enums: l2, classes: u } = a, d2 = o2.map((e3) => new Hr(e3, u, l2, n)), f = [], p = [];
    r && (r.propertyTextures && (f = r.propertyTextures.map((e3) => new ii(s2[e3], u, l2, t))), r.propertyAttributes && (p = r.propertyAttributes.map((e3) => new Br(c[e3], u, l2)))), this.schema = a, this.tableAccessors = d2, this.textureAccessors = f, this.attributeAccessors = p, this.object = i2, this.textures = t, this.nodeMetadata = r;
  }
  getPropertyTableData(e2, t, n = null) {
    if (Array.isArray(e2) !== Array.isArray(t) || n !== null && Array.isArray(e2) !== Array.isArray(n)) throw Error("StructuralMetadata: Scalar and array inputs cannot be mixed.");
    if (!Array.isArray(e2)) n ||= {}, n = this.tableAccessors[e2].getData(t, n);
    else {
      n ||= [];
      let r = Math.min(e2.length, t.length);
      n.length = r;
      for (let i2 = 0; i2 < r; i2++) {
        let r2 = this.tableAccessors[e2[i2]];
        n[i2] = r2.getData(t[i2], n[i2]);
      }
    }
    return n;
  }
  getPropertyTableInfo(e2 = null) {
    if (e2 === null && (e2 = this.tableAccessors.map((e3, t) => t)), Array.isArray(e2)) return e2.map((e3) => {
      let t = this.tableAccessors[e3];
      return {
        name: t.name,
        className: t.definition.class
      };
    });
    {
      let t = this.tableAccessors[e2];
      return {
        name: t.name,
        className: t.definition.class
      };
    }
  }
  getPropertyTextureData(e2, t, n = []) {
    let r = this.textureAccessors;
    n.length = r.length;
    for (let i2 = 0; i2 < r.length; i2++) {
      let a = r[i2];
      n[i2] = a.getData(e2, t, this.object.geometry, n[i2]);
    }
    return n;
  }
  async getPropertyTextureDataAsync(e2, t, n = []) {
    let r = this.textureAccessors;
    n.length = r.length;
    let i2 = [];
    for (let a = 0; a < r.length; a++) {
      let o2 = r[a].getDataAsync(e2, t, this.object.geometry, n[a]).then((e3) => {
        n[a] = e3;
      });
      i2.push(o2);
    }
    return await Promise.all(i2), n;
  }
  getPropertyTextureInfo() {
    return this.textureAccessors;
  }
  getPropertyAttributeData(e2, t = []) {
    let n = this.attributeAccessors;
    t.length = n.length;
    for (let r = 0; r < n.length; r++) {
      let i2 = n[r];
      t[r] = i2.getData(e2, this.object.geometry, t[r]);
    }
    return t;
  }
  getPropertyAttributeInfo() {
    return this.attributeAccessors.map((e2) => ({
      name: e2.name,
      className: e2.definition.class
    }));
  }
  dispose() {
    this.textureAccessors.forEach((e2) => e2.dispose()), this.tableAccessors.forEach((e2) => e2.dispose()), this.attributeAccessors.forEach((e2) => e2.dispose());
  }
};
var oi = "EXT_structural_metadata";
function si(e2, t = []) {
  let n = e2.json.textures?.length || 0, r = Array(n).fill(null);
  return t.forEach(({ properties: t2 }) => {
    for (let n2 in t2) {
      let { index: i2 } = t2[n2];
      r[i2] === null && (r[i2] = e2.loadTexture(i2));
    }
  }), Promise.all(r);
}
function ci(e2, t = []) {
  let n = e2.json.bufferViews?.length || 0, r = Array(n).fill(null);
  return t.forEach(({ properties: t2 }) => {
    for (let n2 in t2) {
      let { values: i2, arrayOffsets: a, stringOffsets: o2 } = t2[n2];
      r[i2] === null && (r[i2] = e2.getDependency("bufferView", i2)), r[a] === null && (r[a] = e2.getDependency("bufferView", a)), r[o2] === null && (r[o2] = e2.getDependency("bufferView", o2));
    }
  }), Promise.all(r);
}
var li = class {
  constructor(e2) {
    this.parser = e2, this.name = oi;
  }
  async afterRoot({ scene: e2, parser: t }) {
    let n = t.json.extensionsUsed;
    if (!n || !n.includes(oi)) return;
    let r = null, i2 = t.json.extensions[oi];
    if (i2.schemaUri) {
      let { manager: e3, path: n2, requestHeader: a2, crossOrigin: o3 } = t.options, s3 = LoaderUtils.resolveURL(i2.schemaUri, n2), c = new FileLoader(e3);
      c.setCrossOrigin(o3), c.setWithCredentials(o3 === "use-credentials"), c.setResponseType("json"), c.setRequestHeader(a2), r = c.loadAsync(s3).then((e4) => {
        i2 = {
          ...i2,
          schema: e4
        };
      });
    }
    let [a, o2] = await Promise.all([
      si(t, i2.propertyTextures),
      ci(t, i2.propertyTables),
      r
    ]), s2 = new ai(i2, a, o2);
    e2.userData.structuralMetadata = s2, e2.traverse((e3) => {
      if (t.associations.has(e3)) {
        let { meshes: n2, primitives: r2 } = t.associations.get(e3), c = t.json.meshes[n2]?.primitives[r2];
        if (c && c.extensions && c.extensions[oi]) {
          let t2 = c.extensions[oi];
          e3.userData.structuralMetadata = new ai(i2, a, o2, t2, e3);
        } else e3.userData.structuralMetadata = s2;
      }
    });
  }
};
var ui = new Vector2();
var di = new Vector2();
var fi = new Vector2();
function pi(e2) {
  return e2.x > e2.y && e2.x > e2.z ? 0 : e2.y > e2.z ? 1 : 2;
}
var mi = class {
  constructor(e2, t, n) {
    this.geometry = e2, this.textures = t, this.data = n, this._asyncRead = false, this.featureIds = n.featureIds.map((e3) => {
      let { texture: t2, ...n2 } = e3, r = {
        label: null,
        propertyTable: null,
        nullFeatureId: null,
        ...n2
      };
      return t2 && (r.texture = {
        texCoord: 0,
        channels: [0],
        ...t2
      }), r;
    });
  }
  getTextures() {
    return this.textures;
  }
  getFeatureInfo() {
    return this.featureIds;
  }
  getFeaturesAsync(...e2) {
    this._asyncRead = true;
    let t = this.getFeatures(...e2);
    return this._asyncRead = false, t;
  }
  getFeatures(e2, t) {
    let { geometry: n, textures: r, featureIds: i2 } = this, a = Array(i2.length).fill(null), o2 = i2.length;
    Gr.increaseSizeTo(o2);
    let s2 = Xr(n, e2), c = s2[pi(t)];
    for (let e3 = 0, o3 = i2.length; e3 < o3; e3++) {
      let o4 = i2[e3], l3 = "nullFeatureId" in o4 ? o4.nullFeatureId : null;
      if ("texture" in o4) {
        let i3 = r[o4.texture.index];
        Zr(n, o4.texture.texCoord, t, s2, ui), $r(ui, i3, di), fi.set(e3, 0), Gr.renderPixelToTarget(r[o4.texture.index], di, fi);
      } else if ("attribute" in o4) {
        let t2 = n.getAttribute(`_feature_id_${o4.attribute}`).getX(c);
        t2 !== l3 && (a[e3] = t2);
      } else {
        let t2 = c;
        t2 !== l3 && (a[e3] = t2);
      }
    }
    let l2 = new Uint8Array(o2 * 4);
    return this._asyncRead ? Gr.readDataAsync(l2).then(() => (u(), a)) : (Gr.readData(l2), u(), a);
    function u() {
      let e3 = new Uint32Array(1);
      for (let t2 = 0, n2 = i2.length; t2 < n2; t2++) {
        let n3 = i2[t2], r2 = "nullFeatureId" in n3 ? n3.nullFeatureId : null;
        if ("texture" in n3) {
          let { channels: i3 } = n3.texture, o3 = i3.map((e4) => l2[4 * t2 + e4]);
          e3[0] = 0, new Uint8Array(e3.buffer).set(o3);
          let s3 = e3[0];
          s3 !== r2 && (a[t2] = s3);
        }
      }
    }
  }
  dispose() {
    this.textures.forEach((e2) => {
      e2 && (e2.dispose(), e2.image instanceof ImageBitmap && e2.image.close());
    });
  }
};
var hi = "EXT_mesh_features";
function gi(e2, t, n) {
  e2.traverse((e3) => {
    if (t.associations.has(e3)) {
      let { meshes: r, primitives: i2 } = t.associations.get(e3), a = t.json.meshes[r]?.primitives[i2];
      a && a.extensions && a.extensions[hi] && n(e3, a.extensions[hi]);
    }
  });
}
var _i = class {
  constructor(e2) {
    this.parser = e2, this.name = hi;
  }
  async afterRoot({ scene: e2, parser: t }) {
    let n = t.json.extensionsUsed;
    if (!n || !n.includes(hi)) return;
    let r = t.json.textures?.length || 0, i2 = Array(r).fill(null);
    gi(e2, t, (e3, { featureIds: n2 }) => {
      n2.forEach((e4) => {
        if (e4.texture && i2[e4.texture.index] === null) {
          let n3 = e4.texture.index;
          i2[n3] = t.loadTexture(n3);
        }
      });
    });
    let a = await Promise.all(i2);
    gi(e2, t, (e3, t2) => {
      e3.userData.meshFeatures = new mi(e3.geometry, a, t2);
    });
  }
};
var vi = class {
  constructor() {
    this.name = "CESIUM_RTC";
  }
  afterRoot(e2) {
    if (e2.parser.json.extensions && e2.parser.json.extensions.CESIUM_RTC) {
      let { center: t } = e2.parser.json.extensions.CESIUM_RTC;
      t && (e2.scene.position.x += t[0], e2.scene.position.y += t[1], e2.scene.position.z += t[2]);
    }
  }
};
var yi = class {
  constructor(e2) {
    e2 = {
      metadata: true,
      rtc: true,
      plugins: [],
      dracoLoader: null,
      ktxLoader: null,
      meshoptDecoder: null,
      autoDispose: true,
      ...e2
    }, this.tiles = null, this.metadata = e2.metadata, this.rtc = e2.rtc, this.plugins = e2.plugins, this.dracoLoader = e2.dracoLoader, this.ktxLoader = e2.ktxLoader, this.meshoptDecoder = e2.meshoptDecoder, this._gltfRegex = /\.(gltf|glb)$/g, this._dracoRegex = /\.drc$/g, this._loader = null;
  }
  init(e2) {
    let t = new GLTFLoader(e2.manager);
    this.dracoLoader && (t.setDRACOLoader(this.dracoLoader), e2.manager.addHandler(this._dracoRegex, this.dracoLoader)), this.ktxLoader && t.setKTX2Loader(this.ktxLoader), this.meshoptDecoder && t.setMeshoptDecoder(this.meshoptDecoder), this.rtc && t.register(() => new vi()), this.metadata && (t.register(() => new li()), t.register(() => new _i())), this.plugins.forEach((e3) => t.register(e3)), e2.manager.addHandler(this._gltfRegex, t), this.tiles = e2, this._loader = t;
  }
  dispose() {
    this.tiles.manager.removeHandler(this._gltfRegex), this.tiles.manager.removeHandler(this._dracoRegex), this.autoDispose && (this.ktxLoader.dispose(), this.dracoLoader.dispose());
  }
};
var bi = new Sphere();
var xi = class {
  constructor(e2) {
    e2 = {
      up: "+z",
      recenter: true,
      lat: null,
      lon: null,
      height: 0,
      azimuth: 0,
      elevation: 0,
      roll: 0,
      ...e2
    }, this.tiles = null, this.up = e2.up.toLowerCase().replace(/\s+/, ""), this.lat = e2.lat, this.lon = e2.lon, this.height = e2.height, this.azimuth = e2.azimuth, this.elevation = e2.elevation, this.roll = e2.roll, this.recenter = e2.recenter, this._callback = null;
  }
  init(e2) {
    this.tiles = e2, this._callback = () => {
      let { up: t, lat: n, lon: r, height: i2, azimuth: a, elevation: o2, roll: s2, recenter: c } = this;
      if (n !== null && r !== null) this.transformLatLonHeightToOrigin(n, r, i2, a, o2, s2);
      else {
        let { ellipsoid: n2 } = e2, r2 = Math.min(...n2.radius);
        if (e2.getBoundingSphere(bi), bi.center.length() > r2 * 0.5) {
          let e3 = {};
          n2.getPositionToCartographic(bi.center, e3), this.transformLatLonHeightToOrigin(e3.lat, e3.lon, e3.height);
        } else {
          let n3 = e2.group;
          switch (n3.rotation.set(0, 0, 0), t) {
            case "x":
            case "+x":
              n3.rotation.z = Math.PI / 2;
              break;
            case "-x":
              n3.rotation.z = -Math.PI / 2;
              break;
            case "y":
            case "+y":
              break;
            case "-y":
              n3.rotation.z = Math.PI;
              break;
            case "z":
            case "+z":
              n3.rotation.x = -Math.PI / 2;
              break;
            case "-z":
              n3.rotation.x = Math.PI / 2;
          }
          e2.group.position.copy(bi.center).applyEuler(n3.rotation).multiplyScalar(-1);
        }
      }
      c || e2.group.position.setScalar(0), e2.removeEventListener("load-root-tileset", this._callback);
    }, e2.addEventListener("load-root-tileset", this._callback), e2.root && this._callback();
  }
  transformLatLonHeightToOrigin(e2, t, n = 0, r = 0, i2 = 0, a = 0) {
    let { group: o2, ellipsoid: s2 } = this.tiles;
    s2.getObjectFrame(e2, t, n, r, i2, a, o2.matrix, 2), o2.matrix.invert().decompose(o2.position, o2.quaternion, o2.scale), o2.updateMatrixWorld();
  }
  dispose() {
    let { group: e2 } = this.tiles;
    e2.position.setScalar(0), e2.quaternion.identity(), e2.scale.set(1, 1, 1), this.tiles.removeEventListener("load-root-tileset", this._callback);
  }
};
var Si = class {
  set delay(e2) {
    this.deferCallbacks.delay = e2;
  }
  get delay() {
    return this.deferCallbacks.delay;
  }
  set bytesTarget(e2) {
    this.lruCache.minBytesSize = e2;
  }
  get bytesTarget() {
    return this.lruCache.minBytesSize;
  }
  get estimatedGpuBytes() {
    return this.lruCache.cachedBytes;
  }
  constructor(e2 = {}) {
    let { delay: t = 0, bytesTarget: n = 0 } = e2;
    this.name = "UNLOAD_TILES_PLUGIN", this.tiles = null, this.lruCache = new s(), this.deferCallbacks = new Ci(), this.delay = t, this.bytesTarget = n;
  }
  init(e2) {
    this.tiles = e2;
    let { lruCache: t, deferCallbacks: n } = this, r = (n2) => {
      t.resourceTracker.releaseAll(n2);
      let r2 = n2.engineData.scene;
      e2.visibleTiles.has(n2) || e2.invokeOnePlugin((e3) => e3.unloadTileFromGPU && e3.unloadTileFromGPU(r2, n2));
    };
    this._onUpdateBefore = () => {
      t.unloadPriorityCallback = e2.lruCache.unloadPriorityCallback, t.minSize = Infinity, t.maxSize = Infinity, t.maxBytesSize = Infinity, t.unloadPercent = 1, t.autoMarkUnused = false;
    }, this._onVisibilityChangeCallback = ({ tile: i2, visible: a }) => {
      if (a) {
        let a2 = e2.resourceTracker.getBytes(i2, "geometry") + e2.resourceTracker.getBytes(i2, "texture");
        t.add(i2, r), t.resourceTracker.track(i2, i2, {
          label: "gpu",
          bytes: a2 || 1
        }), t.markUsed(i2), e2.markTileUsed(i2), n.cancel(i2);
      } else n.run(i2);
    }, this._onDisposeModel = ({ tile: e3 }) => {
      t.remove(e3), n.cancel(e3);
    }, n.callback = (e3) => {
      t.markUnused(e3), t.scheduleUnload();
    }, e2.forEachLoadedModel((t2, n2) => {
      let r2 = e2.visibleTiles.has(n2);
      this._onVisibilityChangeCallback({
        tile: n2,
        visible: r2
      });
    }), e2.addEventListener("tile-visibility-change", this._onVisibilityChangeCallback), e2.addEventListener("update-before", this._onUpdateBefore), e2.addEventListener("dispose-model", this._onDisposeModel);
  }
  unloadTileFromGPU(e2, t) {
    e2 && e2.traverse((e3) => {
      if (e3.material) {
        let t2 = e3.material;
        t2.dispose();
        for (let e4 in t2) {
          let n = t2[e4];
          n && n.isTexture && n.dispose();
        }
      }
      e3.geometry && e3.geometry.dispose();
    });
  }
  dispose() {
    let { lruCache: e2, tiles: t, deferCallbacks: n } = this;
    t.removeEventListener("tile-visibility-change", this._onVisibilityChangeCallback), t.removeEventListener("update-before", this._onUpdateBefore), t.removeEventListener("dispose-model", this._onDisposeModel), n.cancelAll(), e2.minBytesSize = 0, e2.minSize = 0, e2.maxSize = 0, e2.markAllUnused(), e2.scheduleUnload();
  }
};
var Ci = class {
  constructor(e2 = () => {
  }) {
    this.map = /* @__PURE__ */ new Map(), this.callback = e2, this.delay = 0;
  }
  run(e2) {
    let { map: t, delay: n } = this;
    if (t.has(e2)) throw Error("DeferCallbackManager: Callback already initialized.");
    n === 0 ? this.callback(e2) : t.set(e2, setTimeout(() => {
      this.callback(e2), t.delete(e2);
    }, n));
  }
  cancel(e2) {
    let { map: t } = this;
    t.has(e2) && (clearTimeout(t.get(e2)), t.delete(e2));
  }
  cancelAll() {
    this.map.forEach((e2, t) => {
      this.cancel(t);
    });
  }
};
var wi = /* @__PURE__ */ Symbol("FADE_PARAMS");
function Ti(e2, t) {
  if (e2[wi]) return e2[wi];
  let n = {
    fadeIn: { value: 0 },
    fadeOut: { value: 0 },
    fadeTexture: { value: null }
  };
  return e2[wi] = n, e2.defines = {
    ...e2.defines || {},
    FEATURE_FADE: 0
  }, e2.onBeforeCompile = (e3) => {
    t && t(e3), e3.uniforms = {
      ...e3.uniforms,
      ...n
    }, e3.vertexShader = e3.vertexShader.replace(/void\s+main\(\)\s+{/, (e4) => `
					#ifdef USE_BATCHING_FRAG

					varying float vBatchId;

					#endif

					${e4}

						#ifdef USE_BATCHING_FRAG

						// add 0.5 to the value to avoid floating error that may cause flickering
						vBatchId = getIndirectIndex( gl_DrawID ) + 0.5;

						#endif
				`), e3.fragmentShader = e3.fragmentShader.replace(/void main\(/, (e4) => `
				#if FEATURE_FADE

				// adapted from https://www.shadertoy.com/view/Mlt3z8
				float bayerDither2x2( vec2 v ) {

					return mod( 3.0 * v.y + 2.0 * v.x, 4.0 );

				}

				float bayerDither4x4( vec2 v ) {

					vec2 P1 = mod( v, 2.0 );
					vec2 P2 = floor( 0.5 * mod( v, 4.0 ) );
					return 4.0 * bayerDither2x2( P1 ) + bayerDither2x2( P2 );

				}

				// the USE_BATCHING define is not available in fragment shaders
				#ifdef USE_BATCHING_FRAG

				// functions for reading the fade state of a given batch id
				uniform sampler2D fadeTexture;
				varying float vBatchId;
				vec2 getFadeValues( const in float i ) {

					int size = textureSize( fadeTexture, 0 ).x;
					int j = int( i );
					int x = j % size;
					int y = j / size;
					return texelFetch( fadeTexture, ivec2( x, y ), 0 ).rg;

				}

				#else

				uniform float fadeIn;
				uniform float fadeOut;

				#endif

				#endif

				${e4}
			`).replace(/#include <dithering_fragment>/, (e4) => `

				${e4}

				#if FEATURE_FADE

				#ifdef USE_BATCHING_FRAG

				vec2 fadeValues = getFadeValues( vBatchId );
				float fadeIn = fadeValues.r;
				float fadeOut = fadeValues.g;

				#endif

				float bayerValue = bayerDither4x4( floor( mod( gl_FragCoord.xy, 4.0 ) ) );
				float bayerBins = 16.0;
				float dither = ( 0.5 + bayerValue ) / bayerBins;
				if ( dither >= fadeIn ) {

					discard;

				}

				if ( dither < fadeOut ) {

					discard;

				}

				#endif

			`);
  }, n;
}
var Ei = class {
  constructor() {
    this._fadeParams = /* @__PURE__ */ new WeakMap(), this.fading = 0;
  }
  setFade(e2, t, n) {
    if (!e2) return;
    let r = this._fadeParams;
    e2.traverse((e3) => {
      let i2 = e3.material;
      if (i2 && r.has(i2)) {
        let e4 = r.get(i2);
        e4.fadeIn.value = t, e4.fadeOut.value = n;
        let a = Number(t !== 0 && t !== 1 || n !== 0 && n !== 1);
        i2.defines.FEATURE_FADE !== a && (this.fading += a === 1 ? 1 : -1, i2.defines.FEATURE_FADE = a, i2.needsUpdate = true);
      }
    });
  }
  prepareScene(e2) {
    e2.traverse((e3) => {
      e3.material && this.prepareMaterial(e3.material);
    });
  }
  deleteScene(e2) {
    if (!e2) return;
    this.setFade(e2, 1, 0);
    let t = this._fadeParams;
    e2.traverse((e3) => {
      let n = e3.material;
      n && t.delete(n);
    });
  }
  prepareMaterial(e2) {
    let t = this._fadeParams;
    t.has(e2) || t.set(e2, Ti(e2, e2.onBeforeCompile));
  }
};
var Di = class {
  constructor(e2, t = new MeshBasicMaterial()) {
    this.other = e2, this.material = t, this.visible = true, this.parent = null, this._instanceInfo = [], this._visibilityChanged = true;
    let n = new Proxy(this, {
      get(t2, r) {
        if (r in t2) return t2[r];
        {
          let i2 = e2[r];
          return i2 instanceof Function ? (...e3) => (t2.syncInstances(), i2.call(n, ...e3)) : e2[r];
        }
      },
      set(t2, n2, r) {
        return n2 in t2 ? t2[n2] = r : e2[n2] = r, true;
      },
      deleteProperty(t2, n2) {
        return n2 in t2 ? delete t2[n2] : delete e2[n2];
      }
    });
    return n;
  }
  syncInstances() {
    let e2 = this._instanceInfo, t = this.other._instanceInfo;
    for (; t.length > e2.length; ) {
      let n = e2.length;
      e2.push(new Proxy({ visible: false }, {
        get(e3, r) {
          return r in e3 ? e3[r] : t[n][r];
        },
        set(e3, r, i2) {
          return r in e3 ? e3[r] = i2 : t[n][r] = i2, true;
        }
      }));
    }
  }
};
var Oi = class extends Di {
  constructor(...e2) {
    super(...e2);
    let t = this.material, n = Ti(t, t.onBeforeCompile);
    t.defines.FEATURE_FADE = 1, t.defines.USE_BATCHING_FRAG = 1, t.needsUpdate = true, this.fadeTexture = null, this._fadeParams = n;
  }
  setFadeAt(e2, t, n) {
    this._initFadeTexture(), this.fadeTexture.setValueAt(e2, t * 255, n * 255);
  }
  _initFadeTexture() {
    let e2 = Math.sqrt(this._maxInstanceCount);
    e2 = Math.ceil(e2);
    let t = e2 * e2 * 2, n = this.fadeTexture;
    if (!n || n.image.data.length !== t) {
      let r = new ki(new Uint8Array(t), e2, e2, RGFormat, UnsignedByteType);
      if (n) {
        n.dispose();
        let e3 = n.image.data, t2 = this.fadeTexture.image.data, r2 = Math.min(e3.length, t2.length);
        t2.set(new e3.constructor(e3.buffer, 0, r2));
      }
      this.fadeTexture = r, this._fadeParams.fadeTexture.value = r, r.needsUpdate = true;
    }
  }
  dispose() {
    this.fadeTexture && this.fadeTexture.dispose();
  }
};
var ki = class extends DataTexture {
  setValueAt(e2, ...t) {
    let { data: n, width: r, height: i2 } = this.image, a = Math.floor(n.length / (r * i2)), o2 = false;
    for (let r2 = 0; r2 < a; r2++) {
      let i3 = e2 * a + r2, s2 = n[i3], c = t[r2] || 0;
      s2 !== c && (n[i3] = c, o2 = true);
    }
    o2 && (this.needsUpdate = true);
  }
};
var Ai = new Vector3();
var ji = new Vector3();
var Mi = new Quaternion();
var Ni = new Quaternion();
var Pi = new Vector3();
var Fi = class extends w {
  constructor(e2) {
    super(e2), this.batchedMesh = null, this._fadeMaterialManager = new Ei(), this._prevCameraTransforms = null;
  }
  init(e2) {
    this._prevCameraTransforms = /* @__PURE__ */ new Map(), e2.cameras.forEach((e3) => {
      this._prevCameraTransforms.set(e3, new Matrix4());
    }), super.init(e2), this._onAddCamera = ({ camera: e3 }) => {
      this._prevCameraTransforms.set(e3, new Matrix4());
    }, this._onDeleteCamera = ({ camera: e3 }) => {
      this._prevCameraTransforms.delete(e3);
    }, this._onTileVisibilityChange = ({ tile: e3 }) => {
      this.forEachBatchIds(e3, (e4, t, n) => {
        t.setFadeAt(e4, 0, 0), t.setVisibleAt(e4, false), n.batchedMesh.setVisibleAt(e4, false);
      });
    }, e2.addEventListener("add-camera", this._onAddCamera), e2.addEventListener("delete-camera", this._onDeleteCamera), e2.addEventListener("tile-visibility-change", this._onTileVisibilityChange);
  }
  prepareTileScene(e2) {
    this._fadeMaterialManager.prepareScene(e2);
  }
  releaseTileScene(e2) {
    this._fadeMaterialManager.deleteScene(e2);
  }
  setFadeState(e2, t, n) {
    let r = e2.engineData?.scene;
    r && this._fadeMaterialManager.setFade(r, t, n), this.forEachBatchIds(e2, (e3, r2, i2) => {
      r2.setFadeAt(e3, t, n), r2.setVisibleAt(e3, true), i2.batchedMesh.setVisibleAt(e3, false);
    });
  }
  resetFadeState(e2, t) {
    this._fadeMaterialManager.setFade(e2.engineData?.scene, 0, 0), this.forEachBatchIds(e2, (e3, n, r) => {
      n.setFadeAt(e3, 0, 0), n.setVisibleAt(e3, false), r.batchedMesh.setVisibleAt(e3, t);
    });
  }
  updateCameraState(e2) {
    let { cameras: t } = this.tiles, n = this._prevCameraTransforms, r = true;
    return e2 && t.forEach((e3) => {
      if (!n.has(e3)) return;
      let t2 = e3.matrixWorld, i2 = n.get(e3);
      t2.decompose(ji, Ni, Pi), i2.decompose(Ai, Mi, Pi), r &&= Ni.angleTo(Mi) > 0.25 || ji.distanceTo(Ai) > 0.1;
    }), t.forEach((e3) => {
      n.get(e3).copy(e3.matrixWorld);
    }), r;
  }
  _updateAfter() {
    if (super._updateAfter(), this.batchedMesh) {
      let e2 = this.tiles.getPluginByName("BATCHED_TILES_PLUGIN").batchedMesh.material;
      this.batchedMesh.material.map = e2.map;
    }
  }
  initBatchedMesh() {
    let e2 = this.tiles.getPluginByName("BATCHED_TILES_PLUGIN")?.batchedMesh;
    if (e2) {
      if (this.batchedMesh === null) {
        this._onBatchedMeshDispose = () => {
          this.batchedMesh.dispose(), this.batchedMesh.removeFromParent(), this.batchedMesh = null, e2.removeEventListener("dispose", this._onBatchedMeshDispose);
        };
        let t = e2.material.clone();
        t.onBeforeCompile = e2.material.onBeforeCompile, this.batchedMesh = new Oi(e2, t), this.tiles.group.add(this.batchedMesh);
      }
    } else this.batchedMesh !== null && (this._onBatchedMeshDispose(), this._onBatchedMeshDispose = null);
  }
  dispose() {
    let e2 = this.tiles;
    super.dispose(), this.batchedMesh !== null && this._onBatchedMeshDispose(), e2.removeEventListener("add-camera", this._onAddCamera), e2.removeEventListener("delete-camera", this._onDeleteCamera), e2.removeEventListener("tile-visibility-change", this._onTileVisibilityChange), this._prevCameraTransforms = null;
  }
  forEachBatchIds(e2, t) {
    if (this.initBatchedMesh(), this.batchedMesh) {
      let n = this.tiles.getPluginByName("BATCHED_TILES_PLUGIN"), r = n.getTileBatchIds(e2);
      r && r.forEach((e3) => t(e3, this.batchedMesh, n));
    }
  }
};
var Ii = new Matrix4();
var Li = new Vector3();
var Ri = new Vector3();
var zi = class extends BatchedMesh {
  constructor(...e2) {
    super(...e2), this.resetDistance = 1e4, this._matricesTextureHandle = null, this._lastCameraPos = new Matrix4(), this._forceUpdate = true, this._matrices = [];
  }
  setMatrixAt(e2, t) {
    super.setMatrixAt(e2, t), this._forceUpdate = true;
    let n = this._matrices;
    for (; n.length <= e2; ) n.push(new Matrix4());
    n[e2].copy(t);
  }
  setInstanceCount(...e2) {
    super.setInstanceCount(...e2);
    let t = this._matrices;
    for (; t.length > this.instanceCount; ) t.pop();
  }
  onBeforeRender(e2, t, n, r, i2, a) {
    super.onBeforeRender(e2, t, n, r, i2, a), Li.setFromMatrixPosition(n.matrixWorld), Ri.setFromMatrixPosition(this._lastCameraPos);
    let o2 = this._matricesTexture, s2 = this._modelViewMatricesTexture;
    if (s2 && s2.image.width === o2.image.width && s2.image.height === o2.image.height || (s2 && s2.dispose(), s2 = o2.clone(), s2.source = new Source({
      ...s2.image,
      data: s2.image.data.slice()
    }), this._modelViewMatricesTexture = s2), this._forceUpdate || Li.distanceTo(Ri) > this.resetDistance) {
      let e3 = this._matrices, t2 = s2.image.data;
      for (let r2 = 0; r2 < this.maxInstanceCount; r2++) {
        let i3 = e3[r2];
        i3 ? Ii.copy(i3) : Ii.identity(), Ii.premultiply(this.matrixWorld).premultiply(n.matrixWorldInverse).toArray(t2, r2 * 16);
      }
      s2.needsUpdate = true, this._lastCameraPos.copy(n.matrixWorld), this._forceUpdate = false;
    }
    this._matricesTextureHandle = this._matricesTexture, this._matricesTexture = this._modelViewMatricesTexture, this.matrixWorld.copy(this._lastCameraPos);
  }
  onAfterRender() {
    this.updateMatrixWorld(), this._matricesTexture = this._matricesTextureHandle, this._matricesTextureHandle = null;
  }
  onAfterShadow(e2, t, n, r, i2, a) {
    this.onAfterRender(e2, null, r, i2, a);
  }
  dispose() {
    super.dispose(), this._modelViewMatricesTexture && this._modelViewMatricesTexture.dispose();
  }
};
var K = new Mesh();
var Bi = [];
var Vi = class extends zi {
  constructor(...e2) {
    super(...e2), this.expandPercent = 0.25, this.maxInstanceExpansionSize = Infinity, this._freeGeometryIds = [];
  }
  findFreeId(e2, t, n) {
    let r = !!this.geometry.index, i2 = Math.max(r ? e2.index.count : -1, n), a = Math.max(e2.attributes.position.count, t), o2 = -1, s2 = Infinity, c = this._freeGeometryIds;
    if (c.forEach((e3, t2) => {
      let { reservedIndexCount: n2, reservedVertexCount: r2 } = this.getGeometryRangeAt(e3);
      if (n2 >= i2 && r2 >= a) {
        let e4 = i2 - n2 + (a - r2);
        e4 < s2 && (o2 = t2, s2 = e4);
      }
    }), o2 !== -1) {
      let e3 = c[o2];
      return c.splice(o2, 1), e3;
    }
    return -1;
  }
  addGeometry(e2, t, n) {
    let r = !!this.geometry.index;
    n = Math.max(r ? e2.index.count : -1, n), t = Math.max(e2.attributes.position.count, t);
    let { expandPercent: i2, _freeGeometryIds: a } = this, o2 = this.findFreeId(e2, t, n);
    if (o2 !== -1) this.setGeometryAt(o2, e2);
    else {
      let r2 = () => {
        let e3 = this.unusedVertexCount < t, r3 = this.unusedIndexCount < n;
        return e3 || r3;
      }, s2 = e2.index, c = e2.attributes.position;
      if (t = Math.max(t, c.count), n = Math.max(n, s2 ? s2.count : 0), r2() && (a.forEach((e3) => this.deleteGeometry(e3)), a.length = 0, this.optimize(), r2())) {
        let e3 = this.geometry.index, r3 = this.geometry.attributes.position, a2, o3;
        if (e3) {
          let t2 = Math.ceil(i2 * e3.count);
          a2 = Math.max(t2, n, s2.count) + e3.count;
        } else a2 = Math.max(this.unusedIndexCount, n);
        if (r3) {
          let e4 = Math.ceil(i2 * r3.count);
          o3 = Math.max(e4, t, c.count) + r3.count;
        } else o3 = Math.max(this.unusedVertexCount, t);
        this.setGeometrySize(o3, a2);
      }
      o2 = super.addGeometry(e2, t, n);
    }
    return o2;
  }
  addInstance(e2) {
    if (this.maxInstanceCount === this.instanceCount) {
      let e3 = Math.ceil(this.maxInstanceCount * (1 + this.expandPercent));
      this.setInstanceCount(Math.min(e3, this.maxInstanceExpansionSize));
    }
    return super.addInstance(e2);
  }
  deleteInstance(e2) {
    let t = this.getGeometryIdAt(e2);
    return t !== -1 && this._freeGeometryIds.push(t), super.deleteInstance(e2);
  }
  raycastInstance(e2, t, n) {
    let r = this.geometry, i2 = this.getGeometryIdAt(e2);
    K.material = this.material, K.geometry.index = r.index, K.geometry.attributes = r.attributes;
    let a = this.getGeometryRangeAt(i2);
    K.geometry.setDrawRange(a.start, a.count), K.geometry.boundingBox === null && (K.geometry.boundingBox = new Box3()), K.geometry.boundingSphere === null && (K.geometry.boundingSphere = new Sphere()), this.getMatrixAt(e2, K.matrixWorld).premultiply(this.matrixWorld), this.getBoundingBoxAt(i2, K.geometry.boundingBox), this.getBoundingSphereAt(i2, K.geometry.boundingSphere), K.raycast(t, Bi);
    for (let t2 = 0, r2 = Bi.length; t2 < r2; t2++) {
      let r3 = Bi[t2];
      r3.object = this, r3.batchId = e2, n.push(r3);
    }
    Bi.length = 0;
  }
};
function Hi(e2) {
  return e2.r === 1 && e2.g === 1 && e2.b === 1;
}
function Ui(e2) {
  e2.needsUpdate = true, e2.onBeforeCompile = (e3) => {
    e3.vertexShader = e3.vertexShader.replace("#include <common>", "\n				#include <common>\n				varying float texture_index;\n				").replace("#include <uv_vertex>", "\n				#include <uv_vertex>\n				texture_index = getIndirectIndex( gl_DrawID );\n				"), e3.fragmentShader = e3.fragmentShader.replace("#include <map_pars_fragment>", "\n				#ifdef USE_MAP\n				precision highp sampler2DArray;\n				uniform sampler2DArray map;\n				varying float texture_index;\n				#endif\n				").replace("#include <map_fragment>", "\n				#ifdef USE_MAP\n					diffuseColor *= texture( map, vec3( vMapUv, texture_index ) );\n				#endif\n				");
  };
}
var Wi = new FullScreenQuad(new MeshBasicMaterial());
var Gi = new DataTexture(new Uint8Array([
  255,
  255,
  255,
  255
]), 1, 1);
Gi.needsUpdate = true;
var Ki = new Matrix4();
var qi = class {
  constructor(e2 = {}) {
    if (parseInt(REVISION) < 170) throw Error("BatchedTilesPlugin: Three.js revision 170 or higher required.");
    e2 = {
      instanceCount: 500,
      vertexCount: 750,
      indexCount: 2e3,
      expandPercent: 0.25,
      maxInstanceCount: Infinity,
      discardOriginalContent: true,
      textureSize: null,
      material: null,
      renderer: null,
      ...e2
    }, this.name = "BATCHED_TILES_PLUGIN", this.priority = -1;
    let t = e2.renderer.getContext();
    this.instanceCount = e2.instanceCount, this.vertexCount = e2.vertexCount, this.indexCount = e2.indexCount, this.material = e2.material ? e2.material.clone() : null, this.expandPercent = e2.expandPercent, this.maxInstanceCount = Math.min(e2.maxInstanceCount, t.getParameter(t.MAX_3D_TEXTURE_SIZE)), this.renderer = e2.renderer, this.discardOriginalContent = e2.discardOriginalContent, this.textureSize = e2.textureSize, this.batchedMesh = null, this.arrayTarget = null, this.tiles = null, this._tileToInstanceId = /* @__PURE__ */ new Map();
  }
  init(e2) {
    this.tiles = e2;
  }
  initTextureArray(e2) {
    if (this.arrayTarget !== null || e2.material.map === null) return;
    let { instanceCount: t, renderer: n, textureSize: r, batchedMesh: i2 } = this, a = e2.material.map, o2 = {
      colorSpace: a.colorSpace,
      wrapS: a.wrapS,
      wrapT: a.wrapT,
      wrapR: a.wrapS,
      magFilter: a.magFilter
    }, s2 = new WebGLArrayRenderTarget(r || a.image.width, r || a.image.height, t);
    Object.assign(s2.texture, o2), n.initRenderTarget(s2), i2.material.map = s2.texture, this.arrayTarget = s2, this._tileToInstanceId.forEach((e3) => {
      e3.forEach((e4) => {
        this.assignTextureToLayer(Gi, e4);
      });
    });
  }
  initBatchedMesh(e2) {
    if (this.batchedMesh !== null) return;
    let { instanceCount: t, vertexCount: n, indexCount: r, tiles: i2 } = this, a = this.material ? this.material : new e2.material.constructor(), o2 = new Vi(t, t * n, t * r, a);
    o2.name = "BatchTilesPlugin", o2.frustumCulled = false, i2.group.add(o2), o2.updateMatrixWorld(), Ui(o2.material), this.batchedMesh = o2;
  }
  setTileVisible(e2, t) {
    let n = e2.engineData.scene;
    if (t && this.addSceneToBatchedMesh(n, e2), this._tileToInstanceId.has(e2)) {
      this._tileToInstanceId.get(e2).forEach((e3) => {
        this.batchedMesh.setVisibleAt(e3, t);
      });
      let r = this.tiles;
      return t ? r.visibleTiles.add(e2) : r.visibleTiles.delete(e2), r.dispatchEvent({
        type: "tile-visibility-change",
        scene: n,
        tile: e2,
        visible: t
      }), true;
    }
    return false;
  }
  disposeTile(e2) {
    this.removeSceneFromBatchedMesh(e2);
  }
  unloadTileFromGPU(e2, t) {
    return !this.discardOriginalContent && this._tileToInstanceId.has(t) ? (this.removeSceneFromBatchedMesh(t), true) : false;
  }
  assignTextureToLayer(e2, t) {
    if (!this.arrayTarget) return;
    this.expandArrayTargetIfNeeded();
    let { renderer: n } = this, r = n.getRenderTarget();
    n.setRenderTarget(this.arrayTarget, t), Wi.material.map = e2, Wi.render(n), n.setRenderTarget(r), Wi.material.map = null, e2.dispose();
  }
  expandArrayTargetIfNeeded() {
    let { batchedMesh: e2, arrayTarget: t, renderer: n } = this, r = Math.min(e2.maxInstanceCount, this.maxInstanceCount);
    if (r > t.depth) {
      let i2 = {
        colorSpace: t.texture.colorSpace,
        wrapS: t.texture.wrapS,
        wrapT: t.texture.wrapT,
        generateMipmaps: t.texture.generateMipmaps,
        minFilter: t.texture.minFilter,
        magFilter: t.texture.magFilter
      }, a = new WebGLArrayRenderTarget(t.width, t.height, r);
      Object.assign(a.texture, i2), n.initRenderTarget(a), n.copyTextureToTexture(t.texture, a.texture), t.dispose(), e2.material.map = a.texture, this.arrayTarget = a;
    }
  }
  removeSceneFromBatchedMesh(e2) {
    if (this._tileToInstanceId.has(e2)) {
      let t = this._tileToInstanceId.get(e2);
      this._tileToInstanceId.delete(e2), t.forEach((e3) => {
        this.batchedMesh.deleteInstance(e3);
      });
    }
  }
  addSceneToBatchedMesh(e2, t) {
    if (this._tileToInstanceId.has(t)) return;
    let n = [];
    e2.traverse((e3) => {
      e3.isMesh && n.push(e3);
    });
    let r = true;
    n.forEach((e3) => {
      if (this.batchedMesh && r) {
        let t2 = e3.geometry.attributes, n2 = this.batchedMesh.geometry.attributes;
        for (let e4 in n2) if (!(e4 in t2)) {
          r = false;
          return;
        }
      }
    });
    let i2 = !this.batchedMesh || this.batchedMesh.instanceCount + n.length <= this.maxInstanceCount;
    if (r && i2) {
      e2.updateMatrixWorld(true);
      let r2 = [];
      if (this._tileToInstanceId.set(t, r2), n.forEach((t2) => {
        this.initBatchedMesh(t2), this.initTextureArray(t2);
        let { geometry: n2, material: i3 } = t2, { batchedMesh: a, expandPercent: o2 } = this;
        a.expandPercent = o2;
        let s2 = a.addGeometry(n2, this.vertexCount, this.indexCount), c = a.addInstance(s2);
        r2.push(c), Ki.copy(t2.matrixWorld), e2.parent !== null && Ki.premultiply(this.tiles.group.matrixWorldInverse), a.setMatrixAt(c, Ki), a.setVisibleAt(c, false), Hi(i3.color) || (i3.color.setHSL(Math.random(), 0.5, 0.5), a.setColorAt(c, i3.color));
        let l2 = i3.map;
        l2 ? this.assignTextureToLayer(l2, c) : this.assignTextureToLayer(Gi, c);
      }), this.discardOriginalContent) {
        let { resourceTracker: e3 } = this.tiles, n2 = e3.getBytes(t);
        e3.releaseAll(t), e3.track(t, r2, {
          label: "BatchedTilesPlugin",
          bytes: n2,
          dispose: () => {
            this.removeSceneFromBatchedMesh(t);
          }
        }), t.engineData.scene = null;
      }
    }
  }
  raycastTile(e2, t, n, r) {
    return this._tileToInstanceId.has(e2) ? (this._tileToInstanceId.get(e2).forEach((e3) => {
      this.batchedMesh.raycastInstance(e3, n, r);
    }), true) : false;
  }
  dispose() {
    let { arrayTarget: e2, batchedMesh: t } = this;
    e2 && e2.dispose(), t && (t.material.dispose(), t.geometry.dispose(), t.dispose(), t.removeFromParent());
  }
  getTileBatchIds(e2) {
    return this._tileToInstanceId.get(e2);
  }
};
var Ji = new Sphere();
var Yi = new Vector3();
var Xi = new Matrix4();
var Zi = new Matrix4();
var Qi = new Raycaster();
var $i = new MeshBasicMaterial({ side: DoubleSide });
var ea = new Box3();
var ta = 1e5;
function na(e2, t) {
  return e2.isBufferGeometry ? (e2.boundingSphere === null && e2.computeBoundingSphere(), t.copy(e2.boundingSphere)) : (ea.setFromObject(e2), ea.getBoundingSphere(t), t);
}
var ra = class {
  constructor() {
    this.name = "TILE_FLATTENING_PLUGIN", this.priority = -100, this.tiles = null, this.shapes = /* @__PURE__ */ new Map(), this.positionsMap = /* @__PURE__ */ new Map(), this.positionsUpdated = /* @__PURE__ */ new Set(), this.needsUpdate = false;
  }
  init(e2) {
    this.tiles = e2, this.needsUpdate = true, this._updateBeforeCallback = () => {
      this.needsUpdate &&= (this._updateTiles(), false);
    }, this._disposeModelCallback = ({ tile: e3 }) => {
      this.positionsMap.delete(e3), this.positionsUpdated.delete(e3);
    }, e2.addEventListener("update-before", this._updateBeforeCallback), e2.addEventListener("dispose-model", this._disposeModelCallback);
  }
  setTileActive(e2, t) {
    t && !this.positionsUpdated.has(e2) && this._updateTile(e2);
  }
  _updateTile(e2) {
    let { positionsUpdated: t, positionsMap: n, shapes: r, tiles: i2 } = this;
    t.add(e2);
    let a = e2.engineData.scene;
    if (n.has(e2)) {
      let t2 = n.get(e2);
      a.traverse((e3) => {
        if (e3.geometry) {
          let n2 = t2.get(e3.geometry);
          n2 && (e3.geometry.attributes.position.array.set(n2), e3.geometry.attributes.position.needsUpdate = true);
        }
      });
    } else {
      let t2 = /* @__PURE__ */ new Map();
      n.set(e2, t2), a.traverse((e3) => {
        e3.geometry && t2.set(e3.geometry, e3.geometry.attributes.position.array.slice());
      });
    }
    a.updateMatrixWorld(true), a.traverse((e3) => {
      let { geometry: t2 } = e3;
      t2 && (Xi.copy(e3.matrixWorld), a.parent !== null && Xi.premultiply(i2.group.matrixWorldInverse), Zi.copy(Xi).invert(), na(t2, Ji).applyMatrix4(Xi), r.forEach(({ shape: e4, direction: n2, sphere: r2, thresholdMode: i3, threshold: a2, flattenRange: o2 }) => {
        Yi.subVectors(Ji.center, r2.center), Yi.addScaledVector(n2, -n2.dot(Yi));
        let s2 = (Ji.radius + r2.radius) ** 2;
        if (Yi.lengthSq() > s2) return;
        let { position: c } = t2.attributes, { ray: l2 } = Qi;
        l2.direction.copy(n2).multiplyScalar(-1);
        for (let t3 = 0, r3 = c.count; t3 < r3; t3++) {
          l2.origin.fromBufferAttribute(c, t3).applyMatrix4(Xi).addScaledVector(n2, ta), Qi.far = ta;
          let r4 = Qi.intersectObject(e4)[0];
          if (r4) {
            let e5 = (ta - r4.distance) / a2, n3 = e5 >= 1;
            (!n3 || n3 && i3 === "flatten") && (e5 = Math.min(e5, 1), r4.point.addScaledVector(l2.direction, MathUtils.mapLinear(e5, 0, 1, -o2, 0)), r4.point.applyMatrix4(Zi), c.setXYZ(t3, ...r4.point));
          }
        }
      }));
    }), this.tiles.dispatchEvent({ type: "needs-render" });
  }
  _updateTiles() {
    this.positionsUpdated.clear(), this.tiles.activeTiles.forEach((e2) => this._updateTile(e2));
  }
  hasShape(e2) {
    return this.shapes.has(e2);
  }
  addShape(e2, t = new Vector3(0, 0, -1), n = {}) {
    if (this.hasShape(e2)) throw Error("TileFlatteningPlugin: Shape is already used.");
    typeof n == "number" && (console.warn('TileFlatteningPlugin: "addShape" function signature has changed. Please use an options object, instead.'), n = { threshold: n }), this.needsUpdate = true;
    let r = e2.clone();
    r.updateMatrixWorld(true), r.traverse((e3) => {
      e3.material &&= $i;
    });
    let i2 = na(r, new Sphere());
    this.shapes.set(e2, {
      shape: r,
      direction: t.clone(),
      sphere: i2,
      thresholdMode: "none",
      threshold: Infinity,
      flattenRange: 0,
      ...n
    });
  }
  updateShape(e2) {
    if (!this.hasShape(e2)) throw Error("TileFlatteningPlugin: Shape is not present.");
    let { direction: t, threshold: n, thresholdMode: r, flattenRange: i2 } = this.shapes.get(e2);
    this.deleteShape(e2), this.addShape(e2, t, {
      threshold: n,
      thresholdMode: r,
      flattenRange: i2
    });
  }
  deleteShape(e2) {
    return this.needsUpdate = true, this.shapes.delete(e2);
  }
  clearShapes() {
    this.shapes.size !== 0 && (this.needsUpdate = true, this.shapes.clear());
  }
  dispose() {
    this.tiles.removeEventListener("before-update", this._updateBeforeCallback), this.tiles.removeEventListener("dispose-model", this._disposeModelCallback), this.positionsMap.forEach((e2) => {
      e2.forEach((e3, t) => {
        let { position: n } = t.attributes;
        n.array.set(e3), n.needsUpdate = true;
      });
    });
  }
};
var ia = class {
  constructor(e2 = {}) {
    let { regions: t = [] } = e2;
    this.name = "LOAD_REGION_PLUGIN", this.regions = [], this.tiles = null, t.forEach((e3) => this.addRegion(e3));
  }
  init(e2) {
    this.tiles = e2;
  }
  addRegion(e2) {
    this.regions.indexOf(e2) === -1 && this.regions.push(e2);
  }
  removeRegion(e2) {
    let t = this.regions.indexOf(e2);
    t !== -1 && this.regions.splice(t, 1);
  }
  hasRegion(e2) {
    return this.regions.indexOf(e2) !== -1;
  }
  clearRegions() {
    this.regions = [];
  }
  calculateTileViewError(e2, t) {
    let n = e2.engineData.boundingVolume, { regions: r, tiles: i2 } = this, a = false, o2 = null, s2 = 0, c = Infinity;
    for (let t2 of r) {
      let r2 = t2.intersectsTile(n, e2, i2);
      a ||= r2, r2 && (s2 = Math.max(t2.calculateError(e2, i2), s2), c = Math.min(t2.calculateDistance(n, e2, i2), c)), t2.mask && (o2 ||= r2);
    }
    return t.inView = a && o2 !== false, t.error = s2, t.distance = c, t.inView || o2 !== null;
  }
  dispose() {
    this.regions = [];
  }
};
var aa = class {
  constructor(e2 = {}) {
    let { errorTarget: t = 10, mask: n = false } = e2;
    this.errorTarget = t, this.mask = n;
  }
  intersectsTile(e2, t, n) {
    return false;
  }
  calculateDistance(e2, t, n) {
    return Infinity;
  }
  calculateError(e2, t) {
    return e2.geometricError - this.errorTarget + t.errorTarget;
  }
};
var oa = class extends aa {
  constructor(e2 = {}) {
    let { sphere: t = new Sphere() } = e2;
    super(e2), this.sphere = t.clone();
  }
  intersectsTile(e2) {
    return e2.intersectsSphere(this.sphere);
  }
};
var sa = class extends aa {
  constructor(e2 = {}) {
    let { ray: t = new Ray() } = e2;
    super(e2), this.ray = t.clone();
  }
  intersectsTile(e2) {
    return e2.intersectsRay(this.ray);
  }
};
var ca = class extends aa {
  constructor(e2 = {}) {
    let { obb: t = new St() } = e2;
    super(e2), this.obb = t.clone(), this.obb.update();
  }
  intersectsTile(e2) {
    return e2.intersectsOBB(this.obb);
  }
};
var q = new Vector3();
var la = [
  "x",
  "y",
  "z"
];
var ua = class extends LineSegments {
  constructor(e2, t = 16776960, n = 40) {
    let r = new BufferGeometry(), i2 = [];
    for (let e3 = 0; e3 < 3; e3++) {
      let t2 = la[e3], r2 = la[(e3 + 1) % 3];
      q.set(0, 0, 0);
      for (let e4 = 0; e4 < n; e4++) {
        let a;
        a = 2 * Math.PI * e4 / (n - 1), q[t2] = Math.sin(a), q[r2] = Math.cos(a), i2.push(q.x, q.y, q.z), a = 2 * Math.PI * (e4 + 1) / (n - 1), q[t2] = Math.sin(a), q[r2] = Math.cos(a), i2.push(q.x, q.y, q.z);
      }
    }
    r.setAttribute("position", new BufferAttribute(new Float32Array(i2), 3)), r.computeBoundingSphere(), super(r, new LineBasicMaterial({
      color: t,
      toneMapped: false
    })), this.sphere = e2, this.type = "SphereHelper";
  }
  updateMatrixWorld(e2) {
    let t = this.sphere;
    this.position.copy(t.center), this.scale.setScalar(t.radius), super.updateMatrixWorld(e2);
  }
};
var da = new Vector3();
var fa = new Vector3();
var pa = new Vector3();
var J = new Vector3();
var ma = new Vector3();
var ha = new Vector3(0, 0, 1);
function ga(e2) {
  e2 = e2.toNonIndexed();
  let { groups: t } = e2, { position: n, normal: r } = e2.attributes, i2 = [], a = [];
  for (let e3 of t) {
    let { start: t2, count: o3 } = e3;
    for (let e4 = t2, s2 = t2 + o3; e4 < s2; e4++) J.fromBufferAttribute(n, e4), ma.fromBufferAttribute(r, e4), a.push(...J), i2.push(...ma);
  }
  let o2 = new BufferGeometry();
  return o2.setAttribute("position", new BufferAttribute(new Float32Array(a), 3)), o2.setAttribute("normal", new BufferAttribute(new Float32Array(i2), 3)), o2;
}
function _a(e2, t = 32) {
  let { latStart: n = -Math.PI / 2, latEnd: r = Math.PI / 2, lonStart: i2 = 0, lonEnd: a = 2 * Math.PI, heightStart: o2 = 0, heightEnd: s2 = 0 } = e2, c = new BoxGeometry(1, 1, 1, t, t), { normal: l2, position: d2 } = c.attributes;
  for (let t2 = 0, c2 = d2.count; t2 < c2; t2++) {
    pa.fromBufferAttribute(d2, t2);
    let c3 = MathUtils.mapLinear(pa.x, -0.5, 0.5, n, r), u = MathUtils.mapLinear(pa.y, -0.5, 0.5, i2, a), f = pa.z < 0;
    da.fromBufferAttribute(l2, t2), e2.getCartographicToPosition(c3, u, f ? s2 : o2, pa), d2.setXYZ(t2, pa.x, pa.y, pa.z), e2.getCartographicToNormal(c3, u, fa), da.z === 0 ? (J.crossVectors(ha, fa), J.lengthSq() < 1e-12 && J.set(1, 0, 0), J.normalize(), da.x === 0 ? fa.copy(J).multiplyScalar(Math.sign(da.y)) : fa.crossVectors(fa, J).normalize().multiplyScalar(Math.sign(da.x))) : fa.multiplyScalar(f ? 1 : -1), l2.setXYZ(t2, fa.x, fa.y, fa.z);
  }
  return c;
}
function va(e2, t = 32) {
  let { latStart: n = -Math.PI / 2, latEnd: r = Math.PI / 2, lonStart: i2 = 0, lonEnd: a = 2 * Math.PI, heightStart: o2 = 0, heightEnd: s2 = 0 } = e2, c = [], l2 = (n2, r2, i3, a2, o3, s3) => {
    for (let l3 = 0; l3 < t; l3++) {
      let u2 = l3 / t, d2 = (l3 + 1) / t;
      e2.getCartographicToPosition(MathUtils.lerp(n2, a2, u2), MathUtils.lerp(r2, o3, u2), MathUtils.lerp(i3, s3, u2), J), e2.getCartographicToPosition(MathUtils.lerp(n2, a2, d2), MathUtils.lerp(r2, o3, d2), MathUtils.lerp(i3, s3, d2), ma), c.push(J.x, J.y, J.z, ma.x, ma.y, ma.z);
    }
  };
  for (let e3 of [o2, s2]) l2(n, i2, e3, n, a, e3), l2(r, i2, e3, r, a, e3), l2(n, i2, e3, r, i2, e3), l2(n, a, e3, r, a, e3);
  for (let e3 of [n, r]) for (let t2 of [i2, a]) l2(e3, t2, o2, e3, t2, s2);
  let u = new BufferGeometry();
  return u.setAttribute("position", new BufferAttribute(new Float32Array(c), 3)), u;
}
var ya = class extends LineSegments {
  constructor(e2 = new jt(), t = 16776960) {
    super(), this.ellipsoidRegion = e2, this.material.color.set(t), this.update();
  }
  update() {
    this.geometry.dispose(), this.geometry = va(this.ellipsoidRegion);
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
};
var ba = class extends Mesh {
  constructor(e2 = new jt(), t = 16776960) {
    super(), this.ellipsoidRegion = e2, this.material.color.set(t), this.update();
  }
  update() {
    this.geometry.dispose();
    let e2 = _a(this.ellipsoidRegion), { lonStart: t, lonEnd: n } = this;
    n - t >= 2 * Math.PI ? (e2.groups.splice(2, 2), this.geometry = ga(e2)) : this.geometry = e2;
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
};
var xa = /* @__PURE__ */ Symbol("ORIGINAL_MATERIAL");
var Sa = /* @__PURE__ */ Symbol("HAS_RANDOM_COLOR");
var Ca = /* @__PURE__ */ Symbol("HAS_RANDOM_NODE_COLOR");
var wa = /* @__PURE__ */ Symbol("LOAD_TIME");
var Ta = /* @__PURE__ */ Symbol("PARENT_BOUND_REF_COUNT");
var Ea = new Sphere();
var Da = () => {
};
var Oa = {};
function ka(e2) {
  if (!Oa[e2]) {
    let t = Math.random(), n = 0.5 + Math.random() * 0.5, r = 0.375 + Math.random() * 0.25;
    Oa[e2] = new Color().setHSL(t, n, r);
  }
  return Oa[e2];
}
var Aa = 0;
var ja = 1;
var Ma = 2;
var Na = 3;
var Pa = 4;
var Fa = 5;
var Ia = 6;
var La = 7;
var Ra = 8;
var za = 9;
var Ba = 10;
var Va = 11;
var Ha = Object.freeze({
  NONE: Aa,
  SCREEN_ERROR: ja,
  GEOMETRIC_ERROR: Ma,
  DISTANCE: Na,
  DEPTH: Pa,
  RELATIVE_DEPTH: Fa,
  IS_LEAF: Ia,
  RANDOM_COLOR: La,
  RANDOM_NODE_COLOR: Ra,
  CUSTOM_COLOR: za,
  LOAD_ORDER: Ba,
  INDEXED_COLOR: Va
});
var Ua = class {
  static get ColorModes() {
    return Ha;
  }
  get wireframe() {
    return this._wireframe;
  }
  set wireframe(e2) {
    e2 !== this._wireframe && (this._wireframe = e2, this.materialsNeedUpdate = true);
  }
  get unlit() {
    return this._unlit;
  }
  set unlit(e2) {
    e2 !== this._unlit && (this._unlit = e2, this.materialsNeedUpdate = true);
  }
  get colorMode() {
    return this._colorMode;
  }
  set colorMode(e2) {
    e2 !== this._colorMode && (this._colorMode = e2, this.materialsNeedUpdate = true);
  }
  get boundsColorMode() {
    return this._boundsColorMode;
  }
  set boundsColorMode(e2) {
    e2 !== this._boundsColorMode && (this._boundsColorMode = e2, this.materialsNeedUpdate = true);
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(e2) {
    e2 !== this._enabled && this.tiles !== null && (this._enabled = e2, e2 ? this.init(this.tiles) : this.dispose());
  }
  get displayParentBounds() {
    return this._displayParentBounds;
  }
  set displayParentBounds(e2) {
    this._displayParentBounds !== e2 && (this._displayParentBounds = e2, e2 ? this.tiles.traverse((e3) => {
      e3.traversal && e3.traversal.visible && this._onTileVisibilityChange(e3, true);
    }, null, false) : this.tiles.traverse((e3) => {
      e3.traversal && (e3[Ta] = null, this._onTileVisibilityChange(e3, e3.traversal.visible));
    }, null, false));
  }
  constructor(e2) {
    e2 = {
      displayParentBounds: false,
      displayBoxBounds: false,
      displaySphereBounds: false,
      displayRegionBounds: false,
      colorMode: Aa,
      boundsColorMode: Aa,
      maxDebugDepth: -1,
      maxDebugDistance: -1,
      maxDebugError: -1,
      customColorCallback: null,
      unlit: false,
      wireframe: false,
      enabled: true,
      ...e2
    }, this.name = "DEBUG_TILES_PLUGIN", this.tiles = null, this._colorMode = null, this._boundsColorMode = null, this._unlit = null, this._wireframe = null, this.materialsNeedUpdate = false, this.extremeDebugDepth = -1, this.extremeDebugError = -1, this.boxGroup = null, this.sphereGroup = null, this.regionGroup = null, this._enabled = e2.enabled, this._displayParentBounds = e2.displayParentBounds, this.displayBoxBounds = e2.displayBoxBounds, this.displaySphereBounds = e2.displaySphereBounds, this.displayRegionBounds = e2.displayRegionBounds, this.colorMode = e2.colorMode, this.boundsColorMode = e2.boundsColorMode, this.maxDebugDepth = e2.maxDebugDepth, this.maxDebugDistance = e2.maxDebugDistance, this.maxDebugError = e2.maxDebugError, this.customColorCallback = e2.customColorCallback, this.unlit = e2.unlit, this.wireframe = e2.wireframe, this.getDebugColor = (e3, t) => {
      t.setRGB(e3, e3, e3);
    };
  }
  init(e2) {
    if (this.tiles = e2, !this.enabled) return;
    let t = e2.group;
    this.boxGroup = new Group(), this.boxGroup.name = "DebugTilesRenderer.boxGroup", t.add(this.boxGroup), this.boxGroup.updateMatrixWorld(), this.sphereGroup = new Group(), this.sphereGroup.name = "DebugTilesRenderer.sphereGroup", t.add(this.sphereGroup), this.sphereGroup.updateMatrixWorld(), this.regionGroup = new Group(), this.regionGroup.name = "DebugTilesRenderer.regionGroup", t.add(this.regionGroup), this.regionGroup.updateMatrixWorld(), this._onLoadTilesetCB = () => {
      this._initExtremes();
    }, this._onLoadModelCB = ({ scene: e3, tile: t2 }) => {
      this._onLoadModel(e3, t2);
    }, this._onDisposeModelCB = ({ tile: e3 }) => {
      this._onDisposeModel(e3);
    }, this._onUpdateAfterCB = () => {
      this.update();
    }, this._onTileVisibilityChangeCB = ({ scene: e3, tile: t2, visible: n }) => {
      this._onTileVisibilityChange(t2, n);
    }, e2.addEventListener("load-tileset", this._onLoadTilesetCB), e2.addEventListener("load-model", this._onLoadModelCB), e2.addEventListener("dispose-model", this._onDisposeModelCB), e2.addEventListener("update-after", this._onUpdateAfterCB), e2.addEventListener("tile-visibility-change", this._onTileVisibilityChangeCB), this._initExtremes(), e2.traverse((e3) => {
      e3.engineData.scene && this._onLoadModel(e3.engineData.scene, e3);
    }), e2.visibleTiles.forEach((e3) => {
      this._onTileVisibilityChange(e3, true);
    });
  }
  getTileFromObject3D(e2) {
    let t = null;
    return this.tiles.activeTiles.forEach((n) => {
      if (t) return;
      let r = n.engineData.scene;
      r && r.traverse((r2) => {
        r2 === e2 && (t = n);
      });
    }), t;
  }
  setEmptyTileVisible(e2, t) {
    this._onTileVisibilityChange(e2, t);
  }
  _initExtremes() {
    if (!(this.tiles && this.tiles.root)) return;
    let e2 = -1, t = -1;
    this.tiles.traverse(null, (n, r, i2) => {
      e2 = Math.max(e2, i2), t = Math.max(t, n.geometricError);
    }, false), this.extremeDebugDepth = e2, this.extremeDebugError = t;
  }
  update() {
    let { tiles: e2, colorMode: t, boundsColorMode: n } = this;
    if (!e2.root) return;
    this.materialsNeedUpdate &&= (e2.forEachLoadedModel((e3) => {
      this._updateMaterial(e3);
    }), false), this.boxGroup.visible = this.displayBoxBounds, this.sphereGroup.visible = this.displaySphereBounds, this.regionGroup.visible = this.displayRegionBounds;
    let r = -1;
    r = this.maxDebugDepth === -1 ? this.extremeDebugDepth : this.maxDebugDepth;
    let i2 = -1;
    i2 = this.maxDebugError === -1 ? this.extremeDebugError : this.maxDebugError;
    let a = -1;
    this.maxDebugDistance === -1 ? (e2.getBoundingSphere(Ea), a = Ea.radius) : a = this.maxDebugDistance;
    let { errorTarget: o2, visibleTiles: s2 } = e2, c;
    (t === Ba || n === Ba) && (c = Array.from(s2).sort((e3, t2) => e3[wa] - t2[wa]));
    let l2 = (e3, t2, n2, s3, l3, u2) => {
      switch (e3 !== La && delete n2.material[Sa], e3 !== Ra && delete n2.material[Ca], e3) {
        case Pa: {
          let e4 = t2.internal.depth / r;
          this.getDebugColor(e4, n2.material.color);
          break;
        }
        case Fa: {
          let e4 = t2.internal.depthFromRenderedParent / r;
          this.getDebugColor(e4, n2.material.color);
          break;
        }
        case ja: {
          let e4 = t2.traversal.error / o2;
          e4 > 1 ? n2.material.color.setRGB(1, 0, 0) : this.getDebugColor(e4, n2.material.color);
          break;
        }
        case Ma: {
          let e4 = Math.min(t2.geometricError / i2, 1);
          this.getDebugColor(e4, n2.material.color);
          break;
        }
        case Na: {
          let e4 = Math.min(t2.traversal.distanceFromCamera / a, 1);
          this.getDebugColor(e4, n2.material.color);
          break;
        }
        case Ia:
          !t2.children || t2.children.length === 0 ? this.getDebugColor(1, n2.material.color) : this.getDebugColor(0, n2.material.color);
          break;
        case Ra:
          n2.material[Ca] || (n2.material.color.setHSL(s3, l3, u2), n2.material[Ca] = true);
          break;
        case La:
          n2.material[Sa] || (n2.material.color.setHSL(s3, l3, u2), n2.material[Sa] = true);
          break;
        case za:
          this.customColorCallback ? this.customColorCallback(t2, n2) : console.warn("DebugTilesRenderer: customColorCallback not defined");
          break;
        case Ba: {
          let e4 = c.indexOf(t2);
          this.getDebugColor(e4 / (c.length - 1), n2.material.color);
          break;
        }
        case Va:
          n2.material.color.copy(ka(t2.internal.depth)), delete n2.material[Sa], delete n2.material[Ca];
      }
    };
    s2.forEach((e3) => {
      let n2 = e3.engineData.scene, r2, i3, a2;
      t === La && (r2 = Math.random(), i3 = 0.5 + Math.random() * 0.5, a2 = 0.375 + Math.random() * 0.25), n2.traverse((n3) => {
        t === Ra && (r2 = Math.random(), i3 = 0.5 + Math.random() * 0.5, a2 = 0.375 + Math.random() * 0.25), n3.material && l2(t, e3, n3, r2, i3, a2);
      });
    });
    let u = n === Aa ? Va : n, d2 = [
      this.boxGroup,
      this.sphereGroup,
      this.regionGroup
    ];
    for (let e3 of d2) for (let t2 of e3.children) {
      let e4 = t2.userData.tile, n2, r2, i3;
      u === La && (n2 = Math.random(), r2 = 0.5 + Math.random() * 0.5, i3 = 0.375 + Math.random() * 0.25), t2.traverse((t3) => {
        u === Ra && (n2 = Math.random(), r2 = 0.5 + Math.random() * 0.5, i3 = 0.375 + Math.random() * 0.25), t3.material && l2(u, e4, t3, n2, r2, i3);
      });
    }
  }
  _onTileVisibilityChange(e2, t) {
    this.displayParentBounds ? fe(e2, (n) => {
      n[Ta] ?? (n[Ta] = 0), t ? n[Ta]++ : n[Ta] > 0 && n[Ta]--;
      let r = n === e2 && t || this.displayParentBounds && n[Ta] > 0;
      this._updateBoundHelper(n, r);
    }) : this._updateBoundHelper(e2, t);
  }
  _createBoundHelper(e2) {
    let t = this.tiles, n = e2.engineData, { sphere: r, obb: i2, region: a } = n.boundingVolume;
    if (i2) {
      let r2 = new Group();
      r2.name = "DebugTilesRenderer.boxHelperGroup", r2.matrix.copy(i2.transform), r2.matrixAutoUpdate = false, r2.userData.tile = e2, n.boxHelperGroup = r2;
      let a2 = new Box3Helper(i2.box, ka(e2.internal.depth));
      a2.raycast = Da, r2.add(a2);
      let o2 = new Mesh(new BoxGeometry(), new MeshBasicMaterial({
        color: ka(e2.internal.depth),
        transparent: true,
        depthWrite: false,
        opacity: 0.05,
        side: DoubleSide
      }));
      i2.box.getSize(o2.scale), o2.raycast = Da, r2.add(o2), t.visibleTiles.has(e2) && this.displayBoxBounds && (this.boxGroup.add(r2), r2.updateMatrixWorld(true));
    }
    if (r) {
      let i3 = new ua(r, ka(e2.internal.depth));
      i3.raycast = Da, i3.userData.tile = e2;
      let a2 = new Mesh(new SphereGeometry(1), new MeshBasicMaterial({
        color: ka(e2.internal.depth),
        transparent: true,
        depthWrite: false,
        opacity: 0.05,
        side: DoubleSide
      }));
      a2.raycast = Da, i3.add(a2), n.sphereHelper = i3, t.visibleTiles.has(e2) && this.displaySphereBounds && (this.sphereGroup.add(i3), i3.updateMatrixWorld(true));
    }
    if (a) {
      let r2 = new ya(a, ka(e2.internal.depth));
      r2.raycast = Da, r2.userData.tile = e2;
      let i3 = new ba(a, ka(e2.internal.depth));
      i3.material.transparent = true, i3.material.depthWrite = false, i3.material.opacity = 0.05, i3.material.side = DoubleSide, i3.raycast = Da, r2.add(i3);
      let o2 = new Sphere();
      a.getBoundingSphere(o2), r2.position.copy(o2.center), o2.center.multiplyScalar(-1), r2.geometry.translate(...o2.center), i3.geometry.translate(...o2.center), n.regionHelper = r2, t.visibleTiles.has(e2) && this.displayRegionBounds && (this.regionGroup.add(r2), r2.updateMatrixWorld(true));
    }
  }
  _updateHelperMaterials(e2, t) {
    t.traverse((t2) => {
      let { material: n } = t2;
      if (!n) return;
      n.opacity = e2.traversal.visible || !this.displayParentBounds ? t2.isMesh ? 0.05 : 1 : t2.isMesh ? 0.01 : 0.2;
      let r = n.transparent;
      n.transparent = n.opacity < 1, n.transparent !== r && (n.needsUpdate = true);
    });
  }
  _updateBoundHelper(e2, t) {
    let n = e2.engineData;
    if (!n) return;
    let r = this.sphereGroup, i2 = this.boxGroup, a = this.regionGroup;
    t && n.boxHelperGroup == null && n.sphereHelper == null && n.regionHelper == null && this._createBoundHelper(e2);
    let o2 = n.boxHelperGroup, s2 = n.sphereHelper, c = n.regionHelper;
    t ? (o2 && (i2.add(o2), o2.updateMatrixWorld(true), this._updateHelperMaterials(e2, o2)), s2 && (r.add(s2), s2.updateMatrixWorld(true), this._updateHelperMaterials(e2, s2)), c && (a.add(c), c.updateMatrixWorld(true), this._updateHelperMaterials(e2, c))) : (o2 && i2.remove(o2), s2 && r.remove(s2), c && a.remove(c));
  }
  _updateMaterial(e2) {
    let { colorMode: t, unlit: n, wireframe: r } = this;
    e2.traverse((e3) => {
      if (!e3.material) return;
      let i2 = e3.material, a = e3[xa];
      if (i2 !== a && i2.dispose(), t !== Aa || n) {
        if (e3.isPoints) {
          let t2 = new PointsMaterial();
          t2.size = a.size, t2.sizeAttenuation = a.sizeAttenuation, e3.material = t2;
        } else n ? e3.material = new MeshBasicMaterial({ wireframe: r }) : (e3.material = new MeshStandardMaterial({ wireframe: r }), e3.material.flatShading = true);
        t === Aa && (e3.material.map = a.map, e3.material.color.set(a.color));
      } else e3.material = a;
    });
  }
  _onLoadModel(e2, t) {
    t[wa] = performance.now(), e2.traverse((e3) => {
      let t2 = e3.material;
      t2 && (e3[xa] = t2);
    }), this._updateMaterial(e2);
  }
  _onDisposeModel(e2) {
    let t = e2.engineData;
    t?.boxHelperGroup && (t.boxHelperGroup.traverse((e3) => {
      e3.geometry && (e3.geometry.dispose(), e3.material.dispose());
    }), delete t.boxHelperGroup), t?.sphereHelper && (t.sphereHelper.traverse((e3) => {
      e3.geometry && (e3.geometry.dispose(), e3.material.dispose());
    }), delete t.sphereHelper), t?.regionHelper && (t.regionHelper.traverse((e3) => {
      e3.geometry && (e3.geometry.dispose(), e3.material.dispose());
    }), delete t.regionHelper);
  }
  dispose() {
    let e2 = this.tiles;
    e2.removeEventListener("load-tileset", this._onLoadTilesetCB), e2.removeEventListener("load-model", this._onLoadModelCB), e2.removeEventListener("dispose-model", this._onDisposeModelCB), e2.removeEventListener("update-after", this._onUpdateAfterCB), e2.removeEventListener("tile-visibility-change", this._onTileVisibilityChangeCB), this.colorMode = Aa, this.boundsColorMode = Aa, this.unlit = false, e2.forEachLoadedModel((e3) => {
      this._updateMaterial(e3);
    }), e2.traverse((e3) => {
      this._onDisposeModel(e3);
    }, null, false), this.boxGroup?.removeFromParent(), this.sphereGroup?.removeFromParent(), this.regionGroup?.removeFromParent();
  }
};
var Wa = 0;
var Ga = 1;
var Ka = 2;
var qa = 3;
var Ja = 150;
function Ya(e2, t) {
  return +e2 | t * 2;
}
function Xa(e2, t, n) {
  return `${e2}_${t}_${n}`;
}
var Za = class {
  constructor() {
    this.parent = null, this.x = 0, this.y = 0, this.level = 0, this.children = [
      ,
      ,
      ,
      ,
    ].fill(null), this.childCount = 0, this.loadingState = Wa, this.loadPromise = null, this.visible = false, this.target = 0, this.prefetch = 0, this.loadTimer = 0, this.hideTimer = 0, this.used = false, this.hasUsedChildren = false, this.settled = false, this.ready = false, this.subtreeExclusive = false, this.exclusive = false, this._key = null, this._index = null;
  }
  getKey() {
    return this._key === null && (this._key = `${this.x}_${this.y}_${this.level}`), this._key;
  }
  getIndex() {
    return this._index === null && (this._index = Ya(this.x % 2, this.y % 2)), this._index;
  }
  addChild(e2) {
    let t = e2.getIndex();
    if (this.children[t] || e2.x >> 1 !== this.x || e2.y >> 1 !== this.y || e2.level - 1 !== this.level) throw Error();
    e2.parent = this, this.children[t] = e2, this.childCount++;
  }
  remove() {
    if (this.childCount > 0) throw Error();
    this.parent.childCount--, this.parent.children[this.getIndex()] = null, this.parent = null;
  }
};
var Qa = /* @__PURE__ */ new Set();
var $a = class extends EventDispatcher {
  constructor() {
    super(), this.root = new Za(), this.cache = { [this.root.getKey()]: this.root }, this.loadTile = null, this.unloadTile = null, this.canTileBeExclusive = () => true, this._lastTime = -1, this.loadSiblings = false;
  }
  update() {
    let e2 = performance.now(), t = e2 - (this._lastTime === -1 ? e2 : this._lastTime);
    this._lastTime = e2;
    let { root: n } = this, r = this;
    i2(n), a(n, false, false), o2(n, false, false), Qa.forEach((e3) => this._deleteTile(e3)), Qa.clear();
    function i2(e3) {
      e3.hideTimer = e3.target > 0 ? Ja : Math.max(e3.hideTimer - t, 0);
      let n2 = e3.hideTimer > 0, r2 = false, { children: a2 } = e3;
      for (let e4 = 0, t2 = a2.length; e4 < t2; e4++) {
        let t3 = a2[e4];
        t3 !== null && (i2(t3), n2 ||= t3.used, r2 = r2 || t3.exclusive || t3.subtreeExclusive);
      }
      e3.used = n2, e3.subtreeExclusive = r2;
    }
    function a(e3, n2, i3) {
      let o3 = e3.hideTimer > 0 || n2;
      o3 ? (e3.used = true, e3.loadTimer = Math.min(e3.loadTimer + t, Ja)) : e3.loadTimer = 0;
      let s2 = e3.loadTimer === Ja || e3.prefetch > 0, c = !o3 && !e3.visible && e3.prefetch === 0;
      if (s2 && e3.loadingState === Wa) {
        e3.loadingState = Ga;
        let { x: t2, y: n3, level: i4 } = e3, a2 = r.loadTile(t2, n3, i4);
        a2 instanceof Promise ? (e3.loadPromise = a2, a2.then((t3) => {
          e3.loadingState === Ga && e3.loadPromise === a2 && (e3.loadingState = Ka);
        }).catch((t3) => {
          e3.loadingState === Ga && e3.loadPromise === a2 && (e3.loadingState = t3.name === "AbortError" ? Wa : qa);
        })) : e3.loadingState = a2 === null ? qa : Ka;
      } else c && e3.loadingState !== Wa && (r.unloadTile(e3.x, e3.y, e3.level), e3.loadingState = Wa);
      let { children: l2 } = e3, u = false;
      for (let e4 = 0, t2 = l2.length; e4 < t2; e4++) {
        let t3 = l2[e4];
        t3 !== null && t3.used && (u = true);
      }
      let d2 = u && (r.loadSiblings || o3 || i3);
      if (d2 && e3.childCount < 4) for (let t2 = 0; t2 <= 1; t2++) for (let n3 = 0; n3 <= 1; n3++) r._ensureTile(2 * e3.x + n3, 2 * e3.y + t2, e3.level + 1);
      let f = true;
      for (let e4 = 0, t2 = l2.length; e4 < t2; e4++) {
        let t3 = l2[e4];
        t3 !== null && (a(t3, d2, o3 || i3), t3.used && !t3.ready && (f = false));
      }
      e3.settled = e3.loadingState === Ka && (e3.settled || r.canTileBeExclusive(e3.x, e3.y, e3.level)), e3.hasUsedChildren = u, e3.ready = u ? f : e3.settled || e3.loadingState === qa;
    }
    function o2(e3, t2, n2) {
      let { children: i3 } = e3, a2 = e3.loadingState === Ka, s2 = false, c = false, l2 = n2;
      if (n2) s2 = e3.exclusive && !t2, c = e3.visible;
      else if (e3.hasUsedChildren) {
        if (!e3.ready) {
          s2 = (e3.settled || e3.exclusive) && !e3.subtreeExclusive && !t2;
          let n3 = a2 && e3.visible, r2 = a2 && e3.hideTimer > 0;
          c = s2 || n3 || r2;
        }
      } else if (e3.used) {
        let n3 = t2 || e3.subtreeExclusive;
        s2 = a2 && !t2 && (e3.settled || !n3), c = a2, l2 = !e3.ready;
      }
      let u = e3.visible || e3.used || e3.prefetch > 0 || e3.loadingState !== Wa;
      for (let e4 = 0, n3 = i3.length; e4 < n3; e4++) {
        let n4 = i3[e4];
        n4 !== null && (u = o2(n4, t2 || s2, l2) || u);
      }
      return e3.exclusive && !s2 && (e3.exclusive = false, r.dispatchEvent({
        type: "toggle-exclusive",
        exclusive: false,
        x: e3.x,
        y: e3.y,
        level: e3.level
      })), c !== e3.visible && (e3.visible = c, r.dispatchEvent({
        type: "toggle",
        visible: c,
        x: e3.x,
        y: e3.y,
        level: e3.level
      })), s2 && !e3.exclusive && (e3.exclusive = true, r.dispatchEvent({
        type: "toggle-exclusive",
        exclusive: true,
        x: e3.x,
        y: e3.y,
        level: e3.level
      })), e3 !== r.root && !u && Qa.add(e3), u;
    }
  }
  getVisibleTiles() {
    let e2 = [];
    for (let t in this.cache) {
      let n = this.cache[t];
      n.visible && e2.push(n);
    }
    return e2;
  }
  setTargetState(e2, t, n, r) {
    if (r) {
      let r2 = this._ensureTile(e2, t, n);
      r2.target++;
    } else {
      let r2 = this.cache[Xa(e2, t, n)];
      if (!r2 || r2.target <= 0) throw Error("MVTHierarchy: target ref count went negative — mismatched calls.");
      r2.target--;
    }
  }
  setPrefetchState(e2, t, n, r) {
    if (r) {
      let r2 = this._ensureTile(e2, t, n);
      r2.prefetch++;
    } else {
      let r2 = this.cache[Xa(e2, t, n)];
      if (!r2 || r2.prefetch <= 0) throw Error("MVTHierarchy: prefetch ref count went negative — mismatched calls.");
      r2.prefetch--;
    }
  }
  _deleteTile(e2) {
    if (e2 === this.root) throw Error();
    let { cache: t } = this, { x: n, y: r, level: i2 } = e2, a = Xa(n, r, i2);
    if (!(a in t)) throw Error();
    t[a].remove(), delete t[a];
  }
  _ensureTile(e2, t, n) {
    let { cache: r } = this, i2 = Xa(e2, t, n);
    if (i2 in r) return r[i2];
    let a = new Za();
    a.x = e2, a.y = t, a.level = n;
    let o2 = e2 >> 1, s2 = t >> 1, c = n - 1;
    return this._ensureTile(o2, s2, c).addChild(a), r[a.getKey()] = a, a;
  }
};
var eo = {
  test: () => false,
  mark: () => false
};
var to = 5e3;
function no(e2, t) {
  return e2.sortValue === t.sortValue ? e2.lodLevel === t.lodLevel ? e2.visibleTime !== t.visibleTime && (e2.visibleDuration < to || t.visibleDuration < to) ? e2.visibleTime < t.visibleTime ? -1 : 1 : t.screenPos.y === e2.screenPos.y ? e2.id > t.id ? 1 : -1 : t.screenPos.y - e2.screenPos.y : t.lodLevel - e2.lodLevel : e2.sortValue - t.sortValue;
}
var ro = class {
  constructor() {
    this.id = "", this.layer = "", this.properties = null, this.lodLevel = 0, this.enabled = true, this.valid = true, this.ready = false, this.horizonCutoff = 0.1, this.screenPos = new Vector3(), this.sortValue = 0, this.visibleDuration = Infinity, this.visibleTime = Infinity, this.visible = false;
  }
  updateTransform(e2, t, n) {
  }
  evaluate(e2, t) {
    return false;
  }
  onShown() {
  }
  onHidden() {
  }
};
var io = class extends EventDispatcher {
  get hasPendingWork() {
    return this.working || this.needsUpdate;
  }
  constructor() {
    super(), this.camera = null, this.matrix = new Matrix4(), this.useEllipsoidSurface = true, this.maxUpdateTimeMs = 0.5, this._task = null, this._deadline = 0, this.working = false, this.resolution = new Vector2(1, 1), this.size = 12, this.cells = new Uint32Array(1), this._totalResolution = new Vector2(), this._lastMatrix = new Matrix4(), this._ndcMatrix = new Matrix4(), this._invMatrix = new Matrix4(), this._cameraLocalPos = new Vector3(), this.buffer = 0.15, this.items = [], this.visible = /* @__PURE__ */ new Set(), this.prevVisible = /* @__PURE__ */ new Set(), this.added = /* @__PURE__ */ new Set(), this._itemSet = /* @__PURE__ */ new Set(), this._itemsNeedsUpdate = false, this.needsUpdate = false, this._id = -1, this.handle = {
      test: (e2, t, n) => {
        let { cells: r, _id: i2 } = this, a = false;
        return this._cellRange(e2, t, n, (e3, t2, n2) => (a = true, r[n2] !== 0 && r[n2] !== i2)) || !a;
      },
      mark: (e2, t, n) => {
        let { cells: r, _id: i2 } = this;
        return this._cellRange(e2, t, n, (e3, t2, n2) => (r[n2] = i2, false));
      }
    }, this.sortValueCallback = () => 0;
  }
  _cellRange(e2, t, n, r) {
    let { size: i2, resolution: a, buffer: o2 } = this, s2 = a.width, c = a.height, l2 = s2 * o2, u = c * o2, { width: d2, height: f } = this._totalResolution, p = e2 + l2, m = t + u, h = Math.max(0, Math.floor((p - n) / i2)), g = Math.max(0, Math.floor((m - n) / i2)), _2 = Math.min(d2 - 1, Math.floor((p + n) / i2)), v = Math.min(f - 1, Math.floor((m + n) / i2)), y = n * n;
    for (let e3 = g; e3 <= v; e3++) for (let t2 = h; t2 <= _2; t2++) {
      let n2 = Math.max(t2 * i2, Math.min(p, (t2 + 1) * i2)), a2 = Math.max(e3 * i2, Math.min(m, (e3 + 1) * i2)), o3 = p - n2, s3 = m - a2;
      if (o3 * o3 + s3 * s3 <= y && r(t2, e3, e3 * d2 + t2) === true) return true;
    }
    return false;
  }
  syncItems() {
    let { items: e2, _itemSet: t } = this;
    if (this._itemsNeedsUpdate) {
      this._itemsNeedsUpdate = false, e2.length = t.size;
      let n = 0;
      for (let r of t.values()) e2[n] = r, n++;
    }
  }
  _deadlineExpired() {
    return performance.now() >= this._deadline;
  }
  setDeadline(e2 = this.maxUpdateTimeMs) {
    this._deadline = performance.now() + e2;
  }
  update(e2 = this.maxUpdateTimeMs) {
    this.setDeadline(e2), this._task === null && (this._task = this._updateGenerator()), this._task.next();
  }
  flush() {
    this.setDeadline(Infinity), this._task === null && (this._task = this._updateGenerator());
    do
      this._task.next();
    while (this.working);
  }
  updateCameraTransform() {
    let { camera: e2, matrix: t, _ndcMatrix: n, _invMatrix: r, _cameraLocalPos: i2 } = this;
    n.copy(t).premultiply(e2.matrixWorldInverse).premultiply(e2.projectionMatrix), r.copy(t).invert(), i2.setFromMatrixPosition(e2.matrixWorld).applyMatrix4(r);
  }
  *_updateGenerator() {
    for (; ; ) {
      let { resolution: e2, size: t, added: n, handle: r, sortValueCallback: i2, buffer: a, items: o2, _lastMatrix: s2, _itemSet: c, _ndcMatrix: l2, _cameraLocalPos: u } = this;
      if (this.updateCameraTransform(), s2.equals(l2) && !this.needsUpdate) {
        yield;
        continue;
      }
      s2.copy(l2), this.needsUpdate = false, this.working = true, this.syncItems(), [this.visible, this.prevVisible] = [this.prevVisible, this.visible];
      let { visible: d2, prevVisible: f } = this;
      d2.clear(), n.clear(), this._totalResolution.copy(e2).multiplyScalar(1 + 2 * a).multiplyScalar(1 / t).ceil();
      let { width: p, height: m } = this._totalResolution;
      this.cells.length === p * m ? this.cells.fill(0) : this.cells = new Uint8Array(p * m);
      for (let t2 = 0, n2 = o2.length; t2 < n2; t2++) {
        let n3 = o2[t2];
        n3.enabled && (n3.updateTransform(l2, e2, u, this.useEllipsoidSurface), n3.sortValue = i2(n3)), this._deadlineExpired() && (yield, this.updateCameraTransform());
      }
      o2.sort(no), this._deadlineExpired() && (yield, this.updateCameraTransform());
      for (let e3 = 0, t2 = o2.length; e3 < t2; e3++) {
        let t3 = o2[e3];
        this._id = e3 + 1, t3.enabled && c.has(t3) && t3.evaluate(r) && (d2.add(t3), f.has(t3) ? (t3.visible = false, f.delete(t3)) : (t3.visible = true, n.add(t3))), this._deadlineExpired() && (yield, this.updateCameraTransform());
      }
      this.working = false, (n.size > 0 || f.size > 0) && this.dispatchEvent({
        type: "change",
        added: n,
        removed: f
      }), yield;
    }
  }
  refreshLayout(e2) {
    let { resolution: t, _ndcMatrix: n, _cameraLocalPos: r, useEllipsoidSurface: i2 } = this;
    e2.updateTransform(n, t, r, i2), e2.evaluate(eo, true);
  }
  register(e2) {
    this._itemSet.add(e2), this._itemsNeedsUpdate = true, this.needsUpdate = true;
  }
  unregister(e2) {
    this._itemSet.delete(e2), this._itemsNeedsUpdate = true, this.needsUpdate = true;
  }
};
var ao = class extends EventDispatcher {
  get camera() {
    return this.manager.camera;
  }
  set camera(e2) {
    this.manager.camera = e2;
  }
  get matrix() {
    return this.manager.matrix;
  }
  get useEllipsoidSurface() {
    return this.manager.useEllipsoidSurface;
  }
  set useEllipsoidSurface(e2) {
    this.manager.useEllipsoidSurface = e2;
  }
  get resolution() {
    return this.manager.resolution;
  }
  get size() {
    return this.manager.size;
  }
  set size(e2) {
    this.manager.size = e2;
  }
  get cells() {
    return this.manager.cells;
  }
  get working() {
    return this.manager.working;
  }
  get hasPendingWork() {
    return this._showTimers.size > 0 || this._hideTimers.size > 0 || this.manager.hasPendingWork;
  }
  get sortValueCallback() {
    return this.manager.sortValueCallback;
  }
  set sortValueCallback(e2) {
    this.manager.sortValueCallback = e2;
  }
  get maxUpdateTimeMs() {
    return this.manager.maxUpdateTimeMs;
  }
  set maxUpdateTimeMs(e2) {
    this.manager.maxUpdateTimeMs = e2;
  }
  get buffer() {
    return this.manager.buffer;
  }
  set buffer(e2) {
    this.manager.buffer = e2;
  }
  get needsUpdate() {
    return this.manager.needsUpdate;
  }
  set needsUpdate(e2) {
    this.manager.needsUpdate = e2;
  }
  constructor() {
    super(), this.manager = new io(), this.visible = /* @__PURE__ */ new Set(), this.showDelay = 0.5, this.hideDelay = 0.5, this._showTimers = /* @__PURE__ */ new Map(), this._hideTimers = /* @__PURE__ */ new Map(), this._lastUpdateTime = -1, this.added = /* @__PURE__ */ new Set(), this.removed = /* @__PURE__ */ new Set(), this.manager.addEventListener("change", ({ added: e2, removed: t }) => {
      let { _showTimers: n, _hideTimers: r, visible: i2 } = this;
      for (let t2 of e2) r.delete(t2), i2.has(t2) || (t2.onShown(), n.set(t2, 0));
      for (let e3 of t) n.delete(e3) ? e3.onHidden() : i2.has(e3) && r.set(e3, 0);
    });
  }
  register(e2) {
    return this.manager.register(e2);
  }
  unregister(e2) {
    this.manager.unregister(e2);
  }
  syncItems() {
    this.manager.syncItems();
  }
  isVisible(e2) {
    return this.visible.has(e2) || this._showTimers.has(e2);
  }
  flush() {
    this.manager.flush();
  }
  update(...e2) {
    let t = performance.now() / 1e3, n = this._lastUpdateTime < 0 ? 0 : Math.min(t - this._lastUpdateTime, 0.1);
    this._lastUpdateTime = t, this.manager.update(...e2);
    let { _showTimers: r, _hideTimers: i2, visible: a, added: o2, removed: s2, showDelay: c, hideDelay: l2 } = this, u = performance.now();
    for (let [e3, t2] of r) {
      let i3 = t2 + n;
      i3 >= c ? (r.delete(e3), a.add(e3), o2.add(e3), s2.delete(e3), e3.visibleTime = u) : r.set(e3, i3);
    }
    for (let [e3, t2] of i2) {
      let r2 = t2 + n;
      r2 >= l2 || !e3.valid ? (i2.delete(e3), a.delete(e3), s2.add(e3), o2.delete(e3), e3.onHidden()) : i2.set(e3, r2);
    }
    for (let e3 of a.values()) e3.visibleDuration = u - e3.visibleTime, this.manager.refreshLayout(e3), e3.valid === false && !i2.has(e3) && (i2.set(e3, 0), this.manager.needsUpdate = true);
    (o2.size > 0 || s2.size > 0) && this.dispatchEvent({
      type: "change",
      added: o2,
      removed: s2
    });
  }
  finishAnimations() {
    let { _showTimers: e2, _hideTimers: t, visible: n, added: r, removed: i2 } = this, a = performance.now();
    for (let t2 of e2.keys()) n.add(t2), r.add(t2), i2.delete(t2), t2.visibleTime = a;
    e2.clear();
    for (let e3 of t.keys()) n.delete(e3), i2.add(e3), r.delete(e3), e3.onHidden();
    t.clear();
  }
  reset() {
    this.added.clear(), this.removed.clear();
  }
};
var oo = 5e5;
var so = new Vector3();
var co = new Vector3();
var lo = [];
var uo = [0, 0];
var fo = 0;
var po = class extends ro {
  get count() {
    return this.lat.length;
  }
  get anchorCount() {
    return this.anchorPositions.length;
  }
  constructor() {
    super(), this.text = "", this.characterWidths = [], this.characterRadius = 0, this.totalTextWidth = 0, this.range = null, this.lat = [], this.lon = [], this.positions = [], this.anchorPositions = [], this.screenPositions = [], this.cumulativeLen = [], this.facingRatios = [], this.cachedMatrix = new Matrix4(), this.cachedResolution = new Vector2(), this.needsUpdate = false;
  }
  evaluate() {
    throw Error();
  }
  updateTransform(e2, t, n, r = true) {
    let { positions: i2, screenPositions: a, cachedMatrix: o2, cachedResolution: s2, cumulativeLen: c } = this;
    if (!this.needsUpdate && o2.equals(e2) && s2.equals(t)) return;
    for (this.needsUpdate = false, o2.copy(e2), s2.copy(t); a.length < i2.length; ) a.push(new Vector3());
    let { facingRatios: l2 } = this;
    l2.length = a.length;
    for (let o3 = 0, s3 = a.length; o3 < s3; o3++) {
      let s4 = i2[o3], c2 = a[o3];
      c2.copy(s4).applyMatrix4(e2), c2.x = (c2.x * 0.5 + 0.5) * t.width, c2.y = (-c2.y * 0.5 + 0.5) * t.height, c2.z = MathUtils.mapLinear(c2.z, -1, 1, 0, 1), n !== null && (!r || s4.lengthSq() > 0) ? (so.subVectors(n, s4).normalize(), r ? co.copy(s4).normalize() : co.set(0, 0, 1), l2[o3] = co.dot(so)) : l2[o3] = 1;
    }
    c.length = a.length, c[0] = 0;
    for (let e3 = 1; e3 < a.length; e3++) {
      let t2 = a[e3 - 1], n2 = a[e3], r2 = n2.x - t2.x, i3 = n2.y - t2.y, o3 = Math.sqrt(r2 * r2 + i3 * i3);
      c[e3] = c[e3 - 1] + o3;
    }
  }
  updateCharacterWidthCache(e2) {
    let { text: t, characterWidths: n, properties: r, layer: i2 } = this;
    n.length = t.length;
    let a = 0;
    for (let o2 = 0, s2 = t.length; o2 < s2; o2++) {
      let s3 = e2(t[o2], i2, r);
      n[o2] = s3, a += s3;
    }
    this.totalTextWidth = a, this.characterRadius = e2("M", i2, r);
  }
  hasCoverage(e2, t) {
    let [n, r, i2, a] = this.range;
    return t >= n && t <= i2 && e2 >= r && e2 <= a;
  }
  generateAnchors(e2) {
    let { lat: t, lon: n } = this, r = [], i2 = 0;
    for (let e3 = 0, a2 = t.length - 1; e3 < a2; e3++) {
      let a3 = t[e3], o3 = t[e3 + 1], s3 = n[e3], c2 = n[e3 + 1], l2 = 0.5 * (a3 + o3), u = o3 - a3, d2 = (c2 - s3) * Math.cos(l2), f = Math.sqrt(u * u + d2 * d2);
      r.push(f), i2 += f;
    }
    let a = e2 * 0.5;
    a > i2 && (a = i2 * 0.5);
    let o2 = 0, s2 = 0, c = [];
    for (; a <= i2; ) {
      for (; s2 < r.length && o2 + r[s2] < a; ) o2 += r[s2], s2++;
      if (s2 >= r.length) break;
      let i3 = s2, l2 = s2 + 1, u = r[i3], d2 = u > 0 ? (a - o2) / u : 0;
      c.push({
        i0: i3,
        i1: l2,
        alpha: d2,
        ref: null,
        lat: MathUtils.lerp(t[i3], t[l2], d2),
        lon: MathUtils.lerp(n[i3], n[l2], d2)
      }), a += e2;
    }
    this.anchorPositions = c;
  }
};
function mo(e2, t, n) {
  n.length = 0;
  for (let r2 = 0, i2 = e2.length - 1; r2 < i2; r2++) {
    let i3 = e2[r2], a = e2[r2 + 1];
    n.push(i3.x, i3.y);
    let o2 = a.x - i3.x, s2 = a.y - i3.y, c = Math.sqrt(o2 * o2 + s2 * s2), l2 = Math.ceil(c / t);
    for (let e3 = 1; e3 < l2; e3++) {
      let t2 = e3 / l2;
      n.push(MathUtils.lerp(i3.x, a.x, t2), MathUtils.lerp(i3.y, a.y, t2));
    }
  }
  let r = e2[e2.length - 1];
  return n.push(r.x, r.y), n;
}
function ho(e2, t, n, r, i2, a, o2, s2 = []) {
  let c = oo / o2.radius.x, [l2, u, d2, f] = r, { flipY: p, projection: m } = a, h = e2.extent, g = h * 0.015625, _2 = `${t}:${e2.properties.name || e2.id || `unnamed_${fo++}`}`, v = e2.loadGeometry();
  for (let r2 of v) {
    let a2 = mo(r2, g, lo), o3 = new po();
    o3.id = _2, o3.layer = t, o3.properties = e2.properties, o3.lodLevel = n, o3.range = i2;
    for (let e3 = 0, t2 = a2.length; e3 < t2; e3 += 2) {
      let t3 = MathUtils.lerp(l2, d2, a2[e3] / h), n2 = a2[e3 + 1] / h, r3 = p ? MathUtils.lerp(f, u, n2) : MathUtils.lerp(u, f, n2), [i3, s3] = m.fromNormalizedToCartographic(t3, r3, uo);
      o3.lon.push(i3), o3.lat.push(s3), o3.positions.push(new Vector3());
    }
    o3.generateAnchors(c * (i2[2] - i2[0])), s2.push(o3);
  }
  return s2;
}
var go = Object.freeze({
  height: 10,
  minHeight: 0,
  fill: "#ffffff",
  baseFill: "#ffffff"
});
var _o = new Color();
var vo = new Color();
var yo = [0, 0];
var bo = new Vector3();
var xo = new Matrix4();
function So(e2, t, n) {
  let { lat: r, lon: i2 } = e2, a = false;
  for (let e3 = 0, o2 = r.length, s2 = o2 - 1; e3 < o2; s2 = e3++) r[e3] > t != r[s2] > t && n < (i2[s2] - i2[e3]) * (t - r[e3]) / (r[s2] - r[e3]) + i2[e3] && (a = !a);
  return a;
}
function Co(e2, t, n, r) {
  let i2 = [], a = (e3) => r ? e3[t] <= n : e3[t] >= n;
  for (let r2 = 0, o2 = e2.length; r2 < o2; r2++) {
    let s2 = e2[r2], c = e2[(r2 + o2 - 1) % o2], l2 = a(s2);
    if (l2 !== a(c)) {
      let e3 = (n - c[t]) / (s2[t] - c[t]), r3 = {
        x: c.x + (s2.x - c.x) * e3,
        y: c.y + (s2.y - c.y) * e3
      };
      r3[t] = n, i2.push(r3);
    }
    l2 && i2.push(s2);
  }
  return i2;
}
function wo(e2, t) {
  return e2 = Co(e2, "x", 0, false), e2 = Co(e2, "x", t, true), e2 = Co(e2, "y", 0, false), e2 = Co(e2, "y", t, true), e2;
}
var To = class {
  constructor() {
    this.id = "", this.layer = "", this.properties = {}, this.lodLevel = 0, this.tileKey = "", this.rings = [], this.lat = 0, this.lon = 0, this.frame = new Matrix4(), this.bounds = [
      Infinity,
      Infinity,
      -Infinity,
      -Infinity
    ], this.geometry = null, this.height = 0, this.baseHeight = 0, this.placedBaseHeight = 0, this.enabled = true, this.ready = false, this.displayed = false, this.needsUpdate = false;
  }
  generateGeometry(e2) {
    this.geometry?.dispose();
    let { rings: t } = this, n = e2?.height ?? go.height, r = e2?.minHeight ?? go.minHeight, i2 = _o.set(e2?.fill ?? go.fill), a = vo.set(e2?.baseFill ?? go.baseFill);
    r > 0 && n > 0 && a.lerp(i2, Math.min(r / n, 1));
    let o2 = new Shape(t[0].points);
    for (let e3 = 1, n2 = t.length; e3 < n2; e3++) o2.holes.push(new Path(t[e3].points));
    let s2 = r > 0 ? r : -10, c = new ExtrudeGeometry(o2, {
      depth: n - s2,
      bevelEnabled: false
    });
    c.deleteAttribute("uv");
    let l2 = c.attributes.position, u = new Float32Array(l2.count * 3);
    for (let e3 = 0, t2 = l2.count; e3 < t2; e3++) (l2.getZ(e3) === 0 ? a : i2).toArray(u, e3 * 3);
    c.setAttribute("color", new BufferAttribute(u, 3)), c.translate(0, 0, s2), this.geometry = c, this.height = n;
  }
  containsPoint(e2, t) {
    let { rings: n, bounds: r } = this;
    if (t < r[0] || e2 < r[1] || t > r[2] || e2 > r[3] || !So(n[0], e2, t)) return false;
    for (let r2 = 1, i2 = n.length; r2 < i2; r2++) if (So(n[r2], e2, t)) return false;
    return true;
  }
};
function Eo(e2, t, n, r, i2, a, o2 = []) {
  let [s2, c, l2, u] = r, { flipY: d2, projection: f } = i2, p = e2.extent, m = `${t}:${e2.id}`, h = o2.length, g = 0, _2 = null;
  for (let r2 of e2.loadGeometry()) {
    let i3 = ShapeUtils.area(r2);
    if (i3 === 0) continue;
    g === 0 && (g = Math.sign(i3));
    let a2 = Math.sign(i3) === g, h2 = r2[0], v = r2[r2.length - 1];
    if (h2.x === v.x && h2.y === v.y && (r2 = r2.slice(0, -1)), r2 = wo(r2, p), r2.length < 3) {
      a2 && (_2 = null);
      continue;
    }
    if (a2) _2 = new To(), _2.id = m, _2.layer = t, _2.properties = e2.properties, _2.lodLevel = n, o2.push(_2);
    else if (_2 === null) continue;
    let y = [], b = [];
    for (let e3 = 0, t2 = r2.length; e3 < t2; e3++) {
      let t3 = MathUtils.lerp(s2, l2, r2[e3].x / p), n2 = r2[e3].y / p, i4 = d2 ? MathUtils.lerp(u, c, n2) : MathUtils.lerp(c, u, n2);
      f.fromNormalizedToCartographic(t3, i4, yo), b.push(yo[0]), y.push(yo[1]);
    }
    _2.rings.push({
      lat: y,
      lon: b,
      points: []
    });
  }
  for (let e3 = h, t2 = o2.length; e3 < t2; e3++) {
    let t3 = o2[e3], { rings: n2, frame: r2, bounds: i3 } = t3, { lat: s3, lon: c2 } = n2[0], l3 = 0, u2 = 0;
    for (let e4 = 0, t4 = s3.length; e4 < t4; e4++) l3 += s3[e4] / t4, u2 += c2[e4] / t4, i3[0] = Math.min(i3[0], c2[e4]), i3[1] = Math.min(i3[1], s3[e4]), i3[2] = Math.max(i3[2], c2[e4]), i3[3] = Math.max(i3[3], s3[e4]);
    t3.lat = l3, t3.lon = u2, a.getEastNorthUpFrame(l3, u2, 0, r2), xo.copy(r2).invert();
    for (let e4 of n2) for (let t4 = 0, n3 = e4.lat.length; t4 < n3; t4++) a.getCartographicToPosition(e4.lat[t4], e4.lon[t4], 0, bo).applyMatrix4(xo), e4.points.push(new Vector2(bo.x, bo.y));
  }
  return o2;
}
var Do = 1e-10;
var Oo = 16e-4;
var ko = new Vector3();
var Ao = [];
var jo = new Vector3();
var Mo = new Vector3();
var No = new Vector3();
var Po = new Vector3();
var Fo = new Vector3();
var Io = {
  lat: 0,
  lon: 0,
  height: 0
};
function Lo(e2, t) {
  let { ray: n } = e2, { planes: r } = t, i2 = 0, a = e2.far;
  for (let e3 = 0; e3 < 6; e3++) {
    let t2 = r[e3], o2 = t2.normal.dot(n.direction);
    if (Math.abs(o2) < Do) {
      if (t2.distanceToPoint(n.origin) < 0) return false;
    } else {
      let e4 = n.distanceToPlane(t2);
      if (o2 > 0) e4 !== null && e4 > i2 && (i2 = e4);
      else {
        if (e4 === null) return false;
        e4 < a && (a = e4);
      }
      if (i2 > a) return false;
    }
  }
  return true;
}
var Ro = class {
  get hasPendingWork() {
    return this.needsUpdate || this._queue.size > 0;
  }
  constructor() {
    this.tiles = null, this.occupancy = null, this.camera = null, this.maxSettleTimeMs = 1, this.performSettleRaycast = null, this.raycaster = new Raycaster(), this.elevationSource = null, this.sampleBuildingHeight = null, this._queue = /* @__PURE__ */ new Set(), this._items = /* @__PURE__ */ new Set(), this.needsUpdate = false, this._task = null, this._deadline = 0;
  }
  register(e2) {
    this._items.add(e2), this._queue.add(e2);
  }
  unregister(e2) {
    this._items.delete(e2), this._queue.delete(e2);
  }
  update(e2 = this.maxSettleTimeMs) {
    if (this.setDeadline(e2), this.needsUpdate) {
      this.needsUpdate = false;
      for (let e3 of this._items.values()) this._queue.add(e3);
    }
    this._task === null && (this._task = this._settleGenerator()), this._task.next();
  }
  setDeadline(e2 = this.maxSettleTimeMs) {
    this._deadline = performance.now() + e2;
  }
  _deadlineExpired() {
    return performance.now() >= this._deadline;
  }
  _getSettleThreshold(e2) {
    let { surface: t } = this.tiles, n = e2 instanceof po, r = n ? e2.lat[0] : e2.lat, i2 = n ? e2.lon[0] : e2.lon, a = 2 * Math.PI / 2 ** e2.lodLevel, o2 = i2 + a <= Math.PI ? i2 + a : i2 - a;
    return t.getCartographicToPosition(r, i2, 0, jo), t.getCartographicToPosition(r, o2, 0, Mo), Oo * jo.distanceTo(Mo);
  }
  _getSettlingRay(e2, t, n) {
    let { tiles: r } = this, { origin: i2, direction: a } = n.ray;
    r.surface.getCartographicToPosition(e2, t, 1e8, i2), r.surface.getCartographicToPosition(e2, t, 0, a), a.sub(i2).normalize(), n.far = 2e8, n.firstHitOnly = true;
  }
  _settleSample(e2, t, n, r) {
    let { tiles: i2, performSettleRaycast: a, elevationSource: o2 } = this;
    if (a === null && o2 !== null) {
      let a2 = o2.sampleCartographicElevation(e2, t);
      return i2.surface.getCartographicToPosition(e2, t, a2 === null ? 0 : a2, ko), ko.distanceTo(n) > r && n.copy(ko), a2 !== null;
    }
    let { raycaster: s2 } = this, { origin: c, direction: l2 } = s2.ray;
    this._getSettlingRay(e2, t, s2), c.applyMatrix4(i2.group.matrixWorld), l2.transformDirection(i2.group.matrixWorld);
    let u = false;
    return a === null ? (Ao.length = 0, s2.intersectObject(i2.group, true, Ao), Ao.length > 0 && (ko.copy(Ao[0].point), u = true)) : u = a(s2.ray, e2, t, ko), u ? ko.applyMatrix4(i2.group.matrixWorldInverse) : i2.surface.getCartographicToPosition(e2, t, 0, ko), ko.distanceTo(n) > r && n.copy(ko), u;
  }
  *_settleGenerator() {
    let e2 = new Matrix4(), t = new Frustum(), n = /* @__PURE__ */ new Set(), r = [
      [],
      [],
      [],
      []
    ];
    for (; ; ) {
      let { _queue: i2, _items: a, tiles: o2, camera: s2, occupancy: c } = this;
      if (s2 !== null) {
        e2.copy(o2.group.matrixWorld).premultiply(s2.matrixWorldInverse).premultiply(s2.projectionMatrix), t.setFromProjectionMatrix(e2);
        for (let e3 of i2) if (!c.visible.has(e3)) {
          if (e3 instanceof po) {
            let { anchorPositions: r2 } = e3, { lat: i3, lon: a2 } = r2[r2.length >> 1];
            if (this._getSettlingRay(i3, a2, this.raycaster), Lo(this.raycaster, t)) {
              n.add(e3);
              continue;
            }
          } else this._getSettlingRay(e3.lat, e3.lon, this.raycaster), Lo(this.raycaster, t) && n.add(e3);
          this._deadlineExpired() && (yield);
        }
      }
      for (let e3 of i2) {
        let t2 = n.has(e3);
        e3.inFrustum = t2;
        let i3 = 0;
        !e3.ready && t2 ? i3 = 3 : c.visible.has(e3) ? i3 = 2 : t2 && (i3 = 1), r[i3].push(e3), this._deadlineExpired() && (yield);
      }
      for (let e3 = r.length - 1; e3 >= 0; e3--) {
        let t2 = r[e3];
        for (; t2.length > 0; ) {
          let e4 = t2.pop();
          i2.delete(e4), a.has(e4) && (e4.enabled ? (yield* this._settleItem(e4), this._deadlineExpired() && (yield)) : e4.ready = false);
        }
      }
      n.clear(), r.forEach((e3) => e3.length = 0), yield;
    }
  }
  *_settleItem(e2) {
    let t = this._getSettleThreshold(e2);
    if (e2 instanceof po) {
      let { _items: n } = this, { lat: r, lon: i2, positions: a } = e2;
      for (let o2 = 0, s2 = r.length; o2 < s2; o2++) if (this._settleSample(r[o2], i2[o2], a[o2], t), this._deadlineExpired() && (yield, !n.has(e2))) return;
      e2.needsUpdate = true;
    } else if (e2 instanceof To) {
      let { frame: n } = e2;
      if (Po.setFromMatrixPosition(n), Fo.setFromMatrixColumn(n, 2), this._settleSample(e2.lat, e2.lon, No, 0)) {
        let n2 = Fo.dot(No.sub(Po));
        Math.abs(n2 - e2.baseHeight) > t && (e2.baseHeight = n2, e2.needsUpdate = true);
      }
      e2.ready || (e2.needsUpdate = true);
    } else {
      let { sampleBuildingHeight: n, tiles: r } = this;
      if (this._settleSample(e2.lat, e2.lon, e2.position, t), n !== null) {
        let t2 = n(e2.lat, e2.lon);
        t2 !== null && t2 > r.surface.getPositionToCartographic(e2.position, Io).height && r.surface.getCartographicToPosition(e2.lat, e2.lon, t2, e2.position);
      }
    }
    e2.ready = true;
  }
};
var zo = Math.PI / 4;
var Bo = 0.6;
var Vo = 0.8;
var Y = {
  NONE: 0,
  NOT_READY: 1,
  NO_FIT: 2,
  DEPTH: 3,
  OCCUPANCY: 4,
  SPACING: 5,
  ANGLE: 6,
  FACING: 7
};
var Ho = [];
var Uo = [];
var X = new Vector3();
var Wo = new Vector2();
var Go = new Vector2();
var Ko = new Vector2();
var qo = [];
var Jo = [];
var Yo = 0;
var Xo = class extends ro {
  get lat() {
    return this.getActiveReference().lat;
  }
  get lon() {
    return this.getActiveReference().lon;
  }
  get ready() {
    return this.getActiveReference().line.ready;
  }
  set ready(e2) {
  }
  get properties() {
    return this.getActiveReference().line.properties;
  }
  set properties(e2) {
  }
  get enabled() {
    return this.getActiveReference().line.enabled;
  }
  set enabled(e2) {
  }
  get text() {
    return this.getActiveReference().line.text;
  }
  constructor(e2) {
    super(), this.id = `${e2}_${Yo++}`, this.displayed = false, this.referencePaths = [], this._activeReference = null, this._snapped = null, this._flippedTextDir = false, this.characterPositions = [], this.characterAngles = [], this.rejectionReason = Y.NONE;
  }
  evaluate(e2, t = false) {
    this.rejectionReason = Y.NONE;
    let { text: n } = this;
    if (!n) return false;
    let { line: r } = this.getActiveReference(), { cumulativeLen: i2 } = r;
    return !r.ready || i2.length < 2 ? (this.rejectionReason = Y.NOT_READY, false) : (this._flippedTextDir = this._getTextDirection(), Ho.length = n.length, Uo.length = n.length, this._layoutCharacters(e2, Ho, Uo, t), !this.valid && !t ? false : (this._placeCharacters(e2, Ho, Uo), true));
  }
  _reject(e2) {
    this.valid && (this.rejectionReason = e2), this.valid = false;
  }
  _getTextDirection() {
    let { line: e2, i0: t, i1: n, alpha: r } = this.getActiveReference(), { cumulativeLen: i2, screenPositions: a, totalTextWidth: o2 } = e2, s2 = MathUtils.lerp(i2[t], i2[n], r), c = o2 * 0.5, l2 = s2 - c, u = s2 + c, d2 = 0, f = 0, p = i2.length - 2, m = 1;
    for (let e3 = 0, t2 = i2.length - 2; e3 < t2; e3++) {
      let t3 = e3 + 1, n2 = i2[e3], r2 = i2[t3];
      l2 >= n2 && l2 <= r2 && (d2 = e3, f = MathUtils.mapLinear(l2, n2, r2, 0, 1)), u >= n2 && u <= r2 && (p = e3, m = MathUtils.mapLinear(u, n2, r2, 0, 1));
    }
    let h = X.lerpVectors(a[d2], a[d2 + 1], f).x;
    return X.lerpVectors(a[p], a[p + 1], m).x < h;
  }
  _layoutCharacters(e2, t, n, r = false) {
    let { line: i2, i0: a, i1: o2, alpha: s2 } = this.getActiveReference(), { cumulativeLen: c, screenPositions: l2, facingRatios: u, totalTextWidth: d2, characterWidths: f, characterRadius: p, text: m } = i2, h = MathUtils.lerp(c[a], c[o2], s2), g = this._flippedTextDir;
    this.valid = true;
    let _2 = l2.length, v = c[c.length - 1], y = m.length, b = h - d2 * 0.5, x2 = Bo * p, S = 0, C = 0;
    qo.length = 0, Jo.length = 0;
    let w2 = 0, T = 0, E2 = 0;
    for (let a2 = 0; a2 < y; a2++) {
      let o3 = g ? y - 1 - a2 : a2, s3 = f[o3], m2 = T + s3 * 0.5 - d2 * 0.5;
      T += s3;
      let D = h + m2;
      if ((D < 0 || D > v) && (this._reject(Y.NO_FIT), !r)) break;
      for (; w2 < _2 - 2 && c[w2 + 1] < D; ) {
        w2++;
        let e3 = c[w2];
        if (e3 < b) continue;
        let t2 = l2[w2 - 1], n2 = l2[w2], i3 = l2[w2 + 1];
        Go.set(n2.x - t2.x, n2.y - t2.y), Ko.set(i3.x - n2.x, i3.y - n2.y);
        let a3 = Math.abs(Math.atan2(Go.cross(Ko), Go.dot(Ko)));
        for (qo.push(e3), Jo.push(a3), S += a3; e3 - qo[C] > x2; ) S -= Jo[C], C++;
        if (S > zo && (this._reject(Y.ANGLE), !r)) break;
      }
      if (!this.valid && !r) break;
      let O = w2 + 1, ee = c[O] - c[w2], k = ee > 0 ? (D - c[w2]) / ee : 0, j2 = l2[w2], te = l2[O];
      if (X.lerpVectors(j2, te, k), X.z < 0 || X.z > 1) {
        if (this._reject(Y.DEPTH), !r) break;
      } else if (MathUtils.lerp(u[w2], u[O], k) < i2.horizonCutoff) {
        if (this._reject(Y.FACING), !r) break;
      } else if (e2.test(X.x, X.y, p) && (this._reject(Y.OCCUPANCY), !r)) break;
      if (a2 > 0) {
        let e3 = X.x - Wo.x, t2 = X.y - Wo.y, n2 = e3 * e3 + t2 * t2, i3 = (s3 + E2) * 0.5 * Vo;
        if (n2 < i3 * i3 && (this._reject(Y.SPACING), !r)) break;
      }
      E2 = s3, Wo.copy(X), t[o3] = w2, n[o3] = k;
    }
  }
  _placeCharacters(e2, t, n) {
    let { characterPositions: r, characterAngles: i2, text: a } = this, { line: o2 } = this.getActiveReference(), { screenPositions: s2, positions: c, characterRadius: l2 } = o2, u = this._flippedTextDir, d2 = a.length;
    for (; r.length < d2; ) r.push(new Vector3());
    r.length = d2, i2.length = d2;
    for (let a2 = 0; a2 < d2; a2++) {
      let o3 = t[a2], d3 = n[a2], f = s2[o3], p = s2[o3 + 1];
      e2.mark(f.x + (p.x - f.x) * d3, f.y + (p.y - f.y) * d3, l2), r[a2].lerpVectors(c[o3], c[o3 + 1], d3);
      let m = (p.x - f.x) * (u ? -1 : 1), h = (p.y - f.y) * (u ? -1 : 1);
      i2[a2] = Math.atan2(h, m);
    }
  }
  updateTransform(e2, t, n, r = true) {
    this.updateActiveReference(), this.getActiveReference().line.updateTransform(e2, t, n, r);
  }
  isEmpty() {
    return this.referencePaths.length === 0;
  }
  hasLoD(e2) {
    return this.referencePaths.find((t) => t.line.lodLevel === e2);
  }
  getPosition(e2) {
    let { line: t, i0: n, i1: r, alpha: i2 } = this.getActiveReference();
    return e2.lerpVectors(t.positions[n], t.positions[r], i2);
  }
  getActiveReference() {
    return this._snapped ?? this._activeReference;
  }
  updateActiveReference() {
    let { referencePaths: e2, _activeReference: t, displayed: n } = this, r, i2 = e2[0] ?? null;
    if (r = i2 && i2.line.ready ? i2 : t && t.line.ready && (e2.includes(t) || this.displayed) ? t : i2 ?? t, r && t && r !== t) {
      if (n) {
        let { lat: e3, lon: n2 } = this._snapped ?? t;
        this._snapped = this._snapToLine(r.line, e3, n2);
      } else this._snapped = null;
    }
    return this._activeReference = r, r;
  }
  _snapToLine(e2, t, n) {
    let { lat: r, lon: i2 } = e2;
    if (r.length < 2) return null;
    let a = Infinity, o2 = 0, s2 = 1, c = 0, l2 = r[0], u = i2[0];
    for (let e3 = 0, d2 = r.length - 1; e3 < d2; e3++) {
      let d3 = r[e3], f = i2[e3], p = r[e3 + 1] - d3, m = i2[e3 + 1] - f, h = p * p + m * m, g = h > 0 ? MathUtils.clamp(((t - d3) * p + (n - f) * m) / h, 0, 1) : 0, _2 = d3 + p * g, v = f + m * g, y = t - _2, b = n - v, x2 = y * y + b * b;
      x2 < a && (a = x2, o2 = e3, s2 = e3 + 1, c = g, l2 = _2, u = v);
    }
    return {
      line: e2,
      i0: o2,
      i1: s2,
      alpha: c,
      lat: l2,
      lon: u
    };
  }
  onShown() {
    this.displayed = true, this._snapped = null;
  }
  onHidden() {
    this.displayed = false;
  }
  addLine(e2, t) {
    let n = e2.anchorPositions[t], { referencePaths: r } = this;
    r.push({
      line: e2,
      i0: n.i0,
      i1: n.i1,
      alpha: n.alpha,
      lat: n.lat,
      lon: n.lon
    }), r.sort((e3, t2) => t2.line.lodLevel - e3.line.lodLevel), this.updateActiveReference();
  }
  removeLine(e2) {
    let { referencePaths: t } = this, n = false;
    for (let r = 0; r < t.length; r++) t[r].line === e2 && (t.splice(r, 1), r--, n = true);
    return n;
  }
};
var Zo = class {
  constructor() {
    this.added = /* @__PURE__ */ new Set(), this.removed = /* @__PURE__ */ new Set(), this._anchorsById = /* @__PURE__ */ new Map(), this._linesById = /* @__PURE__ */ new Map(), this.lines = /* @__PURE__ */ new Set(), this.anchors = /* @__PURE__ */ new Set();
  }
  reset() {
    this.added.clear(), this.removed.clear();
  }
  update() {
    let { _anchorsById: e2, removed: t } = this;
    e2.forEach((n, r) => {
      n.forEach((e3) => {
        e3.isEmpty() && (n.delete(e3), this.anchors.delete(e3), t.add(e3));
      }), n.size === 0 && e2.delete(r);
    });
  }
  addLines(e2) {
    let { _anchorsById: t, _linesById: n, added: r } = this, i2 = /* @__PURE__ */ new Map();
    e2.forEach((e3) => {
      i2.has(e3.id) || i2.set(e3.id, []), i2.get(e3.id).push(e3);
    }), i2.forEach((e3, i3) => {
      t.has(i3) || t.set(i3, /* @__PURE__ */ new Set()), n.has(i3) || n.set(i3, /* @__PURE__ */ new Set());
      let a = e3[0], o2 = t.get(i3);
      o2.forEach((t2) => {
        let n2 = Infinity, r2 = null, i4 = -1;
        a.hasCoverage(t2.lat, t2.lon) && !t2.hasLoD(a.lodLevel) && (e3.forEach((e4) => {
          e4.anchorPositions.forEach((a2, o3) => {
            if (a2.ref === null) {
              let s2 = t2.lat - a2.lat, c = t2.lon - a2.lon, l2 = s2 * s2 + c * c;
              l2 < n2 && (n2 = l2, r2 = e4, i4 = o3);
            }
          });
        }), r2 && (t2.addLine(r2, i4), r2.anchorPositions[i4].ref = t2));
      }), e3.forEach((e4) => {
        e4.anchorPositions.forEach((t2, n2) => {
          if (t2.ref === null) {
            let a2 = new Xo(i3);
            a2.addLine(e4, n2), e4.hasCoverage(a2.lat, a2.lon) && (t2.ref = a2, o2.add(a2), this.anchors.add(a2), r.add(a2));
          }
        });
      });
    }), i2.forEach((e3, t2) => {
      let r2 = n.get(t2);
      e3.forEach((e4) => {
        r2.add(e4), this.lines.add(e4);
      });
    });
  }
  deleteLines(e2) {
    let { _anchorsById: t, _linesById: n } = this, r = /* @__PURE__ */ new Set();
    e2.forEach((e3) => {
      let i2 = e3.id;
      e3.anchorPositions.forEach((e4) => e4.ref = null), n.get(i2).delete(e3), this.lines.delete(e3), n.get(i2).size === 0 && n.delete(i2);
      let a = t.get(i2);
      a && a.forEach((t2) => {
        t2.removeLine(e3) && r.add(t2);
      });
    }), r.forEach((e3) => e3.updateActiveReference());
  }
};
var Qo = class {
  constructor(e2) {
    this.enabled = false, this.canvas = null, this.occupancyManager = e2;
  }
  update() {
    let { occupancyManager: e2, enabled: t } = this;
    if (!t) {
      this.dispose();
      return;
    }
    if (this.canvas === null) {
      let e3 = document.createElement("canvas");
      e3.style.cssText = "position:fixed;top:0;left:0;pointer-events:none;opacity:0.5;", document.body.appendChild(e3), this.canvas = e3;
    }
    if (e2.working) return;
    let { canvas: n } = this, { cells: r, size: i2, resolution: a, buffer: o2 } = e2, s2 = window.devicePixelRatio, c = a.width * o2, l2 = a.height * o2, u = Math.ceil((a.width + 2 * c) / i2), d2 = Math.ceil((a.height + 2 * l2) / i2);
    n.width = Math.round(s2 * (a.width + 2 * c)), n.height = Math.round(s2 * (a.height + 2 * l2)), n.style.width = `${a.width + 2 * c}px`, n.style.height = `${a.height + 2 * l2}px`, n.style.left = `${-c}px`, n.style.top = `${-l2}px`;
    let f = i2 * s2, p = n.getContext("2d");
    p.clearRect(0, 0, n.width, n.height);
    for (let e3 = 0; e3 < d2; e3++) for (let t2 = 0; t2 < u; t2++) {
      let n2 = r[e3 * u + t2] !== 0;
      p.fillStyle = n2 ? "rgba( 255, 80, 80, 0.6 )" : "rgba( 80, 255, 80, 0.15 )", p.fillRect(t2 * f + 0.5, e3 * f + 0.5, f - 1, f - 1), p.strokeStyle = n2 ? "rgba( 255, 80, 80, 1 )" : "rgba( 80, 255, 80, 0.25 )", p.lineWidth = 1, p.strokeRect(t2 * f + 0.5, e3 * f + 0.5, f - 1, f - 1);
    }
  }
  dispose() {
    this.canvas !== null && (this.canvas.remove(), this.canvas = null);
  }
};
var $o = new class {
  constructor() {
    this._cache = {};
  }
  getColor(...e2) {
    let t = e2.pop(), n = e2.join("_"), { _cache: r } = this;
    return n in r || (t.setHSL(Math.random(), 1, 0.5), r[n] = t.getHex()), t.set(r[n]);
  }
}();
var es = {
  NONE: 0,
  ID: 1,
  LEVEL: 2,
  TILE: 3,
  NAME: 4,
  REJECTION: 5
};
var ts = {
  [Y.NONE]: 16777215,
  [Y.NOT_READY]: 7829367,
  [Y.NO_FIT]: 2250239,
  [Y.DEPTH]: 4473924,
  [Y.OCCUPANCY]: 65535,
  [Y.SPACING]: 16776960,
  [Y.ANGLE]: 16711680,
  [Y.FACING]: 16711935
};
var ns = new Vector3();
var rs = new Vector3();
var is = new Color();
function as() {
  let e2 = new DataTexture(new Uint8Array(4096), 32, 32);
  for (let t = 0; t < 32; t++) for (let n = 0; n < 32; n++) {
    let r = (t - 16) / 16, i2 = (n - 16) / 16, a = Math.sqrt(r * r + i2 * i2), o2 = n * 32 + t;
    e2.image.data[4 * o2 + 0] = 255, e2.image.data[4 * o2 + 1] = 255, e2.image.data[4 * o2 + 2] = 255, e2.image.data[4 * o2 + 3] = a < 1 ? 255 : 0;
  }
  return e2.needsUpdate = true, e2;
}
var os = class {
  get ColorMode() {
    return es;
  }
  constructor(e2) {
    this.enabled = false, this.colorMode = es.NONE, this.displayLines = true, this.displayAnchors = true, this.camera = null, this.anchorManager = e2, this.group = null, this._lines = null, this._points = null;
  }
  update() {
    let { enabled: e2, group: t, camera: n, anchorManager: r, displayAnchors: i2, displayLines: a } = this;
    if (!e2) {
      this.dispose();
      return;
    }
    if (this._lines === null) {
      let e3 = new LineSegments();
      e3.material.transparent = true, e3.material.depthTest = false, e3.material.depthWrite = false, e3.material.vertexColors = true, e3.frustumCulled = false, e3.raycast = () => {
      };
      let n2 = new Points();
      n2.material.transparent = true, n2.material.depthTest = false, n2.material.depthWrite = false, n2.material.map = as(), n2.material.size = 6, n2.material.sizeAttenuation = false, n2.material.vertexColors = true, n2.frustumCulled = false, n2.raycast = () => {
      }, t.add(e3, n2), this._lines = e3, this._points = n2;
    }
    let { _lines: o2, _points: s2 } = this;
    n === null ? ns.set(0, 0, 0) : (ns.setFromMatrixPosition(n.matrixWorld), t.worldToLocal(ns));
    let c = Array.from(r.lines).filter((e3) => e3 instanceof po && e3.ready), l2 = 0;
    for (let e3 of c) l2 += e3.count - 1;
    let u = new BufferAttribute(new Float32Array(l2 * 2 * 3), 3), f = new BufferAttribute(new Float32Array(l2 * 2 * 3), 3), p = 0;
    for (let e3 of c) {
      this._getColor(e3, is);
      let t2 = e3.positions;
      for (let e4 = 0, n2 = t2.length - 1; e4 < n2; e4++) u.setXYZ(p + 0, ...rs.copy(t2[e4]).sub(ns)), u.setXYZ(p + 1, ...rs.copy(t2[e4 + 1]).sub(ns)), f.setXYZ(p + 0, ...is), f.setXYZ(p + 1, ...is), p += 2;
    }
    let m = Array.from(r.anchors).filter((e3) => e3.ready), h = new BufferAttribute(new Float32Array(m.length * 3), 3), g = new BufferAttribute(new Float32Array(m.length * 2 * 3), 3);
    p = 0;
    for (let e3 of m) e3.getPosition(rs).sub(ns), h.setXYZ(p, ...rs), this.colorMode === es.REJECTION ? is.set(ts[e3.rejectionReason] ?? 16777215) : this._getColor(e3.getActiveReference().line, is), g.setXYZ(p, ...is), p++;
    o2.geometry.dispose(), o2.geometry.setAttribute("position", u), o2.geometry.setAttribute("color", f), o2.position.copy(ns), o2.updateMatrixWorld(), o2.visible = a, s2.geometry.dispose(), s2.geometry.setAttribute("position", h), s2.geometry.setAttribute("color", g), s2.position.copy(ns), s2.updateMatrixWorld(), s2.visible = i2;
  }
  dispose() {
    this._lines !== null && (this._lines.removeFromParent(), this._lines.geometry.dispose(), this._lines.material.dispose(), this._lines = null), this._points !== null && (this._points.removeFromParent(), this._points.geometry.dispose(), this._points.material.dispose(), this._points.material.map.dispose(), this._points = null);
  }
  _getColor(e2, t) {
    switch (this.colorMode) {
      case es.ID:
        $o.getColor(e2.id, t);
        break;
      case es.LEVEL:
        $o.getColor(e2.lodLevel, t);
        break;
      case es.NAME:
        $o.getColor(e2.properties.name, t);
        break;
      case es.TILE:
        $o.getColor(...e2.range, t);
        break;
      default:
        t.set(16777215);
    }
  }
};
var ss = new Vector3();
var cs = new Vector3();
var ls = [0, 0];
var us = class extends ro {
  constructor() {
    super(), this.position = new Vector3(), this.lat = 0, this.lon = 0, this.radius = 28, this.screenPos = new Vector3(), this._facingRatio = 1;
  }
  updateTransform(e2, t, n, r = true) {
    let { position: i2, screenPos: a } = this;
    a.copy(i2).applyMatrix4(e2), a.x = (a.x * 0.5 + 0.5) * t.width, a.y = (-a.y * 0.5 + 0.5) * t.height, a.z = +(a.z < -1 || a.z > 1), n !== null && (!r || i2.lengthSq() > 0) ? (ss.subVectors(n, i2).normalize(), r ? cs.copy(i2).normalize() : cs.set(0, 0, 1), this._facingRatio = cs.dot(ss)) : this._facingRatio = 1;
  }
  evaluate(e2) {
    let { screenPos: t, radius: n, horizonCutoff: r, _facingRatio: i2 } = this;
    return !this.ready || t.z !== 0 || i2 < r || e2.test(t.x, t.y, n) ? false : (e2.mark(t.x, t.y, n), true);
  }
};
function ds(e2, t, n, r, i2, a = []) {
  let [o2, s2, c, l2] = r, { projection: u } = i2, d2 = e2.extent, f = e2.loadGeometry();
  for (let [r2] of f) {
    let f2 = MathUtils.lerp(o2, c, r2.x / d2), p = r2.y / d2, m = i2.flipY ? MathUtils.lerp(l2, s2, p) : MathUtils.lerp(s2, l2, p), [h, g] = u.fromNormalizedToCartographic(f2, m, ls), _2 = new us();
    _2.id = `${t}:${e2.id}`, _2.layer = t, _2.properties = e2.properties, _2.lat = g, _2.lon = h, _2.lodLevel = n, a.push(_2);
  }
  return a;
}
var fs = {
  NONE: 0,
  ID: 1,
  LEVEL: 2,
  TILE: 3
};
var ps = new Vector3();
var ms = new Vector3();
var hs = new Matrix4();
var gs = new Color();
var _s = class {
  get ColorMode() {
    return fs;
  }
  get colorMode() {
    return this._colorMode;
  }
  set colorMode(e2) {
    e2 !== this._colorMode && (this._colorMode = e2, this._instanceIds.forEach((e3, t) => this._applyColor(t)));
  }
  constructor(e2 = {}) {
    let { material: t = new MeshStandardMaterial({ vertexColors: true }) } = e2;
    this.group = new Group(), this.material = t, this.polygons = /* @__PURE__ */ new Set(), this.needsUpdate = false, this._colorMode = fs.NONE, this._added = /* @__PURE__ */ new Set(), this._removed = /* @__PURE__ */ new Set(), this._itemsByTile = /* @__PURE__ */ new Map(), this._batches = /* @__PURE__ */ new Map(), this._instanceIds = /* @__PURE__ */ new Map(), this._piecesById = /* @__PURE__ */ new Map(), this.changed = false, this._fadeManager = new x(), this._fadeMaterialManager = new Ei(), this._fadeManager.onFadeComplete = (e3, t2) => {
      let n = this._batches.get(e3);
      this._fadeMaterialManager.setFade(n, 0, 0), this._itemsByTile.has(e3) ? n.visible = t2 : (this._batches.delete(e3), this._disposeBatch(n));
    };
  }
  get isFading() {
    return this._fadeManager.fadeCount > 0;
  }
  sampleBuildingHeight(e2, t) {
    let n = null;
    return this._batches.forEach((r) => {
      let { bounds: i2, annotations: a } = r.userData;
      if (!(t < i2[0] || e2 < i2[1] || t > i2[2] || e2 > i2[3])) for (let r2 = 0, i3 = a.length; r2 < i3; r2++) {
        let i4 = a[r2];
        if (i4.ready && i4.displayed && i4.containsPoint(e2, t)) {
          let e3 = i4.placedBaseHeight + i4.height;
          (n === null || e3 > n) && (n = e3);
        }
      }
    }), n;
  }
  update() {
    let { _added: e2, _removed: t, _batches: n, _instanceIds: r, _itemsByTile: i2, _piecesById: a, _fadeManager: s2, _fadeMaterialManager: c, polygons: l2, group: u } = this, d2 = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
    if (this.needsUpdate) {
      this.needsUpdate = false;
      for (let e3 of i2.keys()) f.add(e3);
    }
    for (let e3 of t) {
      i2.get(e3.tileKey).delete(e3), r.delete(e3), l2.delete(e3), f.add(e3.tileKey);
      let t2 = a.get(e3.id);
      t2.delete(e3), t2.size === 0 && a.delete(e3.id), d2.add(e3.id);
    }
    for (let t2 of e2) i2.has(t2.tileKey) || i2.set(t2.tileKey, /* @__PURE__ */ new Set()), a.has(t2.id) || a.set(t2.id, /* @__PURE__ */ new Set()), i2.get(t2.tileKey).add(t2), a.get(t2.id).add(t2), l2.add(t2), f.add(t2.tileKey);
    e2.clear(), t.clear(), f.forEach((e3) => {
      let t2 = n.get(e3);
      t2 && (this.changed = true);
      let a2 = i2.get(e3);
      if (a2.size === 0) {
        i2.delete(e3), t2 && !s2.isFading(e3) && (n.delete(e3), this._disposeBatch(t2));
        return;
      }
      let l3 = 0, f2 = null, p = [
        Infinity,
        Infinity,
        -Infinity,
        -Infinity
      ];
      a2.forEach((e4) => {
        f2 ||= e4.frame, l3 += e4.geometry.attributes.position.count, p[0] = Math.min(p[0], e4.bounds[0]), p[1] = Math.min(p[1], e4.bounds[1]), p[2] = Math.max(p[2], e4.bounds[2]), p[3] = Math.max(p[3], e4.bounds[3]);
      });
      let m;
      t2 ? (m = t2.material, u.remove(t2), t2.dispose()) : (m = this.material.clone(), c.prepareMaterial(m));
      let h = new BatchedMesh(a2.size, l3, 0, m);
      f2.decompose(h.position, h.quaternion, h.scale), h.sortObjects = false, h.userData.matrixInverse = new Matrix4().copy(f2).invert(), h.userData.annotations = [], h.userData.bounds = p, h.visible = t2 ? t2.visible : false, u.add(h), h.updateMatrixWorld(true), n.set(e3, h), a2.forEach((e4) => {
        let t3 = h.addInstance(h.addGeometry(e4.geometry));
        h.userData.annotations[t3] = e4, r.set(e4, t3), e4.needsUpdate = false, this._applyColor(e4), this.updateVisibility(e4), d2.add(e4.id);
      });
    });
    for (let e3 of r.keys()) e3.needsUpdate && (e3.needsUpdate = false, this.updateVisibility(e3), d2.add(e3.id));
    d2.forEach((e3) => this._updatePieces(e3)), s2.update(), s2.forEachObject((e3, { fadeIn: t2, fadeOut: r2 }) => {
      c.setFade(n.get(e3), t2, r2);
    });
  }
  add(e2) {
    this._added.add(e2);
  }
  delete(e2) {
    this._added.delete(e2) || this._removed.add(e2);
  }
  updateVisibility(e2) {
    let { _fadeManager: t } = this, n = this._instanceIds.get(e2);
    if (n !== void 0) {
      let { tileKey: r } = e2, i2 = this._batches.get(r);
      (i2.visible && !t.isFadingOut(r)) !== e2.displayed && (e2.displayed ? (i2.visible = true, t.fadeIn(r)) : t.fadeOut(r)), i2.setVisibleAt(n, e2.ready), this.changed = true;
    }
  }
  dispose() {
    this._batches.forEach((e2) => this._disposeBatch(e2)), this._batches.clear(), this._instanceIds.clear(), this._itemsByTile.clear(), this._added.clear(), this._removed.clear(), this.material.dispose(), this._piecesById.clear();
  }
  _disposeBatch(e2) {
    this.group.remove(e2), e2.material.dispose(), e2.dispose();
  }
  _updatePieces(e2) {
    let t = this._piecesById.get(e2);
    if (!t) return;
    let n = Infinity;
    t.forEach((e3) => {
      e3.ready && (n = Math.min(n, e3.baseHeight));
    }), n === Infinity && (n = 0), t.forEach((e3) => this._placeInstance(e3, n));
  }
  _placeInstance(e2, t) {
    let n = this._batches.get(e2.tileKey);
    e2.placedBaseHeight = t, ms.setFromMatrixColumn(e2.frame, 2), ps.setFromMatrixPosition(e2.frame).addScaledVector(ms, t), hs.copy(e2.frame).setPosition(ps).premultiply(n.userData.matrixInverse), n.setMatrixAt(this._instanceIds.get(e2), hs), n.boundingBox = null, n.boundingSphere = null;
  }
  _applyColor(e2) {
    switch (this._colorMode) {
      case fs.ID:
        $o.getColor(e2.id, gs);
        break;
      case fs.LEVEL:
        $o.getColor(e2.lodLevel, gs);
        break;
      case fs.TILE:
        $o.getColor(e2.tileKey, gs);
        break;
      default:
        gs.set(16777215);
    }
    this._batches.get(e2.tileKey).setColorAt(this._instanceIds.get(e2), gs);
  }
};
var vs = {
  NONE: 0,
  LEVEL: 1,
  TILE: 2
};
var ys = 600;
var bs = 700;
var xs = 10;
var Ss = 50;
var Cs = class {
  get ColorMode() {
    return vs;
  }
  constructor() {
    this.enabled = false, this._wasEnabled = false, this.hierarchy = null, this.tiles = null, this.tiling = null, this.colorMode = vs.NONE, this._regions = {}, this._onToggleCallback = ({ x: e2, y: t, level: n, visible: r }) => {
      let i2 = `${e2}_${t}_${n}`;
      if (r) {
        let { tiles: r2, tiling: a } = this, { surface: o2, group: s2 } = r2, [c, l2, u, d2] = a.getTileBounds(e2, t, n, false, false), f = o2.isEllipsoid ? 1 : o2.scale.x / (2 * Math.PI * r2.ellipsoid.radius.x), p = {
          latStart: l2,
          latEnd: d2,
          lonStart: c,
          lonEnd: u,
          heightStart: (o2.isEllipsoid ? ys : xs) * f,
          heightEnd: (o2.isEllipsoid ? bs : Ss) * f,
          getCartographicToPosition: (e3, t2, n2, r3) => o2.getCartographicToPosition(e3, t2, n2, r3),
          getCartographicToNormal: (e3, t2, n2) => o2.getCartographicToNormal(e3, t2, n2)
        }, m = new ya(p), h = new ba(p);
        m.material.depthWrite = false, m.material.depthTest = false, m.material.transparent = true, h.material.transparent = true, h.material.opacity = 0.1, h.material.depthWrite = false;
        let g = new Group();
        g.add(m, h), s2.add(g), g.updateMatrixWorld(true), this._regions[i2] = {
          helper: g,
          x: e2,
          y: t,
          level: n
        };
      } else {
        let { helper: e3 } = this._regions[i2];
        e3.children.forEach((e4) => e4.dispose()), e3.removeFromParent(), delete this._regions[i2];
      }
    };
  }
  update() {
    let { enabled: e2, hierarchy: t, _regions: n } = this;
    if (e2 !== this._wasEnabled && (this._wasEnabled = e2, e2 ? (t.getVisibleTiles().forEach((e3) => {
      this._onToggleCallback(e3);
    }), t.addEventListener("toggle", this._onToggleCallback)) : this.dispose()), e2) for (let e3 in n) {
      let { x: t2, y: r, level: i2, helper: a } = n[e3];
      a.children.forEach((e4) => {
        let { color: n2 } = e4.material;
        switch (this.colorMode) {
          case vs.NONE:
            n2.set(16777215);
            break;
          case vs.LEVEL:
            $o.getColor(i2, n2);
            break;
          case vs.TILE:
            $o.getColor(t2, r, i2, n2);
        }
      });
    }
  }
  dispose() {
    let { hierarchy: e2 } = this;
    e2.getVisibleTiles().forEach((e3) => {
      this._onToggleCallback({
        ...e3,
        visible: false
      });
    }), e2.removeEventListener("toggle", this._onToggleCallback);
  }
};
var ws = class {
  constructor() {
    this.added = /* @__PURE__ */ new Set(), this.removed = /* @__PURE__ */ new Set(), this.points = /* @__PURE__ */ new Set(), this._annotationsById = /* @__PURE__ */ new Map();
  }
  add(e2) {
    let { _annotationsById: t, points: n, added: r } = this, { id: i2 } = e2;
    if (!t.has(i2)) t.set(i2, {
      annotation: e2,
      ref: 0
    }), n.add(e2), r.add(e2);
    else {
      let n2 = t.get(i2).annotation;
      e2.lodLevel > n2.lodLevel && (n2.lodLevel = e2.lodLevel, n2.lat = e2.lat, n2.lon = e2.lon);
    }
    t.get(i2).ref++;
  }
  delete(e2) {
    let { _annotationsById: t } = this, { id: n } = e2, r = t.get(n);
    r.ref--;
  }
  update() {
    let { removed: e2, points: t, _annotationsById: n } = this;
    n.forEach((r, i2) => {
      r.ref === 0 && (e2.add(r.annotation), t.delete(r.annotation), n.delete(i2));
    });
  }
  reset() {
    this.added.clear(), this.removed.clear();
  }
};
var Ts = class extends CanvasTexture {
  get isFull() {
    return this._freeList.length === 0 && this._nextIndex >= this._capacity;
  }
  get capacity() {
    return this._capacity;
  }
  get count() {
    return this._slots.size;
  }
  constructor(e2 = 32, t = 64) {
    super(null), this.generateMipmaps = false, this.slotSize = 0, this._columns = -1, this._capacity = -1, this._slots = /* @__PURE__ */ new Map(), this._freeList = [], this._nextIndex = 0, this._capacity = 0, this._columns = 0, this._uvs = /* @__PURE__ */ new Map(), this.resize(e2, t), this.colorSpace = SRGBColorSpace;
  }
  keys() {
    return this._slots.keys();
  }
  has(e2) {
    return this._slots.has(e2);
  }
  get(e2) {
    let { _slots: t } = this;
    return t.has(e2) ? this._indexToSlot(t.get(e2)) : null;
  }
  getSlotSize(e2) {
    let { slotSize: t, image: n } = this;
    return e2.set(t / n.width, t / n.height);
  }
  getUV(e2) {
    let { _slots: t, _uvs: n } = this, r = t.get(e2);
    return n.get(r);
  }
  drawChar(e2, t, n = {}) {
    let { font: r = "", color: i2 = "white", strokeStyle: a = null, strokeWidth: o2 = 1 } = n;
    return this._draw(e2, (e3, n2, s2, c, l2) => {
      let u = n2 + c / 2, d2 = s2 + l2 / 2, f = this.measureChar(t, r), p = u - (f.actualBoundingBoxRight + f.actualBoundingBoxLeft) / 2, m = d2 + l2 / 4;
      a !== null && (e3.font = r, e3.lineJoin = "round", e3.lineWidth = o2 * 2, e3.strokeStyle = a, e3.strokeText(t, p, m)), e3.font = r, e3.fillStyle = i2, e3.fillText(t, p, m);
    });
  }
  measureChar(e2, t) {
    let { ctx: n } = this;
    return n.font = t, n.measureText(e2);
  }
  drawImage(e2, t) {
    return this._draw(e2, (e3, n, r, i2, a) => {
      e3.drawImage(t, n, r, i2, a);
    });
  }
  drawPath(e2, t, n = {}) {
    let { fillStyle: r = null, strokeStyle: i2 = null, lineWidth: a = 1 } = n;
    return this._draw(e2, (e3, n2, o2) => {
      e3.save(), e3.translate(n2, o2), r !== null && (e3.fillStyle = r, e3.fill(t)), i2 !== null && (e3.strokeStyle = i2, e3.lineWidth = a, e3.stroke(t)), e3.restore();
    });
  }
  drawSVG(e2, t, n = {}) {
    let { fillStyle: r = "white", strokeStyle: i2 = null, strokeWidth: a = 1, iconScale: o2 = 1 } = n, s2 = new DOMParser().parseFromString(t, "image/svg+xml").documentElement, c = (s2.getAttribute("viewBox") ?? "0 0 15 15").trim().split(/[\s,]+/), l2 = parseFloat(c[2]), u = parseFloat(c[3]), d2 = [...s2.querySelectorAll("path")].map((e3) => e3.getAttribute("d")).filter(Boolean).map((e3) => new Path2D(e3));
    return this._draw(e2, (e3, t2, n2, s3, c2) => {
      let f = s3 * o2, p = c2 * o2, m = Math.min(f / l2, p / u), h = t2 + (s3 - l2 * m) / 2, g = n2 + (c2 - u * m) / 2;
      if (e3.save(), e3.translate(h, g), e3.scale(m, m), e3.lineJoin = "round", e3.lineCap = "round", i2 !== null) {
        e3.lineWidth = a * 2 / m, e3.strokeStyle = i2;
        for (let t3 of d2) e3.stroke(t3);
      }
      if (r !== null) {
        e3.fillStyle = r;
        for (let t3 of d2) e3.fill(t3);
      }
      e3.restore();
    });
  }
  release(e2) {
    let { _slots: t, _freeList: n } = this;
    if (!t.has(e2)) return;
    let r = t.get(e2);
    n.push(r), t.delete(e2);
  }
  resize(e2, t = this.slotSize) {
    let n = this.image, r = this._columns, i2 = this.slotSize, a = Math.ceil(Math.sqrt(e2)), o2 = document.createElement("canvas");
    o2.width = a * t, o2.height = a * t;
    let s2 = o2.getContext("2d");
    for (let e3 of this._slots.values()) {
      let o3 = e3 % r * i2, c = Math.floor(e3 / r) * i2, l2 = e3 % a * t, u = Math.floor(e3 / a) * t;
      s2.drawImage(n, o3, c, i2, i2, l2, u, t, t);
    }
    this.dispose(), this.image = o2, this.ctx = s2, this.slotSize = t, this._columns = a, this._capacity = e2;
    for (let e3 of this._slots.values()) this._updateUV(e3);
    this.needsUpdate = true;
  }
  clear() {
    this._slots.clear(), this._freeList.length = 0, this._nextIndex = 0, this.ctx.clearRect(0, 0, this.image.width, this.image.height), this.needsUpdate = true;
  }
  _draw(e2, t) {
    let { ctx: n, _freeList: r, _capacity: i2, _slots: a } = this, o2;
    if (a.has(e2)) o2 = a.get(e2);
    else {
      if (r.length > 0) o2 = r.pop();
      else if (this._nextIndex < i2) o2 = this._nextIndex++;
      else throw Error("MVTGlyphAtlasTexture: atlas is full. Call resize() to increase capacity.");
      a.set(e2, o2);
    }
    let s2 = this._indexToSlot(o2);
    return n.save(), n.beginPath(), n.rect(s2.x, s2.y, s2.w, s2.h), n.clip(), n.clearRect(s2.x, s2.y, s2.w, s2.h), t(n, s2.x, s2.y, s2.w, s2.h), n.restore(), this._updateUV(o2), this.needsUpdate = true, s2;
  }
  _indexToSlot(e2) {
    let { _columns: t, slotSize: n } = this;
    return {
      x: e2 % t * n,
      y: Math.floor(e2 / t) * n,
      w: n,
      h: n
    };
  }
  _updateUV(e2) {
    let { slotSize: t, image: n, _uvs: r } = this, { width: i2, height: a } = n, o2 = this._indexToSlot(e2);
    r.set(e2, {
      x: o2.x / i2,
      y: (a - o2.y) / a,
      w: t / i2,
      h: t / a
    });
  }
};
var Es = new Vector4();
var Ds = class extends PointsMaterial {
  get glyphAtlas() {
    return this._glyphAtlas;
  }
  set glyphAtlas(e2) {
    this._glyphAtlas = e2, e2 !== null && e2.getSlotSize(this._glyphCellSize), this._uniforms && (this._uniforms.glyphAtlas.value = e2);
  }
  get glyphCellSize() {
    return this._glyphCellSize;
  }
  constructor(e2 = {}) {
    let { size: t = 25, sizeAttenuation: n = false, ...r } = e2;
    super({
      size: t,
      sizeAttenuation: n,
      ...r
    }), this.transparent = true, this.depthTest = false, this.depthWrite = false, this.resolution = new Vector2(), this._glyphCellSize = new Vector2(), this._glyphAtlas = new Ts(), this._uniforms = null, this.onBeforeCompile = (e3) => {
      e3.uniforms.glyphAtlas = { value: this._glyphAtlas }, e3.uniforms.glyphCellSize = { value: this._glyphCellSize }, this._uniforms = e3.uniforms, e3.vertexShader = e3.vertexShader.replace("#include <color_pars_vertex>", "\n					#include <color_pars_vertex>\n					attribute vec2 glyphUV;\n					attribute float alpha;\n					attribute float angle;\n					varying vec2 vGlyphUV;\n					varying float vAlpha;\n					varying float vAngle;\n				"), e3.vertexShader = e3.vertexShader.replace("#include <color_vertex>", "\n					#include <color_vertex>\n					vGlyphUV = glyphUV;\n					vAlpha = alpha;\n					vAngle = angle;\n				"), e3.fragmentShader = "\n\n					uniform sampler2D glyphAtlas;\n					uniform vec2 glyphCellSize;\n					uniform float opacity;\n					varying vec2 vGlyphUV;\n					varying float vAlpha;\n					varying float vAngle;\n\n					void main() {\n\n						vec4 diffuseColor = vec4( 0.0 );\n						if ( vGlyphUV.x >= 0.0 ) {\n\n							// rotate the point-sprite lookup around its center so the glyph follows\n							// the path direction; clamp keeps the rotated corners inside the slot\n							vec2 pc = gl_PointCoord - 0.5;\n							float c = cos( vAngle );\n							float s = sin( vAngle );\n							pc = vec2( c * pc.x + s * pc.y, - s * pc.x + c * pc.y ) + 0.5;\n							pc = clamp( pc, 0.0, 1.0 );\n\n							vec4 glyph = texture2D( glyphAtlas, vGlyphUV + pc * glyphCellSize * vec2( 1.0, - 1.0 ) );\n							diffuseColor = glyph;\n\n						}\n\n						diffuseColor.a *= vAlpha * opacity;\n						gl_FragColor = diffuseColor;\n\n						#include <tonemapping_fragment>\n						#include <colorspace_fragment>\n						#include <premultiplied_alpha_fragment>\n\n\n					}\n\n\n			";
    };
  }
  onBeforeRender(e2) {
    this._glyphAtlas.getSlotSize(this._glyphCellSize), e2.getViewport(Es), this.resolution.set(Es.z, Es.w);
  }
};
var Os = new Matrix4();
var Z = new Vector4();
var ks = new Vector4();
var As = new Vector2();
var js = new Vector2();
var Ms = new Vector3();
var Ns = Object.freeze({
  OBSCURED: 0,
  DRAW_THROUGH: 1,
  OVERLAY: 2
});
var Ps = class extends Group {
  static get DrawMode() {
    return Ns;
  }
  get size() {
    return this._opaque.material.size;
  }
  set size(e2) {
    this._opaque.material.size = e2, this._drawThrough.material.size = e2;
  }
  get glyphAtlas() {
    return this._opaque.material.glyphAtlas;
  }
  get drawMode() {
    return this._drawMode;
  }
  set drawMode(e2) {
    this._drawMode = e2, this._applyDrawMode();
  }
  get geometry() {
    return this._opaque.geometry;
  }
  constructor(e2) {
    super(), this.frustumCulled = false, this.fadeInDuration = 0.3, this.fadeOutDuration = 0.3, this.drawThroughOpacity = 0.5, this._entryMap = /* @__PURE__ */ new Map(), this._orderedEntries = [], this._lastUpdateTime = -1, this._lastCamera = null;
    let t = new BufferGeometry(), n = new Points(t, new Ds());
    n.frustumCulled = false, n.renderOrder = 1e3, n.onAfterRender = (e3, t2, n2) => {
      this._lastCamera = n2;
    };
    let r = new Points(t, new Ds());
    r.frustumCulled = false, r.material.glyphAtlas = n.material.glyphAtlas, r.renderOrder = 1001, r.onAfterRender = (e3, t2, n2) => {
      this._lastCamera = n2;
    }, this.add(r, n), this._opaque = n, this._drawThrough = r, this.drawMode = Ns.OVERLAY;
  }
  dispose() {
    this.glyphAtlas.dispose(), this.geometry.dispose(), this._opaque.material.dispose(), this._drawThrough.material.dispose();
  }
  update(e2, t) {
    let n = performance.now() / 1e3, r = this._lastUpdateTime < 0 ? 0 : Math.min(n - this._lastUpdateTime, 0.1);
    this._lastUpdateTime = n;
    let { _entryMap: i2, _orderedEntries: a, fadeInDuration: o2, fadeOutDuration: s2 } = this;
    for (let t2 of e2) {
      let e3 = i2.get(t2.id);
      if (e3) e3.item = t2, e3.state === "out" && (e3.state = "in");
      else {
        let e4 = {
          item: t2,
          fade: 0,
          state: "in"
        };
        i2.set(t2.id, e4), a.push(e4);
      }
    }
    for (let e3 of t) {
      let t2 = i2.get(e3.id);
      t2 && t2.state !== "out" && (t2.state = "out");
    }
    let c = false;
    for (let [e3, t2] of i2) t2.state === "in" ? (t2.fade = Math.min(1, t2.fade + r / o2), t2.fade >= 1 && (t2.state = "visible")) : t2.state === "out" && (t2.fade = Math.max(0, t2.fade - r / s2), t2.fade <= 0 && (i2.delete(e3), c = true));
    c && (this._orderedEntries = a.filter((e3) => i2.has(e3.item.id))), this._recenter(), this._updateGeometry();
  }
  raycast(e2, t) {
    let n = e2.camera;
    if (!n) return;
    let { geometry: r, matrixWorld: i2 } = this, { material: a } = this._opaque, { resolution: o2 } = a, s2 = r.getAttribute("position");
    if (!s2 || s2.count === 0) return;
    let c = a.size / 2, l2 = -n.near;
    e2.ray.at(1, ks), ks.w = 1, ks.applyMatrix4(n.matrixWorldInverse), ks.applyMatrix4(n.projectionMatrix), ks.multiplyScalar(1 / ks.w), As.set(ks.x * o2.x / 2, ks.y * o2.y / 2), Os.multiplyMatrices(n.matrixWorldInverse, i2);
    for (let a2 = 0, u = r.drawRange.count; a2 < u; a2++) {
      if (Z.fromBufferAttribute(s2, a2), Z.w = 1, Z.applyMatrix4(Os), Z.z > l2 || (Z.applyMatrix4(n.projectionMatrix), Z.multiplyScalar(1 / Z.w), Z.z < -1 || Z.z > 1) || (js.set(Z.x * o2.x / 2, Z.y * o2.y / 2), As.distanceTo(js) > c)) continue;
      Ms.fromBufferAttribute(s2, a2).applyMatrix4(i2);
      let r2 = this._orderedEntries[a2];
      t.push({
        distance: e2.ray.origin.distanceTo(Ms),
        point: Ms.clone(),
        index: a2,
        face: null,
        faceIndex: null,
        object: this,
        layer: r2?.item.layer ?? null,
        properties: r2?.item.properties ?? null
      });
    }
    return false;
  }
  _applyDrawMode() {
    let { _opaque: e2, _drawThrough: t, drawThroughOpacity: n, _drawMode: r } = this;
    switch (r) {
      case Ns.OVERLAY:
        e2.visible = true, e2.material.depthTest = false, t.visible = false;
        break;
      case Ns.DRAW_THROUGH:
        e2.visible = true, e2.material.depthTest = true, t.visible = true, t.material.opacity = n, t.material.depthFunc = GreaterDepth;
        break;
      case Ns.OBSCURED:
      default:
        e2.visible = true, e2.material.depthTest = true, t.visible = false;
    }
  }
  _recenter() {
    let { parent: e2, _lastCamera: t } = this;
    t ? (e2 ? Os.copy(e2.matrixWorld).invert() : Os.identity(), this.position.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Os), this.updateMatrixWorld(true)) : (this.position.set(0, 0, 0), this.updateMatrixWorld(true));
  }
  _updateGeometry() {
  }
  _resizeGeometry(e2) {
    let { geometry: t } = this, n = t.getAttribute("position");
    (!n || n.count < e2) && (t.dispose(), t.setAttribute("position", new BufferAttribute(new Float32Array(e2 * 3), 3)), t.setAttribute("glyphUV", new BufferAttribute(new Float32Array(e2 * 2), 2)), t.setAttribute("alpha", new BufferAttribute(new Float32Array(e2), 1)), t.setAttribute("angle", new BufferAttribute(new Float32Array(e2), 1))), t.setDrawRange(0, e2);
  }
  _writeGlyph(e2, t, n, r, i2 = 0) {
    let { geometry: a, glyphAtlas: o2 } = this, s2 = this.position, { position: c, glyphUV: l2, alpha: u, angle: d2 } = a.attributes;
    if (c.setXYZ(e2, t.x - s2.x, t.y - s2.y, t.z - s2.z), n !== null && o2.has(n)) {
      let t2 = o2.getUV(n);
      l2.setXY(e2, t2.x, t2.y);
    } else l2.setXY(e2, -1, -1);
    u.setX(e2, r), d2.setX(e2, i2);
  }
  _markNeedsUpdate() {
    let { geometry: e2 } = this;
    e2.getAttribute("position").needsUpdate = true, e2.getAttribute("glyphUV").needsUpdate = true, e2.getAttribute("alpha").needsUpdate = true, e2.getAttribute("angle").needsUpdate = true;
  }
};
var Fs = class extends Ps {
  constructor(e2 = {}) {
    let { getKind: t = () => null, fallback: n = null, size: r = 18, glyphSize: i2 = 18 * window.devicePixelRatio, slotCount: a = 64 } = e2;
    super(), this.getKind = t, this.fallback = n, this.size = r, this.glyphAtlas.resize(a, i2);
  }
  _updateGeometry() {
    let { _orderedEntries: e2, getKind: t, glyphAtlas: n, fallback: r } = this, i2 = e2.length;
    this._resizeGeometry(i2);
    for (let a = 0; a < i2; a++) {
      let { item: i3, fade: o2 } = e2[a], s2 = t(i3.layer, i3.properties);
      s2 !== null && n.has(s2) || (s2 = r), this._writeGlyph(a, i3.position, s2, o2);
    }
    this._markNeedsUpdate();
  }
};
var Is = /* @__PURE__ */ new Set();
var Ls = class extends Ps {
  constructor(e2 = {}) {
    let { size: t = 16, glyphSize: n = 16 * window.devicePixelRatio, slotCount: r = 64, font: i2 = null, fontFamily: a = "sans-serif", strokeStyle: o2 = "black", strokeWidth: s2 = 0 } = e2;
    super();
    let c = Math.round(n * 0.7);
    this._font = i2 ?? `400 ${c}px ${a}`, this._advanceCache = /* @__PURE__ */ new Map(), this._strokeStyle = o2, this._strokeWidth = s2, this.glyphAtlas.resize(r, n), this.size = t;
  }
  reset() {
    this._advanceCache.clear(), this.glyphAtlas.clear();
  }
  measureChar(e2) {
    let { _advanceCache: t, glyphAtlas: n, _font: r } = this;
    if (!t.has(e2)) {
      let i2 = this.size / n.slotSize, a = n.measureChar(e2, r).width + 2;
      t.set(e2, a * i2);
    }
    return t.get(e2);
  }
  _drawChar(e2, t) {
    let { glyphAtlas: n } = this;
    if (n.capacity === n.count) {
      let e3 = null;
      for (let r of n.keys()) if (!t.has(r)) {
        e3 = r;
        break;
      }
      e3 === null ? n.resize(n.capacity * 2) : n.release(e3);
    }
    n.drawChar(e2, e2, {
      font: this._font,
      color: "white",
      strokeStyle: this._strokeStyle,
      strokeWidth: this._strokeWidth
    });
  }
  _updateGeometry() {
    let { _orderedEntries: e2, glyphAtlas: t } = this;
    Is.clear();
    let n = 0;
    for (let t2 of e2) {
      let { text: e3, characterPositions: r2 } = t2.item;
      n += r2.length;
      for (let t3 = 0, n2 = e3.length; t3 < n2; t3++) Is.add(e3[t3]);
    }
    for (let e3 of Is) t.has(e3) || this._drawChar(e3, Is);
    this._resizeGeometry(n);
    let r = 0;
    for (let t2 of e2) {
      let e3 = t2.item, { fade: n2 } = t2, i2 = e3.characterPositions, a = e3.characterAngles, o2 = e3.text;
      for (let e4 = 0, t3 = i2.length; e4 < t3; e4++) this._writeGlyph(r++, i2[e4], o2[e4], n2, a[e4]);
    }
    this._markNeedsUpdate(), Is.clear();
  }
};
var Rs = class {
  get hasPendingWork() {
    return this._queue.size > 0;
  }
  constructor() {
    this.callback = function* () {
    }, this.maxUpdateTimeMs = 1, this._queue = /* @__PURE__ */ new Map(), this._tasks = /* @__PURE__ */ new Map(), this._deadline = 0, this._isDeadlineComplete = () => performance.now() >= this._deadline;
  }
  add(e2, t) {
    this._tasks.delete(e2), this._queue.set(e2, t);
  }
  delete(e2) {
    this._queue.delete(e2), this._tasks.delete(e2);
  }
  update(e2 = this.maxUpdateTimeMs) {
    let { _queue: t, _tasks: n, _isDeadlineComplete: r } = this;
    this._deadline = performance.now() + e2;
    for (let [e3, i2] of t) {
      let a = n.get(e3);
      if (a || (a = this.callback(i2, r), n.set(e3, a)), a.next().done && (t.delete(e3), n.delete(e3)), r()) break;
    }
  }
  clear() {
    this._queue.clear(), this._tasks.clear();
  }
};
var zs = 4095;
var Bs = new Matrix4();
var Vs = new Sphere();
function Hs(e2) {
  let t = [];
  return e2.traverse((e3) => {
    e3.isMesh && t.push(e3);
  }), t;
}
var Us = class {
  set needsUpdate(e2) {
    e2 && this.version++;
  }
  constructor() {
    this.group = new Group(), this.performSettleRaycast = null, this.sampleCartographicElevation = null, this.version = 0;
  }
  filterAnnotation(e2, t, n) {
    return false;
  }
  getAnnotationRank(e2) {
    return e2.properties.rank ?? Infinity;
  }
  measureChar(e2, t, n) {
    return 1;
  }
  getText(e2) {
    return e2.name ?? "";
  }
  isAnnotationEnabled(e2, t, n) {
    return true;
  }
  getStyle(e2, t) {
    return null;
  }
  onPointsUpdate(e2, t) {
  }
  onLabelsUpdate(e2, t) {
  }
  dispose() {
  }
};
function Ws(e2) {
  let t = [], n = [];
  for (let r of e2) r instanceof Xo ? n.push(r) : t.push(r);
  return {
    points: t,
    labels: n
  };
}
var Gs = class extends Us {
  constructor() {
    super();
    let e2 = window.devicePixelRatio, t = new Fs({ fallback: "default" });
    t.glyphAtlas.drawChar("default", "●", {
      fillStyle: "white",
      strokeStyle: "black",
      strokeWidth: 3 * e2,
      font: "30px sans-serif"
    });
    let n = new Ls({
      fontFamily: "Arial",
      strokeStyle: "black",
      strokeWidth: 3 * e2
    });
    this.group.add(t, n), this.icons = t, this.labels = n;
  }
  filterAnnotation(e2, t, n) {
    return n !== 3;
  }
  measureChar(e2, t, n) {
    return this.labels.measureChar(e2);
  }
  onPointsUpdate(e2, t) {
    this.icons.update(e2, t);
  }
  onLabelsUpdate(e2, t) {
    this.labels.update(e2, t);
  }
  dispose() {
    this.icons.dispose(), this.labels.dispose();
  }
};
var Ks = class {
  get contentCache() {
    return this.overlay.imageSource._contentCache;
  }
  get maxSettleTimeMs() {
    return this.settlingManager.maxSettleTimeMs;
  }
  set maxSettleTimeMs(e2) {
    this.settlingManager.maxSettleTimeMs = e2;
  }
  get maxOccupancyUpdateTimeMs() {
    return this.occupancy.maxUpdateTimeMs;
  }
  set maxOccupancyUpdateTimeMs(e2) {
    this.occupancy.maxUpdateTimeMs = e2;
  }
  get maxParseTimeMs() {
    return this.parseTileQueue.maxUpdateTimeMs;
  }
  set maxParseTimeMs(e2) {
    this.parseTileQueue.maxUpdateTimeMs = e2;
  }
  get horizonCutoff() {
    return this._horizonCutoff;
  }
  set horizonCutoff(e2) {
    e2 !== this._horizonCutoff && (this._horizonCutoff = e2, this.pointManager.points.forEach((t) => t.horizonCutoff = e2), this.anchorManager.lines.forEach((t) => t.horizonCutoff = e2), this.occupancy.needsUpdate = true);
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(e2) {
    if (e2 === this._resolution) return;
    let { tiles: t, tileLoadState: n } = this;
    t !== null && n.forEach((e3, n2) => {
      t.visibleTiles.has(n2) && this._markVectorTile(n2, false), this._prefetchVectorTile(n2, false);
    }), this._resolution = e2, t !== null && n.forEach((e3, n2) => {
      this._prefetchVectorTile(n2, true), t.visibleTiles.has(n2) && this._markVectorTile(n2, true);
    });
  }
  constructor(e2 = {}) {
    this.priority = Infinity, this.name = "MVT_ANNOTATIONS_PLUGIN";
    let { overlay: t, camera: n = null, driver: r = new Gs(), resolution: i2 = 50, horizonCutoff: a = 0.1, useIdleCallback: o2 = true } = e2;
    this.overlay = t, this.camera = n, this.driver = r, this.tiles = null, this._resolution = i2, this._horizonCutoff = a, this.useIdleCallback = o2, this._idleCallbackHandle = -1, this._measureChar = (e3) => this.driver.measureChar(e3), this._filterAnnotation = (e3, t2, n2) => this.driver.filterAnnotation(e3, t2, n2), this._driverVersion = -1, this.hierarchy = new $a(), this.occupancy = new ao(), this.anchorManager = new Zo(), this.pointManager = new ws(), this.settlingManager = new Ro(), this.tileLoadState = /* @__PURE__ */ new Map(), this.vectorTileInfo = /* @__PURE__ */ new Map(), this._tileContent = /* @__PURE__ */ new Map(), this.parseTileQueue = new Rs(), this.buildings = new _s(), this.debug = {
      occupancy: new Qo(this.occupancy),
      paths: new os(this.anchorManager),
      hierarchy: new Cs()
    };
  }
  async init(e2) {
    this.tiles = e2, this.driver.group.parent === null && (e2.group.add(this.driver.group), this.driver.group.updateMatrixWorld()), e2.group.add(this.buildings.group), this.buildings.group.updateMatrixWorld();
    let { overlay: t, occupancy: n, debug: r, hierarchy: i2, settlingManager: a, pointManager: o2, anchorManager: s2, parseTileQueue: c } = this;
    r.paths.group = e2.group, r.hierarchy.hierarchy = i2, r.hierarchy.tiles = e2, r.hierarchy.tiling = t.tiling, a.occupancy = n, a.tiles = e2, a.sampleBuildingHeight = (e3, t2) => this.buildings.sampleBuildingHeight(e3, t2), i2.loadTile = (e3, t2, n2) => this._loadVectorTile(e3, t2, n2), i2.unloadTile = (e3, t2, n2) => this._unloadVectorTile(e3, t2, n2), i2.canTileBeExclusive = (e3, t2, n2) => {
      let { annotations: r2 } = this._tileContent.get(`${e3}_${t2}_${n2}`);
      return r2.every((e4) => !(e4 instanceof To) || e4.ready || e4.inFrustum === false);
    }, t.init(), t.isReady || await t.whenReady(), this.driver.sortAnnotations && console.warn('MVTAnnotationsDriver: "sortAnnotations" has been deprecated. Implement "getAnnotationRank" instead.'), n.sortValueCallback = (e3) => {
      let t2 = +!n.isVisible(e3), r2 = Math.min(Math.max(Math.floor(this.driver.getAnnotationRank(e3)), 0), zs);
      return t2 * 4096 + r2;
    }, this._onVisibilityChange = ({ scene: e3, tile: t2, visible: n2 }) => {
      a.needsUpdate = true, this._markVectorTile(t2, n2);
    }, this._onUpdateAfter = () => {
      let { driver: t2, camera: l2, _measureChar: u } = this, d2 = t2.version !== this._driverVersion;
      if (this._driverVersion = t2.version, d2) {
        for (let e3 of o2.points) e3.enabled = t2.isAnnotationEnabled(e3.layer, e3.properties, 1);
        for (let e3 of s2.lines) e3.enabled = t2.isAnnotationEnabled(e3.layer, e3.properties, 2), e3.text = t2.getText(e3.properties), e3.updateCharacterWidthCache(u);
        for (let e3 of this.buildings.polygons) e3.generateGeometry(t2.getStyle(e3.layer, e3.properties));
        this.buildings.needsUpdate = true, a.needsUpdate = true, n.needsUpdate = true;
      }
      l2 !== null && (e2.getResolution(l2, n.resolution), n.matrix.copy(e2.group.matrixWorld), n.useEllipsoidSurface = !!e2.surface.isEllipsoid), i2.update(), c.update(), o2.update(), o2.added.forEach((e3) => {
        n.register(e3), a.register(e3);
      }), o2.removed.forEach((e3) => {
        n.unregister(e3), a.unregister(e3);
      }), o2.reset(), s2.update(), s2.added.forEach((e3) => {
        n.register(e3);
      }), s2.removed.forEach((e3) => {
        n.unregister(e3);
      }), s2.reset(), n.needsUpdate = n.needsUpdate || a.hasPendingWork, a.camera = l2, a.performSettleRaycast = t2.performSettleRaycast, a.elevationSource = t2.sampleCartographicElevation === null ? e2.plugins.find((e3) => e3.sampleCartographicElevation) || null : t2, a.update(), n.camera = l2, n.update(), d2 && (n.flush(), n.finishAnimations());
      let f = Ws(n.added), p = Ws(n.removed);
      this.driver.onPointsUpdate(f.points, p.points), this.driver.onLabelsUpdate(f.labels, p.labels), this.buildings.update(), this.buildings.changed && (this.buildings.changed = false, a.needsUpdate = true), (n.added.size > 0 || n.removed.size > 0 || this.buildings.isFading) && e2.dispatchEvent({ type: "needs-render" }), n.reset(), (n.hasPendingWork || a.hasPendingWork || c.hasPendingWork || this.buildings.isFading) && (e2.dispatchEvent({ type: "needs-update" }), this.useIdleCallback && this._idleCallbackHandle === -1 && (this._idleCallbackHandle = requestIdleCallback((e3) => {
        this._idleCallbackHandle = -1, n.needsUpdate = n.needsUpdate || a.hasPendingWork, c.update(e3.timeRemaining() * 0.9), a.update(e3.timeRemaining() * 0.9), n.update(e3.timeRemaining() * 0.9);
      }))), r.paths.camera = this.camera, r.occupancy.update(), r.paths.update(), r.hierarchy.update();
    }, this._onVectorTileToggle = ({ x: t2, y: n2, level: r2, visible: i3 }) => {
      e2.dispatchEvent({ type: "needs-update" });
      let a2 = `${t2}_${n2}_${r2}`;
      i3 ? this._showVectorTile(a2) : this._hideVectorTile(a2);
    }, this._onVectorTileExclusiveToggle = ({ x: t2, y: n2, level: r2, exclusive: i3 }) => {
      e2.dispatchEvent({ type: "needs-update" });
      let { annotations: a2 } = this.vectorTileInfo.get(`${t2}_${n2}_${r2}`);
      for (let e3 of a2) e3 instanceof To && (e3.displayed = i3, this.buildings.updateVisibility(e3));
    }, this._onTileDownloadStart = ({ tile: e3, url: t2 }) => {
      !/\.json$/i.test(t2) && !/\.subtree/i.test(t2) && this._initTileRange(e3);
    }, c.callback = (function* ({ x: n2, y: r2, level: i3, vectorTile: a2, info: o3, resolve: s3 }, c2) {
      let { _filterAnnotation: l2 } = this, { tiling: u } = t, d2 = [], f = u.getTileBounds(n2, r2, i3, true, false), p = u.getTileBounds(n2, r2, i3, false, false);
      for (let t2 in a2.layers) {
        let n3 = a2.layers[t2];
        for (let r3 = 0; r3 < n3.length; r3++) {
          c2() && (yield);
          let a3 = n3.feature(r3), { type: o4 } = a3;
          if (l2(t2, a3.properties, o4)) {
            if (o4 === 1) ds(a3, t2, i3, f, u, d2);
            else if (o4 === 2) ho(a3, t2, i3, f, p, u, e2.ellipsoid, d2);
            else if (o4 === 3) {
              let n4 = d2.length, r4 = this.driver.getStyle(t2, a3.properties);
              Eo(a3, t2, i3, f, u, e2.surface, d2);
              for (let e3 = n4, t3 = d2.length; e3 < t3; e3++) d2[e3].generateGeometry(r4);
            }
          }
        }
      }
      o3.annotations = d2, s3(o3), e2.dispatchEvent({ type: "needs-update" });
    }).bind(this), i2.addEventListener("toggle", this._onVectorTileToggle), i2.addEventListener("toggle-exclusive", this._onVectorTileExclusiveToggle), e2.addEventListener("update-after", this._onUpdateAfter), e2.addEventListener("tile-visibility-change", this._onVisibilityChange), e2.addEventListener("tile-download-start", this._onTileDownloadStart), e2.forEachLoadedModel((t2, n2) => {
      this.processTileModel(t2, n2), e2.visibleTiles.has(n2) && this._markVectorTile(n2, true);
    });
  }
  dispose() {
    let { debug: e2, tiles: t, hierarchy: n, driver: r, settlingManager: i2, parseTileQueue: a, tileLoadState: o2 } = this;
    e2.occupancy.dispose(), e2.paths.dispose(), r.group.removeFromParent(), r.dispose(), this.buildings.group.removeFromParent(), this.buildings.dispose(), n.removeEventListener("toggle", this._onVectorTileToggle), n.removeEventListener("toggle-exclusive", this._onVectorTileExclusiveToggle), t.removeEventListener("update-after", this._onUpdateAfter), t.removeEventListener("tile-visibility-change", this._onVisibilityChange), t.removeEventListener("tile-download-start", this._onTileDownloadStart), o2.forEach((e3, n2) => {
      t.visibleTiles.has(n2) && this._markVectorTile(n2, false), this._prefetchVectorTile(n2, false);
    }), a.clear(), this._tileContent.clear(), this._idleCallbackHandle !== -1 && (cancelIdleCallback(this._idleCallbackHandle), this._idleCallbackHandle = -1), i2.elevationSource = null;
  }
  disposeTile(e2) {
    this.tileLoadState.has(e2) && (this._prefetchVectorTile(e2, false), this.tileLoadState.delete(e2));
  }
  raycast(e2, t) {
    e2 !== this.settlingManager.raycaster && this.buildings.group.children.forEach((n) => {
      n.visible && (n.boundingSphere === null && n.computeBoundingSphere(), Vs.copy(n.boundingSphere).applyMatrix4(n.matrixWorld), e2.ray.intersectsSphere(Vs) && e2.intersectObject(n, false, t));
    });
  }
  async processTileModel(e2, t) {
    let { tiles: n, overlay: r } = this;
    if (this.tileLoadState.has(t)) return;
    r.isReady || await r.whenReady(), Bs.identity(), e2.parent !== null && Bs.copy(n.group.matrixWorldInverse), e2.updateMatrixWorld(true);
    let { range: i2 } = zt(Hs(e2), n.surface, Bs, r.projection);
    this.tileLoadState.set(t, i2), this._prefetchVectorTile(t, true);
  }
  _loadVectorTile(e2, t, n) {
    let { contentCache: r, _tileContent: i2, parseTileQueue: a } = this, o2 = `${e2}_${t}_${n}`, s2 = { annotations: null };
    i2.set(o2, s2);
    let c = (r2) => i2.get(o2) === s2 ? r2 ? new Promise((i3) => {
      a.add(o2, {
        x: e2,
        y: t,
        level: n,
        vectorTile: r2,
        info: s2,
        resolve: i3
      });
    }) : (s2.annotations = [], s2) : null, l2 = r.lock(e2, t, n);
    return l2 instanceof Promise ? l2.then(c) : l2 === null ? (i2.delete(o2), null) : c(l2);
  }
  _unloadVectorTile(e2, t, n) {
    let { contentCache: r, _tileContent: i2, parseTileQueue: a } = this, o2 = `${e2}_${t}_${n}`;
    i2.delete(o2), a.delete(o2), r.release(e2, t, n);
  }
  _showVectorTile(e2) {
    let { driver: t, vectorTileInfo: n, settlingManager: r, anchorManager: i2, pointManager: a, _tileContent: o2, _measureChar: s2 } = this, { annotations: c } = o2.get(e2), l2 = [];
    for (let n2 of c) n2 instanceof To ? (n2.tileKey = e2, this.buildings.add(n2), r.register(n2)) : n2 instanceof po ? (l2.push(n2), r.register(n2), n2.horizonCutoff = this._horizonCutoff, n2.enabled = t.isAnnotationEnabled(n2.layer, n2.properties, 2), n2.text = t.getText(n2.properties), n2.updateCharacterWidthCache(s2)) : (a.add(n2), n2.horizonCutoff = this._horizonCutoff, n2.enabled = t.isAnnotationEnabled(n2.layer, n2.properties, 1));
    i2.addLines(l2), n.set(e2, { annotations: c });
  }
  _hideVectorTile(e2) {
    let { vectorTileInfo: t, settlingManager: n, anchorManager: r, pointManager: i2 } = this, { annotations: a } = t.get(e2);
    t.delete(e2);
    let o2 = [];
    for (let e3 of a) e3 instanceof po ? (o2.push(e3), n.unregister(e3)) : e3 instanceof To ? (this.buildings.delete(e3), n.unregister(e3)) : i2.delete(e3);
    r.deleteLines(o2);
  }
  _initTileRange(e2) {
    let { overlay: t, tileLoadState: n } = this;
    if (!t.isReady || n.has(e2) || !e2.boundingVolume.region) return;
    let [r, i2, a, o2] = e2.boundingVolume.region, s2 = [
      r,
      i2,
      a,
      o2
    ];
    s2 = t.projection.clampToBounds(s2), s2 = t.projection.fromCartographicToNormalizedRange(s2), n.set(e2, s2), this._prefetchVectorTile(e2, true);
  }
  _prefetchVectorTile(e2, t) {
    let n = this.tileLoadState.get(e2);
    this._forEachTileInBounds(n, (e3, n2, r) => {
      this.hierarchy.setPrefetchState(e3, n2, r, t);
    });
  }
  _markVectorTile(e2, t) {
    let n = this.tileLoadState.get(e2);
    n !== void 0 && this._forEachTileInBounds(n, (e3, n2, r) => {
      this.hierarchy.setTargetState(e3, n2, r, t);
    });
  }
  _forEachTileInBounds(e2, t) {
    let { overlay: n, resolution: r } = this, { tiling: i2 } = n, a = n.calculateLevel(e2, r);
    if (!n.isReady) throw Error("MVTAnnotationsPlugin: overlay is not ready.");
    Lt(e2, a, i2, t);
  }
};
var qs = class {
  constructor() {
    this.name = "TILESET_METADATA_PLUGIN", this.tiles = null, this._schemas = /* @__PURE__ */ new WeakMap(), this._abortController = new AbortController();
  }
  init(e2) {
    this.tiles = e2, e2.traverse((e3) => {
      let t = e3.internal?.tileset;
      return t && this._getSchemaInfo(t), false;
    }, null, false);
  }
  preprocessTileset(e2) {
    return this._initSchema(e2).promise;
  }
  getTilesetMetadata(e2 = null, t = {}) {
    e2 ||= this.tiles.root;
    let n = Js(e2);
    return this._readEntities(n, [n.metadata], t);
  }
  getTileMetadata(e2, t = {}) {
    let n = Js(e2);
    return this._readEntities(n, [e2.metadata], t);
  }
  getContentMetadata(e2, t = {}) {
    let n = Js(e2), r = e2.content;
    if (!r) return null;
    let i2 = null;
    return n.groups && r.group !== void 0 && (i2 = n.groups[r.group]), this._readEntities(n, [i2, r.metadata], t);
  }
  getStatistics(e2 = null) {
    return e2 ||= this.tiles.root, Js(e2).statistics || null;
  }
  dispose() {
    this._abortController.abort();
  }
  _getSchemaInfo(e2) {
    return this._schemas.get(e2) || this._initSchema(e2);
  }
  _initSchema(e2) {
    let t = {
      classes: null,
      error: null,
      promise: null
    };
    if (this._schemas.set(e2, t), !e2.schemaUri) return t.classes = Ys(e2.schema || {}), t;
    let { tiles: n } = this, { root: r } = e2, i2 = new URL(e2.schemaUri, r.internal.basePath + "/").toString();
    return n.invokeAllPlugins((e3) => i2 = e3.preprocessURL ? e3.preprocessURL(i2, null) : i2), t.promise = this._loadSchema(i2).then((e3) => {
      t.classes = Ys(e3);
    }).catch((a) => {
      t.error = a, a.name !== "AbortError" && (console.error("TilesetMetadataPlugin: Failed to load the metadata schema.", a), n.dispatchEvent({
        type: "load-error",
        tile: r.parent,
        tileset: e2,
        error: a,
        url: i2
      }));
    }), t;
  }
  async _loadSchema(e2) {
    let { tiles: t } = this, n = this._abortController.signal, r = await t.invokeOnePlugin((r2) => r2.fetchData && r2.fetchData(e2, {
      ...t.fetchOptions,
      signal: n
    }));
    if (!(r instanceof Response)) return r;
    if (!r.ok) throw Error(`TilesetMetadataPlugin: Failed to load "${e2}" with status ${r.status} : ${r.statusText}`);
    return r.json();
  }
  _readEntities(e2, t, n) {
    if (!t.some((e3) => e3)) return null;
    let { classes: r, error: i2 } = this._getSchemaInfo(e2);
    if (i2) throw Error("TilesetMetadataPlugin: The metadata schema of the tileset failed to load.", { cause: i2 });
    if (!r) throw Error("TilesetMetadataPlugin: The metadata schema of the tileset has not loaded yet.");
    let a = {}, o2 = {}, s2 = false;
    for (let e3 of t) {
      if (!e3) continue;
      let t2 = r[e3.class];
      if (!t2) continue;
      s2 = true;
      let n2 = e3.properties || {};
      for (let e4 in t2) a[e4] = t2[e4], o2[e4] = n2[e4];
    }
    if (!s2) return null;
    Pr(a, n);
    for (let e3 in a) n[e3] = Zs(a[e3], o2[e3], n[e3]);
    return n;
  }
};
function Js(e2) {
  for (; e2; ) {
    if (e2.internal.tileset) return e2.internal.tileset;
    e2 = e2.parent;
  }
  throw Error("TilesetMetadataPlugin: The tileset has not loaded yet.");
}
function Ys(e2) {
  let t = e2.enums || {}, n = {};
  for (let r in e2.classes || {}) {
    let i2 = e2.classes[r].properties || {}, a = {};
    for (let e3 in i2) a[e3] = new Ir(t, i2[e3], null);
    n[r] = a;
  }
  return n;
}
function Xs(e2, t, n) {
  return Sr(e2.type) || Cr(e2.type) ? n.fromArray(t) : t;
}
function Zs(e2, t, n) {
  if (t == null) return e2.resolveDefault(n);
  if (e2.array) {
    n = e2.shapeToProperty(n, t.length);
    for (let r = 0, i2 = t.length; r < i2; r++) n[r] = Xs(e2, t[r], n[r]);
  } else n = Xs(e2, t, e2.shapeToProperty(n));
  return e2.isNoData(n) ? e2.resolveDefault(n) : e2.adjustValueScaleOffset(n);
}
var Qs = new Color();
function $s(e2, t) {
  let n = "r/", r = e2.slice(1), i2 = Math.floor(r.length / t);
  for (let e3 = 0; e3 < i2; e3++) n += r.substr(e3 * t, t) + "/";
  return n.slice(0, -1);
}
var ec = {
  POSITION_CARTESIAN: {
    name: "position",
    size: 12,
    type: "int32"
  },
  COLOR_PACKED: {
    name: "rgba",
    size: 4,
    type: "uint8"
  },
  RGB: {
    name: "rgb",
    size: 3,
    type: "uint8"
  },
  RGBA: {
    name: "rgba",
    size: 4,
    type: "uint8"
  },
  INTENSITY: {
    name: "intensity",
    size: 2,
    type: "uint16"
  },
  INTENSITY_GRADIENT: {
    name: "intensity gradient",
    size: 2,
    type: "uint16"
  },
  CLASSIFICATION: {
    name: "classification",
    size: 1,
    type: "uint8"
  },
  NORMAL_FLOATS: {
    name: "normal floats",
    size: 12,
    type: "float32"
  },
  NORMAL_SPHEREMAPPED: {
    name: "normal spheremapped",
    size: 2,
    type: "uint8"
  },
  NORMAL_OCT16: {
    name: "normal oct16",
    size: 2,
    type: "uint8"
  },
  GPS_TIME: {
    name: "gps-time",
    size: 8,
    type: "float64"
  },
  RETURN_NUMBER: {
    name: "return number",
    size: 1,
    type: "uint8"
  },
  NUMBER_OF_RETURNS: {
    name: "number of returns",
    size: 1,
    type: "uint8"
  },
  SOURCE_ID: {
    name: "point source id",
    size: 2,
    type: "uint16"
  },
  RGB565: {
    name: "rgb565",
    size: 2,
    type: "uint16"
  }
};
function tc(e2) {
  return e2.map((e3) => {
    if (typeof e3 == "string") return ec[e3];
    let t = ec[e3.name], n = e3.size ?? e3.elements * e3.elementSize;
    return t ? {
      ...t,
      size: n
    } : {
      name: e3.name.toLowerCase(),
      size: n,
      type: e3.type
    };
  });
}
function nc(e2) {
  let { scale: t } = e2, n = e2.boundingBox;
  return {
    spacing: e2.spacing,
    hierarchyStepSize: e2.hierarchyStepSize,
    scale: [
      t,
      t,
      t
    ],
    boundingBox: {
      min: [
        n.lx,
        n.ly,
        n.lz
      ],
      max: [
        n.ux,
        n.uy,
        n.uz
      ]
    },
    attributes: tc(e2.pointAttributes)
  };
}
function rc(e2, t, n) {
  let r = new DataView(e2), i2 = [t], a = 0;
  for (let t2 = 0; a + 5 <= e2.byteLength; t2++, a += 5) {
    let e3 = r.getUint8(a), o2 = r.getUint32(a + 1, true), s2 = i2[t2];
    n.set(s2, {
      childMask: e3,
      numPoints: o2
    });
    for (let t3 = 0; t3 < 8; t3++) e3 & 1 << t3 && i2.push(s2 + t3);
  }
}
function ic(e2, t) {
  for (let n = 0, r = e2.length; n < r; n++) {
    let [r2, i2] = e2[n];
    t.set(r2, {
      childMask: 0,
      numPoints: i2
    });
  }
  t.forEach((e3, n) => {
    if (n.length > 1) {
      let e4 = t.get(n.slice(0, -1));
      e4.childMask |= 1 << parseInt(n.charAt(n.length - 1));
    }
  });
}
function ac(e2, t, n, r, i2) {
  let a = new DataView(e2, n, r), o2 = [t], s2 = 0;
  for (let t2 = 0; s2 + 22 <= r; t2++, s2 += 22) {
    let n2 = a.getUint8(s2), r2 = a.getUint8(s2 + 1), c = a.getUint32(s2 + 2, true), l2 = a.getBigInt64(s2 + 6, true), u = a.getBigInt64(s2 + 14, true), d2 = o2[t2];
    if (n2 === 2 && t2 !== 0) ac(e2, d2, Number(l2), Number(u), i2);
    else {
      u === 0n && (c = 0), i2.set(d2, {
        childMask: r2,
        numPoints: c,
        byteOffset: l2,
        byteSize: u
      });
      for (let e3 = 0; e3 < 8; e3++) r2 & 1 << e3 && o2.push(d2 + e3);
    }
  }
}
function oc(e2, t, n) {
  let r = (e2[0] + t[0]) / 2, i2 = (e2[1] + t[1]) / 2, a = (e2[2] + t[2]) / 2;
  return [[
    n & 4 ? r : e2[0],
    n & 2 ? i2 : e2[1],
    n & 1 ? a : e2[2]
  ], [
    n & 4 ? t[0] : r,
    n & 2 ? t[1] : i2,
    n & 1 ? t[2] : a
  ]];
}
var sc = class {
  constructor() {
    this.fetchOptions = {}, this.version = null, this.metadata = null, this.hierarchy = null, this._dataDirUrl = null, this._octreeUrl = null, this._loadedChunks = null, this._inlineHierarchy = false;
  }
  fetchData(e2, t) {
    return fetch(e2, t);
  }
  async _fetchBuffer(e2, t) {
    let n = await this.fetchData(e2, t);
    if (!n.ok) throw Error(`PotreeLoader: Could not fetch "${e2}" with status ${n.status}`);
    return n.arrayBuffer();
  }
  async load(e2) {
    let t = e2.split("/").pop(), n = e2.slice(0, e2.lastIndexOf("/") + 1), r = t === "metadata.json" ? 2 : 1, i2 = await this.fetchData(e2, this.fetchOptions);
    if (!i2.ok) throw Error(`PotreeLoader: Could not fetch "${e2}" with status ${i2.status}`);
    let a = await i2.json();
    if (r === 2 && a.encoding && a.encoding !== "DEFAULT") throw Error(`PotreeLoader: "${a.encoding}" encoded point data is not supported`);
    if (r === 1 && !Array.isArray(a.pointAttributes)) throw Error(`PotreeLoader: "${a.pointAttributes}" node files are not supported`);
    this.version = r, this.metadata = r === 2 ? a : nc(a), this.hierarchy = /* @__PURE__ */ new Map(), r === 2 ? (this._octreeUrl = new URL("octree.bin", n).href, ac(await this._fetchBuffer(new URL("hierarchy.bin", n).href, this.fetchOptions), "r", 0, a.hierarchy.firstChunkSize, this.hierarchy)) : (this._dataDirUrl = new URL(a.octreeDir + "/", n).href, this._inlineHierarchy = !!a.hierarchy, this._inlineHierarchy ? ic(a.hierarchy, this.hierarchy) : (rc(await this._fetchBuffer(new URL("r/r.hrc", this._dataDirUrl).href, this.fetchOptions), "r", this.hierarchy), this._loadedChunks = /* @__PURE__ */ new Set(["r"])));
  }
  async loadNodeData(e2, t = {}) {
    let n = this.hierarchy.get(e2), r = {
      ...this.fetchOptions,
      ...t
    };
    if (this.version === 2) {
      if (n.byteSize === 0n) return new ArrayBuffer(0);
      let e3 = n.byteOffset, t2 = n.byteOffset + n.byteSize - 1n;
      return this._fetchBuffer(this._octreeUrl, {
        ...r,
        headers: {
          ...r.headers,
          Range: `bytes=${e3}-${t2}`
        }
      });
    }
    if (this._inlineHierarchy) return this._fetchBuffer(`${this._dataDirUrl}${e2}.bin`, r);
    {
      let { hierarchyStepSize: t2 } = this.metadata, n2 = e2.length - 1, i2 = $s(e2, t2);
      return n2 % t2 === 0 && !this._loadedChunks.has(e2) && (this._loadedChunks.add(e2), rc(await this._fetchBuffer(`${this._dataDirUrl}${i2}/${e2}.hrc`, r), e2, this.hierarchy)), this._fetchBuffer(`${this._dataDirUrl}${i2}/${e2}.bin`, r);
    }
  }
  parsePointData(e2, t, n, r) {
    let { attributes: i2, scale: a, offset: o2 } = this.metadata, s2 = 0, c = i2.map((e3) => {
      let t2 = s2;
      return s2 += e3.size, t2;
    }), l2 = Math.floor(e2.byteLength / s2), u = new Vector3((n[0] + r[0]) / 2, (n[1] + r[1]) / 2, (n[2] + r[2]) / 2), p = i2.findIndex((e3) => e3.name === "position"), m = i2.findIndex((e3) => e3.name === "rgb" || e3.name === "rgba"), h = i2.findIndex((e3) => e3.name === "intensity"), g = new Float32Array(l2 * 3), _2 = m === -1 ? null : new Float32Array(l2 * 3), v = h === -1 ? null : new Float32Array(l2), y = new DataView(e2), b = this.version === 1 ? n : o2;
    for (let e3 = 0; e3 < l2; e3++) {
      let t2 = e3 * s2, n2 = t2 + c[p];
      if (g[e3 * 3] = y.getInt32(n2, true) * a[0] + b[0] - u.x, g[e3 * 3 + 1] = y.getInt32(n2 + 4, true) * a[1] + b[1] - u.y, g[e3 * 3 + 2] = y.getInt32(n2 + 8, true) * a[2] + b[2] - u.z, m !== -1) {
        let n3 = i2[m], r2 = t2 + c[m];
        n3.type === "uint16" ? (Qs.setRGB(y.getUint16(r2, true) / 65535, y.getUint16(r2 + 2, true) / 65535, y.getUint16(r2 + 4, true) / 65535, SRGBColorSpace), Qs.toArray(_2, e3 * 3)) : (Qs.setRGB(y.getUint8(r2) / 255, y.getUint8(r2 + 1) / 255, y.getUint8(r2 + 2) / 255, SRGBColorSpace), Qs.toArray(_2, e3 * 3));
      }
      if (h !== -1) {
        let n3 = t2 + c[h];
        v[e3] = y.getUint16(n3, true) / 65535;
      }
    }
    let x2 = new BufferGeometry();
    return x2.setAttribute("position", new BufferAttribute(g, 3)), _2 && x2.setAttribute("color", new BufferAttribute(_2, 3)), v && x2.setAttribute("intensity", new BufferAttribute(v, 1)), {
      geometry: x2,
      center: u
    };
  }
};
var cc = class extends PointsMaterial {
  get isPointCloudMaterial() {
    return true;
  }
  get activeNodes() {
    return this.uniforms.uActiveNodes.value;
  }
  set activeNodes(e2) {
    let t = this.uniforms.uActiveNodes.value !== null;
    this.uniforms.uActiveNodes.value = e2, t !== (e2 !== null) && this._updateDefines();
  }
  get pointShape() {
    return this._pointShape;
  }
  set pointShape(e2) {
    e2 !== this._pointShape && (this._pointShape = e2, this._updateDefines());
  }
  get minPointSize() {
    return this.uniforms.uMinPointSize.value;
  }
  set minPointSize(e2) {
    this.uniforms.uMinPointSize.value = e2;
  }
  get maxPointSize() {
    return this.uniforms.uMaxPointSize.value;
  }
  set maxPointSize(e2) {
    this.uniforms.uMaxPointSize.value = e2;
  }
  get edlStrength() {
    return this.uniforms.uEdlStrength.value;
  }
  set edlStrength(e2) {
    let t = this.uniforms.uEdlStrength.value > 0;
    this.uniforms.uEdlStrength.value = e2, t !== e2 > 0 && this._updateDefines();
  }
  get edlRadius() {
    return this.uniforms.uEdlRadius.value;
  }
  set edlRadius(e2) {
    this.uniforms.uEdlRadius.value = e2;
  }
  get edlTexture() {
    return this.uniforms.uEdlTexture.value;
  }
  set edlTexture(e2) {
    this.uniforms.uEdlTexture.value = e2;
  }
  get edlResolution() {
    return this.uniforms.uEdlResolution.value;
  }
  get edlDepthPass() {
    return this.uniforms.uEdlDepthPass.value;
  }
  set edlDepthPass(e2) {
    this.uniforms.uEdlDepthPass.value = e2;
  }
  get nodeTransform() {
    return this.uniforms.uNodeTransform.value;
  }
  get tileId() {
    return this.uniforms.uTileId.value;
  }
  set tileId(e2) {
    this.uniforms.uTileId.value = e2;
  }
  get debugColorMode() {
    return this._debugColorMode;
  }
  set debugColorMode(e2) {
    e2 !== this._debugColorMode && (this._debugColorMode = e2, this._updateDefines());
  }
  constructor(e2 = {}) {
    let { pointShape: t = "round", minPointSize: n = 2, maxPointSize: r = 50, debugColorMode: i2 = "none", edlStrength: a = 0, edlRadius: o2 = 1.4, ...s2 } = e2;
    super(s2), this._pointShape = t, this._debugColorMode = i2, this.defines = {}, this.uniforms = {
      uActiveNodes: { value: null },
      uNodeTransform: { value: new Matrix4() },
      uMinPointSize: { value: n },
      uMaxPointSize: { value: r },
      uTileId: { value: 0 },
      uEdlTexture: { value: null },
      uEdlResolution: { value: new Vector2(1, 1) },
      uEdlStrength: { value: a },
      uEdlRadius: { value: o2 },
      uEdlDepthPass: { value: false }
    }, this._updateDefines(), this.onBeforeCompile = (e3) => {
      Object.assign(e3.uniforms, this.uniforms), e3.vertexShader = e3.vertexShader.replace("uniform float size;", `
						uniform float size;
						uniform float uMinPointSize;
						uniform float uMaxPointSize;

						varying vec3 vViewPosition;
						varying float vRadius;
						varying float vNodeId;
						varying float vDepth;
						varying float vLogDepth;

						#ifdef LOD_SIZING

						uniform usampler2D uActiveNodes;
						uniform mat4 uNodeTransform;

						// number of set bits below the given bit index
						uint numberOfOnes( uint mask, int index ) {

							uint bitsBelow = mask & ( ( 1u << uint( index ) ) - 1u );
							uint count = 0u;
							for ( int i = 0; i < 8; i ++ ) {

								count += ( bitsBelow >> uint( i ) ) & 1u;

							}

							return count;

						}

						// Walks the hierarchy texture, returning the deepest active depth (x) and an id
						// for that node (y). The id comes from the octant path so it stays stable as
						// the texture is re-encoded. Adapted from "getLOD" in potree's pointcloud.vs.
						vec2 getActiveDepth( vec3 posInNode ) {

							int textureWidth = textureSize( uActiveNodes, 0 ).x;
							vec3 offset = vec3( 0.0 );
							int nodeIndex = 0;
							uint nodePath = 0u;
							int depth = 0;
							for ( ; depth < 20; depth ++ ) {

								uvec4 value = texelFetch( uActiveNodes, ivec2( nodeIndex % textureWidth, nodeIndex / textureWidth ), 0 );

								// octant of the current node containing the point
								float nodeSize = 1.0 / pow( 2.0, float( depth ) );
								vec3 index3d = floor( ( posInNode - offset ) / nodeSize + 0.5 );
								int octant = int( 4.0 * index3d.x + 2.0 * index3d.y + index3d.z );
								uint octantMask = 1u << uint( octant );

								// stop when the octant holds no active child
								uint childMask = value.r;
								if ( ( childMask & octantMask ) == 0u ) {

									break;

								}

								// child texel: the first child offset plus the active siblings below it
								nodeIndex += int( value.g * 256u + value.b + numberOfOnes( childMask, octant ) );
								offset += nodeSize * 0.5 * index3d;

								// offset by one so trailing zeroes still change the id
								nodePath = nodePath * 8u + uint( octant ) + 1u;

							}

							// kept under 2^24 so the id survives the trip through a float varying
							return vec2( float( depth ), float( nodePath % 16777216u ) );

						}

						#endif
					`).replace("#include <logdepthbuf_vertex>", `
						vec2 activeResult = vec2( 0.0 );
						#ifdef LOD_SIZING

							activeResult = getActiveDepth( ( uNodeTransform * vec4( position, 1.0 ) ).xyz );

						#endif

						float worldSize = size / pow( 2.0, activeResult.x );

						// three's "scale" omits the 1 / tan( fov / 2 ) term, so its attenuation is
						// not world scale. The projection y scale restores it, as potree does.
						// Orthographic projections have no distance falloff at all.
						float projFactor = scale * projectionMatrix[ 1 ][ 1 ];
						if ( isPerspectiveMatrix( projectionMatrix ) ) {

							projFactor /= - mvPosition.z;

						}

						#ifdef USE_SIZEATTENUATION

							gl_PointSize = worldSize * projFactor;
							gl_PointSize = max( gl_PointSize, uMinPointSize );

							// a world size point seen from very close covers thousands of pixels and a
							// cloud of them stalls on fill rate, so the projected size can be capped
							if ( uMaxPointSize > 0.0 ) {

								gl_PointSize = min( gl_PointSize, uMaxPointSize );

							}

						#else

							// without attenuation "size" is in pixels, as PointsMaterial draws it
							gl_PointSize = max( size, uMinPointSize );

						#endif

						vViewPosition = mvPosition.xyz;
						vNodeId = activeResult.y;
						vDepth = activeResult.x;

						// half the world size the sprite covers, including the pixel clamp
						vRadius = 0.5 * gl_PointSize / projFactor;
						vLogDepth = log2( - mvPosition.z );

						#include <logdepthbuf_vertex>
					`), e3.fragmentShader = e3.fragmentShader.replace("uniform float opacity;", `
					uniform float opacity;
					uniform mat4 projectionMatrix;
					uniform float uTileId;

					varying vec3 vViewPosition;
					varying float vRadius;
					varying float vNodeId;
					varying float vDepth;
					varying float vLogDepth;

					#ifdef EDL_ENABLED

						uniform sampler2D uEdlTexture;
						uniform vec2 uEdlResolution;
						uniform float uEdlStrength;
						uniform float uEdlRadius;
						uniform bool uEdlDepthPass;

						// Darken by how far this point sits behind a ring of neighbors in the
						// pre-pass target. Adapted from potree's "edl.fs".
						float edlShade( float logDepth ) {

							vec2 uv = gl_FragCoord.xy / uEdlResolution;
							vec2 uvRadius = uEdlRadius / uEdlResolution;

							float sum = 0.0;
							for ( int i = 0; i < 8; i ++ ) {

								float angle = 6.2831853 * float( i ) / 8.0;
								vec2 offset = uvRadius * vec2( cos( angle ), sin( angle ) );
								float neighborDepth = texture2D( uEdlTexture, uv + offset ).r;

								// zero means nothing was drawn there, so it contributes nothing
								if ( neighborDepth != 0.0 ) {

									sum += max( 0.0, logDepth - neighborDepth );

								}

							}

							return exp( - ( sum / 8.0 ) * 300.0 * uEdlStrength );

						}

					#endif

					// spread sequential ids into visually distinct colors
					vec3 idToColor( float id ) {

						return vec3(
							fract( sin( id * 12.9898 ) * 43758.5453 ),
							fract( sin( id * 78.2330 ) * 12543.2341 ),
							fract( sin( id * 3.7010 ) * 26445.3450 )
						);

					}
					`).replace("#include <color_fragment>", "\n					#include <color_fragment>\n\n					#ifdef DEBUG_NODE_COLORS\n\n						diffuseColor.rgb = idToColor( vNodeId + 1.0 );\n\n					#endif\n\n					// the tile the point came from, rather than the node it is sized by\n					#ifdef DEBUG_TILE_COLORS\n\n						diffuseColor.rgb = idToColor( uTileId + 1.0 );\n\n					#endif\n\n					// one hue per level\n					#ifdef DEBUG_DEPTH_COLORS\n\n						float hue = vDepth / 8.0;\n						diffuseColor.rgb = clamp( abs( fract( hue + vec3( 0.0, 2.0 / 3.0, 1.0 / 3.0 ) ) * 6.0 - 3.0 ) - 1.0, 0.0, 1.0 );\n\n					#endif\n					").replace("#include <colorspace_fragment>", "\n					#include <colorspace_fragment>\n\n					#ifdef EDL_ENABLED\n\n						// shade after the color space conversion so the falloff lands on the\n						// encoded color, as potree's post process does\n						gl_FragColor.rgb *= edlShade( vLogDepth );\n\n					#endif\n					").replace("#include <clipping_planes_fragment>", "\n					#include <clipping_planes_fragment>\n\n					#if defined( ROUND_POINTS ) || defined( SPHERE_POINTS )\n\n						vec2 pointOffset = gl_PointCoord * 2.0 - 1.0;\n\n					#endif\n\n					#ifdef ROUND_POINTS\n\n						// discard the sprite corners so points draw as circles\n						if ( dot( pointOffset, pointOffset ) > 1.0 ) discard;\n\n					#endif\n\n					#ifdef SPHERE_POINTS\n\n						// Intersect the view ray with the point's sphere and write that depth so\n						// overlapping points meet as solid spheres rather than flat discs. The\n						// fragment sits on the sprite plane, at the point's depth, so perspective\n						// rays run from the eye through it and orthographic rays run from it.\n						bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n						vec3 spritePosition = vViewPosition + vec3( pointOffset * vRadius, 0.0 );\n						vec3 rayOrigin = isPerspective ? vec3( 0.0 ) : spritePosition;\n						vec3 rayDirection = isPerspective ? normalize( spritePosition ) : vec3( 0.0, 0.0, - 1.0 );\n\n						vec3 centerOffset = rayOrigin - vViewPosition;\n						float halfB = dot( centerOffset, rayDirection );\n						float disc = halfB * halfB - dot( centerOffset, centerOffset ) + vRadius * vRadius;\n						if ( disc < 0.0 ) discard;\n\n						vec3 hitPosition = rayOrigin + rayDirection * ( - halfB - sqrt( disc ) );\n						vec4 clipPosition = projectionMatrix * vec4( hitPosition, 1.0 );\n						gl_FragDepth = ( clipPosition.z / clipPosition.w ) * 0.5 + 0.5;\n\n					#endif\n\n					#ifdef EDL_ENABLED\n\n						// the pre-pass only needs the log depth, so return before the color work\n						if ( uEdlDepthPass ) {\n\n							gl_FragColor = vec4( vLogDepth, 0.0, 0.0, 1.0 );\n							return;\n\n						}\n\n					#endif\n					");
    };
  }
  _updateDefines() {
    let e2 = {};
    this.uniforms.uActiveNodes.value !== null && (e2.LOD_SIZING = ""), this.uniforms.uEdlStrength.value > 0 && (e2.EDL_ENABLED = ""), this._pointShape === "round" && (e2.ROUND_POINTS = ""), this._pointShape === "sphere" && (e2.SPHERE_POINTS = ""), this._debugColorMode === "node" && (e2.DEBUG_NODE_COLORS = ""), this._debugColorMode === "depth" && (e2.DEBUG_DEPTH_COLORS = ""), this._debugColorMode === "tile" && (e2.DEBUG_TILE_COLORS = ""), this.defines = e2, this.needsUpdate = true;
  }
};
function lc(e2) {
  let t = 0;
  for (let n = 0, r = e2.length; n < r; n++) t = (t * 8 + parseInt(e2[n]) + 1) % 16777216;
  return t;
}
function uc(e2, t, n, r) {
  let i2 = "";
  for (let a = e2 - 1; a >= 0; a--) i2 += 4 * (t >> a & 1) + 2 * (n >> a & 1) + (r >> a & 1);
  return i2;
}
var dc = class extends DataTexture {
  constructor() {
    super(new Uint8Array(4), 1, 1, RGBAIntegerFormat, UnsignedByteType);
  }
  update(e2) {
    let t = /* @__PURE__ */ new Set([""]);
    for (let n2 of e2) for (let e3 = n2.length; e3 > 0 && !t.has(n2.slice(0, e3)); e3--) t.add(n2.slice(0, e3));
    let n = [...t].sort((e3, t2) => e3.length === t2.length ? e3 < t2 ? -1 : 1 : e3.length - t2.length), r = Math.ceil(Math.sqrt(n.length));
    r > this.image.width && (this.image = {
      data: new Uint8Array(r * r * 4),
      width: r,
      height: r
    }, this.dispose());
    let { data: i2 } = this.image;
    i2.fill(0);
    let a = /* @__PURE__ */ new Map();
    for (let e3 = 0, t2 = n.length; e3 < t2; e3++) {
      let t3 = n[e3];
      if (a.set(t3, e3), e3 === 0) continue;
      let r2 = a.get(t3.slice(0, -1));
      if (i2[r2 * 4] === 0) {
        let t4 = e3 - r2;
        i2[r2 * 4 + 1] = t4 >> 8, i2[r2 * 4 + 2] = t4 & 255;
      }
      let o2 = parseInt(t3.charAt(t3.length - 1));
      i2[r2 * 4] |= 1 << o2;
    }
    this.needsUpdate = true;
  }
};
var fc = new Vector2();
var pc = new Color();
var mc = new Matrix4();
var hc = new Matrix4();
var gc = class extends Mesh {
  constructor(e2) {
    let t = new BufferGeometry();
    t.setDrawRange(0, 0), super(t, new MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false
    })), this.frustumCulled = false, this.renderOrder = -Infinity, this.onBeforeRender = e2;
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
};
var _c = class e {
  static SPACING_COVERAGE_FACTOR = 1.7;
  get adaptivePointSize() {
    return this._adaptivePointSize;
  }
  set adaptivePointSize(e2) {
    e2 !== this._adaptivePointSize && (this._adaptivePointSize = e2, this._updateMaterials());
  }
  get pointScale() {
    return this._pointScale;
  }
  set pointScale(e2) {
    e2 !== this._pointScale && (this._pointScale = e2, this._updateMaterials());
  }
  get pointShape() {
    return this._pointShape;
  }
  set pointShape(e2) {
    e2 !== this._pointShape && (this._pointShape = e2, this._updateMaterials());
  }
  get minPointSize() {
    return this._minPointSize;
  }
  set minPointSize(e2) {
    e2 !== this._minPointSize && (this._minPointSize = e2, this._updateMaterials());
  }
  get maxPointSize() {
    return this._maxPointSize;
  }
  set maxPointSize(e2) {
    e2 !== this._maxPointSize && (this._maxPointSize = e2, this._updateMaterials());
  }
  get edlStrength() {
    return this._edlStrength;
  }
  set edlStrength(e2) {
    e2 !== this._edlStrength && (this._edlStrength = e2, this._updateMaterials());
  }
  get edlRadius() {
    return this._edlRadius;
  }
  set edlRadius(e2) {
    this._edlRadius = e2;
  }
  get debugColorMode() {
    return this._debugColorMode;
  }
  set debugColorMode(e2) {
    e2 !== this._debugColorMode && (this._debugColorMode = e2, this._updateMaterials());
  }
  constructor(e2 = {}) {
    let { pointShape: t = "round", minPointSize: n = 2, maxPointSize: r = 50, edlStrength: i2 = 0, edlRadius: a = 1.4, debugColorMode: o2 = "none", adaptivePointSize: s2 = false, pointScale: c = 1 } = e2;
    this.name = "POINT_CLOUD_EFFECTS_PLUGIN", this.tiles = null, this._pointShape = t, this._minPointSize = n, this._maxPointSize = r, this._debugColorMode = o2, this._edlStrength = i2, this._edlRadius = a, this._adaptivePointSize = s2, this._pointScale = c, this._activeNodesTextures = /* @__PURE__ */ new Map(), this._materialInfo = /* @__PURE__ */ new Map(), this._activeSetDirty = false, this._onUpdateAfter = () => {
      this._activeSetDirty && (this._activeSetDirty = false, this._updateActiveNodes());
    }, this._edlTarget = new WebGLRenderTarget(1, 1, {
      format: RedFormat,
      type: FloatType,
      minFilter: NearestFilter,
      magFilter: NearestFilter
    }), this._edlGroup = new Group(), this._edlGroup.matrixWorldAutoUpdate = false, this._edlHook = new gc((e3, t2, n2) => this._renderDepthPass(e3, n2));
  }
  init(e2) {
    this.tiles = e2, e2.group.add(this._edlHook), e2.addEventListener("update-after", this._onUpdateAfter), e2.forEachLoadedModel((e3, t) => {
      this.processTileModel(e3, t);
    }), this._activeSetDirty = true;
  }
  dispose() {
    this.tiles.removeEventListener("update-after", this._onUpdateAfter), this._materialInfo.forEach((e2, t) => {
      t.activeNodes = null, t.edlStrength = 0, t.edlTexture = null, t.size = e2.originalSize, t.sizeAttenuation !== e2.originalSizeAttenuation && (t.sizeAttenuation = e2.originalSizeAttenuation, t.needsUpdate = true);
    }), this._materialInfo.clear(), this._activeNodesTextures.forEach(({ texture: e2 }) => e2.dispose()), this._activeNodesTextures.clear(), this._edlHook.removeFromParent(), this._edlHook.dispose(), this._edlTarget.dispose(), this.tiles = null;
  }
  setTileActive() {
    this._activeSetDirty = true;
  }
  disposeTile(e2) {
    this._activeSetDirty = true;
    let { scene: t } = e2.engineData;
    t && t.traverse((e3) => {
      this._materialInfo.delete(e3.material);
    });
    let n = this.getAdaptiveSizeRoot(e2), r = this._activeNodesTextures.get(n);
    r && r.tiles.delete(e2) && r.tiles.size === 0 && (r.texture.dispose(), this._activeNodesTextures.delete(n));
  }
  getAdaptiveSizeRoot(e2) {
    let t = e2.implicitTilingData;
    if (!t) return null;
    let { root: n } = t;
    return n.refine !== "ADD" || n.implicitTiling.subdivisionScheme !== "OCTREE" || !n.boundingVolume.box ? null : n;
  }
  getAdaptiveSizeOctant(e2) {
    let t = e2.implicitTilingData;
    return t ? uc(t.level, t.x, t.y, t.z) : null;
  }
  processTileModel(e2, t) {
    let n = this.getAdaptiveSizeRoot(t);
    e2.traverse((e3) => {
      if (!e3.isPoints) return;
      if (!e3.material.isPointCloudMaterial) {
        let t3 = e3.material;
        e3.material = new cc({
          color: t3.color,
          vertexColors: t3.vertexColors,
          size: t3.size,
          sizeAttenuation: t3.sizeAttenuation,
          map: t3.map,
          transparent: t3.transparent,
          opacity: t3.opacity
        }), t3.dispose();
      }
      let { material: t2 } = e3;
      this._materialInfo.set(t2, {
        adaptiveRoot: n,
        originalSize: t2.size,
        originalSizeAttenuation: t2.sizeAttenuation
      }), this._applyToMaterial(e3.material);
    }), n !== null && (this._getActiveNodesTextureInfo(n).tiles.add(t), this._initAdaptiveMaterials(e2, n, this.getAdaptiveSizeOctant(t)));
  }
  _renderDepthPass(e2, t) {
    if (this.edlStrength <= 0) return;
    let n = this._edlTarget;
    e2.getDrawingBufferSize(fc), (n.width !== fc.x || n.height !== fc.y) && n.setSize(fc.x, fc.y);
    let r = this._edlGroup.children;
    r.length = 0, this.tiles.group.traverseVisible((e3) => {
      if (!e3.isPoints || !e3.material.isPointCloudMaterial) return;
      r.push(e3);
      let { material: t2 } = e3;
      t2.edlTexture = null, t2.edlDepthPass = true;
    });
    let i2 = e2.getRenderTarget(), a = e2.getClearAlpha();
    e2.getClearColor(pc), e2.setRenderTarget(n), e2.setClearColor(0, 0), e2.clear(), e2.render(this._edlGroup, t), e2.setRenderTarget(i2), e2.setClearColor(pc, a), r.forEach((t2) => {
      let { material: r2 } = t2;
      r2.edlTexture = n.texture, r2.edlResolution.set(n.width, n.height), r2.edlRadius = this.edlRadius * e2.getPixelRatio(), r2.edlDepthPass = false;
    }), r.length = 0;
  }
  _getActiveNodesTextureInfo(e2) {
    return this._activeNodesTextures.has(e2) || this._activeNodesTextures.set(e2, {
      texture: new dc(),
      tiles: /* @__PURE__ */ new Set()
    }), this._activeNodesTextures.get(e2);
  }
  _initAdaptiveMaterials(e2, t, n) {
    let [r, i2, a, o2, s2, c, l2, u, d2, f, p, m] = t.boundingVolume.box;
    mc.set(2 * o2, 2 * l2, 2 * f, r - o2 - l2 - f, 2 * s2, 2 * u, 2 * p, i2 - s2 - u - p, 2 * c, 2 * d2, 2 * m, a - c - d2 - m, 0, 0, 0, 1).premultiply(t.engineData.transform).invert(), e2.updateMatrixWorld(true), hc.copy(e2.matrixWorld).invert().premultiply(e2.matrix), mc.multiply(hc);
    let h = lc(n);
    e2.traverse((e3) => {
      if (e3.isPoints) {
        let { material: t2 } = e3;
        t2.nodeTransform.multiplyMatrices(mc, e3.matrixWorld), t2.tileId = h;
      }
    });
  }
  _updateActiveNodes() {
    let { activeTiles: e2 } = this.tiles, t = [], n = (r) => {
      if (!r.traversal.active) return;
      if (e2.has(r)) {
        let e3 = this.getAdaptiveSizeOctant(r);
        e3 !== null && t.push(e3);
      }
      let { children: i2 } = r;
      for (let e3 = 0, t2 = i2.length; e3 < t2; e3++) n(i2[e3]);
    };
    this._activeNodesTextures.forEach(({ texture: e3 }, r) => {
      t.length = 0, n(r), e3.update(t);
    });
  }
  _applyToMaterial(t) {
    let { adaptiveRoot: n, originalSize: r, originalSizeAttenuation: i2 } = this._materialInfo.get(t);
    if (n !== null) {
      let { sizeAttenuation: a } = t;
      this.adaptivePointSize ? (t.activeNodes = this._getActiveNodesTextureInfo(n).texture, t.size = n.geometricError * e.SPACING_COVERAGE_FACTOR * this.pointScale, t.sizeAttenuation = true) : (t.activeNodes = null, t.size = r, t.sizeAttenuation = i2), t.sizeAttenuation !== a && (t.needsUpdate = true);
    }
    t.pointShape = this.pointShape, t.minPointSize = this.minPointSize, t.maxPointSize = this.maxPointSize, t.debugColorMode = this.debugColorMode, t.edlStrength = this.edlStrength;
  }
  _updateMaterials() {
    this.tiles && this.tiles.forEachLoadedModel((e2) => {
      e2.traverse((e3) => {
        e3.material && e3.material.isPointCloudMaterial && this._applyToMaterial(e3.material);
      });
    });
  }
};
function vc(e2) {
  return e2.split("/").pop().replace(/\.potree$/, "");
}
function yc(e2, t) {
  return [
    (e2[0] + t[0]) / 2,
    (e2[1] + t[1]) / 2,
    (e2[2] + t[2]) / 2,
    (t[0] - e2[0]) / 2,
    0,
    0,
    0,
    (t[1] - e2[1]) / 2,
    0,
    0,
    0,
    (t[2] - e2[2]) / 2
  ];
}
function bc(e2) {
  let [t, n, r, i2, , , , a, , , , o2] = e2;
  return [[
    t - i2,
    n - a,
    r - o2
  ], [
    t + i2,
    n + a,
    r + o2
  ]];
}
var xc = class extends _c {
  constructor(e2 = {}) {
    super({
      adaptivePointSize: true,
      ...e2
    });
    let { url: t = null, useRecommendedSettings: n = true } = e2;
    this.name = "POTREE_PLUGIN", this.priority = -1e3, this.url = t, this.loader = null, this.useRecommendedSettings = n;
  }
  init(e2) {
    super.init(e2), this.useRecommendedSettings && (e2.errorTarget = 1);
    let t = new sc();
    t.fetchOptions = e2.fetchOptions, t.fetchData = (t2, n) => e2.invokeOnePlugin((e3) => e3.fetchData && e3.fetchData(t2, n)), this.loader = t;
  }
  dispose() {
    super.dispose(), this.loader = null;
  }
  async loadRootTileset() {
    let { tiles: e2, url: t, loader: n } = this, r = new URL(t ?? e2.rootURL, location.href).href;
    e2.invokeAllPlugins((e3) => {
      r = e3.preprocessURL ? e3.preprocessURL(r, null) : r;
    }), await n.load(r);
    let { spacing: i2, boundingBox: a } = n.metadata, o2 = {
      asset: { version: "1.1" },
      geometricError: Infinity,
      root: {
        refine: "ADD",
        geometricError: i2,
        boundingVolume: { box: yc(a.min, a.max) },
        content: { uri: "r.potree" },
        children: []
      }
    };
    return await e2.preprocessTileset(o2, r.slice(0, r.lastIndexOf("/") + 1)), o2;
  }
  fetchData(e2, t) {
    return /\.potree$/.test(e2) ? this.loader.loadNodeData(vc(e2), t) : null;
  }
  parseToMesh(e2, t, n, r) {
    if (n !== "potree") return null;
    let i2 = vc(r), [a, o2] = bc(t.boundingVolume.box), { geometry: s2, center: c } = this.loader.parsePointData(e2, i2, a, o2), l2 = new cc({
      vertexColors: !!s2.attributes.color,
      size: t.geometricError * _c.SPACING_COVERAGE_FACTOR * this.pointScale
    }), u = new Points(s2, l2);
    return u.position.copy(c), u.updateMatrix(), this._expandChildren(t, i2), u;
  }
  disposeTile(e2) {
    super.disposeTile(e2);
    let { processNodeQueue: t } = this.tiles;
    for (let n = 0, r = e2.children.length; n < r; n++) t.remove(e2.children[n]);
    e2.children.length = 0;
  }
  _expandChildren(e2, t) {
    let { loader: n } = this, r = n.hierarchy.get(t), [i2, a] = bc(e2.boundingVolume.box), o2 = e2.geometricError / 2;
    for (let n2 = 0; n2 < 8; n2++) {
      let s2 = t + n2;
      if (!(r.childMask & 1 << n2)) continue;
      let [c, l2] = oc(i2, a, n2);
      e2.children.push({
        refine: "ADD",
        geometricError: o2,
        boundingVolume: { box: yc(c, l2) },
        content: { uri: `${s2}.potree` },
        children: []
      });
    }
  }
  getAdaptiveSizeRoot(e2) {
    return e2.content && /\.potree$/.test(e2.content.uri) ? this.tiles.root : null;
  }
  getAdaptiveSizeOctant(e2) {
    return e2.content ? vc(e2.content.uri).slice(1) : null;
  }
};
var Sc = class extends BufferGeometry {
  constructor(e2 = 1, t = 1, n = 1, r = 1) {
    super();
    let i2 = n + 1, a = r + 1, o2 = i2 * a, s2 = [];
    for (let e3 = 0; e3 < i2; e3++) s2.push(e3);
    for (let e3 = 1; e3 < a; e3++) s2.push(e3 * i2 + i2 - 1);
    for (let e3 = i2 - 2; e3 >= 0; e3--) s2.push((a - 1) * i2 + e3);
    for (let e3 = a - 2; e3 >= 1; e3--) s2.push(e3 * i2);
    let c = s2.length, l2 = o2 + c, u = new Float32Array(3 * l2), f = new Float32Array(3 * l2), p = new Float32Array(2 * l2);
    for (let o3 = 0; o3 < a; o3++) for (let a2 = 0; a2 < i2; a2++) {
      let s3 = o3 * i2 + a2, c2 = a2 / n, l3 = 1 - o3 / r;
      u[3 * s3 + 0] = (c2 - 0.5) * e2, u[3 * s3 + 1] = (l3 - 0.5) * t, f[3 * s3 + 2] = 1, p[2 * s3 + 0] = c2, p[2 * s3 + 1] = l3;
    }
    for (let e3 = 0; e3 < c; e3++) {
      let t2 = s2[e3], n2 = o2 + e3;
      u[3 * n2 + 0] = u[3 * t2 + 0], u[3 * n2 + 1] = u[3 * t2 + 1], u[3 * n2 + 2] = u[3 * t2 + 2], f[3 * n2 + 2] = 1, p[2 * n2 + 0] = p[2 * t2 + 0], p[2 * n2 + 1] = p[2 * t2 + 1];
    }
    let m = new Uint32Array(6 * n * r + 6 * c), h = 0;
    for (let e3 = 0; e3 < r; e3++) for (let t2 = 0; t2 < n; t2++) {
      let n2 = e3 * i2 + t2, r2 = (e3 + 1) * i2 + t2, a2 = (e3 + 1) * i2 + t2 + 1, o3 = e3 * i2 + t2 + 1;
      m[h++] = n2, m[h++] = r2, m[h++] = o3, m[h++] = r2, m[h++] = a2, m[h++] = o3;
    }
    for (let e3 = 0; e3 < c; e3++) {
      let t2 = (e3 + 1) % c, n2 = s2[e3], r2 = s2[t2], i3 = o2 + e3, a2 = o2 + t2;
      m[h++] = n2, m[h++] = r2, m[h++] = i3, m[h++] = r2, m[h++] = a2, m[h++] = i3;
    }
    this.setIndex(new BufferAttribute(m, 1)), this.setAttribute("position", new BufferAttribute(u, 3)), this.setAttribute("normal", new BufferAttribute(f, 3)), this.setAttribute("uv", new BufferAttribute(p, 2)), this.surfaceVertexCount = o2, this.skirtSourceIndices = new Uint32Array(s2);
  }
};
function Cc(e2, t, n) {
  let { width: r, height: i2 } = e2;
  t.width = r, t.height = i2;
  let a = t.getContext("2d", { willReadFrequently: true });
  a.drawImage(e2, 0, 0);
  let { data: o2 } = a.getImageData(0, 0, r, i2);
  a.clearRect(0, 0, r, i2);
  let s2 = r + 2, c = i2 + 2, l2 = new Float32Array(s2 * c);
  for (let e3 = 0; e3 < i2; e3++) for (let t2 = 0; t2 < r; t2++) {
    let i3 = 4 * (e3 * r + t2);
    l2[(e3 + 1) * s2 + t2 + 1] = n(o2[i3], o2[i3 + 1], o2[i3 + 2]);
  }
  for (let e3 = 0; e3 < s2; e3++) {
    let t2 = MathUtils.clamp(e3, 1, s2 - 2);
    l2[e3] = l2[s2 + t2], l2[(c - 1) * s2 + e3] = l2[(c - 2) * s2 + t2];
  }
  for (let e3 = 1; e3 < c - 1; e3++) l2[e3 * s2] = l2[e3 * s2 + 1], l2[e3 * s2 + s2 - 1] = l2[e3 * s2 + s2 - 2];
  let u = new DataTexture(l2, s2, c, RedFormat, FloatType);
  return u.minFilter = LinearFilter, u.magFilter = LinearFilter, u.needsUpdate = true, u;
}
function wc(e2, t, n, r) {
  let { data: i2, width: a, height: o2 } = e2.image, s2 = t.image.data, c = a - 2, l2 = o2 - 2, u = 1, d2 = a - 2;
  n === -1 ? (u = 0, d2 = 0) : n === 1 && (u = a - 1, d2 = a - 1);
  let f = 1, p = o2 - 2;
  r === -1 ? (f = 0, p = 0) : r === 1 && (f = o2 - 1, p = o2 - 1);
  for (let e3 = f; e3 <= p; e3++) for (let t2 = u; t2 <= d2; t2++) i2[e3 * a + t2] = s2[(e3 - r * l2) * a + (t2 - n * c)];
  e2.needsUpdate = true;
}
var Tc = class extends Mt {
  constructor(e2) {
    super(), this.plugin = e2, this.canvas = new OffscreenCanvas(1, 1);
  }
  async fetchItem([e2, t, n], r) {
    let { plugin: i2 } = this, a = await i2._source.fetchItem([
      e2,
      t,
      n
    ], r), o2 = Cc(a.image, this.canvas, (e3, t2, n2) => i2.decodeElevation(e3, t2, n2));
    return i2._source.disposeItem(a), this.stitchNeighbors(o2, e2, t, n), o2;
  }
  disposeItem(e2) {
    e2 && e2.dispose();
  }
  stitchNeighbors(e2, t, n, r) {
    let i2 = this.plugin._source.tiling, { tileCountX: a } = i2.getLevel(r), o2 = i2.flipY ? -1 : 1;
    for (let i3 = -1; i3 <= 1; i3++) for (let s2 = -1; s2 <= 1; s2++) {
      if (i3 === 0 && s2 === 0) continue;
      let c = (t + i3 + a) % a, l2 = n + s2 * o2, u = this.get(c, l2, r);
      u && !(u instanceof Promise) && (wc(e2, u, i3, s2), wc(u, e2, -i3, -s2));
    }
  }
};
var Ec = class extends MeshLambertMaterial {
  constructor(e2) {
    super(e2), this.onBeforeCompile = (e3) => {
      e3.fragmentShader = e3.fragmentShader.replace("#include <bumpmap_pars_fragment>", "\n				#ifdef USE_BUMPMAP\n\n					uniform sampler2D bumpMap;\n					uniform float bumpScale;\n\n					// relative determinant threshold below which the geometry is considered edge-on\n					const float DEGENERATE_DET_EPSILON = 1e-3;\n\n					// central differences at one texel spacing so the gradient interpolates across texels\n					vec2 dHdxy_fwd() {\n\n						vec2 dSTdx = dFdx( vBumpMapUv );\n						vec2 dSTdy = dFdy( vBumpMapUv );\n\n						vec2 texelSize = 1.0 / vec2( textureSize( bumpMap, 0 ) );\n						vec2 dx = vec2( texelSize.x, 0.0 );\n						vec2 dy = vec2( 0.0, texelSize.y );\n						float gradU = ( texture2D( bumpMap, vBumpMapUv + dx ).x - texture2D( bumpMap, vBumpMapUv - dx ).x ) / ( 2.0 * texelSize.x );\n						float gradV = ( texture2D( bumpMap, vBumpMapUv + dy ).x - texture2D( bumpMap, vBumpMapUv - dy ).x ) / ( 2.0 * texelSize.y );\n\n						float dBx = bumpScale * ( gradU * dSTdx.x + gradV * dSTdx.y );\n						float dBy = bumpScale * ( gradU * dSTdy.x + gradV * dSTdy.y );\n\n						return vec2( dBx, dBy );\n\n					}\n\n					// unnormalized surface derivatives so the gradient resolves to the physical slope\n					vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\n						vec3 vSigmaX = dFdx( surf_pos.xyz );\n						vec3 vSigmaY = dFdy( surf_pos.xyz );\n						vec3 vN = surf_norm; // normalized\n\n						vec3 R1 = cross( vSigmaY, vN );\n						vec3 R2 = cross( vN, vSigmaX );\n\n						float fDet = dot( vSigmaX, R1 ) * faceDirection;\n\n						// Edge-on geometry, such as the tile skirts, has a degenerate determinant that\n						// amplifies the gradient into a garbage normal, so fall back to the surface normal.\n						if ( abs( fDet ) < DEGENERATE_DET_EPSILON * length( vSigmaX ) * length( vSigmaY ) ) {\n\n							return surf_norm;\n\n						}\n\n						vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n						return normalize( abs( fDet ) * surf_norm - vGrad );\n\n					}\n\n				#endif\n			");
    };
  }
};
var Dc = class extends MeshBasicMaterial {
  constructor(e2) {
    super(e2), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.onBeforeCompile = (e3) => {
      e3.uniforms.displacementMap = { value: null }, e3.uniforms.displacementScale = { value: 1 }, e3.uniforms.displacementBias = { value: 0 }, e3.uniforms.displacementMapTransform = { value: new Matrix3() }, e3.vertexShader = e3.vertexShader.replace("#include <uv_pars_vertex>", "\n					#include <uv_pars_vertex>\n					uniform sampler2D displacementMap;\n					uniform float displacementScale;\n					uniform float displacementBias;\n				").replace("#include <begin_vertex>", "\n					#include <begin_vertex>\n					transformed += normalize( normal ) * ( texture2D( displacementMap, uv ).x * displacementScale + displacementBias );\n				");
    };
  }
};
var Oc = /* @__PURE__ */ Symbol("TILE_X");
var kc = /* @__PURE__ */ Symbol("TILE_Y");
var Ac = /* @__PURE__ */ Symbol("TILE_LEVEL");
var jc = /* @__PURE__ */ Symbol("HEIGHT_GRID");
var Mc = /* @__PURE__ */ Symbol("SOURCE_TILE");
var Nc = /* @__PURE__ */ Symbol("OVERLAY_RANGE");
var Pc = /* @__PURE__ */ Symbol("OVERLAY_LEVEL");
var Fc = /* @__PURE__ */ Symbol("HEIGHT_RANGE");
var Ic = /* @__PURE__ */ Symbol("RAYCAST_BOUNDS");
var Lc = 64;
var Rc = 2;
var zc = Lc / Rc;
var Bc = -500;
var Vc = 9e3;
var Q = new Vector3();
var $ = new Vector3();
var Hc = new Sphere();
var Uc = new Ray();
var Wc = new Matrix4();
var Gc = [];
var Kc = [];
var qc = [0, 0];
var Jc = null;
function Yc() {
  if (Jc === null) {
    let e2 = new Sc(1, 1, zc, zc);
    e2.boundingSphere = new Sphere(new Vector3(), Infinity), Jc = new Mesh(e2, new MeshBasicMaterial()), Jc.matrixAutoUpdate = false;
  }
  return Jc;
}
function Xc(e2, t) {
  let n = t % Rc * zc + e2 % 33;
  return (Math.floor(t / Rc) * zc + Math.floor(e2 / 33)) * 65 + n;
}
function Zc(e2, t) {
  return e2.distance - t.distance;
}
function Qc(e2, t) {
  return Math.min(e2, t);
}
function $c(e2, t) {
  let { width: n, height: r } = e2.image, i2 = n - 2, a = r - 2;
  return [
    (t[0] * i2 + 1) / n,
    (t[1] * a + 1) / r,
    (t[2] * i2 + 1) / n,
    (t[3] * a + 1) / r
  ];
}
function el(e2, t, n) {
  let { data: r, width: i2, height: a } = e2.image, o2 = MathUtils.clamp(t * i2 - 0.5, 0, i2 - 1), s2 = MathUtils.clamp(n * a - 0.5, 0, a - 1), c = Math.floor(o2), l2 = Math.floor(s2), u = Math.min(c + 1, i2 - 1), d2 = Math.min(l2 + 1, a - 1), f = o2 - c, p = s2 - l2, m = r[l2 * i2 + c] * (1 - f) + r[l2 * i2 + u] * f, h = r[d2 * i2 + c] * (1 - f) + r[d2 * i2 + u] * f;
  return m * (1 - p) + h * p;
}
var tl = class {
  get shape() {
    return console.warn('TerrainRGBMeshPlugin: "shape" is deprecated. Use "projection" instead.'), this.projection === "ellipsoid" ? "ellipsoid" : "planar";
  }
  set shape(e2) {
    console.warn('TerrainRGBMeshPlugin: "shape" is deprecated. Use "projection" instead.'), this.projection = e2 === "planar" ? "source" : "ellipsoid";
  }
  get heightScale() {
    return this._heightScale;
  }
  set heightScale(e2) {
    e2 !== this._heightScale && (this._heightScale = e2, this._updateHeightScale());
  }
  constructor(e2 = {}) {
    let { url: t = null, tileDimension: n = 256, maxZoom: r = 15, heightScale: i2 = 1, overlay: a = null, applyOverlayTexture: o2 = false, unlit: s2 = false, shape: c = null, projection: l2 = null, endCaps: u = true, useRecommendedSettings: d2 = true } = e2;
    this.name = "TERRAIN_RGB_MESH_PLUGIN", this.priority = -10, this.tiles = null, this.url = t, this.tileDimension = n, this.maxZoom = r, this.overlay = a, this.applyOverlayTexture = o2, this.unlit = s2, this.projection = l2 ?? "ellipsoid", c !== null && (console.warn('TerrainRGBMeshPlugin: "shape" is deprecated. Use "projection" instead.'), l2 === null && (this.projection = c === "planar" ? "source" : "ellipsoid")), this.endCaps = u, this.useRecommendedSettings = d2, this.heightScale = i2, this._source = null, this._gridCache = new Tc(this), this._tiling = null;
  }
  init(e2) {
    this.useRecommendedSettings && (e2.errorTarget = 1), this.tiles = e2;
  }
  async loadRootTileset() {
    this.overlay && await this.overlay.init();
    let { url: e2, tileDimension: t, maxZoom: n, overlay: r, applyOverlayTexture: i2 } = this, a = n;
    r && i2 && (a = Math.max(a, r.tiling.maxLevel)), this._source = new Pt({
      url: e2,
      tileDimension: t,
      levels: a + 1
    }), this._source.fetchData = (e3, t2) => {
      let n2 = { priority: -performance.now() };
      return this.tiles.downloadQueue.add(e3, n2, () => fetch(e3, t2), t2.signal);
    }, await this._source.init(), this._tiling = this._source.tiling;
    let { projection: o2 } = this, s2 = o2 === "ellipsoid" || o2 === "source" ? this._tiling.projection : new L(o2), [c, l2] = s2.getProjectedExtents(), u = c / l2;
    if (this.projection !== "ellipsoid") {
      let e3 = new _t(s2);
      e3.scale.set(u, 1), e3.offset.set(-u / 2, -0.5), this.tiles.surface = e3;
    }
    return this.getTileset();
  }
  async parseToMesh(e2, t, n, r, i2) {
    if (t[Oc] === void 0) return null;
    let a = t[Oc], o2 = t[kc], s2 = t[Ac], c = Qc(s2, this.maxZoom), l2 = 2 ** (s2 - c), u = Math.floor(a / l2), d2 = Math.floor(o2 / l2), f;
    try {
      f = await this._gridCache.lock(u, d2, c);
    } catch (e3) {
      if (e3.name !== "AbortError") throw e3;
      return null;
    }
    if (i2.aborted) return this._gridCache.release(u, d2, c), null;
    t[jc] = f, t[Mc] = [
      u,
      d2,
      c
    ];
    let p = this._getSubview(t), m = this._createTerrainMesh(t, p), h = f.clone();
    m.material.displacementMap = h, this.unlit || (m.material.bumpMap = h), t.children.forEach((e3) => {
      e3[Fc] || (e3[Fc] = t[Fc], this._updateBoundingVolume(e3));
    });
    let { overlay: g, applyOverlayTexture: _2 } = this;
    if (g && _2) {
      let e3 = this._tiling.getTileBounds(a, o2, s2, true, false);
      if (g.hasContent(e3, s2)) {
        try {
          await g.lockTexture(e3, s2);
        } catch (e4) {
          if (e4.name !== "AbortError") throw e4;
          return this._releaseGrid(t), null;
        }
        if (t[Nc] = e3, t[Pc] = s2, i2.aborted) return g.releaseTexture(e3, s2), delete t[Nc], delete t[Pc], this._releaseGrid(t), null;
        let [n2, r2, c2, l3] = $c(f, p), u2 = this._tiling.getTileContentUVBounds(a, o2, s2), d3 = (u2[2] - u2[0]) / (c2 - n2), h2 = (u2[3] - u2[1]) / (l3 - r2), _3 = g.getTexture(e3, s2).clone();
        _3.offset.set(u2[0] - n2 * d3, u2[1] - r2 * h2), _3.repeat.set(d3, h2), m.material.map = _3, m.material.needsUpdate = true;
      }
    }
    return m.material.displacementScale = this._heightScale, m.material.bumpScale = this._heightScale, m;
  }
  raycastTile(e2, t, n, r) {
    let i2 = e2[jc];
    if (!i2) return false;
    let a = t, { ray: o2, firstHitOnly: s2 } = n, c = this._heightScale;
    this._updateRaycastBounds(a, i2), Wc.copy(a.matrixWorld).invert(), Uc.copy(o2).applyMatrix4(Wc);
    let { boxes: l2, skirtDepth: u } = a[Ic];
    for (let e3 = 0, t2 = l2.length; e3 < t2; e3++) {
      e3 === Kc.length && Kc.push({
        region: 0,
        distance: 0
      });
      let t3 = Kc[e3];
      t3.region = e3, t3.distance = l2[e3].containsPoint(Uc.origin) ? 0 : Uc.intersectBox(l2[e3], Q) === null ? Infinity : o2.origin.distanceTo(Q.applyMatrix4(a.matrixWorld));
    }
    Kc.sort(Zc);
    let d2 = Yc(), { position: f, normal: p, uv: m } = d2.geometry.attributes, { surfaceVertexCount: h, skirtSourceIndices: g } = d2.geometry, _2 = a.geometry.attributes.position, v = a.geometry.attributes.normal, y = a.geometry.attributes.uv, b = Infinity;
    for (let e3 = 0, t2 = Kc.length; e3 < t2; e3++) {
      let { region: t3, distance: o3 } = Kc[e3];
      if (o3 === Infinity || s2 && o3 > b) break;
      for (let e4 = 0; e4 < h; e4++) {
        let n2 = Xc(e4, t3), r2 = el(i2, y.getX(n2), y.getY(n2)) * c;
        Q.fromBufferAttribute(_2, n2), $.fromBufferAttribute(v, n2), Q.addScaledVector($, r2), f.setXYZ(e4, Q.x, Q.y, Q.z), p.setXYZ(e4, $.x, $.y, $.z), m.setXY(e4, y.getX(n2), y.getY(n2));
      }
      for (let e4 = 0, t4 = g.length; e4 < t4; e4++) {
        let t5 = g[e4], n2 = h + e4;
        Q.fromBufferAttribute(f, t5), $.fromBufferAttribute(p, t5), Q.addScaledVector($, -u), f.setXYZ(n2, Q.x, Q.y, Q.z), p.setXYZ(n2, $.x, $.y, $.z), m.setXY(n2, m.getX(t5), m.getY(t5));
      }
      d2.matrixWorld.copy(a.matrixWorld), Gc.length = 0, d2.raycast(n, Gc);
      for (let e4 = 0, t4 = Gc.length; e4 < t4; e4++) {
        let t5 = Gc[e4];
        t5.object = a, t5.faceIndex = null, t5.face.a = null, t5.face.b = null, t5.face.c = null, r.push(t5), b = Math.min(b, t5.distance);
      }
    }
    return true;
  }
  sampleCartographicElevation(e2, t) {
    let n = this._tiling;
    if (n === null || !n.projection.isCartographic) return null;
    let { projection: r } = n, [i2, a] = r.fromCartographicToNormalized(t, e2, qc);
    for (let e3 = this.maxZoom; e3 >= 0; e3--) {
      let [t2, r2] = n.getTileAtPoint(i2, a, e3, true), o2 = this._gridCache.get(t2, r2, e3);
      if (o2 && !(o2 instanceof Promise)) {
        let [s2, c, l2, u] = n.getTileBounds(t2, r2, e3, true), { width: d2, height: f } = o2.image, p = (i2 - s2) / (l2 - s2), m = (a - c) / (u - c);
        return el(o2, (p * (d2 - 2) + 1) / d2, (m * (f - 2) + 1) / f) * this._heightScale;
      }
    }
    return null;
  }
  preprocessNode(e2) {
    let t = this._tiling.maxLevel;
    e2[Ac] < t && e2.parent !== null && this.expandChildren(e2);
  }
  disposeTile(e2) {
    let t = e2[Nc];
    this.overlay && t && (this.overlay.releaseTexture(t, e2[Pc]), delete e2[Nc], delete e2[Pc]), this._releaseGrid(e2);
  }
  _releaseGrid(e2) {
    let t = e2[Mc];
    t && (this._gridCache.release(...t), delete e2[Mc], delete e2[jc]);
  }
  dispose() {
    this.tiles.forEachLoadedModel((e2, t) => {
      this.disposeTile(t);
    });
  }
  _getSubview(e2) {
    let t = e2[Oc], n = e2[kc], r = e2[Ac], [i2, a, o2] = e2[Mc], s2 = this._tiling.getTileBounds(t, n, r, true), c = this._tiling.getTileBounds(i2, a, o2, true), l2 = 1 / (c[2] - c[0]), u = 1 / (c[3] - c[1]);
    return [
      (s2[0] - c[0]) * l2,
      (s2[1] - c[1]) * u,
      (s2[2] - c[0]) * l2,
      (s2[3] - c[1]) * u
    ];
  }
  _createTerrainMesh(e2, t) {
    let { tiles: n, endCaps: r, unlit: i2, _heightScale: a, _tiling: o2 } = this, { surface: s2 } = n, { projection: l2 } = o2, u = e2[Ac], d2 = e2[Oc], f = e2[kc], [, p, , m] = o2.getTileBounds(d2, f, u), [h, g, _2, v] = o2.getTileBounds(d2, f, u, true, true), y = e2[jc], [b, x2, S, C] = $c(y, t), w2 = new Sc(1, 1, Lc, Lc), T = new Mesh(w2, i2 ? new Dc() : new Ec());
    e2.engineData.boundingVolume.getSphere(Hc), T.position.copy(Hc.center);
    let E2 = r && !(s2.projection && s2.projection.isMercator), { position: D, normal: O, uv: ee } = w2.attributes, { surfaceVertexCount: k, skirtSourceIndices: j2 } = w2, te = Infinity, M = -Infinity;
    for (let e3 = 0; e3 < k; e3++) {
      let t2 = e3 % 65, n2 = Math.floor(e3 / 65), r2 = t2 / Lc, i3 = 1 - n2 / Lc, a2 = l2.fromNormalizedToCartographic(MathUtils.mapLinear(r2, 0, 1, h, _2), MathUtils.mapLinear(i3, 0, 1, g, v), qc), o3 = a2[0], c = a2[1];
      if (l2.isMercator && E2 && (v === 1 && i3 === 1 && (c = Math.PI / 2), g === 0 && i3 === 0 && (c = -Math.PI / 2)), l2.isMercator && i3 !== 0 && i3 !== 1) {
        let e4 = l2.fromNormalizedToCartographic(0.5, 1, qc)[1], t3 = 1 / Lc, n3 = MathUtils.mapLinear(i3 - t3, 0, 1, p, m), r3 = MathUtils.mapLinear(i3 + t3, 0, 1, p, m);
        c > e4 && n3 < e4 && (c = e4), c < -e4 && r3 > -e4 && (c = -e4);
      }
      let [u2, d3] = l2.fromCartographicToNormalized(o3, c, qc), f2 = MathUtils.mapLinear(u2, h, _2, 0, 1), w3 = MathUtils.mapLinear(d3, g, v, 0, 1), T2 = MathUtils.mapLinear(f2, 0, 1, b, S), k2 = MathUtils.mapLinear(w3, 0, 1, x2, C), j3 = el(y, T2, k2);
      j3 < te && (te = j3), j3 > M && (M = j3), s2.getCartographicToPosition(c, o3, 0, Q).sub(Hc.center), s2.getCartographicToNormal(c, o3, $), D.setXYZ(e3, Q.x, Q.y, Q.z), O.setXYZ(e3, $.x, $.y, $.z), ee.setXY(e3, T2, k2);
    }
    let N2 = e2.geometricError + (M - te) * a;
    for (let e3 = 0, t2 = j2.length; e3 < t2; e3++) {
      let t3 = j2[e3], n2 = k + e3;
      Q.fromBufferAttribute(D, t3), $.fromBufferAttribute(O, t3), Q.addScaledVector($, -N2), D.setXYZ(n2, Q.x, Q.y, Q.z), O.setXYZ(n2, $.x, $.y, $.z), ee.setXY(n2, ee.getX(t3), ee.getY(t3));
    }
    let re = [];
    for (let e3 = 0; e3 < 4; e3++) re.push(new Box3());
    return T[Ic] = {
      boxes: re,
      skirtDepth: N2,
      heightScale: null
    }, e2[Fc] = {
      min: te,
      max: M
    }, this._updateBoundingVolume(e2), T;
  }
  _updateRaycastBounds(e2, t) {
    let n = e2[Ic], r = this._heightScale;
    if (n.heightScale === r) return;
    let { position: i2, normal: a, uv: o2 } = e2.geometry.attributes, { boxes: s2, skirtDepth: c } = n;
    for (let e3 = 0, n2 = s2.length; e3 < n2; e3++) {
      let n3 = s2[e3].makeEmpty(), l2 = e3 % Rc * zc, u = Math.floor(e3 / Rc) * zc;
      for (let e4 = u; e4 <= u + zc; e4++) for (let s3 = l2; s3 <= l2 + zc; s3++) {
        let l3 = e4 * 65 + s3, u2 = el(t, o2.getX(l3), o2.getY(l3)) * r;
        $.fromBufferAttribute(a, l3), Q.fromBufferAttribute(i2, l3).addScaledVector($, u2), n3.expandByPoint(Q), n3.expandByPoint(Q.addScaledVector($, -c));
      }
    }
    n.heightScale = r;
  }
  _updateBoundingVolume(e2) {
    let t = this._heightScale, n = e2[Ac] === -1 ? 0 : e2.geometricError, r = e2[Fc], i2, a;
    r ? (i2 = r.min * t - n - (r.max - r.min) * t, a = r.max * t + n) : (i2 = Bc * t - n, a = Vc * t);
    let { boundingVolume: o2, engineData: s2 } = e2;
    if (o2.region) {
      let e3 = o2.region;
      e3[4] = i2, e3[5] = a, s2 && s2.boundingVolume && s2.boundingVolume.setRegionData(this.tiles.ellipsoid, ...e3);
    } else {
      let e3 = o2.box;
      e3[2] = (i2 + a) / 2, e3[11] = (a - i2) / 2, s2 && s2.boundingVolume && s2.boundingVolume.setObbData(e3, s2.transform);
    }
  }
  _updateHeightScale() {
    let { tiles: e2 } = this;
    e2 && (e2.forEachLoadedModel((e3) => {
      e3.traverse((e4) => {
        e4.isMesh && (e4.material.displacementScale = this._heightScale, e4.material.bumpScale = this._heightScale);
      });
    }), e2.traverse((e3) => {
      this._updateBoundingVolume(e3);
    }, null, false));
  }
  async getTileset() {
    let { tiles: e2, _tiling: t } = this, n = t.minLevel, { tileCountX: r, tileCountY: i2 } = t.getLevel(n), a = [];
    for (let e3 = 0; e3 < r; e3++) for (let t2 = 0; t2 < i2; t2++) {
      let r2 = this.createChild(e3, t2, n);
      r2 !== null && a.push(r2);
    }
    let o2 = {
      asset: { version: "1.1" },
      geometricError: Infinity,
      root: {
        refine: "REPLACE",
        geometricError: Infinity,
        boundingVolume: this.createBoundingVolume(0, 0, -1),
        children: a,
        [Ac]: -1,
        [Oc]: 0,
        [kc]: 0
      }
    };
    return await e2.preprocessTileset(o2, ""), o2;
  }
  getUrl(e2, t, n) {
    let r = Qc(n, this.maxZoom), i2 = 2 ** (n - r);
    return this._source.getUrl(Math.floor(e2 / i2), Math.floor(t / i2), r);
  }
  fetchData() {
    return new ArrayBuffer();
  }
  createBoundingVolume(e2, t, n, r = 0) {
    let { _tiling: i2, endCaps: a, tiles: o2 } = this, { surface: s2 } = o2, c = n === -1, l2 = Bc * this.heightScale - r, u = Vc * this.heightScale;
    if (s2.isEllipsoid) {
      let r2, o3;
      return c ? (r2 = i2.getContentBounds(true), o3 = i2.getContentBounds()) : (r2 = i2.getTileBounds(e2, t, n, true, true), o3 = i2.getTileBounds(e2, t, n, false, true)), a && (r2[3] === 1 && (o3[3] = Math.PI / 2), r2[1] === 0 && (o3[1] = -Math.PI / 2)), { region: [
        ...o3,
        l2,
        u
      ] };
    }
    {
      let r2;
      r2 = c ? i2.getContentBounds(true) : i2.getTileBounds(e2, t, n, true);
      let [o3, d2, f, p] = r2, m = MathUtils.clamp(i2.projection.fromCartographicToNormalized(0, 0, qc)[1], d2, p), h = Infinity, g = Infinity, _2 = -Infinity, v = -Infinity;
      for (let e3 of [
        d2,
        p,
        m
      ]) for (let t2 of [o3, f]) {
        let [n2, r3] = i2.projection.fromNormalizedToCartographic(t2, e3, qc), o4 = r3;
        a && !s2.projection.isMercator && (e3 === 1 && (o4 = Math.PI / 2), e3 === 0 && (o4 = -Math.PI / 2)), s2.getCartographicToPosition(o4, n2, 0, Q), h = Math.min(h, Q.x), g = Math.min(g, Q.y), _2 = Math.max(_2, Q.x), v = Math.max(v, Q.y);
      }
      let y = { box: [
        (h + _2) / 2,
        (g + v) / 2,
        (l2 + u) / 2,
        (_2 - h) / 2,
        0,
        0,
        0,
        (v - g) / 2,
        0,
        0,
        0,
        (u - l2) / 2
      ] };
      return y.cartographicRange = c ? i2.getContentBounds() : i2.getTileBounds(e2, t, n), y;
    }
  }
  createChild(e2, t, n) {
    let { _tiling: r, tiles: i2 } = this, { projection: a } = r, { surface: o2 } = i2;
    if (!r.getTileExists(e2, t, n)) return null;
    let s2;
    if (o2.isEllipsoid) {
      let [o3, c, l2, u] = r.getTileBounds(e2, t, n, true), { tilePixelWidth: d2, tilePixelHeight: f } = r.getLevel(n), p = (l2 - o3) / d2, m = (u - c) / f, [, h, g, _2] = r.getTileBounds(e2, t, n), v = h > 0 == _2 > 0 ? Math.min(Math.abs(h), Math.abs(_2)) : 0, y = a.fromCartographicToNormalized(0, v, qc)[1], [b, x2] = a.getDerivativeAtNormalizedPoint(o3, y, qc), [S, C] = Ze2(i2.ellipsoid, v, g);
      s2 = Math.max(p * b * S, m * x2 * C);
    } else {
      let { pixelWidth: e3, pixelHeight: t2 } = r.getLevel(n);
      s2 = Math.max(o2.scale.x / e3, o2.scale.y / t2);
    }
    return {
      refine: "REPLACE",
      geometricError: s2,
      boundingVolume: this.createBoundingVolume(e2, t, n, s2),
      content: { uri: this.getUrl(e2, t, n) },
      children: [],
      [Oc]: e2,
      [kc]: t,
      [Ac]: n
    };
  }
  expandChildren(e2) {
    let t = e2[Ac], n = e2[Oc], r = e2[kc], { tileSplitX: i2, tileSplitY: a } = this._tiling.getLevel(t);
    for (let o2 = 0; o2 < i2; o2++) for (let s2 = 0; s2 < a; s2++) {
      let c = this.createChild(i2 * n + o2, a * r + s2, t + 1);
      c && e2.children.push(c);
    }
  }
  decodeElevation(e2, t, n) {
    return -1e4 + (e2 * 65536 + t * 256 + n) * 0.1;
  }
};
var nl = class extends tl {
  constructor(e2 = {}) {
    super(e2), this.name = "TERRARIUM_MESH_PLUGIN";
  }
  decodeElevation(e2, t, n) {
    return e2 * 256 + t + n / 256 - 32768;
  }
};
var rl = null;
function il() {
  return rl ??= Promise.all([import("./vector-tile-YGINSMQ2.js"), import("./pbf-BLXDO3SS.js")]).then(([{ VectorTile: e2 }, { default: t }]) => ({
    VectorTile: e2,
    Protobuf: t
  }));
}
var al = {
  earth: {
    fill: "#e2dfda",
    order: 0
  },
  water: {
    fill: "#80deea",
    order: 1
  },
  landcover: {
    fill: "#c4e7d2",
    order: 2
  },
  landuse: {
    fill: "#cfddd5",
    order: 3
  },
  natural: {
    fill: "#e2e0d7",
    order: 4
  },
  buildings: {
    fill: "#cccccc",
    order: 5
  },
  roads: {
    stroke: "#ebebeb",
    order: 6
  },
  transit: {
    stroke: "#a7b1b3",
    order: 7
  },
  boundaries: {
    stroke: "#adadad",
    order: 8
  },
  places: {
    fill: "#5c5c5c",
    order: 9
  },
  pois: {
    fill: "#1a8cbd",
    radius: 3,
    order: 10
  }
};
var ol = (e2, t) => al[e2] ?? null;
var sl = class extends Mt {
  constructor(e2 = {}) {
    super();
    let { url: t = null, levels: n = 20, projection: r = "EPSG:3857" } = e2;
    this.url = t, this.levels = n, this.projectionId = r, this.tiling = new mt(), this.fetchData = (...e3) => fetch(...e3), this.fetchOptions = {};
  }
  init() {
    let { tiling: e2, levels: t, url: n, projectionId: r } = this;
    return e2.flipY = !/{\s*reverseY|-\s*y\s*}/g.test(n), e2.setProjection(new L(r)), e2.setContentBounds(...e2.projection.getBounds()), Array.isArray(t) ? t.forEach((t2, n2) => {
      t2 !== null && e2.setLevel(n2, {
        tilePixelWidth: 512,
        tilePixelHeight: 512,
        ...t2
      });
    }) : e2.generateLevels(t, e2.projection.tileCountX, e2.projection.tileCountY, {
      tilePixelWidth: 512,
      tilePixelHeight: 512
    }), Promise.resolve();
  }
  async fetchItem([e2, t, n], r) {
    let i2 = this.getUrl(e2, t, n), a = await (await this.fetchData(i2, {
      ...this.fetchOptions,
      signal: r
    })).arrayBuffer();
    return this._parseVectorTile(a);
  }
  async _parseVectorTile(e2) {
    if (!e2 || e2.byteLength === 0) return null;
    let { VectorTile: t, Protobuf: n } = await il();
    return new t(new n(e2));
  }
  disposeItem() {
  }
  getUrl(e2, t, n) {
    return this.url.replace(/{\s*z\s*}/gi, n).replace(/{\s*x\s*}/gi, e2).replace(/{\s*(y|reverseY|-\s*y)\s*}/gi, t);
  }
};
var cl = class extends rn {
  get tiling() {
    return this._contentCache.tiling;
  }
  get fetchData() {
    return this._contentCache.fetchData;
  }
  set fetchData(e2) {
    this._contentCache.fetchData = e2;
  }
  get fetchOptions() {
    return this._contentCache.fetchOptions;
  }
  set fetchOptions(e2) {
    this._contentCache.fetchOptions = e2;
  }
  constructor(e2 = {}) {
    let { resolution: t = 512, getStyle: n = null, contentCache: r, ...i2 } = e2;
    super(), this.resolution = t, this.getStyle = n, this._canvasRenderer = new sn({ tileExtent: 4096 }), this._contentCache = r ?? new sl(i2);
  }
  init() {
    return this._contentCache.init();
  }
  hasContent(e2, t, n, r, i2) {
    let a = 0;
    return Lt([
      e2,
      t,
      n,
      r
    ], i2, this._contentCache.tiling, () => a++), a > 0;
  }
  async fetchItem([e2, t, n, r, i2], a) {
    let { resolution: o2, _contentCache: s2 } = this, c = document.createElement("canvas");
    c.width = o2, c.height = o2;
    let l2 = [
      e2,
      t,
      n,
      r
    ], u = [];
    Lt(l2, i2, s2.tiling, (e3, t2, n2) => {
      u.push(s2.lock(e3, t2, n2));
    }), await Promise.all(u), a?.throwIfAborted(), this._drawToCanvas(c, l2, i2);
    let d2 = new CanvasTexture(c);
    return d2.colorSpace = SRGBColorSpace, d2.generateMipmaps = false, d2.needsUpdate = true, d2;
  }
  disposeItem(e2, [t, n, r, i2, a]) {
    Lt([
      t,
      n,
      r,
      i2
    ], a, this._contentCache.tiling, (e3, t2, n2) => {
      this._contentCache.release(e3, t2, n2);
    }), e2 && e2.dispose();
  }
  redraw(...e2) {
    let [t, n, r, i2, a] = e2, o2 = this.get(t, n, r, i2, a);
    o2 && (this._drawToCanvas(o2.image, [
      t,
      n,
      r,
      i2
    ], a), o2.needsUpdate = true);
  }
  dispose() {
    super.dispose(), this._contentCache.dispose();
  }
  _drawToCanvas(e2, t, n) {
    let { _contentCache: r, _canvasRenderer: i2 } = this, a = e2.getContext("2d");
    Lt(t, n, r.tiling, (e3, n2, o2) => {
      let s2 = r.tiling.getTileBounds(e3, n2, o2, true, false);
      i2.setFrame(a, s2, t);
      let c = r.get(e3, n2, o2);
      c && this._renderVectorTile(c);
    });
  }
  _renderVectorTile(e2) {
    let { _canvasRenderer: t } = this, n = this.getStyle || ol, r = [...Object.keys(e2.layers)].sort((e3, t2) => {
      let r2 = n(e3, null)?.order ?? sn.DEFAULT_STYLE.order, i2 = n(t2, null)?.order ?? sn.DEFAULT_STYLE.order;
      return r2 === i2 ? e3.localeCompare(t2) : r2 - i2;
    });
    for (let i2 of r) {
      let r2 = e2.layers[i2];
      for (let e3 = 0; e3 < r2.length; e3++) {
        let a = r2.feature(e3), { properties: o2, type: s2 } = a, c = n(i2, o2);
        t.setStyle(c);
        let l2 = a.loadGeometry();
        s2 === 1 ? t._renderPoints(l2) : s2 === 2 ? t._renderLines(l2) : s2 === 3 && t._renderPolygons(l2);
      }
    }
  }
};
var ll = Math.PI / 180;
var ul = null;
function dl() {
  return ul ??= import("./esm-PMIR7ZHW.js").then((e2) => e2.PMTiles);
}
var fl = class extends Nt {
  constructor(e2, t) {
    super(), this.instance = e2, this.tiling = t;
  }
  async fetchItem([e2, t, n], r) {
    let i2 = await this.instance.getZxy(n, e2, t, r);
    return !i2 || !i2.data || i2.data.byteLength === 0 ? null : this.processBufferToTexture(i2.data);
  }
};
var pl = class extends sl {
  constructor(e2 = {}) {
    super(e2), this.instance = null, this.tileType = 1;
  }
  async init() {
    let { tiling: e2 } = this, t = await dl();
    this.instance = new t({
      getKey: () => this.url,
      getBytes: async (e3, t2, n2) => {
        n2 && n2.throwIfAborted();
        let { fetchOptions: r2, url: i2 } = this, a = await this.fetchData(i2, {
          ...r2,
          signal: n2,
          headers: {
            ...r2.headers,
            range: `bytes=${e3}-${e3 + t2 - 1}`
          }
        });
        if (!a.ok) throw Error(`PMTilesImageSource: Bad response code: ${a.status}`);
        if (a.status !== 206) throw Error("PMTilesImageSource: Server does not support HTTP Byte Serving.");
        return {
          data: await a.arrayBuffer(),
          etag: a.headers.get("ETag"),
          cacheControl: a.headers.get("Cache-Control"),
          expires: a.headers.get("Expires")
        };
      }
    });
    let n = await this.instance.getHeader();
    this.tileType = n.tileType;
    let r = new L("EPSG:3857");
    e2.flipY = true, e2.setProjection(r), e2.setContentBounds(ll * n.minLon, ll * n.minLat, ll * n.maxLon, ll * n.maxLat), e2.generateLevels(n.maxZoom + 1, r.tileCountX, r.tileCountY, {
      tilePixelWidth: 512,
      tilePixelHeight: 512,
      minLevel: n.minZoom
    });
  }
  async fetchItem([e2, t, n], r) {
    let i2 = await this.instance.getZxy(n, e2, t, r);
    return this._parseVectorTile(i2 ? i2.data : null);
  }
};
var ml = class extends rn {
  get tiling() {
    return this._contentCache.tiling;
  }
  get fetchData() {
    return this._contentCache.fetchData;
  }
  set fetchData(e2) {
    this._contentCache.fetchData = e2;
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(e2) {
    this._resolution = e2, this._deferredSource && (this._deferredSource.resolution = e2);
  }
  get fetchOptions() {
    return this._contentCache.fetchOptions;
  }
  set fetchOptions(e2) {
    this._contentCache.fetchOptions = e2;
  }
  constructor(e2 = {}) {
    super();
    let { resolution: t = 512, getStyle: n = null } = e2;
    this._resolution = t, this._getStyle = n, this._contentCache = new pl(e2), this._deferredSource = null, this.isVectorTile = false;
  }
  async init() {
    await this._contentCache.init();
    let { _contentCache: e2 } = this;
    if (this.isVectorTile = e2.tileType === 1, this.isVectorTile) this._deferredSource = new cl({
      resolution: this._resolution,
      getStyle: this._getStyle,
      contentCache: e2
    });
    else {
      let t = new fl(e2.instance, e2.tiling);
      this._deferredSource = new an(t), this._deferredSource.resolution = this._resolution;
    }
  }
  hasContent(e2, t, n, r, i2) {
    return this._deferredSource.hasContent(e2, t, n, r, i2);
  }
  lock(...e2) {
    return this._deferredSource.lock(...e2);
  }
  release(...e2) {
    this._deferredSource.release(...e2);
  }
  get(...e2) {
    return this._deferredSource.get(...e2);
  }
  redraw(...e2) {
    this._deferredSource instanceof cl && this._deferredSource.redraw(...e2);
  }
  forEachItem(...e2) {
    return this._deferredSource.forEachItem(...e2);
  }
  dispose() {
    super.dispose(), this._contentCache.dispose(), this._deferredSource && this._deferredSource.dispose();
  }
};
var hl = class extends En {
  get tiling() {
    return this.imageSource.tiling;
  }
  get projection() {
    return this.tiling.projection;
  }
  get aspectRatio() {
    return this.tiling && this.isReady ? this.tiling.aspectRatio : 1;
  }
  get fetchOptions() {
    return this.imageSource.fetchOptions;
  }
  set fetchOptions(e2) {
    this.imageSource.fetchOptions = e2;
  }
  get resolution() {
    return this.imageSource.resolution;
  }
  constructor(e2 = {}) {
    super(e2), this.imageSource = e2.imageSource ?? new cl(e2), this._redrawQueue = new l(), this._redrawQueue.maxJobs = 4, this._redrawQueue.priorityCallback = () => 0;
  }
  _init() {
    return this.imageSource.fetchData = (...e2) => this.fetch(...e2), this.imageSource.init();
  }
  calculateLevel(e2, t = this.resolution) {
    let [n, r, i2, a] = e2, o2 = i2 - n, s2 = a - r, c = this.tiling.maxLevel, l2 = 0;
    for (; l2 < c; l2++) {
      let e3 = this.tiling.getLevel(l2);
      if (e3 == null) continue;
      let { pixelWidth: n2, pixelHeight: r2 } = e3;
      if (n2 >= t / o2 || r2 >= t / s2) break;
    }
    return l2;
  }
  hasContent(e2, t = this.calculateLevel(e2)) {
    return this.imageSource.hasContent(...e2, t);
  }
  getTexture(e2, t = this.calculateLevel(e2)) {
    return this.imageSource.get(...e2, t);
  }
  lockTexture(e2, t = this.calculateLevel(e2)) {
    return this.imageSource.lock(...e2, t);
  }
  releaseTexture(e2, t = this.calculateLevel(e2)) {
    this.imageSource.release(...e2, t);
  }
  setResolution(e2) {
    this.imageSource.resolution = e2;
  }
  shouldSplit(e2) {
    return true;
  }
  setRegionVisible(e2, t) {
    if (super.setRegionVisible(e2, t), t) {
      let { _redrawQueue: t2 } = this, n = e2.join("_") + "_" + this.calculateLevel(e2);
      t2.has(n) && t2.flush(n);
    }
  }
  redraw() {
    let { imageSource: e2, _redrawQueue: t, _visibleRegionCounts: n } = this;
    for (let { range: t2 } of n.values()) e2.redraw(...t2, this.calculateLevel(t2));
    e2.forEachItem((r, i2) => {
      let a = i2.join("_");
      !n.has(a) && !t.has(a) && t.add(a, () => {
        e2.redraw(...i2);
      });
    });
  }
};
var gl = class extends hl {
  constructor(e2 = {}) {
    super({
      ...e2,
      imageSource: new ml(e2)
    });
  }
  shouldSplit(e2) {
    return this.imageSource.isVectorTile ? true : this.tiling.maxLevel > this.calculateLevel(e2);
  }
};
var _l = _ * Math.PI * 2;
var vl = new L("EPSG:3857");
function yl(e2) {
  return /:4326$/i.test(e2);
}
function bl(e2) {
  return /:3857$/i.test(e2);
}
function xl(e2) {
  return e2.trim().split(/\s+/).map((e3) => parseFloat(e3));
}
function Sl(e2, t) {
  yl(t) && ([e2[1], e2[0]] = [e2[0], e2[1]]);
}
function Cl(e2, t) {
  if (bl(t)) return vl.fromNormalizedToCartographic(0.5 + e2[0] / _l, 0.5 + e2[1] / _l, e2), e2[0] *= MathUtils.RAD2DEG, e2[1] *= MathUtils.RAD2DEG, e2;
}
function wl(e2) {
  e2[0] *= MathUtils.DEG2RAD, e2[1] *= MathUtils.DEG2RAD;
}
var Tl = class extends z {
  parse(e2) {
    let t = new TextDecoder("utf-8").decode(new Uint8Array(e2)), n = new DOMParser().parseFromString(t, "text/xml"), r = n.querySelector("Contents"), i2 = Pl(r, "TileMatrixSet").map((e3) => Ml(e3)), a = Pl(r, "Layer").map((e3) => Dl(e3)), o2 = El(n.querySelector("ServiceIdentification"));
    return a.forEach((e3) => {
      e3.tileMatrixSets = e3.tileMatrixSetLinks.map((e4) => i2.find((t2) => t2.identifier === e4));
    }), {
      serviceIdentification: o2,
      tileMatrixSets: i2,
      layers: a
    };
  }
};
function El(e2) {
  return {
    title: e2.querySelector("Title").textContent,
    abstract: e2.querySelector("Abstract")?.textContent || "",
    serviceType: e2.querySelector("ServiceType").textContent,
    serviceTypeVersion: e2.querySelector("ServiceTypeVersion").textContent
  };
}
function Dl(e2) {
  let t = e2.querySelector("Title").textContent, n = e2.querySelector("Identifier").textContent, r = e2.querySelector("Format").textContent, i2 = Pl(e2, "ResourceURL").map((e3) => Ol(e3)), a = Pl(e2, "TileMatrixSetLink").map((e3) => Pl(e3, "TileMatrixSet")[0].textContent), o2 = Pl(e2, "Style").map((e3) => jl(e3)), s2 = Pl(e2, "Dimension").map((e3) => kl(e3)), c = Al(e2.querySelector("WGS84BoundingBox"));
  return c ||= Al(e2.querySelector("BoundingBox")), {
    title: t,
    identifier: n,
    format: r,
    dimensions: s2,
    tileMatrixSetLinks: a,
    styles: o2,
    boundingBox: c,
    resourceUrls: i2
  };
}
function Ol(e2) {
  return {
    template: e2.getAttribute("template"),
    format: e2.getAttribute("format"),
    resourceType: e2.getAttribute("resourceType")
  };
}
function kl(e2) {
  return {
    identifier: e2.querySelector("Identifier").textContent,
    uom: e2.querySelector("UOM")?.textContent || "",
    defaultValue: e2.querySelector("Default").textContent,
    current: e2.querySelector("Current")?.textContent === "true",
    values: Pl(e2, "Value").map((e3) => e3.textContent)
  };
}
function Al(e2) {
  if (!e2) return null;
  let t = e2.nodeName.endsWith("WGS84BoundingBox") ? "urn:ogc:def:crs:CRS::84" : e2.getAttribute("crs"), n = xl(e2.querySelector("LowerCorner").textContent), r = xl(e2.querySelector("UpperCorner").textContent);
  return Sl(n, t), Sl(r, t), Cl(n, t), Cl(r, t), wl(n), wl(r), {
    crs: t,
    lowerCorner: n,
    upperCorner: r,
    bounds: [...n, ...r]
  };
}
function jl(e2) {
  return {
    title: e2.querySelector("Title")?.textContent || null,
    identifier: e2.querySelector("Identifier").textContent,
    isDefault: e2.getAttribute("isDefault") === "true"
  };
}
function Ml(e2) {
  let t = e2.querySelector("SupportedCRS").textContent, n = e2.querySelector("Title")?.textContent || "", r = e2.querySelector("Identifier").textContent, i2 = e2.querySelector("Abstract")?.textContent || "", a = [];
  return e2.querySelectorAll("TileMatrix").forEach((e3, n2) => {
    let r2 = Nl(e3), i3 = 28e-5 * r2.scaleDenominator, o2 = r2.tileWidth * r2.matrixWidth * i3, s2 = r2.tileHeight * r2.matrixHeight * i3, c;
    Sl(r2.topLeftCorner, t), c = bl(t) ? [r2.topLeftCorner[0] + o2, r2.topLeftCorner[1] - s2] : [r2.topLeftCorner[0] + 360 * o2 / _l, r2.topLeftCorner[1] - 360 * s2 / _l], Cl(c, t), Cl(r2.topLeftCorner, t), wl(c), wl(r2.topLeftCorner), r2.bounds = [...r2.topLeftCorner, ...c], [r2.bounds[1], r2.bounds[3]] = [r2.bounds[3], r2.bounds[1]], a.push(r2);
  }), {
    title: n,
    identifier: r,
    abstract: i2,
    supportedCRS: t,
    tileMatrices: a
  };
}
function Nl(e2) {
  return {
    identifier: e2.querySelector("Identifier").textContent,
    tileWidth: parseFloat(e2.querySelector("TileWidth").textContent),
    tileHeight: parseFloat(e2.querySelector("TileHeight").textContent),
    matrixWidth: parseFloat(e2.querySelector("MatrixWidth").textContent),
    matrixHeight: parseFloat(e2.querySelector("MatrixHeight").textContent),
    scaleDenominator: parseFloat(e2.querySelector("ScaleDenominator").textContent),
    topLeftCorner: xl(e2.querySelector("TopLeftCorner").textContent),
    bounds: null
  };
}
function Pl(e2, t) {
  return [...e2.children].filter((e3) => e3.tagName === t);
}
var Fl = _ * Math.PI * 2;
var Il = new L("EPSG:3857");
function Ll(e2) {
  return /:4326$/i.test(e2);
}
function Rl(e2) {
  return /:3857$/i.test(e2);
}
function zl(e2, t) {
  return Rl(t) && (Il.fromNormalizedToCartographic(0.5 + e2[0] / Fl, 0.5 + e2[1] / Fl, e2), e2[0] *= MathUtils.RAD2DEG, e2[1] *= MathUtils.RAD2DEG), e2;
}
function Bl(e2, t, n) {
  let [r, i2] = n.split(".").map((e3) => parseInt(e3)), a = r === 1 && i2 >= 3 || r > 1;
  Ll(t) && a && ([e2[0], e2[1]] = [e2[1], e2[0]]);
}
function Vl(e2) {
  e2[0] *= MathUtils.DEG2RAD, e2[1] *= MathUtils.DEG2RAD;
}
function Hl(e2, t) {
  if (!e2) return null;
  let n = e2.getAttribute("CRS") || e2.getAttribute("crs") || e2.getAttribute("SRS") || "", r = parseFloat(e2.getAttribute("minx")), i2 = parseFloat(e2.getAttribute("miny")), a = parseFloat(e2.getAttribute("maxx")), o2 = parseFloat(e2.getAttribute("maxy")), s2 = [r, i2], c = [a, o2];
  return Bl(s2, n, t), Bl(c, n, t), zl(s2, n), zl(c, n), Vl(s2), Vl(c), {
    crs: n,
    bounds: [...s2, ...c]
  };
}
function Ul(e2) {
  let t = parseFloat(e2.querySelector("westBoundLongitude").textContent), n = parseFloat(e2.querySelector("eastBoundLongitude").textContent), r = parseFloat(e2.querySelector("southBoundLatitude").textContent), i2 = parseFloat(e2.querySelector("northBoundLatitude").textContent), a = [t, r], o2 = [n, i2];
  return Vl(a), Vl(o2), [...a, ...o2];
}
function Wl(e2) {
  let t = parseFloat(e2.getAttribute("minx")), n = parseFloat(e2.getAttribute("maxx")), r = parseFloat(e2.getAttribute("miny")), i2 = parseFloat(e2.getAttribute("maxy")), a = [t, r], o2 = [n, i2];
  return Vl(a), Vl(o2), [...a, ...o2];
}
function Gl(e2) {
  return {
    name: e2.querySelector("Name").textContent,
    title: e2.querySelector("Title").textContent,
    legends: [...e2.querySelectorAll("LegendURL")].map((e3) => ({
      width: parseInt(e3.getAttribute("width")),
      height: parseInt(e3.getAttribute("height")),
      format: e3.querySelector("Format").textContent,
      url: Jl(e3.querySelector("OnlineResource"))
    }))
  };
}
function Kl(e2, t, n = {}) {
  let { styles: r = [], crs: i2 = [], contentBoundingBox: a = null, queryable: o2 = false, opaque: s2 = false } = n, c = e2.querySelector(":scope > Name")?.textContent || null, l2 = e2.querySelector(":scope > Title")?.textContent || "", u = e2.querySelector(":scope > Abstract")?.textContent || "", d2 = [...e2.querySelectorAll(":scope > Keyword")].map((e3) => e3.textContent), f = [...e2.querySelectorAll(":scope > BoundingBox")].map((e3) => Hl(e3, t));
  i2 = [...i2, ...Array.from(e2.querySelectorAll("CRS")).map((e3) => e3.textContent)], r = [...r, ...Array.from(e2.querySelectorAll(":scope > Style")).map((e3) => Gl(e3))], e2.hasAttribute("queryable") && (o2 = e2.getAttribute("queryable") === "1"), e2.hasAttribute("opaque") && (s2 = e2.getAttribute("opaque") === "1"), e2.querySelector("EX_GeographicBoundingBox") ? a = Ul(e2.querySelector("EX_GeographicBoundingBox")) : e2.querySelector("LatLonBoundingBox") && (a = Wl(e2.querySelector("LatLonBoundingBox")));
  let p = Array.from(e2.querySelectorAll(":scope > Layer")).map((e3) => Kl(e3, t, {
    styles: r,
    crs: i2,
    contentBoundingBox: a,
    queryable: o2,
    opaque: s2
  }));
  return {
    name: c,
    title: l2,
    abstract: u,
    queryable: o2,
    opaque: s2,
    keywords: d2,
    crs: i2,
    boundingBoxes: f,
    contentBoundingBox: a,
    styles: r,
    subLayers: p
  };
}
function ql(e2) {
  return {
    name: e2.querySelector("Name")?.textContent || "",
    title: e2.querySelector("Title")?.textContent || "",
    abstract: e2.querySelector("Abstract")?.textContent || "",
    keywords: Array.from(e2.querySelectorAll("Keyword")).map((e3) => e3.textContent),
    maxWidth: parseFloat(e2.querySelector("MaxWidth")) || null,
    maxHeight: parseFloat(e2.querySelector("MaxHeight")) || null,
    layerLimit: parseFloat(e2.querySelector("LayerLimit")) || null
  };
}
function Jl(e2) {
  return e2 ? (e2.getAttribute("xlink:href") || e2.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "").trim() : "";
}
function Yl(e2) {
  let t = Array.from(e2.querySelectorAll("Format")).map((e3) => e3.textContent.trim()), n = Array.from(e2.querySelectorAll("DCPType")).map((e3) => {
    let t2 = e3.querySelector("HTTP"), n2 = t2.querySelector("Get OnlineResource") || t2.querySelector("Get > OnlineResource") || t2.querySelector("Get"), r = t2.querySelector("Post OnlineResource") || t2.querySelector("Post > OnlineResource") || t2.querySelector("Post");
    return {
      type: "HTTP",
      get: Jl(n2),
      post: Jl(r)
    };
  });
  return {
    formats: t,
    dcp: n,
    href: n[0].get
  };
}
function Xl(e2) {
  let t = {};
  return Array.from(e2.querySelectorAll(":scope > *")).forEach((e3) => {
    let n = e3.localName;
    t[n] = Yl(e3);
  }), t;
}
function Zl(e2, t = []) {
  return e2.forEach((e3) => {
    e3.name !== null && t.push(e3), Zl(e3.subLayers, t);
  }), t;
}
var Ql = class extends z {
  parse(e2) {
    let t = new TextDecoder("utf-8").decode(new Uint8Array(e2)), n = new DOMParser().parseFromString(t, "text/xml"), r = (n.querySelector("WMS_Capabilities") || n.querySelector("WMT_MS_Capabilities")).getAttribute("version"), i2 = n.querySelector("Capability"), a = ql(n.querySelector(":scope > Service")), o2 = Xl(i2.querySelector(":scope > Request"));
    return {
      version: r,
      service: a,
      layers: Zl(Array.from(i2.querySelectorAll(":scope > Layer")).map((e3) => Kl(e3, r))),
      request: o2
    };
  }
};
export {
  aa as BaseRegion,
  qi as BatchedTilesPlugin,
  ur as CesiumIonAuthPlugin,
  Pn as CesiumIonOverlay,
  Ua as DebugTilesPlugin,
  kn as DeepZoomOverlay,
  Gs as DefaultMVTAnnotationsDriver,
  vi as GLTFCesiumRTCExtension,
  yi as GLTFExtensionsPlugin,
  _i as GLTFMeshFeaturesExtension,
  li as GLTFStructuralMetadataExtension,
  kt as GeneratedSurfacePlugin,
  An as GeoJSONOverlay,
  Fn as GoogleMapsOverlay,
  En as ImageOverlay,
  Tn as ImageOverlayPlugin,
  ia as LoadRegionPlugin,
  Us as MVTAnnotationsDriver,
  Ks as MVTAnnotationsPlugin,
  Ts as MVTGlyphAtlasTexture,
  Ds as MVTGlyphMaterial,
  Ps as MVTGlyphs,
  Fs as MVTIconGlyphs,
  Ls as MVTLabelGlyphs,
  hl as MVTOverlay,
  mi as MeshFeatures,
  ca as OBBRegion,
  gl as PMTilesOverlay,
  _c as PointCloudEffectsPlugin,
  xc as PotreePlugin,
  lr as QuantizedMeshPlugin,
  sa as RayRegion,
  xi as ReorientationPlugin,
  oa as SphereRegion,
  ai as StructuralMetadata,
  bt as TILE_LEVEL,
  vt as TILE_X,
  yt as TILE_Y,
  Nn as TMSTilesOverlay,
  tl as TerrainRGBMeshPlugin,
  nl as TerrariumMeshPlugin,
  vr as TileCompressionPlugin,
  ra as TileFlatteningPlugin,
  Dn as TiledImageOverlay,
  Fi as TilesFadePlugin,
  qs as TilesetMetadataPlugin,
  Si as UnloadTilesPlugin,
  fr as UpdateOnChangePlugin,
  Ql as WMSCapabilitiesLoader,
  jn as WMSTilesOverlay,
  Tl as WMTSCapabilitiesLoader,
  Mn as WMTSTilesOverlay,
  On as XYZTilesOverlay
};
//# sourceMappingURL=3d-tiles-renderer_three_plugins.js.map
