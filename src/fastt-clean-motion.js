// Keep the browser script as text so the Worker bundler cannot inject server helpers.
export const studioScript = String.raw`(() => {
  const studio = document.querySelector(".fc-studio");
  if (!studio) return;
  const stage = studio.querySelector(".fc-studio-stage");
  const plate = studio.querySelector(".fc-studio-plate");
  const surface = studio.querySelector(".fc-studio-image");
  const picker = studio.querySelector(".fc-studio-picker");
  const caption = studio.querySelector(".fc-studio-caption strong");
  const markers = Array.from(picker.querySelectorAll("button"));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0;
  let requested = 0;
  let sequence = 0;
  let touchStart;
  let frame = 0;
  let point;

  async function select(index) {
    const next = (index + markers.length) % markers.length;
    if (next === requested) return;
    requested = next;
    const ticket = ++sequence;
    if (next === active) return;
    const marker = markers[next];
    const image = new Image(marker.dataset.width, marker.dataset.height);
    image.alt = marker.dataset.alt;
    image.sizes = surface.querySelector("img").sizes;
    image.srcset = marker.dataset.srcset;
    image.src = marker.dataset.src;
    try { await image.decode(); }
    catch {
      if (ticket === sequence) requested = active;
      return;
    }
    if (ticket !== sequence) return;
    active = next;
    studio.dataset.scene = marker.dataset.scene;
    surface.replaceChildren(image);
    markers.forEach((button, i) => button.setAttribute("aria-pressed", String(i === next)));
    caption.textContent = marker.dataset.caption;
    if (!reduced.matches && image.animate) {
      image.animate([{opacity: .3, scale: 1.035}, {opacity: 1, scale: 1}], {
        duration: 530, easing: "cubic-bezier(.22, 1, .36, 1)"
      });
      studio.querySelector(".fc-studio-beam").animate(
        [{transform: "translateX(-92%)", opacity: 0}, {opacity: .76}, {transform: "translateX(92%)", opacity: 0}],
        {duration: 730, easing: "cubic-bezier(.2,.7,.24,1)"}
      );
    }
  }

  markers.forEach((button, i) => button.addEventListener("click", () => select(i)));
  picker.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (markers.indexOf(document.activeElement) + (event.key === "ArrowRight" ? 1 : -1) + markers.length) % markers.length;
    markers[next].focus();
    select(next);
  });
  stage.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    point = [event.clientX, event.clientY];
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = stage.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((point[0] - box.left) / box.width - .5) * 2));
      const y = Math.max(-1, Math.min(1, ((point[1] - box.top) / box.height - .5) * 2));
      plate.style.setProperty("--fc-ry", (x * 7).toFixed(2) + "deg");
      plate.style.setProperty("--fc-rx", (-y * 6).toFixed(2) + "deg");
      plate.style.setProperty("--fc-x", (x * 10).toFixed(2) + "px");
    });
  }, {passive: true});
  const reset = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    ["--fc-ry", "--fc-rx", "--fc-x"].forEach(property => plate.style.removeProperty(property));
  };
  stage.addEventListener("pointerleave", reset);
  reduced.addEventListener("change", reset);
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    stage.setPointerCapture(event.pointerId);
    touchStart = [event.clientX, event.clientY];
  });
  stage.addEventListener("pointerup", event => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart[0];
    const dy = event.clientY - touchStart[1];
    touchStart = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35) select(requested + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", () => { touchStart = null; });
  picker.hidden = false;

  const panel = document.querySelector(".fc-compare-panel");
  const compare = panel.querySelector(".fc-compare-media");
  const range = panel.querySelector("input");
  let dragging = false;
  function drag(event) {
    const box = compare.getBoundingClientRect();
    range.value = Math.round((1 - Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))) * 100);
    range.dispatchEvent(new Event("input", {bubbles: true}));
  }
  compare.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    compare.setPointerCapture(event.pointerId);
    dragging = true;
    drag(event);
  });
  compare.addEventListener("pointermove", event => { if (dragging) drag(event); });
  compare.addEventListener("lostpointercapture", () => { dragging = false; });
})();`;

export const studioStyles = `
.fc-studio{--scene:#75dcff;min-width:0;position:relative;align-self:center}
.fc-studio[data-scene="c10"]{--scene:#b7ed7b}
.fc-studio-stage{perspective:1000px;touch-action:pan-y;position:relative;padding:10px;user-select:none}
.fc-studio-stage::before{content:"";position:absolute;inset:14% 6% -5%;background:radial-gradient(ellipse at 50% 60%,var(--scene),transparent 63%);opacity:.25;filter:blur(48px);pointer-events:none}
.fc-studio-plate{margin:0;position:relative;height:clamp(380px,42vw,610px);perspective:1000px;transform-style:preserve-3d;transform:rotateX(var(--fc-rx,0deg)) rotateY(var(--fc-ry,0deg));transition:transform .45s cubic-bezier(.18,.75,.24,1)}
.fc-studio-image{position:absolute;inset:0;overflow:hidden;background:#111a20;transform:translateZ(0);border:1px solid #a6e6ff38;border-radius:4px}
.fc-studio-image img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 57%;transform:translateX(var(--fc-x,0px)) translateY(var(--fc-parallax,0px)) scale(1.065)}
.fc-studio-image::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#04101945,transparent 27%,transparent 59%,#020b13ec);pointer-events:none}
.fc-studio-light{position:absolute;inset:0;overflow:hidden;transform:translateZ(1px);pointer-events:none}
.fc-studio-beam{position:absolute;inset:-20% -40%;background:linear-gradient(108deg,transparent 44%,#c7f5ff20 48%,#e3faff6b 50%,#73dcff22 52%,transparent 56%);transform:translateX(95%);opacity:0;pointer-events:none;animation:fc-beam 1.5s .24s cubic-bezier(.2,.7,.24,1) both}
.fc-studio-brackets{position:absolute;inset:18px;transform:translateZ(30px);pointer-events:none;background:
 linear-gradient(var(--scene),var(--scene)) left top/28px 2px,linear-gradient(var(--scene),var(--scene)) left top/2px 28px,
 linear-gradient(var(--scene),var(--scene)) right top/28px 2px,linear-gradient(var(--scene),var(--scene)) right top/2px 28px,
 linear-gradient(var(--scene),var(--scene)) left bottom/20px 2px,linear-gradient(var(--scene),var(--scene)) left bottom/2px 20px,
 linear-gradient(var(--scene),var(--scene)) right bottom/20px 2px,linear-gradient(var(--scene),var(--scene)) right bottom/2px 20px;
 background-repeat:no-repeat;transition:transform .35s}
.fc-studio-caption{position:absolute;inset:auto 30px 29px;display:grid;gap:3px;transform:translateZ(38px);pointer-events:none;text-shadow:0 2px 12px #03080c}
.fc-studio-caption small{color:var(--scene);font:700 .68rem/1.3 system-ui;text-transform:uppercase;letter-spacing:.17em}
.fc-studio-caption strong{font-size:clamp(1rem,2.4vw,1.64rem);line-height:1.04;letter-spacing:-.035em}
.fc-studio-picker:not([hidden]){position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:2px 10px 0}
.fc-studio-picker button{min-height:46px;padding:8px 6px;border:1px solid var(--line);border-top:2px solid var(--line);background:#122029;color:#d4e6ed;font:750 clamp(.68rem,1.3vw,.85rem)/1.17 system-ui;text-align:center;cursor:pointer;transition:border-color .24s,background .24s,color .24s}
.fc-studio-picker button[aria-pressed="true"]{border-top-color:var(--scene);color:#fff;background:#223643}
.fc-studio-picker button:focus-visible{outline:2px solid var(--scene);outline-offset:2px}
.fc-studio-picker button:hover{border-top-color:var(--scene)}
.fc-compare-media{touch-action:pan-y;cursor:ew-resize;user-select:none}
.fc-compare-media img{pointer-events:none}
.fc-compare-edge{position:absolute;top:0;bottom:0;left:clamp(1px,calc(100% - var(--split,50%)),calc(100% - 1px));width:2px;background:#b9f0ff;pointer-events:none;box-shadow:0 0 18px #52c9ff}
.fc-compare-edge::after{content:"↔";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:850 1.2rem system-ui;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#0a1721;border:1px solid #96ecff;color:#fff}
.fc-photo-rail li.fc-current .fc-shot{box-shadow:inset 0 0 0 1px var(--lime)}
.fc-shot [aria-hidden="true"]{transition:translate .24s}
.fc-shot:hover [aria-hidden="true"],.fc-shot:focus-visible [aria-hidden="true"]{translate:3px -3px}
.fc-light[open]{animation:fc-light-in .3s cubic-bezier(.22,1,.36,1) both}
@keyframes fc-light-in{from{transform:translateY(12px) scale(.98);opacity:.45}to{transform:none;opacity:1}}
@keyframes fc-beam{0%{transform:translateX(-92%);opacity:0}36%{opacity:.8}100%{transform:translateX(92%);opacity:0}}
@media(max-width:820px){.fc-studio-stage{padding:5px}.fc-studio-plate{height:clamp(290px,79vw,490px)}.fc-studio-picker:not([hidden]){margin-inline:5px}.fc-studio-caption{inset:auto 24px 24px}.fc-studio-brackets{inset:13px}}
@media(max-width:540px){
 .fc-hero{padding-top:30px;gap:16px}
 .fc-hero h1{margin:11px 0 13px}
 .fc-hero .fc-copy{font-size:14px;line-height:1.5}
 .fc-hero .fc-actions{gap:6px;margin-top:18px;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
 .fc-hero .fc-actions a{width:100%;font-size:12px;padding-inline:7px;gap:5px;min-height:48px}
}
@media(prefers-reduced-motion:reduce){.fc-studio-beam,.fc-light[open]{animation:none!important}.fc-studio-plate,.fc-studio-image img{transform:none}.fc-studio-picker button,.fc-shot [aria-hidden="true"]{transition:none}}
`;
