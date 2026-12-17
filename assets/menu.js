// Dibuja los PDF del menú dentro de la página con PDF.js: una hoja por
// página, en el orden de la lista. Nada se descarga ni se abre fuera del sitio.
(() => {
  // EDITA AQUÍ: los PDF que se muestran, de arriba hacia abajo
  const MENUS = [
    {archivo:'assets/menu-bunuelitos.pdf', nombre:'Menú de buñuelos'},
    {archivo:'assets/menu.pdf',            nombre:'Menú de La Aurora'},
  ];
  const caja = document.getElementById('menu-completo');

  // Si PDF.js no llegó (sin conexión al CDN), se ofrece WhatsApp en su lugar
  const mostrarError = () => {
    caja.removeAttribute('aria-busy');
    caja.innerHTML = `
      <div class="menu-error">
        <p>No pudimos mostrar el menú en este momento. Escríbenos y te lo enviamos.</p>
        <a class="btn btn-1" href="https://wa.me/573150702323?text=Hola,%20me%20gustaría%20ver%20el%20men%C3%BA" target="_blank" rel="noopener">
          <svg class="ico-wa" aria-hidden="true"><use href="#wa"/></svg>
          Pedir el menú por WhatsApp
        </a>
      </div>`;
  };
  if (!window.pdfjsLib) { mostrarError(); return; }
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  const hojas = [];   // [{pagina, canvas, hoja}]
  let anchoDibujado = 0;

  // Se dibuja con más píxeles que los de pantalla para que el menú siga
  // nítido cuando la amplían con los dedos; el tope cuida la memoria del celular.
  const dibujar = async ({pagina, canvas, hoja}) => {
    const ancho = hoja.clientWidth;
    const escala = Math.min(ancho * (window.devicePixelRatio || 1) * 1.5, 2000)
                   / pagina.getViewport({scale:1}).width;
    const vista = pagina.getViewport({scale:escala});
    canvas.width = Math.floor(vista.width);
    canvas.height = Math.floor(vista.height);
    await pagina.render({canvasContext:canvas.getContext('2d'), viewport:vista}).promise;
    hoja.classList.remove('cargando');
  };

  const dibujarTodas = () => {
    anchoDibujado = caja.clientWidth;
    return Promise.all(hojas.map(dibujar));
  };

  // Los PDF se piden a la vez; si uno falla se muestran los demás
  Promise.all(MENUS.map(({archivo}) =>
    pdfjsLib.getDocument(archivo).promise.catch(() => null)
  )).then(async (pdfs) => {
    if (!pdfs.some(Boolean)) throw new Error('No cargó ningún PDF del menú');
    caja.innerHTML = '';
    for (const [i, pdf] of pdfs.entries()) {
      if (!pdf) continue;
      for (let n = 1; n <= pdf.numPages; n++) {
        const pagina = await pdf.getPage(n);
        const v = pagina.getViewport({scale:1});
        const hoja = document.createElement('div');
        hoja.className = 'menu-hoja cargando';
        hoja.style.aspectRatio = `${v.width} / ${v.height}`;
        const canvas = document.createElement('canvas');
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', pdf.numPages > 1
          ? `${MENUS[i].nombre}, página ${n} de ${pdf.numPages}`
          : MENUS[i].nombre);
        hoja.append(canvas);
        caja.append(hoja);
        hojas.push({pagina, canvas, hoja});
      }
    }
    await dibujarTodas();
    caja.removeAttribute('aria-busy');

    // Si cambia el ancho (girar el celular, cambiar la ventana) se vuelve a dibujar
    let espera;
    addEventListener('resize', () => {
      clearTimeout(espera);
      espera = setTimeout(() => {
        if (Math.abs(caja.clientWidth - anchoDibujado) > 40) dibujarTodas();
      }, 250);
    });
  }).catch(mostrarError);
})();
