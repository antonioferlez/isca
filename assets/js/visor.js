const urlParams = new URLSearchParams(window.location.search)
const archivo = urlParams.get("file")

if (archivo) {
  pdfjsLib.getDocument(archivo).promise.then(pdf => {
    const totalPages = pdf.numPages

    renderPage(pdf, 1, "page1")
    if (totalPages >= 2) renderPage(pdf, 2, "page2")
    if (totalPages >= 3) renderPage(pdf, 3, "page3")

    // Signal that PDF is loaded
    window.dispatchEvent(new Event("pdfLoaded"))

    // Hide page cards for pages that don't exist
    if (totalPages < 2) {
      const card2 = document.querySelector("#page2")?.closest(".page-card")
      if (card2) card2.style.display = "none"
    }
    if (totalPages < 3) {
      const card3 = document.querySelector("#page3")?.closest(".page-card")
      if (card3) card3.style.display = "none"
    }

  }).catch(err => {
    console.error("Error cargando PDF:", err)
    const loading = document.getElementById("loadingState")
    if (loading) {
      loading.innerHTML = `
        <div style="color:#e53e3e;font-family:'Poppins',sans-serif;font-size:14px;text-align:center;">
          <div style="font-size:32px;margin-bottom:12px;">⚠️</div>
          <strong>No se pudo cargar el documento</strong><br>
          <span style="color:#aaa;">Verifica que el archivo existe y vuelve a intentarlo.</span>
        </div>
      `
    }
  })
} else {
  const loading = document.getElementById("loadingState")
  if (loading) {
    loading.innerHTML = `
      <div style="color:#aaa;font-family:'Poppins',sans-serif;font-size:14px;text-align:center;">
        <div style="font-size:32px;margin-bottom:12px;">📄</div>
        No se especificó ningún archivo.
      </div>
    `
  }
}


function renderPage(pdf, num, canvasId) {
  pdf.getPage(num).then(page => {
    const canvas = document.getElementById(canvasId)
    if (!canvas) return

    const context = canvas.getContext("2d")
    const viewport = page.getViewport({ scale: 1.5 })

    canvas.height = viewport.height
    canvas.width = viewport.width

    page.render({
      canvasContext: context,
      viewport: viewport
    })
  })
}