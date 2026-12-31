/* ============================================================
   EDIT HERE: this is the only file you need to change for dates.
   ============================================================ */

/* The countdown always aims at the first event in this list that
   hasn't happened yet. To change it, edit a date or add a line.
   Format: "YYYY-MM-DDTHH:MM:SS+01:00" (+01:00 in winter, +02:00 in summer) */
const EVENTS = [
   { 
      name: "Nieuwjaarskado", 
      label: "Het lustrum begint over", 
      date: "2027-01-01T00:00:00+01:00" },
   { 
      name: "Nieuwjaarsborrel", 
      label: "De nieuwjaarsborrel is over", 
      date: "2027-01-06T22:30:00+01:00" },
   { 
      name: 
      "Nieuwjaarsdiner", 
      label: "Het nieuwjaarsdiner is over", 
      date: "2027-01-16T19:00:00+01:00" },
   { 
      name: "Concert Leiden", 
      label: "Het concert in Leiden is over", 
      date: "2027-02-01T20:00:00+01:00" },
   { 
      name: "Concert Amsterdam", 
      label: "Het concert in Amsterdam is over", 
      date: "2027-02-03T20:00:00+01:00" },
   { 
      name: "Lustrumgala", 
      label: "Het lustrumgala is over", 
      date: "2027-05-15T20:00:00+01:00" },
   { 
      name: "Tournee", 
      label: "De tournee begint over", 
      date: "2027-07-05T20:00:00+01:00", 
      end: "2027-07-15T00:00:00+01:00" },
];

/* Instagram */
const INSTAGRAM_URL = "https://www.instagram.com/lustrumvuorkest";   // vervang door het echte account
const INSTAGRAM_POSTS = [
  "https://www.instagram.com/p/Dgcw4mLCDPA/"
];

/* Shown when every event in the list is over */
const ALL_DONE_LABEL = "Feest!";
const ONGOING_LABEL = "Het is nu bezig!";

/* When the New Year's present can be opened */
const PRESENT_DATE = "2027-01-01T00:00:00+01:00";

let FORCE_OPEN = false;
const PASS_SALT = "vu-lustrum-2027";
const PASS_HASH = "c34d12711b5ca88e948167319f148b2cbd4e039344ad5e28e87a9c7c683e5c9f";
let UNLOCKED = false;

async function sha256hex(s){
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(PASS_SALT + s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2,"0")).join("");
}

const KAART_HTML = `
  <h2>Gelukkig nieuwjaar, <br> VU-Orkest!</h2>
  <p>Ons lustrumjaar is begonnen. Dit jaar bestaan we 65 jaar!
We kijken er enorm naar uit om er een groot feest van te maken.</p>
  <p>Op 15 mei is ons lustrumgala, dat had je natuurlijk al in de agenda staan. 
  Nu mogen we bekendmaken dat dit zal plaatsvinden bij Pllek in Amsterdam!
  We hopen jullie daar te zien. </p>
  <p class="slogan">Feest!</p>
  <p>The Lustrumcommissie</p>
`;

const PRESENT_AT = new Date(PRESENT_DATE);
const EVENT_LIST = EVENTS.map(e => ({
  label: e.label,
  at: new Date(e.date),
  end: new Date(e.end || e.date)
}));
const DONE = {};

const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const COLORS = ["#ff3b1f","#f7de5a","#9ccc33","#1a82c4","#ff9ccd"];

/* theme: winter by default, toggle to zomer */
const root = document.documentElement;
function setTheme(t){
  root.dataset.theme = t;
  $("theme").textContent = t === "winter" ? "Zomer" : "Winter";
  $("theme").setAttribute("aria-label", "Switch to " + (t === "winter" ? "summer" : "winter") + " theme");
}
setTheme(new URLSearchParams(location.search).get("theme") === "zomer" ? "zomer" : "winter");
$("theme").addEventListener("click", () => setTheme(root.dataset.theme === "winter" ? "zomer" : "winter"));

/* notes on the staff: dots sit on the lines and in the spaces, like notes in a music bar */
(function(){
  const staff = $("staff");
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 50; i++){
    const e = document.createElement("i");
    const step = Math.floor(rnd() * 9);               // 0-8: lines and spaces of the staff
    e.style.left = (4 + rnd() * 92) + "%";
    e.style.top = `calc(var(--gap) * ${step} / 2 + 1.5px)`;
    e.style.background = COLORS[i % 5];
    staff.appendChild(e);
  }
})();

function parts(ms){
  const t = Math.max(0, Math.floor(ms / 1000));
  return {d:Math.floor(t/86400), h:Math.floor(t%86400/3600), m:Math.floor(t%3600/60), s:t%60};
}

/* the countdown aims at the first event that hasn't happened yet */
function nextEvent(now){
  return EVENT_LIST.find(e => e.at - now > 0) || null;
}

const gift = $("gift");
let ready = false, opened = false, shown;

function tick(){
  const now = Date.now();
  const next = nextEvent(now);

  if (next){
    const live = next.at - now <= 0;               // al begonnen, nog niet afgelopen
    const key = next.label + (live ? "-live" : "");
    if (key !== shown){
      shown = key;
      $("cd-title").textContent = live ? ONGOING_LABEL : next.label;
      $("when").textContent = next.at.toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
    }
    const a = parts((live ? next.end : next.at) - now);
    $("d").textContent = a.d; $("h").textContent = pad(a.h); $("m").textContent = pad(a.m); $("s").textContent = pad(a.s);
  } else if (shown !== DONE){
    shown = DONE;
    $("cd-title").textContent = ALL_DONE_LABEL;
    $("when").textContent = "";
    $("d").textContent = "00"; $("h").textContent = "00"; $("m").textContent = "00"; $("s").textContent = "00";
  }

  const left = PRESENT_AT - now;
  if ((left <= 0 || FORCE_OPEN) && !ready){
    ready = true;
    gift.classList.add("ready");
    gift.setAttribute("aria-disabled","false");
    gift.setAttribute("aria-label","Nieuwjaarskado, open het");
    $("gift-sub").textContent = "Het is zover!";
    $("gc").textContent = "Klik op het kado";
    $("hint").textContent = "";
  } else if (!ready){
    const p = parts(left);
    $("gc").textContent = `${p.d}d ${pad(p.h)}u ${pad(p.m)}m ${pad(p.s)}s`;
  }
}
tick(); setInterval(tick, 1000);

gift.addEventListener("click", () => {
  if (!ready){ $("hint").textContent = "Nog niet! Het is ingepakt met een reden..."; return; }
  if (opened) return;
  opened = true;
  gift.classList.remove("ready"); gift.classList.add("open");
  gift.setAttribute("aria-label","Nieuwjaarskado, geopend");
  setTimeout(() => {
  $("kaartInhoud").innerHTML = KAART_HTML;
  $("cardWrap").classList.add("show");
  strooiConfetti();
   }, 500);
  burst();
});

$("flipBtn").addEventListener("click", () => $("flip").classList.toggle("flipped"));
$("unflipBtn").addEventListener("click", () => $("flip").classList.remove("flipped"));
/* confetti burst: round dots, like the logo */
const cv = $("confetti"), cx = cv.getContext("2d");
function size(){ cv.width = innerWidth; cv.height = innerHeight; }
size(); addEventListener("resize", size);
function burst(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = gift.getBoundingClientRect();
  const ps = Array.from({length:150}, (_, i) => ({
    x:r.left + r.width/2, y:r.top + 40, vx:(Math.random()-.5)*16, vy:-Math.random()*16-4,
    r:5 + Math.random()*8, c:COLORS[i % 5]
  }));
  let frames = 0;
  (function step(){
    cx.clearRect(0,0,cv.width,cv.height);
    ps.forEach(p => {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy;
      cx.beginPath(); cx.fillStyle = p.c; cx.arc(p.x,p.y,p.r,0,6.283); cx.fill();
    });
    if (++frames < 220) requestAnimationFrame(step); else cx.clearRect(0,0,cv.width,cv.height);
  })();
}

(async () => {
  const pw = decodeURIComponent(location.search.slice(1));
  if (!pw) return;
  if (await sha256hex(pw) === PASS_HASH) FORCE_OPEN = true;
})();

/* Instagram: links invullen en posts als carrousel tonen */
document.querySelectorAll("[data-ig]").forEach(a => a.href = INSTAGRAM_URL);

(function(){
  const track = $("carTrack");
  const prev = $("carPrev");
  const next = $("carNext");

  if (!INSTAGRAM_POSTS.length){
    $("carousel").hidden = true;
    return;
  }

  INSTAGRAM_POSTS.forEach(url => {
    const slide = document.createElement("div");
    slide.className = "car-slide";

    const bq = document.createElement("blockquote");
    bq.className = "instagram-media";
    bq.dataset.instgrmPermalink = url;   // geen data-instgrm-captioned = geen bijschrift
    bq.dataset.instgrmVersion = "14";

    slide.appendChild(bq);
    track.appendChild(slide);
  });

  /* één post: geen knoppen nodig */
  if (INSTAGRAM_POSTS.length < 2){
    prev.hidden = true;
    next.hidden = true;
  }

  const scrollByPage = dir => track.scrollBy({left: dir * track.clientWidth, behavior: "smooth"});
  prev.addEventListener("click", () => scrollByPage(-1));
  next.addEventListener("click", () => scrollByPage(1));

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.instagram.com/embed.js";
  document.body.appendChild(s);
})();

(function(){
  const fit = $("igFit");
  const inner = $("igInner");

  const setVh = () => document.documentElement.style.setProperty("--vh", innerHeight + "px");

  const fitContent = () => {
   if (innerWidth < 600){ inner.style.transform = ""; return; }  // op telefoon niet schalen
   const avail = fit.clientHeight;
   const natural = inner.offsetHeight;
   if (!avail || !natural) return;
   const s = Math.min(1, avail / natural);
   inner.style.transform = `translateY(-50%) scale(${s})`;
};

  setVh();
  fitContent();
  new ResizeObserver(fitContent).observe(fit);
  new ResizeObserver(fitContent).observe(inner);  // herberekenen als de embed laadt
  addEventListener("resize", () => { setVh(); fitContent(); });
})();

/* Kadootjes-sectie: schermhoogte, inhoud schaalt mee */
(function(){
  const fit = $("giftFit");
  const inner = $("giftInner");

  const setVh = () => document.documentElement.style.setProperty("--vh", innerHeight + "px");

  const fitContent = () => {
    const avail = fit.clientHeight;
    const natural = inner.offsetHeight;
    if (!avail || !natural) return;
    const s = Math.min(1, avail / natural);
    inner.style.transform = `translateY(-50%) scale(${s})`;
  };

  setVh();
  fitContent();
  const ro = new ResizeObserver(fitContent);
  ro.observe(fit);
  ro.observe(inner);
  addEventListener("resize", () => { setVh(); fitContent(); });
})();

function strooiConfetti(){
  const aantal = 80
  document.querySelectorAll(".flip .face").forEach(kant => {
    kant.querySelectorAll(".confetti-piece").forEach(el => el.remove());
    for (let i = 0; i < aantal; i++){
      const stuk = document.createElement("span");
      stuk.className = "confetti-piece";
      stuk.style.left = Math.random() * 100 + "%";
      stuk.style.background = COLORS[i % COLORS.length];
      stuk.style.animationDuration = (6 + Math.random() * 4) + "s";
      stuk.style.animationDelay = (-Math.random() * 6) + "s";
      kant.appendChild(stuk);
    }
  });
  /* na 20 seconden stoppen, dat scheelt veel rekenwerk op een telefoon */
  setTimeout(() => document.querySelectorAll(".confetti-piece").forEach(el => el.remove()), 20000);
}

/* Hero: meet alleen de header en de schermhoogte; de maten doet de CSS */
(function(){
  const root = document.documentElement;
  const hdr = document.querySelector("header");
  const measure = () => {
    root.style.setProperty("--vh", innerHeight + "px");
    root.style.setProperty("--hdr", hdr.offsetHeight + "px");
  };
  measure();
  addEventListener("resize", measure);
  new ResizeObserver(measure).observe(hdr);
})();
