import {
  I,
  L,
  k,
  z
} from "./chunk-JN3JMODA.js";

// ../../../../../../../abanasiömulasyonv2/node_modules/3d-tiles-renderer/build/plugins-DA5b54_J.js
var i = class {
  constructor(e2 = {}) {
    let { apiToken: t, autoRefreshToken: n = false } = e2;
    this.apiToken = t, this.autoRefreshToken = n, this.authURL = null, this._tokenRefreshPromise = null, this._bearerToken = null, this._bearerHostname = null;
  }
  async fetch(e2, t) {
    await this._tokenRefreshPromise;
    let n = { ...t }, r = this._bearerHostname !== null && new URL(e2).host === this._bearerHostname;
    r && (n.headers = {
      ...n.headers,
      Authorization: this._bearerToken
    });
    let i2 = await fetch(e2, n);
    return r && i2.status >= 400 && i2.status <= 499 && this.autoRefreshToken ? (await this.refreshToken(t), n.headers.Authorization = this._bearerToken, fetch(e2, n)) : i2;
  }
  refreshToken(e2) {
    if (this._tokenRefreshPromise === null) {
      let t = new URL(this.authURL);
      t.searchParams.set("access_token", this.apiToken), this._tokenRefreshPromise = fetch(t, e2).then((e3) => {
        if (!e3.ok) throw Error(`CesiumIonAuthPlugin: Failed to load data with error code ${e3.status}`);
        return e3.json();
      }).then((e3) => (e3.accessToken && e3.url && (this._bearerToken = `Bearer ${e3.accessToken}`, this._bearerHostname = new URL(e3.url).host), this._tokenRefreshPromise = null, e3));
    }
    return this._tokenRefreshPromise;
  }
};
var a = "https://tile.googleapis.com/v1/createSession";
var o = class {
  get isMapTilesSession() {
    return this.authURL === a;
  }
  constructor(e2 = {}) {
    let { apiToken: t, sessionOptions: n = null, autoRefreshToken: r = false } = e2;
    this.apiToken = t, this.autoRefreshToken = r, this.authURL = a, this.sessionToken = null, this.sessionOptions = n, this._tokenRefreshPromise = null, this._authHostname = null;
  }
  async fetch(e2, t) {
    this.sessionToken === null && this.isMapTilesSession && this.refreshToken(t), await this._tokenRefreshPromise, this._authHostname === null && (this._authHostname = new URL(this.authURL).host);
    let n = new URL(e2), r = n.host === this._authHostname;
    r && (n.searchParams.set("key", this.apiToken), this.sessionToken && n.searchParams.set("session", this.sessionToken));
    let i2 = await fetch(n, t);
    return r && i2.status >= 400 && i2.status <= 499 && this.autoRefreshToken && (await this.refreshToken(t), this.sessionToken && n.searchParams.set("session", this.sessionToken), i2 = await fetch(n, t)), this.sessionToken === null && !this.isMapTilesSession ? i2.json().then((e3) => (this.sessionToken = s(e3), e3)) : i2;
  }
  refreshToken(e2) {
    if (this._tokenRefreshPromise === null) {
      let t = new URL(this.authURL);
      t.searchParams.set("key", this.apiToken);
      let n = { ...e2 };
      this.isMapTilesSession && (n.method = "POST", n.body = JSON.stringify(this.sessionOptions), n.headers = n.headers || {}, n.headers = {
        ...n.headers,
        "Content-Type": "application/json"
      }), this._tokenRefreshPromise = fetch(t, n).then((e3) => {
        if (!e3.ok) throw Error(`GoogleCloudAuth: Failed to load data with error code ${e3.status}`);
        return e3.json();
      }).then((e3) => (this.sessionToken = s(e3), this._tokenRefreshPromise = null, e3));
    }
    return this._tokenRefreshPromise;
  }
};
function s(t) {
  if ("session" in t) return t.session;
  {
    let n = null, r = t.root;
    return k(r, (e2) => {
      if (e2.content && e2.content.uri) {
        let [, t2] = e2.content.uri.split("?");
        return n = new URLSearchParams(t2).get("session"), true;
      }
      return false;
    }), n;
  }
}
var c = class {
  constructor() {
    this.creditsCount = {};
  }
  _adjustAttributions(e2, t) {
    let n = this.creditsCount, r = e2.split(/;/g);
    for (let e3 = 0, i2 = r.length; e3 < i2; e3++) {
      let i3 = r[e3];
      i3 in n || (n[i3] = 0), n[i3] += t ? 1 : -1, n[i3] <= 0 && delete n[i3];
    }
  }
  addAttributions(e2) {
    this._adjustAttributions(e2, true);
  }
  removeAttributions(e2) {
    this._adjustAttributions(e2, false);
  }
  toString() {
    return Object.entries(this.creditsCount).sort((e2, t) => {
      let n = e2[1];
      return t[1] - n;
    }).map((e2) => e2[0]).join("; ");
  }
};
var l = "https://tile.googleapis.com/v1/3dtiles/root.json";
var u = class {
  constructor({ apiToken: e2, sessionOptions: t = null, autoRefreshToken: n = false, logoUrl: r = null, useRecommendedSettings: i2 = true }) {
    this.name = "GOOGLE_CLOUD_AUTH_PLUGIN", this.apiToken = e2, this.useRecommendedSettings = i2, this.logoUrl = r, this.auth = new o({
      apiToken: e2,
      autoRefreshToken: n,
      sessionOptions: t
    }), this.tiles = null, this._visibilityChangeCallback = null, this._attributionsManager = new c(), this._logoAttribution = {
      value: "",
      type: "image",
      collapsible: false
    }, this._attribution = {
      value: "",
      type: "string",
      collapsible: true
    };
  }
  init(e2) {
    let { useRecommendedSettings: t, auth: n } = this;
    e2.resetFailedTiles(), e2.rootURL ??= l, n.sessionOptions || (n.authURL = e2.rootURL), t && !n.isMapTilesSession && (e2.errorTarget = 20), this.tiles = e2, this._visibilityChangeCallback = ({ tile: e3, visible: t2 }) => {
      let n2 = e3.engineData.metadata?.asset?.copyright || "";
      t2 ? this._attributionsManager.addAttributions(n2) : this._attributionsManager.removeAttributions(n2);
    }, e2.addEventListener("tile-visibility-change", this._visibilityChangeCallback);
  }
  getAttributions(e2) {
    this.tiles.visibleTiles.size > 0 && (this.logoUrl && (this._logoAttribution.value = this.logoUrl, e2.push(this._logoAttribution)), this._attribution.value = this._attributionsManager.toString(), e2.push(this._attribution));
  }
  dispose() {
    this.tiles.removeEventListener("tile-visibility-change", this._visibilityChangeCallback);
  }
  async fetchData(e2, t) {
    return this.auth.fetch(e2, t);
  }
};
var d = class {
  get apiToken() {
    return this.auth.apiToken;
  }
  set apiToken(e2) {
    this.auth.apiToken = e2;
  }
  get autoRefreshToken() {
    return this.auth.autoRefreshToken;
  }
  set autoRefreshToken(e2) {
    this.auth.autoRefreshToken = e2;
  }
  constructor(e2 = {}) {
    let { apiToken: t, assetId: n = null, autoRefreshToken: r = false, useRecommendedSettings: a2 = true, assetTypeHandler: o2 = (e3, t2, n2) => {
      console.warn(`CesiumIonAuthPlugin: Cesium Ion asset type "${e3}" unhandled.`);
    } } = e2;
    this.name = "CESIUM_ION_AUTH_PLUGIN", this.auth = new i({
      apiToken: t,
      autoRefreshToken: r
    }), this.assetId = n, this.autoRefreshToken = r, this.useRecommendedSettings = a2, this.assetTypeHandler = o2, this.tiles = null, this._tileSetVersion = -1, this._attributions = [];
  }
  init(e2) {
    this.assetId !== null && (e2.rootURL = `https://api.cesium.com/v1/assets/${this.assetId}/endpoint`), this.tiles = e2, this.auth.authURL = e2.rootURL, e2.resetFailedTiles();
  }
  loadRootTileset() {
    return this.auth.refreshToken().then((e2) => (this._initializeFromAsset(e2), this.tiles.invokeOnePlugin((e3) => e3 !== this && e3.loadRootTileset && e3.loadRootTileset()))).catch((e2) => {
      this.tiles.dispatchEvent({
        type: "load-error",
        tile: null,
        error: e2,
        url: this.auth.authURL
      });
    });
  }
  preprocessURL(e2) {
    return e2 = new URL(e2), /^http/.test(e2.protocol) && this._tileSetVersion != -1 && e2.searchParams.set("v", this._tileSetVersion), e2.toString();
  }
  fetchData(e2, t) {
    return this.tiles.getPluginByName("GOOGLE_CLOUD_AUTH_PLUGIN") === null ? this.auth.fetch(e2, t) : null;
  }
  getAttributions(e2) {
    this.tiles.visibleTiles.size > 0 && e2.push(...this._attributions);
  }
  _initializeFromAsset(e2) {
    let t = this.tiles;
    if ("externalType" in e2) {
      let n = new URL(e2.options.url);
      t.rootURL = e2.options.url, t.registerPlugin(new u({
        apiToken: n.searchParams.get("key"),
        autoRefreshToken: this.autoRefreshToken,
        useRecommendedSettings: this.useRecommendedSettings
      }));
    } else {
      e2.type !== "3DTILES" && this.assetTypeHandler(e2.type, t, e2), t.rootURL = e2.url;
      let n = new URL(e2.url);
      n.searchParams.has("v") && this._tileSetVersion === -1 && (this._tileSetVersion = n.searchParams.get("v")), e2.attributions && (this._attributions = e2.attributions.map((e3) => ({
        value: e3.html,
        type: "html",
        collapsible: e3.collapsible
      })));
    }
  }
};
var f = /* @__PURE__ */ Symbol("SUBTREE_TILE");
function p(e2) {
  return e2.implicitTilingData.root.implicitTiling.subdivisionScheme === "OCTREE";
}
function m(e2) {
  return p(e2) ? 8 : 4;
}
function h(e2, t) {
  if (!e2) return [
    0,
    0,
    0
  ];
  let n = e2.implicitTilingData.x, r = e2.implicitTilingData.y, i2 = e2.implicitTilingData.z;
  return [
    2 * n + t % 2,
    2 * r + Math.floor(t / 2) % 2,
    p(e2) ? 2 * i2 + Math.floor(t / 4) % 2 : 0
  ];
}
var g = class {
  constructor(e2, t) {
    this.parent = e2, this.children = [], this.geometricError = 0, this.boundingVolume = null;
    let [n, r, i2] = h(e2, t);
    this.implicitTilingData = {
      level: e2.implicitTilingData.level + 1,
      root: e2.implicitTilingData.root,
      subtreeIdx: t,
      x: n,
      y: r,
      z: i2
    };
  }
  static clone(e2) {
    return {
      parent: e2.parent,
      children: [],
      geometricError: e2.geometricError,
      boundingVolume: e2.boundingVolume,
      implicitTilingData: { ...e2.implicitTilingData }
    };
  }
};
var _ = class extends z {
  constructor(e2) {
    super(), this.tile = e2, this.rootTile = e2.implicitTilingData.root, this.workingPath = null;
  }
  parseBuffer(e2) {
    let r = new DataView(e2), i2 = 0, a2 = I(r);
    console.assert(a2 === "subt", 'SUBTREELoader: The magic bytes equal "subt".'), i2 += 4;
    let o2 = r.getUint32(i2, true);
    console.assert(o2 === 1, 'SUBTREELoader: The version listed in the header is "1".'), i2 += 4;
    let s2 = r.getUint32(i2, true);
    i2 += 8;
    let c2 = r.getUint32(i2, true);
    i2 += 8;
    let l2 = JSON.parse(L(new Uint8Array(e2, i2, s2)));
    return i2 += s2, {
      version: o2,
      subtreeJson: l2,
      subtreeByte: e2.slice(i2, i2 + c2)
    };
  }
  parseJson(e2) {
    return {
      version: 1,
      subtreeJson: e2,
      subtreeByte: new ArrayBuffer(0)
    };
  }
  async parse(e2) {
    let t = e2 instanceof ArrayBuffer || ArrayBuffer.isView(e2) ? this.parseBuffer(e2) : this.parseJson(e2), n = t.subtreeJson;
    (n.propertyTables || n.subtreeMetadata) && console.warn("ImplicitTilingPlugin: Subtree metadata is not supported."), n.contentAvailabilityHeaders = [].concat(n.contentAvailability);
    let r = this.preprocessBuffers(n.buffers), i2 = this.preprocessBufferViews(n.bufferViews, r);
    this.markActiveBufferViews(n, i2);
    let a2 = await this.requestActiveBuffers(r, t.subtreeByte), o2 = this.parseActiveBufferViews(i2, a2);
    this.parseAvailability(t, n, o2), this.expandSubtree(this.tile, t);
  }
  markActiveBufferViews(e2, t) {
    let n, r = e2.tileAvailability;
    isNaN(r.bitstream) ? isNaN(r.bufferView) || (n = t[r.bufferView]) : n = t[r.bitstream], n && (n.isActive = true, n.bufferHeader.isActive = true);
    let i2 = e2.contentAvailabilityHeaders;
    for (let e3 = 0; e3 < i2.length; e3++) n = void 0, isNaN(i2[e3].bitstream) ? isNaN(i2[e3].bufferView) || (n = t[i2[e3].bufferView]) : n = t[i2[e3].bitstream], n && (n.isActive = true, n.bufferHeader.isActive = true);
    n = void 0;
    let a2 = e2.childSubtreeAvailability;
    isNaN(a2.bitstream) ? isNaN(a2.bufferView) || (n = t[a2.bufferView]) : n = t[a2.bitstream], n && (n.isActive = true, n.bufferHeader.isActive = true);
  }
  async requestActiveBuffers(e2, t) {
    let n = [];
    for (let r2 = 0; r2 < e2.length; r2++) {
      let i3 = e2[r2];
      if (!i3.isActive) n.push(Promise.resolve());
      else if (i3.isExternal) {
        let e3 = this.parseImplicitURIBuffer(this.tile, this.rootTile.implicitTiling.subtrees.uri, i3.uri), t2 = fetch(e3, this.fetchOptions).then((e4) => {
          if (!e4.ok) throw Error(`SUBTREELoader: Failed to load external buffer from ${i3.uri} with error code ${e4.status}.`);
          return e4.arrayBuffer();
        }).then((e4) => new Uint8Array(e4));
        n.push(t2);
      } else n.push(Promise.resolve(new Uint8Array(t)));
    }
    let r = await Promise.all(n), i2 = {};
    for (let e3 = 0; e3 < r.length; e3++) {
      let t2 = r[e3];
      t2 && (i2[e3] = t2);
    }
    return i2;
  }
  parseActiveBufferViews(e2, t) {
    let n = {};
    for (let r = 0; r < e2.length; r++) {
      let i2 = e2[r];
      if (!i2.isActive) continue;
      let a2 = i2.byteOffset, o2 = a2 + i2.byteLength, s2 = t[i2.buffer];
      n[r] = s2.slice(a2, o2);
    }
    return n;
  }
  preprocessBuffers(e2 = []) {
    for (let t = 0; t < e2.length; t++) {
      let n = e2[t];
      n.isActive = false, n.isExternal = !!n.uri;
    }
    return e2;
  }
  preprocessBufferViews(e2 = [], t) {
    for (let n = 0; n < e2.length; n++) {
      let r = e2[n];
      r.bufferHeader = t[r.buffer], r.isActive = false, r.isExternal = r.bufferHeader.isExternal;
    }
    return e2;
  }
  parseAvailability(e2, t, n) {
    let r = m(this.rootTile), i2 = this.rootTile.implicitTiling.subtreeLevels, a2 = (r ** +i2 - 1) / (r - 1), o2 = r ** +i2;
    e2._tileAvailability = this.parseAvailabilityBitstream(t.tileAvailability, n, a2), e2._contentAvailabilityBitstreams = [];
    for (let r2 = 0; r2 < t.contentAvailabilityHeaders.length; r2++) {
      let i3 = this.parseAvailabilityBitstream(t.contentAvailabilityHeaders[r2], n, a2);
      e2._contentAvailabilityBitstreams.push(i3);
    }
    e2._childSubtreeAvailability = this.parseAvailabilityBitstream(t.childSubtreeAvailability, n, o2);
  }
  parseAvailabilityBitstream(e2, t, n) {
    if (!isNaN(e2.constant)) return {
      constant: !!e2.constant,
      lengthBits: n
    };
    let r;
    return isNaN(e2.bitstream) ? isNaN(e2.bufferView) || (r = t[e2.bufferView]) : r = t[e2.bitstream], {
      bitstream: r,
      lengthBits: n
    };
  }
  expandSubtree(e2, t) {
    let n = g.clone(e2);
    for (let r2 = 0; t && r2 < t._contentAvailabilityBitstreams.length; r2++) if (t && this.getBit(t._contentAvailabilityBitstreams[r2], 0)) {
      n.content = { uri: this.parseImplicitURI(e2, this.rootTile.content.uri) };
      break;
    }
    e2.children.push(n);
    let r = this.transcodeSubtreeTiles(n, t), i2 = this.listChildSubtrees(t, r);
    for (let e3 = 0; e3 < i2.length; e3++) {
      let t2 = i2[e3], n2 = t2.tile, r2 = this.deriveChildTile(null, n2, null, t2.childMortonIndex);
      r2.content = { uri: this.parseImplicitURI(r2, this.rootTile.implicitTiling.subtrees.uri) }, r2[f] = true, n2.children.push(r2);
    }
  }
  transcodeSubtreeTiles(e2, t) {
    let n = [e2], r = [];
    for (let e3 = 1; e3 < this.rootTile.implicitTiling.subtreeLevels; e3++) {
      let i2 = m(this.rootTile), a2 = (i2 ** +e3 - 1) / (i2 - 1), o2 = i2 * n.length;
      for (let e4 = 0; e4 < o2; e4++) {
        let o3 = a2 + e4, s2 = e4 >> Math.log2(i2), c2 = n[s2];
        if (!this.getBit(t._tileAvailability, o3)) {
          r.push(void 0);
          continue;
        }
        let l2 = this.deriveChildTile(t, c2, o3, e4);
        c2.children.push(l2), r.push(l2);
      }
      n = r, r = [];
    }
    return n;
  }
  deriveChildTile(e2, t, n, r) {
    let i2 = new g(t, r);
    i2.boundingVolume = this.getTileBoundingVolume(i2), i2.geometricError = this.getGeometricError(i2);
    for (let t2 = 0; e2 && t2 < e2._contentAvailabilityBitstreams.length; t2++) if (e2 && this.getBit(e2._contentAvailabilityBitstreams[t2], n)) {
      i2.content = { uri: this.parseImplicitURI(i2, this.rootTile.content.uri) };
      break;
    }
    return i2;
  }
  getBit(e2, t) {
    if (t < 0 || t >= e2.lengthBits) throw Error("Bit index out of bounds.");
    if (e2.constant !== void 0) return e2.constant;
    let n = t >> 3, r = t % 8;
    return (e2.bitstream[n] >> r & 1) == 1;
  }
  getTileBoundingVolume(e2) {
    let t = {};
    if (this.rootTile.boundingVolume.region) {
      let n = [...this.rootTile.boundingVolume.region], r = n[0], i2 = n[2], a2 = n[1], o2 = n[3], s2 = (i2 - r) / 2 ** e2.implicitTilingData.level, c2 = (o2 - a2) / 2 ** e2.implicitTilingData.level;
      n[0] = r + s2 * e2.implicitTilingData.x, n[2] = r + s2 * (e2.implicitTilingData.x + 1), n[1] = a2 + c2 * e2.implicitTilingData.y, n[3] = a2 + c2 * (e2.implicitTilingData.y + 1);
      for (let e3 = 0; e3 < 4; e3++) {
        let t2 = n[e3];
        t2 < -Math.PI ? n[e3] += 2 * Math.PI : t2 > Math.PI && (n[e3] -= 2 * Math.PI);
      }
      if (p(e2)) {
        let t2 = n[4], r2 = (n[5] - t2) / 2 ** e2.implicitTilingData.level;
        n[4] = t2 + r2 * e2.implicitTilingData.z, n[5] = t2 + r2 * (e2.implicitTilingData.z + 1);
      }
      t.region = n;
    }
    if (this.rootTile.boundingVolume.box) {
      let n = [...this.rootTile.boundingVolume.box], r = 2 ** e2.implicitTilingData.level - 1, i2 = 2 ** -e2.implicitTilingData.level, a2 = p(e2) ? 3 : 2;
      for (let t2 = 0; t2 < a2; t2++) {
        n[3 + t2 * 3 + 0] *= i2, n[3 + t2 * 3 + 1] *= i2, n[3 + t2 * 3 + 2] *= i2;
        let a3 = n[3 + t2 * 3 + 0], o2 = n[3 + t2 * 3 + 1], s2 = n[3 + t2 * 3 + 2], c2 = t2 === 0 ? e2.implicitTilingData.x : t2 === 1 ? e2.implicitTilingData.y : e2.implicitTilingData.z;
        n[0] += 2 * a3 * (-0.5 * r + c2), n[1] += 2 * o2 * (-0.5 * r + c2), n[2] += 2 * s2 * (-0.5 * r + c2);
      }
      t.box = n;
    }
    return t;
  }
  getGeometricError(e2) {
    return this.rootTile.geometricError / 2 ** e2.implicitTilingData.level;
  }
  listChildSubtrees(e2, t) {
    let n = [], r = m(this.rootTile);
    for (let i2 = 0; i2 < t.length; i2++) {
      let a2 = t[i2];
      if (a2 !== void 0) for (let t2 = 0; t2 < r; t2++) {
        let o2 = i2 * r + t2;
        this.getBit(e2._childSubtreeAvailability, o2) && n.push({
          tile: a2,
          childMortonIndex: o2
        });
      }
    }
    return n;
  }
  parseImplicitURI(e2, t) {
    return t = t.replace("{level}", e2.implicitTilingData.level), t = t.replace("{x}", e2.implicitTilingData.x), t = t.replace("{y}", e2.implicitTilingData.y), t = t.replace("{z}", e2.implicitTilingData.z), t;
  }
  parseImplicitURIBuffer(e2, t, n) {
    let r = this.parseImplicitURI(e2, t), i2 = new URL(r, this.workingPath + "/");
    return i2.pathname = i2.pathname.substring(0, i2.pathname.lastIndexOf("/")), new URL(i2.pathname + "/" + n, this.workingPath + "/").toString();
  }
};
var v = class {
  constructor() {
    this.name = "IMPLICIT_TILING_PLUGIN";
  }
  init(e2) {
    this.tiles = e2;
  }
  preprocessNode(e2, t, n) {
    e2.implicitTiling ? (e2.internal.hasUnrenderableContent = true, e2.internal.hasRenderableContent = false, e2.implicitTilingData = {
      root: e2,
      subtreeIdx: 0,
      x: 0,
      y: 0,
      z: 0,
      level: 0
    }) : e2[f] && (e2.internal.hasUnrenderableContent = true, e2.internal.hasRenderableContent = false);
  }
  parseTile(e2, t) {
    if (t.implicitTiling || t[f]) {
      let n = new _(t);
      return n.workingPath = t.internal.basePath, n.fetchOptions = this.tiles.fetchOptions, n.parse(e2);
    }
  }
  preprocessURL(e2, t) {
    if (t && t.implicitTiling) {
      let e3 = t.implicitTiling.subtrees.uri.replace("{level}", t.implicitTilingData.level).replace("{x}", t.implicitTilingData.x).replace("{y}", t.implicitTilingData.y).replace("{z}", t.implicitTilingData.z);
      return new URL(e3, t.internal.basePath + "/").toString();
    }
    return e2;
  }
  disposeTile(e2) {
    e2[f] && (e2.children.forEach((e3) => {
      this.tiles.processNodeQueue.remove(e3);
    }), e2.children.length = 0);
  }
};
var y = class {
  constructor() {
    this.name = "ENFORCE_NONZERO_ERROR", this.priority = -Infinity, this.originalError = /* @__PURE__ */ new Map();
  }
  preprocessNode(e2) {
    if (e2.geometricError === 0) {
      let t = e2.parent, n = 1;
      for (; t !== null; ) {
        if (t.geometricError !== 0) {
          e2.geometricError = t.geometricError * 2 ** -n;
          break;
        }
        t = t.parent, n++;
      }
    }
  }
};
var b = (e2, t, n) => Math.max(t, Math.min(n, e2));
var x = class {
  constructor() {
    this.duration = 250, this.fadeCount = 0, this._lastTick = -1, this._fadeState = /* @__PURE__ */ new Map(), this.onFadeComplete = null, this.onFadeStart = null, this.onFadeSetComplete = null, this.onFadeSetStart = null;
  }
  deleteObject(e2) {
    e2 && this.completeFade(e2);
  }
  guaranteeState(e2) {
    let t = this._fadeState;
    return !t.has(e2) && (t.set(e2, {
      fadeInTarget: 0,
      fadeOutTarget: 0,
      fadeIn: 0,
      fadeOut: 0
    }), true);
  }
  completeFade(e2) {
    let t = this._fadeState;
    if (!t.has(e2)) return;
    let n = t.get(e2).fadeOutTarget === 0;
    t.delete(e2), this.fadeCount--, this.onFadeComplete && this.onFadeComplete(e2, n), this.fadeCount === 0 && this.onFadeSetComplete && this.onFadeSetComplete();
  }
  completeAllFades() {
    this._fadeState.forEach((e2, t) => {
      this.completeFade(t);
    });
  }
  forEachObject(e2) {
    this._fadeState.forEach((t, n) => {
      e2(n, t);
    });
  }
  fadeIn(e2) {
    let t = this.guaranteeState(e2), n = this._fadeState.get(e2);
    n.fadeInTarget = 1, n.fadeOutTarget = 0, n.fadeOut = 0, t && (this.fadeCount++, this.fadeCount === 1 && this.onFadeSetStart && this.onFadeSetStart(), this.onFadeStart && this.onFadeStart(e2));
  }
  fadeOut(e2) {
    let t = this.guaranteeState(e2), n = this._fadeState.get(e2);
    n.fadeOutTarget = 1, t && (n.fadeInTarget = 1, n.fadeIn = 1, this.fadeCount++, this.fadeCount === 1 && this.onFadeSetStart && this.onFadeSetStart(), this.onFadeStart && this.onFadeStart(e2));
  }
  isFading(e2) {
    return this._fadeState.has(e2);
  }
  isFadingOut(e2) {
    let t = this._fadeState.get(e2);
    return t && t.fadeOutTarget === 1;
  }
  update() {
    let e2 = globalThis.performance.now();
    this._lastTick === -1 && (this._lastTick = e2);
    let t = this.duration === 0 ? 1 : b((e2 - this._lastTick) / this.duration, 0, 1);
    this._lastTick = e2, this._fadeState.forEach((e3, n) => {
      let { fadeOutTarget: r, fadeInTarget: i2 } = e3, { fadeOut: a2, fadeIn: o2 } = e3, s2 = Math.sign(i2 - o2);
      o2 = b(o2 + s2 * t, 0, 1);
      let c2 = Math.sign(r - a2);
      a2 = b(a2 + c2 * t, 0, 1), e3.fadeIn = o2, e3.fadeOut = a2, (a2 === r && o2 === i2 || r === 1 && a2 >= o2) && this.completeFade(n);
    });
  }
};
var S = /* @__PURE__ */ Symbol("HAS_POPPED_IN");
function C(e2) {
  let t = e2;
  for (; t; ) {
    if (t.traversal.wasSetActive) return t.traversal.wasInFrustum;
    t = t.parent;
  }
  return false;
}
var w = class {
  get fadeDuration() {
    return this._fadeManager.duration;
  }
  set fadeDuration(e2) {
    this._fadeManager.duration = Number(e2);
  }
  get fadingTiles() {
    return this._fadeManager.fadeCount;
  }
  constructor(e2) {
    e2 = {
      maximumFadeOutTiles: 50,
      fadeRootTiles: false,
      fadeDuration: 250,
      ...e2
    }, this.name = "FADE_TILES_PLUGIN", this.priority = -2, this.tiles = null, this.maximumFadeOutTiles = e2.maximumFadeOutTiles, this.fadeRootTiles = e2.fadeRootTiles, this._quickFadeTiles = /* @__PURE__ */ new Set(), this._fadeManager = new x(), this._fadingOutCount = 0, this._fadingBefore = 0, this.fadeDuration = e2.fadeDuration;
  }
  init(e2) {
    this.tiles = e2, this._onLoadModel = ({ scene: e3, tile: t2 }) => {
      this.prepareTileScene(e3, t2);
    }, this._onDisposeModel = ({ tile: t2, scene: n }) => {
      e2.visibleTiles.has(t2) && t2.parent && this._quickFadeTiles.add(t2.parent), this._fadeManager.deleteObject(t2), this.releaseTileScene(n, t2);
    }, this._onUpdateBefore = () => {
      this._fadingBefore = this._fadeManager.fadeCount;
    }, this._onUpdateAfter = () => this._updateAfter(), e2.addEventListener("load-model", this._onLoadModel), e2.addEventListener("dispose-model", this._onDisposeModel), e2.addEventListener("update-before", this._onUpdateBefore), e2.addEventListener("update-after", this._onUpdateAfter);
    let t = this._fadeManager;
    t.onFadeSetStart = () => {
      e2.dispatchEvent({ type: "fade-start" }), e2.dispatchEvent({ type: "needs-render" });
    }, t.onFadeSetComplete = () => {
      e2.dispatchEvent({ type: "fade-end" }), e2.dispatchEvent({ type: "needs-render" });
    }, t.onFadeComplete = (t2, n) => {
      this.resetFadeState(t2, n), n || (e2.invokeOnePlugin((e3) => e3 !== this && e3.setTileVisible && e3.setTileVisible(t2, false)), this._fadingOutCount--);
    }, this._forEachLoadedModel((e3, t2) => this.prepareTileScene(e3, t2));
  }
  _updateAfter() {
    let e2 = this._fadeManager, t = this.tiles;
    e2.update();
    let n = e2.fadeCount;
    this._fadingBefore !== 0 && n !== 0 && (t.dispatchEvent({ type: "fade-change" }), t.dispatchEvent({ type: "needs-render" }));
    let r = this.maximumFadeOutTiles < this._fadingOutCount, i2 = this.updateCameraState(r);
    r && i2 && e2.completeAllFades(), e2.forEachObject((e3, { fadeIn: n2, fadeOut: r2 }) => {
      t.markTileUsed(e3), this.setFadeState(e3, n2, r2);
    });
  }
  setTileVisible(e2, t) {
    let n = this._fadeManager, r = n.isFading(e2);
    return C(e2) ? (n.isFadingOut(e2) && this._fadingOutCount--, t ? e2.internal.depthFromRenderedParent === 1 ? ((e2[S] || this.fadeRootTiles) && n.fadeIn(e2), e2[S] = true) : n.fadeIn(e2) : (this._fadingOutCount++, n.fadeOut(e2)), this._quickFadeTiles.has(e2) && (n.completeFade(e2), this._quickFadeTiles.delete(e2)), r ? true : !t && n.isFading(e2)) : (r && n.completeFade(e2), false);
  }
  dispose() {
    let e2 = this.tiles;
    this._fadeManager.completeAllFades(), e2.removeEventListener("load-model", this._onLoadModel), e2.removeEventListener("dispose-model", this._onDisposeModel), e2.removeEventListener("update-before", this._onUpdateBefore), e2.removeEventListener("update-after", this._onUpdateAfter), this._forEachLoadedModel((e3, t) => {
      this._fadeManager.deleteObject(t), this.releaseTileScene(e3, t);
    }), this._fadeManager.onFadeSetStart = null, this._fadeManager.onFadeSetComplete = null, this._fadeManager.onFadeComplete = null, this._quickFadeTiles.clear(), this.tiles = null;
  }
  _forEachLoadedModel(e2) {
    this.tiles.traverse((t) => {
      let n = t.engineData?.scene;
      return n && e2(n, t), false;
    }, null, false);
  }
  prepareTileScene() {
    throw Error("TilesFadePluginBase: prepareTileScene must be implemented.");
  }
  releaseTileScene() {
    throw Error("TilesFadePluginBase: releaseTileScene must be implemented.");
  }
  setFadeState() {
    throw Error("TilesFadePluginBase: setFadeState must be implemented.");
  }
  resetFadeState() {
    throw Error("TilesFadePluginBase: resetFadeState must be implemented.");
  }
  updateCameraState() {
    throw Error("TilesFadePluginBase: updateCameraState must be implemented.");
  }
};
function T(e2) {
  return e2 >> 1 ^ -(e2 & 1);
}
var E = class e extends z {
  static getAcceptHeader(e2 = []) {
    return `application/vnd.quantized-mesh${e2.length > 0 ? `;extensions=${e2.join("-")}` : ""},application/octet-stream;q=0.9`;
  }
  constructor(...t) {
    super(...t), this.fetchOptions.headers = { Accept: e.getAcceptHeader() };
  }
  loadAsync(...t) {
    let { fetchOptions: n } = this;
    return n.headers = n.headers || {}, n.headers.Accept = e.getAcceptHeader([
      "octvertexnormals",
      "watermask",
      "metadata"
    ]), super.loadAsync(...t);
  }
  parse(e2) {
    let t = 0, n = new DataView(e2), r = () => {
      let e3 = n.getFloat64(t, true);
      return t += 8, e3;
    }, i2 = () => {
      let e3 = n.getFloat32(t, true);
      return t += 4, e3;
    }, a2 = () => {
      let e3 = n.getUint32(t, true);
      return t += 4, e3;
    }, o2 = () => {
      let e3 = n.getUint8(t);
      return t += 1, e3;
    }, s2 = (n2, r2) => {
      let i3 = new r2(e2, t, n2);
      return t += n2 * r2.BYTES_PER_ELEMENT, i3;
    }, c2 = {
      center: [
        r(),
        r(),
        r()
      ],
      minHeight: i2(),
      maxHeight: i2(),
      sphereCenter: [
        r(),
        r(),
        r()
      ],
      sphereRadius: r(),
      horizonOcclusionPoint: [
        r(),
        r(),
        r()
      ]
    }, l2 = a2(), u2 = s2(l2, Uint16Array), d2 = s2(l2, Uint16Array), f2 = s2(l2, Uint16Array), p2 = new Float32Array(l2), m2 = new Float32Array(l2), h2 = new Float32Array(l2), g2 = 0, _2 = 0, v2 = 0, y2 = 32767;
    for (let e3 = 0; e3 < l2; ++e3) g2 += T(u2[e3]), _2 += T(d2[e3]), v2 += T(f2[e3]), p2[e3] = g2 / y2, m2[e3] = _2 / y2, h2[e3] = v2 / y2;
    let b2 = l2 > 65536, x2 = b2 ? Uint32Array : Uint16Array;
    t = b2 ? Math.ceil(t / 4) * 4 : Math.ceil(t / 2) * 2;
    let S2 = s2(a2() * 3, x2), C2 = 0;
    for (var w2 = 0; w2 < S2.length; ++w2) {
      let e3 = S2[w2];
      S2[w2] = C2 - e3, e3 === 0 && ++C2;
    }
    let E2 = (e3, t2) => m2[t2] - m2[e3], O = (e3, t2) => -E2(e3, t2), k2 = (e3, t2) => p2[e3] - p2[t2], A = (e3, t2) => -k2(e3, t2), j = s2(a2(), x2);
    j.sort(E2);
    let M = s2(a2(), x2);
    M.sort(k2);
    let N = s2(a2(), x2);
    N.sort(O);
    let P = s2(a2(), x2);
    P.sort(A);
    let F = {
      westIndices: j,
      southIndices: M,
      eastIndices: N,
      northIndices: P
    }, I2 = {};
    for (; t < n.byteLength; ) {
      let e3 = o2(), t2 = a2();
      if (e3 === 1) {
        let t3 = s2(l2 * 2, Uint8Array), n2 = new Float32Array(l2 * 3);
        for (let e4 = 0; e4 < l2; e4++) {
          let r2 = t3[2 * e4 + 0] / 255 * 2 - 1, i3 = t3[2 * e4 + 1] / 255 * 2 - 1, a3 = 1 - (Math.abs(r2) + Math.abs(i3));
          if (a3 < 0) {
            let e5 = r2;
            r2 = (1 - Math.abs(i3)) * D(e5), i3 = (1 - Math.abs(e5)) * D(i3);
          }
          let o3 = Math.sqrt(r2 * r2 + i3 * i3 + a3 * a3);
          n2[3 * e4 + 0] = r2 / o3, n2[3 * e4 + 1] = i3 / o3, n2[3 * e4 + 2] = a3 / o3;
        }
        I2.octvertexnormals = {
          extensionId: e3,
          normals: n2
        };
      } else if (e3 === 2) {
        let n2 = t2 === 1 ? 1 : 256;
        I2.watermask = {
          extensionId: e3,
          mask: s2(n2 * n2, Uint8Array),
          size: n2
        };
      } else if (e3 === 4) {
        let t3 = s2(a2(), Uint8Array), n2 = new TextDecoder().decode(t3);
        I2.metadata = {
          extensionId: e3,
          json: JSON.parse(n2)
        };
      }
    }
    return {
      header: c2,
      indices: S2,
      vertexData: {
        u: p2,
        v: m2,
        height: h2
      },
      edgeIndices: F,
      extensions: I2
    };
  }
};
function D(e2) {
  return e2 < 0 ? -1 : 1;
}

export {
  i,
  o,
  u,
  d,
  v,
  y,
  x,
  w,
  E
};
//# sourceMappingURL=chunk-73WRQV6T.js.map
