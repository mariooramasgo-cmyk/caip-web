// Lista de noticias — se actualiza automáticamente al publicar desde el panel CMS
// Formato: { slug, title, date, categoria, resumen }
const NOTICIAS = [
  {
    slug: "2026-05-01-asamblea-general-constituyente",
    title: "El CAIP celebra su primera Asamblea General constituyente",
    date: "01 May 2026",
    categoria: "Institución",
    resumen: "El Consejo Atlántico de Iniciativa Pública celebró su primera Asamblea General, marcando un hito en la consolidación de la entidad como referente del espacio atlántico."
  }
  // Al publicar una nueva noticia desde el panel /admin, añadir aquí una línea nueva
];

function renderNoticiaCard(n, destacada = false) {
  const url = `/noticias/articulo.html?post=${n.slug}`;
  if (destacada) {
    return `
      <div class="news-featured">
        <div class="news-featured__img" style="background:var(--navy-dark); display:flex; align-items:center; justify-content:center;">
          <span style="font-size:3rem; color:rgba(255,255,255,0.08); font-weight:700;">CAIP</span>
        </div>
        <div class="news-featured__body">
          <span class="tag">${n.categoria}</span>
          <h3><a href="${url}" style="color:inherit;">${n.title}</a></h3>
          <p>${n.resumen}</p>
          <div class="meta">${n.date}</div>
          <a href="${url}" class="btn--text btn" style="margin-top:20px;">Leer más</a>
        </div>
      </div>`;
  }
  return `
    <div class="news-item">
      <span class="tag">${n.categoria}</span>
      <h4><a href="${url}" style="color:inherit;">${n.title}</a></h4>
      <p style="font-size:0.875rem; margin:6px 0 8px;">${n.resumen}</p>
      <div class="meta">${n.date}</div>
    </div>`;
}

function renderListaCompleta(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!NOTICIAS.length) {
    el.innerHTML = '<p style="padding:48px 0; color:var(--gray-text); text-align:center;">Próximamente se publicarán noticias en este espacio.</p>';
    return;
  }
  el.innerHTML = NOTICIAS.map(n => `
    <div style="padding:28px 0; border-bottom:1px solid var(--gray-line); display:grid; grid-template-columns:1fr auto; gap:24px; align-items:start;">
      <div>
        <div style="font-size:0.65rem; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); margin-bottom:10px;">${n.categoria}</div>
        <h3 style="font-size:1.05rem; color:var(--navy); margin-bottom:8px; line-height:1.35;">
          <a href="/noticias/articulo.html?post=${n.slug}" style="color:inherit;">${n.title}</a>
        </h3>
        <p style="font-size:0.875rem; margin:0;">${n.resumen}</p>
        <div style="font-size:0.75rem; color:#bbb; margin-top:10px;">${n.date}</div>
      </div>
      <a href="/noticias/articulo.html?post=${n.slug}"
         style="font-size:0.72rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:var(--navy); border-bottom:1px solid var(--navy); white-space:nowrap; margin-top:4px;"
         onmouseover="this.style.color='var(--gold)';this.style.borderColor='var(--gold)'"
         onmouseout="this.style.color='var(--navy)';this.style.borderColor='var(--navy)'">Leer</a>
    </div>`).join('');
}

function renderHome(containerId, max = 3) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const items = NOTICIAS.slice(0, max);
  if (!items.length) {
    el.innerHTML = renderEjemploHome();
    return;
  }
  if (items.length === 1) {
    el.innerHTML = `<div class="news__grid">${renderNoticiaCard(items[0], true)}<div class="news-list"></div></div>`;
  } else {
    el.innerHTML = `<div class="news__grid">
      ${renderNoticiaCard(items[0], true)}
      <div class="news-list">${items.slice(1).map(n => renderNoticiaCard(n, false)).join('')}</div>
    </div>`;
  }
}

function renderEjemploHome() {
  return `<div class="news-alt" style="display:grid; grid-template-columns:repeat(3,1fr); border:1px solid var(--gray-line);">
    ${[
      { cat:'Institución', t:'El CAIP celebra su primera Asamblea General constituyente', r:'La asociación formaliza su constitución como entidad de interés general dedicada al análisis de políticas públicas.', f:'Mayo 2026' },
      { cat:'Publicaciones', t:'Publicado el informe sobre gobernanza democrática en Canarias', r:'Primer análisis del CAIP sobre el estado de la participación ciudadana y la calidad democrática en el archipiélago.', f:'Abril 2026' },
      { cat:'Cooperación', t:'El CAIP se incorpora a la red iberoamericana de think tanks', r:'La asociación formaliza su adhesión a la red de centros de análisis e iniciativa pública del espacio atlántico.', f:'Marzo 2026' }
    ].map(e => `<div style="padding:32px; border-right:1px solid var(--gray-line);">
      <span style="font-size:0.65rem; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); display:block; margin-bottom:14px;">${e.cat}</span>
      <h3 style="font-size:1rem; line-height:1.4; margin-bottom:12px; color:var(--navy);">${e.t}</h3>
      <p style="font-size:0.875rem; margin-bottom:16px;">${e.r}</p>
      <div style="font-size:0.75rem; color:#bbb; border-top:1px solid var(--gray-line); padding-top:14px;">${e.f}</div>
    </div>`).join('')}
  </div>`;
}
