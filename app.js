/* Parijs dagplan – app.js (Leaflet + CARTO tegels, werkt op pc, iOS en Android) */
const L_ICON = { morning: "🌅", day: "☀️", dusk: "🌇", night: "🌙", indoor: "🏠" };
const L_NAME = { morning: "ochtend", day: "dag", dusk: "schemer", night: "nacht", indoor: "binnen" };
const $ = (s) => document.querySelector(s);
const img = (p, thumb) => `fotos/${thumb ? "thumbs/" : ""}${p.f}.jpg`;
const fmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const lightAt = (m) => (m < 510 ? "night" : m < 600 ? "morning" : m < 930 ? "day" : m < 1050 ? "dusk" : "night");
// past een foto bij het huidige licht?
const fits = (p, l) => p.l === l || p.l === "indoor" || (l === "morning" && p.l === "day") || (l === "night" && p.l === "dusk");

// ---------- kaart ----------
const map = L.map("map", { zoomControl: false, tap: true });
L.control.zoom({ position: "topright" }).addTo(map);
const ATTR = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>';
const tile = (style) => L.tileLayer(`https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png`, { subdomains: "abcd", maxZoom: 20, attribution: ATTR });
const TILES = { light: tile("rastertiles/voyager"), dark: tile("dark_all") };
const FILT = { morning: "sepia(.15) brightness(1.03)", day: "none", dusk: "sepia(.35) hue-rotate(-12deg) saturate(1.3) brightness(.92)", night: "none" };
let curLight = "day", base = null;

function setLight(l) {
  curLight = l;
  const want = l === "night" ? TILES.dark : TILES.light;
  if (base !== want) { if (base) map.removeLayer(base); base = want.addTo(map); base.bringToBack(); }
  map.getPane("tilePane").style.filter = FILT[l];
  $("#lt").textContent = L_ICON[l] + " " + L_NAME[l];
  const o = markers.find((m) => m.isPopupOpen && m.isPopupOpen());
  if (o) o.getPopup().setContent(o._pop());
}

// ---------- foto-weergave ----------
const box = $("#big");
let bl = [], bi = 0;
function bigAt(i) {
  bi = (i + bl.length) % bl.length;
  const p = bl[bi];
  box.querySelector("img").src = img(p);
  box.querySelector(".cp").textContent = `${L_ICON[p.l]} ${p.t ? p.t + " · " : ""}${p.n}`;
  box.style.display = "flex";
}
window.openList = (key, i) => { bl = window.__lists[key]; bigAt(i); };
window.__lists = {};

function popHtml(s, key, time) {
  const arr = s.photos.map((p) => ({ ...p, n: s.n, t: time }));
  window.__lists[key] = arr;
  const idx = arr.map((p, i) => i).sort((a, b) => fits(arr[b], curLight) - fits(arr[a], curLight));
  const g = idx.map((i) => {
    const p = arr[i];
    return `<figure class="${fits(p, curLight) ? "" : "no"}"><img loading="lazy" src="${img(p, true)}" alt="${s.n}" onclick="openList('${key}',${i})" onerror="this.parentNode.remove()"><span class="badge">${L_ICON[p.l]}</span></figure>`;
  }).join("");
  return `<div class="pp">${time ? `<span class="t">${time}</span> · ` : ""}<b>${s.n}</b>${s.d ? `<p>${s.d}</p>` : ""}<div class="gal">${g}</div></div>`;
}

// ---------- stops, route en pijltjes ----------
const markers = [];
STOPS.forEach((s, i) => {
  const m = L.marker(s.c, { icon: L.divIcon({ className: "", html: `<div class="pin">${s.t}</div>`, iconSize: [40, 40], iconAnchor: [20, 20] }) }).addTo(map);
  m._pop = () => popHtml(s, "s" + i, s.t);
  m.bindPopup(() => m._pop(), { maxWidth: 300, autoPanPadding: [20, 80] });
  m.on("click", () => sel(i, false));
  markers.push(m);
});
const route = L.polyline(STOPS.map((s) => s.c), { color: "#f0b429", weight: 4, dashArray: "8 8", opacity: 0.9 }).addTo(map);

function bearing(a, b) {
  const r = Math.PI / 180, y = Math.sin((b[1] - a[1]) * r) * Math.cos(b[0] * r);
  const x = Math.cos(a[0] * r) * Math.sin(b[0] * r) - Math.sin(a[0] * r) * Math.cos(b[0] * r) * Math.cos((b[1] - a[1]) * r);
  return Math.atan2(y, x) / r;
}
for (let i = 0; i < STOPS.length - 1; i++) {
  const a = STOPS[i].c, b = STOPS[i + 1].c, br = bearing(a, b);
  [0.3, 0.5, 0.7].forEach((k) => {
    const p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    L.marker(p, { icon: L.divIcon({ className: "", html: `<div class="arr" style="transform:rotate(${br - 90}deg)">➤</div>`, iconSize: [30, 30], iconAnchor: [15, 15] }) })
      .addTo(map).bindTooltip(`${STOPS[i].t} → ${STOPS[i + 1].t}<br>${STOPS[i].go || ""}`, { sticky: true });
  });
}

const shopLayer = L.layerGroup(SHOPS.map((s, i) => {
  const m = L.marker(s.c, { icon: L.divIcon({ className: "", html: '<div class="pin s">🛍</div>', iconSize: [28, 28], iconAnchor: [14, 14] }) });
  m.bindPopup(() => popHtml({ ...s, d: "" }, "h" + i, ""), { maxWidth: 300 });
  return m;
})).addTo(map);

// ---------- zijbalk ----------
const list = $("#list"), sl = $("#sl"), cl = $("#cl");
STOPS.forEach((s, i) => {
  const e = document.createElement("div");
  e.className = "stop";
  e.innerHTML = `<div class="time">${s.t}<br>${L_ICON[s.l]}</div><div><b>${s.n}</b><span>${s.d}</span></div>`;
  e.onclick = () => sel(i, true);
  list.appendChild(e);
  if (s.go) { const g = document.createElement("div"); g.className = "leg"; g.textContent = s.go; list.appendChild(g); }
});
const stopEls = () => [...list.querySelectorAll(".stop")];
let cur = 0;
function sel(i, fly) {
  cur = i;
  stopEls().forEach((e, j) => e.classList.toggle("on", j === i));
  sl.value = STOPS[i].m; cl.textContent = STOPS[i].t;
  setLight(STOPS[i].l);
  if (fly) {
    document.body.classList.add("peek");
    map.flyTo(STOPS[i].c, 16, { duration: 1.2 });
    setTimeout(() => markers[i].openPopup(), 1250);
  }
}
sl.oninput = () => {
  const m = +sl.value; cl.textContent = fmt(m); setLight(lightAt(m));
  let j = 0; STOPS.forEach((s, k) => { if (s.m <= m) j = k; });
  cur = j; stopEls().forEach((e, k) => e.classList.toggle("on", k === j));
};
$("#all").onclick = () => { document.body.classList.add("peek"); map.flyToBounds(route.getBounds().pad(0.15), { duration: 1 }); };
$("#next").onclick = () => sel((cur + 1) % STOPS.length, true);
$("#prev").onclick = () => sel((cur - 1 + STOPS.length) % STOPS.length, true);
$("#sou").onclick = () => (map.hasLayer(shopLayer) ? map.removeLayer(shopLayer) : map.addLayer(shopLayer));
$("#sheet").onclick = () => document.body.classList.toggle("peek");

// mijn locatie (werkt op https, bv. GitHub Pages)
let me;
$("#loc").onclick = () => {
  if (!navigator.geolocation) return alert("Locatie wordt niet ondersteund");
  map.locate({ setView: true, maxZoom: 16, enableHighAccuracy: true });
};
map.on("locationfound", (e) => { me && map.removeLayer(me); me = L.circleMarker(e.latlng, { radius: 9, color: "#fff", weight: 3, fillColor: "#2f7bff", fillOpacity: 1 }).addTo(map); });
map.on("locationerror", () => alert("Geen toegang tot je locatie. Sta locatie toe in je browser (werkt enkel via https)."));

// ---------- alle foto's ----------
const gv = $("#gv"), gg = $("#gg");
const ALL = [];
STOPS.forEach((s) => s.photos.forEach((p) => ALL.push({ ...p, n: s.n, t: s.t })));
SHOPS.forEach((s) => s.photos.forEach((p) => ALL.push({ ...p, n: s.n, t: "" })));
let flt = "all";
function drawG() {
  const arr = ALL.filter((p) => flt === "all" || p.l === flt);
  window.__lists.all = arr;
  gg.innerHTML = arr.map((p, i) => `<figure><img loading="lazy" src="${img(p, true)}" onclick="openList('all',${i})" onerror="this.parentNode.remove()"><span class="badge">${L_ICON[p.l]} ${p.t}</span><div class="cap">${p.n}</div></figure>`).join("");
  document.querySelectorAll("#gv .f").forEach((b) => b.classList.toggle("act", b.dataset.f === flt));
}
$("#ph").onclick = () => { gv.style.display = "flex"; drawG(); };
$("#gc").onclick = () => (gv.style.display = "none");
document.querySelectorAll("#gv .f").forEach((b) => (b.onclick = () => { flt = b.dataset.f; drawG(); }));

// grote foto: tikken, pijltjes, toetsen en swipe
box.onclick = (e) => { if (e.target === box || e.target.tagName === "IMG") box.style.display = "none"; };
$("#bp").onclick = (e) => { e.stopPropagation(); bigAt(bi - 1); };
$("#bn").onclick = (e) => { e.stopPropagation(); bigAt(bi + 1); };
document.addEventListener("keydown", (e) => {
  if (box.style.display !== "flex") return;
  if (e.key === "ArrowLeft") bigAt(bi - 1);
  if (e.key === "ArrowRight") bigAt(bi + 1);
  if (e.key === "Escape") box.style.display = "none";
});
let sx = 0;
box.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
box.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) bigAt(bi + (dx < 0 ? 1 : -1)); });

// ---------- start ----------
map.fitBounds(route.getBounds().pad(0.15));
sel(0, false);
stopEls()[0].classList.add("on");
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
