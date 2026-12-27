/* <gs-custom-block data-key="..."> — Modularer Page-Builder-Baustein
   Unterstützt: text, image, split, video, buttons, quote, faq, spacer, layout */

import { loadData } from "../core/data-loader.js";
import { lang } from "../core/i18n.js";
import { animateReveal } from "../core/animations.js";

function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function videoEmbedUrl(rawUrl) {
  const u = String(rawUrl || "").trim();
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = u.match(/(?:player\.)?vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d{6,})(?:\/([A-Za-z0-9]+))?/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}${vm[2] ? `?h=${encodeURIComponent(vm[2])}` : ""}`;
  return "";
}

function renderBlockPiece(d) {
  const type = d?.blockType || "text";

  if (type === "text") {
    const align = d.align === "center" ? "text-align:center; margin-inline:auto;" : "";
    const paras = Array.isArray(d.body)
      ? d.body
      : String(d.body || "Hier steht dein Textblock. Bearbeite ihn direkt in Nordik.").split(/\n\s*\n/).filter(Boolean);
    return `
      <div class="gs-cb__text" style="max-width:740px; ${align}" data-reveal>
        ${d.eyebrow ? `<div class="eyebrow">${escHtml(d.eyebrow)}</div>` : ""}
        ${d.title ? `<h2 class="gs-cb__title">${escHtml(d.title)}</h2>` : ""}
        <div class="gs-cb__body">${paras.map((p) => `<p>${escHtml(p)}</p>`).join("")}</div>
      </div>
    `;
  }
  if (type === "image") {
    const wideClass = d.width === "wide" ? "gs-cb__media--wide" : "";
    const src = d.image || "/assets/images/og/og-default.png";
    return `
      <figure class="gs-cb__figure ${wideClass}" data-reveal>
        <img src="${escHtml(src)}" alt="${escHtml(d.alt || d.caption || "")}" loading="lazy" />
        ${d.caption ? `<figcaption>${escHtml(d.caption)}</figcaption>` : ""}
      </figure>
    `;
  }
  if (type === "split") {
    const imgRight = d.imagePos === "right";
    const src = d.image || "/assets/images/og/og-default.png";
    const paras = Array.isArray(d.body)
      ? d.body
      : String(d.body || "Kombiniere Bild und Text flexibel nebeneinander.").split(/\n\s*\n/).filter(Boolean);
    return `
      <div class="gs-cb__split ${imgRight ? "is-reversed" : ""}" data-reveal>
        <div class="gs-cb__split-media">
          <img src="${escHtml(src)}" alt="${escHtml(d.alt || d.title || "")}" loading="lazy" />
        </div>
        <div class="gs-cb__split-text">
          ${d.eyebrow ? `<div class="eyebrow">${escHtml(d.eyebrow)}</div>` : ""}
          ${d.title ? `<h2 class="gs-cb__title">${d.title}</h2>` : ""}
          <div class="gs-cb__body">${paras.map((p) => `<p>${p}</p>`).join("")}</div>
          ${d.ctaLabel && d.ctaHref ? `<div style="margin-top:1.25rem;"><a class="btn btn--primary" href="${escHtml(d.ctaHref)}">${escHtml(d.ctaLabel)}</a></div>` : ""}
        </div>
      </div>
    `;
  }
  if (type === "video") {
    const embed = videoEmbedUrl(d.videoUrl);
    const provider = embed.includes("vimeo") ? "Vimeo" : "YouTube";
    const videoHtml = embed
      ? `<div class="gs-cb__video-wrap gs-cb__video-consent" data-embed-url="${escHtml(embed)}" data-embed-title="${escHtml(d.title || "Video")}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.85rem;padding:2.5rem 1.5rem;text-align:center;background:rgba(17,17,23,0.92);border:1px solid rgba(255,255,255,0.12);border-radius:14px;min-height:320px;">
           <div style="font-size:1.1rem;font-weight:700;">${lang === "de" ? `Externes Video (${provider})` : `External video (${provider})`}</div>
           <p style="margin:0;max-width:460px;font-size:0.9rem;opacity:0.75;line-height:1.5;">
             ${lang === "de"
               ? `Erst mit deinem Klick wird eine Verbindung zu ${provider} hergestellt und das Video geladen.`
               : `Clicking below connects to ${provider} and loads the embedded video.`}
           </p>
           <button type="button" class="btn btn--primary" data-load-video-embed>▶ ${lang === "de" ? "Video laden" : "Load video"}</button>
         </div>`
      : d.videoUrl
        ? `<div class="gs-cb__video-wrap"><video src="${escHtml(d.videoUrl)}" controls playsinline preload="metadata"></video></div>`
        : `<div class="gs-cb__video-placeholder">${lang === "de" ? "Video-URL in Nordik eintragen (YouTube, Vimeo oder MP4)" : "Enter video URL in Nordik (YouTube, Vimeo or MP4)"}</div>`;
    return `
      <div class="gs-cb__video" data-reveal>
        ${d.title ? `<h2 class="gs-cb__title" style="margin-bottom:1rem;">${escHtml(d.title)}</h2>` : ""}
        ${videoHtml}
        ${d.caption ? `<p class="gs-cb__caption">${escHtml(d.caption)}</p>` : ""}
      </div>
    `;
  }
  if (type === "buttons") {
    const btns = Array.isArray(d.buttons) && d.buttons.length
      ? d.buttons
      : [{ label: "Mehr erfahren", href: `/${lang}/`, style: "primary" }];
    const align = d.align === "left" ? "flex-start" : "center";
    return `
      <div class="gs-cb__buttons" style="justify-content:${align};" data-reveal>
        ${btns.map((b) => `<a class="btn ${b.style === "secondary" ? "btn--secondary" : "btn--primary"}" href="${escHtml(b.href || "#")}">${escHtml(b.label || "Button")}</a>`).join("")}
      </div>
    `;
  }
  if (type === "quote") {
    return `
      <blockquote class="gs-cb__quote" data-reveal>
        <p>“${escHtml(d.quote || "Gutes Design entsteht, wenn Form und Funktion zusammenfinden.")}”</p>
        ${d.author ? `<footer>— ${escHtml(d.author)}</footer>` : ""}
      </blockquote>
    `;
  }
  if (type === "highlights") {
    const cards = Array.isArray(d.items) && d.items.length
      ? d.items
      : [
          { icon: "⚡", title: "Performance", text: "100 % Rust Backend mit minimaler Latenz." },
          { icon: "🔒", title: "Sicherheit", text: "Ende-zu-Ende verschlüsselte Vault-Speicherung." },
          { icon: "✦", title: "Design", text: "Visueller Live-Editor ohne Build-Pipeline." },
        ];
    return `
      <div class="gs-cb__highlights" data-reveal>
        ${d.title ? `<h2 class="gs-cb__title" style="margin-bottom:1.25rem;">${escHtml(d.title)}</h2>` : ""}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.15rem;">
          ${cards.map((c) => `
            <div style="padding:1.35rem;border-radius:14px;border:1px solid var(--border,rgba(255,255,255,0.1));background:var(--bg-card,rgba(17,17,23,0.75));display:flex;flex-direction:column;gap:0.45rem;">
              <div style="font-size:1.35rem;line-height:1;">${escHtml(c.icon || "✦")}</div>
              <h3 style="margin:0.15rem 0 0;font-size:1.05rem;">${escHtml(c.title || "")}</h3>
              <p style="margin:0;font-size:0.9rem;opacity:0.78;line-height:1.55;">${escHtml(c.text || "")}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }
  if (type === "faq") {
    const items = Array.isArray(d.items) && d.items.length
      ? d.items
      : [{ q: "Wie funktioniert das?", a: "Du kannst jede Frage und Antwort direkt in Nordik bearbeiten." }];
    return `
      <div class="gs-cb__faq" data-reveal>
        ${d.title ? `<h2 class="gs-cb__title" style="margin-bottom:1.25rem;">${d.title}</h2>` : ""}
        <div class="gs-cb__faq-list">
          ${items.map((it) => `
            <details class="gs-cb__faq-item">
              <summary>${escHtml(it.q || "")}</summary>
              <div class="gs-cb__faq-ans">${escHtml(it.a || "")}</div>
            </details>
          `).join("")}
        </div>
      </div>
    `;
  }
  if (type === "spacer") {
    const hMap = { sm: "1.5rem", md: "3.5rem", lg: "6rem" };
    const pad = hMap[d.height] || "3.5rem";
    return `<div class="gs-cb__spacer" style="padding-block:${pad};">${d.line ? '<hr class="gs-cb__hr" />' : ""}</div>`;
  }
  return "";
}

class GsCustomBlock extends HTMLElement {
  async connectedCallback() {
    const key = this.dataset.key || "";
    const pageKey = this.dataset.pageKey || document.documentElement.dataset.pageKey || "";
    const pages = await loadData("pages").catch(() => ({}));
    const d = (pageKey && pages?.[pageKey]?.[key]) || pages?.[key] || {};
    const type = d.blockType || "text";
    const isPreview = new URLSearchParams(location.search).get("cms_preview") === "1";

    let inner = "";
    if (type === "layout") {
      const items = Array.isArray(d.items) ? d.items : [];
      const cols = (!d.columns || d.columns === "auto")
        ? Math.max(1, Math.min(4, items.length || 1))
        : Math.max(1, Math.min(4, Number(d.columns)));
      const gapMap = { sm: "1rem", md: "2rem", lg: "3.5rem" };
      const gap = gapMap[d.gap] || "2rem";
      inner = `
        <div class="gs-cb__layout-wrap">
          ${d.eyebrow ? `<div class="eyebrow" style="margin-bottom:0.4rem;">${escHtml(d.eyebrow)}</div>` : ""}
          ${d.title ? `<h2 class="gs-cb__title" style="margin-bottom:1.5rem;">${d.title}</h2>` : ""}
          <div class="gs-cb__layout" style="--cb-cols:${cols}; --cb-gap:${gap};">
            ${items.map((item, idx) => {
              const span = Math.max(1, Math.min(cols, Number(item?.colSpan) || 1));
              const wPct = Number(item?.maxWidthPct || 0);
              const itemStyle = `${span > 1 ? `grid-column: span ${span};` : ""}${wPct ? `width:${wPct}%; margin-inline:auto;` : ""}`;
              return `
                <div class="gs-cb__layout-item" data-cb-item-idx="${idx}" ${itemStyle ? `style="${itemStyle}"` : ""}>
                  ${renderBlockPiece(item)}
                </div>
              `;
            }).join("")}
            ${isPreview ? `<div class="gs-cb__layout-dropzone">+ Baustein hier in Spalten-Layout ziehen</div>` : ""}
          </div>
        </div>
      `;
    } else {
      const piece = renderBlockPiece(d);
      const wPct = Number(d?.maxWidthPct || 0);
      inner = wPct ? `<div class="gs-cb__sized" style="max-width:${wPct}%; margin-inline:auto;">${piece}</div>` : piece;
    }

    this.innerHTML = `
      <section class="gs-custom-block gs-custom-block--${escHtml(type)}">
        <div class="container">${inner}</div>
      </section>
    `;
    this.querySelectorAll("[data-load-video-embed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".gs-cb__video-consent");
        const url = wrap?.getAttribute("data-embed-url") || "";
        const title = wrap?.getAttribute("data-embed-title") || "Video";
        if (!wrap || !url) return;
        wrap.classList.remove("gs-cb__video-consent");
        wrap.removeAttribute("style");
        wrap.innerHTML = `<iframe src="${escHtml(url)}" title="${escHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      });
    });
    animateReveal(this);
  }
}

customElements.define("gs-custom-block", GsCustomBlock);
