/**
 * Gamet Studios Nordik — Aufgeräumter Single-Sidebar Visual Editor & Multi-Site Framework
 */

const NORDIK_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2500 510.13" fill="currentColor" role="img" aria-label="Gamet Studios Nordik"><polygon points="1633.05 503.32 1755.35 503.32 2081.79 7.56 1959.56 7.56 1633.05 503.32"/><path d="M1634.07,122.78q-28.93-55.36-82.63-85.12t-128.18-29.76h-149.04v495.42h147.38q75.48,0,129.51-29.76,54.03-29.75,82.96-85.28,28.93-55.53,28.93-133Q1663,178.14,1634.07,122.78ZM1545.62,346.38q-16.29,35.59-48.71,52.54-32.42,16.95-80.3,16.96h-40.98V95.35h41.65q47.54,0,79.63,16.96,32.08,16.95,48.55,52.36,16.46,35.42,16.46,90.61Q1561.92,310.81,1545.62,346.38Z"/><polygon points="267.71 312.47 107.45 9.22 102.18 9.22 86.78 9.22 0 9.22 0 501.67 102.18 501.67 102.18 198.18 262.56 501.67 267.71 501.67 273.89 501.67 369.88 501.67 369.88 9.22 267.71 9.22 267.71 312.47"/><path d="M1108.85,501.67h113.26l-93.49-195.51c46.54-22.9,81.18-70.8,81.18-144.53,0-88.86-60.55-152.35-160.83-152.35h-185.79v492.45h102.17v-179.75h57.58L1108.85,501.67ZM965.35,96.1h74.68c37.73,0,67.07,25.89,68.02,69.53.95,43.69-28.06,71.95-64.04,71.95h-78.66V96.1Z"/><path d="M617.32,0c-155.16.55-196.23,133.1-196.23,255.07,0,132.53,44.86,254.55,196.23,255.06,151.37-.51,196.24-122.53,196.24-255.06C813.56,133.1,772.49.55,617.32,0ZM617.32,421.44c-79.78-.72-92.12-89.78-92.39-166.37-.27-77.13,13.9-167.27,92.39-167.27s92.66,90.14,92.39,167.27C709.44,331.66,697.11,420.72,617.32,421.44Z"/><polygon points="2382.16 503.32 2500 503.32 2323.76 224.05 2481.78 7.56 2366.71 7.56 2217.22 212.38 2217.22 7.57 2115.04 7.57 2115.04 503.32 2217.22 503.32 2217.22 370.02 2264.22 305.63 2382.16 503.32"/></svg>';

const NORDIK_SYSTEM_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4000 524.16" fill="currentColor" role="img" aria-label="Gamet Studios Nordik System"><polygon points="1677.96 517.16 1803.62 517.16 2139.04 7.77 2013.45 7.77 1677.96 517.16"/><path d="M1679,126.15q-29.72-56.88-84.9-87.45t-131.7-30.58h-153.14v509.04h151.43q77.55,0,133.07-30.57,55.52-30.57,85.24-87.63,29.73-57.06,29.73-136.66Q1708.73,183.04,1679,126.15ZM1588.13,355.91q-16.75,36.56-50.05,53.98-33.31,17.42-82.51,17.42h-42.11V97.97h42.79q48.85,0,81.83,17.42,32.96,17.43,49.87,53.81,16.92,36.39,16.92,93.1Q1604.87,319.36,1588.13,355.91Z"/><polygon points="275.07 321.06 110.4 9.47 104.99 9.47 89.17 9.47 0 9.47 0 515.46 104.99 515.46 104.99 203.63 269.78 515.46 275.07 515.46 281.42 515.46 380.05 515.46 380.05 9.47 275.07 9.47 275.07 321.06"/><path d="M1139.34,515.46h116.37l-96.05-200.88c47.81-23.53,83.41-72.75,83.41-148.5,0-91.31-62.22-156.54-165.25-156.54h-190.91v505.99h104.99v-184.7h59.16L1139.34,515.46ZM991.9,98.74h76.73c38.77,0,68.91,26.6,69.89,71.44.97,44.9-28.83,73.94-65.8,73.94h-80.82V98.74Z"/><path d="M634.3,0c-159.43.56-201.64,136.76-201.64,262.08,0,136.18,46.11,261.55,201.64,262.08,155.53-.53,201.63-125.9,201.63-262.08C835.93,136.76,793.73.56,634.3,0ZM634.3,433.03c-81.98-.74-94.66-92.25-94.93-170.95-.28-79.24,14.27-171.87,94.93-171.87s95.21,92.63,94.93,171.87C728.95,340.78,716.28,432.29,634.3,433.03Z"/><polygon points="2447.66 517.16 2568.75 517.16 2387.66 230.21 2550.02 7.77 2431.79 7.77 2278.19 218.22 2278.19 7.78 2173.2 7.78 2173.2 517.16 2278.19 517.16 2278.19 380.2 2326.48 314.03 2447.66 517.16"/><g><path d="M2829.22,261.68q-5.96-5.13-13.88-8.65t-17.1-5.57l-13.2-3.23q-6.06-1.46-11.43-3.66-5.38-2.2-8.61-5.77-3.22-3.57-3.22-8.94,0-4.89,2.78-8.7,2.79-3.81,8.17-5.96,5.37-2.15,12.9-2.16,11.14,0,17.84,4.79,6.69,4.79,7.48,13.59h28.83q-.2-12.8-6.94-22.63-6.74-9.82-18.77-15.34-12.02-5.52-28.15-5.53-15.83,0-28.2,5.48-12.36,5.47-19.45,15.35-7.09,9.87-7.09,23.06,0,15.84,10.46,25.47,10.46,9.62,28.94,14.12l16.03,4.01q8.01,1.85,13.58,4.3,5.57,2.44,8.56,5.81,2.98,3.37,2.98,8.36,0,5.57-3.33,9.78-3.32,4.2-9.23,6.49-5.92,2.3-13.93,2.3-8.02,0-14.37-2.44-6.36-2.44-10.17-7.38-3.81-4.94-4.39-12.27h-29.04q.39,15.45,7.63,26,7.23,10.56,20.18,15.94,12.95,5.37,30.45,5.37,17.69,0,30.3-5.37,12.61-5.38,19.26-15.2,6.64-9.83,6.64-23.02,0-9.19-3.27-16.23Q2835.18,266.81,2829.22,261.68Z"/><path d="M3022.01,231.23q-3.62,6.75-6.45,13.49c-.87,2.08-1.76,4.37-2.66,6.83-.92-2.42-1.82-4.68-2.71-6.73q-2.94-6.75-6.75-13.59l-24.63-45.35h-34.9l53.96,90.9v54.74h29.71v-54.74l53.08-90.9h-34.8L3022.01,231.23Z"/><path d="M3284.79,261.68q-5.96-5.13-13.88-8.65t-17.11-5.57l-13.19-3.23q-6.06-1.46-11.44-3.66-5.37-2.2-8.6-5.77-3.22-3.57-3.23-8.94,0-4.89,2.79-8.7,2.78-3.81,8.16-5.96,5.38-2.15,12.91-2.16,11.14,0,17.83,4.79,6.7,4.79,7.48,13.59h28.84q-.2-12.8-6.94-22.63-6.75-9.82-18.77-15.34-12.02-5.52-28.15-5.53-15.84,0-28.2,5.48-12.37,5.47-19.45,15.35-7.09,9.87-7.09,23.06,0,15.84,10.46,25.47,10.46,9.62,28.93,14.12l16.03,4.01q8.02,1.85,13.59,4.3,5.57,2.44,8.55,5.81,2.98,3.37,2.98,8.36,0,5.57-3.32,9.78-3.32,4.2-9.24,6.49-5.91,2.3-13.92,2.3-8.02,0-14.37-2.44-6.36-2.44-10.17-7.38-3.81-4.94-4.4-12.27h-29.03q.39,15.45,7.63,26,7.23,10.56,20.18,15.94,12.95,5.37,30.45,5.37,17.69,0,30.3-5.37,12.61-5.38,19.25-15.2,6.65-9.83,6.65-23.02,0-9.19-3.27-16.23Q3290.75,266.81,3284.79,261.68Z"/><polygon points="3400.56 210.61 3445.13 210.61 3445.13 331.52 3475.04 331.52 3475.04 210.61 3519.51 210.61 3519.51 185.88 3400.56 185.88 3400.56 210.61"/><polygon points="3658.93 270.14 3721.49 270.14 3721.49 245.8 3658.93 245.8 3658.93 210.61 3726.57 210.61 3726.57 185.88 3629.12 185.88 3629.12 331.52 3726.77 331.52 3726.77 306.79 3658.93 306.79 3658.93 270.14"/><path d="M3954.06,185.88l-23.26,66.86q-1.47,4.69-3.38,12.22t-3.86,16.12q-1.89,8.33-3.55,16.14-1.68-7.93-3.58-16.33-1.96-8.6-3.86-16.03-1.91-7.43-3.38-12.12l-23.65-66.86h-45.74v145.64h29.61v-68.62q0-4.98-.14-12.17-.15-7.18-.39-15.54-.25-8.36-.45-16.67c-.04-2.02-.09-3.96-.13-5.87.65,2.48,1.31,4.97,1.99,7.49q2.35,8.65,4.64,16.76,2.3,8.12,4.35,14.81,2.06,6.7,3.52,11.19l24.54,68.62h25.12l24.14-68.62q1.47-4.49,3.52-11.29,2.05-6.79,4.35-14.9,2.29-8.12,4.54-16.77,1.11-4.24,2.11-8.35c-.04,2.4-.09,4.85-.15,7.38q-.2,8.35-.44,16.61-.24,8.27-.39,15.4-.15,7.13-.15,11.92v68.62h30.01v-145.64H3954.06Z"/></g></svg>';

const COOLICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M5 3v4"/><path d="M3 5h4"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  warning: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  package: '<path d="M16.5 9.4l-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
};

function ci(name, size = 15) {
  const paths = COOLICONS[name] || COOLICONS.file;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block; vertical-align:-0.18em; flex-shrink:0;">${paths}</svg>`;
}

const TRANSITIONS = [
  { id: 'stage-curtain', title: 'Weicher Übergang (Standard)', desc: 'Sanfte, fließende Überblendung zwischen den Abschnitten' },
  { id: 'glow-bridge', title: 'Farb-Überblendung (Akzent)', desc: 'Weicher Übergang in den eingestellten Markenfarben' },
  { id: 'film-perforation', title: 'Warme Überblendung', desc: 'Weicher Übergang mit warmem Akzentlicht' },
  { id: 'soft-wave', title: 'Dezente Überblendung', desc: 'Sehr leichter, zurückhaltender Übergang' },
  { id: 'diagonal-fade', title: 'Schräge Überblendung', desc: 'Sanfter diagonaler Übergangsverlauf' },
  { id: 'none', title: 'Kein Übergang (Direkt)', desc: 'Abschnitte schließen direkt aneinander an' },
];

const BG_EDGE_MODES = [
  { id: 'all-sides', title: 'Alle Seiten weich (Oben, Unten, Links & Rechts)', desc: 'Blendet das Bild/Video rundherum an allen 4 Rändern sanft aus' },
  { id: 'top-bottom', title: 'Oben & Unten weicher Übergang', desc: 'Fließender Übergang am oberen und unteren Rand' },
  { id: 'bottom', title: 'Nur unten weicher Übergang', desc: 'Oben voll sichtbar, nach unten sanft auslaufend' },
  { id: 'top', title: 'Nur oben weicher Übergang', desc: 'Von oben sanft einblendend, unten voll sichtbar' },
  { id: 'left-right', title: 'Links & Rechts weicher Übergang', desc: 'Blendet die linken und rechten Seitenränder weich aus' },
  { id: 'radial-cloud', title: 'Wolken-Spotlight (Extrem weich)', desc: 'Sehr weiter, wolkenartiger Übergang zu allen Seiten' },
  { id: 'none', title: 'Scharfe Ränder (Ohne Ausblendung)', desc: 'Füllt den gesamten Abschnitt bis zur Kante' },
];

const COMPONENT_NAMES = {
  'gs-hero': 'Hero-Kopfbereich',
  'gs-feature-cards': 'Manifest & Werte-Reihen',
  'gs-projects-grid': 'Projekte-Auswahl',
  'gs-marquee': 'Marken-Laufband (Marquee)',
  'gs-team-grid': 'Team & Mitglieder',
  'gs-text-block': 'Text-Abschnitt',
  'gs-cta': 'Call-to-Action Box',
  'gs-journal-list': 'Journal-Übersicht',
  'gs-contact-form': 'Kontakt- / Bewerbungsformular',
  'gs-social-feed': 'Social-Media Live-Feed (YouTube, Insta & Co.)',
  'gs-custom-block': 'Modularer Baustein',
};

const BUILDER_BLOCKS = [
  { tag: 'gs-custom-block', blockType: 'layout', icon: ci('grid', 14), label: 'Spalten-Layout' },
  { tag: 'gs-custom-block', blockType: 'text', icon: ci('file', 14), label: 'Textblock' },
  { tag: 'gs-custom-block', blockType: 'image', icon: ci('image', 14), label: 'Bild' },
  { tag: 'gs-custom-block', blockType: 'split', icon: ci('grid', 14), label: 'Bild + Text' },
  { tag: 'gs-custom-block', blockType: 'video', icon: ci('external', 14), label: 'Video' },
  { tag: 'gs-custom-block', blockType: 'buttons', icon: ci('bolt', 14), label: 'Buttons' },
  { tag: 'gs-custom-block', blockType: 'quote', icon: ci('book', 14), label: 'Zitat' },
  { tag: 'gs-custom-block', blockType: 'faq', icon: ci('search', 14), label: 'FAQ / Accordion' },
  { tag: 'gs-custom-block', blockType: 'highlights', icon: ci('sparkles', 14), label: 'Highlights-Grid' },
  { tag: 'gs-custom-block', blockType: 'spacer', icon: ci('list', 14), label: 'Trenner / Abstand' },
  { tag: 'gs-cta', blockType: '', icon: ci('bell', 14), label: 'CTA-Banner' },
  { tag: 'gs-feature-cards', blockType: '', icon: ci('sparkles', 14), label: 'Features / Werte' },
  { tag: 'gs-projects-grid', blockType: '', icon: ci('folder', 14), label: 'Projekte-Grid' },
  { tag: 'gs-team-grid', blockType: '', icon: ci('users', 14), label: 'Team-Grid' },
];

const COMPONENT_TYPES = [
  { tag: 'gs-hero', label: 'Hero-Kopfbereich', defaultKey: 'home' },
  { tag: 'gs-feature-cards', label: 'Manifest & Werte-Reihen', defaultKey: 'home' },
  { tag: 'gs-projects-grid', label: 'Projekte-Auswahl', defaultKey: '' },
  { tag: 'gs-marquee', label: 'Marken-Laufband', defaultKey: 'brands' },
  { tag: 'gs-team-grid', label: 'Team & Mitglieder', defaultKey: '' },
  { tag: 'gs-social-feed', label: 'Social-Media Live-Feed (YouTube, Insta & Co.)', defaultKey: 'home' },
  { tag: 'gs-text-block', label: 'Text-Abschnitt', defaultKey: 'about' },
  { tag: 'gs-cta', label: 'Call-to-Action Box', defaultKey: 'join' },
  { tag: 'gs-journal-list', label: 'Journal-Übersicht', defaultKey: '' },
  { tag: 'gs-contact-form', label: 'Formular', defaultKey: 'contact' },
];

const state = {
  user: null,
  bootstrap: false,
  csrf: '',
  tab: 'dashboard', // 'dashboard' | 'pages' | 'projects' | 'members' | 'journal' | 'inbox' | 'framework' | 'media'
  lang: 'de',
  viewport: 'desktop',
  selectedPageKey: 'home',
  // Drill-down states (null = clean list view, number = focused item editor)
  editingSecIdx: null,
  secSubTab: 'content', // 'content' | 'transition'
  editingProjectIdx: null,
  editingMemberIdx: null,
  editingJournalIdx: null,
  inboxSubTab: 'messages', // 'messages' | 'webhook' | 'accounts'
  viewingSubmissionId: null,
  frameworkSubTab: 'brand', // 'brand' | 'nav' | 'portable'
  site: {},
  layout: { pages: {}, themeOverrides: {} },
  pagesDe: {},
  pagesEn: {},
  projectsDe: { items: [] },
  projectsEn: { items: [] },
  membersDe: { items: [] },
  membersEn: { items: [] },
  journal: [],
  images: [],
  submissions: [],
  users: [],
  systemSettings: {
    discord_webhook_url: '',
    discord_role_id: '',
    site_url: '',
  },
  dirty: false,
};

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let _lastErrLogMsg = '';
function reportCmsError(source, message, context = {}, level = 'error') {
  const msg = String(message || '').trim();
  if (!msg || msg === _lastErrLogMsg) return;
  _lastErrLogMsg = msg;
  setTimeout(() => { if (_lastErrLogMsg === msg) _lastErrLogMsg = ''; }, 3000);
  if (!state.user || !state.csrf) return;
  fetch('/api/cms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
    body: JSON.stringify({ action: 'log_error', csrf: state.csrf, source, message: msg, context, level }),
  })
    .then((r) => r.json())
    .then((d) => { if (d?.ok && Array.isArray(d.errorLogs)) state.errorLogs = d.errorLogs; })
    .catch(() => {});
}

window.addEventListener('error', (ev) => {
  reportCmsError('window.onerror', ev?.message || 'Unbekannter JS-Fehler', { file: ev?.filename, line: ev?.lineno });
});
window.addEventListener('unhandledrejection', (ev) => {
  reportCmsError('promise.rejection', ev?.reason?.message || String(ev?.reason || 'Unhandled Rejection'));
});

function toast(msg) {
  let el = document.querySelector('.cms-toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'cms-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.remove(), 2800);
  if (/fehler|fehlgeschlagen|blockiert|error|gesperrt|cooldown|nicht möglich|❌/i.test(String(msg || ''))) {
    reportCmsError('toast', String(msg));
  }
}

function activePagesData() {
  return state.lang === 'en' ? state.pagesEn : state.pagesDe;
}
function activeProjectsData() {
  return state.lang === 'en' ? state.projectsEn : state.projectsDe;
}
function activeMembersData() {
  return state.lang === 'en' ? state.membersEn : state.membersDe;
}

function transitionTitle(id) {
  return TRANSITIONS.find((t) => t.id === id)?.title || 'Direkt';
}

/**
 * Lädt beliebig große Bilder & Videos in 1-MB-Blöcken hoch,
 * damit niemals das 2-MB-Standardlimit von PHP greift.
 */
async function parseJsonResponse(res) {
  const txt = await res.text();
  try {
    return JSON.parse(txt);
  } catch {
    throw new Error(`HTTP ${res.status}: ${txt.replace(/<[^>]+>/g, ' ').trim().slice(0, 140) || 'Ungültige Server-Antwort'}`);
  }
}

async function uploadMediaFile(file, folder = 'backgrounds', onProgress = null) {
  const CHUNK_SIZE = 512 * 1024; // 512 KB pro Request (WAF- & Plesk-kompatibel)
  const totalChunks = Math.max(1, Math.ceil(file.size / CHUNK_SIZE));
  let lastData = null;

  for (let i = 0; i < totalChunks; i++) {
    const start = i * CHUNK_SIZE;
    const end = Math.min(file.size, start + CHUNK_SIZE);
    const chunk = file.slice(start, end);
    const params = new URLSearchParams({
      action: 'upload_chunk',
      folder,
      name: file.name,
      index: String(i),
      total: String(totalChunks),
    });
    const fd = new FormData();
    fd.append('chunk', chunk, file.name);
    fd.append('csrf', state.csrf);

    const res = await fetch('/api/cms.php?' + params.toString(), {
      method: 'POST',
      headers: {
        'X-CSRF-Token': state.csrf,
      },
      body: fd,
    });
    lastData = await parseJsonResponse(res);
    if (!lastData.ok) {
      throw new Error(lastData.error || 'Upload fehlgeschlagen');
    }
    if (lastData.mediaMeta) {
      state.mediaMeta = lastData.mediaMeta;
    }
    if (onProgress) {
      onProgress(Math.round(((i + 1) / totalChunks) * 100));
    }
  }
  return lastData;
}

async function uploadZipFile(file, mode = 'full', onProgress = null) {
  const CHUNK_SIZE = 512 * 1024; // 512 KB Multipart-Chunks
  const totalChunks = Math.max(1, Math.ceil(file.size / CHUNK_SIZE));
  let lastData = null;

  for (let i = 0; i < totalChunks; i++) {
    const start = i * CHUNK_SIZE;
    const end = Math.min(file.size, start + CHUNK_SIZE);
    const chunk = file.slice(start, end);
    const params = new URLSearchParams({
      action: 'import_zip_chunk',
      mode,
      index: String(i),
      total: String(totalChunks),
    });
    const fd = new FormData();
    fd.append('chunk', chunk, file.name);
    fd.append('csrf', state.csrf);

    const res = await fetch('/api/cms.php?' + params.toString(), {
      method: 'POST',
      headers: {
        'X-CSRF-Token': state.csrf,
      },
      body: fd,
    });
    lastData = await parseJsonResponse(res);
    if (!lastData.ok) {
      throw new Error(lastData.error || 'ZIP-Import fehlgeschlagen');
    }
    if (onProgress) {
      onProgress(Math.round(((i + 1) / totalChunks) * 100));
    }
  }
  return lastData;
}

async function loadAll() {
  try {
    const res = await fetch('/api/cms.php', { cache: 'no-store' });
    const data = await parseJsonResponse(res);
    state.user = data.user || null;
  state.bootstrap = Boolean(data.bootstrap);
  state.oidc = data.oidc || { ready: false, allowLocal: true };
  state.csrf = data.csrf || '';
  state.site = data.site || {};
  state.layout = data.layout || { pages: {}, themeOverrides: {} };
  state.pagesDe = data.pagesDe || {};
  state.pagesEn = data.pagesEn || {};
  state.projectsDe = data.projectsDe || { items: [] };
  state.projectsEn = data.projectsEn || { items: [] };
  state.membersDe = data.membersDe || { items: [] };
  state.membersEn = data.membersEn || { items: [] };
  state.journal = data.journal || [];
  state.images = data.images || [];
  state.mediaTrash = data.mediaTrash || [];
  state.mediaMeta = data.mediaMeta || {};
  state.submissions = data.submissions || [];
  state.changelog = data.changelog || { latestId: '', releases: [] };
  state.updateNotice = data.updateNotice || null;
  state.unusedImages = data.unusedImages || [];
  state.snapshots = data.snapshots || [];
  state.auditLog = data.auditLog || [];
  state.health = data.health || [];
  state.seoGeo = data.seoGeo || {};
  state.hasControlHub = Boolean(data.hasControlHub);
  state.masterConsent = Boolean(data.masterConsent);
  state.masterConsentAt = data.masterConsentAt || '';
  state.errorLogs = data.errorLogs || [];
  state.activeSessions = data.activeSessions || [];
  state.totpEnabled = Boolean(data.totpEnabled);
  state.users = data.users || [];
  state.systemSettings = data.systemSettings || { discord_webhook_url: '', discord_role_id: '', site_url: '' };
  const serverUiTheme = data.uiTheme || state.systemSettings?.nordik_ui_theme;
  if (serverUiTheme === 'nordic' || serverUiTheme === 'default') {
    applyNordikUiTheme(serverUiTheme);
  }
  renderApp();
  } catch (err) {
    hideCmsSplash();
    const root = document.getElementById('gs-cms-app');
    if (root) {
      root.innerHTML = `<div class="cms-login"><div class="cms-login__card"><h2>Nordik-Ladefehler</h2><p style="color:var(--danger); font-size:13px;">${esc(err?.message || 'Unbekannter Fehler')}</p><button type="button" class="btn btn--primary" onclick="location.reload()">Neu laden</button></div></div>`;
    }
  }
}

function syncPreview(scrollSecId = null) {
  const iframe = document.getElementById('cms-preview-iframe');
  if (!iframe || !iframe.contentWindow) return;
  iframe.contentWindow.postMessage(
    {
      type: 'GS_CMS_LIVE_UPDATE',
      pageKey: state.selectedPageKey,
      site: state.site,
      layout: state.layout,
      pagesDe: state.pagesDe,
      pagesEn: state.pagesEn,
      projectsDe: state.projectsDe,
      projectsEn: state.projectsEn,
      membersDe: state.membersDe,
      membersEn: state.membersEn,
    },
    '*'
  );
  if (state.tab === 'journal' && state.editingJournalIdx !== null && state.journal[state.editingJournalIdx]) {
    iframe.contentWindow.postMessage(
      {
        type: 'GS_CMS_JOURNAL_PREVIEW',
        post: state.journal[state.editingJournalIdx],
      },
      '*'
    );
  }
  if (scrollSecId) {
    setTimeout(() => {
      iframe.contentWindow?.postMessage({ type: 'GS_CMS_SCROLL_TO', secId: scrollSecId }, '*');
    }, 60);
  }
}

function setPreviewFrameUrl(url) {
  const iframe = document.getElementById('cms-preview-iframe');
  const label = document.getElementById('cms-preview-url-label');
  if (iframe) {
    try {
      const target = new URL(url, location.origin);
      const current = iframe.src ? new URL(iframe.src, location.origin) : null;
      if (!current || (current.pathname + current.search) !== (target.pathname + target.search)) {
        iframe.src = url;
      }
    } catch {
      if (!iframe.src.endsWith(url)) iframe.src = url;
    }
  }
  if (label) {
    label.textContent = url.replace(/[?&]cms_preview=1/, '');
  }
}

async function saveAll() {
  const btn = document.getElementById('cms-save-btn');
  if (btn) btn.textContent = 'Speichert…';

  const res = await fetch('/api/cms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
    body: JSON.stringify({
      action: 'save_all',
      csrf: state.csrf,
      site: state.site,
      layout: state.layout,
      pagesDe: state.pagesDe,
      pagesEn: state.pagesEn,
      projectsDe: state.projectsDe,
      projectsEn: state.projectsEn,
      membersDe: state.membersDe,
      membersEn: state.membersEn,
      journal: state.journal,
      systemSettings: state.systemSettings,
    }),
  });
  const data = await res.json();
  if (data.ok) {
    state.dirty = false;
    if (Array.isArray(data.journal)) {
      state.journal = data.journal;
    }
    if (Array.isArray(data.unusedImages)) {
      state.unusedImages = data.unusedImages;
    }
    if (Array.isArray(data.snapshots)) {
      state.snapshots = data.snapshots;
    }
    if (Array.isArray(data.auditLog)) {
      state.auditLog = data.auditLog;
    }
    if (data.systemSettings) {
      state.systemSettings = data.systemSettings;
    }
    if (data.seoGeo) {
      state.seoGeo = data.seoGeo;
    }
    if (data.geminiSeo) {
      state.lastGeminiStats = data.geminiSeo;
    }
    updateSaveBtn();
    const savedLabel = data.savedAt ? ` (${data.savedAt})` : '';
    toast('✓ Gespeichert' + savedLabel + (data.autoTranslateQueued ? ' · Gemini übersetzt im Hintergrund…' : ''));
    if (data.autoTranslateQueued) {
      startGeminiProgressPoll();
    }
    if (state.tab === 'journal' && state.editingJournalIdx !== null && state.journal[state.editingJournalIdx]) {
      const post = state.journal[state.editingJournalIdx];
      setPreviewFrameUrl(`/de/journal/${post.slug}?cms_preview=1`);
      renderSidebar();
    } else {
      syncPreview();
    }

    if (data.needsBgEnrich) {
      fetch('/api/cms.php', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'run_bg_enrich', csrf: state.csrf }),
      })
        .then((r) => r.json())
        .then((bg) => {
          if (!bg?.ok) return;
          if (bg.seoGeo) state.seoGeo = bg.seoGeo;
          if (bg.mediaMeta) state.mediaMeta = bg.mediaMeta;
          if (bg.projectsEn) state.projectsEn = bg.projectsEn;
          if (Array.isArray(bg.journal) && !state.dirty) state.journal = bg.journal;
          if (Array.isArray(bg.submissions)) state.submissions = bg.submissions;
          if (bg.geminiSeo) state.lastGeminiStats = bg.geminiSeo;
        })
        .catch(() => {});
    }
  } else {
    updateSaveBtn();
    toast('Fehler: ' + (data.error || 'Unbekannt'));
  }
}

function markDirty() {
  state.dirty = true;
  updateSaveBtn();
}

function updateSaveBtn() {
  const btn = document.getElementById('cms-save-btn');
  if (btn) btn.textContent = state.dirty ? '● Speichern' : '✓ Gespeichert';
  const resetBtn = document.getElementById('nk-topbar-reset-btn');
  if (resetBtn) resetBtn.hidden = !state.dirty;
}

function currentPreviewUrl() {
  const pageCfg = state.layout?.pages?.[state.selectedPageKey];
  const basePath = state.lang === 'en' ? (pageCfg?.pathEn || '/en/') : (pageCfg?.pathDe || '/de/');
  return `${basePath}?cms_preview=1`;
}

function isAdmin() {
  return (state.user?.role || 'admin') === 'admin';
}

function renderApp() {
  const root = document.getElementById('gs-cms-app');
  if (!root) return;

  const verVal = String(state.site?.version || state.changelog?.releases?.[0]?.version || '2.1.0').trim().replace(/^v/i, '');

  if (!state.user) {
    if (state.bootstrap) {
      root.innerHTML = `
        <div class="cms-login">
          <div class="cms-login__card">
            <div class="cms-login__logo">${NORDIK_SYSTEM_LOGO_SVG}</div>
            <h1 style="font-family:var(--font-display); font-size:1.35rem; margin-bottom:0.35rem;">Gamet Studios Nordik ${verVal ? `<span style="font-size:0.85rem; color:var(--fg-subtle); font-weight:500;">v${esc(verVal)}</span>` : ''}</h1>
            <p style="color:var(--fg-muted); font-size:13px; margin-bottom:1.5rem;">
              Willkommen! Es gibt noch keinen Account für diese Webseite. Lege jetzt den ersten Administrator-Account an.
            </p>
            <form id="cms-bootstrap-form" style="display:flex; flex-direction:column; gap:0.85rem;">
              <div class="cms-field">
                <label>Dein Name</label>
                <input type="text" name="name" placeholder="z. B. Max Mustermann" required />
              </div>
              <div class="cms-field">
                <label>E-Mail-Adresse</label>
                <input type="email" name="email" placeholder="name@domain.de" required />
              </div>
              <div class="cms-field">
                <label>Passwort <span class="hint">mind. 8 Zeichen</span></label>
                <input type="password" name="password" minlength="8" required />
              </div>
              <div id="cms-login-err" style="color:var(--danger); font-size:12px; display:none;"></div>
              <button type="submit" class="btn btn--primary" style="width:100%; margin-top:0.25rem;">Account anlegen & Nordik starten</button>
            </form>
          </div>
        </div>
      `;

      document.getElementById('cms-bootstrap-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const btn = form.querySelector('button[type="submit"]');
        const err = document.getElementById('cms-login-err');
        if (err) {
          err.style.display = 'none';
          err.textContent = '';
        }
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Konto wird angelegt…';
        }
        try {
          const fd = new FormData(form);
          const res = await fetch('/api/cms.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'bootstrap_first_user',
              name: fd.get('name'),
              email: fd.get('email'),
              password: fd.get('password'),
            }),
          });
          const data = await parseJsonResponse(res);
          if (data.ok) {
            await loadAll();
            return;
          }
          if (err) {
            err.style.display = 'block';
            err.textContent = data.error || 'Fehler beim Anlegen des Accounts';
          }
        } catch (ex) {
          if (err) {
            err.style.display = 'block';
            err.textContent = ex?.message || 'Verbindungsfehler beim Anlegen des Accounts';
          }
        }
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Account anlegen & Nordik starten';
        }
      });
      return;
    }

    const oidcErr = new URLSearchParams(location.search).get('oidc_error') || '';
    const resetTokenParam = new URLSearchParams(location.search).get('reset_token') || '';
    const oidcReady = Boolean(state.oidc?.ready);
    const allowLocal = state.oidc?.allowLocal !== false;

    const localFormHtml = `
      <form id="cms-login-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="cms-field">
          <label>E-Mail</label>
          <input type="email" name="email" placeholder="deine@email.de" autocomplete="email" required />
        </div>
        <div class="cms-field">
          <label>Passwort</label>
          <input type="password" name="password" placeholder="••••••••" autocomplete="current-password" required />
        </div>
        <div class="cms-field" id="cms-login-totp-wrap" style="display:none;">
          <label>2FA-Code (Authenticator-App)</label>
          <input type="text" name="totp_code" id="cms-login-totp" inputmode="numeric" maxlength="6" placeholder="123456" autocomplete="one-time-code" />
        </div>
        <div id="cms-login-err" style="color:var(--danger); font-size:12px; display:${!oidcReady && oidcErr ? 'block' : 'none'};">${!oidcReady && oidcErr ? esc(oidcErr) : ''}</div>
        <button type="submit" class="btn ${oidcReady ? 'btn--secondary' : 'btn--primary'}" style="width:100%; margin-top:0.25rem;">Anmelden</button>
        <button type="button" id="cms-open-reset-btn" style="background:none; border:none; color:var(--fg-muted); font-size:12px; cursor:pointer; padding:0.15rem 0; text-align:center;">
          Passwort vergessen?
        </button>
      </form>
      <form id="cms-reset-form" style="display:${resetTokenParam ? 'flex' : 'none'}; flex-direction:column; gap:0.8rem; margin-top:0.85rem; padding-top:0.85rem; border-top:1px solid var(--border);">
        <div style="font-size:12.5px; font-weight:600;">Passwort per E-Mail zurücksetzen</div>
        <div class="cms-field">
          <label>Team E-Mail</label>
          <input type="email" id="cms-reset-email" placeholder="name@gametstudios.media" />
        </div>
        <button type="button" id="cms-send-reset-btn" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center;">Reset-Link anfordern</button>
        <div class="cms-field">
          <label>Reset-Code (aus E-Mail)</label>
          <input type="text" id="cms-reset-token" value="${esc(resetTokenParam)}" placeholder="Code einfügen..." />
        </div>
        <div class="cms-field">
          <label>Neues Passwort (mind. 8 Zeichen)</label>
          <input type="password" id="cms-reset-newpw" placeholder="••••••••" />
        </div>
        <div id="cms-reset-msg" style="font-size:12px; color:var(--fg-muted); display:none;"></div>
        <button type="submit" class="btn btn--primary btn--sm" style="width:100%; justify-content:center;">Neues Passwort speichern</button>
      </form>
    `;

    root.innerHTML = `
      <div class="cms-login">
        <div class="cms-login__card">
          <div class="cms-login__logo">${NORDIK_SYSTEM_LOGO_SVG}</div>
          <h1 style="font-family:var(--font-display); font-size:1.35rem; margin-bottom:0.35rem;">Gamet Studios Nordik ${verVal ? `<span style="font-size:0.85rem; color:var(--fg-subtle); font-weight:500;">v${esc(verVal)}</span>` : ''}</h1>
          <p style="color:var(--fg-muted); font-size:13px; margin-bottom:1.5rem;">
            ${oidcReady
              ? 'Melde dich zentral über <strong>Authentik SSO</strong> an, um Seiten, Übergänge, Journal-Posts, Postfach und Einstellungen zu verwalten.'
              : 'Melde dich mit deinem Team-Account an, um Seiten, Übergänge, Journal-Posts, Postfach und Einstellungen zu verwalten.'}
          </p>
          ${oidcReady ? `
            ${oidcErr ? `<div style="color:var(--danger); font-size:12px; margin-bottom:0.85rem; padding:0.6rem 0.75rem; border:1px solid rgba(239,68,68,0.35); border-radius:8px; background:rgba(239,68,68,0.08);">${esc(oidcErr)}</div>` : ''}
            <a href="/api/oidc.php?action=login&app=cms" class="btn btn--primary" style="width:100%; justify-content:center; text-decoration:none;">
              Mit Authentik anmelden
            </a>
            ${allowLocal ? `
              <details style="margin-top:1.1rem; border-top:1px solid var(--border); padding-top:0.85rem;">
                <summary style="cursor:pointer; font-size:12px; color:var(--fg-subtle); text-align:center;">Lokaler Notfall-Login</summary>
                <div style="margin-top:0.85rem;">${localFormHtml}</div>
              </details>
            ` : ''}
          ` : localFormHtml}
          <div style="margin-top:1.25rem; text-align:center;">
            <a href="/de/" style="font-size:12px; color:var(--fg-subtle);">← Zurück zur Webseite</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('cms-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          email: fd.get('email'),
          password: fd.get('password'),
          totp_code: fd.get('totp_code') || '',
        }),
      });
      const data = await res.json();
      if (data.ok) {
        await loadAll();
      } else {
        if (data.totp_required) {
          const tw = document.getElementById('cms-login-totp-wrap');
          if (tw) tw.style.display = 'flex';
          document.getElementById('cms-login-totp')?.focus();
        }
        const err = document.getElementById('cms-login-err');
        if (err) {
          err.style.display = 'block';
          err.textContent = data.error || 'Login fehlgeschlagen';
        }
      }
    });

    document.getElementById('cms-open-reset-btn')?.addEventListener('click', () => {
      const f = document.getElementById('cms-reset-form');
      if (f) f.style.display = f.style.display === 'none' ? 'flex' : 'none';
    });

    document.getElementById('cms-send-reset-btn')?.addEventListener('click', async () => {
      const email = (document.getElementById('cms-reset-email')?.value || '').trim();
      const msgEl = document.getElementById('cms-reset-msg');
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'forgot_password', email }),
      });
      const data = await res.json();
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = data.ok ? '#4ade80' : 'var(--danger)';
        msgEl.textContent = data.ok ? (data.message || 'E-Mail gesendet.') : (data.error || 'Fehler beim Senden');
      }
    });

    document.getElementById('cms-reset-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const token = (document.getElementById('cms-reset-token')?.value || '').trim();
      const password = document.getElementById('cms-reset-newpw')?.value || '';
      const msgEl = document.getElementById('cms-reset-msg');
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset_password', token, password }),
      });
      const data = await res.json();
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = data.ok ? '#4ade80' : 'var(--danger)';
        msgEl.textContent = data.ok ? '✓ Passwort aktualisiert! Du kannst dich jetzt oben anmelden.' : (data.error || 'Reset fehlgeschlagen');
      }
    });

    hideCmsSplash();
    return;
  }

  const previewUrl = currentPreviewUrl();
  const cleanLiveUrl = previewUrl.replace('?cms_preview=1', '');
  const admin = isAdmin();
  if (!admin && state.tab === 'framework') {
    state.tab = 'pages';
  }
  const roleLabel = admin ? 'Admin' : 'Editor';
  const unreadCount = (state.submissions || []).filter((s) => !s.read_at).length;
  const projectsCount = (state.lang === 'en' ? state.projectsEn : state.projectsDe)?.items?.length || 0;
  const membersCount = (state.lang === 'en' ? state.membersEn : state.membersDe)?.items?.length || 0;
  const journalCount = (state.journal || []).length;
  const mediaCount = (state.images || []).length;
  const tabLabels = {
    dashboard: 'Startseite',
    pages: 'Seiten',
    projects: 'Projekte',
    members: 'Mitglieder',
    journal: 'Journal',
    inbox: 'Postfach',
    media: 'Medien',
    redirects: 'Weiterleitungen & 404',
    snapshots: 'Verlauf & Snapshots',
    design: 'Design & Tokens',
    framework: 'Einstellungen & System',
  };
  const currentTabLabel = tabLabels[state.tab] || 'Startseite';
  const userInitials = String(state.user?.name || 'U')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase();
  const isRailCollapsed = (() => {
    try { return localStorage.getItem('nk_rail_collapsed') === '1'; } catch { return false; }
  })();

  const isStudioMode = state.tab === 'pages' && !!state.pageEditorOpen;
  const isPanelCollapsed = !!state.studioPanelCollapsed;
  const pagesMap = state.layout?.pages || {};

  root.innerHTML = `
    <div class="cms-shell is-enterprise ${isRailCollapsed ? 'is-rail-collapsed' : ''} ${isStudioMode ? 'is-studio-mode' : ''} ${isPanelCollapsed ? 'is-panel-collapsed' : ''}" id="nk-shell">
      <aside class="nk-rail" aria-label="Nordik Navigation">
        <div class="nk-rail__head">
          <a href="/de/" class="nk-rail__brand" title="Gamet Studios Nordik — Zur Website">
            <span class="nordik-logo-mark">${NORDIK_LOGO_SVG}</span>
          </a>
          <button type="button" id="nk-rail-toggle" class="nk-icon-btn" title="Seitenleiste ein-/ausklappen">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          </button>
        </div>

        <button type="button" id="cms-cmdk-btn" class="nk-rail__search" title="Befehls-Suche öffnen (Cmd+K / Strg+K)">
          <span style="display:inline-flex; align-items:center; gap:0.5rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span class="nk-rail__label">Suchen</span>
          </span>
          <span class="nk-rail__kbd">⌘K</span>
        </button>

        <nav class="nk-rail__nav">
          <div class="nk-rail__group">
            <div class="nk-rail__group-title">Workspace</div>
            <button type="button" class="nk-nav-item ${state.tab === 'dashboard' ? 'is-active' : ''}" data-tab="dashboard">
              <span class="nk-nav-item__left">${ci('dashboard', 15)} <span class="nk-rail__label">Startseite</span></span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'pages' ? 'is-active' : ''}" data-tab="pages">
              <span class="nk-nav-item__left">${ci('file', 15)} <span class="nk-rail__label">Seiten</span></span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'inbox' ? 'is-active' : ''}" data-tab="inbox">
              <span class="nk-nav-item__left">${ci('mail', 15)} <span class="nk-rail__label">Postfach</span></span>
              ${unreadCount > 0 ? `<span id="cms-unread-pill" class="nk-rail__count is-alert">${unreadCount}</span>` : `<span class="nk-rail__count">${(state.submissions || []).length}</span>`}
            </button>
          </div>

          <div class="nk-rail__group">
            <div class="nk-rail__group-title">Inhalte</div>
            <button type="button" class="nk-nav-item ${state.tab === 'projects' ? 'is-active' : ''}" data-tab="projects">
              <span class="nk-nav-item__left">${ci('briefcase', 15)} <span class="nk-rail__label">Projekte</span></span>
              <span class="nk-rail__count">${projectsCount}</span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'members' ? 'is-active' : ''}" data-tab="members">
              <span class="nk-nav-item__left">${ci('users', 15)} <span class="nk-rail__label">Mitglieder</span></span>
              <span class="nk-rail__count">${membersCount}</span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'journal' ? 'is-active' : ''}" data-tab="journal">
              <span class="nk-nav-item__left">${ci('book', 15)} <span class="nk-rail__label">Journal</span></span>
              <span class="nk-rail__count">${journalCount}</span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'media' ? 'is-active' : ''}" data-tab="media">
              <span class="nk-nav-item__left">${ci('image', 15)} <span class="nk-rail__label">Medien</span></span>
              <span class="nk-rail__count">${mediaCount}</span>
            </button>
            <button type="button" class="nk-nav-item ${state.tab === 'redirects' ? 'is-active' : ''}" data-tab="redirects">
              <span class="nk-nav-item__left">${ci('external', 15)} <span class="nk-rail__label">Weiterleitungen</span></span>
            </button>
          </div>

          ${admin ? `
          <div class="nk-rail__group">
            <div class="nk-rail__group-title">System</div>
            <button type="button" class="nk-nav-item ${state.tab === 'framework' ? 'is-active' : ''}" data-tab="framework">
              <span class="nk-nav-item__left">${ci('settings', 15)} <span class="nk-rail__label">Einstellungen</span></span>
            </button>
          </div>` : ''}
        </nav>

        <div class="nk-rail__foot">
          <div class="nk-rail__meta-row">
            <button type="button" id="cms-changelog-btn" class="nk-pill-btn" title="System-Version &amp; Neuigkeiten anzeigen">
              Nordik v${esc(verVal)}
            </button>
            <button type="button" id="cms-onboarding-btn" class="nk-pill-btn" title="Kurzanleitung öffnen">
              Hilfe
            </button>
          </div>
          <div class="nk-rail__user">
            <div class="nk-rail__user-left">
              <span class="nk-avatar">${esc(userInitials)}</span>
              <div class="nk-rail__user-meta">
                <span class="nk-rail__user-name">${esc(state.user.name)}</span>
                <span class="nk-rail__user-role">${roleLabel}</span>
              </div>
            </div>
            <div class="nk-rail__user-actions">
              <button type="button" id="cms-theme-btn" class="nk-icon-btn" title="Dark / Light Mode umschalten">
                ${(document.documentElement.getAttribute('data-theme') || 'dark') === 'light' ? '☾' : '☀︎'}
              </button>
              <button type="button" id="cms-logout-btn" class="nk-icon-btn" title="Abmelden (${esc(state.user.email)})">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div class="nk-main">
      <header class="cms-topbar">
        ${isStudioMode ? `
        <div class="nk-studio-bar-left">
          <button type="button" id="nk-studio-back" class="btn btn--secondary btn--sm">← Alle Seiten</button>
          <select id="nk-studio-page-switch" class="nk-studio-select" title="Seite wechseln">
            ${Object.entries(pagesMap).map(([k, cfg]) => `<option value="${esc(k)}" ${k === state.selectedPageKey ? 'selected' : ''}>${esc(cfg.label || k)}</option>`).join('')}
          </select>
          <button type="button" id="nk-studio-panel-toggle" class="btn btn--secondary btn--sm" title="Editor-Panel ein-/ausklappen">
            ${isPanelCollapsed ? '▸ Editor einblenden' : '◂ Panel einklappen'}
          </button>
        </div>
        <div style="display:inline-flex; align-items:center; gap:0.4rem;">
          <div class="nk-lang-switch" title="Vorschau-Gerät wählen">
            <button type="button" class="cms-tab ${state.viewport === 'desktop' ? 'is-active' : ''}" data-vp="desktop">Desktop</button>
            <button type="button" class="cms-tab ${state.viewport === 'tablet' ? 'is-active' : ''}" data-vp="tablet">Tablet</button>
            <button type="button" class="cms-tab ${state.viewport === 'mobile' ? 'is-active' : ''}" data-vp="mobile">Mobile</button>
          </div>
          <button type="button" id="nk-undo-btn" class="nk-icon-btn" title="Rückgängig (Layout)" ${(state._undoStack?.length || 0) === 0 ? 'disabled style="opacity:0.35;cursor:default;"' : ''}>↶</button>
          <button type="button" id="nk-redo-btn" class="nk-icon-btn" title="Wiederherstellen (Layout)" ${(state._redoStack?.length || 0) === 0 ? 'disabled style="opacity:0.35;cursor:default;"' : ''}>↷</button>
        </div>
        ` : `
        <div class="nk-breadcrumb">
          <span>Nordik</span>
          <span class="nk-breadcrumb__sep">/</span>
          <span class="nk-breadcrumb__current" id="nk-breadcrumb-current">${esc(currentTabLabel)}</span>
        </div>
        `}

        <div class="cms-topbar__right" style="flex-shrink:0; display:flex; align-items:center; gap:0.55rem;">
          <div class="nk-lang-switch">
            <button type="button" class="cms-tab ${state.lang === 'de' ? 'is-active' : ''}" data-lang="de">DE</button>
            <button type="button" class="cms-tab ${state.lang === 'en' ? 'is-active' : ''}" data-lang="en">EN</button>
          </div>
          <a href="${esc(cleanLiveUrl)}" target="_blank" class="btn btn--secondary btn--sm" style="white-space:nowrap;">${ci('external', 13)} Live</a>
          <button type="button" class="btn btn--secondary btn--sm nk-btn-danger" id="nk-topbar-reset-btn" style="white-space:nowrap;" ${state.dirty ? '' : 'hidden'} title="Alle ungespeicherten Änderungen verwerfen &amp; zurücksetzen">
            ↺ Zurücksetzen
          </button>
          <button type="button" class="btn btn--primary btn--sm" id="cms-save-btn" style="white-space:nowrap;">
            ${state.dirty ? `${ci('upload', 13)} Speichern` : `${ci('check', 13)} Gespeichert`}
          </button>
        </div>
      </header>
      ${(() => {
        const upd = state.updateNotice || {};
        const updVer = String(upd.latestVersion || '');
        let dismissed = false;
        try { dismissed = localStorage.getItem('gs_dismissed_update_' + updVer) === '1'; } catch {}
        if (!upd.hasUpdate || dismissed) return '';
        return `
          <div id="cms-update-banner" style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; padding:0.45rem 1.25rem; background:rgba(45,205,255,0.12); border-bottom:1px solid rgba(45,205,255,0.35); font-size:12.5px;">
            <div style="display:flex; align-items:center; gap:0.5rem;">
              ${ci('rocket', 15)}
              <span><strong>Neues Nordik-Update v${esc(updVer)}</strong> verfügbar${upd.latestTitle ? ` (${esc(upd.latestTitle)})` : ''} — deine Version: v${esc(upd.localVersion || verVal)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              ${admin ? `<button type="button" class="btn btn--primary btn--sm" id="cms-banner-remote-update">Jetzt automatisch updaten</button>` : ''}
              <button type="button" id="cms-banner-dismiss-update" title="Hinweis ausblenden (bleibt im Dashboard sichtbar)" style="background:none; border:none; color:var(--fg-muted); cursor:pointer; font-size:15px; line-height:1; padding:0.2rem 0.35rem;">✕</button>
            </div>
          </div>
        `;
      })()}

      <div class="cms-workspace ${state.tab === 'media' ? 'is-media-mode' : ''}" id="cms-workspace">
        <aside class="cms-sidebar" id="cms-sidebar"></aside>
        <section class="cms-preview">
          <div class="cms-preview-bar">
            <span>Vorschau: <strong id="cms-preview-url-label">${esc(cleanLiveUrl)}</strong> · Klicke auf einen Abschnitt in der Vorschau zum Bearbeiten</span>
            <div style="display:flex; gap:0.25rem;">
              <button type="button" class="cms-tab ${state.viewport === 'desktop' ? 'is-active' : ''}" style="padding:0.2rem 0.6rem; font-size:11.5px;" data-vp="desktop">Desktop</button>
              <button type="button" class="cms-tab ${state.viewport === 'tablet' ? 'is-active' : ''}" style="padding:0.2rem 0.6rem; font-size:11.5px;" data-vp="tablet">Tablet</button>
              <button type="button" class="cms-tab ${state.viewport === 'mobile' ? 'is-active' : ''}" style="padding:0.2rem 0.6rem; font-size:11.5px;" data-vp="mobile">Mobile</button>
            </div>
          </div>
          <div class="cms-preview-stage">
            <iframe id="cms-preview-iframe" class="cms-preview-iframe" data-vp="${esc(state.viewport)}" src="${esc(previewUrl)}"></iframe>
          </div>
        </section>
      </div>
      </div>
    </div>
  `;

  document.getElementById('nk-rail-toggle')?.addEventListener('click', () => {
    const shell = document.getElementById('nk-shell');
    if (!shell) return;
    const collapsed = shell.classList.toggle('is-rail-collapsed');
    try { localStorage.setItem('nk_rail_collapsed', collapsed ? '1' : '0'); } catch {}
  });

  const showNordikDiscardModal = () => new Promise((resolve) => {
    document.getElementById('nk-discard-modal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'nk-discard-modal';
    modal.className = 'nk-modal-overlay';
    modal.innerHTML = `
      <div class="nk-modal-card" role="dialog" aria-modal="true" aria-labelledby="nk-discard-title">
        <div class="nk-modal-badge">Ungespeicherte Änderungen</div>
        <h2 id="nk-discard-title" class="nk-modal-title">Änderungen verwerfen?</h2>
        <p class="nk-modal-desc">
          Du hast Änderungen vorgenommen, die noch nicht gespeichert wurden. Du kannst sie jetzt speichern, verwerfen (auf den letzten Stand zurücksetzen) oder im Editor bleiben.
        </p>
        <div class="nk-modal-actions">
          <button type="button" class="btn btn--secondary" data-nk-choice="cancel">Abbrechen</button>
          <div class="nk-modal-actions__right">
            <button type="button" class="btn btn--secondary nk-btn-danger" data-nk-choice="discard">Verwerfen</button>
            <button type="button" class="btn btn--primary" data-nk-choice="save">Speichern &amp; weiter</button>
          </div>
        </div>
      </div>
    `;
    const close = (choice) => {
      modal.remove();
      resolve(choice);
    };
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close('cancel');
      const btn = e.target.closest('[data-nk-choice]');
      if (btn) close(btn.getAttribute('data-nk-choice'));
    });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        window.removeEventListener('keydown', onKey);
        close('cancel');
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.appendChild(modal);
  });

  const confirmDiscardIfDirty = async () => {
    if (!state.dirty) return true;
    const choice = await showNordikDiscardModal();
    if (choice === 'cancel') return false;
    if (choice === 'save') {
      const saveBtn = document.getElementById('cms-save-btn');
      if (saveBtn) saveBtn.click();
      await new Promise((r) => setTimeout(r, 350));
      return true;
    }
    state.dirty = false;
    state._undoStack = [];
    state._redoStack = [];
    try {
      const res = await fetch('/api/cms.php', { cache: 'no-store' });
      const data = await res.json();
      if (data.ok && data.user) {
        if (data.site) state.site = data.site;
        if (data.layout) state.layout = data.layout;
        if (data.pagesDe) state.pagesDe = data.pagesDe;
        if (data.pagesEn) state.pagesEn = data.pagesEn;
        if (data.projectsDe) state.projectsDe = data.projectsDe;
        if (data.projectsEn) state.projectsEn = data.projectsEn;
        if (data.membersDe) state.membersDe = data.membersDe;
        if (data.membersEn) state.membersEn = data.membersEn;
        if (data.journal) state.journal = data.journal;
      }
    } catch { /* ignore */ }
    toast('↺ Alle ungespeicherten Änderungen verworfen');
    return true;
  };

  document.getElementById('nk-topbar-reset-btn')?.addEventListener('click', async () => {
    if (!(await confirmDiscardIfDirty())) return;
    renderApp();
  });

  document.getElementById('nk-studio-back')?.addEventListener('click', async () => {
    if (!(await confirmDiscardIfDirty())) return;
    state.pageEditorOpen = false;
    state.editingSecIdx = null;
    state.studioPanelCollapsed = false;
    renderApp();
  });

  document.getElementById('nk-studio-panel-toggle')?.addEventListener('click', () => {
    state.studioPanelCollapsed = !state.studioPanelCollapsed;
    const shell = document.getElementById('nk-shell');
    const btn = document.getElementById('nk-studio-panel-toggle');
    if (shell) shell.classList.toggle('is-panel-collapsed', state.studioPanelCollapsed);
    if (btn) btn.textContent = state.studioPanelCollapsed ? '▸ Editor einblenden' : '◂ Panel einklappen';
  });

  document.getElementById('nk-studio-page-switch')?.addEventListener('change', (e) => {
    state.selectedPageKey = e.target.value;
    state.editingSecIdx = null;
    const iframe = document.getElementById('cms-preview-iframe');
    const label = document.getElementById('cms-preview-url-label');
    const url = currentPreviewUrl();
    if (iframe) iframe.src = url;
    if (label) label.textContent = url.replace('?cms_preview=1', '');
    renderSidebar(false);
  });

  document.getElementById('nk-undo-btn')?.addEventListener('click', () => {
    if (!state._undoStack?.length) return;
    if (!state._redoStack) state._redoStack = [];
    state._redoStack.push(JSON.stringify(state.layout));
    state.layout = JSON.parse(state._undoStack.pop());
    markDirty();
    pushPreviewUpdate();
    renderApp();
    toast('↶ Änderung rückgängig gemacht');
  });

  document.getElementById('nk-redo-btn')?.addEventListener('click', () => {
    if (!state._redoStack?.length) return;
    if (!state._undoStack) state._undoStack = [];
    state._undoStack.push(JSON.stringify(state.layout));
    state.layout = JSON.parse(state._redoStack.pop());
    markDirty();
    pushPreviewUpdate();
    renderApp();
    toast('↷ Änderung wiederhergestellt');
  });

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetTab = btn.getAttribute('data-tab') || 'pages';
      if (targetTab !== state.tab && !(await confirmDiscardIfDirty())) return;
      state.tab = targetTab;
      state.pageEditorOpen = false;
      state.studioPanelCollapsed = false;
      state.editingSecIdx = null;
      state.editingProjectIdx = null;
      state.editingMemberIdx = null;
      state.editingJournalIdx = null;
      state.viewingSubmissionId = null;
      renderApp();
    });
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.getAttribute('data-lang') || 'de';
      document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const iframe = document.getElementById('cms-preview-iframe');
      const label = document.getElementById('cms-preview-url-label');
      const url = currentPreviewUrl();
      if (iframe) iframe.src = url;
      if (label) label.textContent = url.replace('?cms_preview=1', '');
      renderSidebar();
    });
  });

  document.querySelectorAll('[data-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewport = btn.getAttribute('data-vp') || 'desktop';
      document.querySelectorAll('[data-vp]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('cms-preview-iframe')?.setAttribute('data-vp', state.viewport);
    });
  });

  document.getElementById('cms-save-btn')?.addEventListener('click', saveAll);
  document.getElementById('cms-preview-iframe')?.addEventListener('load', () => syncPreview());

  document.getElementById('cms-topbar-version')?.addEventListener('input', (e) => {
    state.site.version = e.target.value.trim().replace(/^v/i, '');
    const fwVerInp = document.getElementById('cms-fw-version');
    if (fwVerInp) fwVerInp.value = state.site.version;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-logout-btn')?.addEventListener('click', async () => {
    let redirectUrl = '';
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'logout', csrf: state.csrf }),
      });
      const data = await res.json().catch(() => null);
      if (data?.redirect) redirectUrl = data.redirect;
    } catch {
      // ignore network error on logout
    }
    if (redirectUrl) {
      location.href = redirectUrl;
      return;
    }
    state.user = null;
    toast('✓ Aus Gamet Studios Nordik abgemeldet');
    renderApp();
  });

  document.getElementById('cms-changelog-btn')?.addEventListener('click', () => showChangelogModal(false));
  document.getElementById('cms-cmdk-btn')?.addEventListener('click', openCommandPalette);
  document.getElementById('cms-theme-btn')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyCmsTheme(cur === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('cms-onboarding-btn')?.addEventListener('click', () => showOnboardingModal(true));

  document.getElementById('cms-banner-dismiss-update')?.addEventListener('click', () => {
    const updVer = String(state.updateNotice?.latestVersion || '');
    try { localStorage.setItem('gs_dismissed_update_' + updVer, '1'); } catch {}
    document.getElementById('cms-update-banner')?.remove();
  });
  document.getElementById('cms-banner-remote-update')?.addEventListener('click', (e) => runRemoteCoreUpdate(e.currentTarget));

  renderSidebar();
  hideCmsSplash();
  maybeShowOnboardingModal();
  maybeShowChangelogModal();
}

function applyCmsTheme(mode) {
  const m = mode === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', m);
  try {
    localStorage.setItem('gs_cms_theme', m);
    localStorage.setItem('gametstudios-theme', m);
  } catch { /* ignore */ }
  const btn = document.getElementById('cms-theme-btn');
  if (btn) {
    btn.innerHTML = m === 'light'
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
      : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
    btn.title = m === 'light' ? 'In den Dark Mode wechseln' : 'In den Light Mode wechseln';
    btn.setAttribute('aria-label', btn.title);
  }
  const iframe = document.getElementById('cms-preview-iframe');
  try {
    if (iframe?.contentDocument?.documentElement) {
      iframe.contentDocument.documentElement.setAttribute('data-theme', m);
    }
  } catch { /* ignore */ }
}

// ============================================================================
// Globale Nordik Enterprise Modals (ersetzen ALLE Browser confirm/prompt-Popups)
// ============================================================================
function nkConfirm(message, opts = {}) {
  return new Promise((resolve) => {
    document.getElementById('nk-dialog-modal')?.remove();
    const title = opts.title || 'Bestätigung erforderlich';
    const confirmLabel = opts.confirmLabel || (opts.danger ? 'Löschen' : 'Bestätigen');
    const modal = document.createElement('div');
    modal.id = 'nk-dialog-modal';
    modal.className = 'nk-modal-overlay';
    modal.innerHTML = `
      <div class="nk-modal-card" role="dialog" aria-modal="true">
        <div class="nk-modal-badge">${esc(opts.badge || 'Nordik')}</div>
        <h2 class="nk-modal-title">${esc(title)}</h2>
        <p class="nk-modal-desc">${esc(message)}</p>
        <div class="nk-modal-actions">
          <button type="button" class="btn btn--secondary" data-nk-res="0">Abbrechen</button>
          <div class="nk-modal-actions__right">
            <button type="button" class="btn ${opts.danger ? 'btn--secondary nk-btn-danger' : 'btn--primary'}" data-nk-res="1">${esc(confirmLabel)}</button>
          </div>
        </div>
      </div>
    `;
    const close = (val) => {
      window.removeEventListener('keydown', onKey);
      modal.remove();
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(false);
    };
    window.addEventListener('keydown', onKey);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close(false);
      const b = e.target.closest('[data-nk-res]');
      if (b) close(b.getAttribute('data-nk-res') === '1');
    });
    document.body.appendChild(modal);
    modal.querySelector('[data-nk-res="1"]')?.focus();
  });
}

function nkPrompt(message, defaultValue = '', opts = {}) {
  return new Promise((resolve) => {
    document.getElementById('nk-dialog-modal')?.remove();
    const title = opts.title || 'Eingabe';
    const confirmLabel = opts.confirmLabel || 'Erstellen';
    const modal = document.createElement('div');
    modal.id = 'nk-dialog-modal';
    modal.className = 'nk-modal-overlay';
    modal.innerHTML = `
      <form class="nk-modal-card" role="dialog" aria-modal="true" id="nk-prompt-form">
        <div class="nk-modal-badge">${esc(opts.badge || 'Nordik')}</div>
        <h2 class="nk-modal-title">${esc(title)}</h2>
        <p class="nk-modal-desc">${esc(message)}</p>
        <input type="text" id="nk-prompt-input" value="${esc(defaultValue)}" placeholder="${esc(opts.placeholder || '')}" style="width:100%; padding:0.65rem 0.85rem; font-size:13.5px; border-radius:10px;" required />
        <div class="nk-modal-actions">
          <button type="button" class="btn btn--secondary" id="nk-prompt-cancel">Abbrechen</button>
          <div class="nk-modal-actions__right">
            <button type="submit" class="btn btn--primary">${esc(confirmLabel)}</button>
          </div>
        </div>
      </form>
    `;
    const close = (val) => {
      window.removeEventListener('keydown', onKey);
      modal.remove();
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(null);
    };
    window.addEventListener('keydown', onKey);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close(null);
    });
    modal.querySelector('#nk-prompt-cancel')?.addEventListener('click', () => close(null));
    modal.querySelector('#nk-prompt-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      close(modal.querySelector('#nk-prompt-input')?.value ?? '');
    });
    document.body.appendChild(modal);
    const inp = modal.querySelector('#nk-prompt-input');
    if (inp) { inp.focus(); inp.select(); }
  });
}

function applyNordikUiTheme(style) {
  const s = style === 'nordic' ? 'nordic' : 'default';
  document.documentElement.setAttribute('data-ui-theme', s);
  try {
    localStorage.setItem('gs_nordik_ui_theme', s);
  } catch { /* ignore */ }
}

(() => {
  try {
    const saved = localStorage.getItem('gs_cms_theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
    const savedUi = localStorage.getItem('gs_nordik_ui_theme');
    if ((savedUi === 'nordic' || savedUi === 'default') && !document.documentElement.getAttribute('data-ui-theme')) {
      document.documentElement.setAttribute('data-ui-theme', savedUi);
    }
  } catch { /* ignore */ }
})();

function maybeShowOnboardingModal() {
  if (!state.masterConsent) {
    showOnboardingModal(true);
    return;
  }
  try {
    if (localStorage.getItem('gs_cms_onboarding_done') === '1') return;
  } catch {
    return;
  }
  showOnboardingModal(false);
}

function showOnboardingModal(forceConsent = false) {
  document.getElementById('cms-onboarding-modal')?.remove();
  const needsConsent = !state.masterConsent || Boolean(forceConsent && !state.masterConsent);
  const currentName = state.site?.brand?.name || 'Gamet Studios';
  let chosenTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  let chosenClean = Boolean(state.layout?.themeOverrides?.cleanDesign);
  let step = needsConsent ? 1 : 2;

  const modal = document.createElement('div');
  modal.id = 'cms-onboarding-modal';
  modal.className = 'cms-onb-overlay';
  document.body.appendChild(modal);

  const renderStep = () => {
    const canClose = !needsConsent || state.masterConsent;
    const progressPct = step === 1 ? '33%' : step === 2 ? '66%' : '100%';
    modal.innerHTML = `
      <div class="cms-onb-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; margin-bottom:1rem;">
          <div style="display:flex; align-items:center; gap:0.65rem;">
            <div class="nordik-logo-mark" style="height:1.25rem; color:${chosenTheme === 'light' ? '#1d1b47' : '#ffffff'};">${NORDIK_LOGO_SVG}</div>
            <div>
              <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent); font-weight:700;">Schritt ${step} von 3</div>
              <div style="font-size:16px; font-weight:700;">Gamet Studios Nordik Onboarding</div>
            </div>
          </div>
          ${canClose ? `<button type="button" class="cms-modal__close" id="cms-onb-close" aria-label="Schließen">✕</button>` : `<span style="font-size:11px; color:var(--fg-subtle); border:1px solid var(--border); border-radius:99px; padding:0.2rem 0.6rem;">Pflicht-Einwilligung</span>`}
        </div>

        <div style="height:4px; border-radius:999px; background:var(--border); overflow:hidden; margin-bottom:1.5rem;">
          <div style="width:${progressPct}; height:100%; background:var(--accent); transition:width 320ms cubic-bezier(0.22,1,0.36,1);"></div>
        </div>

        ${step === 1 ? `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h2 style="margin:0; font-size:22px;">Datenschutz &amp; System-Einwilligung</h2>
            <p style="margin:0; font-size:13.5px; color:var(--fg-muted); line-height:1.6;">
              Bevor sich Nordik mit dem <strong>Gamet Studios Masterserver</strong> oder dem <strong>Cloud Core</strong> verbindet, lies bitte diesen Hinweis und bestätige ihn:
            </p>
            <div style="padding:1rem 1.1rem; border:1px solid rgba(var(--accent-rgb),0.35); border-radius:12px; background:rgba(var(--accent-rgb),0.06); font-size:13px; line-height:1.6; display:flex; flex-direction:column; gap:0.55rem;">
              <div>• <strong>Zugriff &amp; Prüfung:</strong> Gamet Studios kann diese Webseite zu Support-, Lizenz- und Sicherheitszwecken aufrufen.</div>
              <div>• <strong>IP-Speicherung:</strong> Die IP-Adresse und Domain dieser Webseite werden auf dem Gamet Studios Masterserver gespeichert.</div>
              <div>• <strong>Remote-Sperre:</strong> Bei Lizenzverstößen oder Sicherheitsvorfällen kann Gamet Studios diese Nordik-Instanz jederzeit remote sperren.</div>
              <div>• <strong>Keine Vorab-Verbindung:</strong> Erst nach deiner Einwilligung verbindet sich Nordik mit Masterserver &amp; Cloud Core und wird freigeschaltet.</div>
            </div>
            <label style="display:flex; align-items:flex-start; gap:0.6rem; cursor:pointer; font-size:13px; padding:0.65rem 0.85rem; border:1px solid var(--border); border-radius:10px; background:var(--bg-card);">
              <input type="checkbox" id="cms-onb-consent-chk" ${state.masterConsent ? 'checked' : ''} style="margin-top:0.2rem;" />
              <span>Ich habe den Datenschutz- und Systemhinweis verstanden und willige ein, dass Gamet Studios die IP-Adresse speichert, die Seite aufrufen und bei Bedarf remote sperren darf.</span>
            </label>
            <div id="cms-onb-consent-err" style="display:none; color:var(--danger); font-size:12.5px;"></div>
            <div style="display:flex; justify-content:flex-end; margin-top:0.25rem;">
              <button type="button" class="btn btn--primary" id="cms-onb-consent-btn">Einwilligen &amp; Weiter →</button>
            </div>
          </div>
        ` : step === 2 ? `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h2 style="margin:0; font-size:22px;">Projektname &amp; Erscheinungsbild</h2>
            <div class="cms-field">
              <label>Projekt- / Markenname</label>
              <input type="text" id="cms-onb-project-name" value="${esc(currentName)}" placeholder="z. B. Gamet Studios" />
            </div>
            <div class="cms-field">
              <label>Dark / White Mode</label>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">
                <button type="button" class="btn ${chosenTheme === 'dark' ? 'btn--primary' : 'btn--secondary'}" id="cms-onb-theme-dark" style="justify-content:center;">Dark Mode</button>
                <button type="button" class="btn ${chosenTheme === 'light' ? 'btn--primary' : 'btn--secondary'}" id="cms-onb-theme-light" style="justify-content:center;">White Mode</button>
              </div>
            </div>
            <label style="display:flex; align-items:center; gap:0.6rem; cursor:pointer; font-size:13px; padding:0.75rem 0.9rem; border:1px solid var(--border); border-radius:10px; background:var(--bg-card);">
              <input type="checkbox" id="cms-onb-clean-chk" ${chosenClean ? 'checked' : ''} />
              <span><strong>Komplett cleanes Design</strong> (ohne Farbpunkte, Glows oder Verläufe)</span>
            </label>
            <div style="display:flex; justify-content:space-between; margin-top:0.25rem;">
              <button type="button" class="btn btn--secondary btn--sm" id="cms-onb-back-1">← Zurück</button>
              <button type="button" class="btn btn--primary" id="cms-onb-next-3">Weiter zur Übersicht →</button>
            </div>
          </div>
        ` : `
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <h2 style="margin:0; font-size:22px;">Wo findest du was?</h2>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.75rem;">
              <div style="padding:0.9rem; border:1px solid var(--border); border-radius:12px; background:var(--bg-card);">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:0.25rem;">1. Seiten &amp; Live-Editor</div>
                <div style="font-size:12.5px; color:var(--fg-muted); line-height:1.5;">Rechts in der Live-Vorschau direkt auf Texte oder Buttons klicken, links Sektionen anordnen.</div>
              </div>
              <div style="padding:0.9rem; border:1px solid var(--border); border-radius:12px; background:var(--bg-card);">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:0.25rem;">2. Projekte, Mitglieder &amp; Journal</div>
                <div style="font-size:12.5px; color:var(--fg-muted); line-height:1.5;">Portfolio, Team-Profile &amp; Artikel inkl. YouTube/Vimeo-Videos &amp; Journal-Suchleiste.</div>
              </div>
              <div style="padding:0.9rem; border:1px solid var(--border); border-radius:12px; background:var(--bg-card);">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:0.25rem;">3. Medien-Manager</div>
                <div style="font-size:12.5px; color:var(--fg-muted); line-height:1.5;">Vollbild-Dateimanager mit Ordnerstruktur, WebP-Optimierung &amp; Drag-and-Drop.</div>
              </div>
              <div style="padding:0.9rem; border:1px solid var(--border); border-radius:12px; background:var(--bg-card);">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:0.25rem;">4. Postfach &amp; System</div>
                <div style="font-size:12.5px; color:var(--fg-muted); line-height:1.5;">1-Klick-PDF-Exporte, Error-Log, SMTP-Mail, Gemini SEO/GEO, Cloud Core &amp; Theme-Design.</div>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; margin-top:0.25rem;">
              <button type="button" class="btn btn--secondary btn--sm" id="cms-onb-back-2">← Zurück</button>
              <button type="button" class="btn btn--primary" id="cms-onb-save">Fertig &amp; Loslegen ✓</button>
            </div>
          </div>
        `}
      </div>
    `;

    const closeAndMark = () => {
      if (!state.masterConsent) return;
      try { localStorage.setItem('gs_cms_onboarding_done', '1'); } catch { /* ignore */ }
      modal.remove();
    };
    document.getElementById('cms-onb-close')?.addEventListener('click', closeAndMark);

    if (step === 1) {
      document.getElementById('cms-onb-consent-btn')?.addEventListener('click', async () => {
        const chk = document.getElementById('cms-onb-consent-chk');
        const errEl = document.getElementById('cms-onb-consent-err');
        if (!chk?.checked) {
          if (errEl) {
            errEl.style.display = 'block';
            errEl.textContent = 'Bitte bestätige zuerst die Datenschutz- und System-Einwilligung.';
          }
          return;
        }
        const btn = document.getElementById('cms-onb-consent-btn');
        if (btn) btn.disabled = true;
        try {
          const res = await fetch('/api/cms.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
            body: JSON.stringify({ action: 'accept_master_consent', csrf: state.csrf }),
          });
          const data = await res.json();
          if (!data.ok) throw new Error(data.error || 'Einwilligung fehlgeschlagen');
          if (data.hubDisabled) {
            modal.remove();
            location.reload();
            return;
          }
          state.masterConsent = true;
          state.masterConsentAt = data.masterConsentAt || '';
          step = 2;
          renderStep();
        } catch (e) {
          if (errEl) {
            errEl.style.display = 'block';
            errEl.textContent = e?.message || 'Fehler bei der Einwilligung';
          }
          if (btn) btn.disabled = false;
        }
      });
    } else if (step === 2) {
      document.getElementById('cms-onb-theme-dark')?.addEventListener('click', () => {
        chosenTheme = 'dark';
        applyCmsTheme('dark');
        renderStep();
      });
      document.getElementById('cms-onb-theme-light')?.addEventListener('click', () => {
        chosenTheme = 'light';
        applyCmsTheme('light');
        renderStep();
      });
      document.getElementById('cms-onb-back-1')?.addEventListener('click', () => { step = 1; renderStep(); });
      document.getElementById('cms-onb-next-3')?.addEventListener('click', () => {
        const nm = (document.getElementById('cms-onb-project-name')?.value || '').trim();
        if (nm) {
          if (!state.site.brand) state.site.brand = {};
          state.site.brand.name = nm;
        }
        chosenClean = Boolean(document.getElementById('cms-onb-clean-chk')?.checked);
        if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
        state.layout.themeOverrides.cleanDesign = chosenClean;
        step = 3;
        renderStep();
      });
    } else if (step === 3) {
      document.getElementById('cms-onb-back-2')?.addEventListener('click', () => { step = 2; renderStep(); });
      document.getElementById('cms-onb-save')?.addEventListener('click', async () => {
        applyCmsTheme(chosenTheme);
        markDirty();
        await saveAll();
        closeAndMark();
      });
    }
  };

  renderStep();
}

const cmsSplashStart = performance.now();
const cmsNoSplash = new URLSearchParams(location.search).get('nosplash') === '1';
if (cmsNoSplash && history.replaceState) {
  const cleanUrl = location.pathname + (location.hash || '');
  history.replaceState(null, '', cleanUrl);
}

function hideCmsSplash() {
  const sp = document.getElementById('gs-cms-splash');
  if (!sp || sp.dataset.hiding === '1') return;
  sp.dataset.hiding = '1';
  if (cmsNoSplash) {
    sp.remove();
    return;
  }
  const waitMs = Math.max(0, 820 - (performance.now() - cmsSplashStart));
  setTimeout(() => {
    sp.style.opacity = '0';
    sp.style.transform = 'scale(0.985)';
    setTimeout(() => sp.remove(), 660);
  }, waitMs);
}

function showChangelogModal(markSeenOnClose = true) {
  const cl = state.changelog || { latestId: '', releases: [] };
  const releases = Array.isArray(cl.releases) ? cl.releases : [];
  if (!releases.length) return;
  const latest = releases[0];
  const older = releases.slice(1);
  const badgeColor = latest.type === 'hotfix' ? '#f59e0b' : 'var(--accent)';
  const badgeText = latest.type === 'hotfix' ? 'HOTFIX' : 'UPDATE';

  document.getElementById('gs-cms-changelog-modal')?.remove();
  const modal = document.createElement('div');
  modal.id = 'gs-cms-changelog-modal';
  modal.style.cssText = 'position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,0.72); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; padding:1.5rem;';
  modal.innerHTML = `
    <div style="width:100%; max-width:560px; max-height:85vh; overflow:auto; background:var(--bg-elevated, #141417); border:1px solid var(--border); border-radius:14px; padding:1.5rem; box-shadow:0 24px 60px rgba(0,0,0,0.6);">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.75rem;">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span style="font-size:10.5px; font-weight:700; letter-spacing:0.06em; padding:0.18rem 0.5rem; border-radius:99px; background:${badgeColor}; color:#fff;">${badgeText}</span>
          <span style="font-size:12px; color:var(--fg-subtle);">v${esc(latest.version || '')} · ${esc(latest.date || '')}</span>
        </div>
        <button type="button" id="cms-cl-close-x" class="cms-icon-btn" style="font-size:1.25rem;">×</button>
      </div>
      <h2 style="font-family:var(--font-display); font-size:1.2rem; margin:0 0 0.85rem;">${esc(latest.title || 'Neues Nordik-Update')}</h2>
      <ul style="margin:0 0 1.15rem; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.45rem; font-size:13px; color:var(--fg-muted); line-height:1.5;">
        ${(latest.changes || []).map((c) => `<li>${esc(c)}</li>`).join('')}
      </ul>
      ${older.length ? `
        <details style="margin-bottom:1.1rem; border-top:1px solid var(--border); padding-top:0.75rem;">
          <summary style="cursor:pointer; font-size:12px; color:var(--fg-subtle);">Frühere Updates & Hotfixes (${older.length})</summary>
          <div style="display:flex; flex-direction:column; gap:0.85rem; margin-top:0.75rem;">
            ${older.map((r) => `
              <div>
                <div style="font-size:12px; font-weight:600; color:var(--fg);">${r.type === 'hotfix' ? 'Hotfix' : 'Update'} · ${esc(r.title || r.id)} <span style="color:var(--fg-subtle); font-weight:400;">(${esc(r.date || '')})</span></div>
                <ul style="margin:0.35rem 0 0; padding-left:1.1rem; font-size:12px; color:var(--fg-muted); line-height:1.45;">
                  ${(r.changes || []).map((c) => `<li>${esc(c)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </details>
      ` : ''}
      <button type="button" id="cms-cl-ack-btn" class="btn btn--primary" style="width:100%; justify-content:center;">Verstanden & schließen</button>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => {
    if (markSeenOnClose && cl.latestId) {
      try {
        localStorage.setItem('gs_cmss_seen_release', String(cl.latestId));
      } catch { /* noop */ }
    }
    modal.remove();
  };
  document.getElementById('cms-cl-close-x')?.addEventListener('click', close);
  document.getElementById('cms-cl-ack-btn')?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
}

function maybeShowChangelogModal() {
  const latestId = state.changelog?.latestId;
  if (!latestId) return;
  try {
    const seen = localStorage.getItem('gs_cmss_seen_release');
    if (seen !== String(latestId)) {
      showChangelogModal(true);
    }
  } catch { /* noop */ }
}

function renderSidebar(preserveScroll = true) {
  // Vollbild-Ansicht für ALLE Bereiche außer dem aktiven Visual Studio (Elementor-Modus)
  const ws = document.getElementById('cms-workspace');
  const isFullwidth = !(state.tab === 'pages' && state.pageEditorOpen);
  if (ws) {
    ws.classList.toggle('is-media-mode', state.tab === 'media');
    ws.classList.toggle('is-fullwidth', isFullwidth);
  }
  const sidebar = document.getElementById('cms-sidebar');
  if (!sidebar) return;
  const prevTop = preserveScroll ? sidebar.scrollTop : 0;

  if (state.tab === 'dashboard') {
    renderEnterpriseDashboard(sidebar);
  } else if (state.tab === 'pages') {
    if (!state.pageEditorOpen) {
      renderWordPressPagesList(sidebar);
    } else if (state.editingSecIdx === null) {
      renderElementorStudioPanel(sidebar);
    } else {
      renderFocusedSectionEditor(sidebar);
    }
  } else if (state.tab === 'projects') {
    renderProjectsSidebar(sidebar);
  } else if (state.tab === 'members') {
    renderMembersSidebar(sidebar);
  } else if (state.tab === 'journal') {
    renderJournalSidebar(sidebar);
  } else if (state.tab === 'inbox') {
    renderInboxSidebar(sidebar);
  } else if (state.tab === 'framework') {
    renderUnifiedSettingsHub(sidebar);
  } else if (state.tab === 'redirects') {
    renderRedirectsManager(sidebar);
  } else if (state.tab === 'media') {
    renderMediaSidebar(sidebar);
    injectRustMediaUploadBar(sidebar);
  }

  if (preserveScroll && prevTop > 0) {
    sidebar.scrollTop = prevTop;
  }
}

async function runRemoteCoreUpdate(btnEl = null) {
  const targetVer = state.updateNotice?.latestVersion ? `v${state.updateNotice.latestVersion}` : 'die neueste Version';
  if (!(await nkConfirm(`Nordik CMS jetzt SHA-256-verifiziert auf ${targetVer} aktualisieren? Vorher wird automatisch ein Snapshot + Binary-Backup erstellt und der Server startet in ~2 Sekunden neu.`, { title: 'Nordik-Update installieren', confirmLabel: 'Jetzt installieren' }))) return;
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = 'Lädt & prüft SHA-256…';
  }
  try {
    const res = await fetch('/api/cms.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
      body: JSON.stringify({ action: 'remote_core_update', csrf: state.csrf }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Update fehlgeschlagen');
    toast(`✓ Nordik v${data.newVersion || ''} installiert! Server startet neu…`);
    if (btnEl) btnEl.textContent = 'Startet neu…';
    // Warte kurz bis systemd die neue Version hochgefahren hat, dann sauber neu laden
    const waitUntilAlive = async (attempts = 20) => {
      for (let i = 0; i < attempts; i++) {
        await new Promise((r) => setTimeout(r, 900));
        try {
          const r = await fetch('/api/v1/nordik/status', { cache: 'no-store' });
          if (r.ok) {
            location.reload();
            return;
          }
        } catch { /* Server startet gerade neu */ }
      }
      location.reload();
    };
    waitUntilAlive();
  } catch (err) {
    toast('❌ ' + (err?.message || 'Update fehlgeschlagen'));
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.textContent = 'Update installieren';
    }
  }
}

function openPageInStudio(pageKey) {
  state.tab = 'pages';
  state.selectedPageKey = pageKey;
  state.pageEditorOpen = true;
  state.editingSecIdx = null;
  state.studioPanelCollapsed = false;
  renderApp();
}

function renderEnterpriseDashboard(sidebar) {
  const pages = state.layout?.pages || {};
  const pageEntries = Object.entries(pages);
  const projectsCount = (state.projectsDe?.items || []).length;
  const membersCount = (state.membersDe?.items || []).length;
  const journalCount = (state.journal || []).length;
  const mediaCount = (state.images || []).length;
  const submissions = state.submissions || [];
  const unread = submissions.filter((s) => !s.read_at).length;
  const audit = (state.auditLog || []).slice(0, 5);

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Guten Morgen' : hour < 18 ? 'Guten Tag' : 'Guten Abend';
  const firstName = String(state.user?.name || 'Admin').split(/\s+/)[0];
  const dateLabel = new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).toUpperCase();

  const nextStep = unread > 0
    ? {
        title: `${unread} ungelesene ${unread === 1 ? 'Anfrage' : 'Anfragen'} im Postfach prüfen.`,
        desc: 'Neue Kontakt- oder Bewerbungsanfragen warten auf eine Antwort.',
        cta: 'Postfach öffnen',
        action: 'inbox',
      }
    : state.dirty
      ? {
          title: 'Du hast ungespeicherte Änderungen an der Website.',
          desc: 'Sichere deinen aktuellen Stand, damit er live übernommen wird.',
          cta: 'Jetzt speichern',
          action: 'save',
        }
      : null;

  const seoData = activePagesData() || {};
  const seoComplete = pageEntries.filter(([k]) => !!(seoData[k]?.seo?.title && seoData[k]?.seo?.description)).length;
  const seoPct = pageEntries.length ? Math.round((seoComplete / pageEntries.length) * 100) : 100;
  const recentSubs = submissions.slice(0, 4);

  sidebar.innerHTML = `
    <div class="nk-container">
      <div class="nk-cockpit-head">
        <div>
          <div class="nk-date-eyebrow">${esc(dateLabel)}</div>
          <h1 class="nk-greeting">${esc(greet)}, ${esc(firstName)}</h1>
          <p class="nk-subtitle">Alles auf einen Blick — Inhalte, SEO-Status, Postfach und deine WARP Engine v3.</p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn--secondary btn--sm" data-nk-jump="pages">Alle Seiten (${pageEntries.length})</button>
          <button type="button" class="btn btn--secondary btn--sm" data-nk-jump="media">Medien (${mediaCount})</button>
          <button type="button" class="btn btn--primary btn--sm" id="nk-dash-new-page">+ Neue Seite</button>
        </div>
      </div>

      ${nextStep ? `
      <div class="nk-hero-card">
        <div class="nk-hero-card__eyebrow"><span class="nk-hero-card__dot"></span> Handlungsbedarf</div>
        <h2 class="nk-hero-card__title">${esc(nextStep.title)}</h2>
        <p style="margin:0; font-size:13px; color:var(--fg-muted);">${esc(nextStep.desc)}</p>
        <div class="nk-hero-card__actions">
          <button type="button" class="btn btn--primary btn--sm" id="nk-hero-cta" data-hero-act="${esc(nextStep.action)}">${esc(nextStep.cta)}</button>
          <span class="nk-badge nk-badge--ok">WARP Engine v3 · Rust · enc:v2 Vault</span>
        </div>
      </div>
      ` : ''}

      <div class="nk-kpi-grid">
        <div class="nk-kpi-card">
          <div class="nk-kpi-card__top"><span>Seiten &amp; Inhalte</span><span class="nk-badge">${pageEntries.length} Seiten</span></div>
          <div class="nk-kpi-card__val">${projectsCount + membersCount + journalCount} <span style="font-size:13px; font-weight:500; color:var(--fg-muted);">Einträge</span></div>
          <div style="font-size:12px; color:var(--fg-muted);">${projectsCount} Projekte · ${membersCount} Mitglieder · ${journalCount} Journal</div>
          <div class="nk-kpi-card__bar"><div class="nk-kpi-card__fill" style="width:100%"></div></div>
        </div>
        <div class="nk-kpi-card">
          <div class="nk-kpi-card__top"><span>Postfach</span><span class="nk-badge ${unread > 0 ? 'nk-badge--accent' : ''}">${unread} offen</span></div>
          <div class="nk-kpi-card__val">${submissions.length} <span style="font-size:13px; font-weight:500; color:var(--fg-muted);">Anfragen</span></div>
          <div style="font-size:12px; color:var(--fg-muted);">Kontakt- &amp; Bewerbungsformular</div>
          <div class="nk-kpi-card__bar"><div class="nk-kpi-card__fill" style="width:${submissions.length ? Math.min(100, Math.round(((submissions.length - unread) / submissions.length) * 100)) : 100}%"></div></div>
        </div>
        <div class="nk-kpi-card" style="cursor:pointer;" id="nk-kpi-seo">
          <div class="nk-kpi-card__top"><span>SEO-Vollständigkeit</span><span class="nk-badge ${seoPct < 100 ? 'nk-badge--accent' : 'nk-badge--ok'}">${seoComplete}/${pageEntries.length}</span></div>
          <div class="nk-kpi-card__val">${seoPct}% <span style="font-size:13px; font-weight:500; color:var(--fg-muted);">optimiert</span></div>
          <div style="font-size:12px; color:var(--fg-muted);">Klicken, um fehlende Meta-Daten zu pflegen</div>
          <div class="nk-kpi-card__bar"><div class="nk-kpi-card__fill" style="width:${seoPct}%"></div></div>
        </div>
      </div>

      <div class="nk-two-col">
        <div>
          <div class="nk-section-head" style="margin-bottom:0.65rem;">
            <span class="nk-section-title">Seiten direkt bearbeiten (${pageEntries.length})</span>
            <button type="button" class="nk-pill-btn" data-nk-jump="pages">Alle →</button>
          </div>
          <div class="nk-table-card">
            ${pageEntries.slice(0, 6).map(([k, cfg]) => {
              const url = state.lang === 'en' ? (cfg.pathEn || `/en/${k}`) : (cfg.pathDe || `/de/${k}`);
              const secCount = (cfg.sections || []).length;
              return `
                <div class="nk-page-row">
                  <div class="nk-page-row__info">
                    <div class="nk-page-row__title">${esc(cfg.label || k)}</div>
                    <div class="nk-page-row__meta">
                      <span>${esc(url)}</span>
                      <span class="nk-badge">${secCount} Abschnitte</span>
                    </div>
                  </div>
                  <div class="nk-page-row__actions">
                    <button type="button" class="btn btn--primary btn--sm" data-open-studio="${esc(k)}">Bearbeiten</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <div class="nk-section-head" style="margin-bottom:0.65rem;">
            <span class="nk-section-title">Aktuelle Anfragen (${submissions.length})</span>
            <button type="button" class="nk-pill-btn" data-nk-jump="inbox">Postfach →</button>
          </div>
          <div class="nk-table-card">
            ${recentSubs.length === 0 ? `
              <div style="padding:1.5rem; text-align:center; color:var(--fg-muted); font-size:13px;">Keine offenen Anfragen.</div>
            ` : recentSubs.map((s) => `
              <div class="nk-page-row" style="cursor:pointer;" data-nk-jump="inbox">
                <div class="nk-page-row__info">
                  <div class="nk-page-row__title" style="font-size:13px;">
                    <span>${esc(s.name || s.email || 'Unbekannt')}</span>
                    ${!s.read_at ? '<span class="nk-badge nk-badge--accent">Neu</span>' : ''}
                  </div>
                  <div class="nk-page-row__meta">${esc(s.subject || s.form_key || 'Kontaktanfrage')}</div>
                </div>
                <span style="font-size:11px; color:var(--fg-subtle);">${esc(String(s.created_at || '').slice(0, 10))}</span>
              </div>
            `).join('')}
          </div>

          ${audit.length ? `
          <div class="nk-section-head" style="margin:1.1rem 0 0.65rem;">
            <span class="nk-section-title">Letzte Aktivitäten</span>
          </div>
          <div class="nk-table-card">
            ${audit.slice(0, 4).map((a) => `
              <div class="nk-page-row" style="padding:0.6rem 0.95rem;">
                <div class="nk-page-row__info">
                  <div style="font-size:12.5px; color:var(--fg);"><strong>${esc(a.user_name || 'System')}</strong> · ${esc(a.action || '')}</div>
                  ${a.summary ? `<div style="font-size:11.5px; color:var(--fg-muted);">${esc(a.summary)}</div>` : ''}
                </div>
                <span style="font-size:11px; color:var(--fg-subtle); white-space:nowrap;">${esc(String(a.created_at || '').slice(5, 16).replace('T', ' '))}</span>
              </div>
            `).join('')}
          </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  sidebar.querySelectorAll('[data-open-studio]').forEach((btn) => {
    btn.addEventListener('click', () => openPageInStudio(btn.getAttribute('data-open-studio')));
  });
  sidebar.querySelectorAll('[data-nk-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.getAttribute('data-nk-jump');
      state.pageEditorOpen = false;
      renderApp();
    });
  });
  document.getElementById('nk-kpi-seo')?.addEventListener('click', () => {
    state.tab = 'pages';
    state.pageEditorOpen = false;
    state.pagesFilter = 'seo_missing';
    renderApp();
  });
  document.getElementById('nk-hero-cta')?.addEventListener('click', (e) => {
    const act = e.currentTarget.getAttribute('data-hero-act');
    if (act === 'inbox') {
      state.tab = 'inbox';
      renderApp();
    } else if (act === 'save') {
      document.getElementById('cms-save-btn')?.click();
    } else {
      const firstKey = pageEntries[0]?.[0] || 'home';
      openPageInStudio(firstKey);
    }
  });
  document.getElementById('nk-dash-new-page')?.addEventListener('click', () => createNewPageInteractive());
}

function pushLayoutUndo() {
  if (!state._undoStack) state._undoStack = [];
  state._undoStack.push(JSON.stringify(state.layout));
  if (state._undoStack.length > 30) state._undoStack.shift();
  state._redoStack = [];
}

function renderElementorStudioPanel(sidebar) {
  const pages = state.layout?.pages || {};
  const pageCfg = pages[state.selectedPageKey] || { sections: [] };
  const sections = pageCfg.sections || [];
  const activeTab = state.studioPanelTab || 'structure';
  const widgetQuery = String(state.studioWidgetQuery || '').trim().toLowerCase();
  const seo = activePagesData()[state.selectedPageKey]?.seo || {};
  const seoTitle = seo.title || '';
  const seoDesc = seo.description || '';
  const pageUrl = state.lang === 'en' ? (pageCfg.pathEn || `/en/${state.selectedPageKey}`) : (pageCfg.pathDe || `/de/${state.selectedPageKey}`);

  const filteredBlocks = BUILDER_BLOCKS.filter((b) =>
    !widgetQuery || b.label.toLowerCase().includes(widgetQuery)
  );

  sidebar.innerHTML = `
    <div class="nk-panel-tabs" role="tablist">
      <button type="button" class="nk-panel-tab ${activeTab === 'structure' ? 'is-active' : ''}" data-studio-tab="structure">Struktur (${sections.length})</button>
      <button type="button" class="nk-panel-tab ${activeTab === 'widgets' ? 'is-active' : ''}" data-studio-tab="widgets">+ Bausteine</button>
      <button type="button" class="nk-panel-tab ${activeTab === 'seo' ? 'is-active' : ''}" data-studio-tab="seo">SEO &amp; Seite</button>
    </div>

    ${activeTab === 'structure' ? `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.65rem;">
        <span style="font-size:11.5px; color:var(--fg-muted);">Klicke einen Abschnitt zum Bearbeiten</span>
        <button type="button" class="nk-pill-btn" data-studio-tab="widgets">+ Baustein</button>
      </div>
      <div class="cms-list">
        ${sections.map((sec, idx) => `
          <div class="cms-row-card ${sec.visible === false ? 'is-hidden' : ''}" data-open-sec="${idx}">
            <div style="min-width:0;">
              <div class="cms-row-card__title">${esc(COMPONENT_NAMES[sec.component] || sec.component)}</div>
              <div class="cms-row-card__meta">
                <span>◐ ${esc(transitionTitle(sec.transition || 'none'))}${sec.bgMedia ? ' · Medien-BG' : ''}</span>
              </div>
            </div>
            <div class="cms-row-card__actions">
              <button type="button" class="cms-icon-btn" data-sec-up="${idx}" title="Nach oben">↑</button>
              <button type="button" class="cms-icon-btn" data-sec-down="${idx}" title="Nach unten">↓</button>
              <button type="button" class="cms-icon-btn" data-sec-dup="${idx}" title="Duplizieren">⧉</button>
              <button type="button" class="cms-icon-btn" data-sec-vis="${idx}" title="Ein-/Ausblenden">${sec.visible === false ? '◌' : '👁'}</button>
              <button type="button" class="cms-icon-btn" data-sec-del="${idx}" title="Entfernen" style="color:#f87171;">✕</button>
            </div>
          </div>
        `).join('') || '<div style="padding:1.25rem; text-align:center; color:var(--fg-muted); font-size:12.5px;">Noch keine Abschnitte — füge über „+ Bausteine“ deinen ersten Baustein hinzu.</div>'}
      </div>
    ` : ''}

    ${activeTab === 'widgets' ? `
      <div class="cms-field" style="margin-bottom:0.75rem;">
        <input type="search" id="nk-widget-search" value="${esc(state.studioWidgetQuery || '')}" placeholder="Baustein suchen (z. B. Text, Video, FAQ)…" style="width:100%; padding:0.45rem 0.65rem; font-size:12.5px;" />
      </div>
      <div class="nk-widget-grid">
        ${filteredBlocks.map((b) => {
          const origIdx = BUILDER_BLOCKS.indexOf(b);
          return `
            <button type="button" class="nk-widget-tile" draggable="true" data-builder-idx="${origIdx}" title="Klicken zum Einfügen oder in die Vorschau ziehen">
              <span class="nk-widget-tile__icon">${b.icon}</span>
              <span>${esc(b.label)}</span>
            </button>
          `;
        }).join('')}
      </div>
      <div class="cms-field" style="margin-top:1rem; padding-top:0.85rem; border-top:1px solid var(--border);">
        <label style="font-size:11.5px; color:var(--fg-muted);">System-Komponente hinzufügen</label>
        <div style="display:flex; gap:0.4rem;">
          <select id="cms-add-sec-select" style="flex:1; font-size:12px;">
            ${COMPONENT_TYPES.map((c) => `<option value="${esc(c.tag)}">${esc(c.label)}</option>`).join('')}
          </select>
          <button type="button" class="btn btn--secondary btn--sm" id="cms-add-sec-btn">+</button>
        </div>
      </div>
    ` : ''}

    ${activeTab === 'seo' ? `
      <div class="cms-field">
        <label style="display:flex; justify-content:space-between;">
          <span>Meta-Titel (${esc(state.lang.toUpperCase())})</span>
          <span style="font-size:11px; color:${seoTitle.length > 60 ? '#f87171' : 'var(--fg-subtle)'};">${seoTitle.length}/60</span>
        </label>
        <input type="text" id="nk-seo-title" value="${esc(seoTitle)}" placeholder="${esc(pageCfg.label || state.selectedPageKey)} — Gamet Studios" />
      </div>
      <div class="cms-field" style="margin-top:0.75rem;">
        <label style="display:flex; justify-content:space-between;">
          <span>Meta-Description</span>
          <span style="font-size:11px; color:${seoDesc.length > 160 ? '#f87171' : 'var(--fg-subtle)'};">${seoDesc.length}/160</span>
        </label>
        <textarea id="nk-seo-desc" rows="3" placeholder="Kurze, überzeugende Beschreibung für Google &amp; Social Media">${esc(seoDesc)}</textarea>
      </div>
      <div class="cms-field" style="margin-top:0.85rem;">
        <label style="font-size:11.5px; color:var(--fg-muted);">Live Google-Vorschau</label>
        <div class="nk-serp-card">
          <div class="nk-serp-url">https://gametstudios.media${esc(pageUrl)}</div>
          <div class="nk-serp-title" id="nk-serp-title-preview">${esc(seoTitle || `${pageCfg.label || state.selectedPageKey} — Gamet Studios`)}</div>
          <div class="nk-serp-desc" id="nk-serp-desc-preview">${esc(seoDesc || 'Keine benutzerdefinierte Meta-Description hinterlegt — Suchmaschinen verwenden automatisch den ersten Seitenabsatz.')}</div>
        </div>
      </div>
    ` : ''}
  `;

  sidebar.querySelectorAll('[data-studio-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studioPanelTab = btn.getAttribute('data-studio-tab') || 'structure';
      renderElementorStudioPanel(sidebar);
    });
  });

  sidebar.querySelectorAll('[data-open-sec]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      state.editingSecIdx = Number(card.getAttribute('data-open-sec'));
      renderSidebar(false);
    });
  });

  sidebar.querySelectorAll('[data-sec-up]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-sec-up'));
      if (idx <= 0) return;
      pushLayoutUndo();
      [sections[idx - 1], sections[idx]] = [sections[idx], sections[idx - 1]];
      markDirty(); pushPreviewUpdate(); renderElementorStudioPanel(sidebar);
    });
  });
  sidebar.querySelectorAll('[data-sec-down]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-sec-down'));
      if (idx >= sections.length - 1) return;
      pushLayoutUndo();
      [sections[idx + 1], sections[idx]] = [sections[idx], sections[idx + 1]];
      markDirty(); pushPreviewUpdate(); renderElementorStudioPanel(sidebar);
    });
  });
  sidebar.querySelectorAll('[data-sec-dup]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-sec-dup'));
      pushLayoutUndo();
      const copy = JSON.parse(JSON.stringify(sections[idx]));
      copy.id = `${copy.id || 'sec'}-${Date.now().toString(36)}`;
      sections.splice(idx + 1, 0, copy);
      markDirty(); pushPreviewUpdate(); renderElementorStudioPanel(sidebar);
      toast('⧉ Abschnitt dupliziert');
    });
  });
  sidebar.querySelectorAll('[data-sec-vis]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-sec-vis'));
      pushLayoutUndo();
      sections[idx].visible = sections[idx].visible === false ? true : false;
      markDirty(); pushPreviewUpdate(); renderElementorStudioPanel(sidebar);
    });
  });
  sidebar.querySelectorAll('[data-sec-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.getAttribute('data-sec-del'));
      if (!(await nkConfirm('Diesen Abschnitt wirklich entfernen? Du kannst ihn per Rückgängig wiederherstellen.', { title: 'Abschnitt entfernen', confirmLabel: 'Entfernen', danger: true }))) return;
      pushLayoutUndo();
      sections.splice(idx, 1);
      markDirty(); pushPreviewUpdate(); renderElementorStudioPanel(sidebar);
    });
  });

  sidebar.querySelectorAll('[data-builder-idx]').forEach((btn) => {
    const bIdx = Number(btn.getAttribute('data-builder-idx'));
    const blk = BUILDER_BLOCKS[bIdx];
    if (!blk) return;
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('application/x-gs-block', JSON.stringify(blk));
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'copy';
        // Kompakte Drag-Vorschau direkt an der Maus
        const badge = document.createElement('div');
        badge.textContent = `${blk.icon || '+'} ${blk.label}`;
        badge.style.cssText = 'position:fixed;top:-9999px;left:-9999px;padding:7px 14px;border-radius:999px;background:#181326;color:#f5f3ff;border:1px solid #c062f0;font:600 12.5px system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.5);';
        document.body.appendChild(badge);
        e.dataTransfer.setDragImage(badge, 24, 16);
        setTimeout(() => badge.remove(), 0);
      }
      const iframe = document.getElementById('cms-preview-iframe');
      iframe?.contentWindow?.postMessage({ type: 'GS_DRAG_PREVIEW_START', block: blk }, '*');
    });
    btn.addEventListener('dragend', () => {
      const iframe = document.getElementById('cms-preview-iframe');
      iframe?.contentWindow?.postMessage({ type: 'GS_DRAG_PREVIEW_END' }, '*');
    });
    btn.addEventListener('click', () => {
      pushLayoutUndo();
      insertBuilderBlock(blk);
      toast(`+ Baustein „${blk.label}“ eingefügt`);
    });
  });

  document.getElementById('cms-add-sec-btn')?.addEventListener('click', () => {
    const tag = document.getElementById('cms-add-sec-select')?.value;
    if (!tag) return;
    pushLayoutUndo();
    sections.push({ id: `sec-${Date.now()}`, component: tag, visible: true, transition: 'none' });
    markDirty(); pushPreviewUpdate();
    state.studioPanelTab = 'structure';
    renderElementorStudioPanel(sidebar);
  });

  document.getElementById('nk-widget-search')?.addEventListener('input', (e) => {
    state.studioWidgetQuery = e.target.value;
    renderElementorStudioPanel(sidebar);
    const inp = document.getElementById('nk-widget-search');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });

  const ensureSeoObj = () => {
    const pd = activePagesData();
    if (!pd[state.selectedPageKey]) pd[state.selectedPageKey] = {};
    if (!pd[state.selectedPageKey].seo) pd[state.selectedPageKey].seo = {};
    return pd[state.selectedPageKey].seo;
  };
  document.getElementById('nk-seo-title')?.addEventListener('input', (e) => {
    const val = e.target.value;
    ensureSeoObj().title = val;
    markDirty();
    const prev = document.getElementById('nk-serp-title-preview');
    if (prev) prev.textContent = val || `${pageCfg.label || state.selectedPageKey} — Gamet Studios`;
  });
  document.getElementById('nk-seo-desc')?.addEventListener('input', (e) => {
    const val = e.target.value;
    ensureSeoObj().description = val;
    markDirty();
    const prev = document.getElementById('nk-serp-desc-preview');
    if (prev) prev.textContent = val || 'Keine benutzerdefinierte Meta-Description hinterlegt.';
  });
}

async function createNewPageInteractive() {
  const name = await nkPrompt('Gib einen Namen für die neue Seite ein (z. B. Studio, Leistungen oder Showcase):', '', { title: 'Neue Seite erstellen', placeholder: 'z. B. Showcase', confirmLabel: 'Seite anlegen' });
  if (!name) return;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'seite';
  if (!state.layout) state.layout = { pages: {} };
  if (!state.layout.pages) state.layout.pages = {};
  state.layout.pages[slug] = {
    label: name,
    pathDe: `/de/${slug}`,
    pathEn: `/en/${slug}`,
    sections: [
      { id: 'hero', component: 'gs-custom-block', visible: true, transition: 'none', config: { kind: 'text', heading: name, body: 'Neuer Seiteninhalt…' } },
    ],
  };
  markDirty();
  openPageInStudio(slug);
}

function renderWordPressPagesList(sidebar) {
  const pages = state.layout?.pages || {};
  const pageEntries = Object.entries(pages);
  const seoData = activePagesData() || {};
  const query = String(state.pagesSearchQuery || '').trim().toLowerCase();
  const activeFilter = state.pagesFilter || 'all';
  const protectedKeys = new Set(['home', 'projects', 'members', 'journal', 'contact', 'careers', 'about', 'imprint', 'privacy']);

  const filtered = pageEntries.filter(([k, cfg]) => {
    if (activeFilter === 'seo_missing' && (seoData[k]?.seo?.title && seoData[k]?.seo?.description)) {
      return false;
    }
    if (!query) return true;
    const hay = `${k} ${cfg.label || ''} ${cfg.pathDe || ''} ${cfg.pathEn || ''}`.toLowerCase();
    return hay.includes(query);
  });

  sidebar.innerHTML = `
    <div class="nk-container">
      <div class="nk-cockpit-head">
        <div>
          <div class="nk-date-eyebrow">SEITENVERWALTUNG (${esc(state.lang.toUpperCase())})</div>
          <h1 class="nk-greeting" style="font-size:1.65rem;">Seiten</h1>
          <p class="nk-subtitle">Wähle eine Seite aus, um sie im <strong>Nordik Visual Studio</strong> direkt visuell zu bearbeiten.</p>
        </div>
        <div style="display:flex; gap:0.55rem; align-items:center; flex-wrap:wrap;">
          <div class="nk-filter-pills">
            <button type="button" class="nk-filter-pill ${activeFilter === 'all' ? 'is-active' : ''}" data-pages-filter="all">Alle (${pageEntries.length})</button>
            <button type="button" class="nk-filter-pill ${activeFilter === 'seo_missing' ? 'is-active' : ''}" data-pages-filter="seo_missing">SEO fehlt</button>
          </div>
          <input type="search" id="nk-pages-search" value="${esc(state.pagesSearchQuery || '')}" placeholder="Seite suchen…" style="width:200px; padding:0.42rem 0.75rem; font-size:13px;" />
          <button type="button" class="btn btn--primary btn--sm" id="nk-pages-new-btn">+ Neue Seite</button>
        </div>
      </div>

      <div class="nk-table-card">
        ${filtered.length === 0 ? `
          <div style="padding:2rem; text-align:center; color:var(--fg-muted); font-size:13.5px;">Keine Seiten für diesen Filter gefunden.</div>
        ` : filtered.map(([k, cfg]) => {
          const url = state.lang === 'en' ? (cfg.pathEn || `/en/${k}`) : (cfg.pathDe || `/de/${k}`);
          const secCount = (cfg.sections || []).length;
          const hasSeo = !!(seoData[k]?.seo?.title && seoData[k]?.seo?.description);
          const isProtected = protectedKeys.has(k);
          return `
            <div class="nk-page-row">
              <div class="nk-page-row__info">
                <div class="nk-page-row__title">
                  <span>${esc(cfg.label || k)}</span>
                  <span class="nk-badge nk-badge--ok">Veröffentlicht</span>
                </div>
                <div class="nk-page-row__meta">
                  <code style="font-size:11.5px; color:var(--fg-muted);">${esc(url)}</code>
                  <span class="nk-badge">${secCount} ${secCount === 1 ? 'Abschnitt' : 'Abschnitte'}</span>
                  <span class="nk-badge ${hasSeo ? 'nk-badge--accent' : ''}">${hasSeo ? 'SEO gepflegt' : 'SEO unvollständig'}</span>
                </div>
              </div>
              <div class="nk-page-row__actions">
                <button type="button" class="btn btn--secondary btn--sm" data-dup-page="${esc(k)}" title="Seite inkl. aller Abschnitte duplizieren">⧉ Duplizieren</button>
                ${!isProtected ? `<button type="button" class="btn btn--secondary btn--sm" data-del-page="${esc(k)}" title="Benutzerdefinierte Seite löschen" style="color:#f87171;">✕</button>` : ''}
                <a href="${esc(url)}" target="_blank" class="btn btn--secondary btn--sm">↗ Live</a>
                <button type="button" class="btn btn--primary btn--sm" data-open-studio="${esc(k)}">Im Visual Studio öffnen</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  sidebar.querySelectorAll('[data-open-studio]').forEach((btn) => {
    btn.addEventListener('click', () => openPageInStudio(btn.getAttribute('data-open-studio')));
  });
  sidebar.querySelectorAll('[data-pages-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pagesFilter = btn.getAttribute('data-pages-filter') || 'all';
      renderWordPressPagesList(sidebar);
    });
  });
  sidebar.querySelectorAll('[data-dup-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const srcKey = btn.getAttribute('data-dup-page');
      const src = state.layout?.pages?.[srcKey];
      if (!src) return;
      const newKey = `${srcKey}-kopie-${Date.now().toString(36).slice(-4)}`;
      pushLayoutUndo();
      state.layout.pages[newKey] = {
        ...JSON.parse(JSON.stringify(src)),
        label: `${src.label || srcKey} (Kopie)`,
        pathDe: `/de/${newKey}`,
        pathEn: `/en/${newKey}`,
      };
      markDirty();
      renderWordPressPagesList(sidebar);
      toast(`⧉ Seite „${src.label || srcKey}“ dupliziert`);
    });
  });
  sidebar.querySelectorAll('[data-del-page]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const k = btn.getAttribute('data-del-page');
      if (!(await nkConfirm(`Möchtest du die Seite „${k}“ wirklich löschen?`, { title: 'Seite löschen', confirmLabel: 'Löschen', danger: true }))) return;
      pushLayoutUndo();
      delete state.layout.pages[k];
      markDirty();
      renderWordPressPagesList(sidebar);
      toast('Seite gelöscht');
    });
  });
  document.getElementById('nk-pages-new-btn')?.addEventListener('click', () => createNewPageInteractive());
  document.getElementById('nk-pages-search')?.addEventListener('input', (e) => {
    state.pagesSearchQuery = e.target.value;
    renderWordPressPagesList(sidebar);
    const inp = document.getElementById('nk-pages-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });
}

function renderDashboardSidebar(sidebar) {
  const admin = isAdmin();
  const verVal = String(state.changelog?.releases?.[0]?.version || state.site?.version || '1.4').trim().replace(/^v/i, '');
  const upd = state.updateNotice || {};
  const discordUrl = upd.discordUrl || 'https://dsc.gg/gametstudios';
  const pageCount = Object.keys(state.layout?.pages || {}).length;
  const projCount = (activeProjectsData().items || []).length;
  const memCount = (activeMembersData().items || []).length;
  const jourCount = (state.journal || []).length;
  const unreadCount = (state.submissions || []).filter((s) => !s.read_at).length;
  const unusedCount = (state.unusedImages || []).length;

  sidebar.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:0.85rem;">
      <div>
        <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.06em; color:var(--fg-subtle);">Willkommen zurück</div>
        <h2 style="font-family:var(--font-display); font-size:1.25rem; margin:0.15rem 0 0.25rem;">Hallo, ${esc(state.user?.name || 'Team')}</h2>
        <div style="font-size:12px; color:var(--fg-muted);">
          Rolle: <strong>${admin ? 'Admin' : 'Editor'}</strong> · Nordik <strong>v${esc(verVal)}</strong> · Tipp: <code>⌘K</code> / <code>Strg+K</code>
        </div>
      </div>

      ${upd.hasUpdate ? `
        <div class="cms-upload-box" style="border-color:rgba(45,205,255,0.55); background:rgba(45,205,255,0.08);">
          <div style="font-size:12.5px; font-weight:700; color:#2dcdff; margin-bottom:0.25rem; display:flex; align-items:center; gap:0.4rem;">
            ${ci('rocket', 15)} Neues Nordik-Update verfügbar (v${esc(upd.latestVersion || '')})
          </div>
          <div style="font-size:12px; color:var(--fg-muted); line-height:1.45; margin-bottom:0.65rem;">
            ${upd.latestTitle ? `<strong>${esc(upd.latestTitle)}</strong><br/>` : ''}
            Signiertes &amp; verschlüsseltes Core-Update direkt von der Masterseite laden (oder manuell als ZIP einspielen).
          </div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            ${admin ? `<button type="button" class="btn btn--primary btn--sm" id="cms-dash-remote-update" style="flex:1; justify-content:center;">${ci('rocket', 13)} Remote-Update installieren</button>` : ''}
            ${admin ? `<button type="button" class="btn btn--secondary btn--sm" id="cms-dash-go-export">Manuell (ZIP)</button>` : ''}
          </div>
        </div>
      ` : `
        <div class="cms-acc" style="padding:0.65rem 0.8rem;">
          <div style="font-size:12px; color:var(--fg-muted); line-height:1.45; display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
            <span>${ci('check', 13)} System ist aktuell (<strong>v${esc(verVal)}</strong>).</span>
            <a href="#" id="cms-dash-check-updates" style="color:var(--accent); text-decoration:underline; font-weight:600;">Auf Updates prüfen</a>
          </div>
        </div>
      `}

      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:0.5rem;">
        <button type="button" class="cms-row-card" data-dash-tab="pages" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${pageCount}</div>
            <div class="cms-row-card__meta">Seiten</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('file', 18)}</span>
        </button>
        <button type="button" class="cms-row-card" data-dash-tab="projects" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${projCount}</div>
            <div class="cms-row-card__meta">Projekte</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('briefcase', 18)}</span>
        </button>
        <button type="button" class="cms-row-card" data-dash-tab="members" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${memCount}</div>
            <div class="cms-row-card__meta">Mitglieder</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('users', 18)}</span>
        </button>
        <button type="button" class="cms-row-card" data-dash-tab="journal" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${jourCount}</div>
            <div class="cms-row-card__meta">Journal-Posts</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('book', 18)}</span>
        </button>
        <button type="button" class="cms-row-card" data-dash-tab="inbox" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${unreadCount}</div>
            <div class="cms-row-card__meta">Ungelesen</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('mail', 18)}</span>
        </button>
        <button type="button" class="cms-row-card" data-dash-tab="media" style="padding:0.65rem 0.75rem; text-align:left; cursor:pointer;">
          <div>
            <div style="font-size:1.1rem; font-weight:700;">${state.images.length}</div>
            <div class="cms-row-card__meta">Medien${unusedCount ? ` (${unusedCount} frei)` : ''}</div>
          </div>
          <span style="color:var(--fg-muted);">${ci('image', 18)}</span>
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        <button type="button" class="btn btn--primary btn--sm" id="cms-dash-edit-pages" style="width:100%; justify-content:center;">
          ${ci('file', 14)} Seiten &amp; Bausteine bearbeiten
        </button>
        <button type="button" class="btn btn--secondary btn--sm" id="cms-dash-new-post" style="width:100%; justify-content:center;">
          ${ci('plus', 14)} Neuen Journal-Artikel schreiben
        </button>
        <button type="button" class="btn btn--secondary btn--sm" id="cms-dash-cmdk" style="width:100%; justify-content:center;">
          ${ci('search', 14)} Befehlspalette öffnen (⌘K)
        </button>
        ${admin && state.hasControlHub ? `
          <a href="/control/" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center; text-decoration:none; border-color:rgba(45,205,255,0.4); color:#2dcdff;">
            ${ci('shield', 14)} Control Hub (/control/) öffnen
          </a>
        ` : ''}
      </div>
    </div>
  `;

  const goTab = (tab, fn = null) => {
    state.tab = tab;
    state.editingSecIdx = null;
    if (fn) fn();
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === tab));
    renderSidebar();
  };

  document.getElementById('cms-dash-remote-update')?.addEventListener('click', (e) => runRemoteCoreUpdate(e.currentTarget));
  document.getElementById('cms-dash-check-updates')?.addEventListener('click', async (e) => {
    e.preventDefault();
    const link = e.currentTarget;
    link.textContent = 'Prüfe...';
    try {
      await fetch('/api/cms.php?action=hub_sync', { cache: 'no-store' });
      await loadAll();
      if (state.updateNotice?.hasUpdate) {
        toast(`✓ Update v${state.updateNotice.latestVersion || ''} verfügbar!`);
      } else {
        toast(`✓ System ist aktuell (v${verVal})`);
      }
    } catch {
      toast('❌ Update-Prüfung fehlgeschlagen');
      link.textContent = 'Auf Updates prüfen';
    }
  });

  sidebar.querySelectorAll('[data-dash-tab]').forEach((el) => {
    el.addEventListener('click', () => goTab(el.getAttribute('data-dash-tab')));
  });
  document.getElementById('cms-dash-edit-pages')?.addEventListener('click', () => goTab('pages'));
  document.getElementById('cms-dash-new-post')?.addEventListener('click', () => { goTab('journal'); createNewJournalPostAndOpen(); });
  document.getElementById('cms-dash-cmdk')?.addEventListener('click', openCommandPalette);
  document.getElementById('cms-dash-go-export')?.addEventListener('click', () => goTab('framework', () => { state.frameworkSubTab = 'portable'; }));
}

/* ==========================================================================
   TAB 1: SEITEN (Aufgeräumte Übersicht -> Fokussierter Abschnitt-Editor)
   ========================================================================== */
function renderPagesOverview(sidebar) {
  const pages = state.layout?.pages || {};
  const pageCfg = pages[state.selectedPageKey] || { sections: [] };
  const sections = pageCfg.sections || [];

  sidebar.innerHTML = `
    <div class="cms-field">
      <label>
        <span>Aktuelle Seite</span>
        <button type="button" id="cms-new-page-btn" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Neue Seite anlegen</button>
      </label>
      <select id="cms-page-select">
        ${Object.entries(pages).map(([k, cfg]) => `
          <option value="${esc(k)}" ${k === state.selectedPageKey ? 'selected' : ''}>
            ${esc(cfg.label || k)} (${esc(state.lang === 'en' ? cfg.pathEn : cfg.pathDe)})
          </option>
        `).join('')}
      </select>
    </div>

    <div class="cms-pane-head" style="margin-top:0.25rem;">
      <span style="font-size:12.5px; font-weight:600; color:var(--fg-muted);">Abschnitte auf dieser Seite (${sections.length})</span>
    </div>

    <div class="cms-list">
      ${sections.map((sec, idx) => `
        <div class="cms-row-card ${sec.visible === false ? 'is-hidden' : ''}" data-open-sec="${idx}">
          <div>
            <div class="cms-row-card__title">${esc(COMPONENT_NAMES[sec.component] || sec.component)}</div>
            <div class="cms-row-card__meta">
              <span>◐ ${esc(transitionTitle(sec.transition || 'none'))}${sec.bgMedia ? ' · Hintergrund aktiv' : ''}</span>
            </div>
          </div>
          <div class="cms-row-card__actions">
            <button type="button" class="cms-icon-btn" data-sec-up="${idx}" title="Nach oben">↑</button>
            <button type="button" class="cms-icon-btn" data-sec-down="${idx}" title="Nach unten">↓</button>
            <button type="button" class="cms-icon-btn" data-sec-vis="${idx}" title="Ein-/Ausblenden">${sec.visible === false ? ci('warning', 13) : ci('check', 13)}</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="cms-field" style="margin-top:auto; padding-top:1rem; border-top:1px solid var(--border);">
      <label>${ci('grid', 13)} Bausteine <span class="hint">in die Vorschau ziehen oder klicken</span></label>
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:0.4rem; margin-bottom:0.65rem;">
        ${BUILDER_BLOCKS.map((b, bi) => `
          <button
            type="button"
            class="btn btn--secondary btn--sm"
            draggable="true"
            data-builder-idx="${bi}"
            style="justify-content:flex-start; gap:0.4rem; font-size:11.5px; padding:0.4rem 0.55rem; cursor:grab;"
          >
            <span>${b.icon}</span><span>${esc(b.label)}</span>
          </button>
        `).join('')}
      </div>
      <div style="display:flex; gap:0.5rem;">
        <select id="cms-add-sec-select">
          ${COMPONENT_TYPES.map((c) => `<option value="${esc(c.tag)}">${esc(c.label)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn--secondary btn--sm" id="cms-add-sec-btn">+ Hinzufügen</button>
      </div>
    </div>

    <details class="cms-acc" style="margin-top:0.5rem;">
      <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('search', 14)} SEO &amp; OpenGraph (${esc(state.lang.toUpperCase())})</span></summary>
      <div class="cms-acc__body">
        <div class="cms-field">
          <label>Seitentitel (&lt;title&gt; / og:title)</label>
          <input type="text" id="cms-seo-title" value="${esc(activePagesData()[state.selectedPageKey]?.seo?.title || '')}" placeholder="Leer = Standard-HTML-Titel" />
        </div>
        <div class="cms-field">
          <label>Meta-Description</label>
          <textarea id="cms-seo-desc" rows="2" placeholder="Kurze Beschreibung für Google &amp; Social Media">${esc(activePagesData()[state.selectedPageKey]?.seo?.description || '')}</textarea>
        </div>
        <div class="cms-field">
          <label>OpenGraph-Bild URL <span class="hint">z. B. /assets/images/og/og-default.png</span></label>
          <input type="text" id="cms-seo-img" value="${esc(activePagesData()[state.selectedPageKey]?.seo?.ogImage || '')}" placeholder="/assets/images/og/..." />
        </div>
      </div>
    </details>

    ${(state.selectedPageKey === 'imprint' || state.selectedPageKey === 'privacy') ? `
      <details class="cms-acc">
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('file', 14)} Rechtstext direkt bearbeiten (${esc(state.lang.toUpperCase())})</span></summary>
        <div class="cms-acc__body">
          <p style="font-size:11.5px; color:var(--fg-muted); margin:0 0 0.45rem;">
            Optional: Wenn ausgefüllt, überschreibt dieser HTML-Text den statischen Text in der HTML-Datei. Leer lassen = statische HTML-Datei bleibt aktiv.
          </p>
          <div class="cms-field">
            <label>HTML-Inhalt</label>
            <textarea id="cms-legal-html" rows="6" style="font-family:var(--font-mono); font-size:11.5px;" placeholder="<h2>...</h2><p>...</p>">${esc(activePagesData()[state.selectedPageKey]?.legalHtml || '')}</textarea>
          </div>
        </div>
      </details>
    ` : ''}
  `;

  const ensurePageData = () => {
    const pagesObj = activePagesData();
    if (!pagesObj[state.selectedPageKey]) pagesObj[state.selectedPageKey] = {};
    if (!pagesObj[state.selectedPageKey].seo) pagesObj[state.selectedPageKey].seo = {};
    return pagesObj[state.selectedPageKey];
  };
  document.getElementById('cms-seo-title')?.addEventListener('input', (e) => {
    ensurePageData().seo.title = e.target.value;
    markDirty();
  });
  document.getElementById('cms-seo-desc')?.addEventListener('input', (e) => {
    ensurePageData().seo.description = e.target.value;
    markDirty();
  });
  document.getElementById('cms-seo-img')?.addEventListener('input', (e) => {
    ensurePageData().seo.ogImage = e.target.value;
    markDirty();
  });
  document.getElementById('cms-legal-html')?.addEventListener('input', (e) => {
    ensurePageData().legalHtml = e.target.value;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-page-select')?.addEventListener('change', (e) => {
    state.selectedPageKey = e.target.value;
    state.editingSecIdx = null;
    const iframe = document.getElementById('cms-preview-iframe');
    const label = document.getElementById('cms-preview-url-label');
    const url = currentPreviewUrl();
    if (iframe) iframe.src = url;
    if (label) label.textContent = url.replace('?cms_preview=1', '');
    renderSidebar();
  });

  document.getElementById('cms-new-page-btn')?.addEventListener('click', async () => {
    const name = await nkPrompt('Gib einen Namen für die neue Seite ein (z. B. Studio, Leistungen oder Showcase):', '', { title: 'Neue Seite erstellen', placeholder: 'z. B. Showcase', confirmLabel: 'Seite anlegen' });
    if (!name) return;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'seite';
    state.layout.pages[slug] = {
      label: name,
      pathDe: `/de/${slug}`,
      pathEn: `/en/${slug}`,
      sections: [
        { id: `${slug}-hero`, component: 'gs-hero', key: slug, variant: 'sm', transition: 'none', visible: true },
        { id: `${slug}-text`, component: 'gs-text-block', key: slug, transition: 'stage-curtain', visible: true },
      ],
    };
    state.pagesDe[slug] = {
      hero: { eyebrow: name, title: name, subtitle: 'Willkommen auf der neuen Seite.' },
      text: { eyebrow: 'Überblick', title: 'Inhalt der Seite', body: ['Bearbeite diesen Text direkt in Gamet Studios Nordik.'] },
    };
    state.pagesEn[slug] = JSON.parse(JSON.stringify(state.pagesDe[slug]));
    state.selectedPageKey = slug;
    markDirty();
    saveAll();
    renderApp();
  });

  sidebar.querySelectorAll('[data-open-sec]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      state.editingSecIdx = Number(card.getAttribute('data-open-sec'));
      state.secSubTab = 'content';
      renderSidebar();
      const sec = sections[state.editingSecIdx];
      if (sec) syncPreview(sec.id);
    });
  });

  sidebar.querySelectorAll('[data-sec-up]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-sec-up'));
      if (i <= 0) return;
      [sections[i - 1], sections[i]] = [sections[i], sections[i - 1]];
      markDirty();
      renderSidebar();
      syncPreview(sections[i - 1].id);
    });
  });

  sidebar.querySelectorAll('[data-sec-down]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-sec-down'));
      if (i >= sections.length - 1) return;
      [sections[i + 1], sections[i]] = [sections[i], sections[i + 1]];
      markDirty();
      renderSidebar();
      syncPreview(sections[i + 1].id);
    });
  });

  sidebar.querySelectorAll('[data-sec-vis]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-sec-vis'));
      sections[i].visible = sections[i].visible === false ? true : false;
      markDirty();
      renderSidebar();
      syncPreview();
    });
  });

  document.getElementById('cms-add-sec-btn')?.addEventListener('click', () => {
    const tag = document.getElementById('cms-add-sec-select')?.value || 'gs-text-block';
    const def = COMPONENT_TYPES.find((c) => c.tag === tag);
    insertBuilderBlock({ tag, defaultKey: def?.defaultKey || state.selectedPageKey });
  });

  sidebar.querySelectorAll('[data-builder-idx]').forEach((btn) => {
    const block = BUILDER_BLOCKS[Number(btn.getAttribute('data-builder-idx'))];
    if (!block) return;
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('application/x-gs-block', JSON.stringify(block));
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy';
    });
    btn.addEventListener('click', () => insertBuilderBlock(block));
  });
}

function defaultBlockData(blockType) {
  if (blockType === 'layout') {
    return {
      blockType: 'layout',
      eyebrow: '',
      title: '',
      columns: 'auto',
      gap: 'md',
      items: [
        defaultBlockData('text'),
        defaultBlockData('image'),
      ],
    };
  }
  if (blockType === 'image') return { blockType: 'image', image: '/assets/images/og/og-default.png', alt: '', caption: '', width: 'narrow' };
  if (blockType === 'split') return { blockType: 'split', imagePos: 'left', image: '/assets/images/og/og-default.png', eyebrow: 'Highlight', title: 'Überschrift', body: ['Hier steht dein Text neben dem Bild.'], ctaLabel: '', ctaHref: '' };
  if (blockType === 'video') return { blockType: 'video', title: '', videoUrl: '', caption: '' };
  if (blockType === 'buttons') return { blockType: 'buttons', align: 'center', buttons: [{ label: 'Mehr erfahren', href: '/de/', style: 'primary' }] };
  if (blockType === 'quote') return { blockType: 'quote', quote: 'Gutes Design entsteht, wenn Form und Funktion zusammenfinden.', author: 'Gamet Studios' };
  if (blockType === 'faq') return { blockType: 'faq', title: 'Häufige Fragen', items: [{ q: 'Wie funktioniert das?', a: 'Du kannst jede Frage direkt in Nordik anpassen.' }] };
  if (blockType === 'spacer') return { blockType: 'spacer', height: 'md', line: true };
  return { blockType: 'text', eyebrow: '', title: 'Neuer Textblock', body: ['Schreibe hier deinen Absatz.'], align: 'left' };
}

function insertBuilderBlock(block, insertIdx = null) {
  const pageKey = state.selectedPageKey;
  const pageCfg = state.layout?.pages?.[pageKey];
  if (!pageCfg) return;
  if (!Array.isArray(pageCfg.sections)) pageCfg.sections = [];
  const uid = Date.now().toString(36);
  const tag = block.tag || 'gs-custom-block';
  const secKey = tag === 'gs-custom-block' ? `cb_${uid}` : (block.defaultKey || pageKey);
  const newSec = {
    id: `${pageKey}-${uid}`,
    component: tag,
    key: secKey,
    transition: tag === 'gs-custom-block' ? 'none' : 'stage-curtain',
    visible: true,
  };
  if (tag === 'gs-custom-block') {
    const seed = defaultBlockData(block.blockType || 'text');
    for (const langObj of [state.pagesDe, state.pagesEn]) {
      if (!langObj[pageKey]) langObj[pageKey] = {};
      langObj[pageKey][secKey] = JSON.parse(JSON.stringify(seed));
    }
  }
  const idx = insertIdx !== null && insertIdx >= 0 && insertIdx <= pageCfg.sections.length
    ? insertIdx
    : pageCfg.sections.length;
  pageCfg.sections.splice(idx, 0, newSec);
  state.tab = 'pages';
  state.editingSecIdx = idx;
  state.secSubTab = 'content';
  markDirty();
  renderSidebar();
  syncPreview(newSec.id);
}

function renderFocusedSectionEditor(sidebar) {
  const pageCfg = state.layout?.pages?.[state.selectedPageKey];
  const sections = pageCfg?.sections || [];
  const sec = sections[state.editingSecIdx];
  if (!sec) {
    state.editingSecIdx = null;
    renderPagesOverview(sidebar);
    return;
  }

  const pagesData = activePagesData();
  const dataKey = sec.key || state.selectedPageKey;

  sidebar.innerHTML = `
    <button type="button" class="cms-back-btn" id="cms-back-to-sections">
      ← Alle Abschnitte (${esc(pageCfg.label || state.selectedPageKey)})
    </button>

    <div class="cms-pane-head">
      <div class="cms-pane-title">${esc(COMPONENT_NAMES[sec.component] || sec.component)}</div>
      <span class="pill pill--outline">${state.lang.toUpperCase()}</span>
    </div>

    <div class="cms-subtabs" style="grid-template-columns:repeat(3,1fr);">
      <button type="button" class="cms-subtab ${state.secSubTab === 'content' ? 'is-active' : ''}" data-sec-subtab="content">Inhalt</button>
      <button type="button" class="cms-subtab ${state.secSubTab === 'background' ? 'is-active' : ''}" data-sec-subtab="background">Hintergrund</button>
      <button type="button" class="cms-subtab ${state.secSubTab === 'transition' ? 'is-active' : ''}" data-sec-subtab="transition">Übergang</button>
    </div>

    <div id="cms-sec-subbody" style="display:flex; flex-direction:column; gap:1rem;"></div>
  `;

  document.getElementById('cms-back-to-sections')?.addEventListener('click', () => {
    state.editingSecIdx = null;
    renderSidebar();
  });

  sidebar.querySelectorAll('[data-sec-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.secSubTab = btn.getAttribute('data-sec-subtab') || 'content';
      renderFocusedSectionEditor(sidebar);
    });
  });

  const subBody = document.getElementById('cms-sec-subbody');
  if (!subBody) return;

  if (state.secSubTab === 'background') {
    const curEdges = sec.bgEdges || 'all-sides';
    const curFeather = sec.bgFeather !== undefined ? sec.bgFeather : 32;
    const curOpacity = sec.bgOpacity !== undefined ? sec.bgOpacity : 0.32;
    const curBlur = sec.bgBlur !== undefined ? sec.bgBlur : 0;

    subBody.innerHTML = `
      <div class="cms-field">
        <label>
          <span>Hintergrund-Bild oder -Video</span>
          ${sec.bgMedia ? `<button type="button" id="cms-clear-bg" style="background:none; border:none; color:var(--danger); font-size:12px; cursor:pointer;">✕ Entfernen</button>` : ''}
        </label>
        <select id="cms-bg-pick">
          <option value="">— Aus Mediathek wählen —</option>
          ${state.images.map((m) => `<option value="${esc(m.url)}" ${sec.bgMedia === m.url ? 'selected' : ''}>[${esc(m.folder)}] ${esc(m.name)}</option>`).join('')}
        </select>
        <input type="text" id="cms-bg-url" value="${esc(sec.bgMedia || '')}" placeholder="Oder Bild-/Video-URL (/assets/... oder .mp4)" style="margin-top:0.35rem;" />
      </div>

      <form id="cms-bg-upload-form" class="cms-upload-box">
        <div class="cms-field">
          <label>Eigenes Bild oder Video (.mp4/.webm) hochladen</label>
          <input type="file" id="cms-bg-file-input" name="file" accept=".jpg,.jpeg,.png,.webp,.gif,.svg,.mp4,.webm,.mov" style="font-size:12.5px;" />
        </div>
        <button type="submit" class="btn btn--primary btn--sm" id="cms-bg-up-btn" style="width:100%;">Jetzt hochladen & als Hintergrund setzen</button>
      </form>

      <div class="cms-grid-2">
        <div class="cms-field">
          <label>Deckkraft <span id="cms-bg-op-val">${Math.round(curOpacity * 100)}%</span></label>
          <input type="range" id="cms-bg-opacity" min="0.05" max="1" step="0.05" value="${curOpacity}" />
        </div>
        <div class="cms-field">
          <label>Weichzeichner <span id="cms-bg-blur-val">${curBlur}px</span></label>
          <input type="range" id="cms-bg-blur" min="0" max="40" step="2" value="${curBlur}" />
        </div>
      </div>

      <div class="cms-field">
        <label>Breite des weichen Rand-Übergangs <span id="cms-bg-feather-val">${curFeather}%</span></label>
        <input type="range" id="cms-bg-feather" min="10" max="48" step="2" value="${curFeather}" />
      </div>

      <div class="cms-field">
        <label>Ränder-Darstellung (Weicher Übergang an den Seiten)</label>
        <div class="cms-trans-list">
          ${BG_EDGE_MODES.map((m) => `
            <div class="cms-trans-option ${curEdges === m.id ? 'is-active' : ''}" data-pick-edges="${esc(m.id)}">
              <div>
                <div class="cms-trans-option__title">${esc(m.title)}</div>
                <div class="cms-trans-option__desc">${esc(m.desc)}</div>
              </div>
              <span style="color:var(--accent); font-weight:700;">${curEdges === m.id ? '✓' : ''}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('cms-bg-pick')?.addEventListener('change', (e) => {
      sec.bgMedia = e.target.value;
      if (!sec.bgEdges) sec.bgEdges = 'all-sides';
      markDirty();
      renderFocusedSectionEditor(sidebar);
      syncPreview(sec.id);
    });

    document.getElementById('cms-bg-url')?.addEventListener('input', (e) => {
      sec.bgMedia = e.target.value.trim();
      if (!sec.bgEdges) sec.bgEdges = 'all-sides';
      markDirty();
      syncPreview(sec.id);
    });

    document.getElementById('cms-clear-bg')?.addEventListener('click', () => {
      delete sec.bgMedia;
      markDirty();
      renderFocusedSectionEditor(sidebar);
      syncPreview(sec.id);
    });

    const doBgUpload = async () => {
      const fileInput = document.getElementById('cms-bg-file-input');
      const file = fileInput?.files?.[0];
      if (!file) return;
      const upBtn = document.getElementById('cms-bg-up-btn');
      try {
        const data = await uploadMediaFile(file, 'backgrounds', (pct) => {
          if (upBtn) upBtn.textContent = `Lädt hoch (${pct}%)…`;
        });
        state.images = data.images || [];
        sec.bgMedia = data.uploaded;
        if (!sec.bgEdges) sec.bgEdges = 'all-sides';
        markDirty();
        toast('✓ Hintergrund hochgeladen & aktiviert');
        renderFocusedSectionEditor(sidebar);
        syncPreview(sec.id);
      } catch (err) {
        if (upBtn) upBtn.textContent = 'Jetzt hochladen & als Hintergrund setzen';
        toast('Fehler: ' + err.message);
      }
    };

    document.getElementById('cms-bg-upload-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      doBgUpload();
    });

    document.getElementById('cms-bg-file-input')?.addEventListener('change', () => {
      doBgUpload();
    });

    document.getElementById('cms-bg-feather')?.addEventListener('input', (e) => {
      sec.bgFeather = parseInt(e.target.value, 10) || 32;
      const lbl = document.getElementById('cms-bg-feather-val');
      if (lbl) lbl.textContent = `${sec.bgFeather}%`;
      markDirty();
      syncPreview(sec.id);
    });

    document.getElementById('cms-bg-opacity')?.addEventListener('input', (e) => {
      sec.bgOpacity = parseFloat(e.target.value);
      const lbl = document.getElementById('cms-bg-op-val');
      if (lbl) lbl.textContent = `${Math.round(sec.bgOpacity * 100)}%`;
      markDirty();
      syncPreview(sec.id);
    });

    document.getElementById('cms-bg-blur')?.addEventListener('input', (e) => {
      sec.bgBlur = parseInt(e.target.value, 10) || 0;
      const lbl = document.getElementById('cms-bg-blur-val');
      if (lbl) lbl.textContent = `${sec.bgBlur}px`;
      markDirty();
      syncPreview(sec.id);
    });

    subBody.querySelectorAll('[data-pick-edges]').forEach((el) => {
      el.addEventListener('click', () => {
        sec.bgEdges = el.getAttribute('data-pick-edges') || 'all-sides';
        markDirty();
        renderFocusedSectionEditor(sidebar);
        syncPreview(sec.id);
      });
    });
    return;
  }

  if (state.secSubTab === 'transition') {
    subBody.innerHTML = `
      <div class="cms-field">
        <label>Weiche Überblendung zum vorherigen Abschnitt</label>
        <div class="cms-trans-list">
          ${TRANSITIONS.map((t) => `
            <div class="cms-trans-option ${(sec.transition || 'none') === t.id ? 'is-active' : ''}" data-pick-trans="${esc(t.id)}">
              <div>
                <div class="cms-trans-option__title">${esc(t.title)}</div>
                <div class="cms-trans-option__desc">${esc(t.desc)}</div>
              </div>
              <span style="color:var(--accent); font-weight:700;">${(sec.transition || 'none') === t.id ? '✓' : ''}</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${['gs-projects-grid', 'gs-team-grid'].includes(sec.component) ? `
        <div class="cms-field">
          <label>Maximale Anzahl gezeigter Kacheln <span class="hint">0 = Alle zeigen</span></label>
          <input type="number" id="cms-sec-limit" value="${Number(sec.limit) || 0}" min="0" max="50" />
        </div>
      ` : `
        <div class="cms-field">
          <label>Darstellungs-Größe</label>
          <select id="cms-sec-variant">
            <option value="" ${!sec.variant ? 'selected' : ''}>Groß (Standard)</option>
            <option value="sm" ${sec.variant === 'sm' ? 'selected' : ''}>Kompakt</option>
            <option value="wide" ${sec.variant === 'wide' ? 'selected' : ''}>Breit</option>
          </select>
        </div>
      `}

      <div style="padding-top:1rem; border-top:1px solid var(--border); display:flex; justify-content:space-between;">
        <button type="button" class="btn btn--secondary btn--sm" id="cms-del-sec-btn" style="color:var(--danger); border-color:var(--danger);">
          Abschnitt von Seite entfernen
        </button>
      </div>
    `;

    subBody.querySelectorAll('[data-pick-trans]').forEach((el) => {
      el.addEventListener('click', () => {
        sec.transition = el.getAttribute('data-pick-trans') || 'none';
        markDirty();
        renderFocusedSectionEditor(sidebar);
        syncPreview(sec.id);
      });
    });

    document.getElementById('cms-sec-limit')?.addEventListener('input', (e) => {
      sec.limit = parseInt(e.target.value, 10) || 0;
      markDirty();
      syncPreview(sec.id);
    });

    document.getElementById('cms-sec-variant')?.addEventListener('change', (e) => {
      sec.variant = e.target.value;
      markDirty();
      syncPreview(sec.id);
    });

    document.getElementById('cms-del-sec-btn')?.addEventListener('click', async () => {
      if (!(await nkConfirm('Diesen Abschnitt wirklich von der Seite entfernen?', { title: 'Abschnitt entfernen', confirmLabel: 'Entfernen', danger: true }))) return;
      sections.splice(state.editingSecIdx, 1);
      state.editingSecIdx = null;
      markDirty();
      renderSidebar();
      syncPreview();
    });
  } else {
    subBody.innerHTML = renderCleanSectionContentHtml(sec, pagesData, dataKey);
    bindCleanSectionContentEvents(subBody, sec, pagesData, dataKey, sidebar);
  }
}

function renderCleanSectionContentHtml(sec, pagesData, key) {
  if (sec.component === 'gs-hero') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].hero) pagesData[key].hero = { eyebrow: '', title: '', subtitle: '', ctas: [], meta: [] };
    const h = pagesData[key].hero;
    return `
      <div class="cms-field">
        <label>Kleines Label oben (Eyebrow)</label>
        <input type="text" data-hero="eyebrow" value="${esc(h.eyebrow || '')}" />
      </div>
      <div class="cms-field">
        <label>Haupt-Überschrift</label>
        <textarea rows="3" data-hero="title">${esc(h.title || '')}</textarea>
      </div>
      <div class="cms-field">
        <label>Einleitungstext darunter</label>
        <textarea rows="3" data-hero="subtitle">${esc(h.subtitle || '')}</textarea>
      </div>
      <div class="cms-field">
        <label>
          <span>Buttons (${(h.ctas || []).length})</span>
          <button type="button" id="cms-add-hero-cta" style="background:none; border:none; color:var(--accent); font-size:12px; cursor:pointer;">+ Button</button>
        </label>
        ${(h.ctas || []).map((c, i) => `
          <details class="cms-acc" ${i === 0 ? 'open' : ''}>
            <summary><span>Button ${i + 1}: ${esc(c.label)}</span></summary>
            <div class="cms-acc__body">
              <div class="cms-field"><label>Beschriftung</label><input type="text" data-hero-cta="${i}" data-k="label" value="${esc(c.label)}" /></div>
              <div class="cms-field"><label>Ziel-Link</label><input type="text" data-hero-cta="${i}" data-k="href" value="${esc(c.href)}" /></div>
            </div>
          </details>
        `).join('')}
      </div>
    `;
  }

  if (sec.component === 'gs-feature-cards') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].features) pagesData[key].features = { eyebrow: '', title: '', intro: '', items: [] };
    const f = pagesData[key].features;
    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-feat="eyebrow" value="${esc(f.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift</label><input type="text" data-feat="title" value="${esc(f.title || '')}" /></div>
      <div class="cms-field"><label>Einleitung</label><textarea rows="2" data-feat="intro">${esc(f.intro || '')}</textarea></div>
      <div class="cms-field">
        <label>
          <span>Einträge (${(f.items || []).length})</span>
          <button type="button" id="cms-add-feat-item" style="background:none; border:none; color:var(--accent); font-size:12px; cursor:pointer;">+ Eintrag</button>
        </label>
        <div>
          ${(f.items || []).map((it, i) => `
            <details class="cms-acc" ${i === 0 ? 'open' : ''}>
              <summary><span>0${i + 1} · ${esc(it.title)}</span></summary>
              <div class="cms-acc__body">
                <div class="cms-field"><label>Titel</label><input type="text" data-feat-item="${i}" data-k="title" value="${esc(it.title)}" /></div>
                <div class="cms-field"><label>Beschreibung</label><textarea rows="2" data-feat-item="${i}" data-k="body">${esc(it.body)}</textarea></div>
                <button type="button" class="btn btn--secondary btn--sm" data-del-feat-item="${i}" style="color:var(--danger);">Eintrag löschen</button>
              </div>
            </details>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sec.component === 'gs-text-block') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].text) pagesData[key].text = { eyebrow: '', title: '', body: [] };
    const t = pagesData[key].text;
    const paragraphs = Array.isArray(t.body) ? t.body.join('\n\n') : String(t.body || '');
    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-txt="eyebrow" value="${esc(t.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift</label><input type="text" data-txt="title" value="${esc(t.title || '')}" /></div>
      <div class="cms-field">
        <label>Fließtext <span class="hint">Leerzeile = neuer Absatz</span></label>
        <textarea rows="9" id="cms-txt-body">${esc(paragraphs)}</textarea>
      </div>
    `;
  }

  if (sec.component === 'gs-marquee') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].marquee) pagesData[key].marquee = { items: [] };
    const m = pagesData[key].marquee;
    return `
      <div class="cms-field">
        <label>Begriffe im Laufband <span class="hint">Ein Begriff pro Zeile</span></label>
        <textarea rows="8" id="cms-marquee-items">${esc((m.items || []).join('\n'))}</textarea>
      </div>
    `;
  }

  if (sec.component === 'gs-cta') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].cta) pagesData[key].cta = { eyebrow: '', title: '', subtitle: '', ctas: [] };
    const c = pagesData[key].cta;
    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-cta="eyebrow" value="${esc(c.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift</label><input type="text" data-cta="title" value="${esc(c.title || '')}" /></div>
      <div class="cms-field"><label>Untertitel</label><textarea rows="2" data-cta="subtitle">${esc(c.subtitle || '')}</textarea></div>
      <div class="cms-field">
        <label>Buttons</label>
        ${(c.ctas || []).map((btn, i) => `
          <details class="cms-acc" ${i === 0 ? 'open' : ''}>
            <summary><span>Button ${i + 1}: ${esc(btn.label)}</span></summary>
            <div class="cms-acc__body">
              <div class="cms-field"><label>Text</label><input type="text" data-cta-btn="${i}" data-k="label" value="${esc(btn.label)}" /></div>
              <div class="cms-field"><label>Link</label><input type="text" data-cta-btn="${i}" data-k="href" value="${esc(btn.href)}" /></div>
            </div>
          </details>
        `).join('')}
      </div>
    `;
  }

  if (sec.component === 'gs-projects-grid') {
    if (!pagesData.projectsHead) pagesData.projectsHead = { eyebrow: '', title: '', ctaLabel: '', ctaHref: '' };
    const ph = pagesData.projectsHead;
    const pList = activeProjectsData().items || [];
    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-phead="eyebrow" value="${esc(ph.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift</label><input type="text" data-phead="title" value="${esc(ph.title || '')}" /></div>
      <div class="cms-grid-2">
        <div class="cms-field"><label>Button-Text</label><input type="text" data-phead="ctaLabel" value="${esc(ph.ctaLabel || '')}" /></div>
        <div class="cms-field"><label>Button-Link</label><input type="text" data-phead="ctaHref" value="${esc(ph.ctaHref || '')}" /></div>
      </div>
      <div class="cms-field" style="margin-top:0.5rem; padding-top:0.85rem; border-top:1px solid var(--border);">
        <label>
          <span>Projekte verwalten (${pList.length})</span>
          <button type="button" class="btn btn--primary btn--sm" id="cms-inline-add-proj" style="padding:0.25rem 0.65rem; font-size:12px;">+ Projekt hinzufügen</button>
        </label>
        <div class="cms-list" style="margin-top:0.35rem;">
          ${pList.map((p, i) => `
            <div class="cms-row-card" data-inline-edit-proj="${i}" style="padding:0.6rem 0.8rem;">
              <div class="cms-row-card__title" style="font-size:13px; margin:0;">${esc(p.title)}</div>
              <span style="font-size:12px; color:var(--accent);">Bearbeiten →</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sec.component === 'gs-team-grid') {
    if (!pagesData.membersHead) pagesData.membersHead = { eyebrow: '', title: '', intro: '', ctaLabel: '', ctaHref: '' };
    const mh = pagesData.membersHead;
    const mList = activeMembersData().items || [];
    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-mhead="eyebrow" value="${esc(mh.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift</label><input type="text" data-mhead="title" value="${esc(mh.title || '')}" /></div>
      <div class="cms-field"><label>Einleitung</label><textarea rows="2" data-mhead="intro">${esc(mh.intro || '')}</textarea></div>
      <div class="cms-field" style="margin-top:0.5rem; padding-top:0.85rem; border-top:1px solid var(--border);">
        <label>
          <span>Mitglieder verwalten (${mList.length})</span>
          <button type="button" class="btn btn--primary btn--sm" id="cms-inline-add-mem" style="padding:0.25rem 0.65rem; font-size:12px;">+ Mitglied hinzufügen</button>
        </label>
        <div class="cms-list" style="margin-top:0.35rem;">
          ${mList.map((m, i) => `
            <div class="cms-row-card" data-inline-edit-mem="${i}" style="padding:0.6rem 0.8rem;">
              <div>
                <div class="cms-row-card__title" style="font-size:13px; margin:0;">${esc(m.name)}</div>
                <div class="cms-row-card__meta" style="font-size:11px;">${esc(m.role || '')}</div>
              </div>
              <span style="font-size:12px; color:var(--accent);">Bearbeiten →</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sec.component === 'gs-journal-list') {
    const jList = state.journal || [];
    return `
      <div class="cms-field">
        <label>
          <span>Journal-Artikel verwalten (${jList.length})</span>
          <button type="button" class="btn btn--primary btn--sm" id="cms-inline-add-journal" style="padding:0.25rem 0.65rem; font-size:12px;">+ Neuer Artikel</button>
        </label>
        <div class="cms-list" style="margin-top:0.35rem;">
          ${jList.map((j, i) => `
            <div class="cms-row-card" data-inline-edit-journal="${i}" style="padding:0.6rem 0.8rem;">
              <div>
                <div class="cms-row-card__title" style="font-size:13px; margin:0;">${esc(j.title)}</div>
                <div class="cms-row-card__meta" style="font-size:11px;">${esc(j.date || '')} · ${esc(j.category || 'Essay')}</div>
              </div>
              <span style="font-size:12px; color:var(--accent);">Markdown →</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sec.component === 'gs-social-feed') {
    if (!pagesData[key]) pagesData[key] = {};
    if (!pagesData[key].socialFeed) {
      pagesData[key].socialFeed = {
        eyebrow: state.lang === 'en' ? 'Live from the collective' : 'Live aus dem Kollektiv',
        title: state.lang === 'en' ? 'Latest <span class="accent">content</span> & releases' : 'Neuste <span class="accent">Inhalte</span> & Releases',
        intro: state.lang === 'en'
          ? 'Automatically synced with our channels – always showing the latest video and newest post.'
          : 'Automatisch synchronisiert mit unseren Kanälen – immer das aktuellste Video und der neuste Beitrag.',
        items: [
          { platform: 'youtube', url: 'https://www.youtube.com/@gametstudios', label: '' },
          { platform: 'instagram', url: 'https://www.instagram.com/gametstudios', label: '' },
        ],
      };
    }
    const sf = pagesData[key].socialFeed;
    if (!Array.isArray(sf.items)) sf.items = [];

    const PLATFORMS = [
      { id: 'youtube', label: 'YouTube (Neustes Video vom Kanal)' },
      { id: 'instagram', label: 'Instagram (Neuster Post / Reel vom Account)' },
      { id: 'x', label: 'X / Twitter (Neuster Post vom Account)' },
      { id: 'tiktok', label: 'TikTok (Neustes Video vom Account)' },
      { id: 'bluesky', label: 'Bluesky (Neuster Post vom Account)' },
      { id: 'mastodon', label: 'Mastodon (Neuster Tröt vom Account)' },
      { id: 'rss', label: 'RSS / Podcast Feed (Neuste Folge / Beitrag)' },
    ];

    const PLACEHOLDERS = {
      youtube: 'https://www.youtube.com/@gametstudios',
      instagram: 'https://www.instagram.com/gametstudios',
      x: 'https://x.com/gametstudios',
      tiktok: 'https://www.tiktok.com/@gametstudios',
      bluesky: 'https://bsky.app/profile/handle.bsky.social',
      mastodon: 'https://mastodon.social/@user',
      rss: 'https://example.com/feed.xml',
    };

    return `
      <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-sfeed="eyebrow" value="${esc(sf.eyebrow || '')}" /></div>
      <div class="cms-field"><label>Überschrift <span class="hint">Tipp: &lt;span class="accent"&gt;Wort&lt;/span&gt;</span></label><input type="text" data-sfeed="title" value="${esc(sf.title || '')}" /></div>
      <div class="cms-field"><label>Einleitung</label><textarea rows="2" data-sfeed="intro">${esc(sf.intro || '')}</textarea></div>

      <div class="cms-field" style="margin-top:0.35rem; padding-top:0.75rem; border-top:1px solid var(--border);">
        <label>
          <span>Verbundene Kanäle / Accounts (${sf.items.length})</span>
          <button type="button" id="cms-add-sfeed-item" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Kanal hinzufügen</button>
        </label>
        <span class="hint" style="margin-bottom:0.35rem;">
          Tipp: Bei <strong>1 Kanal</strong> wird ein großes Cinema-Spotlight dargestellt, ab <strong>2 Kanälen</strong> ein mehrspaltiges Grid. Das System zieht immer automatisch das neuste Video / den neusten Post!
        </span>

        <div>
          ${sf.items.map((it, i) => `
            <details class="cms-acc" ${i === 0 ? 'open' : ''}>
              <summary>
                <span>0${i + 1} · ${esc((it.platform || 'youtube').toUpperCase())} — ${esc(it.url || 'URL eingeben')}</span>
                
              </summary>
              <div class="cms-acc__body">
                <div class="cms-field">
                  <label>Plattform auswählen</label>
                  <select data-sfeed-item="${i}" data-k="platform">
                    ${PLATFORMS.map((p) => `<option value="${esc(p.id)}" ${it.platform === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
                  </select>
                </div>

                <div class="cms-field">
                  <label>Account- / Kanal-URL</label>
                  <input
                    type="text"
                    data-sfeed-item="${i}"
                    data-k="url"
                    value="${esc(it.url || '')}"
                    placeholder="${esc(PLACEHOLDERS[it.platform] || 'https://...')}"
                  />
                </div>

                <div class="cms-field">
                  <label>Eigenes Badge-Label <span class="hint">optional (leer = automatisch)</span></label>
                  <input
                    type="text"
                    data-sfeed-item="${i}"
                    data-k="label"
                    value="${esc(it.label || '')}"
                    placeholder="z. B. Neustes YouTube-Video"
                  />
                </div>

                <div id="cms-sfeed-test-res-${i}" style="display:none; padding:0.5rem 0.65rem; border-radius:6px; background:#09090c; border:1px solid var(--border); font-size:11.5px; color:#34d399; line-height:1.45;"></div>

                <div style="display:flex; gap:0.4rem;">
                  <button type="button" class="btn btn--secondary btn--sm" data-test-sfeed-item="${i}" style="flex:1; justify-content:center;">
                    ↻ Jetzt testen & neusten Inhalt ziehen
                  </button>
                  <button type="button" class="btn btn--secondary btn--sm" data-del-sfeed-item="${i}" style="color:var(--danger);">
                    Löschen
                  </button>
                </div>
              </div>
            </details>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sec.component === 'gs-custom-block') {
    const pKey = state.selectedPageKey;
    if (!pagesData[pKey]) pagesData[pKey] = {};
    if (!pagesData[pKey][key]) pagesData[pKey][key] = defaultBlockData('text');
    const cb = pagesData[pKey][key];
    const bType = cb.blockType || 'text';
    const mediaOpts = (state.images || [])
      .filter((m) => m.type !== 'video')
      .map((m) => `<option value="${esc(m.url)}" ${cb.image === m.url ? 'selected' : ''}>${esc(m.folder)}/${esc(m.name)}</option>`)
      .join('');
    const bodyText = Array.isArray(cb.body) ? cb.body.join('\n\n') : String(cb.body || '');

    return `
      <div class="cms-field">
        <label>Baustein-Typ</label>
        <select id="cms-cb-type">
          ${[
            ['layout', 'Spalten-Layout (1–4 Spalten)'],
            ['text', 'Textblock'],
            ['image', 'Bild'],
            ['split', '◧ Bild + Text (2-Spalten)'],
            ['video', 'Video (MP4 / YouTube)'],
            ['buttons', 'Buttons'],
            ['quote', 'Zitat'],
            ['faq', 'FAQ / Accordion'],
            ['spacer', '― Trenner / Abstand'],
          ].map(([v, l]) => `<option value="${v}" ${bType === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>
      ${bType === 'layout' ? `
        <div class="cms-grid-2">
          <div class="cms-field">
            <label>Spalten</label>
            <select id="cms-cb-cols">
              <option value="auto" ${(!cb.columns || cb.columns === 'auto') ? 'selected' : ''}>Auto (passt sich Elementen an)</option>
              ${[1, 2, 3, 4].map((n) => `<option value="${n}" ${Number(cb.columns) === n ? 'selected' : ''}>${n} Spalte${n > 1 ? 'n' : ''}</option>`).join('')}
            </select>
          </div>
          <div class="cms-field">
            <label>Abstand</label>
            <select data-cb="gap">
              <option value="sm" ${cb.gap === 'sm' ? 'selected' : ''}>Kompakt</option>
              <option value="md" ${(!cb.gap || cb.gap === 'md') ? 'selected' : ''}>Normal</option>
              <option value="lg" ${cb.gap === 'lg' ? 'selected' : ''}>Groß</option>
            </select>
          </div>
        </div>
        <div class="cms-field"><label>Überschrift über Layout (optional)</label><input type="text" data-cb="title" value="${esc(cb.title || '')}" /></div>
        <div class="cms-field">
          <label>
            <span>Elemente im Layout (${(cb.items || []).length})</span>
            <select id="cms-cb-layout-add" style="width:auto; font-size:11.5px; padding:0.2rem 0.4rem;">
              <option value="">+ Element einfügen…</option>
              <option value="text">Textblock</option>
              <option value="image">Bild</option>
              <option value="video">Video</option>
              <option value="buttons">Buttons</option>
              <option value="quote">Zitat</option>
              <option value="faq">FAQ</option>
            </select>
          </label>
          <div style="display:flex; flex-direction:column; gap:0.5rem;">
            ${(cb.items || []).map((it, li) => `
              <details class="cms-acc" ${li === 0 ? 'open' : ''}>
                <summary>
                  <span>${li + 1}. ${esc(it.blockType || 'text')} ${it.title ? `· ${esc(it.title).slice(0, 18)}` : ''}</span>
                  <span style="display:inline-flex; gap:0.2rem;">
                    <button type="button" class="cms-icon-btn" data-li-up="${li}" title="Vor">↑</button>
                    <button type="button" class="cms-icon-btn" data-li-down="${li}" title="Zurück">↓</button>
                    <button type="button" class="cms-icon-btn" data-li-del="${li}" style="color:var(--danger);" title="Löschen">×</button>
                  </span>
                </summary>
                <div class="cms-acc__body">
                  ${it.blockType === 'text' ? `
                    <div class="cms-field"><label>Titel</label><input type="text" data-li-f="${li}" data-k="title" value="${esc(it.title || '')}" /></div>
                    <div class="cms-field"><label>Text</label><textarea rows="3" data-li-body="${li}">${esc(Array.isArray(it.body) ? it.body.join('\n\n') : (it.body || ''))}</textarea></div>
                  ` : ''}
                  ${it.blockType === 'image' ? `
                    <div class="cms-field"><label>Bild wählen</label><select data-li-f="${li}" data-k="image"><option value="">— Bild —</option>${(state.images || []).filter((m) => m.type !== 'video').map((m) => `<option value="${esc(m.url)}" ${it.image === m.url ? 'selected' : ''}>${esc(m.folder)}/${esc(m.name)}</option>`).join('')}</select></div>
                    <div class="cms-field"><label>Bildunterschrift</label><input type="text" data-li-f="${li}" data-k="caption" value="${esc(it.caption || '')}" /></div>
                  ` : ''}
                  ${it.blockType === 'video' ? `
                    <div class="cms-field"><label>Video-URL (YouTube / Vimeo / MP4)</label><input type="text" data-li-f="${li}" data-k="videoUrl" value="${esc(it.videoUrl || '')}" placeholder="https://vimeo.com/... oder https://youtube.com/..." /></div>
                    <div class="cms-field"><label>Titel</label><input type="text" data-li-f="${li}" data-k="title" value="${esc(it.title || '')}" /></div>
                  ` : ''}
                  ${it.blockType === 'quote' ? `
                    <div class="cms-field"><label>Zitat</label><textarea rows="2" data-li-f="${li}" data-k="quote">${esc(it.quote || '')}</textarea></div>
                    <div class="cms-field"><label>Autor</label><input type="text" data-li-f="${li}" data-k="author" value="${esc(it.author || '')}" /></div>
                  ` : ''}
                  ${it.blockType === 'buttons' ? `
                    <div class="cms-field"><label>Button-Text</label><input type="text" data-li-btn="${li}" data-k="label" value="${esc(it.buttons?.[0]?.label || 'Mehr erfahren')}" /></div>
                    <div class="cms-field"><label>Button-Link</label><input type="text" data-li-btn="${li}" data-k="href" value="${esc(it.buttons?.[0]?.href || '/de/')}" /></div>
                  ` : ''}
                  ${it.blockType === 'faq' ? `
                    <div class="cms-field"><label>Frage</label><input type="text" data-li-faq="${li}" data-k="q" value="${esc(it.items?.[0]?.q || '')}" /></div>
                    <div class="cms-field"><label>Antwort</label><textarea rows="2" data-li-faq="${li}" data-k="a">${esc(it.items?.[0]?.a || '')}</textarea></div>
                  ` : ''}
                </div>
              </details>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${bType === 'text' ? `
        <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-cb="eyebrow" value="${esc(cb.eyebrow || '')}" /></div>
        <div class="cms-field"><label>Überschrift</label><input type="text" data-cb="title" value="${esc(cb.title || '')}" /></div>
        <div class="cms-field"><label>Absätze <span class="hint">Leerzeile = neuer Absatz</span></label><textarea rows="5" id="cms-cb-body">${esc(bodyText)}</textarea></div>
        <div class="cms-field"><label>Ausrichtung</label><select data-cb="align"><option value="left" ${cb.align !== 'center' ? 'selected' : ''}>Links</option><option value="center" ${cb.align === 'center' ? 'selected' : ''}>Zentriert</option></select></div>
      ` : ''}
      ${bType === 'image' ? `
        <div class="cms-field"><label>Bild aus Medien wählen</label><select id="cms-cb-img-pick"><option value="">— Bild wählen —</option>${mediaOpts}</select></div>
        <div class="cms-field"><label>Oder Bild-URL</label><input type="text" data-cb="image" id="cms-cb-img" value="${esc(cb.image || '')}" /></div>
        <div class="cms-field"><label>Bildunterschrift</label><input type="text" data-cb="caption" value="${esc(cb.caption || '')}" /></div>
        <div class="cms-field"><label>Alt-Text</label><input type="text" data-cb="alt" value="${esc(cb.alt || '')}" /></div>
        <div class="cms-field"><label>Breite</label><select data-cb="width"><option value="narrow" ${cb.width !== 'wide' ? 'selected' : ''}>Normal (820px)</option><option value="wide" ${cb.width === 'wide' ? 'selected' : ''}>Breit (1180px)</option></select></div>
      ` : ''}
      ${bType === 'split' ? `
        <div class="cms-field"><label>Bild-Position</label><select data-cb="imagePos"><option value="left" ${cb.imagePos !== 'right' ? 'selected' : ''}>Bild links · Text rechts</option><option value="right" ${cb.imagePos === 'right' ? 'selected' : ''}>Text links · Bild rechts</option></select></div>
        <div class="cms-field"><label>Bild wählen</label><select id="cms-cb-img-pick"><option value="">— Bild wählen —</option>${mediaOpts}</select></div>
        <div class="cms-field"><label>Bild-URL</label><input type="text" data-cb="image" id="cms-cb-img" value="${esc(cb.image || '')}" /></div>
        <div class="cms-field"><label>Kleines Label oben</label><input type="text" data-cb="eyebrow" value="${esc(cb.eyebrow || '')}" /></div>
        <div class="cms-field"><label>Überschrift</label><input type="text" data-cb="title" value="${esc(cb.title || '')}" /></div>
        <div class="cms-field"><label>Text</label><textarea rows="4" id="cms-cb-body">${esc(bodyText)}</textarea></div>
        <div class="cms-grid-2">
          <div class="cms-field"><label>Button-Text (optional)</label><input type="text" data-cb="ctaLabel" value="${esc(cb.ctaLabel || '')}" /></div>
          <div class="cms-field"><label>Button-Link</label><input type="text" data-cb="ctaHref" value="${esc(cb.ctaHref || '')}" /></div>
        </div>
      ` : ''}
      ${bType === 'video' ? `
        <div class="cms-field"><label>Überschrift (optional)</label><input type="text" data-cb="title" value="${esc(cb.title || '')}" /></div>
        <div class="cms-field"><label>Video-URL <span class="hint">YouTube, Vimeo oder /assets/images/...mp4</span></label><input type="text" data-cb="videoUrl" value="${esc(cb.videoUrl || '')}" placeholder="https://vimeo.com/... oder https://www.youtube.com/watch?v=..." /></div>
        <div class="cms-field"><label>Unterschrift (optional)</label><input type="text" data-cb="caption" value="${esc(cb.caption || '')}" /></div>
      ` : ''}
      ${bType === 'buttons' ? `
        <div class="cms-field"><label>Ausrichtung</label><select data-cb="align"><option value="center" ${cb.align !== 'left' ? 'selected' : ''}>Zentriert</option><option value="left" ${cb.align === 'left' ? 'selected' : ''}>Links</option></select></div>
        <div class="cms-field">
          <label><span>Buttons</span><button type="button" id="cms-cb-add-btn" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Button</button></label>
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${(cb.buttons || []).map((b, bi) => `
              <div style="display:flex; gap:0.35rem; align-items:center;">
                <input type="text" data-cb-btn="${bi}" data-k="label" value="${esc(b.label || '')}" placeholder="Text" style="flex:1; min-width:0; font-size:11.5px;" />
                <input type="text" data-cb-btn="${bi}" data-k="href" value="${esc(b.href || '')}" placeholder="/de/..." style="flex:1; min-width:0; font-size:11.5px;" />
                <select data-cb-btn="${bi}" data-k="style" style="width:5.5rem; font-size:11px;"><option value="primary" ${b.style !== 'secondary' ? 'selected' : ''}>Primär</option><option value="secondary" ${b.style === 'secondary' ? 'selected' : ''}>Sekundär</option></select>
                <button type="button" class="cms-icon-btn" data-cb-del-btn="${bi}" style="color:var(--danger);">×</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${bType === 'quote' ? `
        <div class="cms-field"><label>Zitat</label><textarea rows="3" data-cb="quote">${esc(cb.quote || '')}</textarea></div>
        <div class="cms-field"><label>Autor / Quelle</label><input type="text" data-cb="author" value="${esc(cb.author || '')}" /></div>
      ` : ''}
      ${bType === 'faq' ? `
        <div class="cms-field"><label>Überschrift</label><input type="text" data-cb="title" value="${esc(cb.title || '')}" /></div>
        <div class="cms-field">
          <label><span>Fragen &amp; Antworten</span><button type="button" id="cms-cb-add-faq" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Frage</button></label>
          <div style="display:flex; flex-direction:column; gap:0.5rem;">
            ${(cb.items || []).map((it, fi) => `
              <div class="cms-acc" style="padding:0.55rem; display:flex; flex-direction:column; gap:0.35rem;">
                <input type="text" data-cb-faq="${fi}" data-k="q" value="${esc(it.q || '')}" placeholder="Frage..." style="font-size:12px;" />
                <textarea rows="2" data-cb-faq="${fi}" data-k="a" placeholder="Antwort..." style="font-size:12px;">${esc(it.a || '')}</textarea>
                <button type="button" class="btn btn--secondary btn--sm" data-cb-del-faq="${fi}" style="color:var(--danger); align-self:flex-end;">Entfernen</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${bType === 'spacer' ? `
        <div class="cms-field"><label>Abstand</label><select data-cb="height"><option value="sm" ${cb.height === 'sm' ? 'selected' : ''}>Klein</option><option value="md" ${(!cb.height || cb.height === 'md') ? 'selected' : ''}>Mittel</option><option value="lg" ${cb.height === 'lg' ? 'selected' : ''}>Groß</option></select></div>
        <label style="display:flex; align-items:center; gap:0.5rem; font-size:12.5px; cursor:pointer;"><input type="checkbox" id="cms-cb-line" ${cb.line ? 'checked' : ''} /><span>Trennlinie anzeigen</span></label>
      ` : ''}
    `;
  }

  if (sec.component === 'gs-contact-form') {
    const unread = (state.submissions || []).filter((s) => !s.read_at).length;
    const hasWebhook = Boolean(state.systemSettings?.discord_webhook_url);
    return `
      <div class="cms-field">
        <label>Formular-Typ</label>
        <select id="cms-form-key-select">
          <option value="contact" ${sec.key === 'contact' ? 'selected' : ''}>Kontaktformular (contact)</option>
          <option value="careers" ${sec.key === 'careers' ? 'selected' : ''}>Bewerbungsformular (careers)</option>
        </select>
      </div>
      <div class="cms-upload-box" style="margin-top:0.35rem;">
        <div style="font-size:12.5px; font-weight:600; color:var(--fg);">${ci('mail', 14)} Postfach &amp; Discord-Benachrichtigungen</div>
        <div style="font-size:12px; color:var(--fg-muted);">
          Eingänge im Postfach: <strong>${(state.submissions || []).length}</strong> ${unread > 0 ? `(${unread} ungelesen)` : ''}<br/>
          Discord Webhook: <strong style="color:${hasWebhook ? '#34d399' : '#fbbf24'};">${hasWebhook ? 'Aktiv' : 'Deaktiviert / Nicht gesetzt'}</strong>
        </div>
        <div style="display:flex; gap:0.4rem; margin-top:0.25rem;">
          <button type="button" class="btn btn--primary btn--sm" id="cms-inline-open-inbox" style="flex:1; justify-content:center;">Zum Postfach →</button>
          <button type="button" class="btn btn--secondary btn--sm" id="cms-inline-open-webhook" style="flex:1; justify-content:center;">Discord Webhook →</button>
        </div>
      </div>
    `;
  }

  return `<p style="color:var(--fg-muted); font-size:13px;">Die Inhalte dieses Bereichs werden automatisch geladen.</p>`;
}

function bindCleanSectionContentEvents(container, sec, pagesData, key, sidebar) {
  container.querySelectorAll('[data-hero]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData[key].hero[inp.getAttribute('data-hero')] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  container.querySelectorAll('[data-hero-cta]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const i = Number(inp.getAttribute('data-hero-cta'));
      const k = inp.getAttribute('data-k');
      pagesData[key].hero.ctas[i][k] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  document.getElementById('cms-add-hero-cta')?.addEventListener('click', () => {
    if (!pagesData[key].hero.ctas) pagesData[key].hero.ctas = [];
    pagesData[key].hero.ctas.push({ label: 'Mehr erfahren', href: '/de/projekte' });
    markDirty();
    renderFocusedSectionEditor(sidebar);
    syncPreview();
  });

  container.querySelectorAll('[data-feat]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData[key].features[inp.getAttribute('data-feat')] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  container.querySelectorAll('[data-feat-item]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const i = Number(inp.getAttribute('data-feat-item'));
      const k = inp.getAttribute('data-k');
      pagesData[key].features.items[i][k] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  container.querySelectorAll('[data-del-feat-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-del-feat-item'));
      pagesData[key].features.items.splice(i, 1);
      markDirty();
      renderFocusedSectionEditor(sidebar);
      syncPreview();
    });
  });
  document.getElementById('cms-add-feat-item')?.addEventListener('click', () => {
    if (!pagesData[key].features.items) pagesData[key].features.items = [];
    pagesData[key].features.items.push({ icon: '✦', title: 'Neuer Punkt', body: 'Beschreibung…' });
    markDirty();
    renderFocusedSectionEditor(sidebar);
    syncPreview();
  });

  container.querySelectorAll('[data-txt]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData[key].text[inp.getAttribute('data-txt')] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  document.getElementById('cms-txt-body')?.addEventListener('input', (e) => {
    pagesData[key].text.body = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-marquee-items')?.addEventListener('input', (e) => {
    pagesData[key].marquee.items = e.target.value.split('\n').map((s) => s.trim()).filter(Boolean);
    markDirty();
    syncPreview();
  });

  container.querySelectorAll('[data-cta]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData[key].cta[inp.getAttribute('data-cta')] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  container.querySelectorAll('[data-cta-btn]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const i = Number(inp.getAttribute('data-cta-btn'));
      const k = inp.getAttribute('data-k');
      pagesData[key].cta.ctas[i][k] = inp.value;
      markDirty();
      syncPreview();
    });
  });

  container.querySelectorAll('[data-phead]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData.projectsHead[inp.getAttribute('data-phead')] = inp.value;
      markDirty();
      syncPreview();
    });
  });
  container.querySelectorAll('[data-mhead]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData.membersHead[inp.getAttribute('data-mhead')] = inp.value;
      markDirty();
      syncPreview();
    });
  });

  if (sec.component === 'gs-custom-block') {
    const pKey = state.selectedPageKey;
    const cb = pagesData?.[pKey]?.[key];
    if (cb) {
      document.getElementById('cms-cb-cols')?.addEventListener('change', (e) => {
        cb.columns = e.target.value === 'auto' ? 'auto' : (Number(e.target.value) || 'auto');
        markDirty();
        syncPreview();
      });
      document.getElementById('cms-cb-layout-add')?.addEventListener('change', (e) => {
        const bt = e.target.value;
        if (!bt) return;
        if (!Array.isArray(cb.items)) cb.items = [];
        cb.items.push(defaultBlockData(bt));
        markDirty();
        renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
        syncPreview();
      });
      container.querySelectorAll('[data-li-up]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const i = Number(btn.getAttribute('data-li-up'));
          if (i > 0 && cb.items) {
            [cb.items[i - 1], cb.items[i]] = [cb.items[i], cb.items[i - 1]];
            markDirty();
            renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
            syncPreview();
          }
        });
      });
      container.querySelectorAll('[data-li-down]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const i = Number(btn.getAttribute('data-li-down'));
          if (cb.items && i < cb.items.length - 1) {
            [cb.items[i + 1], cb.items[i]] = [cb.items[i], cb.items[i + 1]];
            markDirty();
            renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
            syncPreview();
          }
        });
      });
      container.querySelectorAll('[data-li-del]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          cb.items?.splice(Number(btn.getAttribute('data-li-del')), 1);
          markDirty();
          renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
          syncPreview();
        });
      });
      container.querySelectorAll('[data-li-f]').forEach((inp) => {
        const ev = inp.tagName === 'SELECT' ? 'change' : 'input';
        inp.addEventListener(ev, () => {
          const i = Number(inp.getAttribute('data-li-f'));
          const k = inp.getAttribute('data-k');
          if (cb.items?.[i]) cb.items[i][k] = inp.value;
          markDirty();
          syncPreview();
        });
      });
      container.querySelectorAll('[data-li-body]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-li-body'));
          if (cb.items?.[i]) cb.items[i].body = inp.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
          markDirty();
          syncPreview();
        });
      });
      container.querySelectorAll('[data-li-btn]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-li-btn'));
          const k = inp.getAttribute('data-k');
          if (cb.items?.[i]) {
            if (!Array.isArray(cb.items[i].buttons) || !cb.items[i].buttons.length) {
              cb.items[i].buttons = [{ label: 'Button', href: '/de/', style: 'primary' }];
            }
            cb.items[i].buttons[0][k] = inp.value;
          }
          markDirty();
          syncPreview();
        });
      });
      container.querySelectorAll('[data-li-faq]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-li-faq'));
          const k = inp.getAttribute('data-k');
          if (cb.items?.[i]) {
            if (!Array.isArray(cb.items[i].items) || !cb.items[i].items.length) {
              cb.items[i].items = [{ q: '', a: '' }];
            }
            cb.items[i].items[0][k] = inp.value;
          }
          markDirty();
          syncPreview();
        });
      });
      document.getElementById('cms-cb-type')?.addEventListener('change', (e) => {
        const nextType = e.target.value;
        const fresh = defaultBlockData(nextType);
        pagesData[pKey][key] = fresh;
        markDirty();
        renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
        syncPreview();
      });
      container.querySelectorAll('[data-cb]').forEach((inp) => {
        const ev = inp.tagName === 'SELECT' ? 'change' : 'input';
        inp.addEventListener(ev, () => {
          cb[inp.getAttribute('data-cb')] = inp.value;
          markDirty();
          syncPreview();
        });
      });
      document.getElementById('cms-cb-body')?.addEventListener('input', (e) => {
        cb.body = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
        markDirty();
        syncPreview();
      });
      document.getElementById('cms-cb-img-pick')?.addEventListener('change', (e) => {
        cb.image = e.target.value;
        const imgInp = document.getElementById('cms-cb-img');
        if (imgInp) imgInp.value = e.target.value;
        markDirty();
        syncPreview();
      });
      document.getElementById('cms-cb-line')?.addEventListener('change', (e) => {
        cb.line = e.target.checked;
        markDirty();
        syncPreview();
      });
      container.querySelectorAll('[data-cb-btn]').forEach((inp) => {
        const ev = inp.tagName === 'SELECT' ? 'change' : 'input';
        inp.addEventListener(ev, () => {
          const idx = Number(inp.getAttribute('data-cb-btn'));
          const k = inp.getAttribute('data-k');
          if (cb.buttons?.[idx]) cb.buttons[idx][k] = inp.value;
          markDirty();
          syncPreview();
        });
      });
      document.getElementById('cms-cb-add-btn')?.addEventListener('click', () => {
        if (!Array.isArray(cb.buttons)) cb.buttons = [];
        cb.buttons.push({ label: 'Button', href: '/de/', style: 'secondary' });
        markDirty();
        renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
        syncPreview();
      });
      container.querySelectorAll('[data-cb-del-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cb.buttons?.splice(Number(btn.getAttribute('data-cb-del-btn')), 1);
          markDirty();
          renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
          syncPreview();
        });
      });
      container.querySelectorAll('[data-cb-faq]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const idx = Number(inp.getAttribute('data-cb-faq'));
          const k = inp.getAttribute('data-k');
          if (cb.items?.[idx]) cb.items[idx][k] = inp.value;
          markDirty();
          syncPreview();
        });
      });
      document.getElementById('cms-cb-add-faq')?.addEventListener('click', () => {
        if (!Array.isArray(cb.items)) cb.items = [];
        cb.items.push({ q: 'Neue Frage', a: 'Antwort...' });
        markDirty();
        renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
        syncPreview();
      });
      container.querySelectorAll('[data-cb-del-faq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cb.items?.splice(Number(btn.getAttribute('data-cb-del-faq')), 1);
          markDirty();
          renderFocusedSectionEditor(document.getElementById('cms-sidebar'));
          syncPreview();
        });
      });
    }
  }

  // Direktes Hinzufügen / Bearbeiten von Mitgliedern & Projekten aus der Sektion heraus
  document.getElementById('cms-inline-add-mem')?.addEventListener('click', () => {
    createNewMemberAndOpen();
  });
  container.querySelectorAll('[data-inline-edit-mem]').forEach((el) => {
    el.addEventListener('click', () => {
      state.tab = 'members';
      state.editingMemberIdx = Number(el.getAttribute('data-inline-edit-mem'));
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'members'));
      renderSidebar();
    });
  });

  document.getElementById('cms-inline-add-proj')?.addEventListener('click', () => {
    createNewProjectAndOpen();
  });
  container.querySelectorAll('[data-inline-edit-proj]').forEach((el) => {
    el.addEventListener('click', () => {
      state.tab = 'projects';
      state.editingProjectIdx = Number(el.getAttribute('data-inline-edit-proj'));
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'projects'));
      renderSidebar();
    });
  });

  document.getElementById('cms-inline-add-journal')?.addEventListener('click', () => {
    createNewJournalPostAndOpen();
  });
  container.querySelectorAll('[data-inline-edit-journal]').forEach((el) => {
    el.addEventListener('click', () => {
      state.tab = 'journal';
      state.editingJournalIdx = Number(el.getAttribute('data-inline-edit-journal'));
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'journal'));
      renderSidebar();
    });
  });

  document.getElementById('cms-form-key-select')?.addEventListener('change', (e) => {
    sec.key = e.target.value;
    markDirty();
    syncPreview();
  });
  document.getElementById('cms-inline-open-inbox')?.addEventListener('click', () => {
    state.tab = 'inbox';
    state.inboxSubTab = 'messages';
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'inbox'));
    renderSidebar();
  });
  document.getElementById('cms-inline-open-webhook')?.addEventListener('click', () => {
    state.tab = 'inbox';
    state.inboxSubTab = 'webhook';
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'inbox'));
    renderSidebar();
  });

  // Social-Media Live-Feed Events
  const syncSocialFeedBothLangs = () => {
    const otherPages = state.lang === 'en' ? state.pagesDe : state.pagesEn;
    if (!otherPages[key]) otherPages[key] = {};
    if (!otherPages[key].socialFeed) {
      otherPages[key].socialFeed = JSON.parse(JSON.stringify(pagesData[key].socialFeed));
    } else {
      otherPages[key].socialFeed.items = JSON.parse(JSON.stringify(pagesData[key].socialFeed.items || []));
    }
  };

  container.querySelectorAll('[data-sfeed]').forEach((inp) => {
    inp.addEventListener('input', () => {
      pagesData[key].socialFeed[inp.getAttribute('data-sfeed')] = inp.value;
      markDirty();
      syncPreview();
    });
  });

  container.querySelectorAll('[data-sfeed-item]').forEach((inp) => {
    const evtName = inp.tagName === 'SELECT' ? 'change' : 'input';
    inp.addEventListener(evtName, () => {
      const i = Number(inp.getAttribute('data-sfeed-item'));
      const k = inp.getAttribute('data-k');
      pagesData[key].socialFeed.items[i][k] = inp.value.trim();
      syncSocialFeedBothLangs();
      markDirty();
      if (inp.tagName === 'SELECT') {
        renderFocusedSectionEditor(sidebar);
      }
      syncPreview();
    });
  });

  document.getElementById('cms-add-sfeed-item')?.addEventListener('click', () => {
    if (!pagesData[key].socialFeed.items) pagesData[key].socialFeed.items = [];
    pagesData[key].socialFeed.items.push({
      platform: 'youtube',
      url: 'https://www.youtube.com/@gametstudios',
      label: '',
    });
    syncSocialFeedBothLangs();
    markDirty();
    renderFocusedSectionEditor(sidebar);
    syncPreview();
  });

  container.querySelectorAll('[data-del-sfeed-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-del-sfeed-item'));
      pagesData[key].socialFeed.items.splice(i, 1);
      syncSocialFeedBothLangs();
      markDirty();
      renderFocusedSectionEditor(sidebar);
      syncPreview();
    });
  });

  container.querySelectorAll('[data-test-sfeed-item]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const i = Number(btn.getAttribute('data-test-sfeed-item'));
      const item = pagesData[key].socialFeed.items[i];
      const resBox = document.getElementById(`cms-sfeed-test-res-${i}`);
      if (!item || !item.url) {
        toast('Bitte zuerst eine Kanal-/Account-URL eingeben.');
        return;
      }
      btn.textContent = 'Lädt neusten Inhalt…';
      try {
        const params = new URLSearchParams({
          platform: item.platform || 'youtube',
          url: item.url,
          refresh: '1',
        });
        const r = await fetch(`/api/social-feed.php?${params.toString()}`);
        const d = await r.json();
        btn.textContent = '↻ Jetzt testen & neusten Inhalt ziehen';
        if (d.ok) {
          if (resBox) {
            resBox.style.display = 'block';
            resBox.style.color = '#34d399';
            resBox.textContent = `✓ Aktuellster Inhalt von ${d.authorName || d.authorHandle}: „${d.title}“ (${String(d.publishedAt || '').slice(0, 10)})`;
          }
          toast('✓ Aktuellster Inhalt erfolgreich abgerufen!');
          syncPreview();
        } else {
          if (resBox) {
            resBox.style.display = 'block';
            resBox.style.color = 'var(--danger)';
            resBox.textContent = `✗ ${d.error || 'Konnte nicht geladen werden'}`;
          }
          toast('Fehler: ' + (d.error || 'Unbekannt'));
        }
      } catch (err) {
        btn.textContent = '↻ Jetzt testen & neusten Inhalt ziehen';
        toast('Fehler: ' + err.message);
      }
    });
  });
}

function createNewProjectAndOpen() {
  if (!Array.isArray(state.projectsDe.items)) state.projectsDe.items = [];
  if (!Array.isArray(state.projectsEn.items)) state.projectsEn.items = [];
  const newProj = {
    slug: 'projekt-' + Date.now(),
    title: 'Neues Projekt',
    tagline: 'Kurze Beschreibung in einem Satz.',
    tags: ['Eigenprojekt'],
    image: '/assets/images/projects/greenforce.jpg',
    status: 'In Entwicklung',
    year: '2026 –',
    role: 'Produktion',
    website: 'https://gametstudios.media',
    body: ['Erster Absatz zur Projektbeschreibung.'],
  };
  state.projectsDe.items.unshift(JSON.parse(JSON.stringify(newProj)));
  state.projectsEn.items.unshift(JSON.parse(JSON.stringify(newProj)));
  state.tab = 'projects';
  state.editingProjectIdx = 0;
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'projects'));
  markDirty();
  renderSidebar();
  syncPreview();
  toast('✓ Neues Projekt angelegt');
}

function createNewMemberAndOpen() {
  if (!Array.isArray(state.membersDe.items)) state.membersDe.items = [];
  if (!Array.isArray(state.membersEn.items)) state.membersEn.items = [];
  const newMem = {
    slug: 'mitglied-' + Date.now(),
    name: 'Neues Mitglied',
    role: 'Aufgabe / Bereich',
    since: '2026',
    quote: 'Kurzes Zitat.',
    bio: ['Biografie-Text.'],
    skills: [{ name: 'Kreation', level: 85 }],
    links: [{ platform: 'instagram', href: 'https://instagram.com/gametstudios' }],
  };
  state.membersDe.items.unshift(JSON.parse(JSON.stringify(newMem)));
  state.membersEn.items.unshift(JSON.parse(JSON.stringify(newMem)));
  state.tab = 'members';
  state.editingMemberIdx = 0;
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'members'));
  markDirty();
  renderSidebar();
  syncPreview();
  toast('✓ Neues Mitglied angelegt');
}

/* ==========================================================================
   TAB 2: PROJEKTE (Übersicht -> Einzel-Editor)
   ========================================================================== */
function renderProjectsSidebar(sidebar) {
  const list = activeProjectsData().items || [];

  if (state.editingProjectIdx === null) {
    sidebar.innerHTML = `
      <div class="nk-container">
        <div class="nk-cockpit-head">
          <div>
            <div class="nk-date-eyebrow">PROJEKTE &amp; TOCHTERMARKEN (${esc(state.lang.toUpperCase())})</div>
            <h1 class="nk-greeting" style="font-size:1.65rem;">Projekte (${list.length})</h1>
            <p class="nk-subtitle">Klicke auf eine Projektkachel, um Cover, Beschreibung, Tags und SEO zu bearbeiten.</p>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="cms-add-project">+ Neues Projekt</button>
        </div>

        <div class="nk-member-grid">
          ${list.map((p, idx) => {
            const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : [];
            const liveUrl = `/${state.lang}/${state.lang === 'de' ? 'projekte/projekt' : 'projects/project'}?slug=${encodeURIComponent(p.slug || '')}`;
            const mono = String(p.title || 'P').slice(0, 2).toUpperCase();
            return `
              <article class="nk-member-card" data-open-proj="${idx}">
                <div class="nk-member-card__media">
                  ${p.image
                    ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />`
                    : `<div class="nk-member-card__monogram">${esc(mono)}</div>`}
                  ${p.status ? `<span class="nk-member-card__since">${esc(p.status)}</span>` : ''}
                </div>
                <div class="nk-member-card__body">
                  <div class="nk-member-card__name">${esc(p.title || 'Unbenannt')}</div>
                  <div class="nk-member-card__role">${esc(p.tagline || p.year || '')}</div>
                  ${tags.length ? `<div class="nk-member-card__skills">${tags.map((t) => `<span class="nk-badge">${esc(t)}</span>`).join('')}</div>` : ''}
                </div>
                <div class="nk-member-card__foot">
                  <div style="display:inline-flex; gap:0.25rem;">
                    <button type="button" class="nk-icon-btn" data-proj-up="${idx}" title="Nach links / vorne">←</button>
                    <button type="button" class="nk-icon-btn" data-proj-down="${idx}" title="Nach rechts / hinten">→</button>
                  </div>
                  <div style="display:inline-flex; gap:0.4rem;">
                    <a href="${esc(liveUrl)}" target="_blank" class="btn btn--secondary btn--sm" onclick="event.stopPropagation()">↗ Live</a>
                    <button type="button" class="btn btn--primary btn--sm" data-edit-proj-btn="${idx}">Bearbeiten</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    sidebar.querySelectorAll('[data-open-proj]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        state.editingProjectIdx = Number(el.getAttribute('data-open-proj'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-edit-proj-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.editingProjectIdx = Number(btn.getAttribute('data-edit-proj-btn'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-proj-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-proj-up'));
        if (i <= 0) return;
        [list[i - 1], list[i]] = [list[i], list[i - 1]];
        markDirty();
        renderSidebar();
        syncPreview();
      });
    });

    sidebar.querySelectorAll('[data-proj-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-proj-down'));
        if (i >= list.length - 1) return;
        [list[i + 1], list[i]] = [list[i], list[i + 1]];
        markDirty();
        renderSidebar();
        syncPreview();
      });
    });

    document.getElementById('cms-add-project')?.addEventListener('click', () => {
      createNewProjectAndOpen();
    });
    return;
  }

  const p = list[state.editingProjectIdx];
  const projectImages = state.images.filter((img) => img.folder === 'projects');

  sidebar.innerHTML = `
    <button type="button" class="cms-back-btn" id="cms-back-proj">← Alle Projekte</button>
    <div class="cms-pane-head">
      <div class="cms-pane-title">${esc(p.title)}</div>
    </div>
    <div class="cms-field"><label>Titel</label><input type="text" data-p="title" value="${esc(p.title || '')}" /></div>
    <div class="cms-field"><label>Kurzbeschreibung (Tagline)</label><textarea rows="2" data-p="tagline">${esc(p.tagline || '')}</textarea></div>
    <div class="cms-grid-2">
      <div class="cms-field"><label>Status</label><input type="text" data-p="status" value="${esc(p.status || '')}" /></div>
      <div class="cms-field"><label>Jahr</label><input type="text" data-p="year" value="${esc(p.year || '')}" /></div>
    </div>
    <div class="cms-field"><label>Tags <span class="hint">Komma-getrennt</span></label><input type="text" id="cms-p-tags" value="${esc((p.tags || []).join(', '))}" /></div>
    <div class="cms-field">
      <label>Projekt-Bild</label>
      <select id="cms-p-img-pick">
        ${projectImages.map((img) => `<option value="${esc(img.url)}" ${p.image === img.url ? 'selected' : ''}>${esc(img.name)}</option>`).join('')}
      </select>
      <input type="text" data-p="image" id="cms-p-img" value="${esc(p.image || '')}" style="margin-top:0.35rem;" />
    </div>
    <div class="cms-field">
      <label>Ausführlicher Text <span class="hint">Leerzeile = neuer Absatz</span></label>
      <textarea rows="6" id="cms-p-body">${esc((p.body || []).join('\n\n'))}</textarea>
    </div>
    <div class="cms-grid-2">
      <div class="cms-field">
        <label>Veröffentlichungsstatus</label>
        <select data-p="status">
          <option value="published" ${(p.status || 'published') !== 'draft' ? 'selected' : ''}>Veröffentlicht</option>
          <option value="draft" ${p.status === 'draft' ? 'selected' : ''}>Entwurf (nur Vorschau)</option>
        </select>
      </div>
      <div class="cms-field">
        <label>Veröffentlichen ab <span class="hint">optional</span></label>
        <input type="date" data-p="publishAt" value="${esc(p.publishAt || '')}" />
      </div>
    </div>
    <button type="button" class="btn btn--secondary btn--sm" id="cms-del-proj" style="color:var(--danger);">Projekt löschen</button>
  `;

  document.getElementById('cms-back-proj')?.addEventListener('click', () => {
    state.editingProjectIdx = null;
    renderSidebar();
  });

  sidebar.querySelectorAll('[data-p]').forEach((inp) => {
    inp.addEventListener('input', () => {
      p[inp.getAttribute('data-p')] = inp.value;
      markDirty();
      syncPreview();
    });
  });

  document.getElementById('cms-p-img-pick')?.addEventListener('change', (e) => {
    p.image = e.target.value;
    document.getElementById('cms-p-img').value = e.target.value;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-p-tags')?.addEventListener('input', (e) => {
    p.tags = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-p-body')?.addEventListener('input', (e) => {
    p.body = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-del-proj')?.addEventListener('click', async () => {
    if (!(await nkConfirm('Dieses Projekt wirklich löschen?', { title: 'Projekt löschen', confirmLabel: 'Löschen', danger: true }))) return;
    list.splice(state.editingProjectIdx, 1);
    state.editingProjectIdx = null;
    markDirty();
    renderSidebar();
    syncPreview();
  });
}

/* ==========================================================================
   TAB 3: MITGLIEDER (Übersicht -> Einzel-Editor)
   ========================================================================== */
function renderMembersSidebar(sidebar) {
  const list = activeMembersData().items || [];

  if (state.editingMemberIdx === null) {
    sidebar.innerHTML = `
      <div class="nk-container">
        <div class="nk-cockpit-head">
          <div>
            <div class="nk-date-eyebrow">TEAM &amp; KOLLEKTIV (${esc(state.lang.toUpperCase())})</div>
            <h1 class="nk-greeting" style="font-size:1.65rem;">Mitglieder (${list.length})</h1>
            <p class="nk-subtitle">Klicke auf eine Personenkachel, um Foto, Rolle, Bio, Skills und Social-Links zu bearbeiten.</p>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="cms-add-member">+ Neues Mitglied</button>
        </div>

        <div class="nk-member-grid">
          ${list.map((m, idx) => {
            const initials = String(m.name || '?')
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0] || '')
              .join('')
              .toUpperCase();
            const skills = Array.isArray(m.skills) ? m.skills.slice(0, 3) : [];
            const profileUrl = `/${state.lang}/${state.lang === 'de' ? 'mitglieder/mitglied' : 'members/member'}?slug=${encodeURIComponent(m.slug || '')}`;
            return `
              <article class="nk-member-card" data-open-mem="${idx}">
                <div class="nk-member-card__media">
                  ${m.photo
                    ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />`
                    : `<div class="nk-member-card__monogram">${esc(initials)}</div>`}
                  ${m.since ? `<span class="nk-member-card__since">seit ${esc(m.since)}</span>` : ''}
                </div>
                <div class="nk-member-card__body">
                  <div class="nk-member-card__name">${esc(m.name || 'Unbenannt')}</div>
                  <div class="nk-member-card__role">${esc(m.role || 'Keine Rolle hinterlegt')}</div>
                  ${skills.length ? `
                    <div class="nk-member-card__skills">
                      ${skills.map((sk) => `<span class="nk-badge">${esc(sk.name || sk)}</span>`).join('')}
                    </div>
                  ` : ''}
                </div>
                <div class="nk-member-card__foot">
                  <div style="display:inline-flex; gap:0.25rem;">
                    <button type="button" class="nk-icon-btn" data-mem-up="${idx}" title="Nach links / vorne">←</button>
                    <button type="button" class="nk-icon-btn" data-mem-down="${idx}" title="Nach rechts / hinten">→</button>
                  </div>
                  <div style="display:inline-flex; gap:0.4rem;">
                    <a href="${esc(profileUrl)}" target="_blank" class="btn btn--secondary btn--sm" onclick="event.stopPropagation()">↗ Profil</a>
                    <button type="button" class="btn btn--primary btn--sm" data-edit-mem-btn="${idx}">Bearbeiten</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    sidebar.querySelectorAll('[data-open-mem]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        state.editingMemberIdx = Number(el.getAttribute('data-open-mem'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-edit-mem-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.editingMemberIdx = Number(btn.getAttribute('data-edit-mem-btn'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-mem-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-mem-up'));
        if (i <= 0) return;
        [list[i - 1], list[i]] = [list[i], list[i - 1]];
        markDirty();
        renderSidebar();
        syncPreview();
      });
    });

    sidebar.querySelectorAll('[data-mem-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-mem-down'));
        if (i >= list.length - 1) return;
        [list[i + 1], list[i]] = [list[i], list[i + 1]];
        markDirty();
        renderSidebar();
        syncPreview();
      });
    });

    document.getElementById('cms-add-member')?.addEventListener('click', () => {
      createNewMemberAndOpen();
    });
    return;
  }

  const m = list[state.editingMemberIdx];
  const otherList = (state.lang === 'en' ? state.membersDe : state.membersEn).items || [];
  const otherM = otherList[state.editingMemberIdx] || null;
  const memberImages = state.images.filter((img) => img.folder === 'members');
  if (!Array.isArray(m.skills)) m.skills = [];
  if (!Array.isArray(m.links)) m.links = [];

  const LINK_PLATFORMS = [
    'instagram', 'x', 'linkedin', 'youtube', 'tiktok',
    'twitch', 'discord', 'github', 'spotify', 'telegram',
    'facebook', 'pinterest', 'website', 'email',
  ];

  // Vorschau auf die Profil-Detailseite des Mitglieds schalten, damit Kenntnisse & Socials live sichtbar sind
  const memberDetailUrl = `/${state.lang}/${state.lang === 'de' ? 'mitglieder/mitglied' : 'members/member'}?slug=${encodeURIComponent(m.slug)}&cms_preview=1`;
  setPreviewFrameUrl(memberDetailUrl);

  const memInitials = String(m.name || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();
  const liveProfileUrl = `/${state.lang}/${state.lang === 'de' ? 'mitglieder/mitglied' : 'members/member'}?slug=${encodeURIComponent(m.slug || '')}`;

  sidebar.innerHTML = `
    <div style="max-width:920px; margin:0 auto;">
      <button type="button" class="cms-back-btn" id="cms-back-mem">← Alle Mitglieder</button>
    </div>
    <div class="nk-editor-header">
      <div class="nk-editor-header__left">
        ${m.photo
          ? `<img class="nk-editor-avatar" id="nk-mem-preview-img" src="${esc(m.photo)}" alt="${esc(m.name)}" />`
          : `<div class="nk-editor-avatar nk-editor-avatar--fallback" id="nk-mem-preview-img">${esc(memInitials)}</div>`}
        <div>
          <div style="font-size:18px; font-weight:700; color:var(--fg);">${esc(m.name || 'Neues Mitglied')}</div>
          <div style="font-size:12.5px; color:var(--fg-muted);">${esc(m.role || 'Rolle angeben')} ${m.since ? `· seit ${esc(m.since)}` : ''}</div>
        </div>
      </div>
      <a href="${esc(liveProfileUrl)}" target="_blank" class="btn btn--secondary btn--sm">↗ Live-Profil ansehen</a>
    </div>
    <div class="cms-grid-2">
      <div class="cms-field"><label>Name</label><input type="text" data-m="name" value="${esc(m.name || '')}" /></div>
      <div class="cms-field"><label>Dabei seit</label><input type="text" data-m="since" value="${esc(m.since || '')}" /></div>
    </div>
    <div class="cms-field"><label>Rolle / Bereich</label><input type="text" data-m="role" value="${esc(m.role || '')}" /></div>
    <div class="cms-field">
      <label>
        <span>Foto</span>
        <label style="color:var(--accent); font-size:12px; cursor:pointer; font-weight:600;">
          ↑ Foto hochladen
          <input type="file" id="cms-up-mem-photo" accept=".jpg,.jpeg,.png,.webp,.gif" style="display:none;" />
        </label>
      </label>
      <select id="cms-m-photo-pick">
        <option value="">— Initialen-Platzhalter (kein Foto) —</option>
        ${memberImages.map((img) => `<option value="${esc(img.url)}" ${m.photo === img.url ? 'selected' : ''}>${esc(img.name)}</option>`).join('')}
      </select>
    </div>
    <div class="cms-field"><label>Zitat</label><input type="text" data-m="quote" value="${esc(m.quote || '')}" /></div>
    <div class="cms-field"><label>Biografie <span class="hint">Leerzeile = neuer Absatz</span></label><textarea rows="4" id="cms-m-bio">${esc((m.bio || []).join('\n\n'))}</textarea></div>

    <!-- Kenntnisse / Skills -->
    <div class="cms-field" style="padding-top:0.5rem; border-top:1px solid var(--border);">
      <label>
        <span>Kenntnisse (${m.skills.length})</span>
        <button type="button" id="cms-add-m-skill" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Kenntnis</button>
      </label>
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${m.skills.length === 0 ? `<div style="font-size:12px; color:var(--fg-muted);">Noch keine Kenntnisse eingetragen.</div>` : ''}
        ${m.skills.map((sk, idx) => `
          <div class="cms-acc" style="padding:0.55rem 0.65rem; display:flex; flex-direction:column; gap:0.35rem;">
            <div style="display:flex; gap:0.4rem; align-items:center;">
              <input type="text" data-m-skill-name="${idx}" value="${esc(sk.name || '')}" placeholder="z. B. Video-Produktion" style="flex:1; padding:0.35rem 0.55rem; font-size:12.5px;" />
              <button type="button" class="cms-icon-btn" data-del-m-skill="${idx}" title="Kenntnis entfernen" style="color:var(--danger); flex-shrink:0;">×</button>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <input type="range" min="5" max="100" step="1" data-m-skill-lvl="${idx}" value="${Number(sk.level ?? 80)}" style="flex:1;" />
              <span id="cms-m-skill-val-${idx}" style="font-family:var(--font-mono); font-size:11.5px; color:var(--fg-muted); min-width:2.6rem; text-align:right;">${Number(sk.level ?? 80)}%</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Social Links -->
    <details class="cms-acc" id="cms-m-links-acc" ${state.memberLinksOpen ? 'open' : ''}>
      <summary><span>Social Links (${m.links.length})</span></summary>
      <div class="cms-acc__body">
        <div style="display:flex; justify-content:flex-end;">
          <button type="button" id="cms-add-m-link" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Link hinzufügen</button>
        </div>
        ${m.links.map((lk, idx) => `
          <div style="display:flex; gap:0.35rem; align-items:center;">
            <select data-m-link-plat="${idx}" style="width:6.8rem; flex-shrink:0; padding:0.35rem;">
              ${LINK_PLATFORMS.map((p) => `<option value="${esc(p)}" ${lk.platform === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
            </select>
            <input type="text" data-m-link-href="${idx}" value="${esc(lk.href || '')}" placeholder="https://..." style="flex:1; min-width:0; padding:0.35rem 0.5rem; font-size:12px;" />
            <button type="button" class="cms-icon-btn" data-del-m-link="${idx}" title="Link entfernen" style="color:var(--danger); flex-shrink:0;">×</button>
          </div>
        `).join('')}
      </div>
    </details>

    <button type="button" class="btn btn--secondary btn--sm" id="cms-del-mem" style="color:var(--danger);">Mitglied entfernen</button>
  `;

  document.getElementById('cms-back-mem')?.addEventListener('click', () => {
    state.editingMemberIdx = null;
    setPreviewFrameUrl(`/${state.lang}/${state.lang === 'de' ? 'mitglieder' : 'members'}?cms_preview=1`);
    renderSidebar();
  });

  sidebar.querySelectorAll('[data-m]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const k = inp.getAttribute('data-m');
      m[k] = inp.value;
      if (k === 'name' && otherM) otherM.name = inp.value;
      markDirty();
      syncPreview();
    });
  });

  document.getElementById('cms-m-photo-pick')?.addEventListener('change', (e) => {
    m.photo = e.target.value;
    if (otherM) otherM.photo = e.target.value;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-up-mem-photo')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast('Lädt Foto hoch…');
      const data = await uploadMediaFile(file, 'members');
      state.images = data.images || [];
      m.photo = data.uploaded;
      if (otherM) otherM.photo = data.uploaded;
      markDirty();
      toast('✓ Foto aktualisiert');
      renderSidebar();
      syncPreview();
    } catch (err) {
      toast('Fehler: ' + err.message);
    }
  });

  document.getElementById('cms-m-bio')?.addEventListener('input', (e) => {
    m.bio = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    markDirty();
    syncPreview();
  });

  // Kenntnisse Events
  document.getElementById('cms-add-m-skill')?.addEventListener('click', () => {
    m.skills.push({ name: 'Neue Kenntnis', level: 80 });
    markDirty();
    renderSidebar();
    syncPreview();
  });

  sidebar.querySelectorAll('[data-m-skill-name]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const i = Number(inp.getAttribute('data-m-skill-name'));
      if (m.skills[i]) m.skills[i].name = inp.value;
      markDirty();
      syncPreview();
    });
  });

  sidebar.querySelectorAll('[data-m-skill-lvl]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const i = Number(inp.getAttribute('data-m-skill-lvl'));
      const val = Number(inp.value);
      if (m.skills[i]) m.skills[i].level = val;
      const lbl = document.getElementById(`cms-m-skill-val-${i}`);
      if (lbl) lbl.textContent = `${val}%`;
      markDirty();
      syncPreview();
    });
  });

  sidebar.querySelectorAll('[data-del-m-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-del-m-skill'));
      m.skills.splice(i, 1);
      markDirty();
      renderSidebar();
      syncPreview();
    });
  });

  // Social Links Events
  const linksAcc = document.getElementById('cms-m-links-acc');
  linksAcc?.addEventListener('toggle', () => {
    state.memberLinksOpen = linksAcc.open;
  });

  document.getElementById('cms-add-m-link')?.addEventListener('click', () => {
    state.memberLinksOpen = true;
    m.links.push({ platform: 'instagram', href: 'https://instagram.com/' });
    if (otherM) otherM.links = JSON.parse(JSON.stringify(m.links));
    markDirty();
    renderSidebar();
    syncPreview();
  });

  sidebar.querySelectorAll('[data-m-link-plat]').forEach((sel) => {
    sel.addEventListener('change', () => {
      state.memberLinksOpen = true;
      const i = Number(sel.getAttribute('data-m-link-plat'));
      if (m.links[i]) m.links[i].platform = sel.value;
      if (otherM) otherM.links = JSON.parse(JSON.stringify(m.links));
      markDirty();
      syncPreview();
    });
  });

  sidebar.querySelectorAll('[data-m-link-href]').forEach((inp) => {
    inp.addEventListener('input', () => {
      state.memberLinksOpen = true;
      const i = Number(inp.getAttribute('data-m-link-href'));
      let val = inp.value.trim();
      if (m.links[i]?.platform === 'email' && val && !val.startsWith('mailto:') && val.includes('@')) {
        val = 'mailto:' + val;
      }
      if (m.links[i]) m.links[i].href = val;
      if (otherM) otherM.links = JSON.parse(JSON.stringify(m.links));
      markDirty();
      syncPreview();
    });
  });

  sidebar.querySelectorAll('[data-del-m-link]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.memberLinksOpen = true;
      const i = Number(btn.getAttribute('data-del-m-link'));
      m.links.splice(i, 1);
      if (otherM) otherM.links = JSON.parse(JSON.stringify(m.links));
      markDirty();
      renderSidebar();
      syncPreview();
    });
  });

  document.getElementById('cms-del-mem')?.addEventListener('click', async () => {
    if (!(await nkConfirm('Dieses Mitglied wirklich löschen?', { title: 'Mitglied löschen', confirmLabel: 'Löschen', danger: true }))) return;
    state.membersDe.items?.splice(state.editingMemberIdx, 1);
    state.membersEn.items?.splice(state.editingMemberIdx, 1);
    state.editingMemberIdx = null;
    markDirty();
    renderSidebar();
    syncPreview();
  });
}

/* ==========================================================================
   TAB 4: JOURNAL (Markdown-Studio + Bild-Baukasten + build.py Generator)
   ========================================================================== */
function slugifyTitle(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || ('artikel-' + Date.now());
}

function createNewJournalPostAndOpen() {
  if (!Array.isArray(state.journal)) state.journal = [];
  const newSlug = 'neuer-artikel-' + new Date().toISOString().slice(0, 10);
  state.journal.unshift({
    slug: newSlug,
    title: 'Neuer Journal-Artikel',
    date: new Date().toISOString().slice(0, 10),
    excerpt: 'Kurzer Teaser für die Journal-Übersicht und Social-Media-Vorschau.',
    category: 'Essay',
    author: 'Pieter Mooldijk',
    cover: '/assets/images/journal/gs_jounal_cover_1.png',
    cover_credit: '',
    builtHtmlExists: false,
    body: '## Einstieg\n\nSchreibe hier deinen Artikel in **Markdown**.\n\n> Ein hervorgehobenes Zitat im Artikel.\n\n### Zwischenüberschrift\n\nNutze die Werkzeugleiste oben, um Bilder, Formatierungen oder Zitate mit einem Klick einzufügen.',
  });
  state.tab = 'journal';
  state.editingJournalIdx = 0;
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'journal'));
  markDirty();
  renderSidebar();
  toast('✓ Neuer Artikel-Entwurf angelegt');
}

async function publishJournalAndBuild(openPostAfter = true) {
  const pubBtn = document.getElementById('cms-publish-journal-btn');
  const buildLogEl = document.getElementById('cms-build-log');
  if (pubBtn) pubBtn.textContent = 'Speichert & führt build.py aus…';

  try {
    const res = await fetch('/api/cms.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
      body: JSON.stringify({
        action: 'publish_journal',
        csrf: state.csrf,
        journal: state.journal,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      throw new Error(data.error || 'Speichern fehlgeschlagen');
    }
    state.dirty = false;
    const currentIdx = state.editingJournalIdx;
    if (Array.isArray(data.journal)) {
      state.journal = data.journal;
    }
    updateSaveBtn();

    const buildOut = data.build?.output || 'build.py erfolgreich ausgeführt.';
    if (buildLogEl) {
      buildLogEl.style.display = 'block';
      buildLogEl.textContent = buildOut;
    }

    const activePost = (currentIdx !== null && state.journal[currentIdx]) ? state.journal[currentIdx] : null;
    if (activePost && openPostAfter) {
      setPreviewFrameUrl(`/de/journal/${activePost.slug}?cms_preview=1`);
    } else {
      setPreviewFrameUrl(`/de/journal?cms_preview=1`);
    }

    toast('✓ Blog-Post via build.py generiert!');
    renderSidebar();
  } catch (err) {
    if (pubBtn) pubBtn.textContent = '✦ Speichern & Blog-Post generieren (build.py)';
    toast('Fehler: ' + err.message);
  }
}

function renderJournalSidebar(sidebar) {
  if (state.editingJournalIdx === null) {
    sidebar.innerHTML = `
      <div class="nk-container">
        <div class="nk-cockpit-head">
          <div>
            <div class="nk-date-eyebrow">JOURNAL &amp; BLOG · RUST NATIVE SEO</div>
            <h1 class="nk-greeting" style="font-size:1.65rem;">Journal-Artikel (${state.journal.length})</h1>
            <p class="nk-subtitle">Schreibe Beiträge in <strong>Markdown</strong> — HTML-Seiten, OpenGraph-Tags &amp; Sitemap werden beim Speichern nativ in Rust generiert.</p>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="cms-add-journal">+ Neuer Artikel</button>
        </div>

        <div class="nk-member-grid">
          ${state.journal.map((post, idx) => {
            const liveUrl = `/de/journal/${encodeURIComponent(post.slug || '')}`;
            const mono = String(post.title || 'J').slice(0, 2).toUpperCase();
            return `
              <article class="nk-member-card" data-open-j="${idx}">
                <div class="nk-member-card__media">
                  ${post.cover
                    ? `<img src="${esc(post.cover)}" alt="${esc(post.title)}" loading="lazy" />`
                    : `<div class="nk-member-card__monogram">${esc(mono)}</div>`}
                  <span class="nk-member-card__since">${esc(post.category || 'Essay')}</span>
                </div>
                <div class="nk-member-card__body">
                  <div class="nk-member-card__name">${esc(post.title)}</div>
                  <div class="nk-member-card__role">${esc(post.date)} · ${esc(post.author || 'Gamet Studios')}</div>
                  <div style="margin-top:0.2rem;">
                    <span class="nk-badge ${post.builtHtmlExists ? 'nk-badge--ok' : 'nk-badge--accent'}">${post.builtHtmlExists ? '✓ Live' : '● Entwurf'}</span>
                  </div>
                </div>
                <div class="nk-member-card__foot">
                  <div style="display:inline-flex; gap:0.25rem;">
                    <button type="button" class="nk-icon-btn" data-j-up="${idx}" title="Nach links / vorne">←</button>
                    <button type="button" class="nk-icon-btn" data-j-down="${idx}" title="Nach rechts / hinten">→</button>
                  </div>
                  <div style="display:inline-flex; gap:0.4rem;">
                    <a href="${esc(liveUrl)}" target="_blank" class="btn btn--secondary btn--sm" onclick="event.stopPropagation()">↗ Lesen</a>
                    <button type="button" class="btn btn--primary btn--sm" data-edit-j-btn="${idx}">Bearbeiten</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    sidebar.querySelectorAll('[data-open-j]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        state.editingJournalIdx = Number(el.getAttribute('data-open-j'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-edit-j-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.editingJournalIdx = Number(btn.getAttribute('data-edit-j-btn'));
        renderSidebar(false);
      });
    });

    sidebar.querySelectorAll('[data-j-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-j-up'));
        if (i <= 0) return;
        [state.journal[i - 1], state.journal[i]] = [state.journal[i], state.journal[i - 1]];
        markDirty();
        renderSidebar();
      });
    });

    sidebar.querySelectorAll('[data-j-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-j-down'));
        if (i >= state.journal.length - 1) return;
        [state.journal[i + 1], state.journal[i]] = [state.journal[i], state.journal[i + 1]];
        markDirty();
        renderSidebar();
      });
    });

    document.getElementById('cms-add-journal')?.addEventListener('click', () => {
      createNewJournalPostAndOpen();
    });

    document.getElementById('cms-rebuild-all-j')?.addEventListener('click', () => {
      publishJournalAndBuild(false);
    });
    return;
  }

  const post = state.journal[state.editingJournalIdx];
  const journalImages = state.images.filter((img) => img.folder === 'journal' || img.folder === 'projects' || img.folder === 'backgrounds');

  // Vorschau rechts automatisch auf diesen Blog-Post schalten
  const previewTarget = post.builtHtmlExists
    ? `/de/journal/${post.slug}?cms_preview=1`
    : `/de/journal/post-template?slug=${encodeURIComponent(post.slug)}&cms_preview=1`;
  setPreviewFrameUrl(previewTarget);
  setTimeout(() => syncPreview(), 120);

  sidebar.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between;">
      <button type="button" class="cms-back-btn" id="cms-back-j">← Alle Artikel</button>
      <a href="/de/journal/${esc(post.slug)}" target="_blank" style="font-size:11.5px; color:var(--accent); text-decoration:none;">
        ↗ /de/journal/${esc(post.slug)}
      </a>
    </div>

    <div class="cms-field">
      <label>Titel des Blog-Posts</label>
      <input type="text" data-j="title" id="cms-j-title" value="${esc(post.title || '')}" placeholder="z. B. Warum ein Kollektiv?" />
    </div>

    <div class="cms-grid-2">
      <div class="cms-field">
        <label>
          <span>URL-Slug</span>
          <button type="button" id="cms-j-autoslug" style="background:none; border:none; color:var(--accent); font-size:11px; cursor:pointer; padding:0;">Aus Titel</button>
        </label>
        <input type="text" data-j="slug" id="cms-j-slug" value="${esc(post.slug || '')}" />
      </div>
      <div class="cms-field">
        <label>Kategorie</label>
        <input type="text" data-j="category" value="${esc(post.category || 'Essay')}" placeholder="Essay, Gedanken, Update…" />
      </div>
    </div>

    <div class="cms-grid-2">
      <div class="cms-field">
        <label>Datum</label>
        <input type="date" data-j="date" value="${esc(post.date || '')}" />
      </div>
      <div class="cms-field">
        <label>Autor</label>
        <input type="text" data-j="author" value="${esc(post.author || '')}" />
      </div>
    </div>

    <div class="cms-grid-2">
      <div class="cms-field">
        <label>Status</label>
        <select data-j="status">
          <option value="published" ${(post.status || 'published') !== 'draft' ? 'selected' : ''}>Veröffentlicht</option>
          <option value="draft" ${post.status === 'draft' ? 'selected' : ''}>Entwurf (nur Vorschau)</option>
        </select>
      </div>
      <div class="cms-field">
        <label>Veröffentlichen ab <span class="hint">optional</span></label>
        <input type="date" data-j="publishAt" value="${esc(post.publishAt || '')}" />
      </div>
    </div>

    <div class="cms-field">
      <label>Kurzer Teaser (Vorschau-Text & SEO-Beschreibung)</label>
      <textarea rows="2" data-j="excerpt">${esc(post.excerpt || '')}</textarea>
    </div>

    <!-- Titelbild / Cover -->
    <details class="cms-acc">
      <summary><span>Titelbild (Cover) & Bildquelle</span></summary>
      <div class="cms-acc__body">
        <div class="cms-field">
          <label>
            <span>Cover-Bild wählen</span>
            <label style="color:var(--accent); font-size:12px; cursor:pointer; font-weight:600;">
              ↑ Cover hochladen
              <input type="file" id="cms-j-cover-upload" accept=".jpg,.jpeg,.png,.webp,.gif" style="display:none;" />
            </label>
          </label>
          <select id="cms-j-cover-pick">
            <option value="">— Kein Cover-Bild —</option>
            ${journalImages.map((img) => `<option value="${esc(img.url)}" ${post.cover === img.url ? 'selected' : ''}>[${esc(img.folder)}] ${esc(img.name)}</option>`).join('')}
          </select>
          <input type="text" data-j="cover" id="cms-j-cover-input" value="${esc(post.cover || '')}" placeholder="/assets/images/journal/..." style="margin-top:0.35rem;" />
        </div>
        <div class="cms-field">
          <label>Cover-Bildquelle / Credit <span class="hint">optional</span></label>
          <input type="text" data-j="cover_credit" value="${esc(post.cover_credit || '')}" placeholder="z. B. Quelle: ARTE / Screenshot" />
        </div>
      </div>
    </details>

    <!-- Markdown Editor mit Toolbar & Bild-Einfüge-Assistent -->
    <div class="cms-field" style="margin-top:0.25rem;">
      <label>
        <span>Artikel-Inhalt (Markdown)</span>
        <button type="button" id="cms-toggle-md-img-box" style="background:rgba(186,82,186,0.16); border:1px solid rgba(186,82,186,0.4); color:#f5d0fe; border-radius:6px; padding:0.2rem 0.55rem; font-size:11.5px; font-weight:600; cursor:pointer;">
          ${ci('image', 13)} + Bild in Text einbauen
        </button>
      </label>

      <!-- Bild-Baukasten für Markdown -->
      <div id="cms-md-img-assistant" class="cms-upload-box" style="display:none; margin-bottom:0.45rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:12px; color:var(--fg);">Bild an Cursor-Position einfügen</strong>
          <label style="color:var(--accent); font-size:12px; cursor:pointer; font-weight:600;">
            ↑ Neues Bild hochladen
            <input type="file" id="cms-md-img-upload" accept=".jpg,.jpeg,.png,.webp,.gif,.svg" style="display:none;" />
          </label>
        </div>
        <div class="cms-field">
          <label>Bild auswählen</label>
          <select id="cms-md-img-select">
            ${journalImages.map((img) => `<option value="${esc(img.url)}">[${esc(img.folder)}] ${esc(img.name)}</option>`).join('')}
          </select>
        </div>
        <div class="cms-grid-2">
          <div class="cms-field">
            <label>Alt-Text (Beschreibung)</label>
            <input type="text" id="cms-md-img-alt" placeholder="z. B. Blick ins Studio" />
          </div>
          <div class="cms-field">
            <label>Darstellungsgröße</label>
            <select id="cms-md-img-size">
              <option value="standard">Standard (Textbreite)</option>
              <option value="wide">Breit (über Textspalte hinaus)</option>
              <option value="narrow">Kompakt / Schmal</option>
            </select>
          </div>
        </div>
        <div class="cms-field">
          <label>Bildunterschrift / Quelle <span class="hint">wird unter dem Bild angezeigt</span></label>
          <input type="text" id="cms-md-img-caption" placeholder="z. B. Quelle: Eigene Aufnahme / Making-of" />
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="cms-md-img-insert-btn" style="width:100%; justify-content:center;">
          ✓ Bild jetzt in Markdown-Text einfügen
        </button>
      </div>

      <!-- Markdown Formatierungs-Leiste -->
      <div style="display:flex; flex-wrap:wrap; gap:0.25rem; padding:0.4rem; background:var(--bg-card); border:1px solid var(--border); border-bottom:none; border-radius:8px 8px 0 0;">
        <button type="button" class="cms-icon-btn" data-md-act="h2" title="Zwischenüberschrift H2" style="width:auto; padding:0 0.45rem; font-weight:700;">H2</button>
        <button type="button" class="cms-icon-btn" data-md-act="h3" title="Unterüberschrift H3" style="width:auto; padding:0 0.45rem; font-weight:600;">H3</button>
        <button type="button" class="cms-icon-btn" data-md-act="bold" title="Fett (**Text**)" style="width:auto; padding:0 0.45rem; font-weight:700;">B</button>
        <button type="button" class="cms-icon-btn" data-md-act="italic" title="Kursiv (*Text*)" style="width:auto; padding:0 0.45rem; font-style:italic;">I</button>
        <button type="button" class="cms-icon-btn" data-md-act="quote" title="Zitat (> Text)" style="width:auto; padding:0 0.45rem;">❝ Zitat</button>
        <button type="button" class="cms-icon-btn" data-md-act="ul" title="Aufzählung (- Punkt)" style="width:auto; padding:0 0.45rem;">• Liste</button>
        <button type="button" class="cms-icon-btn" data-md-act="ol" title="Nummerierte Liste (1. Punkt)" style="width:auto; padding:0 0.45rem;">1. Liste</button>
        <button type="button" class="cms-icon-btn" data-md-act="link" title="Link ([Text](https://...))" style="width:auto; padding:0 0.45rem;">Link</button>
        <button type="button" class="cms-icon-btn" data-md-act="code" title="Code-Block" style="width:auto; padding:0 0.45rem;">&lt;/&gt;</button>
        <button type="button" class="cms-icon-btn" data-md-act="hr" title="Horizontale Trennlinie (---)" style="width:auto; padding:0 0.45rem;">― Linie</button>
      </div>

      <textarea
        rows="16"
        data-j="body"
        id="cms-j-body"
        style="border-top-left-radius:0; border-top-right-radius:0; font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12.5px; line-height:1.6;"
      >${esc(post.body || '')}</textarea>
    </div>

    <!-- WICHTIG: Speichern & build.py ausführen -->
    <div style="display:flex; flex-direction:column; gap:0.5rem; padding-top:0.5rem; border-top:1px solid var(--border);">
      <button type="button" class="btn btn--primary" id="cms-publish-journal-btn" style="width:100%; justify-content:center; padding:0.7rem 1rem; font-weight:600;">
        ✦ Speichern & Blog-Post generieren (build.py)
      </button>
      <pre id="cms-build-log" style="display:none; margin:0; padding:0.6rem; border-radius:8px; background:#09090c; border:1px solid var(--border); color:#34d399; font-size:11px; white-space:pre-wrap;"></pre>
      <button type="button" class="btn btn--secondary btn--sm" id="cms-del-j" style="color:var(--danger); align-self:flex-start;">
        Artikel löschen
      </button>
    </div>
  `;

  document.getElementById('cms-back-j')?.addEventListener('click', () => {
    state.editingJournalIdx = null;
    renderSidebar();
  });

  const bodyTextarea = document.getElementById('cms-j-body');

  sidebar.querySelectorAll('[data-j]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const k = inp.getAttribute('data-j');
      if (k === 'slug') {
        post.slug = slugifyTitle(inp.value);
      } else {
        post[k] = inp.value;
      }
      markDirty();
      syncPreview();
    });
  });

  document.getElementById('cms-j-autoslug')?.addEventListener('click', () => {
    post.slug = slugifyTitle(post.title);
    const slugInp = document.getElementById('cms-j-slug');
    if (slugInp) slugInp.value = post.slug;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-j-cover-pick')?.addEventListener('change', (e) => {
    post.cover = e.target.value;
    const covInp = document.getElementById('cms-j-cover-input');
    if (covInp) covInp.value = e.target.value;
    markDirty();
    syncPreview();
  });

  document.getElementById('cms-j-cover-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast('Lädt Cover-Bild hoch…');
      const data = await uploadMediaFile(file, 'journal');
      state.images = data.images || [];
      post.cover = data.uploaded;
      markDirty();
      toast('✓ Cover-Bild hochgeladen');
      renderSidebar();
      syncPreview();
    } catch (err) {
      toast('Fehler: ' + err.message);
    }
  });

  // Bild-Einfüge-Assistent ein-/ausklappen
  document.getElementById('cms-toggle-md-img-box')?.addEventListener('click', () => {
    const box = document.getElementById('cms-md-img-assistant');
    if (box) {
      box.style.display = box.style.display === 'none' ? 'flex' : 'none';
    }
  });

  // Direkt-Upload im Markdown-Bild-Assistenten
  document.getElementById('cms-md-img-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast('Lädt Artikel-Bild hoch…');
      const data = await uploadMediaFile(file, 'journal');
      state.images = data.images || [];
      toast('✓ Bild hochgeladen: ' + data.uploaded);
      renderSidebar();
      const box = document.getElementById('cms-md-img-assistant');
      const sel = document.getElementById('cms-md-img-select');
      if (box) box.style.display = 'flex';
      if (sel) sel.value = data.uploaded;
    } catch (err) {
      toast('Fehler: ' + err.message);
    }
  });

  // Hilfsfunktion: Text an aktueller Cursor-Position in Markdown-Textarea einfügen
  const insertAtCursor = (snippet) => {
    if (!bodyTextarea) return;
    const start = bodyTextarea.selectionStart ?? bodyTextarea.value.length;
    const end = bodyTextarea.selectionEnd ?? bodyTextarea.value.length;
    const before = bodyTextarea.value.slice(0, start);
    const after = bodyTextarea.value.slice(end);
    bodyTextarea.value = before + snippet + after;
    post.body = bodyTextarea.value;
    bodyTextarea.focus();
    const newPos = start + snippet.length;
    bodyTextarea.setSelectionRange(newPos, newPos);
    markDirty();
    syncPreview();
  };

  document.getElementById('cms-md-img-insert-btn')?.addEventListener('click', () => {
    const url = document.getElementById('cms-md-img-select')?.value || '';
    const alt = (document.getElementById('cms-md-img-alt')?.value || '').trim() || post.title || 'Artikelbild';
    const caption = (document.getElementById('cms-md-img-caption')?.value || '').trim();
    const size = document.getElementById('cms-md-img-size')?.value || 'standard';

    if (!url) {
      toast('Bitte zuerst ein Bild auswählen oder hochladen.');
      return;
    }

    let mdSnippet = '';
    if (size === 'standard') {
      mdSnippet = caption
        ? `\n\n![${alt}](${url} "${caption.replace(/"/g, "'")}")\n\n`
        : `\n\n![${alt}](${url})\n\n`;
    } else {
      const cls = size === 'wide' ? 'is-wide' : 'is-narrow';
      const capHtml = caption ? `\n  <figcaption>${caption}</figcaption>` : '';
      mdSnippet = `\n\n<figure class="${cls}">\n  <img src="${url}" alt="${alt.replace(/"/g, "'")}" loading="lazy" />${capHtml}\n</figure>\n\n`;
    }

    insertAtCursor(mdSnippet);
    toast('✓ Bild in den Artikel eingefügt');
  });

  // Markdown Formatierungs-Buttons
  sidebar.querySelectorAll('[data-md-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!bodyTextarea) return;
      const act = btn.getAttribute('data-md-act');
      const start = bodyTextarea.selectionStart ?? 0;
      const end = bodyTextarea.selectionEnd ?? 0;
      const sel = bodyTextarea.value.slice(start, end);

      let rep = '';
      if (act === 'h2') rep = `\n## ${sel || 'Zwischenüberschrift'}\n`;
      else if (act === 'h3') rep = `\n### ${sel || 'Unterüberschrift'}\n`;
      else if (act === 'bold') rep = `**${sel || 'Fetter Text'}**`;
      else if (act === 'italic') rep = `*${sel || 'Kursiver Text'}*`;
      else if (act === 'quote') rep = `\n> ${sel || 'Zitat-Text…'}\n`;
      else if (act === 'ul') rep = `\n- ${sel || 'Listenpunkt'}\n`;
      else if (act === 'ol') rep = `\n1. ${sel || 'Erster Punkt'}\n`;
      else if (act === 'link') rep = `[${sel || 'Link-Text'}](https://)`;
      else if (act === 'code') rep = sel.includes('\n') ? `\n\`\`\`\n${sel}\n\`\`\`\n` : `\`${sel || 'code'}\``;
      else if (act === 'hr') rep = `\n\n---\n\n`;

      insertAtCursor(rep);
    });
  });

  document.getElementById('cms-publish-journal-btn')?.addEventListener('click', () => {
    publishJournalAndBuild(true);
  });

  document.getElementById('cms-del-j')?.addEventListener('click', async () => {
    if (!(await nkConfirm('Diesen Journal-Artikel wirklich löschen?', { title: 'Artikel löschen', confirmLabel: 'Löschen', danger: true }))) return;
    state.journal.splice(state.editingJournalIdx, 1);
    state.editingJournalIdx = null;
    markDirty();
    publishJournalAndBuild(false);
  });
}

/* ==========================================================================
   TAB 5: POSTFACH, DISCORD-WEBHOOK & ACCOUNTS (Alles an einem Ort!)
   ========================================================================== */
function updateUnreadPill() {
  const unreadCount = (state.submissions || []).filter((s) => !s.read_at).length;
  const tabBtn = document.querySelector('[data-tab="inbox"]');
  if (!tabBtn) return;
  tabBtn.innerHTML = `Postfach & Accounts ${unreadCount > 0 ? `<span id="cms-unread-pill" style="background:var(--accent); color:#fff; border-radius:99px; padding:0.05rem 0.42rem; font-size:10.5px; margin-left:0.25rem;">${unreadCount}</span>` : ''}`;
}

function renderInboxSidebar(sidebar, embeddedMode) {
  const subs = state.submissions || [];
  const admin = isAdmin();
  const mode = embeddedMode || sidebar?.dataset?.nkEmbeddedMode || 'messages';
  if (embeddedMode && sidebar) {
    sidebar.dataset.nkEmbeddedMode = embeddedMode;
  }
  if (mode === 'messages') {
    state.inboxSubTab = 'messages';
  } else if (admin) {
    state.inboxSubTab = mode;
  } else {
    state.inboxSubTab = 'messages';
  }
  const unreadCount = subs.filter((s) => !s.read_at).length;

  if (mode === 'messages') {
    sidebar.innerHTML = `
      <div class="nk-container">
        <div class="nk-cockpit-head">
          <div>
            <div class="nk-date-eyebrow">EINGANG &amp; ANFRAGEN</div>
            <h1 class="nk-greeting" style="font-size:1.7rem;">Postfach ${unreadCount ? `<span class="nk-badge nk-badge--accent" style="vertical-align:middle; margin-left:0.35rem;">${unreadCount} neu</span>` : ''}</h1>
          </div>
        </div>
        <div id="cms-inbox-body" style="display:flex; flex-direction:column; gap:0.9rem; width:100%;"></div>
      </div>
    `;
  } else {
    sidebar.innerHTML = `<div id="cms-inbox-body" style="display:flex; flex-direction:column; gap:0.9rem; width:100%;"></div>`;
  }

  const body = sidebar.querySelector('#cms-inbox-body');
  if (!body) return;

  // --- SUBTAB 1: POSTFACH (Formular-Einsendungen) ---
  if (state.inboxSubTab === 'messages') {
    const formLabels = { contact: 'Kontakt', careers: 'Bewerbung' };
    const fieldLabels = {
      name: 'Name',
      email: 'E-Mail',
      subject: 'Betreff',
      project: 'Projekt / Marke',
      links: 'Links / Portfolio',
      message: 'Nachricht',
    };

    if (state.viewingSubmissionId !== null) {
      const sub = subs.find((s) => Number(s.id) === Number(state.viewingSubmissionId));
      if (!sub) {
        state.viewingSubmissionId = null;
        renderInboxSidebar(sidebar);
        return;
      }

      const fields = sub.fields || {};
      const dateStr = String(sub.created_at || '').replace('T', ' ').slice(0, 16);
      if (!state.site) state.site = {};
      if (!state.site.inboxMeta) state.site.inboxMeta = {};
      const meta = state.site.inboxMeta[String(sub.id)] || {};
      const currentStatus = meta.status || (sub.answered_at ? 'done' : 'new');
      const statusLabels = { new: 'Neu / Offen', progress: 'In Bearbeitung', done: 'Erledigt' };
      const statusClass = { new: 'nk-status-pill--new', progress: 'nk-status-pill--progress', done: 'nk-status-pill--done' };

      body.innerHTML = `
        <button type="button" class="cms-back-btn" id="cms-back-subs">← Alle Einsendungen</button>

        <div class="cms-upload-box" style="background:var(--bg-card); border-color:var(--border); padding:1.25rem 1.35rem; display:flex; flex-direction:column; gap:0.75rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
              <span class="nk-badge nk-badge--accent">
                ${esc(formLabels[sub.form_key] || sub.form_key)}
              </span>
              ${fields._ai_tag ? `<span class="nk-badge">${esc(fields._ai_tag)}</span>` : ''}
            </div>
            <div style="display:inline-flex; align-items:center; gap:0.5rem;">
              <span class="nk-status-pill ${statusClass[currentStatus] || ''}">${esc(statusLabels[currentStatus] || currentStatus)}</span>
              <select id="nk-sub-status-sel" style="height:32px; font-size:12px; padding:0 0.6rem;">
                <option value="new" ${currentStatus === 'new' ? 'selected' : ''}>Status: Neu / Offen</option>
                <option value="progress" ${currentStatus === 'progress' ? 'selected' : ''}>Status: In Bearbeitung</option>
                <option value="done" ${currentStatus === 'done' ? 'selected' : ''}>Status: Erledigt</option>
              </select>
            </div>
          </div>

          <div style="font-size:16px; font-weight:700; color:var(--fg);">
            ${esc(sub.name || 'Unbekannt')}
          </div>
          <div style="font-size:12px; color:var(--fg-muted);">
            Eingegangen am ${esc(dateStr)}
          </div>

          <div style="display:flex; flex-direction:column; gap:0.65rem; margin-top:0.25rem; padding-top:0.75rem; border-top:1px solid var(--border);">
            ${Object.entries(fields).map(([k, v]) => {
              if (k === '_ai_tag' || v === '' || v === null || v === undefined) return '';
              const isEmail = k === 'email';
              return `
                <div>
                  <div style="font-size:11px; color:var(--fg-subtle); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.15rem;">
                    ${esc(fieldLabels[k] || k)}
                  </div>
                  <div style="font-size:13px; color:var(--fg); line-height:1.55; white-space:pre-wrap; word-break:break-word;">${isEmail ? `<a href="mailto:${esc(String(v))}?subject=${encodeURIComponent('Re: ' + (sub.subject || 'Deine Nachricht an ' + (state.site?.brand?.name || 'Gamet Studios')))}" style="color:var(--accent); text-decoration:underline;">${esc(String(v))} ↗</a>` : esc(String(v))}</div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="margin-top:0.35rem; padding-top:0.85rem; border-top:1px solid var(--border);">
            <label style="display:block; font-size:11.5px; font-weight:600; color:var(--fg-muted); margin-bottom:0.35rem;">Interne Team-Notiz</label>
            <textarea id="nk-sub-note" rows="3" placeholder="Interne Notizen zu dieser Anfrage (wird nicht an den Absender gesendet)…" style="width:100%; font-size:13px; padding:0.55rem 0.75rem;">${esc(meta.note || '')}</textarea>
            <div style="display:flex; justify-content:flex-end; margin-top:0.45rem;">
              <button type="button" class="btn btn--secondary btn--sm" id="nk-sub-note-save">Notiz übernehmen</button>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          ${sub.email ? `
            <a href="mailto:${esc(sub.email)}?subject=${encodeURIComponent('Re: ' + (sub.subject || 'Deine Anfrage'))}" class="btn btn--primary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
              ✉ Direkt per E-Mail antworten (${esc(sub.email)})
            </a>
          ` : ''}
          <a href="/api/cms.php?action=submission_pdf&id=${encodeURIComponent(sub.id)}" download="anfrage-${encodeURIComponent(sub.id)}.pdf" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
            ${ci('download', 13)} Als PDF exportieren (1-Klick)
          </a>
          ${sub.email ? `
            <a href="/api/cms.php?action=dsgvo_export&email=${encodeURIComponent(sub.email)}" download="dsgvo-auskunft.pdf" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
              ${ci('shield', 13)} DSGVO-Datenauskunft (Art. 15 PDF)
            </a>
          ` : ''}
          <button type="button" class="btn btn--secondary btn--sm" id="cms-dsgvo-anon-sub" style="width:100%; justify-content:center;">
            DSGVO anonymisieren
          </button>
          <button type="button" class="btn btn--secondary btn--sm" id="cms-toggle-sub-answered" style="width:100%; justify-content:center;">
            ${sub.answered_at ? 'Als unbeantwortet markieren' : '✓ Als beantwortet markieren'}
          </button>
          <button type="button" class="btn btn--secondary btn--sm" id="cms-del-sub" style="color:var(--danger); align-self:flex-start;">
            Einsendung unwiderruflich löschen
          </button>
        </div>
      `;

      document.getElementById('cms-back-subs')?.addEventListener('click', () => {
        state.viewingSubmissionId = null;
        renderInboxSidebar(sidebar);
      });

      document.getElementById('nk-sub-status-sel')?.addEventListener('change', (e) => {
        if (!state.site.inboxMeta) state.site.inboxMeta = {};
        state.site.inboxMeta[String(sub.id)] = { ...(state.site.inboxMeta[String(sub.id)] || {}), status: e.target.value };
        markDirty();
        toast(`✓ Status auf „${statusLabels[e.target.value] || e.target.value}“ gesetzt (Speichern zum Sichern)`);
        renderInboxSidebar(sidebar);
      });

      document.getElementById('nk-sub-note-save')?.addEventListener('click', () => {
        if (!state.site.inboxMeta) state.site.inboxMeta = {};
        const note = document.getElementById('nk-sub-note')?.value || '';
        state.site.inboxMeta[String(sub.id)] = { ...(state.site.inboxMeta[String(sub.id)] || {}), note };
        markDirty();
        toast('✓ Interne Notiz übernommen (Speichern zum Sichern)');
      });

      document.getElementById('cms-dsgvo-anon-sub')?.addEventListener('click', async () => {
        if (!(await nkConfirm('Personenbezogene Daten dieser Einsendung unwiderruflich anonymisieren?', { title: 'Einsendung anonymisieren', confirmLabel: 'Anonymisieren', danger: true }))) return;
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({ action: 'dsgvo_anonymize', csrf: state.csrf, id: sub.id }),
        });
        const data = await res.json();
        if (data.ok) {
          state.submissions = data.submissions || [];
          toast('✓ Einsendung nach DSGVO anonymisiert');
          renderInboxSidebar(sidebar);
        }
      });

      document.getElementById('cms-toggle-sub-answered')?.addEventListener('click', async () => {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'toggle_submission_answered',
            csrf: state.csrf,
            id: sub.id,
            answered: !sub.answered_at,
          }),
        });
        const data = await res.json();
        if (data.ok) {
          state.submissions = data.submissions || [];
          updateUnreadPill();
          toast(sub.answered_at ? 'Als offen markiert' : '✓ Als beantwortet markiert');
          renderInboxSidebar(sidebar);
        }
      });

      document.getElementById('cms-del-sub')?.addEventListener('click', async () => {
        if (!(await nkConfirm('Diese Formular-Einsendung wirklich unwiderruflich löschen?', { title: 'Einsendung löschen', confirmLabel: 'Löschen', danger: true }))) return;
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'delete_submission',
            csrf: state.csrf,
            id: sub.id,
          }),
        });
        const data = await res.json();
        if (data.ok) {
          state.submissions = data.submissions || [];
          state.viewingSubmissionId = null;
          updateUnreadPill();
          toast('✓ Einsendung gelöscht');
          renderInboxSidebar(sidebar);
        }
      });
      return;
    }

    if (subs.length === 0) {
      body.innerHTML = `
        <div style="padding:1.5rem 1rem; text-align:center; background:var(--bg-card); border:1px solid var(--border); border-radius:10px; color:var(--fg-muted); font-size:13px;">
          Noch keine Formular-Einsendungen im Postfach.
        </div>
      `;
      return;
    }

    const inboxFilter = state.inboxStatusFilter || 'all';
    const inboxMetaMap = state.site?.inboxMeta || {};
    const getSubStatus = (s) => inboxMetaMap[String(s.id)]?.status || (s.answered_at ? 'done' : 'new');
    const filteredSubs = subs.filter((s) => inboxFilter === 'all' || getSubStatus(s) === inboxFilter);
    const statusLabels = { new: 'Neu', progress: 'In Bearbeitung', done: 'Erledigt' };
    const statusClass = { new: 'nk-status-pill--new', progress: 'nk-status-pill--progress', done: 'nk-status-pill--done' };

    body.innerHTML = `
      <div class="nk-subtab-bar">
        <div class="nk-filter-pills">
          ${[['all', `Alle (${subs.length})`], ['new', 'Neu / Offen'], ['progress', 'In Bearbeitung'], ['done', 'Erledigt']].map(([k, lbl]) => `
            <button type="button" class="nk-filter-pill ${inboxFilter === k ? 'is-active' : ''}" data-inb-filter="${k}">${lbl}</button>
          `).join('')}
        </div>
        <button type="button" class="btn btn--secondary btn--sm" id="nk-inbox-csv-btn">↓ CSV exportieren</button>
      </div>
      <div class="cms-list">
        ${filteredSubs.length === 0 ? `<div style="padding:1.5rem; text-align:center; background:var(--bg-card); border:1px solid var(--border); border-radius:10px; color:var(--fg-muted); font-size:13px;">Keine Einsendungen in diesem Filter.</div>` : filteredSubs.map((s) => {
          const isUnread = !s.read_at;
          const dateStr = String(s.created_at || '').replace('T', ' ').slice(0, 16);
          const st = getSubStatus(s);
          const note = inboxMetaMap[String(s.id)]?.note || '';
          return `
            <div class="cms-row-card" data-open-sub="${s.id}" style="${isUnread ? 'border-color:var(--accent-border); background:var(--accent-muted);' : ''}">
              <div>
                <div class="cms-row-card__title" style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                  ${isUnread ? `<span style="width:7px; height:7px; border-radius:50%; background:var(--accent); display:inline-block;"></span>` : ''}
                  <span>${esc(s.name || 'Unbekannt')}</span>
                  <span class="nk-badge">${esc(formLabels[s.form_key] || s.form_key)}</span>
                  <span class="nk-status-pill ${statusClass[st] || ''}">${esc(statusLabels[st] || st)}</span>
                </div>
                <div class="cms-row-card__meta" style="margin-top:0.25rem;">
                  <span>${esc(s.subject || '(Kein Betreff)')} · ${esc(dateStr)}</span>
                </div>
                ${note ? `<div style="font-size:11.5px; color:var(--fg-muted); margin-top:0.25rem;">📝 ${esc(note.slice(0, 90))}${note.length > 90 ? '…' : ''}</div>` : ''}
              </div>
              <span style="font-size:12px; color:var(--accent);">Öffnen →</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll('[data-open-sub]').forEach((el) => {
      el.addEventListener('click', async () => {
        const id = Number(el.getAttribute('data-open-sub'));
        state.viewingSubmissionId = id;
        const target = subs.find((x) => Number(x.id) === id);
        if (target && !target.read_at) {
          target.read_at = new Date().toISOString();
          updateUnreadPill();
          fetch('/api/cms.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
            body: JSON.stringify({ action: 'mark_submission_read', csrf: state.csrf, id }),
          })
            .then((r) => r.json())
            .then((d) => {
              if (d.ok && Array.isArray(d.submissions)) {
                state.submissions = d.submissions;
                updateUnreadPill();
              }
            });
        }
        renderInboxSidebar(sidebar);
      });
    });
    return;
  }

  // --- SUBTAB 2: DISCORD WEBHOOK & CLOUDFLARE TURNSTILE (Pro Webseite frei einstellbar!) ---
  if (state.inboxSubTab === 'webhook') {
    const sys = state.systemSettings || {
      discord_webhook_url: '',
      discord_role_id: '',
      site_url: '',
      turnstile_site_key: '',
      turnstile_secret_key: '',
    };

    body.innerHTML = `
      <div class="cms-upload-box">
        <div style="font-size:13px; font-weight:600; color:var(--fg);">${ci('bell', 14)} Discord Webhook für Formular-Einsendungen</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Hier legst du fest, an welchen Discord-Server/Kanal neue Kontakt- und Bewerbungs-Einsendungen geschickt werden.
          <strong>Wichtig für andere Webseiten auf diesem Framework:</strong> Trage hier einfach den eigenen Discord-Webhook der jeweiligen Webseite ein (oder leere das Feld), damit Einsendungen nicht auf dem Gamet Studios Discord landen!
        </p>

        <div class="cms-field" style="margin-top:0.35rem;">
          <label>
            <span>Discord Webhook-URL</span>
            <button type="button" id="cms-clear-webhook-btn" style="background:none; border:none; color:var(--danger); font-size:11.5px; cursor:pointer; padding:0;">
              × Webhook leeren (Deaktivieren)
            </button>
          </label>
          <input
            type="url"
            id="cms-sys-webhook-url"
            value="${esc(sys.discord_webhook_url || '')}"
            placeholder="https://discord.com/api/webhooks/..."
          />
          <span class="hint">In Discord: Kanal bearbeiten → Integrationen → Webhooks → Neuer Webhook → Webhook-URL kopieren.</span>
        </div>

        <div class="cms-field">
          <label>Discord Rollen-ID für Ping <span class="hint">optional</span></label>
          <input
            type="text"
            id="cms-sys-role-id"
            value="${esc(sys.discord_role_id || '')}"
            placeholder="z. B. 1252316323648639039 (leer lassen = ohne @Rollen-Ping)"
          />
        </div>

        <div class="cms-field">
          <label>Öffentliche Webseiten-URL <span class="hint">für den Direktlink zu Nordik</span></label>
          <input
            type="url"
            id="cms-sys-site-url"
            value="${esc(sys.site_url || '')}"
            placeholder="https://gametstudios.media"
          />
        </div>
      </div>

      <div class="cms-upload-box">
        <div style="font-size:13px; font-weight:600; color:var(--fg);">${ci('shield', 14)} Cloudflare Turnstile (CAPTCHA Spam-Schutz)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Schützt Kontakt- und Bewerbungsformulare vor Spam-Bots. Sobald beide Keys aus dem Cloudflare-Dashboard eingetragen sind, erscheint das Turnstile-Widget automatisch in allen Formularen und wird serverseitig geprüft.
        </p>

        <div class="cms-field">
          <label>Site Key (Öffentlicher Schlüssel)</label>
          <input
            type="text"
            id="cms-sys-ts-site"
            value="${esc(sys.turnstile_site_key || '')}"
            placeholder="0x4AAAAAAA..."
          />
        </div>

        <div class="cms-field">
          <label>Secret Key (Geheimer Schlüssel)</label>
          <input
            type="password"
            id="cms-sys-ts-secret"
            value="${esc(sys.turnstile_secret_key || '')}"
            placeholder="0x4AAAAAAA..."
          />
          <span class="hint">Beide Felder leer lassen, um Turnstile zu deaktivieren.</span>
        </div>
      </div>

      <div class="cms-upload-box" style="margin-bottom:0.75rem; border-color:rgba(45,205,255,0.35);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('sparkles', 15)} Google Gemini 3.8 Flash (Auto-SEO, GEO &amp; Übersetzung)</div>
          <span style="font-size:11px; color:${sys.gemini_key_verified ? '#4ade80' : (sys.gemini_api_key_set ? '#fbbf24' : 'var(--fg-subtle)')}; font-weight:600;">
            ${sys.gemini_key_verified ? `${ci('check', 12)} Verifiziert` : (sys.gemini_api_key_set ? 'Gespeichert (ungetestet)' : 'Kein Key')}
          </span>
        </div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Generiert beim Speichern automatisch SEO-Titles, Meta-Descriptions, OpenGraph, <code>/llms.txt</code> und Schema.org-GEO-Fakten für geänderte Projekte, Journal-Posts und Seiten (strikt ohne Erfindungen).
        </p>
        <div class="cms-field">
          <label>Gemini API Key</label>
          <input
            type="password"
            id="cms-sys-gemini-key"
            value=""
            placeholder="${sys.gemini_api_key_set ? '•••••••• (Key sicher auf Server gespeichert — leer lassen zum Behalten)' : 'AIzaSy...'}"
          />
          <span class="hint">Wird nur serverseitig in der geschützten SQLite-DB gespeichert und niemals an Browser ausgeliefert. Key über <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> erstellen.</span>
        </div>
        <button type="button" class="btn btn--secondary btn--sm" id="cms-run-gemini-btn" style="width:100%; justify-content:center;">
          ${ci('sparkles', 13)} Jetzt testen &amp; SEO/GEO generieren
        </button>
        <div id="cms-gemini-feedback" style="font-size:11.5px; color:var(--fg-muted); margin-top:0.25rem;">
          ${(() => {
            const entries = Object.entries(state.seoGeo || {});
            if (!entries.length) return 'Noch keine KI-SEO/GEO-Einträge generiert.';
            return `<strong>${entries.length} Einträge aktiv</strong> (inkl. <code>/llms.txt</code>):<div style="max-height:140px; overflow:auto; margin-top:0.35rem; display:flex; flex-direction:column; gap:0.3rem;">` +
              entries.slice(0, 8).map(([k, v]) => `<div style="padding:0.35rem 0.5rem; border:1px solid var(--border); border-radius:6px; background:rgba(255,255,255,0.02);"><div style="color:var(--fg); font-weight:600;">${esc(v.seo_title || k)}</div><div style="opacity:0.8;">${esc((v.meta_description || '').slice(0, 110))}</div></div>`).join('') +
              `</div>`;
          })()}
        </div>
      </div>

      <div class="cms-upload-box" style="margin-bottom:0.75rem; border-color:rgba(167,139,250,0.35);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('cpu', 15)} Gamet Studios Cloud Core (C++20)</div>
          <span style="font-size:11px; color:${sys.cloud_core_url ? '#4ade80' : 'var(--fg-subtle)'}; font-weight:600;">
            ${sys.cloud_core_url ? `${ci('check', 12)} Verbunden` : 'Optional'}
          </span>
        </div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Externer C++20 Docker-Server für Journal-Volltextsuche, automatische 1200×630 OG-Vorschaubilder, tägliche Cloud-Backups und 1-Klick PDF-Exporte.
        </p>
        <div class="cms-field">
          <label>Cloud Core URL</label>
          <input
            type="url"
            id="cms-sys-cloud-url"
            value="${esc(sys.cloud_core_url || '')}"
            placeholder="https://core.gametstudios.media"
          />
        </div>
        <div class="cms-field">
          <label>Zugangs-Passwort / Compute Key</label>
          <input
            type="password"
            id="cms-sys-cloud-secret"
            value=""
            placeholder="${sys.cloud_core_secret_set ? '•••••••• (Zugangs-Passwort sicher gespeichert — leer lassen zum Behalten)' : 'gsc_... (persönliches Cloud-Core-Passwort)'}"
          />
          <span class="hint">${sys.cloud_core_last_backup ? `Letztes tägliches Cloud-Backup: <strong>${esc(sys.cloud_core_last_backup)}</strong>` : 'Persönliches Cloud-Core-Passwort (wird vom Gamet Studios Server vergeben). Tägliche Backups laufen automatisch beim ersten Speichern pro Tag.'}</span>
        </div>
      </div>

      <div class="cms-upload-box" style="margin-bottom:0.75rem;">
        <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('mail', 15)} SMTP Mailserver (Passwort-Reset)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Versendet Passwort-Reset-EMails über <code>noreply@gametstudios.media</code>.
        </p>
        <div class="cms-grid-2">
          <div class="cms-field"><label>SMTP-Host</label><input type="text" id="cms-sys-smtp-host" value="${esc(sys.smtp_host || '')}" placeholder="smtp.gametstudios.media" /></div>
          <div class="cms-field"><label>Port</label><input type="text" id="cms-sys-smtp-port" value="${esc(sys.smtp_port || '587')}" placeholder="587" /></div>
        </div>
        <div class="cms-grid-2">
          <div class="cms-field">
            <label>Verschlüsselung</label>
            <select id="cms-sys-smtp-enc">
              <option value="tls" ${(sys.smtp_encryption || 'tls') === 'tls' ? 'selected' : ''}>STARTTLS (587)</option>
              <option value="ssl" ${sys.smtp_encryption === 'ssl' ? 'selected' : ''}>SSL/TLS (465)</option>
              <option value="none" ${sys.smtp_encryption === 'none' ? 'selected' : ''}>Keine</option>
            </select>
          </div>
          <div class="cms-field"><label>Absender-Adresse</label><input type="email" id="cms-sys-smtp-from" value="${esc(sys.smtp_from || 'noreply@gametstudios.media')}" /></div>
        </div>
        <div class="cms-grid-2">
          <div class="cms-field"><label>SMTP Benutzer</label><input type="text" id="cms-sys-smtp-user" value="${esc(sys.smtp_user || '')}" placeholder="noreply@gametstudios.media" /></div>
          <div class="cms-field"><label>SMTP Passwort</label><input type="password" id="cms-sys-smtp-pass" value="" placeholder="${sys.smtp_pass_set ? '•••••••• (gespeichert)' : 'Passwort...'}" /></div>
        </div>
      </div>

      <div class="cms-upload-box" style="margin-bottom:0.75rem;">
        <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('shield', 15)} DSGVO-Automatik (Postfach-Aufbewahrung)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Anonymisiert oder löscht alte Kontaktanfragen und Bewerbungen automatisch nach Ablauf der Frist.
        </p>
        <div class="cms-grid-2">
          <div class="cms-field">
            <label>Aufbewahrungsfrist</label>
            <select id="cms-sys-dsgvo-days">
              <option value="0" ${(sys.dsgvo_retention_days || '0') === '0' ? 'selected' : ''}>Deaktiviert (Manuell)</option>
              <option value="30" ${sys.dsgvo_retention_days === '30' ? 'selected' : ''}>30 Tage</option>
              <option value="90" ${sys.dsgvo_retention_days === '90' ? 'selected' : ''}>90 Tage</option>
              <option value="180" ${sys.dsgvo_retention_days === '180' ? 'selected' : ''}>180 Tage</option>
              <option value="365" ${sys.dsgvo_retention_days === '365' ? 'selected' : ''}>365 Tage</option>
            </select>
          </div>
          <div class="cms-field">
            <label>Aktion nach Ablauf</label>
            <select id="cms-sys-dsgvo-mode">
              <option value="anonymize" ${(sys.dsgvo_mode || 'anonymize') === 'anonymize' ? 'selected' : ''}>Anonymisieren</option>
              <option value="delete" ${sys.dsgvo_mode === 'delete' ? 'selected' : ''}>Endgültig löschen</option>
            </select>
          </div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        <button type="button" class="btn btn--primary btn--sm" id="cms-save-webhook-btn" style="width:100%; justify-content:center;">
          ✓ Einstellungen (Webhook, Turnstile, Gemini, Cloud Core &amp; SMTP) speichern
        </button>
        <button type="button" class="btn btn--secondary btn--sm" id="cms-test-webhook-btn" style="width:100%; justify-content:center;">
          ${ci('bell', 13)} Test-Nachricht an Discord senden
        </button>
      </div>
    `;

    const syncSysInputs = () => {
      state.systemSettings.discord_webhook_url = (document.getElementById('cms-sys-webhook-url')?.value || '').trim();
      state.systemSettings.discord_role_id = (document.getElementById('cms-sys-role-id')?.value || '').trim();
      state.systemSettings.site_url = (document.getElementById('cms-sys-site-url')?.value || '').trim();
      state.systemSettings.turnstile_site_key = (document.getElementById('cms-sys-ts-site')?.value || '').trim();
      state.systemSettings.turnstile_secret_key = (document.getElementById('cms-sys-ts-secret')?.value || '').trim();
      state.systemSettings.gemini_api_key = (document.getElementById('cms-sys-gemini-key')?.value || '').trim();
      state.systemSettings.cloud_core_url = (document.getElementById('cms-sys-cloud-url')?.value || '').trim();
      state.systemSettings.cloud_core_secret = (document.getElementById('cms-sys-cloud-secret')?.value || '').trim();
      state.systemSettings.smtp_host = (document.getElementById('cms-sys-smtp-host')?.value || '').trim();
      state.systemSettings.smtp_port = (document.getElementById('cms-sys-smtp-port')?.value || '587').trim();
      state.systemSettings.smtp_encryption = (document.getElementById('cms-sys-smtp-enc')?.value || 'tls').trim();
      state.systemSettings.smtp_from = (document.getElementById('cms-sys-smtp-from')?.value || 'noreply@gametstudios.media').trim();
      state.systemSettings.smtp_user = (document.getElementById('cms-sys-smtp-user')?.value || '').trim();
      state.systemSettings.smtp_pass = (document.getElementById('cms-sys-smtp-pass')?.value || '').trim();
      state.systemSettings.dsgvo_retention_days = (document.getElementById('cms-sys-dsgvo-days')?.value || '0').trim();
      state.systemSettings.dsgvo_mode = (document.getElementById('cms-sys-dsgvo-mode')?.value || 'anonymize').trim();
    };

    ['cms-sys-webhook-url', 'cms-sys-role-id', 'cms-sys-site-url', 'cms-sys-ts-site', 'cms-sys-ts-secret', 'cms-sys-gemini-key', 'cms-sys-cloud-url', 'cms-sys-cloud-secret', 'cms-sys-smtp-host', 'cms-sys-smtp-port', 'cms-sys-smtp-enc', 'cms-sys-smtp-from', 'cms-sys-smtp-user', 'cms-sys-smtp-pass', 'cms-sys-dsgvo-days', 'cms-sys-dsgvo-mode'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const onEdit = () => {
        syncSysInputs();
        markDirty();
      };
      el.addEventListener('input', onEdit);
      el.addEventListener('change', onEdit);
    });

    document.getElementById('cms-clear-webhook-btn')?.addEventListener('click', () => {
      const u = document.getElementById('cms-sys-webhook-url');
      const r = document.getElementById('cms-sys-role-id');
      if (u) u.value = '';
      if (r) r.value = '';
      syncSysInputs();
      markDirty();
      toast('Webhook geleert – klicke unten auf Speichern zum Übernehmen.');
    });

    document.getElementById('cms-save-webhook-btn')?.addEventListener('click', async () => {
      syncSysInputs();
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'save_system_settings',
          csrf: state.csrf,
          systemSettings: state.systemSettings,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        state.systemSettings = data.systemSettings || state.systemSettings;
        toast('✓ Einstellungen & Gemini Key gespeichert');
        renderInboxSidebar(sidebar);
      } else {
        toast('Fehler: ' + (data.error || 'Unbekannt'));
      }
    });

    document.getElementById('cms-run-gemini-btn')?.addEventListener('click', async () => {
      syncSysInputs();
      const btn = document.getElementById('cms-run-gemini-btn');
      const fb = document.getElementById('cms-gemini-feedback');
      if (btn) { btn.disabled = true; btn.textContent = 'Gemini 3.8 Flash prüft…'; }
      if (fb) fb.textContent = 'Anfrage an Google Gemini 3.8 Flash läuft…';
      startGeminiProgressPoll();
      try {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'run_gemini_seo',
            csrf: state.csrf,
            gemini_api_key: state.systemSettings.gemini_api_key || '',
          }),
        });
        const data = await parseJsonResponse(res);
        if (data.ok) {
          if (!state.systemSettings) state.systemSettings = {};
          state.systemSettings.gemini_api_key_set = true;
          state.systemSettings.gemini_key_verified = Boolean(data.verified !== false);
          if (data.seoGeo) state.seoGeo = data.seoGeo;
          toast('✓ Gemini 3.8 Flash verifiziert & SEO/GEO aktualisiert');
          renderInboxSidebar(sidebar);
          return;
        } else if (fb) {
          if (state.systemSettings) state.systemSettings.gemini_key_verified = false;
          fb.innerHTML = `<span style="color:var(--danger);">Fehler: ${esc(data.error || 'Unbekannt')}</span>`;
        }
      } catch (err) {
        if (fb) fb.innerHTML = `<span style="color:var(--danger);">${esc(err?.message || 'Netzwerkfehler')}</span>`;
      }
      if (btn) { btn.disabled = false; btn.textContent = 'Jetzt testen & SEO/GEO generieren'; }
    });

    document.getElementById('cms-test-webhook-btn')?.addEventListener('click', async (e) => {
      syncSysInputs();
      const btn = e.currentTarget;
      btn.textContent = 'Sendet Test-Nachricht…';
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'test_discord_webhook',
          csrf: state.csrf,
          systemSettings: state.systemSettings,
        }),
      });
      const data = await res.json();
      btn.innerHTML = `${ci('bell', 13)} Test-Nachricht an Discord senden`;
      if (data.ok) {
        toast('✓ Test-Nachricht erfolgreich an Discord gesendet!');
      } else {
        toast('Fehler: ' + (data.error || 'Webhook nicht erreichbar'));
      }
    });
    hideCmsSplash();
    return;
  }

  // --- SUBTAB 3: ACCOUNTS & AUTHENTIK SSO ---
  if (state.inboxSubTab === 'accounts') {
    const users = state.users || [];
    const sys = state.systemSettings || {};
    const oidcOn = sys.oidc_enabled === '1';
    const oidcFallback = sys.oidc_allow_local_fallback === '1';
    const redirectUri = sys.oidc_redirect_uri || `${location.origin}/api/oidc.php?action=callback`;

    body.innerHTML = `
      <details class="cms-acc" open>
        <summary><span>${ci('shield', 14)} Authentik SSO (OIDC) – Haupt-Login</span></summary>
        <div class="cms-acc__body">
          <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0 0 0.65rem;">
            Verbinde deine Authentik-Instanz per OpenID Connect. Sobald aktiviert, wird <strong>Authentik als Haupt-Login</strong> verwendet.
          </p>

          <label style="display:flex; align-items:center; gap:0.5rem; font-size:12.5px; cursor:pointer; margin-bottom:0.65rem;">
            <input type="checkbox" id="cms-oidc-enabled" ${oidcOn ? 'checked' : ''} />
            <span><strong>Authentik SSO aktivieren</strong></span>
          </label>

          <div class="cms-field">
            <label>Issuer / Discovery URL <span class="hint">aus Authentik-Provider</span></label>
            <input type="url" id="cms-oidc-issuer" value="${esc(sys.oidc_issuer || '')}" placeholder="https://auth.deine-domain.de/application/o/gamet-nordik/" />
          </div>

          <div class="cms-field">
            <label>Client ID</label>
            <input type="text" id="cms-oidc-client-id" autocomplete="off" data-lpignore="true" value="${esc(sys.oidc_client_id || '')}" placeholder="Client ID aus Authentik" />
          </div>

          <div class="cms-field">
            <label>Client Secret</label>
            <input type="password" id="cms-oidc-client-secret" autocomplete="new-password" data-lpignore="true" value="${esc(sys.oidc_client_secret || '')}" placeholder="Client Secret aus Authentik" />
          </div>

          <div class="cms-field">
            <label>Admin-Gruppe <span class="hint">Vollzugriff (optional, z. B. nordik-admins)</span></label>
            <input type="text" id="cms-oidc-admin-group" value="${esc(sys.oidc_admin_group || '')}" placeholder="z. B. nordik-admins" />
          </div>

          <div class="cms-field">
            <label>Editor-Gruppe <span class="hint">nur Inhalte & Postfach (optional, z. B. nordik-editors)</span></label>
            <input type="text" id="cms-oidc-editor-group" value="${esc(sys.oidc_editor_group || '')}" placeholder="z. B. nordik-editors" />
          </div>

          <div class="cms-field">
            <label>Redirect URI <span class="hint">in Authentik eintragen</span></label>
            <div style="display:flex; gap:0.4rem;">
              <input type="text" id="cms-oidc-redirect" value="${esc(redirectUri)}" readonly style="font-size:11.5px; color:var(--fg-muted);" />
              <button type="button" class="btn btn--secondary btn--sm" id="cms-oidc-copy-uri">Kopieren</button>
            </div>
          </div>

          <label style="display:flex; align-items:center; gap:0.5rem; font-size:12px; color:var(--fg-muted); cursor:pointer; margin:0.4rem 0 0.75rem;">
            <input type="checkbox" id="cms-oidc-fallback" ${oidcFallback ? 'checked' : ''} />
            <span>Lokalen Notfall-Login als Fallback erlauben</span>
          </label>

          <button type="button" class="btn btn--primary btn--sm" id="cms-oidc-save-btn" style="width:100%; justify-content:center;">
            ✓ Authentik-Einstellungen speichern
          </button>
        </div>
      </details>

      <details class="cms-acc" ${oidcOn ? '' : 'open'}>
        <summary><span>Lokale Team-Accounts (${users.length})</span></summary>
        <div class="cms-acc__body">
      <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
        Diese lokalen Accounts dienen als Fallback bzw. für den Erstzugang vor Aktivierung von Authentik.
      </p>

      <div class="cms-list">
        ${users.map((u) => {
          const isMe = Number(u.id) === Number(state.user?.id);
          const uRole = (u.role === 'editor') ? 'editor' : 'admin';
          return `
            <div class="cms-row-card" style="cursor:default;">
              <div>
                <div class="cms-row-card__title">
                  ${esc(u.name)}
                  <span style="font-size:10.5px; padding:0.1rem 0.4rem; border-radius:99px; background:${uRole === 'admin' ? 'rgba(168,77,168,0.22)' : 'rgba(255,255,255,0.08)'}; color:${uRole === 'admin' ? 'var(--accent)' : 'var(--fg-muted)'}; margin-left:0.35rem;">${uRole === 'admin' ? 'Admin' : 'Editor'}</span>
                  ${isMe ? `<span style="font-size:11px; color:var(--accent); font-weight:600; margin-left:0.25rem;">(Du)</span>` : ''}
                </div>
                <div class="cms-row-card__meta">${esc(u.email)} · seit ${esc(String(u.created_at || '').slice(0, 10))}</div>
              </div>
              <div class="cms-row-card__actions" style="display:flex; align-items:center; gap:0.35rem;">
                ${!isMe ? `
                  <select data-role-user="${u.id}" style="font-size:11px; padding:0.15rem 0.35rem; background:var(--bg-card); color:var(--fg); border:1px solid var(--border); border-radius:6px;">
                    <option value="admin" ${uRole === 'admin' ? 'selected' : ''}>Admin</option>
                    <option value="editor" ${uRole === 'editor' ? 'selected' : ''}>Editor</option>
                  </select>
                ` : ''}
                ${!isMe && users.length > 1 ? `<button type="button" class="cms-icon-btn" data-del-user="${u.id}" data-del-name="${esc(u.name)}" title="Account löschen" style="color:var(--danger);">×</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <details class="cms-acc" open>
        <summary><span>+ Neuen Team-Account anlegen</span></summary>
        <div class="cms-acc__body">
          <div class="cms-field">
            <label>Name</label>
            <input type="text" id="cms-new-u-name" placeholder="z. B. Max" />
          </div>
          <div class="cms-field">
            <label>E-Mail-Adresse</label>
            <input type="email" id="cms-new-u-email" placeholder="max@gametstudios.media" />
          </div>
          <div class="cms-field">
            <label>Rolle</label>
            <select id="cms-new-u-role">
              <option value="editor">Editor (Seiten, Journal, Projekte, Mitglieder, Postfach)</option>
              <option value="admin">Admin (Vollzugriff inkl. Accounts, Webhook & Export)</option>
            </select>
          </div>
          <div class="cms-field">
            <label>Passwort <span class="hint">mind. 8 Zeichen</span></label>
            <input type="password" id="cms-new-u-pass" placeholder="Mindestens 8 Zeichen" />
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="cms-create-user-btn" style="width:100%; justify-content:center;">
            + Account erstellen
          </button>
        </div>
      </details>

      <details class="cms-acc">
        <summary><span>Eigenes Passwort ändern (${esc(state.user?.name || '')})</span></summary>
        <div class="cms-acc__body">
          <div class="cms-field">
            <label>Neues Passwort <span class="hint">mind. 8 Zeichen</span></label>
            <input type="password" id="cms-my-new-pass" placeholder="Neues Passwort eingeben" />
          </div>
          <button type="button" class="btn btn--secondary btn--sm" id="cms-change-pass-btn" style="width:100%; justify-content:center;">
            ✓ Neues Passwort speichern
          </button>
        </div>
      </details>
        </div>
      </details>
    `;

    document.getElementById('cms-oidc-copy-uri')?.addEventListener('click', async () => {
      const val = document.getElementById('cms-oidc-redirect')?.value || '';
      if (val && navigator.clipboard) {
        await navigator.clipboard.writeText(val).catch(() => {});
        toast('✓ Redirect URI kopiert');
      }
    });

    document.getElementById('cms-oidc-save-btn')?.addEventListener('click', async () => {
      const enabled = document.getElementById('cms-oidc-enabled')?.checked ? '1' : '0';
      const issuer = (document.getElementById('cms-oidc-issuer')?.value || '').trim();
      const clientId = (document.getElementById('cms-oidc-client-id')?.value || '').trim();
      const clientSecret = (document.getElementById('cms-oidc-client-secret')?.value || '').trim();
      const adminGroup = (document.getElementById('cms-oidc-admin-group')?.value || '').trim();
      const editorGroup = (document.getElementById('cms-oidc-editor-group')?.value || '').trim();
      const allowFallback = document.getElementById('cms-oidc-fallback')?.checked ? '1' : '0';

      if (enabled === '1' && (!issuer || !clientId || !clientSecret)) {
        toast('Bitte Issuer URL, Client ID und Client Secret ausfüllen, bevor du Authentik aktivierst.');
        return;
      }

      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'save_system_settings',
          csrf: state.csrf,
          systemSettings: {
            oidc_enabled: enabled,
            oidc_issuer: issuer,
            oidc_client_id: clientId,
            oidc_client_secret: clientSecret,
            oidc_admin_group: adminGroup,
            oidc_editor_group: editorGroup,
            oidc_allow_local_fallback: allowFallback,
          },
        }),
      });
      const data = await res.json();
      if (data.ok) {
        state.systemSettings = data.systemSettings || state.systemSettings;
        toast('✓ Authentik-Einstellungen gespeichert');
      } else {
        toast('Fehler: ' + (data.error || 'Speichern fehlgeschlagen'));
      }
    });

    document.getElementById('cms-create-user-btn')?.addEventListener('click', async () => {
      const name = (document.getElementById('cms-new-u-name')?.value || '').trim();
      const email = (document.getElementById('cms-new-u-email')?.value || '').trim();
      const role = document.getElementById('cms-new-u-role')?.value || 'editor';
      const password = document.getElementById('cms-new-u-pass')?.value || '';
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'create_user',
          csrf: state.csrf,
          name,
          email,
          role,
          password,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        state.users = data.users || [];
        toast(`✓ Account für ${name} angelegt`);
        renderInboxSidebar(sidebar);
      } else {
        toast('Fehler: ' + (data.error || 'Konnte Account nicht anlegen'));
      }
    });

    body.querySelectorAll('[data-role-user]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const id = Number(sel.getAttribute('data-role-user'));
        const role = sel.value;
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({ action: 'update_user_role', csrf: state.csrf, id, role }),
        });
        const data = await res.json();
        if (data.ok) {
          state.users = data.users || [];
          toast('✓ Rolle aktualisiert');
          renderInboxSidebar(sidebar);
        } else {
          toast('Fehler: ' + (data.error || 'Unbekannt'));
        }
      });
    });

    document.getElementById('cms-change-pass-btn')?.addEventListener('click', async () => {
      const password = document.getElementById('cms-my-new-pass')?.value || '';
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'change_password',
          csrf: state.csrf,
          id: state.user?.id,
          password,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        toast('✓ Dein Passwort wurde aktualisiert');
        const inp = document.getElementById('cms-my-new-pass');
        if (inp) inp.value = '';
      } else {
        toast('Fehler: ' + (data.error || 'Passwort zu kurz'));
      }
    });

    body.querySelectorAll('[data-del-user]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.getAttribute('data-del-user'));
        const uName = btn.getAttribute('data-del-name') || 'diesen Account';
        if (!(await nkConfirm(`Account von ${uName} wirklich löschen?`, { title: 'Account löschen', confirmLabel: 'Löschen', danger: true }))) return;
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'delete_user',
            csrf: state.csrf,
            id,
          }),
        });
        const data = await res.json();
        if (data.ok) {
          state.users = data.users || [];
          toast('✓ Account gelöscht');
          renderInboxSidebar(sidebar);
        } else {
          toast('Fehler: ' + (data.error || 'Löschen fehlgeschlagen'));
        }
      });
    });
  }
}

/* ==========================================================================
   TAB 5: DESIGN & MULTI-SITE FRAMEWORK (Für beliebige Webseiten nutzbar!)
   ========================================================================== */
function renderFrameworkSidebar(sidebar) {
  const brand = state.site.brand || {};
  const overrides = state.layout.themeOverrides || {};
  const nav = state.site.nav?.[state.lang] || [];
  if (state.frameworkSubTab === 'ops') {
    state.frameworkSubTab = 'brand';
  }

  sidebar.innerHTML = `
    <div class="cms-pane-title">Design & Framework</div>
    <div class="cms-subtabs" style="grid-template-columns:repeat(3,1fr);">
      <button type="button" class="cms-subtab ${state.frameworkSubTab === 'brand' ? 'is-active' : ''}" data-fw-tab="brand">Marke</button>
      <button type="button" class="cms-subtab ${state.frameworkSubTab === 'nav' ? 'is-active' : ''}" data-fw-tab="nav">Menü</button>
      <button type="button" class="cms-subtab ${state.frameworkSubTab === 'portable' ? 'is-active' : ''}" data-fw-tab="portable">Export</button>
    </div>
    <div id="cms-fw-body" style="display:flex; flex-direction:column; gap:1rem;"></div>
  `;

  sidebar.querySelectorAll('[data-fw-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.frameworkSubTab = btn.getAttribute('data-fw-tab') || 'brand';
      renderFrameworkSidebar(sidebar);
    });
  });

  const body = document.getElementById('cms-fw-body');
  if (!body) return;

  if (state.frameworkSubTab === 'brand') {
    if (!state.site.brand) state.site.brand = { name: 'Gamet Studios', logo: {} };
    if (!state.site.brand.logo) state.site.brand.logo = {};
    const logo = state.site.brand.logo;
    const iconFiles = state.images.filter((m) => m.folder === 'icons' || m.folder === 'backgrounds');

    const COLOR_PRESETS = [
      { name: 'Gamet Violet', accentDark: '#ba52ba', accentLight: '#A84DA8', accentSecondary: '#2dcdff', accentGoldDark: '#e8b64a', bgDark: '#060607', bgLight: '#fafaf9' },
      { name: 'Emerald Studio', accentDark: '#10b981', accentLight: '#059669', accentSecondary: '#06b6d4', accentGoldDark: '#84cc16', bgDark: '#050908', bgLight: '#f6faf8' },
      { name: 'Oceanic Blue', accentDark: '#3b82f6', accentLight: '#2563eb', accentSecondary: '#38bdf8', accentGoldDark: '#f59e0b', bgDark: '#050811', bgLight: '#f8fafc' },
      { name: 'Crimson Pulse', accentDark: '#f43f5e', accentLight: '#e11d48', accentSecondary: '#fb923c', accentGoldDark: '#facc15', bgDark: '#090506', bgLight: '#fffafa' },
      { name: 'Solar Amber', accentDark: '#f59e0b', accentLight: '#d97706', accentSecondary: '#ec4899', accentGoldDark: '#fbbf24', bgDark: '#090704', bgLight: '#fdfbf7' },
      { name: 'Monochrome', accentDark: '#e4e4e7', accentLight: '#18181b', accentSecondary: '#71717a', accentGoldDark: '#a1a1aa', bgDark: '#09090b', bgLight: '#fafafa' },
    ];

    body.innerHTML = `
      <details class="cms-acc" open>
        <summary><span>1. Markenname, Version & Logos</span></summary>
        <div class="cms-acc__body">
          <div class="cms-grid-2">
            <div class="cms-field">
              <label>Webseiten- / Markenname</label>
              <input type="text" id="cms-brand-name" value="${esc(brand.name || '')}" />
            </div>
            <div class="cms-field">
              <label>Versionsnummer (v:)</label>
              <div style="display:flex; align-items:center; gap:0.35rem;">
                <span style="font-size:13px; font-weight:600; color:var(--fg-muted);">v:</span>
                <input type="text" id="cms-fw-version" value="${esc(String(state.site.version ?? '1.0').replace(/^v/i, ''))}" placeholder="1.0" />
              </div>
            </div>
          </div>

          <div class="cms-field">
            <label>Logo-Darstellung in Header & Footer</label>
            <select id="cms-logo-mode">
              <option value="image" ${(logo.mode || 'image') === 'image' ? 'selected' : ''}>Eigenes Logo-Bild (Dark / Light)</option>
              <option value="text" ${logo.mode === 'text' ? 'selected' : ''}>Text-Logo (Markenname + Farbpunkt)</option>
            </select>
          </div>

          <div id="cms-logo-image-fields" style="display:${logo.mode === 'text' ? 'none' : 'flex'}; flex-direction:column; gap:0.75rem;">
            <div class="cms-field">
              <label>Logo für Dark Mode (Helles Logo)</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="text" id="cms-logo-dark" value="${esc(logo.dark || '')}" placeholder="/assets/icons/..." />
                <label class="btn btn--secondary btn--sm" style="cursor:pointer; margin:0; white-space:nowrap;">
                  ↑ Upload
                  <input type="file" id="cms-up-logo-dark" accept=".png,.svg,.webp,.jpg,.gif" style="display:none;" />
                </label>
              </div>
            </div>

            <div class="cms-field">
              <label>Logo für Light Mode (Dunkles Logo)</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="text" id="cms-logo-light" value="${esc(logo.light || '')}" placeholder="/assets/icons/..." />
                <label class="btn btn--secondary btn--sm" style="cursor:pointer; margin:0; white-space:nowrap;">
                  ↑ Upload
                  <input type="file" id="cms-up-logo-light" accept=".png,.svg,.webp,.jpg,.gif" style="display:none;" />
                </label>
              </div>
            </div>

            <div class="cms-field">
              <label>Logo-Höhe <span id="cms-logo-h-val">${esc(logo.height || '2.2rem')}</span></label>
              <input type="range" id="cms-logo-height" min="1.4" max="3.8" step="0.1" value="${parseFloat(logo.height) || 2.2}" />
            </div>
          </div>

          <div class="cms-field">
            <label>Favicon (Browser-Tab-Icon)</label>
            <div style="display:flex; gap:0.4rem; align-items:center;">
              <input type="text" id="cms-favicon" value="${esc(brand.favicon || '/assets/icons/favicon.png')}" />
              <label class="btn btn--secondary btn--sm" style="cursor:pointer; margin:0; white-space:nowrap;">
                ↑ Upload
                <input type="file" id="cms-up-favicon" accept=".png,.svg,.ico" style="display:none;" />
              </label>
            </div>
          </div>
        </div>
      </details>

      <details class="cms-acc" open>
        <summary><span>2. Farbschema & Schnell-Vorlagen</span></summary>
        <div class="cms-acc__body">
          <div class="cms-field">
            <label>1-Klick Farbpaletten-Vorlagen</label>
            <div class="cms-grid-2">
              ${COLOR_PRESETS.map((p, idx) => `
                <button type="button" class="cms-trans-option" data-color-preset="${idx}" style="padding:0.5rem 0.65rem;">
                  <span style="font-size:12px; font-weight:600;">${esc(p.name)}</span>
                  <span style="display:inline-flex; gap:3px;">
                    <span style="width:11px; height:11px; border-radius:50%; background:${p.accentDark};"></span>
                    <span style="width:11px; height:11px; border-radius:50%; background:${p.accentSecondary};"></span>
                  </span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="cms-grid-2">
            <div class="cms-field">
              <label>Hauptfarbe (Dark)</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="accentDark" value="${esc(overrides.accentDark || '#ba52ba')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="accentDark" value="${esc(overrides.accentDark || '#ba52ba')}" />
              </div>
            </div>
            <div class="cms-field">
              <label>Hauptfarbe (Light)</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="accentLight" value="${esc(overrides.accentLight || '#A84DA8')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="accentLight" value="${esc(overrides.accentLight || '#A84DA8')}" />
              </div>
            </div>
          </div>

          <div class="cms-grid-2">
            <div class="cms-field">
              <label>Zweitfarbe (Glow)</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="accentSecondary" value="${esc(overrides.accentSecondary || '#2dcdff')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="accentSecondary" value="${esc(overrides.accentSecondary || '#2dcdff')}" />
              </div>
            </div>
            <div class="cms-field">
              <label>Highlight-Akzent</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="accentGoldDark" value="${esc(overrides.accentGoldDark || '#e8b64a')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="accentGoldDark" value="${esc(overrides.accentGoldDark || '#e8b64a')}" />
              </div>
            </div>
          </div>

          <div class="cms-grid-2">
            <div class="cms-field">
              <label>Hintergrund (Dark)</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="bgDark" value="${esc(overrides.bgDark || '#060607')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="bgDark" value="${esc(overrides.bgDark || '#060607')}" />
              </div>
            </div>
            <div class="cms-field">
              <label>Hintergrund (Light)</label>
              <div style="display:flex; gap:0.35rem;">
                <input type="color" data-color="bgLight" value="${esc(overrides.bgLight || '#fafaf9')}" style="width:38px; height:36px; border:none; background:none;" />
                <input type="text" data-color="bgLight" value="${esc(overrides.bgLight || '#fafaf9')}" />
              </div>
            </div>
          </div>
        </div>
      </details>

      <details class="cms-acc">
        <summary><span>3. Stil, Ecken & Kino-Dekorationen</span></summary>
        <div class="cms-acc__body">
          <div class="cms-field">
            <label>Kino-Dekorationen (Filmklappe, Sucher-Ecken, Glühbirnen)</label>
            <select id="cms-cinema-deco">
              <option value="on" ${overrides.cinemaDeco !== false ? 'selected' : ''}>Aktiv (Gamet Studios Kino-Stil)</option>
              <option value="off" ${overrides.cinemaDeco === false ? 'selected' : ''}>Aus (Clean & Neutral für andere Marken)</option>
            </select>
          </div>
          <div class="cms-field">
            <label>Komplett cleanes Design (ohne Farbpunkte &amp; Verläufe)</label>
            <select id="cms-clean-design">
              <option value="off" ${overrides.cleanDesign !== true ? 'selected' : ''}>Aus (Mit subtilen Verläufen &amp; Glows)</option>
              <option value="on" ${overrides.cleanDesign === true ? 'selected' : ''}>Aktiv (Komplett clean, keine Farbpunkte/Verläufe)</option>
            </select>
          </div>
          <div class="cms-field">
            <label>Ecken-Rundung der Karten & Boxen</label>
            <select id="cms-radius-style">
              <option value="default" ${(!overrides.radiusStyle || overrides.radiusStyle === 'default') ? 'selected' : ''}>Standard (Ausgewogen)</option>
              <option value="sharp" ${overrides.radiusStyle === 'sharp' ? 'selected' : ''}>Kantig / Technisch</option>
              <option value="pill" ${overrides.radiusStyle === 'pill' ? 'selected' : ''}>Extra Weich / Rund</option>
            </select>
          </div>
        </div>
      </details>
    `;

    document.getElementById('cms-brand-name')?.addEventListener('input', (e) => {
      state.site.brand.name = e.target.value;
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-fw-version')?.addEventListener('input', (e) => {
      state.site.version = e.target.value.trim().replace(/^v/i, '');
      const topVer = document.getElementById('cms-topbar-version');
      if (topVer) topVer.value = state.site.version;
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-logo-mode')?.addEventListener('change', (e) => {
      state.site.brand.logo.mode = e.target.value;
      markDirty();
      renderFrameworkSidebar(sidebar);
      syncPreview();
    });

    document.getElementById('cms-logo-dark')?.addEventListener('input', (e) => {
      state.site.brand.logo.dark = e.target.value.trim();
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-logo-light')?.addEventListener('input', (e) => {
      state.site.brand.logo.light = e.target.value.trim();
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-logo-height')?.addEventListener('input', (e) => {
      const val = `${e.target.value}rem`;
      state.site.brand.logo.height = val;
      const lbl = document.getElementById('cms-logo-h-val');
      if (lbl) lbl.textContent = val;
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-favicon')?.addEventListener('input', (e) => {
      state.site.brand.favicon = e.target.value.trim();
      markDirty();
      syncPreview();
    });

    // Direkt-Uploads für Dark Logo, Light Logo und Favicon
    const bindBrandUpload = (inputId, onDone) => {
      document.getElementById(inputId)?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          toast('Lädt Logo hoch…');
          const data = await uploadMediaFile(file, 'icons');
          state.images = data.images || [];
          onDone(data.uploaded);
          markDirty();
          toast('✓ Logo aktualisiert');
          renderFrameworkSidebar(sidebar);
          syncPreview();
        } catch (err) {
          toast('Fehler: ' + err.message);
        }
      });
    };

    bindBrandUpload('cms-up-logo-dark', (url) => { state.site.brand.logo.dark = url; });
    bindBrandUpload('cms-up-logo-light', (url) => { state.site.brand.logo.light = url; });
    bindBrandUpload('cms-up-favicon', (url) => { state.site.brand.favicon = url; });

    body.querySelectorAll('[data-color-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = COLOR_PRESETS[Number(btn.getAttribute('data-color-preset'))];
        if (!preset) return;
        if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
        Object.assign(state.layout.themeOverrides, {
          accentDark: preset.accentDark,
          accentLight: preset.accentLight,
          accentSecondary: preset.accentSecondary,
          accentGoldDark: preset.accentGoldDark,
          bgDark: preset.bgDark,
          bgLight: preset.bgLight,
        });
        markDirty();
        renderFrameworkSidebar(sidebar);
        syncPreview();
        toast(`✓ Farbschema „${preset.name}“ aktiviert`);
      });
    });

    body.querySelectorAll('[data-color]').forEach((inp) => {
      inp.addEventListener('input', () => {
        if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
        const key = inp.getAttribute('data-color');
        state.layout.themeOverrides[key] = inp.value;
        // Synchronisiere das Partner-Feld (Hex-Text <-> Color-Picker)
        body.querySelectorAll(`[data-color="${key}"]`).forEach((other) => {
          if (other !== inp) other.value = inp.value;
        });
        markDirty();
        syncPreview();
      });
    });

    document.getElementById('cms-cinema-deco')?.addEventListener('change', (e) => {
      if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
      state.layout.themeOverrides.cinemaDeco = e.target.value !== 'off';
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-clean-design')?.addEventListener('change', (e) => {
      if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
      state.layout.themeOverrides.cleanDesign = e.target.value === 'on';
      markDirty();
      syncPreview();
    });

    document.getElementById('cms-radius-style')?.addEventListener('change', (e) => {
      if (!state.layout.themeOverrides) state.layout.themeOverrides = {};
      state.layout.themeOverrides.radiusStyle = e.target.value;
      markDirty();
      syncPreview();
    });
  } else if (state.frameworkSubTab === 'nav') {
    if (!state.site.contact) state.site.contact = { email: '', endpoint: '/api/submit.php' };
    if (!state.site.footer) state.site.footer = {};
    if (!Array.isArray(state.site.footer.social)) state.site.footer.social = [];
    const fSocial = state.site.footer.social;
    const FOOTER_PLATFORMS = ['instagram', 'x', 'discord', 'youtube', 'email'];

    body.innerHTML = `
      <div class="cms-field">
        <label>
          <span>Menüpunkte (${state.lang.toUpperCase()})</span>
          <button type="button" id="cms-add-nav" style="background:none; border:none; color:var(--accent); font-size:12px; cursor:pointer;">+ Link</button>
        </label>
        <div>
          ${nav.map((n, i) => `
            <details class="cms-acc">
              <summary><span>${esc(n.label)}</span><span style="color:var(--fg-subtle); font-size:11px;">${esc(n.href)}</span></summary>
              <div class="cms-acc__body">
                <div class="cms-field"><label>Name</label><input type="text" data-nav="${i}" data-k="label" value="${esc(n.label)}" /></div>
                <div class="cms-field"><label>URL</label><input type="text" data-nav="${i}" data-k="href" value="${esc(n.href)}" /></div>
                <button type="button" class="btn btn--secondary btn--sm" data-del-nav="${i}" style="color:var(--danger);">Link löschen</button>
              </div>
            </details>
          `).join('')}
        </div>
      </div>

      <div class="cms-field">
        <label>Footer Beschreibung (${state.lang.toUpperCase()})</label>
        <textarea rows="2" id="cms-footer-tagline">${esc(state.site.footer?.tagline?.[state.lang] || '')}</textarea>
      </div>

      <div class="cms-field">
        <label>Kontakt-E-Mail (Allgemein)</label>
        <input type="email" id="cms-site-contact-email" value="${esc(state.site.contact?.email || '')}" placeholder="hello@beispiel.de" />
      </div>

      <div class="cms-field" style="padding-top:0.5rem; border-top:1px solid var(--border);">
        <label>
          <span>Footer Social-Media-Kanäle (${fSocial.length})</span>
          <button type="button" id="cms-add-fsocial" style="background:none; border:none; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer;">+ Kanal</button>
        </label>
        <div style="display:flex; flex-direction:column; gap:0.4rem;">
          ${fSocial.map((s, i) => `
            <div style="display:flex; gap:0.35rem; align-items:center;">
              <select data-fsocial-plat="${i}" style="width:6.8rem; flex-shrink:0; padding:0.35rem;">
                ${FOOTER_PLATFORMS.map((p) => `<option value="${esc(p)}" ${s.platform === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}
              </select>
              <input type="text" data-fsocial-href="${i}" value="${esc(s.href || '')}" placeholder="https://... oder mailto:..." style="flex:1; min-width:0; padding:0.35rem 0.5rem; font-size:12px;" />
              <button type="button" class="cms-icon-btn" data-del-fsocial="${i}" style="color:var(--danger); flex-shrink:0;">×</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    body.querySelectorAll('[data-nav]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const i = Number(inp.getAttribute('data-nav'));
        const k = inp.getAttribute('data-k');
        nav[i][k] = inp.value;
        markDirty();
        syncPreview();
      });
    });
    body.querySelectorAll('[data-del-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        nav.splice(Number(btn.getAttribute('data-del-nav')), 1);
        markDirty();
        renderFrameworkSidebar(sidebar);
        syncPreview();
      });
    });
    document.getElementById('cms-add-nav')?.addEventListener('click', () => {
      nav.push({ label: 'Neuer Link', href: `/${state.lang}/` });
      markDirty();
      renderFrameworkSidebar(sidebar);
      syncPreview();
    });
    document.getElementById('cms-footer-tagline')?.addEventListener('input', (e) => {
      if (!state.site.footer.tagline) state.site.footer.tagline = {};
      state.site.footer.tagline[state.lang] = e.target.value;
      markDirty();
      syncPreview();
    });
    document.getElementById('cms-site-contact-email')?.addEventListener('input', (e) => {
      state.site.contact.email = e.target.value.trim();
      markDirty();
    });
    document.getElementById('cms-add-fsocial')?.addEventListener('click', () => {
      fSocial.push({ platform: 'instagram', href: 'https://instagram.com/', label: 'Instagram' });
      markDirty();
      renderFrameworkSidebar(sidebar);
      syncPreview();
    });
    body.querySelectorAll('[data-fsocial-plat]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const i = Number(sel.getAttribute('data-fsocial-plat'));
        if (fSocial[i]) {
          fSocial[i].platform = sel.value;
          fSocial[i].label = sel.value.charAt(0).toUpperCase() + sel.value.slice(1);
        }
        markDirty();
        syncPreview();
      });
    });
    body.querySelectorAll('[data-fsocial-href]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const i = Number(inp.getAttribute('data-fsocial-href'));
        let val = inp.value.trim();
        if (fSocial[i]?.platform === 'email' && val && !val.startsWith('mailto:') && val.includes('@')) {
          val = 'mailto:' + val;
        }
        if (fSocial[i]) fSocial[i].href = val;
        markDirty();
        syncPreview();
      });
    });
    body.querySelectorAll('[data-del-fsocial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fSocial.splice(Number(btn.getAttribute('data-del-fsocial')), 1);
        markDirty();
        renderFrameworkSidebar(sidebar);
        syncPreview();
      });
    });
  } else if (state.frameworkSubTab === 'portable') {
    body.innerHTML = `
      <div class="cms-upload-box">
        <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('sparkles', 15)} Blanko Gamet Studios Nordik Framework Export (.zip)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Exportiert eine komplett eigenständige, leere Starter-Webseite inkl. <strong>SETUP.md</strong>, 3 Platzhalter-Seiten, <strong>leerer Datenbank (0 Accounts → automatischer Admin-Aufsetz-Screen)</strong> und allen aktuellen Nordik-Features.
        </p>
        <a href="/api/cms.php?action=export_blanko_framework_zip" class="btn btn--primary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
          ${ci('download', 14)} Blanko Gamet Studios Nordik Framework (.zip) herunterladen
        </a>
      </div>

      ${state.hasControlHub ? `
        <div class="cms-upload-box" style="border-color:rgba(45,205,255,0.35);">
          <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('wrench', 15)} Gamet Studios Engine-Basis (.zip)</div>
          <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
            Exportiert nur die reine <strong>App-Engine</strong> (<code>includes/engine.php</code>, <code>api/app.php</code>, <code>assets/js/core/engine.js</code>, Auth/OIDC, SQLite App-Store &amp; Beispiel-App unter <code>apps/example-notes/</code>) für eigene Projekte ohne Nordik-Seiteninhalte.
          </p>
          <a href="/api/cms.php?action=export_engine_zip" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
            ${ci('download', 14)} Standalone Engine (.zip) herunterladen
          </a>
        </div>
      ` : ''}

      <div class="cms-upload-box">
        <div style="font-size:13px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">${ci('package', 15)} Komplettes Webseiten-Backup (.zip)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Sichert oder überträgt <strong>alles</strong> in einer einzigen ZIP-Datei: alle Seiten, Texte, Journal-Posts, Logos, Bilder, Videos sowie die komplette Datenbank (Accounts, Postfach, Discord-Webhook &amp; Turnstile).
        </p>
        <a href="/api/cms.php?action=export_zip" class="btn btn--primary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
          ↓ Komplettes ZIP-Backup herunterladen
        </a>
        <div class="cms-field" style="margin-top:0.25rem;">
          <label>ZIP-Backup wiederherstellen / einspielen</label>
          <input type="file" id="cms-import-full-zip" accept=".zip" />
          <span class="hint" id="cms-full-zip-status">Überschreibt Daten, Medien &amp; Datenbank mit dem Inhalt der Backup-ZIP.</span>
        </div>
      </div>

      <div class="cms-upload-box" style="border-color:rgba(186,82,186,0.45);">
        <div style="font-size:13px; font-weight:600; color:var(--fg);">${ci('bolt', 14)} Schlaues Nordik Core-Update (.zip)</div>
        <p style="font-size:12px; color:var(--fg-muted); line-height:1.5; margin:0;">
          Der <strong>einfachste Weg für Framework-Updates</strong>: Exportiere hier die reinen Systemordner (<code>cms/</code>, <code>api/</code>, <code>includes/</code>, <code>assets/js/</code>, <code>assets/css/</code>, <code>tools/</code>, <code>admin/</code>) ohne Daten/Bilder/Datenbank — und spiele sie auf jeder anderen Seite ein, ohne dass deren Inhalte überschrieben werden.
        </p>
        <a href="/api/cms.php?action=export_core_zip" class="btn btn--secondary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
          ↓ Systemordner als Core-ZIP exportieren
        </a>
        <div class="cms-field" style="margin-top:0.25rem;">
          <label>Core-Update-ZIP einspielen</label>
          <input type="file" id="cms-import-core-zip" accept=".zip" />
          <span class="hint" id="cms-core-zip-status">Deine Webseite bleibt zu 100 % erhalten – nur das Nordik-System wird aktualisiert.</span>
        </div>
      </div>

      <details class="cms-acc">
        <summary><span>Nur Struktur/Texte (.json) &amp; Reset</span></summary>
        <div class="cms-acc__body">
          <div class="cms-row-card" id="cms-export-bundle">
            <div>
              <div class="cms-row-card__title">Nur JSON-Preset exportieren (.json)</div>
              <div class="cms-row-card__meta">Leichtgewichtige Vorlage ohne Bilder &amp; Datenbank</div>
            </div>
            <span>↓</span>
          </div>
          <div class="cms-field">
            <label>JSON-Preset importieren (.json)</label>
            <input type="file" id="cms-import-bundle" accept=".json" />
          </div>
          <div class="cms-row-card" id="cms-starter-reset" style="margin-top:0.25rem;">
            <div>
              <div class="cms-row-card__title">Neues Webseiten-Projekt initialisieren</div>
              <div class="cms-row-card__meta">Setzt Name &amp; Webhook für eine neue Marke zurück</div>
            </div>
            <span>✦</span>
          </div>
        </div>
      </details>
    `;

    const openZipConfirmModal = (title, description, file, confirmLabel, onConfirm) => {
      document.getElementById('cms-zip-confirm-modal')?.remove();
      const sizeKb = Math.max(1, Math.round((file.size || 0) / 1024));
      const modal = document.createElement('div');
      modal.id = 'cms-zip-confirm-modal';
      modal.className = 'cms-modal';
      modal.innerHTML = `
        <div class="cms-modal__backdrop" data-zip-cancel></div>
        <div class="cms-modal__card" style="width:min(440px,100%); padding:1.4rem 1.5rem;">
          <div class="cms-modal__head" style="margin-bottom:0.75rem;">
            <strong style="font-size:15px;">${esc(title)}</strong>
            <button type="button" class="cms-modal__close" data-zip-cancel aria-label="Schließen">✕</button>
          </div>
          <p style="font-size:13px; color:var(--fg-muted); line-height:1.55; margin:0 0 0.85rem;">${esc(description)}</p>
          <div style="font-size:12px; padding:0.55rem 0.75rem; border-radius:8px; background:var(--bg); border:1px solid var(--border); margin-bottom:1.1rem; word-break:break-all;">
            <strong>${esc(file.name)}</strong> <span style="color:var(--fg-subtle);">(${sizeKb} KB)</span>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.5rem;">
            <button type="button" class="btn btn--secondary btn--sm" data-zip-cancel>Abbrechen</button>
            <button type="button" class="btn btn--primary btn--sm" id="cms-zip-confirm-go">${esc(confirmLabel)}</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      const close = () => modal.remove();
      modal.querySelectorAll('[data-zip-cancel]').forEach((b) => b.addEventListener('click', close));
      modal.querySelector('#cms-zip-confirm-go')?.addEventListener('click', () => {
        close();
        onConfirm();
      });
    };

    document.getElementById('cms-import-full-zip')?.addEventListener('change', (e) => {
      const input = e.target;
      const file = input.files?.[0];
      if (!file) return;
      input.value = '';
      openZipConfirmModal(
        'Komplettes ZIP-Backup einspielen?',
        'Bestehende Inhalte, Medien und die Datenbank werden durch den Inhalt dieses Backups ersetzt.',
        file,
        'Backup jetzt einspielen',
        async () => {
          const statusEl = document.getElementById('cms-full-zip-status');
          if (statusEl) statusEl.textContent = 'Spielt Backup ein (0%)…';
          try {
            const res = await uploadZipFile(file, 'full', (pct) => {
              if (statusEl) statusEl.textContent = `Spielt Backup ein (${pct}%)…`;
            });
            toast(`✓ Backup eingespielt (${res.extractedCount} Dateien)! Seite wird neu geladen…`);
            setTimeout(() => location.reload(), 1200);
          } catch (err) {
            if (statusEl) statusEl.textContent = 'Fehler: ' + err.message;
            toast('Fehler: ' + err.message);
          }
        }
      );
    });

    document.getElementById('cms-import-core-zip')?.addEventListener('change', (e) => {
      const input = e.target;
      const file = input.files?.[0];
      if (!file) return;
      input.value = '';
      openZipConfirmModal(
        'Nordik Core-Update einspielen?',
        'Alle Systemdateien werden aktualisiert. Deine Seiteninhalte, Bilder und Datenbank bleiben zu 100 % erhalten.',
        file,
        'Core-Update installieren',
        async () => {
          const statusEl = document.getElementById('cms-core-zip-status');
          if (statusEl) statusEl.textContent = 'Installiert Core-Update (0%)…';
          try {
            const res = await uploadZipFile(file, 'core', (pct) => {
              if (statusEl) statusEl.textContent = `Installiert Core-Update (${pct}%)…`;
            });
            toast(`✓ Core-Update installiert (${res.extractedCount} Systemdateien)! Lade Nordik neu…`);
            setTimeout(() => location.reload(), 1200);
          } catch (err) {
            if (statusEl) statusEl.textContent = 'Fehler: ' + err.message;
            toast('Fehler: ' + err.message);
          }
        }
      );
    });

    document.getElementById('cms-export-bundle')?.addEventListener('click', () => {
      const ver = String(state.site.version ?? '1.0').replace(/^v/i, '') || '1.0';
      const bundle = {
        framework: `Gamet Studios Nordik v${ver}`,
        exportedAt: new Date().toISOString(),
        site: state.site,
        layout: state.layout,
        pagesDe: state.pagesDe,
        pagesEn: state.pagesEn,
        projectsDe: state.projectsDe,
        projectsEn: state.projectsEn,
        membersDe: state.membersDe,
        membersEn: state.membersEn,
      };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${(state.site.brand?.name || 'website').toLowerCase().replace(/\s+/g, '-')}-cms-preset.json`;
      a.click();
      toast('✓ Preset exportiert');
    });

    document.getElementById('cms-import-bundle')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (parsed.site) state.site = parsed.site;
        if (parsed.layout) state.layout = parsed.layout;
        if (parsed.pagesDe) state.pagesDe = parsed.pagesDe;
        if (parsed.pagesEn) state.pagesEn = parsed.pagesEn;
        if (parsed.projectsDe) state.projectsDe = parsed.projectsDe;
        if (parsed.projectsEn) state.projectsEn = parsed.projectsEn;
        if (parsed.membersDe) state.membersDe = parsed.membersDe;
        if (parsed.membersEn) state.membersEn = parsed.membersEn;
        markDirty();
        syncPreview();
        toast('✓ Preset geladen! Klicke oben auf Speichern zum Übernehmen.');
      } catch {
        toast('Ungültige Preset-Datei');
      }
    });

    document.getElementById('cms-starter-reset')?.addEventListener('click', async () => {
      const newBrand = await nkPrompt('Gib den Namen der neuen Webseite / Marke ein:', 'Neue Marke', { title: 'Neue Starter-Webseite', confirmLabel: 'Übernehmen' });
      if (!newBrand) return;
      state.site.brand.name = newBrand;
      if (state.pagesDe.home?.hero) {
        state.pagesDe.home.hero.eyebrow = newBrand;
        state.pagesDe.home.hero.title = `Willkommen bei <span class="accent">${newBrand}</span>.`;
      }
      // Wichtig: Discord-Webhook für neue Webseiten zurücksetzen, damit nichts auf dem Gamet Studios Discord landet!
      state.systemSettings.discord_webhook_url = '';
      state.systemSettings.discord_role_id = '';
      state.systemSettings.site_url = '';
      try {
        await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'save_system_settings',
            csrf: state.csrf,
            systemSettings: state.systemSettings,
          }),
        });
      } catch {
        // wird beim nächsten Speichern ohnehin übernommen
      }
      markDirty();
      syncPreview();
      toast(`✓ Auf „${newBrand}“ umgestellt & Discord-Webhook zurückgesetzt!`);
    });
  }

  if (state.frameworkSubTab === 'ops') {
    if (!state.site.maintenance) state.site.maintenance = { enabled: false, message: '' };
    if (!Array.isArray(state.site.redirects)) state.site.redirects = [];
    const maint = state.site.maintenance;
    const redirects = state.site.redirects;
    const health = state.health || [];
    const snaps = state.snapshots || [];
    const logs = state.auditLog || [];

    const currentUiTheme = (document.documentElement.getAttribute('data-ui-theme') || state.systemSettings?.nordik_ui_theme || 'default') === 'nordic' ? 'nordic' : 'default';

    body.innerHTML = `
      ${state.hasControlHub ? `
        <div class="cms-upload-box" style="border-color:rgba(45,205,255,0.45);">
          <div style="font-size:12px; color:var(--fg-muted); margin-bottom:0.5rem;">
            <strong>${ci('shield', 14)} Nordik Control Hub</strong> — Alle verbundenen Webseiten ansehen, anpingen oder remote sperren/freigeben.
          </div>
          <a href="/control/" class="btn btn--primary btn--sm" style="width:100%; justify-content:center; text-decoration:none;">
            ${ci('shield', 14)} Control Hub öffnen (/control/)
          </a>
        </div>
      ` : ''}
      <details class="cms-acc" open>
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('sparkles', 14)} System-Oberfläche (Farbwelt)</span></summary>
        <div class="cms-acc__body">
          <p style="font-size:12px; color:var(--fg-muted); margin:0 0 0.65rem; line-height:1.5;">
            Wähle das Farbdesign für die Nordik-Oberfläche (gilt für Light &amp; Dark Mode im System — die öffentliche Webseite bleibt unberührt).
          </p>
          <div class="cms-grid-2">
            <button type="button" class="nordik-theme-card ${currentUiTheme === 'default' ? 'is-active' : ''}" data-nordik-ui-theme="default">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem;">
                <strong style="font-size:12.5px;">Studio Standard</strong>
                <span class="nordik-theme-swatches">
                  <span class="nordik-theme-swatch" style="background:#0a0a0b;"></span>
                  <span class="nordik-theme-swatch" style="background:#f6f6f8;"></span>
                  <span class="nordik-theme-swatch" style="background:#ba52ba;"></span>
                </span>
              </div>
              <span style="font-size:11px; color:var(--fg-muted); line-height:1.4;">Klassisches dunkles &amp; helles System-Design.</span>
            </button>
            <button type="button" class="nordik-theme-card ${currentUiTheme === 'nordic' ? 'is-active' : ''}" data-nordik-ui-theme="nordic">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem;">
                <strong style="font-size:12.5px;">Nordik-Farbwelt</strong>
                <span class="nordik-theme-swatches">
                  <span class="nordik-theme-swatch" style="background:#0b0e17;"></span>
                  <span class="nordik-theme-swatch" style="background:#f4f6fa;"></span>
                  <span class="nordik-theme-swatch" style="background:#1d1b47;"></span>
                  <span class="nordik-theme-swatch" style="background:#7db4ff;"></span>
                </span>
              </div>
              <span style="font-size:11px; color:var(--fg-muted); line-height:1.4;">Fjord Night (Dark) &amp; Oslo Snow mit Nordik-Blau (Light).</span>
            </button>
          </div>
        </div>
      </details>

      <details class="cms-acc" open>
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('wrench', 14)} Wartungsmodus</span></summary>
        <div class="cms-acc__body">
          <label style="display:flex; align-items:center; gap:0.5rem; font-size:12.5px; cursor:pointer; margin-bottom:0.6rem;">
            <input type="checkbox" id="cms-maint-enabled" ${maint.enabled ? 'checked' : ''} />
            <span><strong>Wartungsmodus aktivieren</strong> (Team sieht Seite weiter normal)</span>
          </label>
          <div class="cms-field">
            <label>Hinweis für Besucher</label>
            <textarea id="cms-maint-msg" rows="2" placeholder="Wir führen gerade Wartungsarbeiten durch...">${esc(maint.message || '')}</textarea>
          </div>
        </div>
      </details>

      <details class="cms-acc" open>
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('shield', 14)} System-Health-Check (${health.filter((h) => h.ok).length}/${health.length})</span></summary>
        <div class="cms-acc__body">
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${health.map((h) => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; font-size:12px; padding:0.35rem 0.5rem; border-radius:6px; background:var(--bg-card);">
                <span>${h.ok ? ci('check', 13) : ci('warning', 13)} <strong>${esc(h.label)}</strong></span>
                <span style="color:${h.ok ? 'var(--fg-muted)' : '#fbbf24'}; font-size:11px; text-align:right;">${esc(h.detail)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </details>

      <details class="cms-acc">
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('list', 14)} Audit-Log (${logs.length})</span></summary>
        <div class="cms-acc__body">
          <div style="display:flex; flex-direction:column; gap:0.35rem; max-height:240px; overflow:auto;">
            ${logs.length === 0 ? '<p style="font-size:12px; color:var(--fg-muted); margin:0;">Noch keine Einträge.</p>' : logs.map((l) => `
              <div style="font-size:11px; padding:0.35rem 0.5rem; border-radius:6px; background:var(--bg-card);">
                <div><strong>${esc(l.user_name)}</strong> (${esc(l.user_role)}) · <code>${esc(l.action)}</code></div>
                <div style="color:var(--fg-muted);">${esc(l.summary || '')} <span style="color:var(--fg-subtle);">· ${esc(String(l.created_at || '').slice(0, 19).replace('T', ' '))}</span></div>
              </div>
            `).join('')}
          </div>
        </div>
      </details>

      <details class="cms-acc">
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('shield', 14)} 2FA &amp; Aktive Sessions (${(state.activeSessions || []).length})</span></summary>
        <div class="cms-acc__body">
          <div style="padding:0.65rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-card); margin-bottom:0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
              <strong style="font-size:12.5px;">Authenticator-App (TOTP 2FA)</strong>
              <span style="font-size:11px; font-weight:700; color:${state.totpEnabled ? '#4ade80' : 'var(--fg-muted)'};">${state.totpEnabled ? 'Aktiv' : 'Aus'}</span>
            </div>
            ${(state.user?.auth_provider || 'local') !== 'local'
              ? `<p style="font-size:11.5px; color:var(--fg-muted); margin:0;">Du bist über Authentik SSO angemeldet — 2FA wird dort zentral verwaltet.</p>`
              : state.totpEnabled
                ? `<div style="display:flex; gap:0.4rem;">
                     <input type="password" id="cms-totp-dis-pw" placeholder="Passwort zur Bestätigung" style="flex:1; font-size:12px;" />
                     <button type="button" class="btn btn--secondary btn--sm" id="cms-totp-disable-btn" style="color:var(--danger);">2FA deaktivieren</button>
                   </div>`
                : `<button type="button" class="btn btn--primary btn--sm" id="cms-totp-setup-btn" style="width:100%; justify-content:center;">2FA einrichten (Authenticator-App)</button>
                   <div id="cms-totp-setup-box" style="display:none; margin-top:0.6rem; font-size:12px;">
                     <div style="color:var(--fg-muted); margin-bottom:0.35rem;">Secret in deiner App (Google/Apple Authenticator, 1Password) eintragen:</div>
                     <code id="cms-totp-secret-val" style="display:block; padding:0.4rem; background:var(--bg); border-radius:6px; margin-bottom:0.45rem; word-break:break-all;"></code>
                     <div style="display:flex; gap:0.4rem;">
                       <input type="text" id="cms-totp-verify-code" maxlength="6" inputmode="numeric" placeholder="6-stelliger Code" style="flex:1; font-size:12px;" />
                       <button type="button" class="btn btn--primary btn--sm" id="cms-totp-enable-btn">Aktivieren</button>
                     </div>
                   </div>`
            }
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
            <strong style="font-size:12px;">Eingeloggte Geräte</strong>
            <button type="button" class="btn btn--secondary btn--sm" id="cms-revoke-other-sessions">Alle anderen abmelden</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.35rem; max-height:220px; overflow:auto;">
            ${(state.activeSessions || []).map((ses) => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; font-size:11px; padding:0.4rem 0.55rem; border-radius:6px; background:var(--bg-card);">
                <div style="min-width:0;">
                  <div><strong>${esc(ses.userName || ses.userEmail)}</strong> ${ses.isCurrent ? '<span style="color:#4ade80; font-weight:700;">(Dieses Gerät)</span>' : ''}</div>
                  <div style="color:var(--fg-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">IP ${esc(ses.ip)} · ${esc(String(ses.lastSeen || '').slice(0, 19).replace('T', ' '))}</div>
                </div>
                ${ses.isCurrent ? '' : `<button type="button" class="btn btn--secondary btn--sm" data-revoke-session="${ses.id}" style="color:var(--danger);">Beenden</button>`}
              </div>
            `).join('')}
          </div>
        </div>
      </details>

      <details class="cms-acc">
        <summary><span style="display:inline-flex;align-items:center;gap:0.4rem;">${ci('warning', 14)} Error-Log (${(state.errorLogs || []).length})</span></summary>
        <div class="cms-acc__body">
          <div style="display:flex; justify-content:flex-end; margin-bottom:0.45rem;">
            <button type="button" class="btn btn--secondary btn--sm" id="cms-clear-errlogs-btn">Logs leeren</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.35rem; max-height:240px; overflow:auto;">
            ${(state.errorLogs || []).length === 0 ? '<p style="font-size:12px; color:var(--fg-muted); margin:0;">Keine Fehlermeldungen protokolliert.</p>' : (state.errorLogs || []).map((e) => `
              <div style="font-size:11px; padding:0.4rem 0.5rem; border-radius:6px; background:var(--bg-card); border-left:2px solid var(--danger);">
                <div><strong>${esc(e.source || 'cms')}</strong> · <span style="color:var(--fg-subtle);">${esc(String(e.created_at || '').slice(0, 19).replace('T', ' '))}</span></div>
                <div style="color:#fca5a5; word-break:break-word;">${esc(e.message || '')}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </details>
    `;

    document.getElementById('cms-totp-setup-btn')?.addEventListener('click', async () => {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'setup_totp', csrf: state.csrf }),
      });
      const d = await res.json();
      if (d.ok) {
        const box = document.getElementById('cms-totp-setup-box');
        const sec = document.getElementById('cms-totp-secret-val');
        if (box) box.style.display = 'block';
        if (sec) sec.textContent = d.secret;
      } else {
        toast('❌ ' + (d.error || '2FA Setup fehlgeschlagen'));
      }
    });

    body.querySelectorAll('[data-nordik-ui-theme]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const chosen = btn.getAttribute('data-nordik-ui-theme') === 'nordic' ? 'nordic' : 'default';
        applyNordikUiTheme(chosen);
        state.systemSettings = { ...(state.systemSettings || {}), nordik_ui_theme: chosen };
        body.querySelectorAll('[data-nordik-ui-theme]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-nordik-ui-theme') === chosen);
        });
        try {
          await fetch('/api/cms.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
            body: JSON.stringify({
              action: 'save_system_settings',
              csrf: state.csrf,
              systemSettings: { nordik_ui_theme: chosen },
            }),
          });
          toast(chosen === 'nordic' ? '✓ Nordik-Farbwelt (Fjord Night / Oslo Snow) aktiviert' : '✓ Studio Standard-Design aktiviert');
        } catch {
          toast('⚠ Lokal umgeschaltet, Speichern fehlgeschlagen');
        }
      });
    });

    document.getElementById('cms-totp-enable-btn')?.addEventListener('click', async () => {
      const code = (document.getElementById('cms-totp-verify-code')?.value || '').trim();
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'verify_enable_totp', csrf: state.csrf, code }),
      });
      const d = await res.json();
      if (d.ok) {
        state.totpEnabled = true;
        toast('✓ 2FA (Authenticator-App) aktiviert');
        renderFrameworkSidebar(sidebar);
      } else {
        toast('❌ ' + (d.error || 'Code ungültig'));
      }
    });

    document.getElementById('cms-totp-disable-btn')?.addEventListener('click', async () => {
      const password = document.getElementById('cms-totp-dis-pw')?.value || '';
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'disable_totp', csrf: state.csrf, password }),
      });
      const d = await res.json();
      if (d.ok) {
        state.totpEnabled = false;
        toast('✓ 2FA deaktiviert');
        renderFrameworkSidebar(sidebar);
      } else {
        toast('❌ ' + (d.error || 'Deaktivierung fehlgeschlagen'));
      }
    });

    document.getElementById('cms-revoke-other-sessions')?.addEventListener('click', async () => {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'revoke_session', csrf: state.csrf, id: 'others' }),
      });
      const d = await res.json();
      if (d.ok) {
        state.activeSessions = d.activeSessions || [];
        toast('✓ Alle anderen Geräte abgemeldet');
        renderFrameworkSidebar(sidebar);
      }
    });

    body.querySelectorAll('[data-revoke-session]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({ action: 'revoke_session', csrf: state.csrf, id: btn.getAttribute('data-revoke-session') }),
        });
        const d = await res.json();
        if (d.ok) {
          state.activeSessions = d.activeSessions || [];
          toast('✓ Session beendet');
          renderFrameworkSidebar(sidebar);
        }
      });
    });

    document.getElementById('cms-clear-errlogs-btn')?.addEventListener('click', async () => {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'clear_error_logs', csrf: state.csrf }),
      });
      const d = await res.json();
      if (d.ok) {
        state.errorLogs = [];
        renderFrameworkSidebar(sidebar);
        toast('✓ Error-Log geleert');
      }
    });

    document.getElementById('cms-maint-enabled')?.addEventListener('change', (e) => {
      state.site.maintenance.enabled = e.target.checked;
      markDirty();
    });
    document.getElementById('cms-maint-msg')?.addEventListener('input', (e) => {
      state.site.maintenance.message = e.target.value;
      markDirty();
    });
    body.querySelectorAll('[data-redir-from]').forEach((inp) => {
      inp.addEventListener('input', () => {
        redirects[Number(inp.getAttribute('data-redir-from'))].from = inp.value;
        markDirty();
      });
    });
    body.querySelectorAll('[data-redir-to]').forEach((inp) => {
      inp.addEventListener('input', () => {
        redirects[Number(inp.getAttribute('data-redir-to'))].to = inp.value;
        markDirty();
      });
    });
    body.querySelectorAll('[data-del-redir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        redirects.splice(Number(btn.getAttribute('data-del-redir')), 1);
        markDirty();
        renderFrameworkSidebar(sidebar);
      });
    });
    document.getElementById('cms-add-redir')?.addEventListener('click', () => {
      redirects.push({ from: '', to: '' });
      markDirty();
      renderFrameworkSidebar(sidebar);
    });
    body.querySelectorAll('[data-restore-snap]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-restore-snap');
        if (!(await nkConfirm(`Wirklich auf Snapshot ${id} zurückrollen? Der aktuelle Stand wird vorher automatisch gesichert.`, { title: 'Snapshot wiederherstellen', confirmLabel: 'Wiederherstellen' }))) return;
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({ action: 'restore_snapshot', csrf: state.csrf, id }),
        });
        const data = await res.json();
        if (data.ok) {
          toast('✓ Snapshot wiederhergestellt! Lade Daten neu...');
          await loadAll();
        } else {
          toast('Fehler: ' + (data.error || 'Rollback fehlgeschlagen'));
        }
      });
    });
  }
}

/* ==========================================================================
   TAB 6: MEDIEN (Sortiert nach Ordnern)
   ========================================================================== */
function renderMediaSidebar(sidebar) {
  const FOLDER_DEFS = [
    { key: 'backgrounds', label: 'Hintergründe' },
    { key: 'icons', label: 'Logos & Icons' },
    { key: 'projects', label: 'Projekte' },
    { key: 'members', label: 'Mitglieder' },
    { key: 'journal', label: 'Journal' },
    { key: 'og', label: 'OG / Social-Vorschau' },
  ];

  const activeFilter = state.mediaFolderFilter || 'all';
  const viewMode = state.mediaViewMode || 'grid';
  const query = (state.mediaSearch || '').trim().toLowerCase();
  const onlyUnused = Boolean(state.mediaOnlyUnused);
  const unusedSet = new Set(state.unusedImages || []);

  const filteredItems = (state.images || []).filter((img) => {
    if (activeFilter !== 'all' && img.folder !== activeFilter) return false;
    if (onlyUnused && !unusedSet.has(img.url)) return false;
    if (query && !`${img.name} ${img.url} ${img.folder}`.toLowerCase().includes(query)) return false;
    return true;
  });

  const isVid = (img) => img.type === 'video' || /\.(mp4|webm|mov)$/i.test(img.url);
  const trashItems = state.mediaTrash || [];
  const mediaMeta = state.mediaMeta || {};
  const todayStr = new Date().toISOString().slice(0, 10);
  const in14DaysStr = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const getLicBadge = (url) => {
    const m = mediaMeta[url];
    if (!m) return '';
    if (m.expiresAt) {
      if (m.expiresAt < todayStr) return `<span style="color:#f87171; font-size:10.5px; font-weight:700;">Lizenz abgelaufen</span>`;
      if (m.expiresAt <= in14DaysStr) return `<span style="color:#fbbf24; font-size:10.5px; font-weight:700;">Läuft bald ab</span>`;
    }
    if (m.license || m.author) return `<span style="color:var(--fg-muted); font-size:10.5px;">${esc(m.license || m.author)}</span>`;
    return '';
  };

  const renderMediaCard = (img) => `
    <div class="cms-acc" draggable="true" data-drag-media="${esc(img.url)}" data-drag-folder="${esc(img.folder)}" style="padding:0.55rem; display:flex; flex-direction:column; gap:0.45rem; min-width:0; overflow:hidden; cursor:grab; ${unusedSet.has(img.url) ? 'border-color:rgba(245,158,11,0.45);' : ''}">
      ${isVid(img)
        ? `<video src="${esc(img.url)}" muted loop playsinline preload="metadata" onmouseenter="this.play().catch(()=>{})" onmouseleave="this.pause()" style="width:100%; height:130px; object-fit:cover; border-radius:6px; background:var(--bg-elev-2); display:block;"></video>`
        : `<img src="${esc(img.url)}" alt="${esc(img.name)}" style="width:100%; height:130px; object-fit:cover; border-radius:6px; background:var(--bg-elev-2); display:block;" loading="lazy" decoding="async" />`
      }
      <div style="font-size:12px; font-weight:600; color:var(--fg); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${esc(img.name)}">${esc(img.name)}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:10.5px; color:var(--fg-subtle); gap:0.35rem; flex-wrap:wrap;">
        <span>${esc(img.folder)}</span>
        ${getLicBadge(img.url)}
        ${unusedSet.has(img.url)
          ? `<span style="color:#fbbf24; display:inline-flex; align-items:center; gap:0.2rem;">${ci('warning', 11)} Ungenutzt</span>`
          : `<span style="color:#4ade80;">Aktiv</span>`}
      </div>
      <div style="display:flex; gap:0.3rem; min-width:0;">
        <button type="button" class="btn btn--secondary btn--sm" data-copy-img="${esc(img.url)}" title="Pfad kopieren" style="flex:1; min-width:0; font-size:11px; padding:0.32rem 0.4rem;">${ci('copy', 12)} Pfad</button>
        <button type="button" class="btn btn--secondary btn--sm" data-license-img="${esc(img.url)}" title="Copyright &amp; Lizenz-Ablauf bearbeiten" style="flex-shrink:0; font-size:11px; padding:0.32rem 0.45rem;">${ci('shield', 12)}</button>
        <button type="button" class="btn btn--secondary btn--sm" data-del-img="${esc(img.url)}" data-del-img-name="${esc(img.name)}" title="In Papierkorb verschieben (30 Tage)" style="flex-shrink:0; font-size:11px; padding:0.32rem 0.5rem; color:var(--danger);">${ci('trash', 12)}</button>
      </div>
    </div>
  `;

  const renderMediaRow = (img) => `
    <div class="cms-media-list-row" draggable="true" data-drag-media="${esc(img.url)}" data-drag-folder="${esc(img.folder)}" style="cursor:grab;">
      ${img.isVideo || isVid(img)
        ? `<video src="${esc(img.url)}" muted style="width:40px; height:40px; object-fit:cover; border-radius:6px; background:#000;"></video>`
        : `<img src="${esc(img.url)}" alt="${esc(img.name)}" loading="lazy" style="width:40px; height:40px; object-fit:cover; border-radius:6px; background:#0a0a0c;" />`}
      <div style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600; color:var(--fg);">${esc(img.name)} ${getLicBadge(img.url)}</div>
      <div style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-family:var(--font-mono); font-size:11px; color:var(--fg-muted);">${esc(img.url)}</div>
      <div>${unusedSet.has(img.url)
        ? `<span style="color:#fbbf24; font-size:11px; display:inline-flex; align-items:center; gap:0.2rem;">${ci('warning', 12)} Ungenutzt</span>`
        : `<span style="color:#4ade80; font-size:11px; display:inline-flex; align-items:center; gap:0.2rem;">${ci('check', 12)} Aktiv</span>`}</div>
      <div style="display:flex; justify-content:flex-end; gap:0.3rem;">
        <button type="button" class="btn btn--secondary btn--sm" data-copy-img="${esc(img.url)}" style="font-size:11px; padding:0.28rem 0.55rem;">${ci('copy', 12)} Pfad</button>
        <button type="button" class="btn btn--secondary btn--sm" data-license-img="${esc(img.url)}" title="Lizenz &amp; Copyright" style="font-size:11px; padding:0.28rem 0.45rem;">${ci('shield', 12)}</button>
        <button type="button" class="btn btn--secondary btn--sm" data-del-img="${esc(img.url)}" data-del-img-name="${esc(img.name)}" title="In Papierkorb verschieben" style="font-size:11px; padding:0.28rem 0.45rem; color:var(--danger);">${ci('trash', 12)}</button>
      </div>
    </div>
  `;

  const visibleFolders = activeFilter === 'all' ? FOLDER_DEFS : FOLDER_DEFS.filter((f) => f.key === activeFilter);
  const renderFolderListView = () => {
    const groups = visibleFolders.map((f) => {
      const items = filteredItems.filter((img) => img.folder === f.key);
      return `
        <details class="cms-acc cms-media-drop-zone" data-drop-folder="${esc(f.key)}" open style="margin-bottom:0.65rem;">
          <summary style="cursor:pointer;">
            <span style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:600;">
              ${ci('folder', 15)} ${esc(f.label)}
              <span style="font-family:var(--font-mono); font-size:11px; color:var(--fg-subtle); font-weight:400;">/${esc(f.key === 'icons' ? 'assets/icons' : 'assets/images/' + f.key)}/</span>
            </span>
            <span style="font-size:11.5px; color:var(--fg-subtle);">${items.length} Dateien · Drag &amp; Drop hierher</span>
          </summary>
          <div class="cms-acc__body" style="padding-top:0.5rem;">
            ${items.length === 0
              ? `<div style="padding:0.9rem; text-align:center; font-size:12px; color:var(--fg-muted); border:1px dashed var(--border); border-radius:8px;">Ordner ist leer — Dateien vom Desktop oder aus anderen Ordnern hierher ziehen.</div>`
              : `<div class="cms-media-list">${items.map(renderMediaRow).join('')}</div>`
            }
          </div>
        </details>
      `;
    }).join('');
    return groups;
  };

  sidebar.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.85rem; padding-bottom:0.85rem; border-bottom:1px solid var(--border);">
      <div>
        <div class="cms-pane-title" style="display:flex; align-items:center; gap:0.45rem;">${ci('image', 18)} Medien-Dateimanager</div>
        <div style="font-size:12px; color:var(--fg-muted);">${state.images.length} Dateien gesamt${unusedSet.size ? ` · ${unusedSet.size} ungenutzt` : ''} · Dateien zum Hochladen oder Verschieben einfach auf einen Ordner ziehen</div>
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;">
        <input type="search" id="cms-media-search" value="${esc(state.mediaSearch || '')}" placeholder="Datei suchen…" style="padding:0.42rem 0.75rem; font-size:12.5px; width:210px;" />
        <button type="button" id="cms-media-unused-toggle" class="btn btn--secondary btn--sm" style="${onlyUnused ? 'border-color:#fbbf24; color:#fbbf24;' : ''}">
          ${ci('warning', 13)} Nur ungenutzte (${unusedSet.size})
        </button>
        <div class="cms-nav-pills">
          <button type="button" class="cms-tab ${viewMode === 'list' ? 'is-active' : ''}" data-media-view="list" style="padding:0.28rem 0.65rem; font-size:12px;">${ci('list', 13)} Ordner &amp; Liste</button>
          <button type="button" class="cms-tab ${viewMode === 'grid' ? 'is-active' : ''}" data-media-view="grid" style="padding:0.28rem 0.65rem; font-size:12px;">${ci('grid', 13)} Galerie</button>
        </div>
      </div>
    </div>

    <div class="cms-media-shell">
      <div style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="cms-media-tree">
          <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.06em; color:var(--fg-subtle); padding:0.25rem 0.5rem;">Ordnerstruktur</div>
          <button type="button" class="cms-media-tree-btn ${activeFilter === 'all' ? 'is-active' : ''}" data-media-folder-pick="all">
            <span style="display:inline-flex; align-items:center; gap:0.4rem;">${ci('folder', 14)} Alle Ordner</span>
            <span style="font-size:11px; opacity:0.75;">${state.images.length}</span>
          </button>
          ${FOLDER_DEFS.map((f) => {
            const cnt = state.images.filter((img) => img.folder === f.key).length;
            return `
              <button type="button" class="cms-media-tree-btn ${activeFilter === f.key ? 'is-active' : ''}" data-media-folder-pick="${esc(f.key)}" data-drop-folder="${esc(f.key)}">
                <span style="display:inline-flex; align-items:center; gap:0.4rem;">${ci('folder', 14)} ${esc(f.label)}</span>
                <span style="font-size:11px; opacity:0.75;">${cnt}</span>
              </button>
            `;
          }).join('')}
          <button type="button" class="cms-media-tree-btn ${activeFilter === 'trash' ? 'is-active' : ''}" data-media-folder-pick="trash" style="margin-top:0.25rem; border-top:1px solid var(--border); padding-top:0.55rem;">
            <span style="display:inline-flex; align-items:center; gap:0.4rem; color:var(--danger);">${ci('trash', 14)} Papierkorb (30T)</span>
            <span style="font-size:11px; opacity:0.75;">${trashItems.length}</span>
          </button>
        </div>

        <form id="cms-upload-form" class="cms-upload-box" style="padding:0.85rem;">
          <div style="font-size:12.5px; font-weight:600; color:var(--fg); display:flex; align-items:center; gap:0.35rem;">${ci('upload', 14)} Neue Datei hochladen</div>
          <div style="font-size:11px; color:var(--fg-muted); line-height:1.45;">
            Bilder werden automatisch auf max. 1920px skaliert &amp; als <strong>.webp</strong> optimiert.
          </div>
          <select name="folder" id="cms-media-folder" style="font-size:12px;">
            ${FOLDER_DEFS.map((f) => `<option value="${esc(f.key)}" ${(activeFilter !== 'all' ? activeFilter : 'backgrounds') === f.key ? 'selected' : ''}>${esc(f.label)}</option>`).join('')}
          </select>
          <input type="file" id="cms-media-file" name="file" accept=".jpg,.jpeg,.png,.webp,.gif,.svg,.mp4,.webm,.mov" required style="font-size:11.5px;" />
          <button type="submit" class="btn btn--primary btn--sm" id="cms-media-submit" style="width:100%; justify-content:center;">
            ${ci('upload', 13)} Hochladen
          </button>
        </form>
      </div>

      <div>
        ${activeFilter === 'trash'
          ? `<div class="cms-upload-box" style="padding:1rem;">
               <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                 <div>
                   <div style="font-weight:700; font-size:14px;">Medien-Papierkorb (30 Tage Wiederherstellung)</div>
                   <div style="font-size:12px; color:var(--fg-muted);">Dateien werden nach 30 Tagen automatisch endgültig gelöscht.</div>
                 </div>
                 ${trashItems.length ? `<button type="button" class="btn btn--secondary btn--sm" id="cms-purge-all-trash" style="color:var(--danger);">Papierkorb leeren</button>` : ''}
               </div>
               ${trashItems.length === 0
                 ? `<div style="padding:2rem; text-align:center; color:var(--fg-muted); font-size:12.5px;">Der Papierkorb ist leer.</div>`
                 : `<div style="display:flex; flex-direction:column; gap:0.45rem;">
                      ${trashItems.map((t) => `
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.55rem 0.75rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-card);">
                          <div style="min-width:0;">
                            <div style="font-weight:600; font-size:12.5px;">${esc(t.name)}</div>
                            <div style="font-size:11px; color:var(--fg-muted); font-family:var(--font-mono);">${esc(t.url)} · gelöscht am ${esc(String(t.trashedAt || '').slice(0, 10))}</div>
                          </div>
                          <div style="display:flex; gap:0.35rem; flex-shrink:0;">
                            <button type="button" class="btn btn--primary btn--sm" data-restore-trash="${esc(t.id)}">Wiederherstellen</button>
                            <button type="button" class="btn btn--secondary btn--sm" data-purge-trash="${esc(t.id)}" style="color:var(--danger);">Endgültig</button>
                          </div>
                        </div>
                      `).join('')}
                    </div>`}
             </div>`
          : (viewMode === 'list'
              ? renderFolderListView()
              : (filteredItems.length === 0
                  ? `<div class="cms-upload-box" style="text-align:center; padding:2.5rem 1rem; color:var(--fg-muted);">Keine Dateien in dieser Ansicht gefunden.</div>`
                  : `<div class="cms-media-gallery">${filteredItems.map(renderMediaCard).join('')}</div>`))
        }
      </div>
    </div>
  `;

  // Drag & Drop für Dateien (sowohl Desktop-Upload als auch internes Verschieben zwischen Ordnern)
  sidebar.querySelectorAll('[data-drag-media]').forEach((el) => {
    el.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('application/x-gs-media', JSON.stringify({
        url: el.getAttribute('data-drag-media'),
        folder: el.getAttribute('data-drag-folder'),
      }));
    });
  });

  sidebar.querySelectorAll('[data-drop-folder]').forEach((zone) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('is-drop-target');
    });
    zone.addEventListener('dragleave', () => {
      zone.classList.remove('is-drop-target');
    });
    zone.addEventListener('drop', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('is-drop-target');
      const targetFolder = zone.getAttribute('data-drop-folder');
      if (!targetFolder) return;

      const internalRaw = e.dataTransfer?.getData('application/x-gs-media');
      if (internalRaw) {
        try {
          const item = JSON.parse(internalRaw);
          if (!item?.url || item.folder === targetFolder) return;
          toast(`Verschiebe in „${targetFolder}“…`);
          const res = await fetch('/api/cms.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
            body: JSON.stringify({ action: 'move_media', csrf: state.csrf, url: item.url, targetFolder }),
          });
          const data = await parseJsonResponse(res);
          if (data.ok) {
            state.images = data.images || [];
            state.unusedImages = data.unusedImages || [];
            toast(`✓ Verschoben nach ${targetFolder}`);
            renderMediaSidebar(sidebar);
          } else {
            toast('Fehler: ' + (data.error || 'Konnte nicht verschoben werden'));
          }
        } catch (err) {
          toast('Fehler: ' + err.message);
        }
        return;
      }

      const files = Array.from(e.dataTransfer?.files || []);
      if (files.length) {
        try {
          for (let i = 0; i < files.length; i++) {
            toast(`Lade ${i + 1}/${files.length} nach „${targetFolder}“ hoch…`);
            const data = await uploadMediaFile(files[i], targetFolder);
            state.images = data.images || [];
            state.unusedImages = data.unusedImages || [];
          }
          toast(`✓ ${files.length} Datei(en) in ${targetFolder} hochgeladen`);
          renderMediaSidebar(sidebar);
        } catch (err) {
          toast('Fehler: ' + err.message);
        }
      }
    });
  });

  sidebar.querySelectorAll('[data-media-folder-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mediaFolderFilter = btn.getAttribute('data-media-folder-pick') || 'all';
      renderMediaSidebar(sidebar);
    });
  });

  sidebar.querySelectorAll('[data-media-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mediaViewMode = btn.getAttribute('data-media-view') || 'grid';
      renderMediaSidebar(sidebar);
    });
  });

  document.getElementById('cms-media-unused-toggle')?.addEventListener('click', () => {
    state.mediaOnlyUnused = !state.mediaOnlyUnused;
    renderMediaSidebar(sidebar);
  });

  document.getElementById('cms-media-search')?.addEventListener('input', (e) => {
    state.mediaSearch = e.target.value;
    renderMediaSidebar(sidebar);
    const inp = document.getElementById('cms-media-search');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });

  const doMediaUpload = async () => {
    const fileInput = document.getElementById('cms-media-file');
    const folderSel = document.getElementById('cms-media-folder');
    const subBtn = document.getElementById('cms-media-submit');
    const file = fileInput?.files?.[0];
    if (!file) {
      toast('Bitte zuerst eine Datei auswählen.');
      return;
    }
    try {
      const data = await uploadMediaFile(file, folderSel?.value || 'backgrounds', (pct) => {
        if (subBtn) subBtn.textContent = `Lädt hoch (${pct}%)…`;
      });
      state.images = data.images || [];
      toast('✓ Datei hochgeladen: ' + data.uploaded);
      renderSidebar();
    } catch (err) {
      if (subBtn) subBtn.innerHTML = `${ci('upload', 13)} Hochladen`;
      toast('Fehler: ' + err.message);
    }
  };

  document.getElementById('cms-upload-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    doMediaUpload();
  });

  document.getElementById('cms-media-file')?.addEventListener('change', () => {
    doMediaUpload();
  });

  sidebar.querySelectorAll('[data-copy-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.getAttribute('data-copy-img') || '');
      toast('✓ Pfad kopiert');
    });
  });

  sidebar.querySelectorAll('[data-del-img]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-del-img') || '';
      const name = btn.getAttribute('data-del-img-name') || url;
      if (!(await nkConfirm(`Medium „${name}“ in den Papierkorb verschieben? Es bleibt dort 30 Tage wiederherstellbar.`, { title: 'In Papierkorb verschieben', confirmLabel: 'Verschieben', danger: true }))) return;
      try {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'delete_media',
            csrf: state.csrf,
            url,
          }),
        });
        const data = await res.json();
        if (!data.ok) {
          throw new Error(data.error || 'Löschen fehlgeschlagen');
        }
        state.images = data.images || [];
        state.mediaTrash = data.mediaTrash || [];
        toast('✓ In Papierkorb verschoben (30 Tage): ' + name);
        renderSidebar();
      } catch (err) {
        toast('Fehler: ' + err.message);
      }
    });
  });

  sidebar.querySelectorAll('[data-restore-trash]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-restore-trash') || '';
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'restore_media', csrf: state.csrf, id }),
      });
      const data = await res.json();
      if (data.ok) {
        state.images = data.images || [];
        state.mediaTrash = data.mediaTrash || [];
        toast('✓ Datei wiederhergestellt');
        renderSidebar();
      } else {
        toast('Fehler: ' + (data.error || 'Wiederherstellung fehlgeschlagen'));
      }
    });
  });

  sidebar.querySelectorAll('[data-purge-trash]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-purge-trash') || '';
      if (!(await nkConfirm('Diese Datei endgültig vom Server löschen?', { title: 'Endgültig löschen', confirmLabel: 'Endgültig löschen', danger: true }))) return;
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'purge_media', csrf: state.csrf, id }),
      });
      const data = await res.json();
      if (data.ok) {
        state.mediaTrash = data.mediaTrash || [];
        toast('✓ Endgültig gelöscht');
        renderSidebar();
      }
    });
  });

  document.getElementById('cms-purge-all-trash')?.addEventListener('click', async () => {
    if (!(await nkConfirm('Gesamten Papierkorb unwiderruflich leeren?', { title: 'Papierkorb leeren', confirmLabel: 'Alle löschen', danger: true }))) return;
    const res = await fetch('/api/cms.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
      body: JSON.stringify({ action: 'purge_media', csrf: state.csrf, id: 'all' }),
    });
    const data = await res.json();
    if (data.ok) {
      state.mediaTrash = [];
      toast('✓ Papierkorb geleert');
      renderSidebar();
    }
  });

  sidebar.querySelectorAll('[data-license-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-license-img') || '';
      const cur = (state.mediaMeta || {})[url] || {};
      document.getElementById('cms-lic-modal')?.remove();
      const modal = document.createElement('div');
      modal.id = 'cms-lic-modal';
      modal.className = 'cms-modal';
      modal.innerHTML = `
        <div class="cms-modal__backdrop"></div>
        <div class="cms-modal__card" style="width:min(440px, 94vw); padding:1.25rem;">
          <div class="cms-modal__head" style="margin-bottom:0.85rem;">
            <h3 style="margin:0; font-size:16px;">Lizenz &amp; Copyright</h3>
            <button type="button" class="cms-modal__close" id="cms-lic-close">✕</button>
          </div>
          <div style="font-size:11px; color:var(--fg-muted); font-family:var(--font-mono); margin-bottom:0.85rem; word-break:break-all;">${esc(url)}</div>
          <div class="cms-field" style="margin-bottom:0.65rem;">
            <label>Alt-Text (Barrierefreiheit &amp; SEO — automatisch von Gemini ergänzt)</label>
            <input type="text" id="cms-lic-alt" value="${esc(cur.alt || '')}" placeholder="Kurze sachliche Bildbeschreibung..." />
          </div>
          <div class="cms-field" style="margin-bottom:0.65rem;">
            <label>Rechteinhaber / Urheber</label>
            <input type="text" id="cms-lic-author" value="${esc(cur.author || '')}" placeholder="z. B. Gamet Studios / Unsplash" />
          </div>
          <div class="cms-field" style="margin-bottom:0.65rem;">
            <label>Lizenztyp</label>
            <input type="text" id="cms-lic-type" value="${esc(cur.license || '')}" placeholder="z. B. Eigenproduktion, CC-BY 4.0, Stock" />
          </div>
          <div class="cms-field" style="margin-bottom:1rem;">
            <label>Ablaufdatum (optional)</label>
            <input type="date" id="cms-lic-exp" value="${esc(cur.expiresAt || '')}" />
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.45rem;">
            <button type="button" class="btn btn--secondary btn--sm" id="cms-lic-cancel">Abbrechen</button>
            <button type="button" class="btn btn--primary btn--sm" id="cms-lic-save">Speichern</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      const close = () => modal.remove();
      document.getElementById('cms-lic-close')?.addEventListener('click', close);
      document.getElementById('cms-lic-cancel')?.addEventListener('click', close);
      modal.querySelector('.cms-modal__backdrop')?.addEventListener('click', close);
      document.getElementById('cms-lic-save')?.addEventListener('click', async () => {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'save_media_meta',
            csrf: state.csrf,
            url,
            alt: document.getElementById('cms-lic-alt')?.value || '',
            author: document.getElementById('cms-lic-author')?.value || '',
            license: document.getElementById('cms-lic-type')?.value || '',
            expiresAt: document.getElementById('cms-lic-exp')?.value || '',
          }),
        });
        const data = await res.json();
        if (data.ok) {
          state.mediaMeta = data.mediaMeta || {};
          toast('✓ Lizenz-Metadaten gespeichert');
          close();
          renderSidebar();
        } else {
          toast('❌ ' + (data?.error || 'Speichern fehlgeschlagen'));
        }
      });
    });
  });
}

function placeBlockBesideSection(targetSecId, pos, blockDataDe, blockDataEn = null) {
  const pKey = state.selectedPageKey;
  const sections = state.layout?.pages?.[pKey]?.sections || [];
  const idx = sections.findIndex((s) => s.id === targetSecId);
  if (idx === -1) return false;
  const targetSec = sections[idx];
  if (targetSec.component !== 'gs-custom-block') return false;

  const insertAtStart = pos === 'left';
  const pairs = [
    [state.pagesDe, blockDataDe],
    [state.pagesEn, blockDataEn || blockDataDe],
  ];
  for (const [langObj, newData] of pairs) {
    if (!langObj[pKey]) langObj[pKey] = {};
    const cur = langObj[pKey][targetSec.key];
    const clonedNew = JSON.parse(JSON.stringify(newData));
    if (cur?.blockType === 'layout') {
      if (!Array.isArray(cur.items)) cur.items = [];
      if (insertAtStart) cur.items.unshift(clonedNew);
      else cur.items.push(clonedNew);
      if (!cur.columns) cur.columns = 'auto';
    } else {
      const existing = cur ? JSON.parse(JSON.stringify(cur)) : defaultBlockData('text');
      langObj[pKey][targetSec.key] = {
        blockType: 'layout',
        eyebrow: '',
        title: '',
        columns: 'auto',
        gap: 'md',
        items: insertAtStart ? [clonedNew, existing] : [existing, clonedNew],
      };
    }
  }
  state.tab = 'pages';
  state.editingSecIdx = idx;
  state.secSubTab = 'content';
  markDirty();
  renderSidebar();
  syncPreview(targetSec.id);
  return true;
}

// Klick in der Live-Vorschau öffnet sofort den passenden Abschnitt-Editor
window.addEventListener('message', (event) => {
  const msg = event.data;
  if (!msg) return;
  if (msg.type === 'GS_PREVIEW_SECTION_CLICK' && msg.secId) {
    const sections = state.layout?.pages?.[state.selectedPageKey]?.sections || [];
    const idx = sections.findIndex((s) => s.id === msg.secId);
    if (idx !== -1) {
      state.tab = 'pages';
      state.editingSecIdx = idx;
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'pages'));
      renderSidebar();
    }
  }
  if (msg.type === 'GS_PREVIEW_INLINE_EDIT' && msg.secId && msg.field) {
    const pKey = state.selectedPageKey;
    const sections = state.layout?.pages?.[pKey]?.sections || [];
    const sec = sections.find((s) => s.id === msg.secId);
    if (sec) {
      const langStore = state.lang === 'en' ? state.pagesEn : state.pagesDe;
      const compMap = {
        'gs-hero': 'hero',
        'gs-text-block': 'text',
        'gs-cta': 'cta',
        'gs-feature-cards': 'features',
        'gs-projects-grid': 'projects',
        'gs-team-grid': 'team',
      };
      let target = null;
      if (sec.component === 'gs-custom-block') {
        target = langStore?.[pKey]?.[sec.key];
        if (target && msg.itemIdx !== null && msg.itemIdx !== undefined && Array.isArray(target.items)) {
          target = target.items[msg.itemIdx];
        }
      } else {
        const subKey = compMap[sec.component];
        if (subKey) {
          target = langStore?.[sec.key]?.[subKey] || langStore?.[pKey]?.[subKey];
          if ((sec.component === 'gs-projects-grid' || sec.component === 'gs-team-grid') && target?.head) {
            target = target.head;
          }
        }
      }
      if (target && typeof target === 'object') {
        if ((msg.field === 'itemTitle' || msg.field === 'itemBody') && msg.rowIdx !== null && msg.rowIdx >= 0 && Array.isArray(target.items) && target.items[msg.rowIdx]) {
          target.items[msg.rowIdx][msg.field === 'itemTitle' ? 'title' : 'body'] = msg.value;
        } else if ((msg.field === 'metaValue' || msg.field === 'metaLabel') && msg.metaIdx !== null && msg.metaIdx >= 0 && Array.isArray(target.meta) && target.meta[msg.metaIdx]) {
          target.meta[msg.metaIdx][msg.field === 'metaValue' ? 'value' : 'label'] = msg.value;
        } else if (msg.field === 'ctaLabel' && msg.btnIdx !== null && msg.btnIdx >= 0 && Array.isArray(target.ctas) && target.ctas[msg.btnIdx]) {
          target.ctas[msg.btnIdx].label = msg.value;
        } else if (msg.field === 'cbBtnLabel' && msg.btnIdx !== null && msg.btnIdx >= 0 && Array.isArray(target.buttons) && target.buttons[msg.btnIdx]) {
          target.buttons[msg.btnIdx].label = msg.value;
        } else if (msg.field === 'headCtaLabel') {
          target.ctaLabel = msg.value;
        } else {
          target[msg.field] = msg.value;
        }
        markDirty();
      }
    }
  }
  if (msg.type === 'GS_PREVIEW_RESIZE_BLOCK' && msg.secId) {
    const pKey = state.selectedPageKey;
    const sections = state.layout?.pages?.[pKey]?.sections || [];
    const sec = sections.find((s) => s.id === msg.secId);
    if (sec) {
      if (sec.component === 'gs-custom-block') {
        for (const langStore of [state.pagesDe, state.pagesEn]) {
          const block = langStore?.[pKey]?.[sec.key];
          if (!block) continue;
          if (msg.itemIdx !== null && msg.itemIdx !== undefined && Array.isArray(block.items) && block.items[msg.itemIdx]) {
            block.items[msg.itemIdx].maxWidthPct = msg.maxWidthPct;
            if (msg.colSpan) block.items[msg.itemIdx].colSpan = msg.colSpan;
          } else {
            block.maxWidthPct = msg.maxWidthPct;
          }
        }
      } else {
        sec.maxWidthPct = msg.maxWidthPct;
      }
      markDirty();
      syncPreview(msg.secId);
    }
  }
  if (msg.type === 'GS_PREVIEW_REORDER_SECTION' && msg.sourceSecId && msg.targetSecId) {
    const pKey = state.selectedPageKey;
    const sections = state.layout?.pages?.[pKey]?.sections || [];
    const fromIdx = sections.findIndex((s) => s.id === msg.sourceSecId);
    const toIdx = sections.findIndex((s) => s.id === msg.targetSecId);
    if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
      const srcSec = sections[fromIdx];
      const tgtSec = sections[toIdx];
      if ((msg.pos === 'left' || msg.pos === 'right') && srcSec.component === 'gs-custom-block' && tgtSec.component === 'gs-custom-block') {
        const srcDe = state.pagesDe?.[pKey]?.[srcSec.key];
        const srcEn = state.pagesEn?.[pKey]?.[srcSec.key];
        if (srcDe && srcDe.blockType !== 'layout') {
          sections.splice(fromIdx, 1);
          placeBlockBesideSection(msg.targetSecId, msg.pos, srcDe, srcEn || srcDe);
          return;
        }
      }
      const [moved] = sections.splice(fromIdx, 1);
      const newTo = sections.findIndex((s) => s.id === msg.targetSecId);
      const insertAt = msg.pos === 'after' ? newTo + 1 : newTo;
      sections.splice(insertAt, 0, moved);
      state.tab = 'pages';
      state.editingSecIdx = insertAt;
      markDirty();
      renderSidebar();
      syncPreview(moved.id);
    }
  }
  if (msg.type === 'GS_PREVIEW_INSERT_BLOCK' && msg.block) {
    const sections = state.layout?.pages?.[state.selectedPageKey]?.sections || [];
    if ((msg.pos === 'left' || msg.pos === 'right') && msg.targetSecId) {
      const bType = msg.block.blockType || 'text';
      if (bType !== 'layout' && placeBlockBesideSection(msg.targetSecId, msg.pos, defaultBlockData(bType))) {
        return;
      }
    }
    const toIdx = sections.findIndex((s) => s.id === msg.targetSecId);
    const insertAt = toIdx === -1 ? sections.length : (msg.pos === 'after' ? toIdx + 1 : toIdx);
    insertBuilderBlock(msg.block, insertAt);
  }
  if (msg.type === 'GS_PREVIEW_INSERT_INTO_LAYOUT' && msg.targetSecId && msg.block) {
    const pKey = state.selectedPageKey;
    const sections = state.layout?.pages?.[pKey]?.sections || [];
    const idx = sections.findIndex((s) => s.id === msg.targetSecId);
    if (idx !== -1) {
      const sec = sections[idx];
      const bType = msg.block.blockType || 'text';
      if (bType !== 'layout' && sec.component === 'gs-custom-block') {
        const seed = defaultBlockData(bType);
        for (const langObj of [state.pagesDe, state.pagesEn]) {
          if (langObj?.[pKey]?.[sec.key]?.blockType === 'layout') {
            if (!Array.isArray(langObj[pKey][sec.key].items)) langObj[pKey][sec.key].items = [];
            langObj[pKey][sec.key].items.push(JSON.parse(JSON.stringify(seed)));
          }
        }
        state.tab = 'pages';
        state.editingSecIdx = idx;
        state.secSubTab = 'content';
        markDirty();
        renderSidebar();
        syncPreview(sec.id);
      }
    }
  }
  if (msg.type === 'GS_PREVIEW_SECTION_ACTION' && msg.secId && msg.act) {
    const pKey = state.selectedPageKey;
    const sections = state.layout?.pages?.[pKey]?.sections || [];
    const idx = sections.findIndex((s) => s.id === msg.secId);
    if (idx === -1) return;
    if (msg.act === 'up' && idx > 0) {
      [sections[idx - 1], sections[idx]] = [sections[idx], sections[idx - 1]];
      state.editingSecIdx = idx - 1;
      markDirty();
      renderSidebar();
      syncPreview(sections[idx - 1].id);
    } else if (msg.act === 'down' && idx < sections.length - 1) {
      [sections[idx + 1], sections[idx]] = [sections[idx], sections[idx + 1]];
      state.editingSecIdx = idx + 1;
      markDirty();
      renderSidebar();
      syncPreview(sections[idx + 1].id);
    } else if (msg.act === 'dup') {
      const clone = JSON.parse(JSON.stringify(sections[idx]));
      const uid = Date.now().toString(36);
      clone.id = `${pKey}-${uid}`;
      if (clone.component === 'gs-custom-block') {
        const oldKey = clone.key;
        const newKey = `cb_${uid}`;
        clone.key = newKey;
        for (const langObj of [state.pagesDe, state.pagesEn]) {
          if (langObj?.[pKey]?.[oldKey]) {
            langObj[pKey][newKey] = JSON.parse(JSON.stringify(langObj[pKey][oldKey]));
          }
        }
      }
      sections.splice(idx + 1, 0, clone);
      state.editingSecIdx = idx + 1;
      markDirty();
      renderSidebar();
      syncPreview(clone.id);
    } else if (msg.act === 'del') {
      nkConfirm('Diesen Abschnitt wirklich von der Seite entfernen?', { title: 'Abschnitt entfernen', confirmLabel: 'Entfernen', danger: true }).then((ok) => {
        if (!ok) return;
        sections.splice(idx, 1);
        state.editingSecIdx = null;
        markDirty();
        renderSidebar();
        syncPreview();
      });
    }
  }
  if (msg.type === 'GS_PREVIEW_JOURNAL_READY') {
    syncPreview();
  }
});

/* ==========================================================================
   SIRI-STYLE COMMAND PALETTE (Cmd+K / Strg+K)
   ========================================================================== */
function normalizeCmdText(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildCommandCatalog() {
  const admin = isAdmin();
  const switchTab = (tab, subAction = null) => {
    state.tab = tab;
    state.editingSecIdx = null;
    state.editingProjectIdx = null;
    state.editingMemberIdx = null;
    state.editingJournalIdx = null;
    state.viewingSubmissionId = null;
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === tab));
    if (subAction) subAction();
    renderSidebar();
  };
  const openPage = (pageKey) => {
    state.selectedPageKey = pageKey;
    switchTab('pages');
    const iframe = document.getElementById('cms-preview-iframe');
    const label = document.getElementById('cms-preview-url-label');
    const url = currentPreviewUrl();
    if (iframe) iframe.src = url;
    if (label) label.textContent = url.replace('?cms_preview=1', '');
  };

  const cmds = [
    {
      icon: ci('upload', 15),
      title: 'Änderungen speichern',
      subtitle: 'Alle Seiten, Projekte, Mitglieder & Journal-Posts sichern',
      category: 'Aktion',
      synonyms: ['save', 'sichern', 'alles speichern', 'speichere', 'veroeffentlichen', 'publish', 'changes'],
      run: () => saveAll(),
    },
    {
      icon: ci('book', 15),
      title: 'Neuen Journal-Post schreiben',
      subtitle: 'Erstellt einen neuen Blog-Artikel im Markdown-Studio',
      category: 'Erstellen',
      synonyms: ['neuer artikel', 'blogpost erstellen', 'journal anlegen', 'beitrag schreiben', 'new post', 'blog', 'news schreiben'],
      run: () => { switchTab('journal'); createNewJournalPostAndOpen(); },
    },
    {
      icon: ci('folder', 15),
      title: 'Neues Projekt anlegen',
      subtitle: 'Fügt ein neues Projekt zur Liste hinzu',
      category: 'Erstellen',
      synonyms: ['projekt erstellen', 'projekt hinzufuegen', 'new project', 'portfolio'],
      run: () => { switchTab('projects'); createNewProjectAndOpen(); },
    },
    {
      icon: ci('users', 15),
      title: 'Neues Teammitglied anlegen',
      subtitle: 'Fügt ein neues Mitglied im Team-Bereich hinzu',
      category: 'Erstellen',
      synonyms: ['mitglied erstellen', 'person hinzufuegen', 'teammitglied anlegen', 'new member', 'user'],
      run: () => { switchTab('members'); createNewMemberAndOpen(); },
    },
    {
      icon: 'DE',
      title: 'Auf Deutsch wechseln',
      subtitle: 'Vorschau & Editor auf Deutsch (DE) umschalten',
      category: 'Ansicht',
      synonyms: ['sprache deutsch', 'german', 'de', 'auf deutsch stellen'],
      run: () => document.querySelector('[data-lang="de"]')?.click(),
    },
    {
      icon: 'EN',
      title: 'Auf Englisch wechseln',
      subtitle: 'Vorschau & Editor auf Englisch (EN) umschalten',
      category: 'Ansicht',
      synonyms: ['sprache englisch', 'english', 'en', 'auf englisch stellen'],
      run: () => document.querySelector('[data-lang="en"]')?.click(),
    },
    {
      icon: ci('grid', 15),
      title: 'Handy-Vorschau (Mobile)',
      subtitle: 'Live-Vorschau auf Smartphone-Größe umschalten',
      category: 'Ansicht',
      synonyms: ['mobile', 'smartphone', 'handy', 'responsive', 'klein'],
      run: () => document.querySelector('[data-vp="mobile"]')?.click(),
    },
    {
      icon: ci('grid', 15),
      title: 'Tablet-Vorschau',
      subtitle: 'Live-Vorschau auf Tablet-Größe umschalten',
      category: 'Ansicht',
      synonyms: ['tablet', 'ipad'],
      run: () => document.querySelector('[data-vp="tablet"]')?.click(),
    },
    {
      icon: ci('dashboard', 15),
      title: 'Desktop-Vorschau',
      subtitle: 'Live-Vorschau auf volle Breite umschalten',
      category: 'Ansicht',
      synonyms: ['desktop', 'pc', 'vollbild', 'gross'],
      run: () => document.querySelector('[data-vp="desktop"]')?.click(),
    },
    {
      icon: ci('mail', 15),
      title: 'Postfach öffnen',
      subtitle: 'Kontakt- & Bewerbungsanfragen ansehen',
      category: 'Navigation',
      synonyms: ['nachrichten', 'inbox', 'kontaktformular', 'anfragen', 'post'],
      run: () => switchTab('inbox', () => { state.inboxSubTab = 'messages'; }),
    },
    {
      icon: ci('image', 15),
      title: 'Medienbibliothek öffnen',
      subtitle: 'Bilder & Videos hochladen, kopieren oder löschen',
      category: 'Navigation',
      synonyms: ['bilder', 'fotos', 'videos', 'upload', 'media', 'dateien', 'ungenutzt'],
      run: () => switchTab('media'),
    },
    {
      icon: ci('sparkles', 15),
      title: 'Neuigkeiten & Update-Verlauf anzeigen',
      subtitle: 'Zeigt alle Änderungen der aktuellen Version',
      category: 'Info',
      synonyms: ['changelog', 'updates', 'was ist neu', 'version', 'hotfix'],
      run: () => showChangelogModal(false),
    },
    {
      icon: ci('external', 15),
      title: 'Abmelden / Ausloggen',
      subtitle: 'Beendet die aktuelle Nordik-Sitzung',
      category: 'Konto',
      synonyms: ['logout', 'ausloggen', 'abmelden', 'sign out', 'sitzung beenden'],
      run: () => document.getElementById('cms-logout-btn')?.click(),
    },
  ];

  // Alle Bausteine als direkte "Einfügen"-Befehle
  for (const b of BUILDER_BLOCKS) {
    cmds.push({
      icon: b.icon,
      title: `Baustein einfügen: ${b.label}`,
      subtitle: 'Fügt diesen Baustein direkt auf der aktuellen Seite ein',
      category: 'Baustein',
      synonyms: [`${b.label} hinzufuegen`, `${b.label} einbauen`, `${b.label} einfuegen`, 'neues element', 'element', 'block'],
      run: () => insertBuilderBlock(b),
    });
  }

  // Alle Seiten dynamisch
  for (const [k, cfg] of Object.entries(state.layout?.pages || {})) {
    cmds.push({
      icon: ci('file', 15),
      title: `Seite öffnen: ${cfg.label || k}`,
      subtitle: `${cfg.pathDe || ''} · ${cfg.pathEn || ''}`,
      category: 'Seiten',
      synonyms: [`gehe zu ${cfg.label || k}`, `oeffne ${cfg.label || k}`, `bearbeite ${cfg.label || k}`, k, cfg.pathDe || '', cfg.pathEn || ''],
      run: () => openPage(k),
    });
  }

  // Alle Projekte dynamisch
  (activeProjectsData().items || []).forEach((p, idx) => {
    cmds.push({
      icon: ci('folder', 15),
      title: `Projekt bearbeiten: ${p.title || p.slug}`,
      subtitle: p.tagline || p.year || '',
      category: 'Projekte',
      synonyms: ['projekt', p.title || '', p.slug || ''],
      run: () => { state.tab = 'projects'; state.editingProjectIdx = idx; document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'projects')); renderSidebar(); },
    });
  });

  // Alle Mitglieder dynamisch
  (activeMembersData().items || []).forEach((m, idx) => {
    cmds.push({
      icon: ci('users', 15),
      title: `Mitglied bearbeiten: ${m.name || m.slug}`,
      subtitle: m.role || '',
      category: 'Mitglieder',
      synonyms: ['mitglied', 'team', m.name || '', m.slug || ''],
      run: () => { state.tab = 'members'; state.editingMemberIdx = idx; document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'members')); renderSidebar(); },
    });
  });

  // Alle Journal-Posts dynamisch
  (state.journal || []).forEach((j, idx) => {
    cmds.push({
      icon: ci('book', 15),
      title: `Artikel bearbeiten: ${j.title || j.slug}`,
      subtitle: `${j.date || ''} · ${j.author || ''}`,
      category: 'Journal',
      synonyms: ['artikel', 'journal', 'blog', j.title || '', j.slug || ''],
      run: () => { state.tab = 'journal'; state.editingJournalIdx = idx; document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab') === 'journal')); renderSidebar(); },
    });
  });

  // Admin-Befehle
  if (admin) {
    cmds.push(
      {
        icon: ci('wrench', 15),
        title: 'Wartungsmodus einschalten (Seite offline nehmen)',
        subtitle: 'Besucher sehen die Wartungsseite, Team arbeitet weiter',
        category: 'System (Admin)',
        synonyms: ['wartung an', 'wartungsmodus aktivieren', 'maintenance on', 'offline nehmen', 'seite sperren', 'wartungsseite an'],
        run: () => {
          if (!state.site.maintenance) state.site.maintenance = { enabled: true, message: '' };
          state.site.maintenance.enabled = true;
          markDirty();
          switchTab('framework', () => { state.frameworkSubTab = 'ops'; });
          toast('Wartungsmodus aktiviert — jetzt noch „Speichern“ klicken!');
        },
      },
      {
        icon: ci('check', 15),
        title: 'Wartungsmodus ausschalten (Seite wieder live)',
        subtitle: 'Öffnet die Webseite wieder für alle Besucher',
        category: 'System (Admin)',
        synonyms: ['wartung aus', 'wartungsmodus deaktivieren', 'maintenance off', 'online schalten', 'wartung beenden', 'live schalten'],
        run: () => {
          if (!state.site.maintenance) state.site.maintenance = { enabled: false, message: '' };
          state.site.maintenance.enabled = false;
          markDirty();
          switchTab('framework', () => { state.frameworkSubTab = 'ops'; });
          toast('Wartungsmodus ausgeschaltet — jetzt noch „Speichern“ klicken!');
        },
      },
      {
        icon: ci('shield', 15),
        title: 'Authentik SSO & Team-Accounts öffnen',
        subtitle: 'OpenID Connect & lokale Zugänge in den Einstellungen verwalten',
        category: 'System (Admin)',
        synonyms: ['authentik', 'oidc', 'sso', 'accounts', 'benutzer', 'login einstellungen', 'rollen'],
        run: () => switchTab('framework', () => { state.settingsHubTab = 'accounts'; }),
      },
      {
        icon: ci('bell', 15),
        title: 'Discord Webhook & Integrationen öffnen',
        subtitle: 'Formular-Benachrichtigungen & Bot-Schutz in den Einstellungen',
        category: 'System (Admin)',
        synonyms: ['discord', 'webhook', 'turnstile', 'captcha', 'benachrichtigung', 'integrationen'],
        run: () => switchTab('framework', () => { state.settingsHubTab = 'integrations'; }),
      },
      {
        icon: ci('shield', 15),
        title: 'System-Health-Check, Snapshots & Audit-Log',
        subtitle: 'Server-Diagnose, Rollback & Änderungsprotokoll öffnen',
        category: 'System (Admin)',
        synonyms: ['health', 'diagnose', 'snapshot', 'rollback', 'audit', 'log', 'redirects', 'weiterleitung', 'betrieb'],
        run: () => switchTab('framework', () => { state.frameworkSubTab = 'ops'; }),
      },
      {
        icon: ci('package', 15),
        title: 'Core-Update-ZIP herunterladen',
        subtitle: 'Exportiert die verschlüsselte Core-Update-Datei',
        category: 'Export (Admin)',
        synonyms: ['core update exportieren', 'core zip', 'system export', 'update paket'],
        run: () => { location.href = '/api/cms.php?action=export_core_zip'; },
      },
      {
        icon: ci('folder', 15),
        title: 'Vollbackup (ZIP) herunterladen',
        subtitle: 'Sichert alle Inhalte, Medien & die SQLite-Datenbank',
        category: 'Export (Admin)',
        synonyms: ['backup', 'vollbackup', 'sicherung herunterladen', 'zip backup'],
        run: () => { location.href = '/api/cms.php?action=export_zip'; },
      },
    );
    if (state.hasControlHub) {
      cmds.push({
        icon: ci('shield', 15),
        title: 'Nordik Control Hub öffnen (/control/)',
        subtitle: 'Alle verbundenen Instanzen ansehen, anpingen oder sperren',
        category: 'System (Admin)',
        synonyms: ['control hub', 'notschalter', 'instanzen', 'lizenzen', 'remote'],
        run: () => { location.href = '/control/'; },
      });
    }
  }
  return cmds;
}

function scoreCommand(cmd, rawQuery) {
  const q = normalizeCmdText(rawQuery);
  if (!q) return 1;
  const hayTitle = normalizeCmdText(cmd.title);
  const haySub = normalizeCmdText(cmd.subtitle);
  const haySyn = (cmd.synonyms || []).map(normalizeCmdText).join(' ');
  const combined = `${hayTitle} ${haySub} ${haySyn}`;

  if (hayTitle === q) return 1000;
  if (hayTitle.startsWith(q)) return 500;
  if (combined.includes(q)) return 250;

  const stopWords = new Set(['bitte', 'mal', 'mir', 'den', 'die', 'das', 'der', 'ein', 'eine', 'auf', 'zu', 'und', 'ich', 'will', 'moechte', 'kannst', 'du', 'mach', 'stelle', 'schalte']);
  const tokens = q.split(' ').filter((t) => t && !stopWords.has(t));
  if (!tokens.length) return 1;

  let hits = 0;
  for (const tok of tokens) {
    if (hayTitle.includes(tok)) hits += 3;
    else if (haySyn.includes(tok)) hits += 2;
    else if (haySub.includes(tok)) hits += 1;
  }
  return hits > 0 ? hits * 10 : 0;
}

function closeCommandPalette() {
  const modal = document.getElementById('gs-cmdk-modal');
  if (!modal || modal.classList.contains('is-closing')) return;
  modal.classList.add('is-closing');
  setTimeout(() => modal.remove(), 165);
}

function openCommandPalette() {
  if (!state.user) return;
  document.getElementById('gs-cmdk-modal')?.remove();

  const modal = document.createElement('div');
  modal.id = 'gs-cmdk-modal';
  modal.className = 'nk-spotlight-backdrop';
  modal.innerHTML = `
    <div class="nk-spotlight-dialog">
      <div style="display:flex; align-items:center; gap:0.65rem; padding:0.9rem 1.05rem; border-bottom:1px solid var(--border);">
        <span style="font-size:1rem; opacity:0.75;">⌘K</span>
        <input id="gs-cmdk-input" type="text" placeholder="Befehl eintippen… z. B. „Wartungsmodus an“, „Neuer Blogpost“, „Bild einfügen“" style="flex:1; background:transparent; border:none; color:var(--fg); font-size:14.5px; outline:none;" autocomplete="off" />
        <span style="font-size:11px; color:var(--fg-subtle);">ESC</span>
      </div>
      <div id="gs-cmdk-list" style="max-height:52vh; overflow-y:auto; padding:0.45rem;"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const input = document.getElementById('gs-cmdk-input');
  const listEl = document.getElementById('gs-cmdk-list');
  const catalog = buildCommandCatalog();
  let selectedIdx = 0;
  let currentResults = [];

  const renderList = () => {
    const q = input.value;
    currentResults = catalog
      .map((cmd) => ({ cmd, score: scoreCommand(cmd, q) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14)
      .map((r) => r.cmd);

    if (selectedIdx >= currentResults.length) selectedIdx = 0;
    if (!currentResults.length) {
      listEl.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--fg-subtle); font-size:13px;">Kein passender Befehl gefunden.</div>`;
      return;
    }
    listEl.innerHTML = currentResults.map((c, i) => `
      <button type="button" data-cmdk-idx="${i}" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:0.75rem; text-align:left; padding:0.6rem 0.75rem; border:0; border-radius:9px; background:${i === selectedIdx ? 'var(--accent-muted)' : 'transparent'}; color:var(--fg); cursor:pointer; transition:background 140ms ease;">
        <div style="display:flex; align-items:center; gap:0.65rem; min-width:0;">
          <span style="font-size:1rem; flex-shrink:0;">${c.icon}</span>
          <div style="min-width:0;">
            <div style="font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(c.title)}</div>
            <div style="font-size:11px; color:var(--fg-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(c.subtitle)}</div>
          </div>
        </div>
        <span style="font-size:10.5px; color:var(--fg-subtle); flex-shrink:0;">${esc(c.category)}</span>
      </button>
    `).join('');

    listEl.querySelectorAll('[data-cmdk-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = currentResults[Number(btn.getAttribute('data-cmdk-idx'))];
        closeCommandPalette();
        c?.run();
      });
    });
    const activeCmd = listEl.querySelector(`[data-cmdk-idx="${selectedIdx}"]`);
    if (activeCmd) {
      activeCmd.scrollIntoView({ block: 'nearest' });
    }
  };

  input.addEventListener('input', () => { selectedIdx = 0; renderList(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCommandPalette(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(1, currentResults.length); renderList(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); selectedIdx = (selectedIdx - 1 + currentResults.length) % Math.max(1, currentResults.length); renderList(); }
    if (e.key === 'Enter' && currentResults[selectedIdx]) {
      e.preventDefault();
      const c = currentResults[selectedIdx];
      closeCommandPalette();
      c.run();
    }
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) closeCommandPalette(); });

  renderList();
  input.focus();
}

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (document.getElementById('gs-cmdk-modal')) {
      closeCommandPalette();
    } else {
      openCommandPalette();
    }
  }
});

loadAll();


// ============================================================================
// Integrierter Enterprise Redirect-Manager (/api/v1/redirects) & Native Shortcuts
// ============================================================================
async function renderRedirectsManager(sidebar) {
  sidebar.innerHTML = `
    <div class="nk-container">
      <div class="nk-cockpit-head">
        <div>
          <div class="nk-date-eyebrow">WARP ENGINE v3 · ROUTING</div>
          <h1 class="nk-greeting" style="font-size:1.65rem;">Weiterleitungen</h1>
          <p class="nk-subtitle">Kurzlinks (<code>/r/&lt;slug&gt;</code>) &amp; serverseitige 301/302-Weiterleitungen inkl. automatischer Schleifen-Erkennung.</p>
        </div>
      </div>

      <form id="nk-redir-form" class="nk-table-card" style="padding:1.15rem 1.25rem; display:grid; grid-template-columns:1fr 1.6fr 120px auto; gap:0.65rem; align-items:end;">
        <div class="cms-field" style="margin:0;">
          <label>Kurz-Slug (z. B. discord)</label>
          <input type="text" id="nk-redir-slug" placeholder="mein-link" required />
        </div>
        <div class="cms-field" style="margin:0;">
          <label>Ziel-URL (intern /... oder https://...)</label>
          <input type="text" id="nk-redir-target" placeholder="https://gametstudios.media/de/..." required />
        </div>
        <div class="cms-field" style="margin:0;">
          <label>Status</label>
          <select id="nk-redir-code">
            <option value="302">302 (Temp)</option>
            <option value="301">301 (Perm)</option>
            <option value="307">307</option>
            <option value="308">308</option>
          </select>
        </div>
        <button type="submit" class="btn btn--primary btn--sm" style="height:38px;">+ Speichern</button>
      </form>
      <div id="nk-redir-err" style="color:#f87171; font-size:12.5px; display:none;"></div>

      <div id="nk-redir-list" class="nk-table-card">
        <div style="padding:1.5rem; text-align:center; color:var(--fg-muted); font-size:13px;">Lade Weiterleitungen…</div>
      </div>

      <div class="nk-section-head" style="margin-top:0.5rem;">
        <span class="nk-section-title">404-Monitor — Häufigste nicht gefundene URLs</span>
      </div>
      <div id="nk-404-list" class="nk-table-card">
        <div style="padding:1.25rem; text-align:center; color:var(--fg-muted); font-size:13px;">Lade 404-Hits aus dem Vault…</div>
      </div>
    </div>
  `;

  const loadList = async () => {
    const listEl = document.getElementById('nk-redir-list');
    if (!listEl) return;
    try {
      const res = await fetch('/api/v1/redirects', { cache: 'no-store' });
      const data = await res.json();
      const items = data.items || [];
      if (!items.length) {
        listEl.innerHTML = `<div style="padding:1.75rem; text-align:center; color:var(--fg-muted); font-size:13px;">Noch keine Weiterleitungen angelegt.</div>`;
        return;
      }
      listEl.innerHTML = items.map((rec) => {
        const d = rec.data || {};
        const slug = d.slug || rec.key;
        const code = d.status_code || d.statusCode || 302;
        const hits = d.hits || 0;
        return `
          <div class="nk-page-row">
            <div class="nk-page-row__info">
              <div class="nk-page-row__title">
                <code>/r/${esc(slug)}</code>
                <span class="nk-badge nk-badge--accent">${esc(code)}</span>
                <span class="nk-badge">${esc(hits)} Klicks</span>
              </div>
              <div class="nk-page-row__meta">→ ${esc(d.target || '')}</div>
            </div>
            <div class="nk-page-row__actions">
              <a href="/r/${encodeURIComponent(slug)}" target="_blank" class="btn btn--secondary btn--sm">↗ Testen</a>
              <button type="button" class="btn btn--secondary btn--sm" data-copy-redir="/r/${esc(slug)}">Link kopieren</button>
              <button type="button" class="btn btn--secondary btn--sm nk-btn-danger" data-del-v1-redir="${esc(slug)}">Löschen</button>
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-copy-redir]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const url = location.origin + btn.getAttribute('data-copy-redir');
          navigator.clipboard?.writeText(url);
          toast(`✓ Kopiert: ${url}`);
        });
      });

      listEl.querySelectorAll('[data-del-v1-redir]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const slug = btn.getAttribute('data-del-v1-redir');
          if (!slug) return;
          try {
            const res = await fetch(`/api/v1/redirects/${encodeURIComponent(slug)}`, { method: 'DELETE' });
            const d = await res.json();
            if (!res.ok || !d.ok) {
              toast('❌ ' + (d.error || 'Konnte Weiterleitung nicht löschen'));
              return;
            }
            toast(`✓ Weiterleitung /r/${slug} gelöscht`);
            loadList();
          } catch {
            toast('❌ Netzwerkfehler beim Löschen');
          }
        });
      });
    } catch {
      listEl.innerHTML = `<div style="padding:1.5rem; text-align:center; color:#f87171; font-size:13px;">Fehler beim Laden der Weiterleitungen.</div>`;
    }
  };

  document.getElementById('nk-redir-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('nk-redir-err');
    if (errEl) errEl.style.display = 'none';
    const slug = document.getElementById('nk-redir-slug')?.value.trim() || '';
    const target = document.getElementById('nk-redir-target')?.value.trim() || '';
    const status_code = Number(document.getElementById('nk-redir-code')?.value || 302);
    try {
      const res = await fetch('/api/v1/redirects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, target, status_code, active: true }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (errEl) {
          errEl.textContent = data.error || 'Fehler beim Speichern.';
          errEl.style.display = 'block';
        }
        return;
      }
      document.getElementById('nk-redir-slug').value = '';
      document.getElementById('nk-redir-target').value = '';
      toast(`✓ Weiterleitung /r/${slug} gespeichert`);
      loadList();
    } catch {
      if (errEl) {
        errEl.textContent = 'Netzwerkfehler beim Speichern.';
        errEl.style.display = 'block';
      }
    }
  });

  loadList();
  (async () => {
    const el = document.getElementById('nk-404-list');
    if (!el) return;
    try {
      const res = await fetch('/api/v1/redirects/404-hits', { cache: 'no-store' });
      const data = await res.json();
      const hits = (data.hits || []).slice(0, 15);
      if (!hits.length) {
        el.innerHTML = `<div style="padding:1.25rem; text-align:center; color:var(--fg-muted); font-size:13px;">Keine 404-Aufrufe protokolliert.</div>`;
        return;
      }
      el.innerHTML = hits.map((h) => {
        const cleanSlug = String(h.path || '').replace(/^\/+/, '');
        return `
          <div class="nk-page-row">
            <div class="nk-page-row__info">
              <div class="nk-page-row__title">
                <code>${esc(h.path)}</code>
                <span class="nk-badge nk-badge--accent">${esc(h.hits)}× 404</span>
              </div>
              <div class="nk-page-row__meta">Zuletzt: ${esc(String(h.last_at || '').slice(0, 16).replace('T', ' '))}</div>
            </div>
            <button type="button" class="btn btn--secondary btn--sm" data-fix-404="${esc(cleanSlug)}">→ Als 301 reparieren</button>
          </div>
        `;
      }).join('');
      el.querySelectorAll('[data-fix-404]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const slug = btn.getAttribute('data-fix-404');
          const slugInp = document.getElementById('nk-redir-slug');
          const codeSel = document.getElementById('nk-redir-code');
          const targetInp = document.getElementById('nk-redir-target');
          if (slugInp) slugInp.value = slug;
          if (codeSel) codeSel.value = '301';
          if (targetInp) targetInp.focus();
          toast(`Slug „${slug}“ ins Formular übernommen — Ziel-URL eintragen & speichern`);
        });
      });
    } catch {
      el.innerHTML = `<div style="padding:1.25rem; text-align:center; color:#f87171; font-size:13px;">404-Monitor nicht erreichbar.</div>`;
    }
  })();
}

// Globale Mac/Windows-Tastenkürzel (Cmd+S, Cmd+Z, Cmd+Shift+Z, Cmd+\)
if (!window.__nkShortcutsBound) {
  window.__nkShortcutsBound = true;
  window.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (!mod) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

    if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      document.getElementById('cms-save-btn')?.click();
    } else if (e.key === '\\' && state.tab === 'pages' && state.pageEditorOpen) {
      e.preventDefault();
      document.getElementById('nk-studio-panel-toggle')?.click();
    } else if (!isTyping && e.key.toLowerCase() === 'z' && state.tab === 'pages' && state.pageEditorOpen) {
      e.preventDefault();
      if (e.shiftKey) {
        document.getElementById('nk-redo-btn')?.click();
      } else {
        document.getElementById('nk-undo-btn')?.click();
      }
    }
  });
}


// ============================================================================
// Pro-Features: Snapshot-Timeline, Design-Token-Editor, Rust-WebP-Upload & Live-SSE
// ============================================================================
async function renderSnapshotsTimeline(container) {
  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem; width:100%;">
      <div class="nk-subtab-bar">
        <p>Erstelle jederzeit einen kompletten Inhalts-Snapshot oder stelle einen früheren Stand mit 1 Klick wieder her.</p>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <input type="text" id="nk-snap-label" placeholder="Bezeichnung (z. B. Vor Launch)…" style="width:230px; height:34px; padding:0 0.75rem; font-size:12.5px;" />
          <button type="button" id="nk-snap-create" class="btn btn--primary btn--sm">+ Snapshot erstellen</button>
        </div>
      </div>
      <div id="nk-snap-list" class="nk-table-card">
        <div style="padding:1.5rem; text-align:center; color:var(--fg-muted); font-size:13px;">Lade Snapshots…</div>
      </div>
    </div>
  `;

  const loadSnaps = async () => {
    const el = document.getElementById('nk-snap-list');
    if (!el) return;
    try {
      const res = await fetch('/api/v1/nordik/snapshots', { cache: 'no-store' });
      const data = await res.json();
      const snaps = data.snapshots || [];
      if (!snaps.length) {
        el.innerHTML = `<div style="padding:1.75rem; text-align:center; color:var(--fg-muted); font-size:13px;">Noch keine Snapshots vorhanden — klicke oben auf „+ Snapshot erstellen“.</div>`;
        return;
      }
      el.innerHTML = snaps.map((s) => `
        <div class="nk-page-row">
          <div class="nk-page-row__info">
            <div class="nk-page-row__title">${esc(s.label || s.id)}</div>
            <div class="nk-page-row__meta"><code>${esc(s.id)}</code></div>
          </div>
          <button type="button" class="btn btn--secondary btn--sm" data-restore-snap="${esc(s.id)}">↺ Wiederherstellen</button>
        </div>
      `).join('');
      el.querySelectorAll('[data-restore-snap]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-restore-snap');
          const res = await fetch(`/api/v1/nordik/snapshots/${encodeURIComponent(id)}/restore`, { method: 'POST' });
          const d = await res.json();
          if (d.ok) {
            toast(`✓ Snapshot wiederhergestellt (${d.restored_files || 0} Dateien) — lade neu…`);
            setTimeout(() => location.reload(), 900);
          } else {
            toast('❌ ' + (d.error || 'Wiederherstellung fehlgeschlagen'));
          }
        });
      });
    } catch {
      el.innerHTML = `<div style="padding:1.5rem; text-align:center; color:#f87171; font-size:13px;">Snapshots konnten nicht geladen werden.</div>`;
    }
  };

  document.getElementById('nk-snap-create')?.addEventListener('click', async () => {
    const label = document.getElementById('nk-snap-label')?.value.trim() || 'Manueller Snapshot';
    const res = await fetch('/api/v1/nordik/snapshots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label }),
    });
    const d = await res.json();
    if (d.ok) {
      document.getElementById('nk-snap-label').value = '';
      toast(`✓ Snapshot „${label}“ erstellt (${d.snapshot?.files_count || 0} Dateien)`);
      loadSnaps();
    } else {
      toast('❌ ' + (d.error || 'Snapshot fehlgeschlagen'));
    }
  });

  loadSnaps();
}

function renderUpdatesSettingsView(container) {
  const upd = state.updateNotice || {};
  const autoMode = upd.autoUpdate || state.systemSettings?.nordik_auto_update || 'off';
  const localVer = upd.localVersion || state.site?.version || '2.3.2';
  const latestVer = upd.latestVersion || localVer;

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      <div class="cms-upload-box" style="padding:1.25rem; border-color:${upd.hasUpdate ? 'rgba(45,205,255,0.45)' : 'var(--border)'};">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
          <div>
            <div style="font-size:15px; font-weight:700; color:var(--fg); display:flex; align-items:center; gap:0.45rem;">
              ${ci('rocket', 16)} Nordik 1-Klick- &amp; Auto-Updates
            </div>
            <div style="font-size:12.5px; color:var(--fg-muted); margin-top:0.2rem;">
              Installiert: <strong>v${esc(localVer)}</strong> · Prüft automatisch <strong>jede Minute</strong> via GitHub-ETag (0 Rate-Limit, SHA-256-verifiziert, Auto-Snapshot).
            </div>
          </div>
          <span style="font-size:11.5px; font-weight:600; padding:0.25rem 0.7rem; border-radius:999px; border:1px solid ${upd.hasUpdate ? 'rgba(45,205,255,0.5)' : 'rgba(52,211,153,0.4)'}; background:${upd.hasUpdate ? 'rgba(45,205,255,0.1)' : 'rgba(52,211,153,0.1)'}; color:${upd.hasUpdate ? '#7dd3fc' : '#34d399'};">
            ${upd.hasUpdate ? `Update v${esc(latestVer)} verfügbar` : `Aktuell (v${esc(localVer)})`}
          </span>
        </div>

        ${upd.canSelfUpdate === false ? `
          <div style="font-size:12px; color:#fbbf24; background:rgba(251,191,36,0.08); border:1px solid rgba(251,191,36,0.28); border-radius:10px; padding:0.7rem 0.85rem; line-height:1.5;">
            Hinweis: Das Binary-Verzeichnis ist aktuell schreibgeschützt. Lege das Binary einmalig unter <code>private/bin/nordik</code> (<code>pieter:psacln</code>) ab, um 1-Klick- &amp; Auto-Updates freizuschalten.
          </div>
        ` : ''}

        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button type="button" id="nk-upd-check-btn" class="btn btn--secondary btn--sm">
            Jetzt nach Updates suchen
          </button>
          ${upd.hasUpdate ? `
            <button type="button" id="nk-upd-install-btn" class="btn btn--primary btn--sm">
              Jetzt auf v${esc(latestVer)} aktualisieren
            </button>
          ` : ''}
          <button type="button" id="nk-upd-changelog-btn" class="btn btn--secondary btn--sm">
            Changelog anzeigen
          </button>
        </div>

        <label style="display:flex; flex-direction:column; gap:0.4rem; margin-top:0.35rem; font-size:12.5px; color:var(--fg-muted);">
          <span style="font-weight:600; color:var(--fg);">Automatisches Update-Verhalten</span>
          <select id="nk-upd-auto-select" style="height:38px; border-radius:9px; border:1px solid var(--border); background:var(--bg); color:var(--fg); padding:0 0.75rem; font:inherit; font-size:13px;">
            <option value="off" ${autoMode === 'off' ? 'selected' : ''}>Aus — nur Warn-Banner für Admins anzeigen</option>
            <option value="patch" ${autoMode === 'patch' ? 'selected' : ''}>Nur Sicherheits- &amp; Patch-Updates automatisch (v2.3.x)</option>
            <option value="all" ${autoMode === 'all' ? 'selected' : ''}>Alle neuen Nordik-Versionen sofort automatisch installieren</option>
          </select>
        </label>
      </div>
    </div>
  `;

  container.querySelector('#nk-upd-check-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = 'Prüfe GitHub…';
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'check_update', csrf: state.csrf }),
      });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error || 'Prüfung fehlgeschlagen');
      state.updateNotice = d.updateNotice || state.updateNotice;
      toast(state.updateNotice?.hasUpdate
        ? `✓ Neue Version v${state.updateNotice.latestVersion} verfügbar!`
        : `✓ Nordik v${state.updateNotice?.localVersion || ''} ist aktuell.`);
      renderUpdatesSettingsView(container);
    } catch (err) {
      toast('❌ ' + (err?.message || 'Update-Prüfung fehlgeschlagen'));
      btn.disabled = false;
      btn.textContent = 'Jetzt nach Updates suchen';
    }
  });

  container.querySelector('#nk-upd-install-btn')?.addEventListener('click', (e) => runRemoteCoreUpdate(e.currentTarget));
  container.querySelector('#nk-upd-changelog-btn')?.addEventListener('click', () => showChangelogModal(false));

  container.querySelector('#nk-upd-auto-select')?.addEventListener('change', async (e) => {
    const val = e.currentTarget.value;
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'save_system_settings',
          csrf: state.csrf,
          systemSettings: { nordik_auto_update: val },
        }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error || 'Fehler');
      if (state.updateNotice) state.updateNotice.autoUpdate = val;
      if (!state.systemSettings) state.systemSettings = {};
      state.systemSettings.nordik_auto_update = val;
      toast(val === 'off' ? '✓ Automatische Updates deaktiviert' : `✓ Auto-Update-Modus („${val}“) gespeichert`);
    } catch (err) {
      toast('❌ ' + (err?.message || 'Speichern fehlgeschlagen'));
    }
  });
}

function renderUnifiedSettingsHub(sidebar) {
  const admin = isAdmin();
  const activeSub = state.settingsHubTab || 'design';
  const tabs = [
    ['design', 'Design & Tokens'],
    ['analytics', 'Analytics'],
    ['i18n', 'Übersetzungen & Preview'],
    ['symbols', 'Globale Blöcke'],
    ['snapshots', 'Verlauf & Snapshots'],
    ...(admin ? [
      ['accounts', 'Team & SSO'],
      ['integrations', 'Integrationen'],
      ['updates', state.updateNotice?.hasUpdate ? 'Updates ●' : 'Updates'],
    ] : []),
    ['system', 'System & Betrieb'],
  ];

  sidebar.innerHTML = `
    <div class="nk-container">
      <div class="nk-cockpit-head" style="margin-bottom:0.25rem;">
        <div>
          <div class="nk-date-eyebrow">GAMET STUDIOS NORDIK · ZENTRALE</div>
          <h1 class="nk-greeting" style="font-size:1.7rem;">Einstellungen</h1>
        </div>
      </div>

      <div class="nk-filter-pills" style="flex-wrap:wrap; padding-bottom:0.85rem; border-bottom:1px solid var(--border); margin-bottom:0.5rem;">
        ${tabs.map(([id, label]) => `
          <button type="button" class="nk-filter-pill ${activeSub === id ? 'is-active' : ''}" data-hub-sub="${id}" style="padding:0.42rem 0.9rem; font-size:12.5px;">${label}</button>
        `).join('')}
      </div>

      <div id="nk-settings-hub-body"></div>
    </div>
  `;

  sidebar.querySelectorAll('[data-hub-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settingsHubTab = btn.getAttribute('data-hub-sub') || 'design';
      renderUnifiedSettingsHub(sidebar);
    });
  });

  const body = document.getElementById('nk-settings-hub-body');
  if (!body) return;

  if (activeSub === 'design') {
    renderDesignTokensEditor(body);
  } else if (activeSub === 'analytics') {
    renderAnalyticsView(body);
  } else if (activeSub === 'i18n') {
    renderTranslationsAndPreviewView(body);
  } else if (activeSub === 'symbols') {
    renderGlobalSymbolsView(body);
  } else if (activeSub === 'snapshots') {
    renderSnapshotsTimeline(body);
  } else if (activeSub === 'accounts' && admin) {
    renderInboxSidebar(body, 'accounts');
  } else if (activeSub === 'integrations' && admin) {
    renderInboxSidebar(body, 'webhook');
    injectEmailTemplatesCard(body);
  } else if (activeSub === 'updates' && admin) {
    renderUpdatesSettingsView(body);
  } else {
    renderFrameworkSidebar(body);
    const accs = Array.from(body.querySelectorAll('details.cms-acc'));
    accs.forEach((d, idx) => { if (idx > 0) d.removeAttribute('open'); });
    if (accs.length > 1) {
      const bar = document.createElement('div');
      bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;';
      bar.innerHTML = `<span style="font-size:12.5px;color:var(--fg-muted);">${accs.length} Einstellungsbereiche</span><button type="button" id="nk-sys-toggle-all" class="btn btn--secondary btn--sm">Alle aufklappen</button>`;
      body.prepend(bar);
      document.getElementById('nk-sys-toggle-all')?.addEventListener('click', (e) => {
        const anyClosed = accs.some((d) => !d.open);
        accs.forEach((d) => { d.open = anyClosed; });
        e.currentTarget.textContent = anyClosed ? 'Alle zuklappen' : 'Alle aufklappen';
      });
    }
  }
}

async function renderAnalyticsView(container) {
  container.innerHTML = `<div class="nk-table-card" style="padding:1.5rem; text-align:center; color:var(--fg-muted);">Lade datenschutzfreundliche Analytics…</div>`;
  try {
    const res = await fetch('/api/v1/analytics/summary', { cache: 'no-store' });
    const data = await res.json();
    const total = data.total_views || 0;
    const topPages = data.top_pages || [];
    const daily = data.daily || [];
    const maxDay = Math.max(1, ...daily.map((d) => d.views || 0));

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:1.25rem; width:100%;">
        <div class="nk-kpi-grid">
          <div class="nk-kpi-card">
            <div class="nk-kpi-card__top"><span>Seitenaufrufe (gesamt)</span></div>
            <div class="nk-kpi-card__val">${esc(total)}</div>
            <div style="font-size:12px; color:var(--fg-muted);">Ohne Cookies · Ohne IP-Speicherung · 100 % lokal in Rust</div>
          </div>
          <div class="nk-kpi-card">
            <div class="nk-kpi-card__top"><span>Erfasste Seiten</span></div>
            <div class="nk-kpi-card__val">${esc(topPages.length)}</div>
            <div style="font-size:12px; color:var(--fg-muted);">Öffentliche HTML-Routen</div>
          </div>
          <div class="nk-kpi-card">
            <div class="nk-kpi-card__top"><span>Aktive Tage</span></div>
            <div class="nk-kpi-card__val">${esc(daily.length)}</div>
            <div style="font-size:12px; color:var(--fg-muted);">Letzte 14 Tage</div>
          </div>
        </div>

        ${daily.length ? `
        <div class="nk-table-card" style="padding:1.25rem;">
          <div class="nk-section-title" style="margin-bottom:1rem;">Aufrufe pro Tag</div>
          <div style="display:flex; align-items:flex-end; gap:0.6rem; height:120px;">
            ${daily.map((d) => {
              const h = Math.max(8, Math.round(((d.views || 0) / maxDay) * 100));
              return `
                <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:0.35rem; height:100%; justify-content:flex-end;">
                  <span style="font-size:11px; color:var(--fg-muted);">${esc(d.views)}</span>
                  <div style="width:100%; max-width:36px; height:${h}%; border-radius:6px 6px 2px 2px; background:var(--accent);"></div>
                  <span style="font-size:10px; color:var(--fg-subtle);">${esc(String(d.day).slice(5))}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>` : ''}

        <div class="nk-table-card">
          <div style="padding:0.85rem 1.15rem; border-bottom:1px solid var(--border);" class="nk-section-title">Beliebteste Seiten</div>
          ${topPages.length === 0 ? `<div style="padding:1.5rem; text-align:center; color:var(--fg-muted); font-size:13px;">Noch keine öffentlichen Seitenaufrufe erfasst — besuche einfach eine Seite auf deiner Website.</div>` : topPages.map((p) => `
            <div class="nk-page-row">
              <code style="font-size:13px; color:var(--fg);">${esc(p.path)}</code>
              <span class="nk-badge nk-badge--accent">${esc(p.views)} Aufrufe</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } catch {
    container.innerHTML = `<div class="nk-table-card" style="padding:1.5rem; color:#f87171;">Analytics nicht erreichbar.</div>`;
  }
}

let _geminiPollTimer = null;

function renderGeminiLiveWidget(prog) {
  let el = document.getElementById('nk-gemini-live-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'nk-gemini-live-toast';
    el.style.cssText = 'position:fixed; right:1.25rem; bottom:1.25rem; z-index:10050; width:min(360px, calc(100vw - 2rem)); background:var(--surface, #111117); border:1px solid var(--border-strong, rgba(255,255,255,0.16)); border-radius:14px; padding:0.95rem 1.05rem; box-shadow:0 18px 48px rgba(0,0,0,0.55); display:flex; flex-direction:column; gap:0.55rem; backdrop-filter:blur(12px);';
    document.body.appendChild(el);
  }
  const isErr = prog.phase === 'error' || Boolean(prog.error);
  const isDone = !prog.running && !isErr;
  const pct = Math.max(0, Math.min(100, Number(prog.percent || 0)));
  const accentCol = isErr ? '#f87171' : (isDone ? '#34d399' : 'var(--accent, #ba52ba)');
  el.style.borderColor = isErr ? 'rgba(248,113,113,0.45)' : (isDone ? 'rgba(52,211,153,0.45)' : 'var(--accent-border, rgba(186,82,186,0.45))');
  el.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
      <div style="font-size:12.5px; font-weight:700; color:var(--fg); display:flex; align-items:center; gap:0.4rem;">
        ${ci('sparkles', 14)} Gemini 3.8 Flash ${prog.running ? `<span style="color:var(--fg-muted); font-weight:600;">· ${pct}%</span>` : (isErr ? '<span style="color:#f87171;">· Fehler</span>' : '<span style="color:#34d399;">· Fertig</span>')}
      </div>
      <button type="button" id="nk-gemini-live-close" style="background:none; border:none; color:var(--fg-muted); cursor:pointer; font-size:15px; line-height:1; padding:0.1rem 0.25rem;" title="Ausblenden">✕</button>
    </div>
    <div style="font-size:12px; color:${isErr ? '#fca5a5' : 'var(--fg-muted)'}; line-height:1.45;">
      ${esc(prog.message || 'Arbeite…')}
    </div>
    <div style="height:5px; border-radius:999px; background:rgba(255,255,255,0.08); overflow:hidden;">
      <div style="height:100%; width:${pct}%; background:${accentCol}; border-radius:999px; transition:width 260ms ease;"></div>
    </div>
  `;
  el.querySelector('#nk-gemini-live-close')?.addEventListener('click', () => {
    el.remove();
    if (_geminiPollTimer) { clearInterval(_geminiPollTimer); _geminiPollTimer = null; }
  });
}

function startGeminiProgressPoll() {
  if (_geminiPollTimer) clearInterval(_geminiPollTimer);
  const tick = async () => {
    try {
      const res = await fetch('/api/v1/nordik/gemini/status', { cache: 'no-store' });
      if (!res.ok) return;
      const d = await res.json();
      const p = d?.progress;
      if (!p || !p.message) return;
      renderGeminiLiveWidget(p);
      if (!p.running) {
        clearInterval(_geminiPollTimer);
        _geminiPollTimer = null;
        if (p.phase === 'done') {
          if (state.systemSettings) state.systemSettings.gemini_key_verified = true;
          setTimeout(() => document.getElementById('nk-gemini-live-toast')?.remove(), 5500);
        }
      }
    } catch { /* ignore transient */ }
  };
  tick();
  _geminiPollTimer = setInterval(tick, 900);
}

function isTrulyTranslated(deItem, enItem) {
  if (!enItem) return false;
  try {
    return JSON.stringify(deItem) !== JSON.stringify(enItem);
  } catch {
    return false;
  }
}

function renderTranslationsAndPreviewView(container) {
  const pagesDeObj = state.pagesDe || {};
  const pagesEnObj = state.pagesEn || {};
  const pageKeysDe = Object.keys(pagesDeObj);
  const translatedPagesCount = pageKeysDe.filter((k) => isTrulyTranslated(pagesDeObj[k], pagesEnObj[k])).length;

  const projDe = state.projectsDe?.items || [];
  const projEn = state.projectsEn?.items || [];
  const projEnBySlug = new Map(projEn.map((p) => [p.slug, p]));
  const translatedProjCount = projDe.filter((p) => isTrulyTranslated(p, projEnBySlug.get(p.slug))).length;

  const memDe = state.membersDe?.items || [];
  const memEn = state.membersEn?.items || [];
  const memEnBySlug = new Map(memEn.map((m) => [m.slug, m]));
  const translatedMemCount = memDe.filter((m) => isTrulyTranslated(m, memEnBySlug.get(m.slug))).length;

  const pages = Object.entries(state.layout?.pages || {});
  const geminiSet = Boolean(state.systemSettings?.gemini_api_key_set || state.systemSettings?.gemini_api_key_configured);
  const geminiVerified = Boolean(state.systemSettings?.gemini_key_verified);
  const autoEn = String(state.systemSettings?.gemini_auto_translate_en || '0') === '1';

  const geminiBadgeText = geminiVerified
    ? '✓ Verifiziert (Gemini 3.8 Flash)'
    : (geminiSet ? 'Key gespeichert (ungetestet)' : 'Kein API-Key');
  const geminiBadgeStyle = geminiVerified
    ? ''
    : (geminiSet ? 'color:#fbbf24; border-color:rgba(251,191,36,0.35);' : 'color:var(--fg-muted);');

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1.25rem;">
      <div class="nk-table-card" style="padding:1.25rem; display:flex; flex-direction:column; gap:0.9rem; border-color:${geminiVerified ? 'rgba(52,211,153,0.35)' : (geminiSet ? 'rgba(var(--accent-rgb), 0.32)' : 'var(--border)')};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <div>
            <div class="nk-section-title" style="display:flex; align-items:center; gap:0.45rem;">${ci('sparkles', 15)} Gemini KI-Übersetzung (DE → EN)</div>
            <p style="margin:0.2rem 0 0; font-size:12.5px; color:var(--fg-muted);">
              Übersetzt alle deutschen Seiten, Projekte &amp; Mitglieder strukturerhaltend mit Google Gemini 3.8 Flash (URLs, Bilder, IDs &amp; Design bleiben unangetastet).
            </p>
          </div>
          <span class="nk-badge ${geminiVerified ? 'nk-badge--ok' : ''}" style="${geminiBadgeStyle}">
            ${geminiBadgeText}
          </span>
        </div>

        <label style="display:flex; align-items:center; gap:0.6rem; font-size:13px; color:var(--fg); cursor:pointer;">
          <input type="checkbox" id="nk-gemini-auto-en" ${autoEn ? 'checked' : ''} ${geminiSet ? '' : 'disabled'} style="width:16px; height:16px; accent-color:var(--accent);" />
          <span><strong>Automatisch bei jedem Speichern</strong> alle geänderten deutschen Seiten auf Englisch übersetzen (Live-Fortschritt unten rechts)</span>
        </label>

        <div style="display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">
          <button type="button" id="nk-gemini-translate-now" class="btn btn--primary btn--sm" ${geminiSet ? '' : 'disabled'}>
            ${ci('sparkles', 14)} Jetzt alle Seiten, Projekte &amp; Mitglieder auf Englisch übersetzen
          </button>
          ${!geminiSet ? `<span style="font-size:12px; color:var(--fg-muted);">Hinterlege deinen Gemini API-Key unter <strong>Einstellungen → Integrationen</strong>.</span>` : ''}
        </div>
      </div>

      <div class="nk-two-col">
        <div class="nk-table-card" style="padding:1.25rem; display:flex; flex-direction:column; gap:0.85rem;">
          <div class="nk-section-title">Echter Übersetzungs-Status (DE → EN)</div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem; border-radius:9px; background:var(--surface); border:1px solid var(--border);">
            <div><strong>Seiten:</strong> ${translatedPagesCount} / ${pageKeysDe.length} übersetzt</div>
            <span class="nk-badge ${translatedPagesCount === pageKeysDe.length && pageKeysDe.length > 0 ? 'nk-badge--ok' : ''}">${translatedPagesCount === pageKeysDe.length && pageKeysDe.length > 0 ? '✓ Vollständig' : `${pageKeysDe.length - translatedPagesCount} offen`}</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem; border-radius:9px; background:var(--surface); border:1px solid var(--border);">
            <div><strong>Projekte:</strong> ${translatedProjCount} / ${projDe.length} übersetzt</div>
            <span class="nk-badge ${translatedProjCount === projDe.length && projDe.length > 0 ? 'nk-badge--ok' : ''}">${translatedProjCount === projDe.length && projDe.length > 0 ? '✓ Vollständig' : `${projDe.length - translatedProjCount} offen`}</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem; border-radius:9px; background:var(--surface); border:1px solid var(--border);">
            <div><strong>Mitglieder:</strong> ${translatedMemCount} / ${memDe.length} übersetzt</div>
            <span class="nk-badge ${translatedMemCount === memDe.length && memDe.length > 0 ? 'nk-badge--ok' : ''}">${translatedMemCount === memDe.length && memDe.length > 0 ? '✓ Vollständig' : `${memDe.length - translatedMemCount} offen`}</span>
          </div>
        </div>

        <div class="nk-table-card" style="padding:1.25rem; display:flex; flex-direction:column; gap:0.85rem;">
          <div class="nk-section-title">Signierter Vorschau-Link (24h gültig)</div>
          <p style="margin:0; font-size:12.5px; color:var(--fg-muted);">Teile eine Seite per kryptografisch signiertem HMAC-Link mit deinem Team oder Kunden.</p>
          <div style="display:flex; gap:0.5rem;">
            <select id="nk-prev-path" style="flex:1;">
              ${pages.map(([k, cfg]) => `<option value="${esc(cfg.pathDe || `/de/${k}`)}">${esc(cfg.label || k)} (${esc(cfg.pathDe || `/de/${k}`)})</option>`).join('')}
            </select>
            <button type="button" id="nk-prev-gen" class="btn btn--primary btn--sm">Link erzeugen</button>
          </div>
          <div id="nk-prev-out" style="display:none; padding:0.65rem 0.85rem; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:12px; word-break:break-all;"></div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('nk-gemini-auto-en')?.addEventListener('change', async (e) => {
    const enabled = e.currentTarget.checked ? '1' : '0';
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({
          action: 'save_system_settings',
          csrf: state.csrf,
          systemSettings: { gemini_auto_translate_en: enabled },
        }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error || 'Speichern fehlgeschlagen');
      if (!state.systemSettings) state.systemSettings = {};
      state.systemSettings.gemini_auto_translate_en = enabled;
      toast(enabled === '1' ? '✓ Automatische Gemini-Übersetzung (DE → EN) aktiviert' : '✓ Automatische Gemini-Übersetzung deaktiviert');
    } catch (err) {
      toast('❌ ' + (err?.message || 'Speichern fehlgeschlagen'));
    }
  });

  document.getElementById('nk-gemini-translate-now')?.addEventListener('click', async (e) => {
    if (!(await nkConfirm('Alle deutschen Seiten, Projekte & Mitglieder jetzt mit Google Gemini 3.8 Flash auf Englisch übersetzen? Vorher wird automatisch ein Snapshot erstellt.', { title: 'Alle Seiten auf Englisch übersetzen', confirmLabel: 'Jetzt übersetzen' }))) return;
    const btn = e.currentTarget;
    btn.disabled = true;
    const orig = btn.innerHTML;
    btn.textContent = 'Übersetze mit Gemini… (Live-Status unten rechts)';
    startGeminiProgressPoll();
    try {
      const res = await fetch('/api/cms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
        body: JSON.stringify({ action: 'translate_all_en', csrf: state.csrf }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error || 'Übersetzung fehlgeschlagen');
      if (d.pagesEn) state.pagesEn = d.pagesEn;
      if (d.projectsEn) state.projectsEn = d.projectsEn;
      if (d.membersEn) state.membersEn = d.membersEn;
      if (state.systemSettings) state.systemSettings.gemini_key_verified = true;
      toast(`✓ Übersetzt: ${d.pagesTranslated || 0} Seiten, ${d.projectsTranslated || 0} Projekte, ${d.membersTranslated || 0} Mitglieder!`);
      renderTranslationsAndPreviewView(container);
    } catch (err) {
      toast('❌ ' + (err?.message || 'Übersetzung fehlgeschlagen'));
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  });

  document.getElementById('nk-sync-proj-en')?.addEventListener('click', () => {
    if (!state.projectsEn) state.projectsEn = { items: [] };
    missingProj.forEach((p) => state.projectsEn.items.push(JSON.parse(JSON.stringify(p))));
    markDirty();
    renderTranslationsAndPreviewView(container);
    toast(`✓ ${missingProj.length} Projekt(e) nach EN übernommen (jetzt noch speichern)`);
  });

  document.getElementById('nk-sync-mem-en')?.addEventListener('click', () => {
    if (!state.membersEn) state.membersEn = { items: [] };
    missingMem.forEach((m) => state.membersEn.items.push(JSON.parse(JSON.stringify(m))));
    markDirty();
    renderTranslationsAndPreviewView(container);
    toast(`✓ ${missingMem.length} Mitglied(er) nach EN übernommen (jetzt noch speichern)`);
  });

  document.getElementById('nk-prev-gen')?.addEventListener('click', async () => {
    const path = document.getElementById('nk-prev-path')?.value || '/de/';
    const res = await fetch('/api/v1/nordik/preview-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path, ttl_hours: 24 }),
    });
    const d = await res.json();
    if (d.ok && d.url) {
      const full = location.origin + d.url;
      navigator.clipboard?.writeText(full);
      const out = document.getElementById('nk-prev-out');
      if (out) { out.textContent = full; out.style.display = 'block'; }
      toast('✓ Signierter 24h-Vorschaulink kopiert!');
    }
  });
}

function renderGlobalSymbolsView(container) {
  if (!state.site) state.site = {};
  if (!Array.isArray(state.site.globalSymbols)) state.site.globalSymbols = [];
  const symbols = state.site.globalSymbols;

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem; width:100%;">
      <div class="nk-subtab-bar">
        <p>Wiederverwendbare globale Bausteine (z. B. CTA-Banner, Ankündigungsleisten) — einmal ändern, überall aktuell.</p>
        <button type="button" id="nk-sym-toggle" class="btn btn--primary btn--sm">+ Globaler Block</button>
      </div>
      <div id="nk-sym-form" class="nk-table-card" hidden style="padding:1.15rem 1.25rem;">
        <div style="display:grid; grid-template-columns:1fr 1.6fr auto; gap:0.65rem; align-items:end;">
          <div class="cms-field" style="margin:0;">
            <label>Name</label>
            <input type="text" id="nk-sym-name" placeholder="z. B. Haupt-CTA Banner" style="height:36px;" />
          </div>
          <div class="cms-field" style="margin:0;">
            <label>Text / Inhalt</label>
            <input type="text" id="nk-sym-text" placeholder="Kurzer Banner- oder CTA-Text…" style="height:36px;" />
          </div>
          <button type="button" id="nk-sym-save" class="btn btn--primary btn--sm" style="height:36px;">Anlegen</button>
        </div>
      </div>
      <div class="nk-table-card">
        ${symbols.length === 0 ? `<div style="padding:1.75rem; text-align:center; color:var(--fg-muted); font-size:13px;">Noch keine globalen Blöcke angelegt.</div>` : symbols.map((sym, idx) => `
          <div class="nk-page-row">
            <div class="nk-page-row__info">
              <div class="nk-page-row__title">${esc(sym.name)} <span class="nk-badge">${esc(sym.kind || 'cta')}</span></div>
              <div class="nk-page-row__meta">${esc(sym.text || '')}</div>
            </div>
            <button type="button" class="btn btn--secondary btn--sm nk-btn-danger" data-del-sym="${idx}">Löschen</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('nk-sym-toggle')?.addEventListener('click', () => {
    const form = document.getElementById('nk-sym-form');
    if (!form) return;
    form.hidden = !form.hidden;
    if (!form.hidden) document.getElementById('nk-sym-name')?.focus();
  });

  document.getElementById('nk-sym-save')?.addEventListener('click', () => {
    const name = document.getElementById('nk-sym-name')?.value.trim() || '';
    const text = document.getElementById('nk-sym-text')?.value.trim() || '';
    if (!name) { toast('Bitte einen Namen eingeben.'); return; }
    symbols.push({ id: `sym_${Date.now().toString(36)}`, name, kind: 'cta', text });
    markDirty();
    renderGlobalSymbolsView(container);
    toast(`✓ Globaler Block „${name}“ angelegt`);
  });

  container.querySelectorAll('[data-del-sym]').forEach((btn) => {
    btn.addEventListener('click', () => {
      symbols.splice(Number(btn.getAttribute('data-del-sym')), 1);
      markDirty();
      renderGlobalSymbolsView(container);
    });
  });
}

function defaultDesignTokens() {
  return {
    accent: '#c062f0',
    accentHover: '#cf78fa',
    bg: '#08080c',
    surface: '#111117',
    fg: '#f4f4f6',
    fgMuted: '#9898a6',
    borderOpacity: 10,
    fontDisplay: 'Parkinsans, system-ui, sans-serif',
    fontBody: 'system-ui, -apple-system, sans-serif',
    fontScale: 100,
    lineHeight: 1.6,
    headingTracking: -0.02,
    headingWeight: 700,
    radiusCard: 14,
    radiusBtn: 999,
    containerWidth: 1200,
    sectionGap: 84,
    shadowStrength: 35,
    glassBlur: 12,
    glowOpacity: 16,
    motionMs: 220,
    customCss: '',
  };
}

function renderDesignTokensEditor(sidebar) {
  if (!state.site) state.site = {};
  state.site.designTokens = { ...defaultDesignTokens(), ...(state.site.designTokens || {}) };
  const dt = state.site.designTokens;
  const sub = state.designSubTab || 'colors';

  const PRESETS = [
    { name: 'Gamet Flow', accent: '#c062f0', accentHover: '#cf78fa', bg: '#08080c', surface: '#111117', radiusCard: 14, radiusBtn: 999, glowOpacity: 16 },
    { name: 'Nordic Ice', accent: '#60a5fa', accentHover: '#93c5fd', bg: '#090d16', surface: '#111827', radiusCard: 10, radiusBtn: 8, glowOpacity: 12 },
    { name: 'Monochrome Pro', accent: '#ffffff', accentHover: '#d4d4d8', bg: '#09090b', surface: '#141417', radiusCard: 6, radiusBtn: 6, glowOpacity: 4 },
    { name: 'Emerald Studio', accent: '#10b981', accentHover: '#34d399', bg: '#070d0b', surface: '#0f1a16', radiusCard: 16, radiusBtn: 999, glowOpacity: 14 },
    { name: 'Amber Craft', accent: '#f59e0b', accentHover: '#fbbf24', bg: '#0c0a08', surface: '#17130f', radiusCard: 12, radiusBtn: 10, glowOpacity: 12 },
  ];

  const FONT_OPTS = [
    ['Parkinsans, system-ui, sans-serif', 'Parkinsans (Brand)'],
    ['Inter, system-ui, sans-serif', 'Inter (Enterprise)'],
    ['system-ui, -apple-system, sans-serif', 'System UI (Native)'],
    ['"Space Grotesk", system-ui, sans-serif', 'Space Grotesk'],
    ['"Plus Jakarta Sans", system-ui, sans-serif', 'Plus Jakarta Sans'],
    ['Georgia, "Times New Roman", serif', 'Editorial Serif'],
    ['ui-monospace, SFMono-Regular, monospace', 'Tech Monospace'],
  ];

  const buildGeneratedCss = () => `:root {\n  --accent: ${dt.accent};\n  --accent-hover: ${dt.accentHover};\n  --bg: ${dt.bg};\n  --bg-card: ${dt.surface};\n  --fg: ${dt.fg};\n  --fg-muted: ${dt.fgMuted};\n  --border: rgba(255,255,255,${(dt.borderOpacity / 100).toFixed(2)});\n  --font-display: ${dt.fontDisplay};\n  --font-sans: ${dt.fontBody};\n  --radius-lg: ${dt.radiusCard}px;\n  --radius-btn: ${dt.radiusBtn}px;\n  --container-max: ${dt.containerWidth}px;\n  --section-gap: ${dt.sectionGap}px;\n  --glass-blur: ${dt.glassBlur}px;\n  --dur-base: ${dt.motionMs}ms;\n}`;

  const dtTabs = [
    ['colors', 'Farben'],
    ['typo', 'Typografie'],
    ['layout', 'Layout & Radien'],
    ['effects', 'Effekte & Motion'],
    ['css', 'Custom CSS'],
  ];

  const currentUiTheme = (document.documentElement.getAttribute('data-ui-theme') || state.systemSettings?.nordik_ui_theme || 'default') === 'nordic' ? 'nordic' : 'default';

  sidebar.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1.35rem;">
      <!-- CMS-Oberflächen-Farbwelt (Studio Magenta vs. Nordik Blau) -->
      <div class="nk-table-card" style="padding:1rem 1.25rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
        <div>
          <div style="font-size:13px; font-weight:700; color:var(--fg);">Nordik CMS-Oberfläche (Farbwelt)</div>
          <div style="font-size:12px; color:var(--fg-muted);">Gilt für dein Admin-Dashboard (Dark &amp; Light Mode) — öffentliche Website bleibt unberührt.</div>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="nk-pill-btn ${currentUiTheme === 'default' ? 'is-active' : ''}" data-nk-ui-theme="default" style="padding:0.42rem 0.9rem; ${currentUiTheme === 'default' ? 'border-color:#ba52ba; background:rgba(186,82,186,0.16); color:var(--fg); font-weight:600;' : ''}">
            <span style="width:10px; height:10px; border-radius:999px; background:#ba52ba; display:inline-block;"></span>
            <span>Studio Standard (Magenta)</span>
          </button>
          <button type="button" class="nk-pill-btn ${currentUiTheme === 'nordic' ? 'is-active' : ''}" data-nk-ui-theme="nordic" style="padding:0.42rem 0.9rem; ${currentUiTheme === 'nordic' ? 'border-color:#7db4ff; background:rgba(125,180,255,0.16); color:var(--fg); font-weight:600;' : ''}">
            <span style="width:10px; height:10px; border-radius:999px; background:#7db4ff; display:inline-block;"></span>
            <span>Nordik-Farbwelt (Fjord Night / Oslo)</span>
          </button>
        </div>
      </div>

      <!-- Presets + Aktionen -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
          ${PRESETS.map((pr, pi) => `
            <button type="button" class="nk-pill-btn" data-dt-preset="${pi}" style="padding:0.38rem 0.78rem;">
              <span style="width:10px; height:10px; border-radius:999px; background:${esc(pr.accent)}; display:inline-block;"></span>
              <span>${esc(pr.name)}</span>
            </button>
          `).join('')}
        </div>
        <div style="display:flex; gap:0.45rem;">
          <button type="button" id="nk-dt-copy-css" class="btn btn--secondary btn--sm">CSS kopieren</button>
          <button type="button" id="nk-dt-reset" class="btn btn--secondary btn--sm">↺ Standardwerte</button>
        </div>
      </div>

      <!-- Luftiges 2-Spalten-Studio: Links saubere Tab-Karte, Rechts große Live-Bühne -->
      <div class="nk-two-col" style="gap:1.5rem; align-items:start;">
        <div class="nk-table-card" style="padding:1.35rem 1.45rem; display:flex; flex-direction:column; gap:1.15rem;">
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; padding-bottom:0.85rem; border-bottom:1px solid var(--border);">
            ${dtTabs.map(([id, lbl]) => `
              <button type="button" class="nk-filter-pill ${sub === id ? 'is-active' : ''}" data-dt-sub="${id}">${lbl}</button>
            `).join('')}
          </div>

          ${sub === 'colors' ? `
            <div class="cms-grid-2" style="gap:1rem;">
              <div class="cms-field" style="margin:0;"><label>Primär-Akzent</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="accent" value="${esc(dt.accent)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="accent" value="${esc(dt.accent)}" style="flex:1;" /></div></div>
              <div class="cms-field" style="margin:0;"><label>Akzent-Hover</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="accentHover" value="${esc(dt.accentHover)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="accentHover" value="${esc(dt.accentHover)}" style="flex:1;" /></div></div>
              <div class="cms-field" style="margin:0;"><label>Canvas-Hintergrund</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="bg" value="${esc(dt.bg)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="bg" value="${esc(dt.bg)}" style="flex:1;" /></div></div>
              <div class="cms-field" style="margin:0;"><label>Karten-Fläche</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="surface" value="${esc(dt.surface)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="surface" value="${esc(dt.surface)}" style="flex:1;" /></div></div>
              <div class="cms-field" style="margin:0;"><label>Primärtext</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="fg" value="${esc(dt.fg)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="fg" value="${esc(dt.fg)}" style="flex:1;" /></div></div>
              <div class="cms-field" style="margin:0;"><label>Sekundärtext</label><div style="display:flex;gap:0.5rem;"><input type="color" data-dt-color="fgMuted" value="${esc(dt.fgMuted)}" style="width:44px;height:38px;padding:2px;" /><input type="text" data-dt-key="fgMuted" value="${esc(dt.fgMuted)}" style="flex:1;" /></div></div>
            </div>
            <div class="cms-field" style="margin:0.25rem 0 0;">
              <label style="display:flex;justify-content:space-between;"><span>Rahmen-Sichtbarkeit (Border Opacity)</span><span data-dt-lbl="borderOpacity">${esc(dt.borderOpacity)}%</span></label>
              <input type="range" data-dt-range="borderOpacity" data-unit="%" min="0" max="40" step="1" value="${esc(dt.borderOpacity)}" />
            </div>
          ` : ''}

          ${sub === 'typo' ? `
            <div class="cms-grid-2" style="gap:1rem;">
              <div class="cms-field" style="margin:0;">
                <label>Überschriften-Schrift</label>
                <select data-dt-key="fontDisplay">${FONT_OPTS.map(([v, l]) => `<option value="${esc(v)}" ${dt.fontDisplay === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
              </div>
              <div class="cms-field" style="margin:0;">
                <label>Fließtext-Schrift</label>
                <select data-dt-key="fontBody">${FONT_OPTS.map(([v, l]) => `<option value="${esc(v)}" ${dt.fontBody === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
              </div>
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Basis-Schriftgröße</span><span data-dt-lbl="fontScale">${esc(dt.fontScale)}%</span></label>
              <input type="range" data-dt-range="fontScale" data-unit="%" min="85" max="120" step="1" value="${esc(dt.fontScale)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Zeilenhöhe (Line Height)</span><span data-dt-lbl="lineHeight">${esc(dt.lineHeight)}</span></label>
              <input type="range" data-dt-range="lineHeight" data-unit="" min="1.2" max="2.0" step="0.05" value="${esc(dt.lineHeight)}" />
            </div>
            <div class="cms-grid-2" style="gap:1rem;">
              <div class="cms-field" style="margin:0;">
                <label style="display:flex;justify-content:space-between;"><span>Tracking</span><span data-dt-lbl="headingTracking">${esc(dt.headingTracking)}em</span></label>
                <input type="range" data-dt-range="headingTracking" data-unit="em" min="-0.05" max="0.08" step="0.005" value="${esc(dt.headingTracking)}" />
              </div>
              <div class="cms-field" style="margin:0;">
                <label style="display:flex;justify-content:space-between;"><span>Stärke</span><span data-dt-lbl="headingWeight">${esc(dt.headingWeight)}</span></label>
                <input type="range" data-dt-range="headingWeight" data-unit="" min="500" max="800" step="100" value="${esc(dt.headingWeight)}" />
              </div>
            </div>
          ` : ''}

          ${sub === 'layout' ? `
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Karten-Eckenradius</span><span data-dt-lbl="radiusCard">${esc(dt.radiusCard)}px</span></label>
              <input type="range" data-dt-range="radiusCard" data-unit="px" min="0" max="32" step="1" value="${esc(dt.radiusCard)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Button-Rundung</span><span data-dt-lbl="radiusBtn">${esc(dt.radiusBtn)}px</span></label>
              <input type="range" data-dt-range="radiusBtn" data-unit="px" min="0" max="32" step="1" value="${Math.min(32, Number(dt.radiusBtn || 12))}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Max. Container-Breite</span><span data-dt-lbl="containerWidth">${esc(dt.containerWidth)}px</span></label>
              <input type="range" data-dt-range="containerWidth" data-unit="px" min="960" max="1600" step="20" value="${esc(dt.containerWidth)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Sektions-Abstand (Vertikal)</span><span data-dt-lbl="sectionGap">${esc(dt.sectionGap)}px</span></label>
              <input type="range" data-dt-range="sectionGap" data-unit="px" min="32" max="140" step="4" value="${esc(dt.sectionGap)}" />
            </div>
          ` : ''}

          ${sub === 'effects' ? `
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Ambient-Glow-Stärke</span><span data-dt-lbl="glowOpacity">${esc(dt.glowOpacity)}%</span></label>
              <input type="range" data-dt-range="glowOpacity" data-unit="%" min="0" max="40" step="1" value="${esc(dt.glowOpacity)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Schatten-Tiefe</span><span data-dt-lbl="shadowStrength">${esc(dt.shadowStrength)}%</span></label>
              <input type="range" data-dt-range="shadowStrength" data-unit="%" min="0" max="100" step="5" value="${esc(dt.shadowStrength)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Glassmorphism Blur</span><span data-dt-lbl="glassBlur">${esc(dt.glassBlur)}px</span></label>
              <input type="range" data-dt-range="glassBlur" data-unit="px" min="0" max="28" step="1" value="${esc(dt.glassBlur)}" />
            </div>
            <div class="cms-field" style="margin:0;">
              <label style="display:flex;justify-content:space-between;"><span>Animations-Dauer (0 = aus)</span><span data-dt-lbl="motionMs">${esc(dt.motionMs)}ms</span></label>
              <input type="range" data-dt-range="motionMs" data-unit="ms" min="0" max="450" step="10" value="${esc(dt.motionMs)}" />
            </div>
          ` : ''}

          ${sub === 'css' ? `
            <div class="cms-field" style="margin:0;">
              <label>Eigenes Custom CSS (wird global auf der Website geladen)</label>
              <textarea id="nk-dt-custom-css" rows="7" style="font-family:ui-monospace,monospace; font-size:12px;" placeholder="/* Eigene CSS-Regeln */">${esc(dt.customCss || '')}</textarea>
            </div>
          ` : ''}
        </div>

        <!-- Große Live-Vorschau-Bühne -->
        <div style="position:sticky; top:0; display:flex; flex-direction:column; gap:1rem;">
          <div id="nk-dt-stage" style="padding:1.75rem; border-radius:16px; border:1px solid var(--border-strong); background:${esc(dt.bg)}; color:${esc(dt.fg)}; font-family:${esc(dt.fontBody)}; font-size:${esc(dt.fontScale)}%; line-height:${esc(dt.lineHeight)};">
            <div class="nk-date-eyebrow" style="color:${esc(dt.accent)}; margin-bottom:0.65rem;">LIVE DESIGN-VORSCHAU</div>
            <div id="nk-dt-preview-card" style="padding:1.5rem; background:${esc(dt.surface)}; border:1px solid rgba(255,255,255,${(dt.borderOpacity / 100).toFixed(2)}); border-radius:${esc(dt.radiusCard)}px; box-shadow:0 20px 50px rgba(0,0,0,${(dt.shadowStrength / 100).toFixed(2)});">
              <h3 id="nk-dt-prev-h" style="margin:0 0 0.5rem; font-family:${esc(dt.fontDisplay)}; font-weight:${esc(dt.headingWeight)}; letter-spacing:${esc(dt.headingTracking)}em; font-size:1.4em; color:${esc(dt.fg)};">Gamet Studios Nordik</h3>
              <p id="nk-dt-prev-p" style="margin:0 0 1.25rem; color:${esc(dt.fgMuted)}; font-size:0.92em;">
                Jede Änderung wirkt beim Speichern sofort live auf deiner gesamten öffentlichen Website.
              </p>
              <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                <span id="nk-dt-preview-btn" style="display:inline-flex; padding:0.5rem 1.15rem; border-radius:${esc(dt.radiusBtn)}px; background:${esc(dt.accent)}; color:#fff; font-weight:600; font-size:0.85em;">Primärer Button</span>
                <span id="nk-dt-preview-btn2" style="display:inline-flex; padding:0.5rem 1.1rem; border-radius:${esc(dt.radiusBtn)}px; border:1px solid rgba(255,255,255,${(dt.borderOpacity / 100).toFixed(2)}); color:${esc(dt.fg)}; font-weight:500; font-size:0.85em;">Sekundär</span>
              </div>
            </div>
          </div>
          <pre id="nk-dt-css-out" style="margin:0; padding:0.9rem 1rem; border-radius:10px; border:1px solid var(--border); background:var(--bg-card); color:var(--fg-muted); font-size:11px; overflow:auto; max-height:175px;">${esc(buildGeneratedCss())}</pre>
        </div>
      </div>
    </div>
  `;

  sidebar.querySelectorAll('[data-nk-ui-theme]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const style = btn.getAttribute('data-nk-ui-theme') === 'nordic' ? 'nordic' : 'default';
      applyNordikUiTheme(style);
      if (!state.systemSettings) state.systemSettings = {};
      state.systemSettings.nordik_ui_theme = style;
      renderDesignTokensEditor(sidebar);
      try {
        const res = await fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf },
          body: JSON.stringify({
            action: 'save_system_settings',
            csrf: state.csrf,
            systemSettings: { nordik_ui_theme: style },
          }),
        });
        const d = await res.json().catch(() => ({}));
        if (!res.ok || !d.ok) {
          toast('⚠ Farbwelt lokal umgeschaltet, Speichern auf dem Server fehlgeschlagen');
          return;
        }
      } catch {
        toast('⚠ Farbwelt lokal umgeschaltet, Server nicht erreichbar');
        return;
      }
      toast(style === 'nordic' ? '✓ Nordik-Farbwelt (Fjord Night / Oslo Snow) gespeichert' : '✓ Studio Standard (Magenta) gespeichert');
    });
  });

  sidebar.querySelectorAll('[data-dt-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.designSubTab = btn.getAttribute('data-dt-sub') || 'colors';
      renderDesignTokensEditor(sidebar);
    });
  });

  const syncStage = () => {
    const stage = document.getElementById('nk-dt-stage');
    const card = document.getElementById('nk-dt-preview-card');
    const h = document.getElementById('nk-dt-prev-h');
    const p = document.getElementById('nk-dt-prev-p');
    const b1 = document.getElementById('nk-dt-preview-btn');
    const b2 = document.getElementById('nk-dt-preview-btn2');
    const out = document.getElementById('nk-dt-css-out');
    const bOp = (dt.borderOpacity / 100).toFixed(2);
    if (stage) {
      stage.style.background = `radial-gradient(ellipse 80% 70% at 20% 0%, ${dt.accent}${Math.round((dt.glowOpacity / 100) * 255).toString(16).padStart(2, '0')}, transparent 70%), ${dt.bg}`;
      stage.style.color = dt.fg;
      stage.style.fontFamily = dt.fontBody;
      stage.style.fontSize = `${dt.fontScale}%`;
      stage.style.lineHeight = String(dt.lineHeight);
    }
    if (card) {
      card.style.background = dt.surface;
      card.style.borderColor = `rgba(255,255,255,${bOp})`;
      card.style.borderRadius = `${dt.radiusCard}px`;
      card.style.boxShadow = `0 20px 50px rgba(0,0,0,${(dt.shadowStrength / 100).toFixed(2)})`;
    }
    if (h) {
      h.style.fontFamily = dt.fontDisplay;
      h.style.fontWeight = String(dt.headingWeight);
      h.style.letterSpacing = `${dt.headingTracking}em`;
      h.style.color = dt.fg;
    }
    if (p) p.style.color = dt.fgMuted;
    if (b1) {
      b1.style.background = dt.accent;
      b1.style.borderRadius = `${dt.radiusBtn}px`;
      b1.style.color = dt.accent.toLowerCase() === '#ffffff' ? '#09090b' : '#ffffff';
    }
    if (b2) {
      b2.style.borderColor = `rgba(255,255,255,${bOp})`;
      b2.style.borderRadius = `${dt.radiusBtn}px`;
      b2.style.color = dt.fg;
    }
    if (out) out.textContent = buildGeneratedCss();
    markDirty();
  };

  sidebar.querySelectorAll('[data-dt-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pr = PRESETS[Number(btn.getAttribute('data-dt-preset'))];
      if (!pr) return;
      Object.assign(dt, pr);
      markDirty();
      renderDesignTokensEditor(sidebar);
      toast(`✓ Preset „${pr.name}“ angewendet`);
    });
  });

  sidebar.querySelectorAll('[data-dt-color]').forEach((inp) => {
    const k = inp.getAttribute('data-dt-color');
    inp.addEventListener('input', () => {
      dt[k] = inp.value;
      const txt = sidebar.querySelector(`[data-dt-key="${k}"]`);
      if (txt) txt.value = dt[k];
      syncStage();
    });
  });

  sidebar.querySelectorAll('[data-dt-key]').forEach((inp) => {
    const k = inp.getAttribute('data-dt-key');
    inp.addEventListener('input', () => {
      dt[k] = inp.value;
      const col = sidebar.querySelector(`[data-dt-color="${k}"]`);
      if (col && /^#[0-9a-f]{6}$/i.test(inp.value.trim())) col.value = inp.value.trim();
      syncStage();
    });
  });

  sidebar.querySelectorAll('[data-dt-range]').forEach((inp) => {
    const k = inp.getAttribute('data-dt-range');
    const unit = inp.getAttribute('data-unit') || '';
    inp.addEventListener('input', () => {
      dt[k] = Number(inp.value);
      const lbl = sidebar.querySelector(`[data-dt-lbl="${k}"]`);
      if (lbl) lbl.textContent = `${dt[k]}${unit}`;
      syncStage();
    });
  });

  document.getElementById('nk-dt-custom-css')?.addEventListener('input', (e) => {
    dt.customCss = e.target.value;
    markDirty();
  });

  document.getElementById('nk-dt-copy-css')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(buildGeneratedCss());
    toast('✓ CSS-Tokens in die Zwischenablage kopiert');
  });

  document.getElementById('nk-dt-reset')?.addEventListener('click', () => {
    state.site.designTokens = defaultDesignTokens();
    markDirty();
    renderDesignTokensEditor(sidebar);
    toast('↺ Alle Design-Tokens auf Standard zurückgesetzt');
  });
}

function injectRustMediaUploadBar(sidebar) {
  if (!document.getElementById('nk-rust-upload-bar')) {
    const bar = document.createElement('div');
    bar.id = 'nk-rust-upload-bar';
    bar.style.cssText = 'margin:0 auto 1rem; max-width:1220px; width:100%; display:flex; align-items:center; justify-content:flex-end; gap:0.55rem; flex-wrap:wrap;';
    bar.innerHTML = `
      <select id="nk-rust-up-ns" style="height:36px; font-size:12.5px;">
        <option value="backgrounds">Hintergründe</option>
        <option value="projects">Projekte</option>
        <option value="members">Mitglieder</option>
        <option value="journal">Journal</option>
        <option value="icons">Logos &amp; Icons</option>
        <option value="og">OG / Social-Vorschau</option>
      </select>
      <label class="btn btn--primary btn--sm" style="cursor:pointer; height:36px; display:inline-flex; align-items:center;">
        ↑ Bild optimieren &amp; hochladen
        <input type="file" id="nk-rust-up-file" accept="image/png,image/jpeg,image/webp,image/gif" multiple style="display:none;" />
      </label>
    `;
    sidebar.prepend(bar);

    const uploadMediaFiles = async (files, ns) => {
      const list = Array.from(files || []).filter(Boolean);
      if (!list.length) return;
      let okCount = 0;
      for (const file of list) {
        try {
          const buf = await file.arrayBuffer();
          const res = await fetch('/api/v1/media/upload', {
            method: 'POST',
            headers: { 'X-Upload-Namespace': ns, 'Content-Type': 'application/octet-stream' },
            body: buf,
          });
          const data = await res.json();
          if (!res.ok || !data.ok) throw new Error(data.error || 'Upload fehlgeschlagen');
          okCount += 1;
        } catch (err) {
          toast('❌ ' + (err?.message || 'Upload fehlgeschlagen'));
        }
      }
      if (okCount > 0) {
        toast(`✓ ${okCount} Bild${okCount > 1 ? 'er' : ''} optimiert & in „${ns}“ hochgeladen`);
      }
    };

    document.getElementById('nk-rust-up-file')?.addEventListener('change', async (e) => {
      const ns = document.getElementById('nk-rust-up-ns')?.value || 'backgrounds';
      await uploadMediaFiles(e.target.files, ns);
      e.target.value = '';
    });

    // Dynamisches Drop-Gitter-Overlay (erscheint NUR wenn Files ins Fenster gezogen werden)
    if (!window.__nkMediaDropOverlayBound) {
      window.__nkMediaDropOverlayBound = true;
      let hideTimer = null;
      const folders = [
        ['backgrounds', 'Hintergründe', 'Hero & Seiten-Hintergründe'],
        ['icons', 'Logos & Icons', 'Markenlogos & Symbole'],
        ['projects', 'Projekte', 'Projekt-Cover & Medien'],
        ['members', 'Mitglieder', 'Team-Portraits'],
        ['journal', 'Journal', 'Artikel-Cover & Bilder'],
        ['og', 'OG / Social-Vorschau', 'Share-Karten'],
      ];

      const hideOverlay = () => {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        const ov = document.getElementById('nk-media-drop-overlay');
        if (ov) {
          ov.hidden = true;
          ov.querySelectorAll('.is-over').forEach((el) => el.classList.remove('is-over'));
        }
      };

      const bumpHideTimer = () => {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(hideOverlay, 450);
      };

      const ensureOverlay = () => {
        let ov = document.getElementById('nk-media-drop-overlay');
        if (ov) return ov;
        ov = document.createElement('div');
        ov.id = 'nk-media-drop-overlay';
        ov.className = 'nk-media-drop-overlay';
        ov.hidden = true;
        ov.innerHTML = `
          <div class="nk-media-drop-overlay__head">
            <h2 class="nk-media-drop-overlay__title">Dateien in einen Ordner ziehen</h2>
            <p class="nk-media-drop-overlay__sub">Lasse deine Bilder auf einer Kachel los — sie werden automatisch optimiert &amp; gespeichert.</p>
          </div>
          <div class="nk-media-drop-grid">
            ${folders.map(([key, name, hint]) => `
              <div class="nk-media-drop-tile" data-nk-drop-ns="${key}">
                <div class="nk-media-drop-tile__icon">📁</div>
                <div class="nk-media-drop-tile__name">${name}</div>
                <div class="nk-media-drop-tile__hint">${hint}</div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn--secondary btn--sm" id="nk-media-drop-close">× Schließen (Esc)</button>
        `;
        ov.querySelectorAll('[data-nk-drop-ns]').forEach((tile) => {
          tile.addEventListener('dragover', (e) => {
            e.preventDefault();
            tile.classList.add('is-over');
            bumpHideTimer();
          });
          tile.addEventListener('dragleave', () => tile.classList.remove('is-over'));
          tile.addEventListener('drop', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            hideOverlay();
            const ns = tile.getAttribute('data-nk-drop-ns') || 'backgrounds';
            await uploadMediaFiles(e.dataTransfer?.files, ns);
          });
        });
        ov.addEventListener('dragover', (e) => {
          e.preventDefault();
          bumpHideTimer();
        });
        ov.addEventListener('drop', (e) => {
          e.preventDefault();
          hideOverlay();
        });
        ov.addEventListener('click', (e) => {
          if (e.target === ov || e.target.closest('#nk-media-drop-close')) {
            hideOverlay();
          }
        });
        document.body.appendChild(ov);
        return ov;
      };

      const isOsFileDrag = (e) => {
        const types = Array.from(e.dataTransfer?.types || []);
        return types.includes('Files');
      };

      window.addEventListener('dragenter', (e) => {
        if (state.tab !== 'media' || !isOsFileDrag(e)) return;
        ensureOverlay().hidden = false;
        bumpHideTimer();
      });
      window.addEventListener('dragover', (e) => {
        if (state.tab !== 'media' || !isOsFileDrag(e)) return;
        e.preventDefault();
        ensureOverlay().hidden = false;
        bumpHideTimer();
      });
      window.addEventListener('drop', hideOverlay);
      window.addEventListener('blur', hideOverlay);
      document.addEventListener('click', (e) => {
        if (e.target.closest?.('.nk-nav-item')) hideOverlay();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideOverlay();
      });
    }
  }
}

function injectEmailTemplatesCard(container) {
  if (!container || container.querySelector('#nk-email-tpl-card')) return;
  if (!state.site) state.site = {};
  if (!state.site.emailTemplates) {
    state.site.emailTemplates = {
      contactSubject: 'Danke für deine Nachricht an Gamet Studios',
      contactBody: 'Hallo {name},\n\nvielen Dank für deine Anfrage. Wir melden uns schnellstmöglich bei dir!\n\nBeste Grüße\nGamet Studios',
      careersSubject: 'Deine Bewerbung bei Gamet Studios',
      careersBody: 'Hallo {name},\n\nvielen Dank für deine Bewerbung! Unser Team schaut sich dein Profil in Ruhe an.\n\nBeste Grüße\nGamet Studios',
    };
  }
  const tpl = state.site.emailTemplates;
  const card = document.createElement('div');
  card.id = 'nk-email-tpl-card';
  card.className = 'cms-card';
  card.style.marginTop = '1rem';
  card.innerHTML = `
    <h3 class="cms-card__title" style="font-size:14px; font-weight:700;">E-Mail-Antwortvorlagen (Kontakt &amp; Bewerbung)</h3>
    <p style="font-size:12.5px;">Bearbeite die Standard-Texte für automatische Eingangsbestätigungen. Platzhalter: <code>{name}</code>.</p>
    <div class="cms-grid-2" style="gap:0.9rem;">
      <div class="cms-field" style="margin:0;">
        <label>Betreff (Kontakt)</label>
        <input type="text" data-etpl="contactSubject" value="${esc(tpl.contactSubject || '')}" />
      </div>
      <div class="cms-field" style="margin:0;">
        <label>Betreff (Bewerbung)</label>
        <input type="text" data-etpl="careersSubject" value="${esc(tpl.careersSubject || '')}" />
      </div>
      <div class="cms-field" style="margin:0;">
        <label>Nachricht (Kontakt)</label>
        <textarea rows="4" data-etpl="contactBody">${esc(tpl.contactBody || '')}</textarea>
      </div>
      <div class="cms-field" style="margin:0;">
        <label>Nachricht (Bewerbung)</label>
        <textarea rows="4" data-etpl="careersBody">${esc(tpl.careersBody || '')}</textarea>
      </div>
    </div>
  `;
  container.appendChild(card);
  card.querySelectorAll('[data-etpl]').forEach((inp) => {
    inp.addEventListener('input', () => {
      tpl[inp.getAttribute('data-etpl')] = inp.value;
      markDirty();
    });
  });
}

// Live Echtzeit-SSE-Verbindung (/api/v1/events/stream)
// + Universelle Drag-&-Drop Rust-WebP Upload-Zonen (Projekte, Mitglieder, Journal)
// + Postfach Filter & CSV-Export Delegator
function attachNkDropUploadZones(root) {
  if (!root) return;
  const targets = [
    { sel: '#cms-p-img', ns: 'projects', label: 'Projekt-Cover hierher ziehen oder klicken' },
    { sel: '[data-m="photo"]', ns: 'members', label: 'Mitglieder-Portrait hierher ziehen oder klicken' },
    { sel: '#cms-j-cover-input', ns: 'journal', label: 'Artikel-Cover hierher ziehen oder klicken' },
  ];

  targets.forEach(({ sel, ns, label }) => {
    const inp = root.querySelector(sel);
    if (!inp || inp.dataset.nkDropBound) return;
    inp.dataset.nkDropBound = '1';

    const zone = document.createElement('div');
    zone.className = 'nk-dropzone';
    const renderThumb = (src) => src
      ? `<img class="nk-dropzone__thumb" src="${esc(src)}" alt="Vorschau" />`
      : `<div class="nk-dropzone__thumb">↑</div>`;

    zone.innerHTML = `
      <span class="nk-dropzone__thumb-wrap">${renderThumb(inp.value)}</span>
      <div class="nk-dropzone__meta">
        <div class="nk-dropzone__title">${label}</div>
        <div class="nk-dropzone__sub">PNG, JPG, WebP, GIF · Automatische Rust WebP-Komprimierung &amp; EXIF-Entfernung</div>
      </div>
      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
    `;
    inp.parentNode?.insertBefore(zone, inp);

    const fileInput = zone.querySelector('input[type="file"]');
    const thumbWrap = zone.querySelector('.nk-dropzone__thumb-wrap');

    const uploadFile = async (file) => {
      if (!file) return;
      zone.classList.add('is-dragover');
      try {
        const buf = await file.arrayBuffer();
        const res = await fetch('/api/v1/media/upload', {
          method: 'POST',
          headers: { 'X-Upload-Namespace': ns, 'Content-Type': 'application/octet-stream' },
          body: buf,
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || 'Upload fehlgeschlagen');
        const url = data.upload.rel_path;
        inp.value = url;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        if (thumbWrap) thumbWrap.innerHTML = renderThumb(url);
        const kb = Math.max(1, Math.round((data.upload.size_bytes || 0) / 1024));
        toast(`✓ WebP optimiert (${data.upload.width}×${data.upload.height}, ${kb} KB) eingesetzt`);
      } catch (err) {
        toast('❌ ' + (err?.message || 'Upload fehlgeschlagen'));
      } finally {
        zone.classList.remove('is-dragover');
      }
    };

    zone.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) uploadFile(f);
      e.target.value = '';
    });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('is-dragover'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('is-dragover'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('is-dragover');
      const f = e.dataTransfer?.files?.[0];
      if (f) uploadFile(f);
    });
    inp.addEventListener('input', () => {
      if (thumbWrap) thumbWrap.innerHTML = renderThumb(inp.value.trim());
    });
  });
}

if (!window.__nkEnhancementsBound) {
  window.__nkEnhancementsBound = true;
  document.addEventListener('click', (e) => {
    const fBtn = e.target.closest?.('[data-inb-filter]');
    if (fBtn) {
      state.inboxStatusFilter = fBtn.getAttribute('data-inb-filter') || 'all';
      const sb = document.getElementById('cms-sidebar');
      if (sb) renderInboxSidebar(sb);
      return;
    }
    if (e.target.closest?.('#nk-inbox-csv-btn')) {
      const subs = state.submissions || [];
      const meta = state.site?.inboxMeta || {};
      const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const header = ['Datum', 'Formular', 'Name', 'E-Mail', 'Betreff', 'Status', 'Notiz', 'Nachricht'];
      const rows = subs.map((s) => {
        const m = meta[String(s.id)] || {};
        const st = m.status || (s.answered_at ? 'done' : 'new');
        return [
          s.created_at || '',
          s.form_key || '',
          s.name || '',
          s.email || s.fields?.email || '',
          s.subject || '',
          st,
          m.note || '',
          s.fields?.message || '',
        ].map(escCsv).join(';');
      });
      const csv = '\uFEFF' + [header.map(escCsv).join(';'), ...rows].join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `nordik-postfach-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast(`✓ ${subs.length} Einsendungen als CSV exportiert`);
    }
  });

  // Automatisches Einhängen der Drag-&-Drop-Zonen sobald Editoren gerendert werden
  const obs = new MutationObserver(() => {
    const sb = document.getElementById('cms-sidebar');
    if (sb) attachNkDropUploadZones(sb);
  });
  setTimeout(() => {
    const sb = document.getElementById('cms-sidebar');
    if (sb) {
      attachNkDropUploadZones(sb);
      obs.observe(sb, { childList: true, subtree: true });
    }
  }, 400);
}

if (!window.__nkSseStarted) {
  window.__nkSseStarted = true;
  setTimeout(() => {
    try {
      const es = new EventSource('/api/v1/events/stream', { withCredentials: true });
      es.addEventListener('submission.created', (ev) => {
        try {
          const data = JSON.parse(ev.data);
          toast(`📬 ${data.title || 'Neue Anfrage'}: ${data.message || ''}`);
          const pill = document.getElementById('cms-unread-pill');
          if (pill) pill.textContent = String((Number(pill.textContent) || 0) + 1);
        } catch { /* ignore */ }
      });
    } catch { /* ignore */ }
  }, 1500);
}
