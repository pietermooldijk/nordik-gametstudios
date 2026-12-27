/* <gs-project-detail> — Liest ?slug=... aus URL und zeigt Projekt-Detailseite */

import { findBySlug } from "../core/data-loader.js";
import { lang, t } from "../core/i18n.js";
import { animateReveal, animateParallax } from "../core/animations.js";
import { renderMarkdown } from "../core/markdown.js";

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

class GsProjectDetail extends HTMLElement {
  async connectedCallback() {
    const slug = new URLSearchParams(location.search).get("slug");
    if (!slug) {
      this.renderNotFound();
      return;
    }

    const project = await findBySlug("projects", slug);
    if (!project) {
      this.renderNotFound();
      return;
    }

    document.title = `${project.title} - Gamet Studios`;

    const tags = (project.tags || [])
      .map((tag) => `<span class="pill">${escHtml(tag)}</span>`)
      .join("");

    const media = project.image
      ? `<img src="${safeHref(project.image, "")}" alt="${escHtml(project.title)}" />`
      : `<div class="gs-project-card__media-fallback" style="position:relative">${escHtml(project.title?.[0] || "·")}</div>`;

    const bodyHtml = renderBody(project.body);

    const sidebar = [];
    if (project.status)
      sidebar.push([await t("project.status", lang === "de" ? "Status" : "Status"), escHtml(project.status)]);
    if (project.year) sidebar.push([await t("project.year", lang === "de" ? "Jahr" : "Year"), escHtml(project.year)]);
    if (project.role) sidebar.push([await t("project.role", lang === "de" ? "Rolle" : "Role"), escHtml(project.role)]);
    if (project.website)
      sidebar.push([
        await t("project.website", "Website"),
        `<a href="${safeHref(project.website)}" target="_blank" rel="noopener noreferrer">${escHtml(String(project.website).replace(/^https?:\/\//, ""))} ↗</a>`,
      ]);

    const sidebarHtml = sidebar
      .map(([k, v]) => `<dt>${escHtml(k)}</dt><dd>${v}</dd>`)
      .join("");

    this.innerHTML = `
      <section class="gs-project-detail">
        <div class="gs-project-detail__inner">
          <div class="gs-project-detail__meta" data-reveal>${tags}</div>
          <h1 class="gs-project-detail__title" data-reveal>${escHtml(project.title)}</h1>
          ${project.tagline ? `<p class="gs-project-detail__lead" data-reveal>${escHtml(project.tagline)}</p>` : ""}
          <div class="gs-project-detail__hero" data-reveal data-parallax="0.15">${media}</div>
          <div class="gs-project-detail__body">
            <div data-reveal>${bodyHtml}</div>
            ${
              sidebarHtml
                ? `<aside class="gs-project-detail__sidebar" data-reveal><dl>${sidebarHtml}</dl></aside>`
                : ""
            }
          </div>
        </div>
      </section>
    `;

    queueMicrotask(() => {
      animateReveal(this);
      animateParallax(this);
    });
  }

  renderNotFound() {
    const msg = lang === "de" ? "Projekt nicht gefunden." : "Project not found.";
    const back = lang === "de" ? "Zur Übersicht" : "Back to projects";
    const href = `/${lang}/${lang === "de" ? "projekte" : "projects"}`;
    this.innerHTML = `
      <section class="gs-project-detail">
        <div class="gs-project-detail__inner" style="text-align:center;">
          <h1 class="gs-project-detail__title">404</h1>
          <p class="gs-project-detail__lead">${msg}</p>
          <a class="btn btn--primary" href="${href}">${back}</a>
        </div>
      </section>
    `;
  }
}

function renderBody(body) {
  if (!body) return "";
  if (Array.isArray(body)) {
    return body.map((p) => `<p>${escHtml(p)}</p>`).join("");
  }
  if (typeof body === "string") {
    return renderMarkdown(body);
  }
  return "";
}

customElements.define("gs-project-detail", GsProjectDetail);
