/* <gs-hero data-key="home" [data-variant="sm"]> */

import { loadData } from "../core/data-loader.js";
import { animateReveal, animateTextReveal, animateHeroGlow } from "../core/animations.js";

function escHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHref(url, fallback = "#") {
  const s = String(url ?? "").trim();
  if (!s) return fallback;
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(s) && !/^\/\//.test(s)) {
    return escHtml(s);
  }
  return fallback;
}

class GsHero extends HTMLElement {
  async connectedCallback() {
    const key = this.dataset.key || "home";
    const variant = this.dataset.variant || "lg";
    const pages = await loadData("pages");
    const hero = pages?.[key]?.hero;

    if (!hero) {
      this.innerHTML = `<section class="gs-hero"><div class="gs-hero__inner"><h1 class="gs-hero__title">${escHtml(key)}</h1></div></section>`;
      return;
    }

    const eyebrow = hero.eyebrow
      ? `<div class="gs-hero__eyebrow" data-reveal>${escHtml(hero.eyebrow)}</div>`
      : "";

    const cta = (hero.ctas || [])
      .map((c, i) => {
        const cls = i === 0 ? "btn btn--primary btn--lg" : "btn btn--ghost btn--lg";
        return `<a class="${cls}" href="${safeHref(c.href)}">${escHtml(c.label)}</a>`;
      })
      .join("");

    const meta = hero.meta
      ? `<div class="gs-hero__meta" data-reveal>
          ${hero.meta
            .map(
              (m) =>
                `<div class="gs-hero__meta-item"><span class="gs-hero__meta-value">${m.value}</span><span>${m.label}</span></div>`
            )
            .join("")}
        </div>`
      : "";

    this.innerHTML = `
      <section class="gs-hero ${variant === "sm" ? "gs-hero--sm" : ""}">
        <div class="gs-hero__shape" data-hero-glow></div>
        <div class="gs-hero__inner">
          ${eyebrow}
          <h1 class="gs-hero__title" data-text-reveal>${hero.title}</h1>
          ${hero.subtitle ? `<p class="gs-hero__subtitle" data-reveal>${hero.subtitle}</p>` : ""}
          ${cta ? `<div class="gs-hero__cta-row" data-reveal>${cta}</div>` : ""}
          ${meta}
        </div>
      </section>
    `;

    queueMicrotask(() => {
      animateTextReveal(this);
      animateReveal(this);
      animateHeroGlow(this);
    });
  }
}

customElements.define("gs-hero", GsHero);
