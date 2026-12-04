import { photos } from "./fastt-clean-media.js";

const base = "/media/fastt-clean/";
const categories = {
  finalizados: "Veículos finalizados", lavagem: "Lavagem", interior: "Interior",
  farol: "Faróis", vidros: "Vidros", estudio: "Estúdio",
};
const variant = (photo, target) => {
  const sizes = Object.keys(photo.variants).map(Number);
  return base + photo.variants[sizes.find(size => size >= target) ?? sizes.at(-1)];
};
const photoById = id => photos.find(photo => photo.id === id);
export const fasttMediaPaths = new Set(photos.flatMap(photo => Object.values(photo.variants).map(file => base + file)));

function picture(photo, { priority = false, sizes = "(max-width: 700px) 78vw, 30vw" } = {}) {
  const srcset = Object.entries(photo.variants).map(([width, file]) => base + file + " " + width + "w").join(", ");
  return `<img src="${variant(photo, priority ? 960 : 480)}" srcset="${srcset}" sizes="${sizes}" width="${photo.width}" height="${photo.height}" alt="${photo.alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const studioViews = [
  { id: "fc-08", scene: "bmw", label: "BMW · Frente", caption: "BMW 320i M Sport · Frente" },
  { id: "fc-10", scene: "bmw", label: "BMW · Traseira", caption: "BMW 320i M Sport · Traseira" },
  { id: "fc-06", scene: "c10", label: "Chevrolet C10", caption: "Chevrolet C10 · Frente" },
];
const studioSizes = "(max-width: 820px) calc(100vw - 46px), 44vw";

export const heroPhoto = () => {
  const [initial] = studioViews;
  const buttons = studioViews.map(({ id, scene, label, caption }, index) => {
    const photo = photoById(id);
    const srcset = Object.entries(photo.variants).map(([width, file]) => base + file + " " + width + "w").join(", ");
    return `<button type="button" aria-pressed="${index === 0}" data-scene="${scene}" data-width="${photo.width}" data-height="${photo.height}" data-alt="${photo.alt}" data-caption="${caption}" data-src="${variant(photo, 960)}" data-srcset="${srcset}">${label}</button>`;
  }).join("");
  return `<div class="fc-studio" data-scene="${initial.scene}">
    <div class="fc-studio-stage">
      <figure class="fc-studio-plate">
        <div class="fc-studio-image">
          ${picture(photoById(initial.id), { priority: true, sizes: studioSizes })}
        </div>
        <span class="fc-studio-light" aria-hidden="true"><span class="fc-studio-beam"></span></span>
        <span class="fc-studio-brackets" aria-hidden="true"></span>
        <figcaption class="fc-studio-caption"><small>Portfólio FASTT CLEAN</small><strong aria-live="polite">${initial.caption}</strong></figcaption>
      </figure>
    </div>
    <div class="fc-studio-picker" role="group" aria-label="Veículos e ângulos" hidden>${buttons}</div>
  </div>`;
};

const servicePhotos = { "01": "fc-09", "05": "fc-18", "06": "fc-22" };
export const servicePhoto = service => servicePhotos[service]
  ? `<div class="fc-card-photo">${picture(photoById(servicePhotos[service]), { sizes: "(max-width: 430px) 90vw, (max-width: 820px) 46vw, 31vw" })}</div>`
  : "";

export function renderPhotoGallery() {
  const cards = photos.map(photo => `<li data-category="${photo.category}">
    <a class="fc-shot" href="${variant(photo, 1440)}" data-source="${photo.source}" data-caption="${photo.alt}">
      ${picture(photo)}<span><small>${categories[photo.category]}</small>${photo.alt}<i aria-hidden="true">↗</i></span>
    </a>
  </li>`).join("");
  const filters = Object.entries(categories).map(([key,label]) => `<button type="button" data-filter="${key}" aria-pressed="false">${label}</button>`).join("");
  return `<section id="galeria" class="fc-wrap fc-section fc-divider" aria-labelledby="fc-work-title">
    <div class="fc-head"><div><span class="fc-kicker">Portfólio</span><h2 id="fc-work-title">De perto.</h2></div>
    <p>Veja veículos atendidos, detalhes do processo e o espaço da FASTT CLEAN, em Planaltina.</p></div>
    <div class="fc-photo-controls" hidden>
      <div class="fc-filters" role="group" aria-label="Categorias"><button type="button" data-filter="all" aria-pressed="true">Tudo</button>${filters}</div>
      <div class="fc-photo-arrows" role="group" aria-label="Navegar pelas fotos">
        <button type="button" data-move="-1" aria-label="Foto anterior">←</button>
        <button type="button" data-move="1" aria-label="Próxima foto">→</button>
        <button type="button" data-auto aria-label="Pausar avanço automático">Pausar</button>
      </div>
    </div>
    <p class="fc-photo-count" aria-live="polite"></p>
    <ul class="fc-photo-rail" aria-label="Trabalhos da FASTT CLEAN">${cards}</ul>
    <dialog class="fc-light" aria-labelledby="fc-light-caption">
      <button type="button" data-close aria-label="Fechar fotografia">×</button>
      <img alt="">
      <footer><p id="fc-light-caption"></p><a target="_blank" rel="noopener noreferrer">Ver publicação original ↗</a></footer>
      <button type="button" data-light-move="-1" aria-label="Foto anterior">←</button>
      <button type="button" data-light-move="1" aria-label="Próxima foto">→</button>
    </dialog>
  </section>
  <section class="fc-wrap fc-section fc-divider fc-compare" aria-labelledby="fc-compare-title">
    <div><span class="fc-kicker">Antes e depois</span><h2 id="fc-compare-title">O mesmo farol.</h2>
    <p>Dois momentos do polimento na mesma publicação.</p>
    <a href="${photoById("fc-17").source}" target="_blank" rel="noopener noreferrer">Ver o vídeo original ↗</a></div>
    <div class="fc-compare-panel">
      <div class="fc-compare-media">
        ${picture(photoById("fc-17"))}${picture(photoById("fc-19"))}
        <span class="fc-compare-edge" aria-hidden="true"></span><span class="fc-compare-label">Antes</span><span class="fc-compare-label fc-after">Depois</span>
      </div>
      <label>Arraste na imagem ou ajuste abaixo <input type="range" min="0" max="100" value="50" aria-label="Porcentagem da imagem depois do polimento"></label>
    </div>
  </section>`;
}

export const galleryScript = String.raw`(function () {
  const region = document.querySelector("#galeria");
  const rail = region?.querySelector(".fc-photo-rail");
  if (!rail) return;
  const controls = region.querySelector(".fc-photo-controls");
  const autoplay = region.querySelector("[data-auto]");
  const counter = region.querySelector(".fc-photo-count");
  const dialog = region.querySelector(".fc-light");
  const zoomImage = dialog.querySelector("img");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const tiles = Array.from(rail.children);
  let shown = tiles;
  let current = 0;
  let opened = 0;
  let paused = preference.matches;
  let hovering = false;
  let onscreen = false;
  let trigger;
  let highlighted;
  const paintCount = () => {
    counter.textContent = (current + 1) + " / " + shown.length;
    if (highlighted === shown[current]) return;
    highlighted?.classList.remove("fc-current");
    highlighted = shown[current];
    highlighted?.classList.add("fc-current");
  };
  const paintAuto = () => {
    autoplay.textContent = paused ? "Reproduzir" : "Pausar";
    autoplay.setAttribute("aria-label", paused ? "Ativar avanço automático" : "Pausar avanço automático");
  };
  const pause = () => { paused = true; paintAuto(); };
  const move = delta => {
    const next = (current + delta + shown.length) % shown.length;
    rail.scrollTo({ left: shown[next].offsetLeft - shown[0].offsetLeft, behavior: preference.matches || next === 0 ? "instant" : "smooth" });
  };
  rail.addEventListener("scroll", () => {
    const first = shown[0].offsetLeft;
    const x = rail.scrollLeft;
    if (x === 0) current = 0;
    else current = shown.reduce((near, item, index) =>
      Math.abs(item.offsetLeft - first - x) < Math.abs(shown[near].offsetLeft - first - x) ? index : near, 0);
    paintCount();
  }, { passive: true });
  controls.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    controls.querySelectorAll("[data-filter]").forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    const type = button.dataset.filter;
    shown = tiles.filter(tile => {
      tile.hidden = type !== "all" && type !== tile.dataset.category;
      return !tile.hidden;
    });
    rail.scrollTo({ left: 0, behavior: "instant" });
    current = 0;
    paintCount();
  }));
  controls.querySelectorAll("[data-move]").forEach(button => button.addEventListener("click", () => { pause(); move(Number(button.dataset.move)); }));
  autoplay.addEventListener("click", () => { paused = !paused; paintAuto(); });
  rail.addEventListener("pointerenter", event => { hovering = event.pointerType === "mouse"; });
  rail.addEventListener("pointerleave", () => { hovering = false; });
  rail.addEventListener("pointerdown", pause, { passive: true });
  function zoom(index) {
    opened = (index + shown.length) % shown.length;
    const link = shown[opened].querySelector("a");
    zoomImage.src = link.href;
    zoomImage.alt = link.dataset.caption;
    dialog.querySelector("p").textContent = link.dataset.caption;
    dialog.querySelector("footer a").href = link.dataset.source;
  }
  rail.addEventListener("click", event => {
    const link = event.target.closest(".fc-shot");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    trigger = link;
    zoom(shown.indexOf(link.closest("li")));
    dialog.showModal();
  });
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.querySelectorAll("[data-light-move]").forEach(button => button.addEventListener("click", () => zoom(opened + Number(button.dataset.lightMove))));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") zoom(opened - 1);
    if (event.key === "ArrowRight") zoom(opened + 1);
  });
  dialog.addEventListener("close", () => { zoomImage.removeAttribute("src"); trigger?.focus({ preventScroll: true }); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { onscreen = entry.isIntersecting; }, { threshold: 0.35 }).observe(rail);
    setInterval(() => {
      if (onscreen && !paused && !hovering && !document.hidden && !dialog.open && !rail.contains(document.activeElement) && !controls.contains(document.activeElement)) move(1);
    }, 6200);
    preference.addEventListener("change", () => { if (preference.matches) pause(); });
  } else autoplay.hidden = true;
  controls.hidden = false;
  paintCount();
  paintAuto();
  const comparison = document.querySelector(".fc-compare-panel");
  comparison.querySelector("input").addEventListener("input", event => comparison.style.setProperty("--split", event.target.value + "%"));
})();`;

export const photoStyles = `
:root{--lime:#75dcff;--line:#324650;--panel:#161d23;--muted:#bfccd5}
.fc-cta:hover{background:#c7f3ff}.fc-outline:hover{background:#263743}.fc-contact .fc-kicker{color:#173644}
.fc-photo-hero{margin:0;min-height:clamp(400px,48vw,650px);isolation:isolate;background:#151e25}
.fc-photo-hero:before{inset:0;z-index:1;background:linear-gradient(0deg,#090e17e6,transparent 44%);pointer-events:none}
.fc-photo-hero img,.fc-card-photo img,.fc-shot img,.fc-compare-media img{width:100%;height:100%;object-fit:cover;display:block}
.fc-photo-hero img{position:absolute;inset:0;object-position:center 58%;transform:translate3d(0,var(--fc-parallax,0px),0) scale(1.06)}
.fc-photo-hero figcaption{position:absolute;z-index:2;bottom:0;left:0;right:0;padding:24px;display:flex;align-items:end;justify-content:space-between;gap:12px;border-top:1px solid #fff4}
.fc-photo-hero figcaption span{font-weight:850;font-size:clamp(16px,3vw,24px)}.fc-photo-hero small{color:#e1edf8}
.fc-card-photo{aspect-ratio:16/9;overflow:hidden;margin:-24px -24px 18px;background:#15212a}.fc-card-photo img{object-position:center 57%}
.fc-photo-controls{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}.fc-photo-controls[hidden],.fc-photo-rail li[hidden]{display:none}
.fc-filters,.fc-photo-arrows{display:flex;flex-wrap:wrap;gap:7px}
.fc-photo-controls button,.fc-light button{min-height:44px;min-width:44px;border:1px solid var(--line);background:var(--panel);color:var(--white);font:inherit;padding:7px 12px;cursor:pointer}
.fc-photo-controls button[aria-pressed=true]{background:var(--lime);border-color:var(--lime);color:var(--ink)}
.fc-photo-controls button:focus-visible,.fc-light button:focus-visible,.fc-compare input:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.fc-photo-count{color:var(--muted);font-size:.85rem;margin:8px 0 0}
.fc-photo-rail{--card-width:min(36%,420px);position:relative;display:flex;gap:14px;list-style:none;margin:12px 0 0;padding:5px 5px 12px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-color:var(--lime) var(--panel)}
.fc-photo-rail:after{content:"";flex:0 0 max(0px,calc(100% - var(--card-width) - 14px));pointer-events:none}.fc-photo-rail li{flex:0 0 var(--card-width);scroll-snap-align:start;scroll-margin-inline:5px;min-width:0}.fc-shot{position:relative;height:100%;display:block;isolation:isolate;overflow:hidden;aspect-ratio:4/5;background:#15212a;text-decoration:none}
.fc-shot:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#060a11f2 1%,transparent 52%);pointer-events:none}
.fc-shot img{transition:transform .52s cubic-bezier(.2,.7,.3,1)}.fc-shot span{position:absolute;bottom:0;inset-inline:0;z-index:1;padding:16px 42px 16px 15px;line-height:1.2;color:#fff;font-size:.95rem;font-weight:700}
.fc-shot small{display:block;color:var(--lime);font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px}.fc-shot i{position:absolute;right:15px;bottom:16px;font-style:normal}.fc-shot:focus-visible{outline-offset:0}
.fc-light{position:fixed;max-height:90dvh;width:min(95vw,920px);max-width:none;border:1px solid var(--line);background:var(--ink);color:var(--white);padding:12px;overscroll-behavior:contain}
.fc-light::backdrop{background:#000d}.fc-light img{display:block;max-height:65dvh;max-width:100%;object-fit:contain;margin:0 auto}
.fc-light footer{padding:12px 0}.fc-light footer p{margin:0}.fc-light footer a,.fc-compare a{color:var(--lime)}
.fc-light [data-close]{float:right}.fc-light button{margin-inline-end:6px}
.fc-compare{display:grid;align-items:center;gap:clamp(20px,7vw,100px);grid-template-columns:.8fr 1.2fr}
.fc-compare p{color:var(--muted)}.fc-compare-panel label{display:grid;gap:8px;color:var(--muted);padding:14px 0}
.fc-compare input{width:100%;height:44px;accent-color:var(--lime);cursor:ew-resize;margin:0}
.fc-compare-media{position:relative;aspect-ratio:4/3;overflow:hidden;background:var(--panel);--split:inherit}
.fc-compare-media img{position:absolute;inset:0;object-position:center 54%}.fc-compare-media img:nth-child(2){clip-path:inset(0 0 0 calc(100% - var(--split,50%)))}
.fc-compare-label{position:absolute;left:12px;bottom:12px;background:#090d13df;color:#fff;padding:5px 10px;font-size:.8rem;font-weight:800}.fc-compare-label.fc-after{left:auto;right:12px}
@media(hover:hover) and (pointer:fine){.fc-shot:hover img{transform:scale(1.055)}}
@media(max-width:820px){.fc-photo-hero{min-height:clamp(340px,85vw,540px)}.fc-card-photo{margin:-18px -18px 16px}.fc-photo-rail{--card-width:67%}}
@media(max-width:540px){.fc-photo-rail{--card-width:81%}.fc-compare{grid-template-columns:1fr}.fc-photo-hero figcaption{padding:14px}.fc-photo-hero small{font-size:.72rem}}
@media(prefers-reduced-motion:reduce){.fc-shot img,.fc-photo-hero img{transform:none!important;transition:none}}
`;
