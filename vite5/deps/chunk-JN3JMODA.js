// ../../../../../../../abanasiömulasyonv2/node_modules/3d-tiles-renderer/build/renderer-DeFihliu.js
var e = Object.defineProperty;
var t = (t2, n2) => {
  let r2 = Object.setPrototypeOf({}, null);
  for (var i2 in t2) e(r2, i2, {
    get: t2[i2],
    enumerable: true
  });
  return n2 & 1 || e(r2, Symbol.toStringTag, { value: "Module" }), n2 & 2 ? r2 : Object.preventExtensions(r2);
};
function n(e2) {
  try {
    let t2 = typeof location < "u" ? location.href : void 0;
    return new URL(e2, t2).origin;
  } catch {
    return null;
  }
}
function r(e2) {
  if (!e2) return null;
  let t2 = e2.length, n2 = e2.indexOf("?"), r2 = e2.indexOf("#");
  n2 !== -1 && (t2 = Math.min(t2, n2)), r2 !== -1 && (t2 = Math.min(t2, r2));
  let i2 = e2.lastIndexOf(".", t2), a2 = e2.lastIndexOf("/", t2), o2 = e2.indexOf("://");
  return o2 !== -1 && o2 + 2 === a2 || i2 === -1 || i2 < a2 ? null : e2.substring(i2 + 1, t2) || null;
}
var i = class {
  static pending = /* @__PURE__ */ new Map();
  static session = null;
  static setXRSession(e2) {
    e2 !== this.session && (this.flushPending(), this.session = e2);
  }
  static requestAnimationFrame(e2) {
    let { session: t2, pending: n2 } = this, r2, i2 = () => {
      n2.delete(r2), e2();
    };
    return r2 = t2 ? t2.requestAnimationFrame(i2) : requestAnimationFrame(i2), n2.set(r2, e2), r2;
  }
  static cancelAnimationFrame(e2) {
    let { pending: t2, session: n2 } = this;
    t2.delete(e2), n2 ? n2.cancelAnimationFrame(e2) : cancelAnimationFrame(e2);
  }
  static flushPending() {
    this.pending.forEach((e2, t2) => {
      e2(), this.cancelAnimationFrame(t2);
    });
  }
};
var a = class {
  constructor() {
    this._owners = /* @__PURE__ */ new Map(), this._references = /* @__PURE__ */ new Map(), this._totalBytes = 0;
  }
  track(e2, t2, n2 = {}) {
    let r2 = this._owners.get(e2);
    if (r2 || (r2 = /* @__PURE__ */ new Set(), this._owners.set(e2, r2)), r2.has(t2)) return;
    r2.add(t2);
    let i2 = this._references.get(t2);
    if (!i2) {
      let { label: e3 = null, bytes: r3 = 0, dispose: a2 = null } = n2;
      i2 = {
        count: 0,
        label: e3,
        bytes: Math.round(r3),
        dispose: a2
      }, this._references.set(t2, i2), this._totalBytes += i2.bytes;
    }
    i2.count++;
  }
  release(e2, t2) {
    let n2 = this._owners.get(e2);
    n2 && n2.has(t2) && (n2.delete(t2), n2.size === 0 && this._owners.delete(e2), this._releaseReference(t2));
  }
  releaseAll(e2) {
    let t2 = this._owners.get(e2);
    t2 && (this._owners.delete(e2), t2.forEach((e3) => this._releaseReference(e3)));
  }
  getBytes(e2, t2 = null) {
    let n2 = this._owners.get(e2);
    if (!n2) return 0;
    let r2 = 0;
    return n2.forEach((e3) => {
      let n3 = this._references.get(e3);
      (t2 === null || n3.label === t2) && (r2 += n3.bytes);
    }), r2;
  }
  getTotalBytes() {
    return this._totalBytes;
  }
  getBytesByLabel(e2 = {}) {
    return this._references.forEach(({ label: t2, bytes: n2 }) => {
      e2[t2] = (e2[t2] || 0) + n2;
    }), e2;
  }
  _releaseReference(e2) {
    let t2 = this._references.get(e2);
    t2.count--, t2.count === 0 && (this._references.delete(e2), this._totalBytes -= t2.bytes, t2.dispose && t2.dispose(e2));
  }
};
var o = 2 ** 30;
var s = class {
  get cachedBytes() {
    return this.resourceTracker.getTotalBytes();
  }
  get unloadPriorityCallback() {
    return this._unloadPriorityCallback;
  }
  set unloadPriorityCallback(e2) {
    e2.length === 1 ? (console.warn('LRUCache: "unloadPriorityCallback" function has been changed to take two arguments.'), this._unloadPriorityCallback = (t2, n2) => {
      let r2 = e2(t2), i2 = e2(n2);
      return r2 < i2 ? -1 : +(r2 > i2);
    }) : this._unloadPriorityCallback = e2;
  }
  constructor() {
    this.minSize = 6e3, this.maxSize = 8e3, this.minBytesSize = 0.3 * o, this.maxBytesSize = 0.4 * o, this.unloadPercent = 0.05, this.autoMarkUnused = true, this.resourceTracker = new a(), this.itemSet = /* @__PURE__ */ new Map(), this.usedSet = /* @__PURE__ */ new Set(), this.callbacks = /* @__PURE__ */ new Map(), this.unloadingHandle = -1, this.loadedSet = /* @__PURE__ */ new Set(), this._unloadPriorityCallback = null, this._itemList = [];
    let e2 = this.itemSet;
    this.defaultPriorityCallback = (t2) => e2.get(t2);
  }
  isFull() {
    return this.itemSet.size >= this.maxSize || this.resourceTracker.getTotalBytes() >= this.maxBytesSize;
  }
  getMemoryUsage(e2) {
    return console.warn('LRUCache: "getMemoryUsage" is deprecated. Use "resourceTracker.getBytes", instead.'), this.resourceTracker.getBytes(e2);
  }
  setMemoryUsage(e2, t2) {
    console.warn('LRUCache: "setMemoryUsage" is deprecated and does nothing. Track memory with "resourceTracker", instead.');
  }
  add(e2, t2) {
    let n2 = this.itemSet;
    if (n2.has(e2) || this.isFull()) return false;
    let r2 = this.usedSet, i2 = this.callbacks;
    return r2.add(e2), n2.set(e2, Date.now()), i2.set(e2, t2), true;
  }
  has(e2) {
    return this.itemSet.has(e2);
  }
  remove(e2) {
    let t2 = this.usedSet, n2 = this.itemSet, r2 = this.callbacks, i2 = this.loadedSet;
    return n2.has(e2) ? (r2.get(e2)(e2), t2.delete(e2), n2.delete(e2), r2.delete(e2), i2.delete(e2), true) : false;
  }
  setLoaded(e2, t2) {
    let { itemSet: n2, loadedSet: r2 } = this;
    n2.has(e2) && (t2 === true ? r2.add(e2) : r2.delete(e2));
  }
  markUsed(e2) {
    let t2 = this.itemSet, n2 = this.usedSet;
    t2.has(e2) && !n2.has(e2) && (t2.set(e2, Date.now()), n2.add(e2));
  }
  markUnused(e2) {
    this.usedSet.delete(e2);
  }
  markAllUnused() {
    this.usedSet.clear();
  }
  isUsed(e2) {
    return this.usedSet.has(e2);
  }
  unloadUnusedContent() {
    let { unloadPercent: e2, minSize: t2, maxSize: n2, itemSet: r2, usedSet: a2, loadedSet: o2, minBytesSize: s2, maxBytesSize: c2, resourceTracker: l2, _itemList: u2 } = this, d = r2.size - a2.size, f = r2.size - o2.size, p = l2.getTotalBytes(), m = Math.max(Math.min(r2.size - t2, d), 0), h = p - s2, g = this.unloadPriorityCallback || this.defaultPriorityCallback, _2 = false, v2 = m > 0 && d > 0 || f && r2.size > n2;
    if (d && p > s2 || f && p > c2 || v2) {
      u2.length = r2.size;
      let i2 = 0;
      for (let e3 of r2.keys()) u2[i2] = e3, i2++;
      u2.sort((e3, t3) => {
        let n3 = a2.has(e3);
        if (n3 === a2.has(t3)) {
          let n4 = o2.has(e3);
          return n4 === o2.has(t3) ? -g(e3, t3) : n4 ? 1 : -1;
        }
        return n3 ? 1 : -1;
      });
      let f2 = Math.max(t2 * e2, m * e2), v3 = Math.ceil(Math.min(f2, d, m)), y2 = Math.max(e2 * h, e2 * s2), ee2 = Math.min(y2, h), b2 = 0, x2 = 0;
      for (; b2 < u2.length && (l2.getTotalBytes() > c2 || r2.size > n2); ) {
        let e3 = u2[b2];
        if (r2.has(e3)) {
          if (a2.has(e3) && o2.has(e3) || l2.getTotalBytes() - l2.getBytes(e3) < c2 && r2.size <= n2) break;
          this.remove(e3), x2++;
        }
        b2++;
      }
      for (; b2 < u2.length && (p - l2.getTotalBytes() < ee2 || x2 < v3); ) {
        let e3 = u2[b2];
        if (r2.has(e3)) {
          if (a2.has(e3) || l2.getTotalBytes() - l2.getBytes(e3) < s2 && x2 >= v3) break;
          this.remove(e3), x2++;
        }
        b2++;
      }
      u2.length = 0;
      let S2 = p - l2.getTotalBytes();
      _2 = x2 < m || S2 < h && x2 < d, _2 &&= x2 > 0;
    }
    _2 && (this.unloadingHandle = i.requestAnimationFrame(() => this.scheduleUnload()));
  }
  scheduleUnload() {
    i.cancelAnimationFrame(this.unloadingHandle), this.scheduled || (this.scheduled = true, queueMicrotask(() => {
      this.scheduled = false, this.unloadUnusedContent();
    }));
  }
};
var c = class extends DOMException {
  constructor() {
    super("PriorityQueue: Item removed", "AbortError");
  }
};
var l = class {
  get running() {
    return this.items.length !== 0 || this.currJobs !== 0;
  }
  constructor() {
    this.maxJobs = 6, this.items = [], this.callbacks = /* @__PURE__ */ new Map(), this.currJobs = 0, this.scheduled = false, this.autoUpdate = true, this.priorityCallback = null, this._schedulingCallback = (e2) => {
      i.requestAnimationFrame(e2);
    }, this._runjobs = () => {
      this.scheduled = false, this.tryRunJobs();
    };
  }
  sort() {
    let e2 = this.priorityCallback, t2 = this.items;
    e2 !== null && t2.sort(e2);
  }
  has(e2) {
    return this.callbacks.has(e2);
  }
  add(e2, t2) {
    let n2 = {
      callback: t2,
      reject: null,
      resolve: null,
      promise: null
    };
    return n2.promise = new Promise((t3, r2) => {
      let i2 = this.items, a2 = this.callbacks;
      n2.resolve = t3, n2.reject = r2, i2.unshift(e2), a2.set(e2, n2), this.autoUpdate && this.scheduleJobRun();
    }), n2.promise;
  }
  remove(e2) {
    let t2 = this.items, n2 = this.callbacks, r2 = t2.indexOf(e2);
    if (r2 !== -1) {
      let i2 = n2.get(e2);
      i2.promise.catch((e3) => {
        if (e3.name !== "AbortError") throw e3;
      }), i2.reject(new c()), t2.splice(r2, 1), n2.delete(e2);
    }
  }
  removeByFilter(e2) {
    let { items: t2 } = this;
    for (let n2 = 0; n2 < t2.length; n2++) {
      let r2 = t2[n2];
      e2(r2) && (this.remove(r2), n2--);
    }
  }
  tryRunJobs() {
    this.sort();
    let e2 = this.items, t2 = this.callbacks, n2 = this.maxJobs, r2 = 0, i2 = () => {
      this.currJobs--, this.autoUpdate && this.scheduleJobRun();
    };
    for (; n2 > this.currJobs && e2.length > 0 && r2 < n2; ) {
      this.currJobs++, r2++;
      let n3 = e2.pop(), { callback: a2, resolve: o2, reject: s2 } = t2.get(n3);
      t2.delete(n3);
      let c2;
      try {
        c2 = a2(n3);
      } catch (e3) {
        s2(e3), i2();
        continue;
      }
      c2 instanceof Promise ? c2.then(o2).catch(s2).finally(i2) : (o2(c2), i2());
    }
  }
  flush(e2) {
    let { items: t2, callbacks: n2 } = this, r2 = t2.indexOf(e2);
    if (!n2.has(e2)) return;
    let { callback: i2, resolve: a2, reject: o2 } = n2.get(e2);
    n2.delete(e2), t2.splice(r2, 1);
    let s2;
    try {
      s2 = i2(e2);
    } catch (e3) {
      o2(e3);
      return;
    }
    return s2 instanceof Promise ? s2.then(a2).catch(o2) : a2(s2), s2;
  }
  scheduleJobRun() {
    this.scheduled ||= (this._schedulingCallback(this._runjobs), true);
  }
};
var u = class {
  get running() {
    for (let e2 of this.originQueues.values()) if (e2.running) return true;
    return false;
  }
  get maxJobsPerOrigin() {
    return this._maxJobsPerOrigin;
  }
  set maxJobsPerOrigin(e2) {
    this._maxJobsPerOrigin = e2, this.originQueues.forEach((t2) => t2.maxJobs = e2);
  }
  get maxJobs() {
    return this.maxJobsPerOrigin;
  }
  set maxJobs(e2) {
    console.warn('DownloadPriorityQueue: "maxJobs" is no longer valid and limits jobs per server origin. Use "maxJobsPerOrigin", instead.'), this.maxJobsPerOrigin = e2;
  }
  get priorityCallback() {
    return this._priorityCallback;
  }
  set priorityCallback(e2) {
    this._priorityCallback = e2, this.originQueues.forEach((t2) => t2.priorityCallback = e2);
  }
  constructor() {
    this.originQueues = /* @__PURE__ */ new Map(), this._itemQueues = /* @__PURE__ */ new WeakMap(), this._maxJobsPerOrigin = 6, this._priorityCallback = null;
  }
  add(e2, t2, r2, i2 = null) {
    this.originQueues.forEach((e3, t3) => {
      e3.running || this.originQueues.delete(t3);
    });
    let a2 = e2 === null ? null : n(e2), o2 = this.originQueues.get(a2);
    o2 || (o2 = new l(), o2.maxJobs = this._maxJobsPerOrigin, o2.priorityCallback = this._priorityCallback, this.originQueues.set(a2, o2));
    let s2 = this._itemQueues.get(t2);
    if (s2 && s2 !== o2 && s2.has(t2)) throw Error("DownloadPriorityQueue: Item is already queued with a different url origin.");
    this._itemQueues.set(t2, o2);
    let c2 = o2.add(t2, r2);
    return i2 !== null && (i2.aborted ? this.remove(t2) : i2.addEventListener("abort", () => this.remove(t2), { once: true })), c2;
  }
  remove(e2) {
    let t2 = this._itemQueues.get(e2);
    t2 && (t2.remove(e2), this._itemQueues.delete(e2));
  }
  has(e2) {
    let t2 = this._itemQueues.get(e2);
    return !!(t2 && t2.has(e2));
  }
};
var _ = 6378137;
var v = 1 / 298.257223563;
var y = 6356752314245179e-9;
var ee = [
  _,
  _,
  y
];
var b = {
  inView: false,
  error: Infinity,
  distanceFromCamera: Infinity
};
function x(e2) {
  return e2 === 4 || e2 === -1;
}
function S(e2, t2) {
  return C(e2) && e2.traversal.lastFrameVisited === t2 && e2.traversal.used;
}
function C(e2) {
  return !!e2.traversal;
}
function w(e2) {
  let { children: t2 } = e2, n2 = t2.length === 0 || C(t2[t2.length - 1]), r2 = !e2.internal.hasUnrenderableContent || x(e2.internal.loadingState);
  return n2 && r2;
}
function T(e2) {
  return e2.traversal.unconditionallyRefine;
}
function E(e2, t2, n2 = true) {
  if (C(e2) && (t2.ensureChildrenArePreprocessed(e2), e2.traversal.lastFrameVisited !== t2.frameCount && (e2.traversal.wasInFrustum = e2.traversal.inFrustum, e2.traversal.wasSetActive = e2.traversal.active, e2.traversal.wasSetVisible = e2.traversal.visible, e2.traversal.usedLastFrame = e2.traversal.used, e2.traversal.lastFrameVisited = t2.frameCount, e2.traversal.used = false, e2.traversal.inFrustum = false, e2.traversal.isLeaf = false, e2.traversal.visible = false, e2.traversal.active = false, e2.traversal.error = Infinity, e2.traversal.distanceFromCamera = Infinity, e2.traversal.allChildrenReady = false, e2.traversal.allChildrenLoaded = false, e2.traversal.kicked = false, e2.traversal.allUsedChildrenProcessed = false, n2 && (t2.calculateTileViewErrorWithPlugin(e2, b), e2.traversal.inFrustum = b.inView, e2.traversal.error = b.error, e2.traversal.distanceFromCamera = b.distanceFromCamera), e2.traversal.unconditionallyRefine = e2.internal.hasUnrenderableContent, !e2.traversal.unconditionallyRefine))) {
    let t3 = e2.parent;
    for (; t3 && t3.traversal.unconditionallyRefine; ) t3 = t3.parent;
    t3 && t3.geometricError <= e2.geometricError && (e2.traversal.unconditionallyRefine = true);
  }
}
function D(e2, t2, n2 = false) {
  if (E(e2, t2), n2 ? t2.markTileUsed(e2) : O(e2), T(e2) && w(e2)) {
    let r2 = e2.children;
    for (let e3 = 0, i2 = r2.length; e3 < i2; e3++) D(r2[e3], t2, n2);
  }
}
function te(e2, t2) {
  if (E(e2, t2), e2.traversal.usedLastFrame && (O(e2), e2.traversal.wasSetActive && (e2.traversal.active = true), (!e2.traversal.active || T(e2)) && w(e2))) {
    let n2 = e2.children;
    for (let e3 = 0, r2 = n2.length; e3 < r2; e3++) te(n2[e3], t2);
  }
}
function O(e2) {
  e2.traversal.used = true;
}
function ne(e2, t2) {
  return !(e2.traversal.error <= t2.errorTarget && !T(e2) || t2.maxDepth > 0 && e2.internal.depth + 1 >= t2.maxDepth || !w(e2));
}
function re(e2, t2) {
  let { frameCount: n2 } = t2, { children: r2 } = e2;
  for (let e3 = 0, i2 = r2.length; e3 < i2; e3++) {
    let i3 = r2[e3];
    S(i3, n2) && (i3.traversal.active && (i3.traversal.kicked = true, i3.traversal.active = false), re(i3, t2));
  }
}
function ie(e2) {
  return !T(e2) && (!e2.internal.hasContent || x(e2.internal.loadingState));
}
function ae(e2, t2) {
  if (E(e2, t2), !e2.traversal.inFrustum) return;
  let n2 = e2.parent;
  if (n2 && n2.refine === "ADD" && !n2.internal.hasUnrenderableContent && e2.geometricError > 0 && e2.traversal.error * (n2.geometricError / e2.geometricError) <= t2.errorTarget) return;
  if (!ne(e2, t2)) {
    O(e2);
    return;
  }
  let r2 = false, i2 = false, a2 = e2.children;
  for (let e3 = 0, n3 = a2.length; e3 < n3; e3++) {
    let n4 = a2[e3];
    ae(n4, t2), r2 ||= S(n4, t2.frameCount), i2 ||= n4.traversal.inFrustum;
  }
  if (e2.refine === "REPLACE" && !i2 && a2.length !== 0) {
    e2.traversal.inFrustum = false, t2.markTileUsed(e2);
    for (let e3 = 0, n3 = a2.length; e3 < n3; e3++) D(a2[e3], t2, true);
  } else if (O(e2), e2.refine === "REPLACE" && r2 && (t2.loadSiblings || t2.loadAncestors)) for (let e3 = 0, n3 = a2.length; e3 < n3; e3++) D(a2[e3], t2);
}
function oe(e2, t2) {
  let n2 = t2.frameCount;
  if (!S(e2, n2)) return;
  let r2 = e2.children, i2 = false;
  for (let e3 = 0, t3 = r2.length; e3 < t3; e3++) {
    let t4 = r2[e3];
    i2 ||= S(t4, n2);
  }
  if (!i2) e2.traversal.isLeaf = true;
  else {
    for (let e3 = 0, n3 = r2.length; e3 < n3; e3++) oe(r2[e3], t2);
    let i3 = true;
    for (let e3 = 0, t3 = r2.length; e3 < t3; e3++) {
      let t4 = r2[e3];
      if (S(t4, n2)) {
        let e4 = !T(t4), n3 = !t4.internal.hasContent || x(t4.internal.loadingState);
        e4 && n3 || t4.traversal.allChildrenLoaded || (i3 = false);
      }
    }
    e2.traversal.allChildrenLoaded = i3;
  }
  let a2 = true;
  for (let e3 = 0, n3 = r2.length; e3 < n3; e3++) {
    let n4 = r2[e3];
    S(n4, t2.frameCount) && !n4.traversal.allUsedChildrenProcessed && (a2 = false);
  }
  e2.traversal.allUsedChildrenProcessed = a2 && w(e2);
}
function se(e2, t2) {
  if (!S(e2, t2.frameCount)) return;
  let n2 = e2.children;
  if (e2.refine === "REPLACE" && t2.loadAncestors && !e2.traversal.allChildrenLoaded && !T(e2) && (e2.traversal.isLeaf = true), e2.traversal.isLeaf) {
    if (!T(e2) && (e2.traversal.active = true, w(e2) && e2.internal.hasContent && !x(e2.internal.loadingState))) for (let e3 = 0, r3 = n2.length; e3 < r3; e3++) te(n2[e3], t2);
    return;
  }
  let r2 = n2.length > 0;
  for (let e3 = 0, i2 = n2.length; e3 < i2; e3++) {
    let i3 = n2[e3];
    se(i3, t2), S(i3, t2.frameCount) && !(i3.traversal.active && ie(i3)) && !i3.traversal.allChildrenReady && (r2 = false);
  }
  e2.traversal.allChildrenReady = r2, e2.refine === "REPLACE" && !r2 && e2.traversal.wasSetActive && ie(e2) && (e2.traversal.active = true, re(e2, t2));
}
function ce(e2, t2) {
  E(e2, t2, false);
  let n2 = S(e2, t2.frameCount);
  if (n2 && (e2.internal.hasUnrenderableContent && (t2.markTileUsed(e2), t2.queueTileForDownload(e2)), e2.refine === "ADD" && (e2.traversal.active = true), (e2.traversal.active || e2.traversal.kicked) && e2.internal.hasContent && (t2.markTileUsed(e2), e2.traversal.allUsedChildrenProcessed && t2.queueTileForDownload(e2), e2.internal.loadingState !== 4 && (e2.traversal.active = false)), t2.loadAncestors && e2.internal.hasContent && (t2.markTileUsed(e2), t2.queueTileForDownload(e2)), e2.internal.virtualChildCount > 0 && e2.internal.hasContent && t2.markTileUsed(e2), e2.traversal.visible = e2.internal.hasRenderableContent && e2.traversal.active && e2.traversal.inFrustum && e2.internal.loadingState === 4, t2.stats.used++, e2.traversal.inFrustum && t2.stats.inFrustum++), n2 || C(e2) && e2.traversal.usedLastFrame) {
    let r2 = false, i2 = false;
    n2 ? (r2 = e2.traversal.active, i2 = t2.displayActiveTiles && e2.traversal.active || e2.traversal.visible) : E(e2, t2, false), e2.internal.hasRenderableContent && e2.internal.loadingState === 4 ? (r2 && t2.stats.active++, i2 && t2.stats.visible++, e2.traversal.wasSetActive !== r2 && t2.invokeOnePlugin((t3) => t3.setTileActive && t3.setTileActive(e2, r2)), e2.traversal.wasSetVisible !== i2 && t2.invokeOnePlugin((t3) => t3.setTileVisible && t3.setTileVisible(e2, i2))) : e2.internal.hasRenderableContent || (i2 = e2.traversal.active && e2.traversal.inFrustum, e2.traversal.wasSetVisible !== i2 && t2.invokeOnePlugin((t3) => t3.setEmptyTileVisible && t3.setEmptyTileVisible(e2, i2))), e2.traversal.visible = i2, e2.traversal.active = r2;
    let a2 = e2.children;
    for (let e3 = 0, n3 = a2.length; e3 < n3; e3++) ce(a2[e3], t2);
  }
}
function le(e2, t2) {
  ae(e2, t2), oe(e2, t2), se(e2, t2), ce(e2, t2);
}
function ue(e2) {
  let t2 = null;
  return () => {
    t2 === null && (t2 = i.requestAnimationFrame(() => {
      t2 = null, e2();
    }));
  };
}
var de = t({
  traverseAncestors: () => fe,
  traverseSet: () => k
});
function k(e2, t2 = null, n2 = null) {
  let r2 = [];
  for (r2.push(e2), r2.push(null), r2.push(0); r2.length > 0; ) {
    let e3 = r2.pop(), i2 = r2.pop(), a2 = r2.pop();
    if (t2 && t2(a2, i2, e3)) {
      n2 && n2(a2, i2, e3);
      return;
    }
    let o2 = a2.children;
    if (o2) for (let t3 = o2.length - 1; t3 >= 0; t3--) r2.push(o2[t3]), r2.push(a2), r2.push(e3 + 1);
    n2 && n2(a2, i2, e3);
  }
}
function fe(e2, t2 = null) {
  let n2 = e2;
  for (; n2; ) {
    let e3 = n2.internal.depth, r2 = n2.parent;
    t2 && t2(n2, r2, e3), n2 = r2;
  }
}
var pe = /* @__PURE__ */ Symbol("PLUGIN_REGISTERED");
var A = {
  inView: true,
  error: 0,
  distance: Infinity
};
var me = (e2, t2) => {
  let n2 = e2.priority || 0, r2 = t2.priority || 0;
  return n2 === r2 ? !e2.traversal || !t2.traversal ? 0 : e2.traversal.used === t2.traversal.used ? e2.traversal.error === t2.traversal.error ? e2.traversal.distanceFromCamera === t2.traversal.distanceFromCamera ? e2.internal.depthFromRenderedParent === t2.internal.depthFromRenderedParent ? 0 : e2.internal.depthFromRenderedParent > t2.internal.depthFromRenderedParent ? -1 : 1 : e2.traversal.distanceFromCamera > t2.traversal.distanceFromCamera ? -1 : 1 : e2.traversal.error > t2.traversal.error ? 1 : -1 : e2.traversal.used ? 1 : -1 : n2 > r2 ? 1 : -1;
};
var he = (e2, t2) => e2.traversal.used === t2.traversal.used ? e2.traversal.inFrustum === t2.traversal.inFrustum ? e2.internal.hasUnrenderableContent === t2.internal.hasUnrenderableContent ? e2.traversal.distanceFromCamera === t2.traversal.distanceFromCamera ? e2.internal.depthFromRenderedParent === t2.internal.depthFromRenderedParent ? 0 : e2.internal.depthFromRenderedParent > t2.internal.depthFromRenderedParent ? -1 : 1 : e2.traversal.distanceFromCamera > t2.traversal.distanceFromCamera ? -1 : 1 : e2.internal.hasUnrenderableContent ? 1 : -1 : e2.traversal.inFrustum ? 1 : -1 : e2.traversal.used ? 1 : -1;
var ge = (e2, t2) => e2.traversal.lastFrameVisited === t2.traversal.lastFrameVisited ? e2.internal.depthFromRenderedParent === t2.internal.depthFromRenderedParent ? e2.internal.loadingState === t2.internal.loadingState ? e2.internal.hasUnrenderableContent === t2.internal.hasUnrenderableContent ? e2.traversal.error === t2.traversal.error ? 0 : e2.traversal.error > t2.traversal.error ? -1 : 1 : e2.internal.hasUnrenderableContent ? -1 : 1 : e2.internal.loadingState > t2.internal.loadingState ? -1 : 1 : e2.internal.depthFromRenderedParent > t2.internal.depthFromRenderedParent ? 1 : -1 : e2.traversal.lastFrameVisited > t2.traversal.lastFrameVisited ? -1 : 1;
var j = (e2, t2) => {
  let n2 = e2.priority ?? Infinity, r2 = t2.priority ?? Infinity;
  if (n2 !== r2) return n2 > r2 ? 1 : -1;
  if (!e2.internal || !t2.internal) return 0;
  let i2 = e2.internal.renderer, a2 = t2.internal.renderer, o2 = !i2.loadAncestors, s2 = !a2.loadAncestors;
  return o2 && s2 ? he(e2, t2) : me(e2, t2);
};
var _e = [
  "3DTILES_bounding_volume_S2",
  "3DTILES_implicit_tiling",
  "3DTILES_metadata",
  "3DTILES_multiple_contents"
];
var M = new s();
M.unloadPriorityCallback = ge;
var N = new u();
N.maxJobsPerOrigin = 25, N.priorityCallback = j;
var P = new l();
P.maxJobs = 5, P.priorityCallback = j;
var F = new l();
F.maxJobs = 25, F.priorityCallback = (e2, t2) => {
  let n2 = e2.parent, r2 = t2.parent;
  return n2 === r2 ? 0 : n2 ? r2 ? j(n2, r2) : -1 : 1;
};
var ve = class {
  get root() {
    let e2 = this.rootTileset;
    return e2 ? e2.root : null;
  }
  get loadProgress() {
    let { stats: e2, isLoading: t2 } = this, n2 = e2.queued + e2.downloading + e2.parsing, r2 = e2.inCacheSinceLoad + +!!t2;
    return r2 === 0 ? 1 : 1 - n2 / r2;
  }
  get resourceTracker() {
    return this.lruCache.resourceTracker;
  }
  get downloadQueue() {
    return this._downloadQueue;
  }
  set downloadQueue(e2) {
    e2 instanceof l ? console.warn('TilesRenderer: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.') : this._downloadQueue = e2;
  }
  constructor(e2 = null) {
    this.rootLoadingState = 0, this.rootTileset = null, this.rootURL = e2, this.fetchOptions = {}, this.plugins = [], this.queuedTiles = [], this.queuedTileSet = /* @__PURE__ */ new Set(), this.cachedSinceLoadComplete = /* @__PURE__ */ new Set(), this.isLoading = false, this.processedTiles = /* @__PURE__ */ new WeakSet(), this.visibleTiles = /* @__PURE__ */ new Set(), this.activeTiles = /* @__PURE__ */ new Set(), this.usedSet = /* @__PURE__ */ new Set(), this.loadingTiles = /* @__PURE__ */ new Set(), this.lruCache = M, this.downloadQueue = N, this.parseQueue = P, this.processNodeQueue = F, this.stats = {
      inCacheSinceLoad: 0,
      inCache: 0,
      queued: 0,
      downloading: 0,
      parsing: 0,
      loaded: 0,
      failed: 0,
      inFrustum: 0,
      used: 0,
      active: 0,
      visible: 0,
      refused: 0,
      tilesProcessed: 0
    }, this.frameCount = 0, this._dispatchNeedsUpdateEvent = ue(() => {
      this.dispatchEvent({ type: "needs-update" });
    }), this.errorTarget = 16, this.errorFalloff = 0, this.errorFalloffDensity = 2e-4, this.displayActiveTiles = false, this.maxDepth = Infinity, this.loadSiblings = true, this.loadAncestors = true, this.maxTilesProcessed = 250;
  }
  registerPlugin(e2) {
    if (e2[pe] === true) throw Error("TilesRendererBase: A plugin can only be registered to a single tileset");
    let t2 = this.plugins, n2 = e2.priority || 0, r2 = t2.length;
    for (let e3 = 0; e3 < t2.length; e3++) if ((t2[e3].priority || 0) > n2) {
      r2 = e3;
      break;
    }
    e2.calculateBytesUsed && console.warn('TilesRenderer: Plugin "calculateBytesUsed" is deprecated and no longer called. Track memory with "resourceTracker", instead.'), t2.splice(r2, 0, e2), e2[pe] = true, e2.init && e2.init(this);
  }
  unregisterPlugin(e2) {
    let t2 = this.plugins;
    if (typeof e2 == "string" && (e2 = this.getPluginByName(e2)), t2.includes(e2)) {
      let n2 = t2.indexOf(e2);
      return t2.splice(n2, 1), e2.dispose && e2.dispose(), true;
    }
    return false;
  }
  getPluginByName(e2) {
    return this.plugins.find((t2) => t2.name === e2) || null;
  }
  invokeOnePlugin(e2) {
    let t2 = [...this.plugins, this];
    for (let n2 = 0; n2 < t2.length; n2++) {
      let r2 = e2(t2[n2]);
      if (r2) return r2;
    }
    return null;
  }
  invokeAllPlugins(e2) {
    let t2 = [...this.plugins, this], n2 = [];
    for (let r2 = 0; r2 < t2.length; r2++) {
      let i2 = e2(t2[r2]);
      i2 && n2.push(i2);
    }
    return n2.length === 0 ? null : Promise.all(n2);
  }
  traverse(e2, t2, n2 = true) {
    this.root && k(this.root, (t3, ...r2) => (n2 && this.ensureChildrenArePreprocessed(t3, true), e2 ? e2(t3, ...r2) : false), t2);
  }
  getAttributions(e2 = []) {
    return this.invokeAllPlugins((t2) => t2 !== this && t2.getAttributions && t2.getAttributions(e2)), e2;
  }
  update() {
    let { lruCache: e2, usedSet: t2, stats: n2, root: r2, downloadQueue: i2, parseQueue: a2, processNodeQueue: o2, queuedTiles: s2, queuedTileSet: c2 } = this;
    if (this.rootLoadingState === 0 && (this.rootLoadingState = 2, this.invokeOnePlugin((e3) => e3.loadRootTileset && e3.loadRootTileset()).then((e3) => {
      let t3 = this.rootURL;
      t3 !== null && this.invokeAllPlugins((e4) => t3 = e4.preprocessURL ? e4.preprocessURL(t3, null) : t3), this.rootLoadingState = 4, this.rootTileset = e3, this.dispatchEvent({ type: "needs-update" }), this.dispatchEvent({
        type: "load-tileset",
        tileset: e3,
        url: t3
      }), this.dispatchEvent({
        type: "load-root-tileset",
        tileset: e3,
        url: t3
      });
    }).catch((e3) => {
      this.rootLoadingState = -1, console.error(e3), this.rootTileset = null, this.dispatchEvent({
        type: "load-error",
        tile: null,
        error: e3,
        url: this.rootURL
      });
    })), !r2) return;
    let l2 = null;
    if (this.invokeAllPlugins((e3) => {
      if (e3.doTilesNeedUpdate) {
        let t3 = e3.doTilesNeedUpdate();
        l2 = l2 === null ? t3 : !!(l2 || t3);
      }
    }), l2 === false) {
      this.dispatchEvent({ type: "update-before" }), this.dispatchEvent({ type: "update-after" });
      return;
    }
    this.dispatchEvent({ type: "update-before" }), n2.inFrustum = 0, n2.used = 0, n2.active = 0, n2.visible = 0, n2.refused = 0, n2.tilesProcessed = 0, this.frameCount++, t2.forEach((t3) => e2.markUnused(t3)), t2.clear(), this.prepareForTraversal(), le(r2, this), this.removeUnusedPendingTiles(), s2.sort(e2.unloadPriorityCallback);
    let u2 = 0, d = s2.length;
    for (; u2 < d && !e2.isFull(); u2++) this.requestTileContents(s2[u2]);
    n2.refused += s2.length - u2, s2.length = 0, c2.clear(), e2.scheduleUnload(), (i2.running || a2.running || o2.running) === false && this.isLoading === true && (this.cachedSinceLoadComplete.clear(), n2.inCacheSinceLoad = 0, this.dispatchEvent({ type: "tiles-load-end" }), this.isLoading = false), this.dispatchEvent({ type: "update-after" });
  }
  resetFailedTiles() {
    this.rootLoadingState === -1 && (this.rootLoadingState = 0);
    let e2 = this.stats;
    e2.failed !== 0 && (this.traverse((e3) => {
      e3.internal.loadingState === -1 && (e3.internal.loadingState = 0);
    }, null, false), e2.failed = 0);
  }
  calculateTileViewErrorWithPlugin(e2, t2) {
    this.calculateTileViewError(e2, t2);
    let { errorFalloff: n2, errorFalloffDensity: r2 } = this;
    if (n2 > 0 && Number.isFinite(t2.distanceFromCamera)) {
      let e3 = t2.distanceFromCamera * r2;
      t2.error -= n2 * (1 - Math.exp(-e3 * e3));
    }
    let i2 = null, a2 = 0, o2 = Infinity;
    this.invokeAllPlugins((t3) => {
      t3 !== this && t3.calculateTileViewError && (A.inView = true, A.error = 0, A.distance = Infinity, t3.calculateTileViewError(e2, A) && (i2 === null && (i2 = true), i2 &&= A.inView, A.inView && (o2 = Math.min(o2, A.distance), a2 = Math.max(a2, A.error))));
    }), t2.inView && i2 !== false ? (t2.error = Math.max(t2.error, a2), t2.distanceFromCamera = Math.min(t2.distanceFromCamera, o2)) : i2 ? (t2.inView = true, t2.error = a2, t2.distanceFromCamera = o2) : t2.inView = false;
  }
  dispose() {
    [...this.plugins].forEach((e3) => {
      this.unregisterPlugin(e3);
    });
    let e2 = this.lruCache, t2 = [];
    this.traverse((e3) => (t2.push(e3), false), null, false);
    for (let n2 = 0, r2 = t2.length; n2 < r2; n2++) e2.remove(t2[n2]);
    this.stats = {
      queued: 0,
      parsing: 0,
      downloading: 0,
      failed: 0,
      inFrustum: 0,
      traversed: 0,
      used: 0,
      active: 0,
      visible: 0
    }, this.frameCount = 0, this.loadingTiles.clear();
  }
  dispatchEvent(e2) {
  }
  addEventListener(e2, t2) {
  }
  removeEventListener(e2, t2) {
  }
  parseTile(e2, t2, n2) {
    return null;
  }
  prepareForTraversal() {
  }
  disposeTile(e2) {
    e2.traversal.visible && (e2.internal.hasRenderableContent ? this.invokeOnePlugin((t3) => t3.setTileVisible && t3.setTileVisible(e2, false)) : this.invokeOnePlugin((t3) => t3.setEmptyTileVisible && t3.setEmptyTileVisible(e2, false)), e2.traversal.visible = false), e2.traversal.active && e2.internal.hasRenderableContent && this.invokeOnePlugin((t3) => t3.setTileActive && t3.setTileActive(e2, false)), e2.traversal.active = false;
    let { scene: t2 } = e2.engineData;
    t2 && this.dispatchEvent({
      type: "dispose-model",
      scene: t2,
      tile: e2
    }), e2.internal.loadingState === 4 && (e2.internal.bytesUsed = this.resourceTracker.getBytes(e2)), this.resourceTracker.releaseAll(e2);
  }
  preprocessNode(e2, t2, n2 = null) {
    if (this.processedTiles.add(e2), this.stats.tilesProcessed++, e2.content && (!("uri" in e2.content) && "url" in e2.content && (e2.content.uri = e2.content.url, delete e2.content.url), e2.content.boundingVolume && !("box" in e2.content.boundingVolume || "sphere" in e2.content.boundingVolume || "region" in e2.content.boundingVolume) && delete e2.content.boundingVolume), e2.parent = n2, e2.children = e2.children || [], e2.internal = {
      hasContent: false,
      hasRenderableContent: false,
      hasUnrenderableContent: false,
      loadingState: 0,
      basePath: t2,
      depth: -1,
      depthFromRenderedParent: -1,
      isVirtual: false,
      virtualChildCount: 0,
      renderer: this,
      bytesUsed: 0,
      tileset: null,
      ...e2.internal
    }, e2.content?.uri) {
      let t3 = r(e2.content.uri), n3 = !!(t3 && /json$/.test(t3));
      e2.internal.hasContent = true, e2.internal.hasUnrenderableContent = n3, e2.internal.hasRenderableContent = !n3;
    } else e2.internal.hasContent = false, e2.internal.hasUnrenderableContent = false, e2.internal.hasRenderableContent = false;
    n2 ? (e2.internal.depth = n2.internal.depth + 1, e2.internal.depthFromRenderedParent = n2.internal.depthFromRenderedParent + +!!e2.internal.hasRenderableContent) : (e2.internal.depth = 0, e2.internal.depthFromRenderedParent = +!!e2.internal.hasRenderableContent), e2.traversal = {
      distanceFromCamera: Infinity,
      error: Infinity,
      inFrustum: false,
      wasInFrustum: false,
      isLeaf: false,
      used: false,
      usedLastFrame: false,
      visible: false,
      wasSetVisible: false,
      active: false,
      wasSetActive: false,
      allChildrenReady: false,
      allChildrenLoaded: false,
      kicked: false,
      allUsedChildrenProcessed: false,
      lastFrameVisited: -1
    }, e2.refine = n2 === null ? e2.refine || "REPLACE" : e2.refine || n2.refine, e2.engineData = {
      scene: null,
      metadata: null,
      boundingVolume: null
    }, Object.defineProperty(e2, "cached", {
      get() {
        return console.warn('TilesRenderer: "tile.cached" field has been renamed to "tile.engineData".'), this.engineData;
      },
      enumerable: false,
      configurable: true
    }), this.invokeAllPlugins((r2) => {
      r2 !== this && r2.preprocessNode && r2.preprocessNode(e2, t2, n2);
    }), e2.implicitTiling && !this.getPluginByName("IMPLICIT_TILING_PLUGIN") && console.warn("TilesRenderer: Implicit tiling requires the ImplicitTilingPlugin."), e2.contents && console.warn("TilesRenderer: Multiple tile contents are not supported.");
  }
  setTileActive(e2, t2) {
    t2 ? this.activeTiles.add(e2) : this.activeTiles.delete(e2);
  }
  setTileVisible(e2, t2) {
    t2 ? this.visibleTiles.add(e2) : this.visibleTiles.delete(e2), this.dispatchEvent({
      type: "tile-visibility-change",
      scene: e2.engineData.scene,
      tile: e2,
      visible: t2
    });
  }
  calculateTileViewError(e2, t2) {
  }
  removeUnusedPendingTiles() {
    let { lruCache: e2, loadingTiles: t2 } = this, n2 = [];
    for (let r2 of t2) !e2.isUsed(r2) && r2.internal.loadingState === 1 && n2.push(r2);
    for (let t3 = 0; t3 < n2.length; t3++) e2.remove(n2[t3]);
  }
  queueTileForDownload(e2) {
    let { queuedTileSet: t2 } = this;
    e2.internal.loadingState !== 0 || t2.has(e2) || (t2.add(e2), this.lruCache.isFull() ? this.stats.refused++ : this.queuedTiles.push(e2));
  }
  markTileUsed(e2) {
    this.usedSet.add(e2), this.lruCache.markUsed(e2);
  }
  fetchData(e2, t2) {
    return fetch(e2, t2);
  }
  ensureChildrenArePreprocessed(e2, t2 = this.stats.tilesProcessed < this.maxTilesProcessed) {
    let n2 = e2.children;
    if (n2.length === 0 || n2[n2.length - 1].traversal) return;
    let r2 = (t3) => {
      for (let n3 = 0, r3 = t3.length; n3 < r3; n3++) {
        let r4 = t3[n3];
        r4 && !r4.traversal && this.preprocessNode(r4, e2.internal.basePath, e2);
      }
    };
    t2 ? (this.processNodeQueue.remove(e2), r2(n2)) : this.processNodeQueue.has(e2) || this.processNodeQueue.add(e2, (e3) => {
      r2(e3.children), this._dispatchNeedsUpdateEvent();
    });
  }
  getBytesUsed(e2) {
    return console.warn('TilesRenderer: "getBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'), this.resourceTracker.getBytes(e2);
  }
  calculateBytesUsed(e2) {
    return console.warn('TilesRenderer: "calculateBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'), this.resourceTracker.getBytes(e2);
  }
  recalculateBytesUsed(e2 = null) {
    console.warn('TilesRenderer: "recalculateBytesUsed" is deprecated and does nothing. Memory is read from "resourceTracker", instead.');
  }
  async preprocessTileset(e2, t2, n2 = null) {
    let [r2] = e2.asset.version.split(".").map((e3) => parseInt(e3));
    console.assert(r2 <= 1, "TilesRenderer: asset.version is expected to be a 1.x or a compatible version."), (e2.schema || e2.schemaUri || e2.metadata || e2.groups || e2.statistics) && !this.getPluginByName("TILESET_METADATA_PLUGIN") && console.warn("TilesRenderer: Tileset metadata requires the TilesetMetadataPlugin.");
    let i2 = e2.extensionsUsed || [];
    for (let e3 = 0, t3 = i2.length; e3 < t3; e3++) _e.includes(i2[e3]) && console.warn(`TilesRenderer: The "${i2[e3]}" extension is not supported.`);
    e2.root.internal = {
      ...e2.root.internal,
      tileset: e2
    };
    let a2 = new URL(t2, window.location.href).toString().replace(/\/[^/]*$/, "");
    this.preprocessNode(e2.root, a2, n2), await this.invokeAllPlugins((r3) => r3 !== this && r3.preprocessTileset && r3.preprocessTileset(e2, t2, n2));
  }
  loadRootTileset() {
    let e2 = this.rootURL;
    return this.invokeAllPlugins((t2) => e2 = t2.preprocessURL ? t2.preprocessURL(e2, null) : e2), this.invokeOnePlugin((t2) => t2.fetchData && t2.fetchData(e2, this.fetchOptions)).then((t2) => {
      if (!(t2 instanceof Response)) return t2;
      if (t2.ok) return t2.json();
      throw Error(`TilesRenderer: Failed to load tileset "${e2}" with status ${t2.status} : ${t2.statusText}`);
    }).then((t2) => this.preprocessTileset(t2, e2).then(() => t2));
  }
  requestTileContents(e2) {
    if (e2.internal.loadingState !== 0) return;
    let t2 = false, n2 = null, i2 = new URL(e2.content.uri, e2.internal.basePath + "/").toString();
    this.invokeAllPlugins((t3) => i2 = t3.preprocessURL ? t3.preprocessURL(i2, e2) : i2);
    let a2 = this.stats, o2 = this.lruCache, s2 = this.downloadQueue, c2 = this.parseQueue, l2 = this.loadingTiles, u2 = r(i2), d = new AbortController(), f = d.signal;
    if (!o2.add(e2, (n3) => {
      d.abort(), t2 ? n3.children.length = 0 : this.invokeAllPlugins((e3) => {
        e3.disposeTile && e3.disposeTile(n3);
      }), a2.inCache--, this.cachedSinceLoadComplete.has(e2) && (this.cachedSinceLoadComplete.delete(e2), a2.inCacheSinceLoad--), n3.internal.loadingState === 1 ? a2.queued-- : n3.internal.loadingState === 2 ? a2.downloading-- : n3.internal.loadingState === 3 ? a2.parsing-- : n3.internal.loadingState === 4 && a2.loaded--, n3.internal.loadingState = 0, c2.remove(n3), s2.remove(n3), l2.delete(n3);
    })) return;
    this.isLoading || (this.isLoading = true, this.dispatchEvent({ type: "tiles-load-start" }));
    let { resourceTracker: p } = this, m = {}, h = e2.internal.bytesUsed;
    return h > 0 && p.track(e2, m, {
      label: "reserved",
      bytes: h
    }), this.cachedSinceLoadComplete.add(e2), a2.inCacheSinceLoad++, a2.inCache++, a2.queued++, e2.internal.loadingState = 1, l2.add(e2), s2.add(i2, e2, (t3) => {
      if (f.aborted) return Promise.resolve();
      e2.internal.loadingState = 2, a2.downloading++, a2.queued--;
      let n3 = this.invokeOnePlugin((e3) => e3.fetchData && e3.fetchData(i2, {
        ...this.fetchOptions,
        signal: f
      }));
      return this.dispatchEvent({
        type: "tile-download-start",
        tile: e2,
        url: i2,
        get uri() {
          return console.warn('tile-download-start event: "uri" has been renamed to "url".'), this.url;
        }
      }), n3;
    }).then((e3) => {
      if (!f.aborted) {
        if (!(e3 instanceof Response)) return e3;
        if (e3.ok) return u2 === "json" ? e3.json() : e3.arrayBuffer();
        throw Error(`Failed to load model with error code ${e3.status}`);
      }
    }).then((r2) => {
      if (!f.aborted) return a2.downloading--, a2.parsing++, e2.internal.loadingState = 3, c2.add(e2, (a3) => f.aborted ? Promise.resolve() : u2 === "json" && r2.root ? this.preprocessTileset(r2, i2, e2).then(() => {
        f.aborted || (e2.children.push(r2.root), n2 = r2, t2 = true);
      }) : this.invokeOnePlugin((e3) => e3.parseTile && e3.parseTile(r2, a3, u2, i2, f)));
    }).then(() => {
      f.aborted || (a2.parsing--, a2.loaded++, e2.internal.loadingState = 4, l2.delete(e2), o2.setLoaded(e2, true), p.release(e2, m), h === 0 && p.getBytes(e2) > 0 && o2.isFull() ? o2.remove(e2) : (this.dispatchEvent({ type: "needs-update" }), t2 && this.dispatchEvent({
        type: "load-tileset",
        tileset: n2,
        url: i2
      }), e2.engineData.scene && this.dispatchEvent({
        type: "load-model",
        scene: e2.engineData.scene,
        tile: e2,
        url: i2
      })));
    }).catch((t3) => {
      f.aborted || (t3.name === "AbortError" ? o2.remove(e2) : (c2.remove(e2), s2.remove(e2), e2.internal.loadingState === 1 ? a2.queued-- : e2.internal.loadingState === 2 ? a2.downloading-- : e2.internal.loadingState === 3 ? a2.parsing-- : e2.internal.loadingState === 4 && a2.loaded--, a2.failed++, console.error(`TilesRenderer : Failed to load tile at url "${e2.content.uri}".`), console.error(t3), e2.internal.loadingState = -1, l2.delete(e2), o2.setLoaded(e2, true), p.release(e2, m), this.dispatchEvent({
        type: "load-error",
        tile: e2,
        error: t3,
        url: i2
      })));
    });
  }
};
var ye = t({
  arrayToString: () => L,
  getWorkingPath: () => R,
  readMagicBytes: () => I
});
function I(e2) {
  if (e2 === null || e2.byteLength < 4) return "";
  let t2;
  if (t2 = e2 instanceof DataView ? e2 : new DataView(e2), String.fromCharCode(t2.getUint8(0)) === "{") return null;
  let n2 = "";
  for (let e3 = 0; e3 < 4; e3++) n2 += String.fromCharCode(t2.getUint8(e3));
  return n2;
}
var be = new TextDecoder();
function L(e2) {
  return be.decode(e2);
}
function R(e2) {
  return e2.replace(/[\\/][^\\/]+$/, "") + "/";
}
var z = class {
  constructor() {
    this.fetchOptions = {}, this.workingPath = "";
  }
  loadAsync(e2) {
    return fetch(e2, this.fetchOptions).then((t2) => {
      if (!t2.ok) throw Error(`Failed to load file "${e2}" with status ${t2.status} : ${t2.statusText}`);
      return t2.arrayBuffer();
    }).then((t2) => (this.workingPath === "" && (this.workingPath = R(e2)), this.parse(t2)));
  }
  resolveExternalURL(e2) {
    return new URL(e2, this.workingPath).href;
  }
  parse(e2) {
    throw Error("LoaderBase: Parse not implemented.");
  }
};
function B(e2, t2, n2, r2, i2, a2) {
  let o2;
  switch (r2) {
    case "SCALAR":
      o2 = 1;
      break;
    case "VEC2":
      o2 = 2;
      break;
    case "VEC3":
      o2 = 3;
      break;
    case "VEC4":
      o2 = 4;
      break;
    default:
      throw Error(`FeatureTable : Feature type not provided for "${a2}".`);
  }
  let s2, c2 = n2 * o2;
  switch (i2) {
    case "BYTE":
      s2 = new Int8Array(e2, t2, c2);
      break;
    case "UNSIGNED_BYTE":
      s2 = new Uint8Array(e2, t2, c2);
      break;
    case "SHORT":
      s2 = new Int16Array(e2, t2, c2);
      break;
    case "UNSIGNED_SHORT":
      s2 = new Uint16Array(e2, t2, c2);
      break;
    case "INT":
      s2 = new Int32Array(e2, t2, c2);
      break;
    case "UNSIGNED_INT":
      s2 = new Uint32Array(e2, t2, c2);
      break;
    case "FLOAT":
      s2 = new Float32Array(e2, t2, c2);
      break;
    case "DOUBLE":
      s2 = new Float64Array(e2, t2, c2);
      break;
    default:
      throw Error(`FeatureTable : Feature component type not provided for "${a2}".`);
  }
  return s2;
}
var V = class {
  constructor(e2, t2, n2, r2) {
    this.buffer = e2, this.binOffset = t2 + n2, this.binLength = r2;
    let i2 = null;
    if (n2 !== 0) {
      let r3 = new Uint8Array(e2, t2, n2);
      i2 = JSON.parse(L(r3));
    } else i2 = {};
    this.header = i2;
  }
  getKeys() {
    return Object.keys(this.header).filter((e2) => e2 !== "extensions");
  }
  getData(e2, t2, n2 = null, r2 = null) {
    let i2 = this.header;
    if (!(e2 in i2)) return null;
    let a2 = i2[e2];
    if (!(a2 instanceof Object) || Array.isArray(a2)) return a2;
    {
      let { buffer: i3, binOffset: o2, binLength: s2 } = this, c2 = a2.byteOffset || 0, l2 = a2.type || r2, u2 = a2.componentType || n2;
      if ("type" in a2 && r2 && a2.type !== r2) throw Error("FeatureTable: Specified type does not match expected type.");
      let d = o2 + c2, f = B(i3, d, t2, l2, u2, e2);
      if (d + f.byteLength > o2 + s2) throw Error("FeatureTable: Feature data read outside binary body length.");
      return f;
    }
  }
  getBuffer(e2, t2) {
    let { buffer: n2, binOffset: r2 } = this;
    return n2.slice(r2 + e2, r2 + e2 + t2);
  }
};
var xe = class {
  constructor(e2) {
    this.batchTable = e2;
    let t2 = e2.header.extensions["3DTILES_batch_table_hierarchy"];
    this.classes = t2.classes;
    for (let e3 of this.classes) {
      let t3 = e3.instances;
      for (let n3 in t3) e3.instances[n3] = this._parseProperty(t3[n3], e3.length, n3);
    }
    if (this.instancesLength = t2.instancesLength, this.classIds = this._parseProperty(t2.classIds, this.instancesLength, "classIds"), this.parentCounts = t2.parentCounts ? this._parseProperty(t2.parentCounts, this.instancesLength, "parentCounts") : Array(this.instancesLength).fill(1), t2.parentIds) {
      let e3 = this.parentCounts.reduce((e4, t3) => e4 + t3, 0);
      this.parentIds = this._parseProperty(t2.parentIds, e3, "parentIds");
    } else this.parentIds = null;
    this.instancesIds = [];
    let n2 = {};
    for (let e3 of this.classIds) n2[e3] = n2[e3] ?? 0, this.instancesIds.push(n2[e3]), n2[e3]++;
  }
  _parseProperty(e2, t2, n2) {
    if (Array.isArray(e2)) return e2;
    {
      let { buffer: r2, binOffset: i2 } = this.batchTable, a2 = e2.byteOffset, o2 = e2.componentType || "UNSIGNED_SHORT";
      return B(r2, i2 + a2, t2, "SCALAR", o2, n2);
    }
  }
  getDataFromId(e2, t2 = /* @__PURE__ */ Object.create(null)) {
    let n2 = this.parentCounts[e2];
    if (this.parentIds && n2 > 0) {
      let r3 = 0;
      for (let t3 = 0; t3 < e2; t3++) r3 += this.parentCounts[t3];
      for (let i3 = 0; i3 < n2; i3++) {
        let n3 = this.parentIds[r3 + i3];
        n3 !== e2 && this.getDataFromId(n3, t2);
      }
    }
    let r2 = this.classIds[e2], i2 = this.classes[r2].instances, a2 = this.classes[r2].name, o2 = this.instancesIds[e2];
    for (let e3 in i2) t2[a2] = t2[a2] || /* @__PURE__ */ Object.create(null), t2[a2][e3] = i2[e3][o2];
    return t2;
  }
};
var H = class extends V {
  constructor(e2, t2, n2, r2, i2) {
    super(e2, n2, r2, i2), this.count = t2, this.extensions = {};
    let a2 = this.header.extensions;
    a2 && a2["3DTILES_batch_table_hierarchy"] && (this.extensions["3DTILES_batch_table_hierarchy"] = new xe(this));
  }
  getDataFromId(e2, t2 = /* @__PURE__ */ Object.create(null)) {
    if (e2 < 0 || e2 >= this.count) throw Error(`BatchTable: id value "${e2}" out of bounds for "${this.count}" features number.`);
    for (let n2 of this.getKeys()) {
      let r2 = super.getData(n2, this.count), i2 = ArrayBuffer.isView(r2) ? r2.length / this.count : 1;
      if (i2 === 1) t2[n2] = r2[e2];
      else {
        let a2 = e2 * i2;
        t2[n2] = Array.from(r2.subarray(a2, a2 + i2));
      }
    }
    for (let n2 in this.extensions) {
      let r2 = this.extensions[n2];
      r2.getDataFromId instanceof Function && (t2[n2] = t2[n2] || /* @__PURE__ */ Object.create(null), r2.getDataFromId(e2, t2[n2]));
    }
    return t2;
  }
  getPropertyArray(e2) {
    return super.getData(e2, this.count);
  }
};
var Se = class extends z {
  parse(e2) {
    let t2 = new DataView(e2), n2 = I(t2);
    console.assert(n2 === "b3dm");
    let r2 = t2.getUint32(4, true);
    console.assert(r2 === 1);
    let i2 = t2.getUint32(8, true);
    console.assert(i2 === e2.byteLength);
    let a2 = t2.getUint32(12, true), o2 = t2.getUint32(16, true), s2 = t2.getUint32(20, true), c2 = t2.getUint32(24, true), l2 = new V(e2.slice(28, 28 + a2 + o2), 0, a2, o2), u2 = 28 + a2 + o2, d = new H(e2.slice(u2, u2 + s2 + c2), l2.getData("BATCH_LENGTH"), 0, s2, c2), f = u2 + s2 + c2;
    return {
      version: r2,
      featureTable: l2,
      batchTable: d,
      glbBytes: new Uint8Array(e2, f, i2 - f)
    };
  }
};
var Ce = class extends z {
  parse(e2) {
    let t2 = new DataView(e2), n2 = I(t2);
    console.assert(n2 === "i3dm");
    let r2 = t2.getUint32(4, true);
    console.assert(r2 === 1);
    let i2 = t2.getUint32(8, true);
    console.assert(i2 === e2.byteLength);
    let a2 = t2.getUint32(12, true), o2 = t2.getUint32(16, true), s2 = t2.getUint32(20, true), c2 = t2.getUint32(24, true), l2 = t2.getUint32(28, true), u2 = new V(e2.slice(32, 32 + a2 + o2), 0, a2, o2), d = 32 + a2 + o2, f = new H(e2.slice(d, d + s2 + c2), u2.getData("INSTANCES_LENGTH"), 0, s2, c2), p = d + s2 + c2, m = new Uint8Array(e2, p, i2 - p), h = null, g = null, _2 = null;
    if (l2) h = m, g = Promise.resolve();
    else {
      let e3 = this.resolveExternalURL(L(m));
      _2 = R(e3), g = fetch(e3, this.fetchOptions).then((t3) => {
        if (!t3.ok) throw Error(`I3DMLoaderBase : Failed to load file "${e3}" with status ${t3.status} : ${t3.statusText}`);
        return t3.arrayBuffer();
      }).then((e4) => {
        h = new Uint8Array(e4);
      });
    }
    return g.then(() => ({
      version: r2,
      featureTable: u2,
      batchTable: f,
      glbBytes: h,
      gltfWorkingPath: _2
    }));
  }
};
var we = class extends z {
  parse(e2) {
    let t2 = new DataView(e2), n2 = I(t2);
    console.assert(n2 === "pnts");
    let r2 = t2.getUint32(4, true);
    console.assert(r2 === 1);
    let i2 = t2.getUint32(8, true);
    console.assert(i2 === e2.byteLength);
    let a2 = t2.getUint32(12, true), o2 = t2.getUint32(16, true), s2 = t2.getUint32(20, true), c2 = t2.getUint32(24, true), l2 = new V(e2.slice(28, 28 + a2 + o2), 0, a2, o2), u2 = 28 + a2 + o2, d = new H(e2.slice(u2, u2 + s2 + c2), l2.getData("BATCH_LENGTH") || l2.getData("POINTS_LENGTH"), 0, s2, c2);
    return Promise.resolve({
      version: r2,
      featureTable: l2,
      batchTable: d
    });
  }
};
var Te = class extends z {
  parse(e2) {
    let t2 = new DataView(e2), n2 = I(t2);
    console.assert(n2 === "cmpt", 'CMPTLoader: The magic bytes equal "cmpt".');
    let r2 = t2.getUint32(4, true);
    console.assert(r2 === 1, 'CMPTLoader: The version listed in the header is "1".');
    let i2 = t2.getUint32(8, true);
    console.assert(i2 === e2.byteLength, "CMPTLoader: The contents buffer length listed in the header matches the file.");
    let a2 = t2.getUint32(12, true), o2 = [], s2 = 16;
    for (let t3 = 0; t3 < a2; t3++) {
      let t4 = new DataView(e2, s2, 12), n3 = I(t4), r3 = t4.getUint32(4, true), i3 = t4.getUint32(8, true), a3 = new Uint8Array(e2, s2, i3);
      o2.push({
        type: n3,
        buffer: a3,
        version: r3
      }), s2 += i3;
    }
    return {
      version: r2,
      tiles: o2
    };
  }
};
var Ee = t({ regionToBox: () => $ });
var U = Math.PI;
var De = U / 2;
var W = [
  0,
  0,
  0
];
var G = [
  0,
  0,
  0
];
var Oe = [
  0,
  0,
  0
];
var K = [
  0,
  0,
  0
];
var q = [
  0,
  0,
  0
];
var J = [
  0,
  0,
  0
];
var ke = [
  0,
  0,
  0
];
var Ae = [
  0,
  0,
  0
];
function Y(e2, t2) {
  return e2[0] * t2[0] + e2[1] * t2[1] + e2[2] * t2[2];
}
function X(e2, t2, n2) {
  let r2 = e2[1] * t2[2] - e2[2] * t2[1], i2 = e2[2] * t2[0] - e2[0] * t2[2], a2 = e2[0] * t2[1] - e2[1] * t2[0];
  return n2[0] = r2, n2[1] = i2, n2[2] = a2, n2;
}
function Z(e2) {
  let t2 = Math.sqrt(Y(e2, e2));
  return t2 > 0 && (e2[0] /= t2, e2[1] /= t2, e2[2] /= t2), e2;
}
function je(e2, t2, n2) {
  let r2 = Math.cos(e2);
  return n2[0] = r2 * Math.cos(t2), n2[1] = r2 * Math.sin(t2), n2[2] = Math.sin(e2), Z(n2);
}
function Me(e2, t2, n2, r2, i2) {
  je(t2, n2, W);
  let a2 = W[0] * e2[0] ** 2, o2 = W[1] * e2[1] ** 2, s2 = W[2] * e2[2] ** 2, c2 = Math.sqrt(W[0] * a2 + W[1] * o2 + W[2] * s2);
  return i2[0] = a2 / c2 + W[0] * r2, i2[1] = o2 / c2 + W[1] * r2, i2[2] = s2 / c2 + W[2] * r2, i2;
}
function Q(e2, t2, n2, r2, i2) {
  return Me(e2, t2, n2, r2, G), i2[0] = Y(G, K), i2[1] = Y(G, q), i2[2] = Y(G, J), i2;
}
function $(e2, t2, n2 = Array(12)) {
  t2[0] !== t2[1] && console.warn("regionToBox: Triaxial ellipsoids are not supported.");
  let [r2, i2, a2, o2, s2, c2] = e2, l2 = (i2 + o2) * 0.5, u2 = (r2 + a2) * 0.5, d = i2 > 0, f = o2 < 0, p;
  p = d ? i2 : f ? o2 : 0;
  let m = ke, h = Ae, g = Oe;
  a2 - r2 <= U ? (je(l2, u2, J), q[0] = 0, q[1] = 0, q[2] = 1, Z(X(q, J, K)), Z(X(J, K, q)), Q(t2, p, r2, c2, g), h[0] = Math.abs(g[0]), m[0] = -h[0], Q(t2, o2, r2, c2, g), h[1] = g[1], Q(t2, o2, u2, c2, g), h[1] = Math.max(g[1], h[1]), Q(t2, i2, r2, c2, g), m[1] = g[1], Q(t2, i2, u2, c2, g), m[1] = Math.min(g[1], m[1]), Q(t2, l2, u2, c2, g), h[2] = g[2], Q(t2, i2, r2, s2, g), m[2] = g[2], Q(t2, o2, r2, s2, g), m[2] = Math.min(g[2], m[2])) : (Me(t2, p, u2, c2, J), J[2] = 0, Math.sqrt(Y(J, J)) < 1e-10 ? (J[0] = 1, J[1] = 0, J[2] = 0) : Z(J), q[0] = 0, q[1] = 0, q[2] = 1, Z(X(J, q, K)), Q(t2, p, u2 + De, c2, g), h[0] = Math.abs(g[0]), m[0] = -h[0], Q(t2, o2, 0, f ? s2 : c2, g), h[1] = g[1], Q(t2, i2, 0, d ? s2 : c2, g), m[1] = g[1], Q(t2, p, u2, c2, g), h[2] = g[2], Q(t2, p, a2, c2, g), m[2] = g[2]);
  let _2 = [
    K,
    q,
    J
  ];
  n2[0] = 0, n2[1] = 0, n2[2] = 0;
  for (let e3 = 0; e3 < 3; e3++) {
    let t3 = _2[e3], r3 = (m[e3] + h[e3]) * 0.5, i3 = (h[e3] - m[e3]) * 0.5 * 1.0000000000001;
    for (let a3 = 0; a3 < 3; a3++) n2[a3] += t3[a3] * r3, n2[3 + e3 * 3 + a3] = t3[a3] * i3;
  }
  return n2;
}

export {
  t,
  s,
  l,
  _,
  ee,
  k,
  fe,
  j,
  N,
  ve,
  I,
  L,
  R,
  z,
  Se,
  Ce,
  we,
  Te
};
//# sourceMappingURL=chunk-JN3JMODA.js.map
