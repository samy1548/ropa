
  // Activar selección de talla
  document.querySelectorAll('.opciones').forEach(grupo => {
    grupo.addEventListener('click', e => {
      const target = e.target;
      if (target.classList.contains('opcion')) {
        grupo.querySelectorAll('.opcion').forEach(btn => btn.classList.remove('active'));
        target.classList.add('active');
      }
    });
  });

  // Cambiar imagen al seleccionar color
  document.querySelectorAll('select[data-img-selector]').forEach(select => {
    select.addEventListener('change', function () {
      const selectedOption = this.options[this.selectedIndex];
      const newImg = selectedOption.dataset.img;
      const productId = this.dataset.imgSelector;

      if (newImg && productId) {
        const container = document.querySelector(`[data-producto="${productId}"]`);
        const imgTag = container.querySelector('.producto-img');
        if (imgTag) {
          imgTag.src = newImg;
        }
      }
    });
  });

  function comprarWhatsApp(nombre, precio, idTalla, idColor) {
    const tallaBtn = document.querySelector(`[data-group="${idTalla}"] .active`);
    const colorSelect = document.getElementById(idColor);
    const color = colorSelect.value;

    if (!tallaBtn || !color) {
      alert('Por favor selecciona una talla y un color.');
      return;
    }

    const mensaje = `Hola, estoy interesado en comprar el producto:
- Nombre: ${nombre}
- Precio: RD$${precio}
- Talla: ${tallaBtn.dataset.value}
- Color: ${color}`;

    const telefono = '18090000000'; // Tu número real
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  }

  
  // Abrir lightbox
  document.querySelectorAll('.producto-img').forEach(img => {
    img.addEventListener('click', () => {
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.getElementById('lightbox-img');
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  // Cerrar lightbox al hacer clic fuera de la imagen o en la X
  function cerrarLightbox() {
    document.getElementById('lightbox').classList.remove('active');
  }

  // También cierra si haces clic fuera de la imagen
  document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) cerrarLightbox();
  });

