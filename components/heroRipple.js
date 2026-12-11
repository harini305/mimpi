// Mimpi hero water (plain WebGL + GLSL, no extra libraries). Adapted from the harini-site-builder
// reference (references/snippets/hero-water-ripple.js) and extended with the ripple slide transition.
//
// 1. Slide transition: a stone drops at a point on the photo; the next photo spreads out from it
//    behind an expanding, wobbling wave front, with rings running across both photos. The wave
//    amplitude is zero at the start and the end, so the hand-off to and from the DOM is invisible.
// 2. Interaction: a speed-gated cursor trail and an entry ring (mouse/pen only), plus a bigger
//    "stone" on click or tap. These keep working during a transition.
//
// While the water is still, the canvas is invisible and the DOM slideshow shows through.
// Returns null under prefers-reduced-motion or without WebGL: Hero.js then uses its fallbacks.

const MAX = 12; // active interactive ripples
const LIFE = 2.8; // seconds until a ripple has fully settled

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex0;      // current photo
uniform sampler2D uTex1;      // incoming photo (transition only)
uniform vec2 uCover0;
uniform vec2 uCover1;
uniform float uAspect;
uniform vec4 uRip[${MAX}];
uniform int uCount;
uniform float uTrans;         // 1 while a slide transition runs
uniform float uP;             // transition progress 0..1 (eased)
uniform vec2 uO;              // transition origin (0..1, y up)
uniform float uR;             // wave-front radius (aspect-corrected units)
uniform float uSeed;
void main() {
  vec2 off = vec2(0.0);
  float light = 0.0;

  // interactive rings
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uCount) break;
    vec4 r = uRip[i];                       // xy = centre, z = age (s), w = strength
    vec2 d = vUv - r.xy;
    d.x *= uAspect;
    float dist = length(d);
    float t = r.z;
    float k = dist - t * 0.34;
    float env = exp(-(k * k) / (0.0022 + t * 0.006));
    float fade = r.w * exp(-t * 1.7) * smoothstep(0.0, 0.06, t);
    float w = sin(k * 72.0) * env * fade;
    vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
    dir.x /= uAspect;
    off += dir * w * 0.015;
    light += w;
  }

  // transition wave
  float reveal = 0.0;
  if (uTrans > 0.5) {
    vec2 d = vUv - uO;
    d.x *= uAspect;
    float dist = length(d);
    float ang = atan(d.y, d.x);
    float wob = 0.014 * sin(ang * 5.0 + uSeed) + 0.008 * sin(ang * 9.0 - uSeed * 1.7);
    float k = dist + wob * (0.4 + uP) - uR;              // < 0 inside the front
    float amp = sin(3.14159265 * uP);                     // 0 at both ends: seamless hand-offs
    float env = k > 0.0 ? exp(-(k * k) / 0.0035) : exp(k * 6.5);   // crest ahead, rings trailing inside
    float w = sin(k * 78.0) * env * amp;
    vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
    dir.x /= uAspect;
    off += dir * w * 0.022;
    light += w * 0.9 + exp(-(k * k) / 0.00035) * amp * 0.9;   // bright crest on the front
    reveal = 1.0 - smoothstep(-0.011, 0.011, k);
  }

  vec2 p = vUv + off;
  vec3 a = texture2D(uTex0, (p - 0.5) * uCover0 + 0.5).rgb;
  vec3 c = a;
  if (uTrans > 0.5) {
    vec3 b = texture2D(uTex1, (p - 0.5) * uCover1 + 0.5).rgb;
    c = mix(a, b, reveal);
  }
  c += light * 0.075;                       // soft light on the crests
  gl_FragColor = vec4(c, 1.0);
}`;

const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

export function createHeroRipple({ host, canvas, getSource }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  // two texture slots; they swap roles when a transition completes
  const makeSlot = () => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return { tex, src: '', w: 1, h: 1 };
  };
  let slot0 = makeSlot();
  let slot1 = makeSlot();

  const U = (n) => gl.getUniformLocation(prog, n);
  const u = {
    tex0: U('uTex0'), tex1: U('uTex1'), cover0: U('uCover0'), cover1: U('uCover1'), aspect: U('uAspect'),
    rip: U('uRip'), count: U('uCount'), trans: U('uTrans'), p: U('uP'), o: U('uO'), r: U('uR'), seed: U('uSeed'),
  };
  gl.uniform1i(u.tex0, 0);
  gl.uniform1i(u.tex1, 1);
  const ripData = new Float32Array(MAX * 4);

  let ripples = []; // { x, y, born, s }
  let trans = null; // { getScale, start, dur, ox, oy, rMax, seed, onDone }
  let raf = 0;
  let shown = false;
  let W = 1;
  let H = 1;

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = r.width;
    H = r.height;
    const cw = Math.max(1, Math.round(W * dpr));
    const ch = Math.max(1, Math.round(H * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
      gl.viewport(0, 0, cw, ch);
    }
  };

  const upload = (slot, img) => {
    const src = img.currentSrc || img.src;
    if (src === slot.src) return true;
    if (!img.complete || !img.naturalWidth) return false;
    gl.bindTexture(gl.TEXTURE_2D, slot.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    slot.src = src;
    slot.w = img.naturalWidth;
    slot.h = img.naturalHeight;
    return true;
  };

  // object-fit: cover plus the Ken-Burns scale of the DOM image
  const cover = (slot, scale) => {
    const A = W / H;
    const a = slot.w / slot.h;
    return a > A ? [A / a / scale, 1 / scale] : [1 / scale, a / A / scale];
  };

  const hideNow = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    ripples = [];
    shown = false;
    canvas.style.opacity = '0';
  };

  const start = () => {
    if (!raf) { size(); raf = requestAnimationFrame(frame); }
  };

  function frame() {
    raf = 0;
    const now = performance.now(); // one timebase for ripples and the transition
    const t = now / 1000;
    ripples = ripples.filter((r) => t - r.born < LIFE);
    const src = getSource();
    if (!src || (!ripples.length && !trans)) { hideNow(); return; }
    upload(slot0, src.img);

    const A = W / H;
    gl.uniform1f(u.aspect, A);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, slot0.tex);
    gl.uniform2fv(u.cover0, cover(slot0, src.scale));

    let done = false;
    if (trans) {
      const raw = Math.min(1, (now - trans.start) / trans.dur);
      const p = ease(raw);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, slot1.tex);
      gl.uniform2fv(u.cover1, cover(slot1, trans.getScale()));
      gl.uniform1f(u.trans, 1);
      gl.uniform1f(u.p, p);
      gl.uniform2f(u.o, trans.ox, trans.oy);
      gl.uniform1f(u.r, p * trans.rMax);
      gl.uniform1f(u.seed, trans.seed);
      done = raw >= 1;
    } else {
      gl.uniform1f(u.trans, 0);
    }

    ripData.fill(0);
    ripples.forEach((r, i) => ripData.set([r.x, r.y, t - r.born, r.s], i * 4));
    gl.uniform4fv(u.rip, ripData);
    gl.uniform1i(u.count, ripples.length);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!shown) { shown = true; canvas.style.opacity = '1'; }

    if (done) {
      // the incoming photo now fills the canvas: it becomes the current one
      const fin = trans.onDone;
      trans = null;
      [slot0, slot1] = [slot1, slot0];
      fin(); // Hero swaps the DOM frames and current index (the canvas still covers them)
    }
    raf = requestAnimationFrame(frame);
  }

  // x, y in 0..1 of the hero (y up, shader space)
  const add = (x, y, strength) => {
    const src = getSource();
    if (!src || (!trans && !upload(slot0, src.img))) return;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    if (ripples.length >= MAX) ripples.shift();
    ripples.push({ x, y, born: performance.now() / 1000, s: strength });
    start();
  };
  const drop = (clientX, clientY, strength) => {
    const r = canvas.getBoundingClientRect();
    add((clientX - r.left) / r.width, 1 - (clientY - r.top) / r.height, strength);
  };

  const onInteractive = (e) => e.target.closest && e.target.closest('a, button, input, select, textarea');
  const onDown = (e) => {
    if (onInteractive(e)) return;
    drop(e.clientX, e.clientY, 1);
  };
  // cursor trail for mouse and pen only (touch keeps normal scrolling): throttled and speed-gated
  let last = null;
  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    const now = performance.now();
    if (!last) {
      last = { x: e.clientX, y: e.clientY, t: now };
      if (!onInteractive(e)) drop(e.clientX, e.clientY, 0.55); // the cursor touches the water
      return;
    }
    const dt = now - last.t;
    if (dt < 70) return;
    const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
    const speed = dist / dt; // px per ms
    last = { x: e.clientX, y: e.clientY, t: now };
    if (onInteractive(e) || dist < H * 0.03 || speed < 0.15) return;
    drop(e.clientX, e.clientY, Math.min(0.7, 0.3 + speed * 0.16));
  };
  const onLeave = () => { last = null; };

  host.addEventListener('pointerdown', onDown, { passive: true });
  host.addEventListener('pointermove', onMove, { passive: true });
  host.addEventListener('pointerleave', onLeave, { passive: true });
  const ro = new ResizeObserver(() => { if (raf) size(); });
  ro.observe(canvas);

  return {
    /**
     * Ripple slide transition. origin = [x, y] from the top-left (0..1). Returns false if the
     * photos are not ready, so the caller can use its fallback transition.
     */
    transition({ img, getScale, origin, seed = 0, duration = 2.2, onDone }) {
      if (trans) return false;
      const src = getSource();
      if (!src || !upload(slot0, src.img) || !upload(slot1, img)) return false;
      size();
      const A = W / H;
      const ox = origin[0];
      const oy = 1 - origin[1];
      const rMax = Math.max(
        ...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy]) => Math.hypot((cx - ox) * A, cy - oy)),
      ) + 0.06;
      trans = { getScale, start: performance.now(), dur: duration * 1000, ox, oy, rMax, seed, onDone };
      start();
      return true;
    },
    destroy() {
      hideNow();
      trans = null;
      ro.disconnect();
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      gl.deleteTexture(slot0.tex);
      gl.deleteTexture(slot1.tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      // No loseContext(): React dev double-mounts would kill the context.
    },
  };
}
