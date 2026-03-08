function agregarComentario(id) {
  const input = document.getElementById("input_" + id)
  const texto = input ? input.value.trim() : ""

  if (!texto) return

  let comentarios = JSON.parse(localStorage.getItem("comentarios_" + id)) || []
  comentarios.push(texto)
  localStorage.setItem("comentarios_" + id, JSON.stringify(comentarios))

  mostrarComentarios(id)
}


function mostrarComentarios(id) {
  let comentarios = JSON.parse(localStorage.getItem("comentarios_" + id)) || []
  const contenedor = document.getElementById("comentarios_" + id)
  if (!contenedor) return

  let html = `<p class="card-comments-title">Comentarios</p>`

  if (comentarios.length > 0) {
    comentarios.forEach(c => {
      html += `
        <div class="comment-bubble">
          <span>${escapeHtml(c)}</span>
        </div>
      `
    })
  }

  html += `
    <div class="comment-input-wrap">
      <input
        id="input_${id}"
        class="comment-input"
        type="text"
        placeholder="Agregar comentario..."
        onkeydown="if(event.key==='Enter') agregarComentario(${id})"
      />
      <button onclick="agregarComentario(${id})" class="btn-comment">
        Enviar
      </button>
    </div>
  `

  contenedor.innerHTML = html
}


function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}