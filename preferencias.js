/* =====================================================================
   PREFERÊNCIAS DO VISITANTE (botão de engrenagem no topo do site)
   Tema, tamanho do texto e animações. Fica salvo só no aparelho de quem escolheu.
   Também guarda o "Modo computador" do editor (para editar pelo celular vendo como no PC).
   ===================================================================== */
(() => {
  const KEY = "astralPrefs";
  const prefs = { tema: "escuro", texto: "normal", animacao: "ligada" };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const root = document.documentElement;
  const mqLight = matchMedia("(prefers-color-scheme: light)");
  const isLight = () => prefs.tema === "claro" || (prefs.tema === "auto" && mqLight.matches);

  function swapLogos() {
    document.querySelectorAll("img[data-logo]").forEach(img => {
      const want = isLight() ? "img/marca-escura.png" : "img/marca-clara.png";
      if (img.getAttribute("src") !== want) img.setAttribute("src", want);
    });
  }
  function apply() {
    root.setAttribute("data-theme", isLight() ? "light" : "dark");
    root.setAttribute("data-texto", prefs.texto);
    root.setAttribute("data-animacao", prefs.animacao);
    swapLogos();
    dispatchEvent(new Event("astralprefs"));
  }
  apply();
  mqLight.addEventListener && mqLight.addEventListener("change", () => { if (prefs.tema === "auto") apply(); });

  /* ---------- Modo computador (só para quem está no modo editor) ---------- */
  const VP_NORMAL = "width=device-width, initial-scale=1, viewport-fit=cover";
  const deskOn = () => { try { return localStorage.getItem("astralDesktop") === "1" && !!localStorage.getItem("astralGH"); } catch (e) { return false; } };
  function applyDesktop() {
    const m = document.querySelector('meta[name="viewport"]');
    if (m) m.setAttribute("content", deskOn() ? "width=1280, viewport-fit=cover" : VP_NORMAL);
    document.querySelectorAll("[data-desk-label]").forEach(b => { b.textContent = deskOn() ? "Modo celular" : "Modo computador"; });
  }
  window.astralDesktop = {
    isOn: deskOn,
    toggle() { try { localStorage.setItem("astralDesktop", deskOn() ? "0" : "1"); } catch (e) {} applyDesktop(); },
    refresh: applyDesktop
  };
  applyDesktop();

  /* ---------- botão e painel ---------- */
  const OPTS = [
    ["tema", "Tema", [["escuro", "Escuro"], ["claro", "Claro"], ["auto", "Automático"]]],
    ["texto", "Tamanho do texto", [["normal", "Normal"], ["grande", "Grande"]]],
    ["animacao", "Animações", [["ligada", "Ligadas"], ["desligada", "Desligadas"]]]
  ];
  /* "Área do editor" só aparece em aparelhos onde alguém já entrou como editor */
  function showEditorLinks() {
    let editor = false;
    try { editor = !!localStorage.getItem("astralGH") || localStorage.getItem("astralEditorDevice") === "1"; } catch (e) {}
    if (editor) document.querySelectorAll(".ed-link").forEach(el => { el.hidden = false; });
  }
  function buildUi() {
    swapLogos(); applyDesktop(); showEditorLinks();
    const barra = document.querySelector(".top .barra"), menu = document.getElementById("menu-jogo"), cel = matchMedia("(max-width: 47.99rem)");
    if (!barra || document.querySelector(".pref")) return;
    const style = document.createElement("style"); style.className = "ed-ui";
    style.textContent = `
    .pref { position: relative; flex: none; }
    .pref-btn { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-width: 46px; min-height: 46px; padding: 2px 6px 4px; border: 6px solid transparent; border-image: url(img/ui/placa.png) 18 fill / 6px stretch; image-rendering: pixelated; background: none; color: #efe4ff; font: 400 1.375rem/1 var(--f-t); cursor: pointer; }
    .pref-btn:hover, .pref-btn[aria-expanded="true"] { border-image-source: url(img/ui/placa_mouse.png); } .pref-btn span { display: none; }
    .pref-panel { position: absolute; right: 0; top: calc(100% + .6rem); width: min(20rem, calc(100vw - 32px)); padding: .6rem .8rem .9rem; border: 8px solid transparent; border-image: url(img/ui/dica.png) 24 fill / 8px stretch; image-rendering: pixelated; color: var(--texto); z-index: 50; display: grid; gap: .875rem; }
    .pref-h { margin: 0; font: 400 1.625rem/1 var(--f-t); color: var(--ouro); }
    .pref-g { display: grid; gap: .35rem; font: 700 .9375rem/1.3 var(--f-c); color: var(--texto-2); }
    .pref-g > div { display: flex; flex-wrap: wrap; gap: .375rem; }
    .pref-panel :is(.pref-g button, .pref-ed a, .pref-ed button) { flex: 1 1 auto; min-width: 0; display: block; min-height: 42px; padding: .2rem .4rem .35rem; border: 6px solid transparent; border-image: url(img/ui/placa.png) 18 fill / 6px stretch; image-rendering: pixelated; background: none; color: #ddd2ff; font: 400 1.1875rem/1.1 var(--f-t); text-align: center; text-decoration: none; cursor: pointer; }
    .pref-panel .pref-g button[aria-pressed="true"], .pref-panel .pref-ed :is(a, button):not(.sec) { border-image-source: url(img/ui/placa_on.png); color: #fff; }
    .pref-note { margin: 0; font: 600 .8125rem/1.3 var(--f-c); color: var(--texto-2); }
    .pref-foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
    .pref-key { flex: none; display: grid; place-items: center; width: 1.5rem; height: 1.5rem; padding: 0; border: 0; background: transparent; color: var(--texto-2); opacity: .35; cursor: pointer; }
    .pref-key:hover, .pref-key:focus-visible { opacity: .9; }
    .pref-ed { display: grid; gap: .375rem; padding-top: .75rem; border-top: 2px solid #45308c; font: 700 .9375rem/1.3 var(--f-c); color: var(--texto-2); }
    .pref-ed[hidden] { display: none; }
    .menu-jogo .pref-btn { width: 100%; } .menu-jogo .pref-btn span { display: inline; } .menu-jogo .pref { min-width: 0; } .menu-jogo .pref-panel { position: static; width: auto; min-width: 0; grid-template-columns: minmax(0, 1fr); margin-top: .5rem; }`;
    document.head.appendChild(style);
    const wrap = document.createElement("div");
    wrap.className = "pref ed-ui";
    wrap.innerHTML = `<button type="button" class="pref-btn" aria-expanded="false" aria-controls="pref-panel" aria-label="Configurações" title="Configurações">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span>Configurações</span>
      </button>
      <div class="pref-panel" id="pref-panel" role="dialog" aria-label="Configurações" hidden>
        <p class="pref-h">Configurações</p>
        ${OPTS.map(([k, label, vals]) => `<div class="pref-g" role="group" aria-label="${label}"><span>${label}</span><div>${vals.map(([v, t]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${prefs[k] === v}">${t}</button>`).join("")}</div></div>`).join("")}
        <div class="pref-foot"><p class="pref-note">Fica salvo só neste aparelho. A página inicial é sempre escura.</p><button type="button" class="pref-key" title="Modo editor" aria-label="Modo editor"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2M16 7l3 3M18.5 4.5l2 2"/></svg></button></div>
        <div class="pref-ed" hidden></div>
      </div>`;
    const poe = () => { if (cel.matches && menu) menu.appendChild(wrap); else barra.insertBefore(wrap, barra.querySelector(".abre-menu") || barra.lastElementChild); };
    poe(); cel.addEventListener && cel.addEventListener("change", poe);
    const btn = wrap.querySelector(".pref-btn"), panel = wrap.querySelector(".pref-panel");
    /* Modo editor: só aparece em aparelhos de editor (ou depois de tocar 5 vezes em "Configurações") */
    const edBox = panel.querySelector(".pref-ed");
    let liberado = false;
    try { liberado = sessionStorage.getItem("astralEdLib") === "1"; } catch (e) {}
    function montarEditor() {
      let logado = false, aparelho = false;
      try { logado = !!localStorage.getItem("astralGH"); aparelho = logado || localStorage.getItem("astralEditorDevice") === "1"; } catch (e) {}
      edBox.hidden = !(aparelho || liberado);
      if (edBox.hidden) return;
      const naWiki = /wiki\.html$/i.test(location.pathname);
      if (!logado) edBox.innerHTML = `<span>Modo editor</span><a href="${naWiki ? "#modo-editor" : "wiki.html#modo-editor"}">Entrar no modo editor</a>`;
      else if (naWiki) edBox.innerHTML = `<span>Modo editor: <b>ligado</b> neste aparelho</span><button type="button" data-ed-start>Editar esta página</button><a class="sec" href="index.html">Editar a página inicial</a>`;
      else edBox.innerHTML = `<span>Modo editor: <b>ligado</b> neste aparelho</span><button type="button" data-ed-start>Editar esta página</button><a class="sec" href="wiki.html#modo-editor">Editar a Wiki</a>`;
    }
    let toques = 0, toqueT = 0;
    panel.querySelector(".pref-h").addEventListener("click", () => {
      const agora = Date.now(); toques = agora - toqueT < 1500 ? toques + 1 : 1; toqueT = agora;
      if (toques >= 5 && !liberado) { liberado = true; try { sessionStorage.setItem("astralEdLib", "1"); } catch (e) {} montarEditor(); }
    });
    panel.querySelector(".pref-key").addEventListener("click", () => {
      liberado = true; try { sessionStorage.setItem("astralEdLib", "1"); } catch (e) {}
      montarEditor(); const a = edBox.querySelector("a, button"); if (a) a.focus();
    });
    edBox.addEventListener("click", e => {
      if (!e.target.closest("[data-ed-start]")) return;
      open(false); if (menu && menu.open) menu.close();
      const st = document.getElementById("ed-start");
      if (st) { st.click(); st.scrollIntoView({ block: "nearest" }); }
      else location.reload(); // a barra do editor ainda está carregando
    });
    const open = on => { if (on) montarEditor(); panel.hidden = !on; btn.setAttribute("aria-expanded", on); };
    btn.addEventListener("click", e => { e.stopPropagation(); open(panel.hidden); });
    panel.addEventListener("click", e => {
      e.stopPropagation();
      const b = e.target.closest("button[data-k]"); if (!b) return;
      prefs[b.dataset.k] = b.dataset.v;
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (err) {}
      panel.querySelectorAll(`button[data-k="${b.dataset.k}"]`).forEach(x => x.setAttribute("aria-pressed", x === b));
      apply();
    });
    document.addEventListener("click", () => open(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildUi); else buildUi();
})();
