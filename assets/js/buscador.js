let documentosGlobal = []

fetch("data/documentos.json")
  .then(res => res.json())
  .then(data => {
    documentosGlobal = data
    // Update doc count stat
    const statEl = document.getElementById("stat-docs")
    if (statEl) statEl.textContent = data.length + " documento" + (data.length !== 1 ? "s" : "")
    mostrarDocumentos(data)
  })


document.getElementById("buscador").addEventListener("keyup", filtrar)
document.getElementById("filtroMateria").addEventListener("change", filtrar)


function filtrar() {
  const texto = document.getElementById("buscador").value.toLowerCase()
  const materia = document.getElementById("filtroMateria").value

  let filtrados = documentosGlobal.filter(doc => {
    let coincideTexto = doc.titulo.toLowerCase().includes(texto)
    let coincideMateria = materia === "Todas" || doc.materia === materia
    return coincideTexto && coincideMateria
  })

  mostrarDocumentos(filtrados)
}


function promedioEstrellas(id) {
  let ratings = JSON.parse(localStorage.getItem("ratings_" + id)) || []
  if (ratings.length === 0) return null
  let suma = ratings.reduce((a, b) => a + b, 0)
  return (suma / ratings.length).toFixed(1)
}


function renderStars(rating) {
  // rating: number 1-5 or null
  const starSVG = `<svg class="star-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>`

  if (rating === null) {
    // All empty stars
    return Array(5).fill(0).map(() =>
      `<span class="star-empty" style="display:inline-block;width:16px;height:16px;">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#C2CDD5" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      </span>`
    ).join("")
  }

  const full = Math.floor(rating)
  const half = rating - full >= 0.4 && rating - full < 1 ? 1 : 0
  const empty = 5 - full - half

  let html = ""

  for (let i = 0; i < full; i++) {
    html += `<span style="display:inline-block;width:16px;height:16px;">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f5a623" stroke="#f5a623" stroke-width="1" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    </span>`
  }

  if (half) {
    html += `<span style="display:inline-block;width:16px;height:16px;position:relative;">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#C2CDD5" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      <svg viewBox="0 0 24 24" width="16" height="16" style="position:absolute;left:0;top:0;" xmlns="http://www.w3.org/2000/svg">
        <defs><clipPath id="half-clip-${Date.now()}"><rect x="0" y="0" width="12" height="24"/></clipPath></defs>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#f5a623" stroke="#f5a623" stroke-width="1" clip-path="url(#half-clip-${Date.now()})"/>
      </svg>
    </span>`
  }

  for (let i = 0; i < empty; i++) {
    html += `<span style="display:inline-block;width:16px;height:16px;">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#C2CDD5" stroke-width="1.5" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    </span>`
  }

  return html
}


function mostrarDocumentos(lista) {
  const contenedor = document.getElementById("listaDocumentos")
  const emptyState = document.getElementById("emptyState")

  contenedor.innerHTML = ""

  if (lista.length === 0) {
    if (emptyState) emptyState.classList.remove("hidden")
    return
  }

  if (emptyState) emptyState.classList.add("hidden")

  lista.forEach((doc, index) => {
    const descargas = localStorage.getItem("descargas_" + doc.id) || 0
    const ratingNum = promedioEstrellas(doc.id)
    const ratingDisplay = ratingNum ? ratingNum : "—"
    const starsHtml = renderStars(ratingNum ? parseFloat(ratingNum) : null)
    const ratings = JSON.parse(localStorage.getItem("ratings_" + doc.id)) || []

    const card = document.createElement("div")
    card.className = "doc-card"
    card.style.animationDelay = `${index * 60}ms`

    card.innerHTML = `
      <div class="card-header">
        <div class="card-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </div>
        <span class="card-type-badge">${doc.tipo ? doc.tipo.toUpperCase() : "DOC"}</span>
      </div>

      <h3 class="card-title">${doc.titulo}</h3>

      <div class="card-meta">
        <span class="meta-chip">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
          </svg>
          ${doc.materia}
        </span>
        <span class="meta-chip">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          ${descargas} descarga${descargas != 1 ? "s" : ""}
        </span>
      </div>

      <div class="card-rating">
        <div class="stars-display">${starsHtml}</div>
        <span class="rating-value">${ratingDisplay}</span>
        <span class="rating-label">${ratings.length > 0 ? `(${ratings.length} voto${ratings.length !== 1 ? "s" : ""})` : "Sin calificación"}</span>
      </div>

      <div class="card-actions">
        <button onclick="verPDF('${doc.archivo}')" class="btn-preview">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          Vista previa
        </button>
        <button onclick="descargar(${doc.id},'${doc.archivo}')" class="btn-download">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Descargar
        </button>
      </div>

      <div id="comentarios_${doc.id}" class="card-comments"></div>
    `

    contenedor.appendChild(card)
    mostrarComentarios(doc.id)
  })
}