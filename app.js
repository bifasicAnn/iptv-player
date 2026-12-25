/* IPTV Player — listas públicas (iptv-org), reprodução via HLS.js */

const PLAYLISTS = {
  tvpublica:   "data:text/plain;charset=utf-8,%23EXTM3U%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F91%2FTvBrasil2023.png%2F960px-TvBrasil2023.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CTV%20Brasil%20(EBC)%0Ahttps%3A%2F%2Ftvbrasil-stream.ebc.com.br%2Findex.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2FSdou1Ab.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CTV%20C%C3%A2mara%0Ahttps%3A%2F%2Fstream3.camara.gov.br%2Ftv1%2Fmanifest.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2Fduy6waL.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CTV%20Senado%0Ahttp%3A%2F%2F170.83.16.50%2FTV_SENADO%2Findex.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2FrOQKiMO.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CTV%20Justi%C3%A7a%0Ahttp%3A%2F%2F170.83.16.50%2FTV_JUSTICA%2Findex.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.ibb.co%2FHDv0ZPZ1%2Fquadrada-3-pequeno-1723832301.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CTV%20Cultura%0Ahttps%3A%2F%2Ffpa-gateway.tvcultura.com.br%3A8181%2Fmemfs%2F606caef0-a290-413d-9f1f-8fcdb3a73831.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2FMu8O6CV.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CSescTV%0Ahttp%3A%2F%2F186.219.52.187%2Fsesc_tv%2Findex.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2FMtQWAHv.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CRede%20Minas%0Ahttps%3A%2F%2F8hzcavccys.zoeweb.tv%2Fredeminas%2Fngrp%3Aredeminas_all%2Fplaylist.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fi.imgur.com%2FLgynEBC.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CCanal%20Futura%0Ahttp%3A%2F%2F170.83.16.50%2FFUTURA%2Findex.m3u8%0A%23EXTINF%3A-1%20tvg-logo%3D%22https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fe5%2FNASA_logo.svg%2F240px-NASA_logo.svg.png%22%20group-title%3D%22TV%20P%C3%BAblica%22%2CNASA%20TV%0Ahttps%3A%2F%2Fntv2.akamaized.net%2Fhls%2Flive%2F2013923%2FNASA-NTV2-HLS%2Fmaster.m3u8%0A",
  abertos:     "https://raw.githubusercontent.com/iptv-com/iptv/main/lists/brazil.m3u",
  br:          "https://iptv-org.github.io/iptv/countries/br.m3u",
  pt:          "https://iptv-org.github.io/iptv/countries/pt.m3u",
  por:         "https://iptv-org.github.io/iptv/languages/por.m3u",
  news:        "https://iptv-org.github.io/iptv/categories/news.m3u",
  kids:        "https://iptv-org.github.io/iptv/categories/kids.m3u",
  documentary: "https://iptv-org.github.io/iptv/categories/documentary.m3u",
  sports:      "https://iptv-org.github.io/iptv/categories/sports.m3u",
  movies:      "https://iptv-org.github.io/iptv/categories/movies.m3u",
  all:         "https://iptv-org.github.io/iptv/index.m3u",
  tc_arg:      "https://telechancho.github.io/telechancho-iptv/telechancho-infinity.m3u",
  m3ucl_ar:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/ar.m3u",
  m3ucl_bo:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/bo.m3u",
  m3ucl_br:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/br.m3u",
  m3ucl_cl:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/cl.m3u",
  m3ucl_co:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/co.m3u",
  m3ucl_ec:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/ec.m3u",
  m3ucl_es:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/es.m3u",
  m3ucl_mx:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/mx.m3u",
  m3ucl_py:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/py.m3u",
  m3ucl_pe:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/pe.m3u",
  m3ucl_do:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/do.m3u",
  m3ucl_ve:    "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/ve.m3u",
  m3ucl_mus:   "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/musica.m3u",
  m3ucl_rel:   "https://raw.githubusercontent.com/bifasicAnn/iptv-player/main/lists/religiosos.m3u",
  spa:         "https://iptv-org.github.io/iptv/languages/spa.m3u",
  tdt_tv:      "https://www.tdtchannels.com/lists/tv.m3u8",
  tdt_radio:   "https://www.tdtchannels.com/lists/radio.m3u8",
};

const $ = (id) => document.getElementById(id);

const els = {
  searchInput: $("searchInput"),
  chips: $("chips"),
  channelGrid: $("channelGrid"),
  gridTitle: $("gridTitle"),
  countInfo: $("countInfo"),
  heroCard: $("heroCard"),
  heroArt: $("heroArt"),
  heroName: $("heroName"),
  heroMeta: $("heroMeta"),
  heroCount: $("heroCount"),
  heroPlay: $("heroPlay"),
  miniLogo: $("miniLogo"),
  miniTxt: $("miniTxt"),
  video: $("video"),
  nowName: $("nowName"),
  nowLogo: $("nowLogo"),
  nowTitle: $("nowTitle"),
  nowCat: $("nowCat"),
  nowMain: $("nowMain"),
  nowFav: $("nowFav"),
  favList: $("favList"),
  favCount: $("favCount"),
  toast: $("toast"),
  playlistSelect: $("playlistSelect"),
  urlInput: $("urlInput"),
  loadBtn: $("loadBtn"),
  urlInputLists: $("urlInputLists"),
  loadBtnLists: $("loadBtnLists"),
  avatar: $("avatar"),
  presetChips: $("presetChips"),
};

/* ---------- estado ---------- */
let channels = [];
let currentGroup = "__all__";
let currentCountry = null;   // código de país selecionado no filtro (ex.: "BR")
let filterMode = "cat";      // aba do menu de filtro: "cat" | "pais"
let favOnly = false;
let favs = loadFavs();
let playing = null;   // canal em exibição
let heroChannel = null;
let hls = null;
let toastTimer = null;

/* ---------- favoritos ---------- */
function loadFavs() { try { return new Set(JSON.parse(localStorage.getItem("iptv_favs") || "[]")); } catch { return new Set(); } }
function saveFavs() { localStorage.setItem("iptv_favs", JSON.stringify([...favs])); }
const favKey = (c) => c.name + "|" + c.url;
const isFav = (c) => favs.has(favKey(c));

/* ---------- parser M3U ---------- */
function parseM3U(text) {
  const out = [];
  let pending = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#EXTINF")) {
      const name = line.slice(line.lastIndexOf(",") + 1).trim();
      const logo = line.match(/tvg-logo="([^"]*)"/)?.[1] || "";
      const group = line.match(/group-title="([^"]*)"/)?.[1] || "Sem categoria";
      // país: código no tvg-id ("Canal.br@SD") ou sufixo do nome ("Band | BR")
      const ccId = line.match(/tvg-id="[^"]*?\.([a-z]{2})@/i)?.[1];
      const ccName = name.match(/\|\s*([A-Z]{2})\s*$/)?.[1];
      const country = (ccId || ccName || "").toUpperCase();
      pending = { name: name || "Canal", logo, group, country, url: "" };
    } else if (line.startsWith("#")) {
      /* outras diretivas ignoradas */
    } else if (pending) {
      pending.url = line;
      out.push(pending);
      pending = null;
    }
  }
  return out;
}

/* ---------- carregar por texto (arquivo local ou URL) ---------- */
function loadFromText(text, label) {
  channels = parseM3U(text);
  if (!channels.length) { toast("❌ Nenhum canal na lista."); return false; }
  currentGroup = "__all__";
  currentCountry = null;
  favOnly = false;
  els.searchInput.value = "";
  els.avatar.textContent = (label || "TV").replace(/^[^\w]+(?=\w)/, "").trim().charAt(0).toUpperCase() || "TV";
  renderAll();
  toast(`✅ ${channels.length} canais carregados — ${label || "lista"}`);
  return true;
}

/* ---------- carregar lista (com fallback de proxy CORS) ---------- */
async function fetchPlaylistText(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const text = await res.text();
  if (!text.includes("#EXTINF")) throw new Error("Arquivo não parece uma lista M3U.");
  return text;
}

async function loadPlaylist(url, label) {
  channels = [];
  renderAll();
  toast("⏳ Carregando lista…");
  let text = null;
  try {
    text = await fetchPlaylistText(url);
  } catch (err) {
    // fallback: proxy CORS para fontes que bloqueiam o navegador (ex.: m3u.cl)
    try {
      text = await fetchPlaylistText("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));
      toast("⚠️ Lista carregada via proxy (a fonte bloqueia acesso direto).");
    } catch (err2) {
      toast(`❌ Erro: ${err.message}. Se for problema de rede ou CORS, tente outra lista.`);
      return;
    }
  }
  if (!text.includes("#EXTINF")) {
    toast("❌ Nenhum canal na lista.");
    return;
  }
  channels = parseM3U(text);
  if (!channels.length) { toast("❌ Nenhum canal na lista."); return; }
  // lembra da última lista usada para restaurar ao reabrir o app (só para URLs)
  localStorage.setItem("iptv_last", JSON.stringify({ url, label: label || "lista" }));
  loadFromText(text, label);
}

function renderAll() {
  renderChips();
  renderGrid();
  renderSide();
}

/* ---------- filtro ---------- */
function visible() {
  const q = els.searchInput.value.trim().toLowerCase();
  return channels.filter((c) => {
    if (favOnly && !isFav(c)) return false;
    if (currentGroup !== "__all__" && c.group !== currentGroup) return false;
    if (currentCountry && c.country !== currentCountry) return false;
    if (q && !c.name.toLowerCase().includes(q)) return false;
    return true;
  });
}

/* ---------- chips de categoria ---------- */
function renderChips() {
  const counts = new Map();
  for (const c of channels) counts.set(c.group, (counts.get(c.group) || 0) + 1);
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  els.chips.innerHTML = "";
  const mk = (label, key) => {
    const b = document.createElement("button");
    b.className = "chip" + (!favOnly && key === currentGroup ? " active" : "");
    b.textContent = label;
    b.onclick = () => {
      favOnly = false;
      currentGroup = key;
      renderChips();
      renderGrid();
    };
    return b;
  };
  els.chips.appendChild(mk("Todos", "__all__"));
  for (const [g] of groups.slice(0, 12)) els.chips.appendChild(mk(g, g));
}

/* ---------- grade de canais ---------- */
function renderGrid() {
  const list = visible();
  if (favOnly) {
    els.gridTitle.innerHTML = "<b>Favoritos</b>";
  } else if (currentCountry) {
    els.gridTitle.innerHTML = `<b>Canais</b> · ${flag(currentCountry)} ${countryName(currentCountry)}`;
  } else if (currentGroup === "__all__") {
    els.gridTitle.innerHTML = "<b>Todos</b> os canais";
  } else {
    els.gridTitle.innerHTML = escapeHtml(currentGroup);
  }
  els.countInfo.textContent = channels.length
    ? `mostrando ${list.length} de ${channels.length} canais`
    : "";
  const fBtn = $("filterBtn");
  if (fBtn) fBtn.classList.toggle("hasFilter",
    (currentGroup !== "__all__" && !favOnly) || !!currentCountry || favOnly);

  els.channelGrid.innerHTML = "";
  if (!list.length) {
    els.channelGrid.innerHTML = `<div class="empty">Nenhum canal encontrado.<br>Escolha uma lista nas pílulas "Mundo" ao lado, ou na aba Listas.</div>`;
    renderHero();
    return;
  }

  const frag = document.createDocumentFragment();
  for (const c of list.slice(0, 100)) frag.appendChild(card(c));
  els.channelGrid.appendChild(frag);
  renderHero();
}

function card(c) {
  const el = document.createElement("div");
  el.className = "chCard" + (playing && playing.url === c.url ? " playing" : "");

  if (c.logo && /^https?:\/\//.test(c.logo)) {
    const img = document.createElement("img");
    img.className = "chLogo";
    img.loading = "lazy";
    img.src = c.logo;
    img.onerror = () => img.replaceWith(letter(c));
    el.appendChild(img);
  } else {
    el.appendChild(letter(c));
  }

  const body = document.createElement("div");
  body.className = "chBody";
  const nm = document.createElement("div");
  nm.className = "chName";
  nm.textContent = c.name;
  const cat = document.createElement("div");
  cat.className = "chCat";
  cat.textContent = c.group + (c.country ? " · " + c.country : "");
  body.append(nm, cat);
  el.appendChild(body);

  const right = document.createElement("div");
  right.className = "chRight";
  const on = document.createElement("span");
  on.className = "onBadge";
  on.textContent = "ON";
  right.appendChild(on);
  const star = document.createElement("button");
  star.className = "favMini" + (isFav(c) ? " on" : "");
  star.textContent = isFav(c) ? "★" : "☆";
  star.onclick = (e) => { e.stopPropagation(); toggleFav(c); };
  right.appendChild(star);
  el.appendChild(right);

  el.title = c.name + " — " + c.group;
  el.onclick = () => openPlayer(c);
  return el;
}

function letter(c) {
  const d = document.createElement("div");
  d.className = "chLogo letter";
  d.textContent = (c.name || "?").trim().charAt(0).toUpperCase();
  return d;
}

/* ---------- hero ---------- */
function renderHero() {
  const featured = playing || visible()[0];
  heroChannel = featured || null;
  if (!featured) {
    els.heroName.textContent = "Nenhum canal disponível";
    els.heroMeta.textContent = "carregue uma lista";
    els.heroCount.textContent = "0 canais";
    els.miniTxt.textContent = "escolha uma lista ao lado";
    return;
  }
  els.heroName.textContent = featured.name;
  els.heroMeta.textContent = featured.group + " · canal em destaque";
  els.heroCount.textContent = `${channels.length} canais`;
  els.miniTxt.textContent = "toque para abrir o player";
  els.miniLogo.textContent = "▶";
  els.heroArt.innerHTML = "";
  if (featured.logo && /^https?:\/\//.test(featured.logo)) {
    const img = document.createElement("img");
    img.src = featured.logo;
    img.onerror = () => { img.remove(); els.heroArt.appendChild(mkHeroSpan()); };
    els.heroArt.appendChild(img);
  } else {
    els.heroArt.appendChild(mkHeroSpan());
  }
  renderMini();
}

function mkHeroSpan() {
  const s = document.createElement("span");
  s.textContent = "▶";
  return s;
}

function renderMini() {
  const c = playing || heroChannel;
  els.miniLogo.innerHTML = "";
  if (c && c.logo && /^https?:\/\//.test(c.logo)) {
    const img = document.createElement("img");
    img.src = c.logo;
    img.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:50%;background:#fff";
    img.onerror = () => { img.remove(); els.miniLogo.textContent = "▶"; };
    els.miniLogo.appendChild(img);
  } else {
    els.miniLogo.textContent = "▶";
  }
}

/* ---------- painel lateral ---------- */
function renderSide() {
  // tocando agora
  const c = playing;
  if (c) {
    els.nowTitle.textContent = c.name;
    els.nowCat.textContent = c.group;
    els.nowLogo.innerHTML = "";
    if (c.logo && /^https?:\/\//.test(c.logo)) {
      const img = document.createElement("img");
      img.src = c.logo;
      img.onerror = () => { img.remove(); els.nowLogo.textContent = "▶"; };
      els.nowLogo.appendChild(img);
    } else {
      els.nowLogo.textContent = "▶";
    }
  } else {
    els.nowTitle.textContent = "Nada tocando ainda";
    els.nowCat.textContent = "escolha um canal";
    els.nowLogo.textContent = "▶";
  }
  els.nowFav.textContent = c && isFav(c) ? "★" : "☆";
  els.nowFav.classList.toggle("on", !!(c && isFav(c)));

  // favoritos
  els.favCount.textContent = favs.size;
  els.favList.innerHTML = "";
  const favArr = channels.filter(isFav).slice(0, 6);
  if (!favArr.length) {
    els.favList.innerHTML = `<div class="favEmpty">Toque na ☆ para salvar seus canais preferidos.</div>`;
    return;
  }
  for (const f of favArr) {
    const row = document.createElement("button");
    row.className = "favRow";
    const logo = document.createElement(f.logo && /^https?:\/\//.test(f.logo) ? "img" : "div");
    logo.className = "favRowLogo" + (logo.tagName === "DIV" ? " letter" : "");
    if (logo.tagName === "IMG") {
      logo.src = f.logo;
      logo.loading = "lazy";
      logo.onerror = () => logo.replaceWith(letterMini(f));
    } else {
      logo.textContent = f.name.charAt(0).toUpperCase();
    }
    const nm = document.createElement("span");
    nm.className = "favRowName";
    nm.textContent = f.name;
    const go = document.createElement("span");
    go.className = "favRowGo";
    go.textContent = "ver ▸";
    row.append(logo, nm, go);
    row.onclick = () => openPlayer(f);
    els.favList.appendChild(row);
  }
}

function letterMini(c) {
  const d = document.createElement("div");
  d.className = "favRowLogo letter";
  d.textContent = (c.name || "?").trim().charAt(0).toUpperCase();
  return d;
}

/* ---------- player ---------- */
function openPlayer(c) {
  playing = c;
  switchTab("player");
  els.nowName.textContent = c.name;
  renderSide();
  renderGrid();

  const isHls = /\.m3u8(\?|$)/i.test(c.url);
  if (window.Hls && Hls.isSupported() && isHls) {
    if (hls) hls.destroy();
    hls = new Hls({ manifestLoadingTimeOut: 15000 });
    hls.loadSource(c.url);
    hls.attachMedia(els.video);
    hls.on(Hls.Events.ERROR, (_e, data) => {
      if (data.fatal) toast(`⚠️ ${escapeHtml(c.name)} está offline ou bloqueado. Tente outro canal.`);
    });
  } else {
    els.video.src = c.url; // .mp4/.mkv ou HLS nativo (Safari/iOS)
  }
  els.video.play().catch(() => {});
}

function toggleFav(c) {
  isFav(c) ? favs.delete(favKey(c)) : favs.add(favKey(c));
  saveFavs();
  renderSide();
  renderGrid();
}

/* ---------- abas / navegação ---------- */
function switchTab(name) {
  for (const t of ["home", "player", "lists"]) {
    $("tab-" + t).hidden = t !== name;
  }
  document.querySelectorAll(".pill[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === name);
  });
  const homeTab = $("tab-home");
  if (!homeTab.hidden) homeTab.scrollIntoView({ block: "start" });
}

document.querySelectorAll(".pill[data-tab]").forEach((b) => {
  b.addEventListener("click", () => {
    if (b.dataset.tab !== "player") try { els.video.pause(); } catch {}
    if (b.dataset.tab === "home") { favOnly = false; renderGrid(); }
    switchTab(b.dataset.tab);
  });
});

$("favNav").addEventListener("click", () => {
  try { els.video.pause(); } catch {}
  favOnly = !favOnly;
  currentGroup = "__all__";
  $("favNav").classList.toggle("active", favOnly);
  document.querySelectorAll(".pill[data-tab]").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === "home" && favOnly));
  switchTab("home");
  renderGrid();
});

/* ---------- helpers de país ---------- */
const COUNTRY_NAMES = {
  ar: "Argentina", bo: "Bolívia", br: "Brasil", cl: "Chile", co: "Colômbia",
  ec: "Equador", es: "Espanha", mx: "México", py: "Paraguai", pe: "Peru",
  do: "Rep. Dominicana", ve: "Venezuela", pt: "Portugal", us: "EUA",
  gb: "Reino Unido", uy: "Uruguai", cr: "Costa Rica", cu: "Cuba",
  sv: "El Salvador", gt: "Guatemala", hn: "Honduras", ni: "Nicarágua",
  pa: "Panamá", pr: "Porto Rico", fr: "França", de: "Alemanha",
  it: "Itália", ru: "Rússia", tr: "Turquia", ro: "Romênia",
};
function countryName(code) { return COUNTRY_NAMES[code.toLowerCase()] || code; }
function flag(code) {
  return code.length === 2
    ? String.fromCodePoint(...[...code.toLowerCase()].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 97))
    : "🏳️";
}

/* ---------- listas salvas com nome ---------- */
const saveKey = (s) => s.url || ("file:" + s.name);

function getSaved() {
  try { return JSON.parse(localStorage.getItem("iptv_saved") || "[]"); } catch { return []; }
}

function saveEntry(name, url, text) {
  const key = url || ("file:" + name);
  const arr = getSaved().filter((s) => saveKey(s) !== key);
  arr.unshift(url ? { name: name || "Minha lista", url } : { name: name || "Minha lista", text });
  try {
    localStorage.setItem("iptv_saved", JSON.stringify(arr.slice(0, 30)));
    renderSaved();
  } catch {
    toast("❌ Armazenamento do aparelho cheio — a lista é grande demais para salvar.");
  }
}

function removeSaved(key) {
  localStorage.setItem("iptv_saved", JSON.stringify(getSaved().filter((s) => saveKey(s) !== key)));
  renderSaved();
}

function renderSaved() {
  const arr = getSaved();
  $("savedCount").textContent = arr.length;
  const box = $("savedList");
  box.innerHTML = "";
  if (!arr.length) {
    box.innerHTML = `<div class="favEmpty">Nenhuma lista salva ainda. Use "💾 Carregar e salvar" ou o botão de arquivo acima.</div>`;
    return;
  }
  for (const s of arr) {
    const row = document.createElement("div");
    row.className = "savedRow";
    row.title = "Carregar " + s.name;

    const body = document.createElement("div");
    body.className = "savedBody";
    const nm = document.createElement("div");
    nm.className = "savedName";
    nm.textContent = s.name;
    const ur = document.createElement("div");
    ur.className = "savedUrl";
    ur.textContent = s.url || "arquivo salvo no aparelho";
    body.append(nm, ur);

    const del = document.createElement("button");
    del.className = "savedDel";
    del.textContent = "🗑";
    del.title = "Excluir lista";
    del.onclick = (e) => { e.stopPropagation(); removeSaved(saveKey(s)); };

    row.append(body, del);
    row.onclick = () => {
      if (s.url) loadPlaylist(s.url, s.name);
      else loadFromText(s.text, s.name);
      switchTab("home");
    };
    box.appendChild(row);
  }
}

/* ---------- menu de filtro ---------- */
function openFilter() {
  els.filterSearch.value = "";
  setFilterMode(filterMode);
  els.filterOverlay.hidden = false;
}
function closeFilter() { els.filterOverlay.hidden = true; }

function setFilterMode(mode) {
  filterMode = mode;
  document.querySelectorAll(".modeBtn").forEach((b) =>
    b.classList.toggle("active", b.dataset.mode === mode));
  renderFilterList(els.filterSearch.value.trim().toLowerCase());
}

function renderFilterList(q) {
  const counts = new Map();
  const by = filterMode === "pais" ? (c) => c.country : (c) => c.group;

  for (const c of channels) {
    const key = by(c) || (filterMode === "pais" ? "" : "Sem categoria");
    if (filterMode === "pais" && !key) continue; // sem país identificado: fora da lista
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  const entries = [...counts.entries()];
  const sorted = filterMode === "pais"
    ? entries.sort((a, b) => a[0].localeCompare(b[0]))
    : entries.sort((a, b) => a[0].localeCompare(b[0]));

  const list = sorted.filter(([k]) => !q || k.toLowerCase().includes(q));

  els.filterList.innerHTML = "";
  if (!list.length) {
    els.filterList.innerHTML = `<div class="filterEmpty">Nenhuma ${filterMode === "pais" ? "país" : "categoria"} encontrada.</div>`;
    return;
  }

  const mkRow = (label, key, count) => {
    const active = !favOnly && (key === "__all__"
      ? (filterMode === "pais" ? !currentCountry : currentGroup === "__all__")
      : (filterMode === "pais" ? currentCountry === key : currentGroup === key));
    const b = document.createElement("button");
    b.className = "filterRow" + (active ? " active" : "");
    b.innerHTML = `<span></span><span class="n">${count}</span>`;
    b.firstChild.textContent = label;
    b.onclick = () => {
      favOnly = false;
      $("favNav").classList.remove("active");
      if (filterMode === "pais") {
        currentCountry = key;
        currentGroup = "__all__";
      } else {
        currentGroup = key;
        currentCountry = null;
      }
      closeFilter();
      renderChips();
      renderGrid();
    };
    els.filterList.appendChild(b);
  };

  mkRow("Todos os canais", "__all__", channels.length);
  for (const [k, n] of list) {
    mkRow(filterMode === "pais" ? `${flag(k)} ${countryName(k)} (${k})` : k, k, n);
  }
}

/* ---------- toast ---------- */
function toast(html) {
  els.toast.textContent = "";
  els.toast.innerHTML = html;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.hidden = true; }, 6000);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
}

/* ---------- eventos ---------- */
els.searchInput.oninput = renderGrid;

els.heroCard.onclick = () => heroChannel ? openPlayer(heroChannel) : null;
els.heroPlay.onclick = (e) => { e.stopPropagation(); heroChannel ? openPlayer(heroChannel) : null; };
els.nowFav.onclick = () => playing && toggleFav(playing);

els.loadBtn.onclick = () => {
  const url = els.urlInput.value.trim();
  if (!url) { toast("Cole primeiro o endereço da lista (.m3u) 😉"); return; }
  loadPlaylist(url, "lista personalizada");
  switchTab("home");
};

els.loadBtnLists.onclick = () => {
  const url = els.urlInputLists.value.trim();
  if (url) {
    loadPlaylist(url, "lista personalizada");
    switchTab("home");
  } else {
    const sel = els.playlistSelect.selectedOptions[0];
    loadPlaylist(PLAYLISTS[els.playlistSelect.value] || PLAYLISTS.br, sel.textContent);
    switchTab("home");
  }
};

$("loadBtnSave").onclick = () => {
  const url = els.urlInputLists.value.trim();
  if (!url) { toast("Cole primeiro a URL da lista (.m3u) 😉"); return; }
  const name = $("listName").value.trim() || "Minha lista";
  saveEntry(name, url);
  $("listName").value = "";
  loadPlaylist(url, name);
  switchTab("home");
};

/* arquivo local (.m3u do PC ou do celular) */
$("fileBtn").onclick = () => $("fileInput").click();
$("fileInput").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const label = $("listName").value.trim() || file.name.replace(/\.(m3u8?|txt)$/i, "");
    if (!loadFromText(text, label)) { e.target.value = ""; return; }
    // salva no aparelho se couber (até ~1 MB por lista)
    if (text.length < 900000) {
      saveEntry(label, null, text);
      toast(`✅ Carregada e salva como "${label}"`);
    }
    switchTab("home");
  } catch {
    toast("❌ Não foi possível ler o arquivo.");
  }
  e.target.value = "";
};

document.querySelectorAll(".whenChip").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".whenChip").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    loadPlaylist(PLAYLISTS[b.dataset.list] || PLAYLISTS.br, b.textContent);
  });
});

$("backBtn").onclick = () => {
  try { els.video.pause(); } catch {}
  switchTab("home");
};

els.filterBtn = $("filterBtn");
els.filterOverlay = $("filterOverlay");
els.filterSearch = $("filterSearch");
els.filterList = $("filterList");

els.filterBtn.onclick = openFilter;
$("filterClose").onclick = closeFilter;
els.filterOverlay.onclick = (e) => { if (e.target === els.filterOverlay) closeFilter(); };
els.filterSearch.oninput = () => renderFilterList(els.filterSearch.value.trim().toLowerCase());

els.video.addEventListener("playing", () => { els.toast.hidden = true; });

/* ---------- saudação por horário ---------- */
(function greet() {
  const h = new Date().getHours();
  $("greetTitle").textContent = h < 12 ? "Bom dia!" : h < 18 ? "Boa tarde!" : "Boa noite!";
})();

/* ---------- start ---------- */
switchTab("home");
renderSaved();
let lastList = null;
try { lastList = JSON.parse(localStorage.getItem("iptv_last") || "null"); } catch {}
if (lastList && lastList.url) {
  loadPlaylist(lastList.url, lastList.label);
} else {
  loadPlaylist(PLAYLISTS.abertos, "Abertos BR");
}
