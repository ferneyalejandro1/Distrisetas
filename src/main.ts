import "./style.css";
import {
  WHATSAPP,
  waLink,
  PRODUCTOS,
  MESSAGES,
  BENEFICIOS,
  PASOS,
  AUDIENCIA,
  TESTIMONIOS,
  NOTE_TESTIMONIOS,
} from "./data";

const $ = <T extends HTMLElement>(sel: string): T => {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error(`No se encontró el elemento: ${sel}`);
  return el;
};

/* ---------- Enlaces de WhatsApp ---------- */
$<HTMLAnchorElement>("#cta-hero").href = waLink(WHATSAPP.defaultText);
$<HTMLAnchorElement>("#cta-header").href = waLink(WHATSAPP.defaultText);
$<HTMLAnchorElement>("#cta-nav-mobile").href = waLink(WHATSAPP.defaultText);
$<HTMLAnchorElement>("#cta-steps").href = waLink(MESSAGES.pedido);
$<HTMLAnchorElement>("#cta-zona").href = waLink(MESSAGES.zona);
$<HTMLAnchorElement>("#footer-contact").href = waLink(WHATSAPP.defaultText);
$("#contact-phone").textContent = WHATSAPP.display;
$("#year").textContent = String(new Date().getFullYear());
$("#mayor-note").textContent = MESSAGES.mayor;

/* ---------- Render: Productos ---------- */
interface EstadoProducto {
  sel: string;
}

const estados: EstadoProducto[] = PRODUCTOS.map((p) => ({
  sel: p.presentations[1] ?? p.presentations[0],
}));

function mensajeProducto(idx: number): string {
  const p = PRODUCTOS[idx];
  return MESSAGES.cotizarPerProducto(p.name, estados[idx].sel);
}

function renderProductos(): void {
  const grid = $("#product-grid");
  grid.innerHTML = PRODUCTOS.map((p, i) => {
    const chips = p.presentations
      .map(
        (pres) =>
          `<button type="button" class="chip" data-product="${p.id}" data-sel="${pres}" aria-pressed="${estados[i].sel === pres}">${pres}</button>`,
      )
      .join("");
    return `
      <article class="product-card reveal" style="--d:${(i % 3) * 0.06}s">
        <div class="product-art">
          <svg class="mush" role="img" aria-label="${p.name}">
            <use href="#${p.art}"></use>
          </svg>
        </div>
        <div>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-sci">${p.scientific}</p>
        </div>
        <p class="product-desc">${p.desc}</p>
        <div class="chips" role="group" aria-label="Presentaciones de ${p.name}">${chips}</div>
        <a class="btn btn-wa" href="${waLink(mensajeProducto(i))}" target="_blank" rel="noopener">
          <svg class="ic" aria-hidden="true"><use href="#icon-phone"></use></svg>
          Cotizar ${p.name}
        </a>
      </article>`;
  }).join("");

  grid.addEventListener("click", (event) => {
    const chip = (event.target as Element).closest<HTMLButtonElement>(".chip");
    if (!chip) return;
    const idx = PRODUCTOS.findIndex((p) => p.id === chip.dataset.product);
    if (idx < 0) return;
    estados[idx].sel = chip.dataset.sel ?? estados[idx].sel;
    const card = chip.closest(".product-card");
    if (!card) return;
    card
      .querySelectorAll<HTMLButtonElement>(".chip")
      .forEach((c) =>
        c.setAttribute("aria-pressed", String(c.dataset.sel === estados[idx].sel)),
      );
    const btn = card.querySelector<HTMLAnchorElement>(".btn-wa");
    if (btn) btn.href = waLink(mensajeProducto(idx));
  });
}

/* ---------- Render: Beneficios ---------- */
function renderBeneficios(): void {
  $("#benefit-grid").innerHTML = BENEFICIOS.map(
    (b, i) => `
      <article class="benefit-card reveal" style="--d:${(i % 3) * 0.06}s">
        <span class="benefit-icon">
          <svg class="ic" aria-hidden="true"><use href="#${b.icon}"></use></svg>
        </span>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
      </article>`,
  ).join("");
}

/* ---------- Render: Pasos ---------- */
function renderPasos(): void {
  $("#steps").innerHTML = PASOS.map(
    (s, i) => `
      <li class="step reveal" style="--d:${i * 0.07}s">
        <span class="step-num" aria-hidden="true">${i + 1}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </li>`,
  ).join("");
}

/* ---------- Render: Audiencia ---------- */
function renderAudiencia(): void {
  $("#audience-grid").innerHTML = AUDIENCIA.map(
    (a, i) => `
      <article class="audience-card reveal" style="--d:${(i % 4) * 0.05}s">
        <span class="audience-icon">
          <svg class="ic" aria-hidden="true"><use href="#${a.icon}"></use></svg>
        </span>
        <div>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </div>
      </article>`,
  ).join("");
}

/* ---------- Render: Testimonios ---------- */
function renderTestimonios(): void {
  $("#quote-grid").innerHTML = TESTIMONIOS.map(
    (t, i) => `
      <figure class="quote-card reveal" style="--d:${(i % 3) * 0.06}s">
        <blockquote class="quote-text">“${t.quote}”</blockquote>
        <figcaption class="quote-person">
          <span class="quote-avatar" aria-hidden="true">${t.nombre.charAt(0)}</span>
          <div>
            <strong>${t.nombre}</strong>
            <span>${t.rol}</span>
          </div>
        </figcaption>
      </figure>`,
  ).join("");
  $("#quote-note").textContent = NOTE_TESTIMONIOS;
}

renderProductos();
renderBeneficios();
renderPasos();
renderAudiencia();
renderTestimonios();

/* ---------- Tema claro / oscuro ---------- */
const themeBtn = $("#theme-toggle");
const root = document.documentElement;

function applyTheme(theme: "light" | "dark"): void {
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
  );
}

applyTheme(
  root.getAttribute("data-theme") === "dark" ? "dark" : "light",
);

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("setas-theme", next);
  } catch {
    /* almacenamiento no disponible */
  }
  applyTheme(next);
});

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
systemDark.addEventListener("change", (event) => {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem("setas-theme");
  } catch {
    /* almacenamiento no disponible */
  }
  if (!stored) applyTheme(event.matches ? "dark" : "light");
});

/* ---------- Menú móvil + focus trap ---------- */
const navToggle = $("#nav-toggle");
const siteNav = $("#site-nav");

function setMenu(open: boolean): void {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  siteNav.classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

navToggle.addEventListener("click", () => {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

siteNav.addEventListener("click", (event) => {
  if ((event.target as Element).closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (navToggle.getAttribute("aria-expanded") !== "true") return;
  if (event.key !== "Tab") return;
  const focusables = siteNav.querySelectorAll<HTMLElement>("a, button");
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------- Scroll reveal ---------- */
const revealables = document.querySelectorAll<HTMLElement>(".reveal");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealables.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  revealables.forEach((el) => observer.observe(el));
}