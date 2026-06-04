const BLOGGER_BLOG_ID = 'TU_BLOG_ID_AQUI';
const API_KEY = 'TU_API_KEY_AQUI';

async function cargarNoticias(containerId, maxResults = 6) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (BLOGGER_BLOG_ID === 'TU_BLOG_ID_AQUI') {
    container.innerHTML = renderEjemplo(maxResults);
    return;
  }

  container.innerHTML = '<div style="padding:48px 0; text-align:center; color:var(--gray-text); font-size:0.9rem;">Cargando...</div>';

  try {
    const url = `https://www.googleapis.com/blogger/v3/blogs/${BLOGGER_BLOG_ID}/posts?maxResults=${maxResults}&key=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items?.length) { container.innerHTML = '<div style="padding:48px 0; text-align:center; color:var(--gray-text);">Aún no hay publicaciones.</div>'; return; }
    container.innerHTML = renderPosts(data.items, maxResults);
  } catch {
    container.innerHTML = renderEjemplo(maxResults);
  }
}

function renderPosts(items, max) {
  if (max <= 3) return renderGrid3(items.slice(0, 3));
  return renderListaCompleta(items);
}

function renderGrid3(items) {
  return `<div class="news-alt">${items.map(p => `
    <div class="news-alt-item">
      <span class="tag">${(p.labels?.[0]) || 'Actualidad'}</span>
      <h3>${p.title}</h3>
      <p>${extraerTexto(p.content, 110)}</p>
      <div class="meta">${formatFecha(p.published)}</div>
      <a href="${p.url}" target="_blank" class="leer">Leer más</a>
    </div>`).join('')}</div>`;
}

function renderListaCompleta(items) {
  return items.map(p => `
    <div style="padding:28px 0; border-bottom:1px solid var(--gray-line); display:grid; grid-template-columns:1fr auto; gap:24px; align-items:start;">
      <div>
        <div style="font-size:0.65rem; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); margin-bottom:10px;">${(p.labels?.[0]) || 'Actualidad'}</div>
        <h3 style="font-size:1.05rem; color:var(--navy); margin-bottom:10px; line-height:1.35;">${p.title}</h3>
        <p style="font-size:0.875rem; margin:0;">${extraerTexto(p.content, 140)}</p>
        <div style="font-size:0.75rem; color:#bbb; margin-top:12px;">${formatFecha(p.published)}</div>
      </div>
      <a href="${p.url}" target="_blank" style="font-size:0.72rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:var(--navy); border-bottom:1px solid var(--navy); white-space:nowrap; margin-top:4px; transition:color 0.2s, border-color 0.2s;" onmouseover="this.style.color='var(--gold)';this.style.borderColor='var(--gold)'" onmouseout="this.style.color='var(--navy)';this.style.borderColor='var(--navy)'">Leer</a>
    </div>`).join('');
}

function renderEjemplo(max) {
  const ejemplos = [
    { titulo: 'El CAIP celebra su primera Asamblea General constituyente', fecha: 'Mayo 2026', categoria: 'Institución', resumen: 'El Consejo Atlántico de Iniciativa Pública celebró su primera Asamblea General, marcando un hito en la consolidación de la entidad como referente del espacio atlántico.' },
    { titulo: 'Publicado el informe sobre gobernanza democrática en Canarias', fecha: 'Abril 2026', categoria: 'Publicaciones', resumen: 'El CAIP presenta su primer informe de análisis sobre el estado de la participación ciudadana y la calidad democrática en el archipiélago canario.' },
    { titulo: 'El CAIP se incorpora a la red de think tanks iberoamericanos', fecha: 'Marzo 2026', categoria: 'Cooperación', resumen: 'La asociación formaliza su adhesión a la red de centros de análisis e iniciativa pública del espacio iberoamericano y atlántico.' },
  ];

  if (max <= 3) {
    return `<div class="news-alt">${ejemplos.map(e => `
      <div class="news-alt-item">
        <span class="tag">${e.categoria}</span>
        <h3>${e.titulo}</h3>
        <p>${e.resumen}</p>
        <div class="meta">${e.fecha}</div>
      </div>`).join('')}</div>`;
  }

  return ejemplos.map(e => `
    <div style="padding:28px 0; border-bottom:1px solid var(--gray-line);">
      <div style="font-size:0.65rem; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); margin-bottom:10px;">${e.categoria}</div>
      <h3 style="font-size:1.05rem; color:var(--navy); margin-bottom:10px;">${e.titulo}</h3>
      <p style="font-size:0.875rem; margin:0;">${e.resumen}</p>
      <div style="font-size:0.75rem; color:#bbb; margin-top:12px;">${e.fecha}</div>
    </div>`).join('');
}

function extraerTexto(html, max) {
  const t = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max) + '…' : t;
}

function formatFecha(iso) {
  return new Date(iso).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}
