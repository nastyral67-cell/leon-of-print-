/* LEON OF PRINT - 3D mannequin viewer (three.js r128).
   Garments are built procedurally (no external models). Prints are painted onto
   per-part canvas textures, so they follow the fabric on the chest, back and sleeves. */
(function () {
  "use strict";
  var T = window.THREE;
  if (!T) { window.LeonMannequin = { supported: false }; return; }

  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var DEG = Math.PI / 180;

  // ---------- garment definitions (cm) ----------
  var HOODIE_Y = [0, 10, 28, 46, 58, 64, 68, 71, 74];
  var TYPES = {
    tee: {
      H: 73, ys: [0, 10, 28, 46, 58, 64, 68, 71, 73],
      a: [26.5, 26, 25.5, 26.5, 26.5, 24.5, 20.5, 13, 8.5],
      b: [14.5, 14.3, 14, 15, 14.5, 12.5, 10.5, 8.5, 7.5],
      sleeve: { len: 24, r0: 10, r1: 9.2, ang: 35, sx: 19, sy: 58, cuff: 0 },
      rib: 0, hood: false, collar: 1.3, pocket: false, halfW: 44, base: -20, top: 80
    },
    hoodie: {
      H: 74, ys: HOODIE_Y,
      a: [24.5, 26, 26.8, 27.5, 27, 25, 21, 13.5, 9.5],
      b: [14.5, 15, 15.5, 16, 15.5, 13, 11, 9, 8],
      sleeve: { len: 60, r0: 10, r1: 6.2, ang: 66, sx: 19, sy: 60, cuff: 6 },
      rib: 7, hood: true, collar: 0, pocket: true, halfW: 50, base: -20, top: 92
    },
    sweatshirt: {
      H: 73, ys: [0, 10, 28, 46, 58, 64, 68, 71, 73],
      a: [24.5, 26, 26.8, 27.5, 27, 25, 21, 13, 8.8],
      b: [14.5, 15, 15.5, 16, 15.5, 13, 11, 8.8, 7.8],
      sleeve: { len: 60, r0: 10, r1: 6.2, ang: 66, sx: 19, sy: 58, cuff: 6 },
      rib: 7, hood: false, collar: 1.9, pocket: false, halfW: 50, base: -20, top: 80
    }
  };
  var ZONES = {
    front: { part: "torso" }, back: { part: "torso" },
    sleeveL: { part: "sleeveL" }, sleeveR: { part: "sleeveR" }, mug: { part: "mug" }
  };

  function interp(ys, vs, y) {
    if (y <= ys[0]) return vs[0];
    var n = ys.length - 1;
    if (y >= ys[n]) return vs[n];
    for (var i = 0; i < n; i++) {
      if (y <= ys[i + 1]) {
        var t = (y - ys[i]) / (ys[i + 1] - ys[i]);
        var s = t * t * (3 - 2 * t);
        return lerp(vs[i], vs[i + 1], s * 0.65 + t * 0.35);
      }
    }
    return vs[n];
  }

  // ---------- colours ----------
  function hexToRgb(hex) {
    var n = parseInt(hex.replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function shade(hex, f) { // f<0 darker, f>0 lighter
    var c = hexToRgb(hex);
    var t = f < 0 ? 0 : 255, p = Math.abs(f);
    return "rgb(" + c.map(function (v) { return Math.round((t - v) * p + v); }).join(",") + ")";
  }
  function linearColor(hex) { return new T.Color(hex).convertSRGBToLinear(); }

  // ---------- fabric noise (made once) ----------
  var noiseCanvas = null;
  function getNoise() {
    if (noiseCanvas) return noiseCanvas;
    var c = document.createElement("canvas"); c.width = c.height = 128;
    var x = c.getContext("2d"), id = x.createImageData(128, 128), seed = 7;
    for (var i = 0; i < id.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      var v = (seed % 255);
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v > 127 ? 255 : 0;
      id.data[i + 3] = 9 + (v % 14);
    }
    x.putImageData(id, 0, 0);
    noiseCanvas = c; return c;
  }

  // ---------- canvas textures ----------
  function makePart(w, h, cmW, cmH) {
    var canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    var tex = new T.CanvasTexture(canvas);
    tex.encoding = T.sRGBEncoding;
    tex.anisotropy = 4;
    return { canvas: canvas, ctx: canvas.getContext("2d"), tex: tex, W: w, H: h, cmW: cmW, cmH: cmH, pxPerCm: w / cmW };
  }

  function drawRib(ctx, x, y, w, h, color) {
    ctx.fillStyle = shade(color, -0.14); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(0,0,0,.16)";
    for (var i = 0; i < w; i += 7) ctx.fillRect(x + i, y, 2, h);
    ctx.fillStyle = "rgba(255,255,255,.06)";
    for (var j = 3; j < w; j += 7) ctx.fillRect(x + j, y, 1, h);
  }

  function paintBase(model, key) {
    var p = model.parts[key], ctx = p.ctx, W = p.W, H = p.H, cfg = model.cfg, col = model.color;
    ctx.save();
    ctx.fillStyle = key === "mug" ? "#f2efe8" : col; ctx.fillRect(0, 0, W, H);
    if (key !== "mug") {
      ctx.fillStyle = ctx.createPattern(getNoise(), "repeat"); ctx.fillRect(0, 0, W, H);
    }
    if (key === "torso" && cfg) {
      var ppc = p.pxPerCm;
      if (cfg.rib) drawRib(ctx, 0, H - cfg.rib * ppc, W, cfg.rib * ppc, col);
      else { ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(0, H - 2.2 * ppc, W, 2); }
      if (cfg.pocket) { // kangaroo pocket on the front (u = 0.5)
        var cx = W * 0.5, pw = 30 * ppc, ph = 15 * ppc, top = H - (cfg.rib + 24) * ppc;
        ctx.beginPath();
        ctx.moveTo(cx - pw * 0.46, top); ctx.lineTo(cx + pw * 0.46, top);
        ctx.lineTo(cx + pw * 0.58, top + ph); ctx.lineTo(cx - pw * 0.58, top + ph); ctx.closePath();
        ctx.fillStyle = "rgba(0,0,0,.10)"; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.stroke();
      }
    } else if ((key === "sleeveL" || key === "sleeveR") && cfg) {
      var cl = cfg.sleeve.cuff * p.pxPerCm;
      if (cl) drawRib(ctx, 0, H - cl, W, cl, col);
      else { ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(0, H - 2.2 * p.pxPerCm, W, 2); }
    }
    ctx.restore();
  }

  function drawPrint(ctx, p, print, design) {
    var boxW = print.maxW * print.scale / 100 * p.pxPerCm;
    var boxH = print.maxH * print.scale / 100 * p.pxPerCm;
    var img = design.image, cw, ch, paint;
    if (img && img.naturalWidth) {
      cw = img.naturalWidth; ch = img.naturalHeight;
      paint = function (f) { ctx.drawImage(img, -cw * f / 2, -ch * f / 2, cw * f, ch * f); };
    } else {
      var lines = design.lines, base = 100, fam = 'Orbitron, "Arial Black", Arial, sans-serif', maxLine = 1, tot = 0;
      lines.forEach(function (l) {
        ctx.font = "800 " + (base * l.s) + "px " + fam;
        maxLine = Math.max(maxLine, ctx.measureText(l.t).width);
        tot += base * l.s * 1.18;
      });
      cw = maxLine; ch = tot;
      paint = function (f) {
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = design.color;
        var y = -ch * f / 2;
        lines.forEach(function (l) {
          var fs = base * l.s * f; ctx.font = "800 " + fs + "px " + fam;
          ctx.fillText(l.t, 0, y + fs * 0.59); y += base * l.s * 1.18 * f;
        });
      };
    }
    var f = Math.min(boxW / cw, boxH / ch);
    if (!isFinite(f) || f <= 0) return;
    print.drawnW = cw * f / p.pxPerCm; print.drawnH = ch * f / p.pxPerCm;
    var rot = print.rot || 0, ext = Math.max(cw, ch) * f / 2;
    var cx = (((print.u % 1) + 1) % 1) * p.W, cy = (1 - print.v) * p.H;
    [-p.W, 0, p.W].forEach(function (off) { // wrap-around so prints can cross the texture seam
      if (cx + off + ext < 0 || cx + off - ext > p.W) return;
      ctx.save(); ctx.translate(cx + off, cy); ctx.rotate(rot); paint(f); ctx.restore();
    });
  }

  function repaint(model, keys) {
    (keys || Object.keys(model.parts)).forEach(function (key) {
      var p = model.parts[key]; if (!p) return;
      paintBase(model, key);
      Object.keys(ZONES).forEach(function (z) {
        if (ZONES[z].part !== key) return;
        var pr = model.prints[z];
        if (pr && pr.on) drawPrint(p.ctx, p, pr, model.design);
      });
      p.tex.needsUpdate = true;
    });
  }

  // ---------- geometry ----------
  function torsoGeometry(cfg) {
    var nx = 72, ny = 56, pos = [], uv = [], idx = [];
    for (var j = 0; j <= ny; j++) {
      var v = j / ny, y = cfg.H * v;
      var a = interp(cfg.ys, cfg.a, y), b = interp(cfg.ys, cfg.b, y);
      for (var i = 0; i <= nx; i++) {
        var u = i / nx, th = (u - 0.5) * 2 * Math.PI;
        var w = 1 + 0.005 * Math.sin(th * 4 + y * 0.12) * (1 - v * 0.7) + 0.002 * Math.sin(y * 0.55 + th * 2.2);
        pos.push(a * w * Math.sin(th), y, b * w * Math.cos(th));
        uv.push(u, v);
      }
    }
    for (var jj = 0; jj < ny; jj++) for (var ii = 0; ii < nx; ii++) {
      var A = jj * (nx + 1) + ii, B = A + 1, C = A + (nx + 1), D = C + 1;
      idx.push(A, B, C, B, D, C);
    }
    var g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }

  function slBasic(color, side) {
    return new T.MeshStandardMaterial({ color: linearColor(color), roughness: 0.95, metalness: 0, side: side || T.FrontSide });
  }

  // ---------- model ----------
  function Model(type) {
    var m = this;
    m.type = type; m.color = "#17191d";
    m.design = { lines: [{ t: "YOUR DESIGN", s: 1 }], color: "#d9ad50", image: null };
    m.prints = {}; m.parts = {}; m.plain = []; m.inner = []; m.pickables = [];
    m.group = new T.Group(); m.all = [];
    m.isMug = type === "mug";
    if (m.isMug) buildMug(m); else buildGarment(m, TYPES[type] || TYPES.tee);
  }

  function track(m, o) { m.all.push(o); return o; }

  function buildGarment(m, cfg) {
    m.cfg = cfg;
    var H = cfg.H, g = m.group;
    // torso
    var tg = track(m, torsoGeometry(cfg));
    var tp = makePart(2048, Math.round(H * 2048 / 134), 134, H);
    m.parts.torso = tp; track(m, tp.tex);
    var tm = track(m, new T.MeshStandardMaterial({ map: tp.tex, roughness: 0.95, metalness: 0 }));
    var torso = new T.Mesh(tg, tm); torso.userData.part = "torso"; g.add(torso); m.pickables.push(torso);
    var ti = track(m, slBasic("#000000", T.BackSide)); m.inner.push(ti);
    g.add(new T.Mesh(tg, ti));

    // sleeves
    var s = cfg.sleeve;
    [{ key: "sleeveL", side: 1 }, { key: "sleeveR", side: -1 }].forEach(function (d) {
      var geo = track(m, new T.CylinderGeometry(s.r0, s.r1, s.len, 40, 12, true));
      var circ = 2 * Math.PI * (s.r0 + s.r1) / 2;
      var part = makePart(1024, Math.round(s.len * 1024 / circ), circ, s.len);
      m.parts[d.key] = part; track(m, part.tex);
      var mat = track(m, new T.MeshStandardMaterial({ map: part.tex, roughness: 0.95, metalness: 0 }));
      var mesh = new T.Mesh(geo, mat); mesh.userData.part = d.key;
      var out = new T.Vector3(d.side * Math.cos(s.ang * DEG), -Math.sin(s.ang * DEG), 0);
      var start = new T.Vector3(d.side * s.sx, s.sy, 0);
      var mid = start.clone().add(out.clone().multiplyScalar(s.len / 2));
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), out.clone().negate());
      mesh.position.copy(mid);
      g.add(mesh); m.pickables.push(mesh);
      var inner = track(m, slBasic("#000000", T.BackSide)); m.inner.push(inner);
      var im = new T.Mesh(geo, inner); im.quaternion.copy(mesh.quaternion); im.position.copy(mesh.position); g.add(im);
    });

    // collar
    if (cfg.collar) {
      var cg = track(m, new T.TorusGeometry(8, cfg.collar, 14, 48));
      var cm = track(m, slBasic("#17191d")); m.plain.push(cm);
      var collar = new T.Mesh(cg, cm);
      var ca = cfg.a[cfg.a.length - 1], cb = cfg.b[cfg.b.length - 1];
      collar.rotation.x = Math.PI / 2; collar.scale.set(ca / 8, cb / 8, 1);
      collar.position.y = H; g.add(collar);
    }
    // hood + drawstrings
    if (cfg.hood) {
      var hg = track(m, new T.SphereGeometry(14, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2));
      var hm1 = track(m, slBasic("#17191d", T.FrontSide)); m.plain.push(hm1);
      var hm2 = track(m, slBasic("#000000", T.BackSide)); m.inner.push(hm2);
      var hood = new T.Mesh(hg, hm1), hoodIn = new T.Mesh(hg, hm2);
      [hood, hoodIn].forEach(function (h) {
        h.rotation.x = -Math.PI / 2; h.scale.set(1.12, 1.0, 1.3); h.position.set(0, H - 2, -5); g.add(h);
      });
      var dm = track(m, new T.MeshStandardMaterial({ color: linearColor("#e8e4da"), roughness: 0.7 }));
      var dg = track(m, new T.CylinderGeometry(0.35, 0.35, 15, 8));
      [-1, 1].forEach(function (sd) {
        var cord = new T.Mesh(dg, dm); cord.position.set(sd * 3.6, H - 9, cfg.b[cfg.b.length - 3] + 1.6); g.add(cord);
      });
    }
    // mannequin neck + stand
    var mm = track(m, new T.MeshStandardMaterial({ color: linearColor("#cfc9be"), roughness: 0.8 }));
    var neck = new T.Mesh(track(m, new T.CylinderGeometry(4.4, 5.2, 11, 28)), mm); neck.position.y = H + 0.5; g.add(neck);
    var cap = new T.Mesh(track(m, new T.SphereGeometry(4.4, 28, 16)), mm); cap.position.y = H + 6; g.add(cap);
    var sm = track(m, new T.MeshStandardMaterial({ color: linearColor("#262a33"), roughness: 0.45, metalness: 0.5 }));
    var pole = new T.Mesh(track(m, new T.CylinderGeometry(1.2, 1.2, H + 10 - cfg.base, 14)), sm);
    pole.position.y = (cfg.base + H + 10) / 2; g.add(pole);
    var base = new T.Mesh(track(m, new T.CylinderGeometry(14, 14.8, 1.6, 48)), sm); base.position.y = cfg.base; g.add(base);
    addShadow(m, cfg.base - 0.7, 70);
    applyMaterialColors(m);
    repaint(m);
  }

  function buildMug(m) {
    var R = 4.2, Hh = 9.5, g = m.group;
    var circ = 2 * Math.PI * R;
    var part = makePart(1600, Math.round(Hh * 1600 / circ), circ, Hh);
    m.parts.mug = part; track(m, part.tex);
    var geo = track(m, new T.CylinderGeometry(R, R, Hh, 64, 1, true));
    var mat = track(m, new T.MeshStandardMaterial({ map: part.tex, roughness: 0.22, metalness: 0.02 }));
    var body = new T.Mesh(geo, mat); body.position.y = Hh / 2; body.userData.part = "mug"; g.add(body); m.pickables.push(body);
    var ceramic = track(m, new T.MeshStandardMaterial({ color: linearColor("#efece4"), roughness: 0.25 }));
    var inside = track(m, new T.MeshStandardMaterial({ color: linearColor("#f4f1ea"), roughness: 0.3, side: T.BackSide }));
    var inner = new T.Mesh(track(m, new T.CylinderGeometry(R - 0.28, R - 0.28, Hh - 0.4, 64, 1, true)), inside); inner.position.y = Hh / 2 + 0.2; g.add(inner);
    var bottom = new T.Mesh(track(m, new T.CircleGeometry(R - 0.3, 48)), ceramic); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.4; g.add(bottom);
    var floor = new T.Mesh(track(m, new T.CircleGeometry(R, 48)), ceramic); floor.rotation.x = Math.PI / 2; floor.position.y = 0.01; g.add(floor);
    var rim = new T.Mesh(track(m, new T.TorusGeometry(R - 0.14, 0.15, 12, 64)), ceramic); rim.rotation.x = Math.PI / 2; rim.position.y = Hh; g.add(rim);
    var handle = new T.Mesh(track(m, new T.TorusGeometry(3.0, 0.55, 14, 36, Math.PI)), ceramic);
    handle.rotation.z = -Math.PI / 2; handle.position.set(R - 0.2, Hh / 2, 0); handle.scale.set(0.9, 1.15, 1); g.add(handle);
    addShadow(m, -0.05, 26);
    repaint(m);
  }

  function addShadow(m, y, size) {
    var c = document.createElement("canvas"); c.width = c.height = 128;
    var x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    var tex = track(m, new T.CanvasTexture(c));
    var pl = new T.Mesh(track(m, new T.PlaneGeometry(size, size)), track(m, new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
    pl.rotation.x = -Math.PI / 2; pl.position.y = y; m.group.add(pl);
  }

  function applyMaterialColors(m) {
    m.plain.forEach(function (mt) { mt.color.copy(linearColor(m.color)); });
    m.inner.forEach(function (mt) { mt.color.copy(linearColor(shadeHex(m.color, 0.55))); });
  }
  function shadeHex(hex, mul) {
    var c = hexToRgb(hex).map(function (v) { return Math.round(v * mul); });
    return "#" + c.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join("");
  }

  Model.prototype.setColor = function (hex) {
    if (this.isMug) return;
    this.color = hex; applyMaterialColors(this); repaint(this);
  };
  Model.prototype.setDesign = function (d) { this.design = d; repaint(this); };
  Model.prototype.setPrints = function (p) { this.prints = p; repaint(this); };
  Model.prototype.dispose = function () {
    this.all.forEach(function (o) { if (o && o.dispose) o.dispose(); });
  };
  Model.prototype.view = function () {
    if (this.isMug) return { cx: 0, cy: 4.8, halfW: 9, halfH: 6.2, pitch: 0.2 };
    var c = this.cfg; return { cx: 0, cy: (c.base + c.top) / 2, halfW: c.halfW, halfH: (c.top - c.base) / 2 + 2, pitch: 0.05 };
  };

  // ---------- scene ----------
  function addLights(scene) {
    scene.add(new T.HemisphereLight(0xffffff, 0x4a5468, 0.95));
    var key = new T.DirectionalLight(0xffffff, 0.95); key.position.set(60, 90, 120); scene.add(key);
    var rim = new T.DirectionalLight(0xe6c37a, 0.55); rim.position.set(-90, 50, -80); scene.add(rim);
    var fill = new T.DirectionalLight(0xbcd0ff, 0.25); fill.position.set(-80, 20, 90); scene.add(fill);
  }

  function makeRenderer(canvas, w, h) {
    var r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setSize(w, h, false);
    r.outputEncoding = T.sRGBEncoding;
    r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    r.setClearColor(0x000000, 0);
    return r;
  }

  function fitCamera(camera, view, aspect, yawPitch, zoom) {
    var vf = camera.fov * DEG, tv = Math.tan(vf / 2);
    var d = Math.max(view.halfH / tv, view.halfW / (aspect * tv)) * 1.08 / (zoom || 1);
    var p = yawPitch;
    camera.position.set(view.cx, view.cy + Math.sin(p) * d, Math.cos(p) * d);
    camera.lookAt(view.cx, view.cy, 0);
  }

  // ---------- interactive viewer ----------
  function create(canvas, opts) {
    opts = opts || {};
    var renderer = makeRenderer(canvas, canvas.clientWidth || 600, canvas.clientHeight || 700);
    var scene = new T.Scene(); addLights(scene);
    var camera = new T.PerspectiveCamera(26, 1, 1, 2000);
    var model = null, yaw = -0.35, yawT = -0.35, pitch = 0.05, pitchT = 0.05, zoom = 1, view = null;
    var raf = 0, ray = new T.Raycaster(), disposed = false;

    function size() {
      var w = canvas.clientWidth || 600, h = canvas.clientHeight || 700;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); draw();
    }
    function draw() {
      if (disposed) return;
      if (model) { model.group.rotation.y = yaw; fitCamera(camera, view, camera.aspect, pitch, zoom); }
      renderer.render(scene, camera);
    }
    function loop() {
      raf = 0;
      var dy = yawT - yaw, dp = pitchT - pitch;
      if (Math.abs(dy) > 0.001 || Math.abs(dp) > 0.001) { yaw += dy * 0.2; pitch += dp * 0.2; draw(); raf = requestAnimationFrame(loop); }
      else { yaw = yawT; pitch = pitchT; draw(); }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }

    function setType(type) {
      if (model) { scene.remove(model.group); model.dispose(); }
      var prev = model;
      model = new Model(type); view = model.view();
      if (prev) { model.color = prev.color; model.design = prev.design; if (!model.isMug) model.setColor(prev.isMug ? "#17191d" : prev.color); }
      scene.add(model.group); pitchT = view.pitch; yawT = type === "mug" ? 0 : -0.35; yaw = yawT; pitch = pitchT; zoom = 1;
      if (prev && prev.prints) model.setPrints(prev.prints);
      draw();
    }

    // pointer: drag = rotate, tap = place the print there
    var down = null;
    canvas.addEventListener("pointerdown", function (e) {
      down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false, yaw: yawT, pitch: pitchT };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      canvas.classList.add("grabbing");
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved && Math.hypot(dx, dy) > 6) down.moved = true;
      if (down.moved) {
        yawT = down.yaw + dx * 0.009;
        if (e.pointerType === "mouse") pitchT = clamp(down.pitch + dy * 0.004, -0.2, 0.55);
        kick();
      }
    });
    function end(e, cancelled) {
      canvas.classList.remove("grabbing");
      var d = down; down = null;
      if (!d || cancelled || d.moved || performance.now() - d.t > 600) return;
      pick(e.clientX, e.clientY);
    }
    canvas.addEventListener("pointerup", function (e) { end(e, false); });
    canvas.addEventListener("pointercancel", function (e) { end(e, true); });

    function pick(cx, cy) {
      if (!model) return;
      var r = canvas.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      var hit = ray.intersectObjects(model.pickables, false)[0];
      if (!hit || !hit.uv) return;
      var part = hit.object.userData.part, zone = part;
      if (part === "torso") zone = Math.abs(hit.uv.x - 0.5) < 0.25 ? "front" : "back";
      if (opts.onPick) opts.onPick(zone, hit.uv.x, hit.uv.y);
    }

    if (window.ResizeObserver) new ResizeObserver(size).observe(canvas); else window.addEventListener("resize", size);

    return {
      setType: function (t) { setType(t); },
      setColor: function (c) { if (model) { model.setColor(c); draw(); } },
      setDesign: function (d) { if (model) { model.setDesign(d); draw(); } },
      setPrints: function (p) { if (model) { model.setPrints(p); draw(); } },
      sizeOf: function (z) { var p = model && model.prints[z]; return p && p.drawnW ? { w: p.drawnW, h: p.drawnH } : null; },
      rotateTo: function (zone) {
        var map = { front: 0, back: Math.PI, sleeveL: -Math.PI / 3, sleeveR: Math.PI / 3, mug: 0 };
        var t = map[zone]; if (t === undefined) return;
        // pick the nearest equivalent angle so it never spins the long way round
        var k = Math.round((yawT - t) / (2 * Math.PI)); yawT = t + k * 2 * Math.PI; kick();
      },
      zoom: function (f) { zoom = clamp(zoom * f, 0.8, 2.6); draw(); },
      resetView: function () { if (!model) return; yawT = model.isMug ? 0 : -0.35; pitchT = view.pitch; zoom = 1; kick(); },
      snapshot: function () { draw(); return canvas; },
      refresh: size,
      dispose: function () { disposed = true; if (model) model.dispose(); renderer.dispose(); }
    };
  }

  // ---------- offscreen product photos ----------
  var shotRenderer = null, shotCanvas = null;
  function shot(o) {
    try {
      var W = o.size || 640, Hh = o.size || 640;
      if (!shotRenderer) { shotCanvas = document.createElement("canvas"); shotRenderer = makeRenderer(shotCanvas, W, Hh); shotRenderer.setPixelRatio(1); }
      shotRenderer.setSize(W, Hh, false);
      var scene = new T.Scene(); addLights(scene);
      var camera = new T.PerspectiveCamera(26, W / Hh, 1, 2000);
      var m = new Model(o.type);
      if (o.color) m.setColor(o.color);
      m.design = o.design || m.design; m.prints = o.prints || {}; repaint(m);
      m.group.rotation.y = o.yaw === undefined ? -0.35 : o.yaw;
      scene.add(m.group);
      var v = m.view(); fitCamera(camera, v, 1, o.pitch === undefined ? v.pitch : o.pitch, o.zoom || 1);
      shotRenderer.render(scene, camera);
      var url = shotCanvas.toDataURL("image/png");
      m.dispose();
      return url;
    } catch (e) { return null; }
  }

  // feature check
  var supported = false;
  try {
    var tc = document.createElement("canvas");
    supported = !!(tc.getContext("webgl2") || tc.getContext("webgl") || tc.getContext("experimental-webgl"));
  } catch (e) { supported = false; }

  window.LeonMannequin = { supported: supported, create: create, shot: shot, types: ["tee", "hoodie", "sweatshirt", "mug"] };
})();
