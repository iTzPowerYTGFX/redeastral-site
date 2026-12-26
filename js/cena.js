/* Cena viva: a foto do lugar + o mapa de profundidade dela, desenhados em WebGL.
   Os lugares de perto se mexem mais que os de longe quando a pessoa rola ou move o mouse; a água anda, as luzes e as estrelas piscam.
   Sem WebGL, com "Animações desligadas" ou economia de dados, fica a <img> normal. */
(() => {
  let morto = false, qual = 1; /* aparelho fraco: primeiro diminui a nitidez da cena, depois deixa a foto parada */
  const parado = () => morto || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.animacao === "desligada";
  const VS = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D I,M;uniform vec2 P;uniform vec4 C;uniform float T,F;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
void main(){vec2 u=C.xy+v*C.zw,q=u;for(int i=0;i<6;i++)q=u+P*(texture2D(M,q).r-F);vec4 m=texture2D(M,q);
float ag=step(.8,m.b);q+=ag*vec2(sin(q.y*430.+T*2.1)+sin(q.x*260.-T*1.7),sin(q.x*380.+T*2.6))*.0006;
vec3 c=texture2D(I,q).rgb;float ceu=step(.3,m.b)*step(m.b,.7);vec2 g=floor(q*vec2(210.,118.));
c+=ceu*m.g*(sin(T*(.9+2.6*h(g))+6.28*h(g+7.))*.62)*c;vec2 k=floor(q*vec2(150.,84.));
c+=(1.-ceu)*c*m.g*(.5+.5*sin(T*(1.1+2.8*h(k))+6.28*h(k+3.)))*.32;gl_FragColor=vec4(c,1.);}`;
  const cenas = [];
  function monta(el) {
    const img = el.querySelector("img"); if (!img || el._viva) return; el._viva = true;
    const cv = document.createElement("canvas"); cv.className = "ed-ui"; cv.setAttribute("aria-hidden", "true"); const gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }; const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), un = { P: U("P"), C: U("C"), T: U("T"), F: U("F") }; gl.uniform1i(U("I"), 0); gl.uniform1i(U("M"), 1);
    const tex = (i, im) => { gl.activeTexture(gl.TEXTURE0 + i); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
    const s = { el, img, cv, gl, un, tex, ok: false, vis: false, src: "", mx: 0, my: 0, ax: 0, ay: 0, t: [] }; cenas.push(s); carrega(s); img.addEventListener("load", () => carrega(s));
    new IntersectionObserver(e => { s.vis = e[0].isIntersecting; if (s.vis) toca(); }, { rootMargin: "80px" }).observe(el);
  }
  function carrega(s) {
    const src = s.img.currentSrc || s.img.src; if (!src || src === s.src || !s.img.complete || !s.img.naturalWidth) return; s.src = src;
    const cel = /-cel-/.test(src), mapa = cel ? s.el.dataset.mapaCel || s.el.dataset.mapa : s.el.dataset.mapa; if (!mapa) return;
    const m = new Image(); m.onload = () => { try { s.t.forEach(t => s.gl.deleteTexture(t)); s.t = [s.tex(0, s.img), s.tex(1, m)]; } catch (e) { return; } s.ar = s.img.naturalWidth / s.img.naturalHeight; s.ok = true; if (!s.cv.isConnected) s.img.closest("picture, .cena").after ? (s.img.closest("picture") || s.img).after(s.cv) : 0; tamanho(s); toca(); }; m.src = mapa;
  }
  function tamanho(s) { const r = s.el.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, innerWidth < 768 ? 2 : 1.5, 2000 / Math.max(r.width, 1)); const w = Math.round(r.width * k * qual), h = Math.round(r.height * k * qual); if (s.cv.width !== w || s.cv.height !== h) { s.cv.width = w; s.cv.height = h; s.gl.viewport(0, 0, w, h); } s.w = r.width; s.h = r.height; }
  let rodando = false, t0 = performance.now(), mouse = null, gy = null;
  let ult = 0, n = 0, soma = 0, lentos = 0; const nasceu = performance.now();
  function mede(t) {
    const d = t - ult; ult = t; if (d > 400 || t - nasceu < 3000) { n = soma = 0; return; } soma += d; if (++n < 40) return; const m = soma / n; n = soma = 0; if (m < 45) { lentos = 0; return; }
    if (++lentos === 2) { qual = .55; cenas.forEach(s => s.ok && tamanho(s)); } else if (lentos >= 4) morto = true;
  }
  function toca() { if (!rodando && !parado() && !document.hidden) { rodando = true; requestAnimationFrame(quadro); } }
  function quadro(t) {
    rodando = false; mede(t); if (parado()) { cenas.forEach(s => s.el.classList.remove("viva")); return; } if (document.hidden) return; let algum = false;
    for (const s of cenas) {
      if (!s.vis || !s.ok) continue; algum = true; const r = s.el.getBoundingClientRect(), d = Math.min(1.5, Math.max(-1.5, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)); const T = (t - t0) / 1000;
      let alvoX = mouse ? (mouse.x / innerWidth - .5) * -2 : gy ? gy.x : Math.sin(T * .23) * .55, alvoY = mouse ? (mouse.y / innerHeight - .5) * -1.2 : gy ? gy.y : Math.cos(T * .19) * .25; s.ax += (alvoX - s.ax) * .045; s.ay += (alvoY - s.ay) * .045;
      const f = +(s.el.dataset.forca || 1), cs = getComputedStyle(s.img), pos = cs.objectPosition.split(" ").map(parseFloat); const ar = s.w / s.h; let zx = 1, zy = 1; if (ar > s.ar) zy = s.ar / ar; else zx = ar / s.ar; const mg = .014 * f; zx *= 1 - mg * 2; zy *= 1 - mg * 2;
      const g = s.gl; g.uniform4f(s.un.C, (1 - zx) * (pos[0] / 100 || 0), (1 - zy) * ((isNaN(pos[1]) ? 100 : pos[1]) / 100) - 0, zx, zy); g.uniform2f(s.un.P, s.ax * .016 * f, (s.ay * .008 + d * .05) * f); g.uniform1f(s.un.T, T); g.uniform1f(s.un.F, +(s.el.dataset.foco || .22)); g.drawArrays(g.TRIANGLES, 0, 3); s.el.classList.add("viva");
    }
    if (algum) { rodando = true; requestAnimationFrame(quadro); }
  }
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", e => { if (e.pointerType === "mouse") mouse = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener("deviceorientation", e => { if (e.gamma == null) return; gy = { x: Math.max(-1, Math.min(1, e.gamma / 28)), y: Math.max(-1, Math.min(1, ((e.beta || 45) - 45) / 40)) }; }, { passive: true });
  addEventListener("resize", () => cenas.forEach(s => s.ok && tamanho(s))); addEventListener("astralprefs", toca); document.addEventListener("visibilitychange", toca);
  /* pétalas, brasas e poeira: quadradinhos em pixel por cima da foto */
  function particulas(el) {
    const tipo = el.dataset.particulas; if (!tipo) return; const c = document.createElement("canvas"); c.className = "part ed-ui"; c.setAttribute("aria-hidden", "true"); el.appendChild(c); const x = c.getContext("2d"); let L = [], vis = false, w, h, ant = 0;
    const COR = { petalas: ["#f3a6ff", "#c65bff", "#ff9fd6", "#fff"], brasas: ["#ffb347", "#ff7a2e", "#ffe08a"], poeira: ["#ffe9a8", "#c9b8ff"], almas: ["#7ff3ff", "#4fd6f0", "#c9b8ff"], neve: ["#ffffff", "#dfe8ff"] }[tipo] || ["#fff"], sobe = tipo === "brasas" || tipo === "almas" || tipo === "poeira";
    const nasce = p => { p.x = Math.random() * w * (tipo === "petalas" ? 1.1 : 1) - (tipo === "petalas" ? w * .15 : 0); p.y = sobe ? h * (.45 + Math.random() * .6) : h * (Math.random() * .75 - .1); p.s = 2 + Math.floor(Math.random() * 3); p.vx = tipo === "petalas" ? 16 + Math.random() * 22 : (Math.random() - .5) * 10; p.vy = sobe ? -(8 + Math.random() * 20) : 10 + Math.random() * 16; p.f = Math.random() * 6.3; p.c = COR[Math.floor(Math.random() * COR.length)]; p.v = 0; p.d = 7 + Math.random() * 7; return p; };
    const mede = () => { w = c.width = el.clientWidth; h = c.height = el.clientHeight; const n = Math.round(Math.min(34, w / 26)); L = Array.from({ length: n }, () => { const p = nasce({}); p.v = Math.random() * p.d; return p; }); };
    const passo = t => { if (!vis || parado() || document.hidden) { x.clearRect(0, 0, w, h); ant = 0; return; } const dt = Math.min(.05, ant ? (t - ant) / 1000 : 0); ant = t; x.clearRect(0, 0, w, h); for (const p of L) { p.v += dt; if (p.v > p.d) nasce(p); p.x += (p.vx + Math.sin(p.v * 1.7 + p.f) * 12) * dt; p.y += p.vy * dt; x.globalAlpha = Math.min(1, p.v * 1.5, (p.d - p.v) * 1.2) * .85; x.fillStyle = p.c; x.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); } requestAnimationFrame(passo); };
    mede(); addEventListener("resize", mede); new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !vis) { vis = true; requestAnimationFrame(passo); } else vis = v; }).observe(el); addEventListener("astralprefs", () => vis && requestAnimationFrame(passo));
  }
  window.astralCenas = () => { const pouca = navigator.connection && navigator.connection.saveData; document.querySelectorAll(".cena").forEach(el => { if (!pouca && el.dataset.mapa) monta(el); if (!el._part) { el._part = true; particulas(el); } }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", astralCenas); else astralCenas();
})();
