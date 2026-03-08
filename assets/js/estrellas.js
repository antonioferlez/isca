function mostrarCalificacion(id) {
  // Remove any existing modal
  const existing = document.getElementById("modalCalificacion")
  if (existing) existing.remove()

  const modal = document.createElement("div")
  modal.id = "modalCalificacion"

  modal.innerHTML = `
    <div class="modal-overlay">
      <div class="modal-card">

        <button class="modal-close-x" onclick="cerrarModal()" title="Cerrar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div class="modal-icon">⭐</div>

        <h2 class="modal-title">¿Te fue útil?</h2>
        <p class="modal-sub">Califica este documento para ayudar a otros estudiantes a encontrar el mejor material.</p>

        <div class="star-picker" id="starPicker_${id}">
          ${[1,2,3,4,5].map(n => `
            <button
              class="star-btn"
              data-value="${n}"
              onmouseenter="highlightStars(${id}, ${n})"
              onmouseleave="resetStars(${id})"
              onclick="calificar(${id}, ${n})"
              title="${n} estrella${n !== 1 ? 's' : ''}"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
          `).join("")}
        </div>

        <div id="starLabel_${id}" style="font-size:13px;color:#aaa;margin-top:-16px;margin-bottom:24px;min-height:18px;font-family:'Poppins',sans-serif;font-weight:500;transition:color 0.2s;"></div>

        <button onclick="cerrarModal()" class="btn-close-modal">Cerrar</button>

      </div>
    </div>
  `

  document.body.appendChild(modal)
}


const starLabels = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"]


function highlightStars(id, value) {
  const picker = document.getElementById("starPicker_" + id)
  const label = document.getElementById("starLabel_" + id)
  if (!picker) return

  const btns = picker.querySelectorAll(".star-btn")
  btns.forEach((btn, i) => {
    if (i < value) {
      btn.classList.add("hovered")
      btn.querySelector("svg").style.fill = "#f5a623"
      btn.querySelector("svg").style.stroke = "#f5a623"
    } else {
      btn.classList.remove("hovered")
      btn.querySelector("svg").style.fill = "none"
      btn.querySelector("svg").style.stroke = "#C2CDD5"
    }
  })

  if (label) {
    label.textContent = starLabels[value] || ""
    label.style.color = "#f5a623"
  }
}


function resetStars(id) {
  const picker = document.getElementById("starPicker_" + id)
  const label = document.getElementById("starLabel_" + id)
  if (!picker) return

  const btns = picker.querySelectorAll(".star-btn")
  btns.forEach(btn => {
    btn.classList.remove("hovered")
    btn.querySelector("svg").style.fill = "none"
    btn.querySelector("svg").style.stroke = "#C2CDD5"
  })

  if (label) {
    label.textContent = ""
    label.style.color = "#aaa"
  }
}


function calificar(id, valor) {
  let ratings = JSON.parse(localStorage.getItem("ratings_" + id)) || []
  ratings.push(valor)
  localStorage.setItem("ratings_" + id, JSON.stringify(ratings))

  // Brief success feedback before closing
  const picker = document.getElementById("starPicker_" + id)
  const label = document.getElementById("starLabel_" + id)

  if (picker) {
    const btns = picker.querySelectorAll(".star-btn")
    btns.forEach((btn, i) => {
      if (i < valor) {
        btn.querySelector("svg").style.fill = "#f5a623"
        btn.querySelector("svg").style.stroke = "#f5a623"
      }
    })
  }
  if (label) {
    label.textContent = "¡Gracias por tu calificación!"
    label.style.color = "#22c55e"
  }

  setTimeout(() => {
    cerrarModal()
    // Refresh documents to show updated rating
    if (typeof filtrar === "function") filtrar()
  }, 800)
}


function cerrarModal() {
  const modal = document.getElementById("modalCalificacion")
  if (modal) {
    modal.querySelector(".modal-overlay").style.opacity = "0"
    modal.querySelector(".modal-card").style.transform = "scale(0.95) translateY(8px)"
    modal.querySelector(".modal-card").style.opacity = "0"
    modal.querySelector(".modal-overlay").style.transition = "opacity 0.2s"
    modal.querySelector(".modal-card").style.transition = "transform 0.2s, opacity 0.2s"
    setTimeout(() => modal.remove(), 200)
  }
}


// Close on overlay click
document.addEventListener("click", function(e) {
  const modal = document.getElementById("modalCalificacion")
  if (!modal) return
  const overlay = modal.querySelector(".modal-overlay")
  const card = modal.querySelector(".modal-card")
  if (e.target === overlay) cerrarModal()
})