/* Página inicial da Rede Astral. Links e endereços vêm do config.js; anúncios do anuncios.json; rankings do rankings.json; atualizações da Wiki. */
const CONFIG = Object.assign({ discord: "", loja: "", java: "ultra-07.bedhosting.com.br:30231", bedrock: "ultra-07.bedhosting.com.br", bedrockPorta: "30380" }, window.ASTRAL || {});
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const escH = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const parado = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.getAttribute("data-animacao") === "desligada";

$$("[data-cfg]").forEach(el => { if (CONFIG[el.dataset.cfg]) el.textContent = CONFIG[el.dataset.cfg]; });
$$("[data-link]").forEach(a => {
  const url = CONFIG[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } else { a.setAttribute("aria-disabled", "true"); a.removeAttribute("href"); }
});
$("#year").textContent = new Date().getFullYear();

/* ---------- copiar endereço e abrir no Minecraft ---------- */
function toast(msg) { const t = document.createElement("div"); t.className = "toast ed-ui"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
$$("[data-copia]").forEach(b => { const orig = b.textContent; b.addEventListener("click", () => {
  const k = b.dataset.copia, ok = () => { b.textContent = "Copiado"; toast(k === "bedrockPorta" ? "Porta copiada" : "Endereço copiado"); setTimeout(() => b.textContent = orig, 1600); };
  const manual = () => { const el = b.closest(".srv, .panel, .end")?.querySelector(`[data-cfg="${k}"]`); if (!el) return; const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Selecionado: segure e copie"); };
  try { navigator.clipboard.writeText(CONFIG[k]).then(ok, manual); } catch (e) { manual(); }
}); });
/* No celular e no Windows, "Abrir" chama o Minecraft com o servidor preenchido. Se o jogo não abrir em 1,5 s, mostra o passo a passo. */
$$('[data-abre="bedrock"]').forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); let saiu = false; const f = () => { saiu = true; }; addEventListener("blur", f, { once: true }); document.addEventListener("visibilitychange", f, { once: true });
  location.href = `minecraft://?addExternalServer=${encodeURIComponent("Rede Astral")}|${CONFIG.bedrock}:${CONFIG.bedrockPorta}`;
  setTimeout(() => { removeEventListener("blur", f); if (!saiu && !document.hidden && location.hash !== "#bedrock") location.hash = "#bedrock"; }, 1500);
}));

/* ---------- status ao vivo (api.mcsrvstat.us) ----------
   O Bedrock entra pelo Geyser, dentro do mesmo servidor do Java: o status dele segue o do Java. */
function setStatus(qual, state, text) { $$(`[data-st="${qual}"]`).forEach(el => { el.dataset.state = state; el.querySelector(":scope > span:last-child").textContent = text; }); }
async function javaStatus() {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 7000);
  try { const d = await (await fetch("https://api.mcsrvstat.us/3/" + CONFIG.java, { signal: ctrl.signal })).json(); return { online: !!d.online, n: d.players ? d.players.online : 0, max: d.players ? d.players.max : "?" }; }
  catch (e) { return null; } finally { clearTimeout(timer); }
}
window.showServerStatus = async mode => {
  const os2 = (s, t) => { setStatus("java", s, t); setStatus("bedrock", s, t); };
  if (mode === "manutencao") return os2("maint", "Em manutenção, volta em breve");
  if (mode === "offline") return os2("off", "Offline");
  os2("wait", "Verificando…"); const r = await javaStatus();
  if (r && r.online) { setStatus("java", "on", r.n ? `${r.n} jogando agora` : "Online"); setStatus("bedrock", "on", "Online, mesmo mundo do Java"); }
  else if (mode === "online") os2("on", "Online"); else if (r) os2("off", "Offline agora"); else os2("wait", "Status indisponível");
};
(async () => { let mode = "auto"; try { const r = await fetch("status.json?t=" + Date.now(), { cache: "no-store" }); if (r.ok) mode = String((await r.json()).modo || "auto").toLowerCase(); } catch (e) {} showServerStatus(mode); })();

/* ---------- menu do jogo ---------- */
const menuJogo = $("#menu-jogo");
$(".abre-menu").addEventListener("click", () => { if (document.body.classList.contains("ed-on")) { if (menuJogo.open) menuJogo.close(); else menuJogo.show(); } else menuJogo.showModal(); }); // editando, a janela abre sem travar a barra do editor
$(".mj-topo .mj-x").addEventListener("click", () => menuJogo.close());
menuJogo.addEventListener("click", e => { if (e.target === menuJogo || e.target.closest(".mj-grade a")) menuJogo.close(); });

/* ---------- abas de Como entrar ---------- */
const tabs = $$(".tab");
function selectTab(tab, focus) { tabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute("aria-controls")).hidden = !on; }); if (focus) tab.focus(); }
tabs.forEach((t, i) => { t.addEventListener("click", () => selectTab(t)); t.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") selectTab(tabs.at((i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length), true); }); });

/* ---------- páginas: Início e uma para cada <section class="block" id="..."> do <main> (inclusive as criadas no editor) ---------- */
const abas = () => $$("main > section.block[id]").map(s => s.id), casa = $(".casa");
let ultima = null;
function fromHash() {
  let h = decodeURIComponent(location.hash.slice(1)); const plat = { consoles: "tab-consoles", bedrock: "tab-bedrock", java: "tab-java" }[h];
  if (plat) { selectTab(document.getElementById(plat)); h = "como-entrar"; }
  const tab = abas().includes(h) ? h : ""; casa.hidden = !!tab;
  $$("main > section.block").forEach(s => { s.hidden = s.id !== tab; s.classList.add("tab-page"); });
  $$(".nav a[data-tab]").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const lk = tab ? $(`.mj-grade a[data-tab="${tab}"]`) || $(`.nav a[data-tab="${tab}"]`) : null, nome = lk ? lk.textContent.trim() : ""; document.title = nome ? nome + " · Rede Astral" : "Rede Astral";
  const alvo = !tab && h && h !== "inicio" ? document.getElementById(h) : null;
  if (alvo && casa.contains(alvo)) { if (ultima !== null && !ultima) return; requestAnimationFrame(() => alvo.scrollIntoView({ behavior: "instant" })); } else if (ultima !== null || tab) scrollTo({ top: 0, behavior: "instant" });
  ultima = tab; document.body.dataset.aba = tab; dispatchEvent(new Event("resize")); topo();
}
const barraTopo = $(".top"); function topo() { barraTopo.classList.toggle("cheio", scrollY > innerHeight * .35 || !!document.body.dataset.aba && scrollY > 140); }
addEventListener("scroll", topo, { passive: true }); fromHash(); addEventListener("hashchange", fromHash);
function ajustaMenu() { const b = $(".top .barra"), n = b && b.querySelector(":scope > .nav"), m = b && b.querySelector(".brand span"); if (!n || !m) return; document.documentElement.classList.remove("nav-cheia"); if (getComputedStyle(n).display !== "none" && (b.scrollWidth > b.clientWidth + 1 || m.getBoundingClientRect().right + 10 > n.getBoundingClientRect().left)) document.documentElement.classList.add("nav-cheia"); }
window.astralAjustaMenu = ajustaMenu; addEventListener("resize", ajustaMenu); addEventListener("load", ajustaMenu); if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustaMenu); ajustaMenu();

/* ---------- busca: leva o termo para a Wiki ---------- */
$("#home-search").addEventListener("submit", e => { e.preventDefault(); const v = $("#home-q").value.trim(); try { if (v) sessionStorage.setItem("wikiBusca", v); } catch (err) {} location.href = "wiki.html"; });

/* ---------- novidades: carrossel do anuncios.json ---------- */
(() => {
  const box = $("#anuncios"); if (!box) return; const trilho = $(".an-trilho", box), pontos = $("#anuncios-pontos"); let n = 0, i = 0, timer = null, seg = 7, pausa = false;
  function ir(k, foco) {
    if (!n) return; i = (k + n) % n; trilho.style.transform = `translateX(${-100 * i}%)`; [...pontos.children].forEach((p, j) => p.setAttribute("aria-current", j === i ? "true" : "false"));
    [...trilho.children].forEach((s, j) => { s.setAttribute("aria-hidden", j === i ? "false" : "true"); s.tabIndex = j === i ? 0 : -1; const v = $("video", s); if (v) { if (j === i && !document.hidden) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); } });
    if (foco) pontos.children[i].focus();
  }
  function auto() { clearInterval(timer); timer = null; if (n > 1 && !pausa && !parado() && !document.hidden) timer = setInterval(() => ir(i + 1), seg * 1000); }
  fetch("anuncios.json?t=" + Math.floor(Date.now() / 60000), { cache: "no-cache" }).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !Array.isArray(d.slides)) return; const hoje = new Date().toISOString().slice(0, 10);
    const lista = d.slides.filter(s => s && s.imagem && s.ativo !== false && !(s.ate && String(s.ate) < hoje)); if (!lista.length) return; seg = Math.max(3, Number(d.segundos) || 7); n = lista.length;
    trilho.innerHTML = lista.map((s, j) => {
      const cel = matchMedia("(max-width: 47.99rem)").matches, src = s.imagem_celular ? `<source media="(max-width: 47.99rem)" srcset="${escH(s.imagem_celular)}">` : ""; let img = `<picture>${src}<img src="${escH(s.imagem)}" alt="${s.texto ? "" : escH(s.titulo || "Anúncio")}" ${j ? 'loading="lazy"' : ""} decoding="async" draggable="false"></picture>`;
      const vid = cel && s.video_celular ? s.video_celular : s.video; if (vid && !parado()) { const capa = cel && s.imagem_celular ? s.imagem_celular : s.imagem; img = `<video src="${escH(vid)}" poster="${escH(capa)}" muted loop playsinline preload="${j ? "none" : "auto"}" aria-label="${escH(s.titulo || "Anúncio")}"></video>`; }
      const tx = s.texto ? `<div class="an-tx"><b>${escH(s.titulo || "")}</b><span>${escH(s.texto)}</span></div>` : "", at = `aria-roledescription="slide" aria-label="${j + 1} de ${n}: ${escH(s.titulo || "")}"`;
      return s.link ? `<a class="an-slide" href="${escH(s.link)}" ${at}>${img}${tx}</a>` : `<div class="an-slide" role="group" ${at}>${img}${tx}</div>`;
    }).join("");
    pontos.innerHTML = lista.map((s, j) => `<button class="an-ponto" type="button" aria-label="Novidade ${j + 1}"></button>`).join(""); [...pontos.children].forEach((p, j) => p.addEventListener("click", () => { ir(j); auto(); }));
    box.classList.toggle("um", n === 1); box.hidden = false; pontos.hidden = n < 2; ir(0); auto();
  }).catch(() => {});
  $(".an-ant", box).addEventListener("click", () => { ir(i - 1); auto(); }); $(".an-prox", box).addEventListener("click", () => { ir(i + 1); auto(); });
  const tecla = e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { ir(i + (e.key === "ArrowRight" ? 1 : -1), e.target.classList.contains("an-ponto")); auto(); } }; pontos.addEventListener("keydown", tecla); box.addEventListener("keydown", tecla);
  for (const [ev, v] of [["mouseenter", true], ["mouseleave", false], ["focusin", true], ["focusout", false]]) box.addEventListener(ev, () => { pausa = v; auto(); });
  document.addEventListener("visibilitychange", () => { auto(); if (n) ir(i); });
  let x0 = null, arrastou = false; trilho.addEventListener("pointerdown", e => { x0 = e.clientX; arrastou = false; });
  const solta = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 36 && n > 1) { arrastou = true; ir(i + (dx < 0 ? 1 : -1)); auto(); } }; trilho.addEventListener("pointerup", solta); trilho.addEventListener("pointercancel", solta);
  trilho.addEventListener("click", e => { if (arrastou) { e.preventDefault(); arrastou = false; } }, true); trilho.addEventListener("dragstart", e => e.preventDefault());
})();

/* ---------- atualizações: tudo vem de wiki/atualizacoes.md (edita pela Wiki e o site muda sozinho) ---------- */
(() => {
  const selo = $("#ult-update"), dlg = $("#upd-dlg"), lista = $("#upd-lista"), busca = $("#upd-busca"); if (!selo) return;
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inl = t => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  function bloco(md) {
    let h = "", lst = null; const fecha = () => { if (lst) { h += `</${lst}>`; lst = null; } };
    for (const raw of md.split("\n")) { const l = raw.trimEnd(); let m; if (!l.trim()) { fecha(); continue; }
      if ((m = /^#{3,6}\s+(.*)$/.exec(l))) { fecha(); h += `<h4>${inl(m[1])}</h4>`; continue; } if ((m = /^\s*[-•]\s+(.*)$/.exec(l))) { if (lst !== "ul") { fecha(); h += "<ul>"; lst = "ul"; } h += `<li>${inl(m[1])}</li>`; continue; }
      if ((m = /^\s*\d+[.)]\s+(.*)$/.exec(l))) { if (lst !== "ol") { fecha(); h += "<ol>"; lst = "ol"; } h += `<li>${inl(m[1])}</li>`; continue; } if ((m = /^>\s?(.*)$/.exec(l))) { fecha(); h += `<blockquote>${inl(m[1])}</blockquote>`; continue; } fecha(); h += `<p>${inl(l)}</p>`; }
    fecha(); return h;
  }
  let itens = [];
  const mostrar = q => { q = (q || "").trim().toLowerCase(); const vis = q ? itens.filter(x => x.txt.includes(q)) : itens; lista.innerHTML = vis.length ? vis.map(x => x.html).join("") : '<p class="upd-vazio">Nada encontrado.</p>'; lista.scrollTop = 0; };
  const abre = k => { busca.value = ""; mostrar(""); dlg.showModal(); if (k) requestAnimationFrame(() => { const a = lista.children[k]; if (a) lista.scrollTop = a.offsetTop - lista.offsetTop; }); };
  fetch("wiki/atualizacoes.md?t=" + Math.floor(Date.now() / 60000), { cache: "no-cache" }).then(r => r.ok ? r.text() : "").then(md => {
    const partes = (md || "").replace(/<!--[\s\S]*?-->/g, "").split(/^## /m).slice(1); if (!partes.length) return;
    itens = partes.map(p => { const nl = p.indexOf("\n"), tit = (nl < 0 ? p : p.slice(0, nl)).trim(), resto = nl < 0 ? "" : p.slice(nl + 1), dm = /^\s*\*(\d{2}\/\d{2}\/\d{4})\*\s*$/m.exec(resto), corpo = dm ? resto.replace(dm[0], "") : resto, [ver, ...nome] = tit.split(" — "), nm = nome.join(" — ");
      return { ver: nm ? ver : "", nome: (nm || tit).replace(/[*_`]/g, ""), data: dm ? dm[1] : "", html: `<article class="upd-item"><h3>${nm ? `<span class="ver">${inl(ver)}</span> ${inl(nm)}` : inl(tit)}</h3>${dm ? `<p class="upd-data">${dm[1]}</p>` : ""}${bloco(corpo)}</article>`, txt: (tit + " " + corpo).toLowerCase() }; });
    $(".ult-l", selo).innerHTML = itens.slice(0, 4).map((x, k) => `<li><button class="ult" type="button" data-k="${k}"><img src="img/ic/estrela-p.webp" alt="" width="34" height="34"><b>${escH(x.ver || "Atualização")}${x.data ? " · " + x.data.slice(0, 5) : ""}</b><span>${escH(x.nome)}</span></button></li>`).join("");
    $$(".ult", selo).forEach(b => b.addEventListener("click", () => abre(+b.dataset.k))); selo.hidden = false;
  }).catch(() => {});
  $("#ult-todas").addEventListener("click", e => { if (itens.length) { e.preventDefault(); abre(0); } }); $("#upd-fechar").addEventListener("click", () => dlg.close()); dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); busca.addEventListener("input", () => mostrar(busca.value));
})();

/* ---------- minigames: o filme de cada estande só toca enquanto está na tela ---------- */
(() => {
  const vs = $$(".est-v video"); if (!vs.length) return; const vis = new Set();
  const toca = v => { if (parado() || document.hidden || (navigator.connection && navigator.connection.saveData)) return; if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add("toca")).catch(() => {}); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { vis.add(e.target); toca(e.target); } else { vis.delete(e.target); e.target.pause(); } }), { rootMargin: "120px 0px", threshold: .05 }); vs.forEach(v => io.observe(v));
  document.addEventListener("visibilitychange", () => vis.forEach(v => document.hidden ? v.pause() : toca(v)));
  addEventListener("astralprefs", () => vs.forEach(v => { if (parado()) { v.pause(); v.classList.remove("toca"); } else if (vis.has(v)) toca(v); }));
})();
/* bonecos: com as animações desligadas entra a foto parada */
(() => { const ims = $$("img[data-parado]"); ims.forEach(i => i.dataset.vivo = i.getAttribute("src")); const f = () => ims.forEach(i => { const q = parado() ? i.dataset.parado : i.dataset.vivo; if (i.getAttribute("src") !== q) i.src = q; }); f(); addEventListener("astralprefs", f); })();

/* ---------- minas: quebrar o bloco e o elevador que desce com a página ---------- */
(() => {
  const som = null; $$(".bloco").forEach(b => {
    let g = 0, volta = null; const rx = $(".rx", b); b.addEventListener("click", () => {
      if (b.classList.contains("quebrou")) return; b.classList.remove("bate"); void b.offsetWidth; b.classList.add("bate"); clearTimeout(volta);
      if (g < 6) { rx.src = `img/min/racha${g}.webp`; rx.style.opacity = 1; g += 2; volta = setTimeout(() => { g = 0; rx.style.opacity = 0; }, 2500); return; }
      rx.style.opacity = 0; g = 0; b.classList.add("quebrou"); lascas(b); setTimeout(() => b.classList.remove("quebrou"), 1500);
    });
  });
  function lascas(b) {
    if (parado()) return; const im = $("img", b), c = document.createElement("canvas"); c.className = "ed-ui"; const S = 200; c.width = c.height = S; c.style.cssText = `position:absolute;left:50%;top:50%;width:${S}px;height:${S}px;translate:-50% -50%;pointer-events:none;image-rendering:pixelated`; b.appendChild(c); const x = c.getContext("2d"), P = Array.from({ length: 26 }, () => ({ x: S / 2 + (Math.random() - .5) * 44, y: S / 2 + (Math.random() - .5) * 44, vx: (Math.random() - .5) * 170, vy: -40 - Math.random() * 130, s: 5 + Math.random() * 6 | 0, u: 40 + Math.random() * 110 | 0, w: 30 + Math.random() * 120 | 0 }));
    let t0 = performance.now(), a = t0; const f = t => { const dt = Math.min(.04, (t - a) / 1000); a = t; const k = (t - t0) / 700; x.clearRect(0, 0, S, S); if (k >= 1) { c.remove(); return; } x.globalAlpha = 1 - k * k; for (const p of P) { p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; x.drawImage(im, p.u, p.w, 8, 8, p.x | 0, p.y | 0, p.s, p.s); } requestAnimationFrame(f); }; requestAnimationFrame(f);
  }
  const poco = $(".poco"), y = $("#elev-y"), elev = $(".elev"); if (!poco) return; const N = [70, 48, 12, -8, -20, -32, -44, -56, -63]; let vis = false, ant = "";
  const mede = () => { if (!vis) return; const r = poco.getBoundingClientRect(), e = elev.getBoundingClientRect(), b = r.height / (150 * .95), nivel = ((e.bottom - r.top) / b / .95 + 12 - 21) / 20 + 1; const k = Math.max(0, Math.min(7.999, nivel)), i = Math.floor(k), v = Math.round(N[i] + (N[i + 1] - N[i]) * (k - i)), t = nivel > 7.75 ? "Nether" : "Y " + String(v).replace("-", "−"); if (t !== ant) y.textContent = ant = t; };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; mede(); }).observe(poco); addEventListener("scroll", mede, { passive: true }); addEventListener("resize", mede);
})();
