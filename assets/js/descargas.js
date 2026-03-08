function descargar(id, archivo) {
  let descargas = parseInt(localStorage.getItem("descargas_" + id)) || 0
  descargas++
  localStorage.setItem("descargas_" + id, descargas)

  window.open(archivo)

  // Show rating modal after download
  setTimeout(() => {
    mostrarCalificacion(id)
  }, 600)
}


function verPDF(archivo) {
  window.open("visor.html?file=" + archivo)
}