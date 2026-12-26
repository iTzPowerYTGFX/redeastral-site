/* Rankings: o servidor manda o rankings.json a cada meia hora. Formato:
   { "atualizado": "...", "mes": {nome, fim, premios}, "anterior": {...}, "rankings": [ { id, titulo, grupo, formato: "tempo" (minutos) | "dinheiro" | "nivel" | "numero", descricao, limite, premios, mes: [{nome, valor}], jogadores: [{nome, valor}] } ] } */
(() => {
  const chips = document.querySelector(".rk-chips"), board = document.querySelector(".rk-board"), upd = document.querySelector(".rk-upd"); if (!chips || !board) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = n => Number(n).toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  function fmt(v, f) {
    v = Number(v) || 0;
    if (f === "tempo") { const d = Math.floor(v / 1440), h = Math.floor((v % 1440) / 60), m = Math.floor(v % 60); return d ? `${d} d ${h} h` : h ? `${h} h ${m} min` : `${m} min`; }
    if (f === "dinheiro") return "$ " + num(Math.floor(v)); if (f === "nivel") return "Nv. " + num(v); return num(v);
  }
  const ICONES = new Set(["mineracao", "lenhador", "escavacao", "agricultura", "pesca", "espadas", "machados", "desarmado", "arqueria", "armas-pesadas", "defesa", "acrobacia", "alquimia", "encantamento", "domesticacao", "forja", "culinaria", "forca", "vida", "regeneracao", "sorte", "sabedoria", "resistencia", "agilidade", "precisao", "pets"]);
  const chave = t => String(t || "").replace(/^hab-/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const iconeDe = r => { const n = [chave(r.id), chave(r.titulo)].find(x => ICONES.has(x)); return n ? `<img class="rk-ic" src="img/icones/${n}.svg" alt="" loading="lazy">` : ""; };
  let items = [], dados = null, modo = "mes"; try { modo = localStorage.getItem("astralRkModo") || "mes"; } catch (e) {}
  const modoBox = document.querySelector(".rk-modo"), tempoEl = document.querySelector(".rk-tempo"), antEl = document.querySelector(".rk-ant"), sub = document.querySelector(".rk-sub"), prBox = document.querySelector(".rk-premios");
  const temMes = () => dados && dados.mes && Array.isArray(dados.rankings) && dados.rankings.some(r => Array.isArray(r.mes));
  const mais = (v, f) => { if (f === "nivel") { const n = Math.floor(Number(v) || 0); return "+" + n + (n === 1 ? " nível" : " níveis"); } return "+" + fmt(v, f); };
  const cabeca = (nome, java, px) => { const ini = (nome.replace(/^[^A-Za-z0-9À-ú]+/, "")[0] || "?").toUpperCase(); return java && /^[A-Za-z0-9_]{3,16}$/.test(nome) ? `<img src="https://mc-heads.net/avatar/${encodeURIComponent(nome)}/${px}" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${esc(ini)}'))">` : esc(ini); };
  /* recompensas: cada colocação com os itens (ícone + texto). Itens separados por " | " no texto do prêmio. */
  function iconePr(t) {
    const n = String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); let f = null, tag = false;
    if (/vip\+/.test(n)) { f = "vipplus.png"; tag = true; } else if (/\bvip\b/.test(n)) { f = "vip.png"; tag = true; } else if (/^\$|\bdinheiro\b/.test(n)) f = "dinheiro.png"; else if (/chave.*rara|chave.*raro/.test(n)) f = "chave_rara.png"; else if (/chave.*incomum/.test(n)) f = "chave_incomum.png"; else if (/chave/.test(n)) f = "chave_normal.png";
    else if (/lucky/.test(n)) f = "lucky_" + (/lendario/.test(n) ? "lendario" : /epico/.test(n) ? "epico" : /raro/.test(n) ? "raro" : "tradicional") + ".png"; else if (/moedas? wh/.test(n)) f = "moeda_wh.png"; else if (/pet ?coins?|moedas? de pet/.test(n)) f = "moeda_pets.png"; else if (/boost/.test(n)) f = /x3/.test(n) ? "boost_x3_4h.png" : /x2/.test(n) ? "boost_x2_3h.png" : /50/.test(n) ? "boost_50_3h.png" : "boost_25_3h.png"; else if (/rosa/.test(n)) f = "rosa.png";
    return f ? `<span class="rk-pr-ic${tag ? " tag" : ""}"><img src="img/premios/${f}" alt=""></span>` : `<span class="rk-pr-ic vazio"></span>`;
  }
  const itensPr = t => `<ul class="rk-pr-itens">${String(t).split(/\s*\|\s*|\s+\+\s+/).filter(Boolean).map(x => `<li>${iconePr(x)}<span>${esc(x)}</span></li>`).join("")}</ul>`;
  const TROF = ["ouro", "prata", "bronze"];
  function painel(r, lista) {
    if (!prBox) return; if (!(dados && dados.mes && dados.mes.premios !== false)) { prBox.hidden = true; return; } prBox.hidden = false;
    const part = lista.find(t => typeof t === "string" && t.startsWith("P:")), col = lista.filter(t => !(typeof t === "string" && t.startsWith("P:"))), grupos = [];
    col.forEach((t, i) => { const g = grupos[grupos.length - 1]; if (t && g && g.t === t) g.ate = i + 1; else if (t) grupos.push({ de: i + 1, ate: i + 1, t }); }); // junta colocações seguidas com o mesmo prêmio (4º ao 10º)
    const cards = grupos.map(g => { const so = g.de === g.ate && g.de <= 3; return `<div class="rk-pr-card${so ? " p" + g.de : ""}">${so ? `<img class="rk-trof" src="img/seres/trofeu-${TROF[g.de - 1]}.webp" alt="" width="144" height="237" loading="lazy">` : ""}<p class="rk-pr-pos">${g.de === g.ate ? g.de + "º lugar" : g.de + "º ao " + g.ate + "º lugar"}</p>${itensPr(g.t)}</div>`; }).join("");
    prBox.innerHTML = `<h3 class="rk-pr-head">Recompensas<small>${esc(r.titulo || "")}${dados.mes.nome ? " · " + esc(dados.mes.nome) : ""}</small></h3>` + (cards || `<p class="rk-pr-vazio">${r.id === "eventos" ? "As recompensas dos eventos aparecem aqui quando o primeiro evento começar." : "Este ranking não dá prêmio neste mês."}</p>`)
      + (part ? `<div class="rk-pr-card part"><p class="rk-pr-pos">Participação</p><p class="rk-pr-nota">Para quem jogou pelo menos 1 hora no mês e não ganhou outro prêmio.</p>${itensPr(part.slice(2))}</div>` : "") + `<p class="rk-pr-nota">Os prêmios caem sozinhos na virada do mês: quem está online recebe na hora, quem está offline recebe ao entrar.</p>`;
  }
  let show = function (list, k) {
    const r = list[k]; chips.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", items[i].idxs.includes(k))); const it = items.find(x => x.idxs.includes(k));
    if (it && it.grupo) { sub.hidden = false; sub.innerHTML = it.idxs.map(i => `<button type="button" data-i="${i}" aria-selected="${i === k}" title="${esc(list[i].titulo)}">${iconeDe(list[i]) || '<span class="rk-ic-vazio"></span>'}<span>${esc(list[i].titulo)}</span></button>`).join(""); sub.querySelectorAll("button").forEach(b => b.addEventListener("click", () => show(list, +b.dataset.i))); it.last = k; } else sub.hidden = true;
    const doMes = modo === "mes" && temMes(), todosPr = dados && dados.mes && dados.mes.premios !== false && Array.isArray(r.premios) ? r.premios : [], premios = doMes ? todosPr.filter(t => !(typeof t === "string" && t.startsWith("P:"))) : []; painel(r, todosPr);
    const lista = (doMes ? r.mes : r.jogadores) || [], n = Math.min(Number(r.limite) || 10, Math.max(lista.length, premios.length)), rows = Array.from({ length: n }, (_, i) => lista[i] || null);
    const ant = doMes && dados.anterior && (dados.anterior.rankings || []).find(x => x.id === r.id); antEl.hidden = !ant; if (ant) antEl.innerHTML = `Vencedores de <b>${esc(dados.anterior.nome)}</b>: ` + ant.jogadores.slice(0, 3).map((p, i) => `${i + 1}º <b>${esc(p.nome)}</b>${p.premio ? " (" + esc(p.premio) + ")" : ""}`).join(" · ");
    const descr = doMes && r.id === "dinheiro" ? "No mês conta o dinheiro que você ganhou (vendas, empregos, quests, prêmios). Gastar não tira pontos. Dinheiro recebido de outros jogadores (/pay e transferências) não conta." : r.descricao;
    board.innerHTML = (r.grupo ? `<h3 class="rk-title">${iconeDe(r)}${esc(r.titulo)}</h3>` : "") + (descr ? `<p class="rk-desc">${esc(descr)}</p>` : "") + (rows.length ? rows.map((p, i) => {
      const cls = `rk-row${i < 3 ? " p" + (i + 1) : ""}${p ? "" : " vago"}`; if (!p) return `<div class="${cls}"><span class="rk-pos">${i + 1}º</span><span class="rk-head"></span><span class="rk-name">Ninguém ainda</span><span class="rk-val"></span></div>`;
      const nome = String(p.nome || "?"); return `<div class="${cls}"><span class="rk-pos">${i + 1}º</span><span class="rk-head">${cabeca(nome, r.cabecas !== false, 36)}</span><span class="rk-name">${esc(nome)}</span><span class="rk-val">${esc(doMes ? mais(p.valor, r.formato) : (p.texto || fmt(p.valor, r.formato)))}</span></div>`;
    }).join("") : `<p class="rk-empty">${r.vazio ? esc(r.vazio) : doMes ? "Ninguém subiu neste ranking ainda este mês." : "Ninguém neste ranking ainda."}</p>`);
    try { localStorage.setItem("astralRk", r.id || k); } catch (e) {}
  };
  const UN = ["dias", "horas", "min", "seg"], restam = fim => { const ms = fim - Date.now(); return ms > 0 ? { dias: Math.floor(ms / 864e5), horas: Math.floor(ms % 864e5 / 36e5), min: Math.floor(ms % 36e5 / 6e4), seg: Math.floor(ms % 6e4 / 1e3) } : null; };
  const caixas = () => UN.map(u => `<span><b data-u="${u}">0</b><small>${u}</small></span>`).join(""), poeTempo = (el, fim) => { const v = restam(fim); if (!v) return false; el.querySelectorAll("b[data-u]").forEach(b => { const t = String(v[b.dataset.u]).padStart(b.dataset.u === "dias" ? 1 : 2, "0"); if (b.textContent !== t) b.textContent = t; }); return true; };
  /* pódio da página inicial */
  function podio(d, list) {
    const ol = document.getElementById("podio"), ct = document.getElementById("conta"); if (!ol) return; const tem = r => (r.mes || []).filter(p => p && p.nome).length, r = list.find(x => x.id === "tempo" && tem(x) >= 3) || list.find(x => tem(x) >= 3) || list.find(x => (x.jogadores || []).length >= 3); if (!r) return;
    const doMes = tem(r) >= 3, L = (doMes ? r.mes : r.jogadores).slice(0, 3); ol.innerHTML = [1, 0, 2].map(i => { const p = L[i], nome = String(p.nome); return `<li class="pod p${i + 1}" value="${i + 1}"><img class="trof" src="img/seres/trofeu-${TROF[i]}.webp" alt="${i + 1}º lugar" width="144" height="237" loading="lazy"><span class="cb">${cabeca(nome, r.cabecas !== false, 72)}</span><b>${esc(nome)}</b><small>${esc(doMes ? mais(p.valor, r.formato) : fmt(p.valor, r.formato))}</small></li>`; }).join("");
    ol.setAttribute("aria-label", `Os três primeiros em ${r.titulo}`); ol.hidden = false; let t = document.getElementById("podio-t"); if (t) t.textContent = r.titulo; if (d.mes && d.mes.fim) { const fim = new Date(d.mes.fim).getTime(); ct.innerHTML = caixas(); ct.hidden = !poeTempo(ct, fim); setInterval(() => poeTempo(ct, fim), 1000); }
  }
  fetch("rankings.json?t=" + Math.floor(Date.now() / 60000), { cache: "no-cache" }).then(r => r.ok ? r.json() : null).then(d => {
    const list = d && Array.isArray(d.rankings) ? d.rankings.filter(r => r && r.titulo) : []; dados = d; if (list.length) podio(d, list);
    if (list.length && !list.some(r => r.id === "eventos")) list.push({ id: "eventos", titulo: "Eventos", formato: "numero", jogadores: [], mes: [], premios: [], vazio: "Nenhum evento ainda. Os rankings dos eventos do servidor vão aparecer aqui." });
    if (!list.length) { board.innerHTML = `<p class="rk-empty">Os rankings aparecem aqui assim que o servidor começar a enviar os dados.</p>`; return; }
    items = []; list.forEach((r, i) => { if (r.grupo) { let g = items.find(x => x.grupo === r.grupo); if (!g) items.push(g = { label: r.grupo, grupo: r.grupo, idxs: [] }); g.idxs.push(i); } else items.push({ label: r.titulo, idxs: [i] }); }); // mesmo "grupo" vira um botão só
    chips.innerHTML = items.map(it => `<button type="button" role="tab" aria-selected="false">${esc(it.label)}</button>`).join(""); chips.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => show(list, items[i].last ?? items[i].idxs[0])));
    let saved = null; try { saved = localStorage.getItem("astralRk"); } catch (e) {} let k = Math.max(0, list.findIndex(r => r.id === saved));
    if (temMes()) {
      modoBox.hidden = false; const fim = new Date(d.mes.fim).getTime(); const tick = () => { const cd = tempoEl.querySelector(".conta"); if (cd && !poeTempo(cd, fim)) cd.outerHTML = `<span>O mês acabou: os prêmios saem em instantes e o ranking zera.</span>`; };
      const marca = () => { modoBox.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.modo === modo)); tempoEl.hidden = modo !== "mes"; tempoEl.innerHTML = `<span>Ranking de <b>${esc(d.mes.nome || "")}</b>: conta só o que cada um subiu neste mês.${d.mes.premios !== false ? " Os prêmios caem sozinhos na virada." : ""}</span><span class="conta" aria-live="off">${caixas()}</span>`; tick(); };
      setInterval(tick, 1000); modoBox.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { modo = b.dataset.modo; try { localStorage.setItem("astralRkModo", modo); } catch (e) {} marca(); show(list, k); })); marca();
    } else modo = "total";
    const show0 = show; show = (l, i) => { k = i; show0(l, i); }; show(list, k);
    if (d.atualizado) { const t = new Date(d.atualizado); if (!isNaN(t)) upd.textContent = "Atualizado em " + t.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) + "."; }
  }).catch(() => { board.innerHTML = `<p class="rk-empty">Não deu para carregar os rankings agora. Tente de novo em alguns minutos.</p>`; });
})();
