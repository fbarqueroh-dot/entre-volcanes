document.addEventListener("DOMContentLoaded", function () {
  // 1. Inicializar animaciones AOS
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80
    });
  }

  // 2. Botón ScrollTop (#scrollTopBtn)
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    });

    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 3. Filtros por categoría en el Carrusel de la Galería (#galleryFilters)
  const filterButtons = document.querySelectorAll("#galleryFilters .ev-btn-filter");
  const allSlides = Array.from(document.querySelectorAll("#galleryCarouselInner .gallery-slide"));
  const carouselInner = document.getElementById("galleryCarouselInner");
  const galleryCarouselEl = document.getElementById("galleryCarousel");

  if (filterButtons.length > 0 && carouselInner && allSlides.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Actualizar estado activo de los botones
        filterButtons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");

        const category = this.getAttribute("data-filter");

        // Filtrar slides según categoría
        const filteredSlides = allSlides.filter((slide) => {
          return category === "all" || slide.getAttribute("data-category") === category;
        });

        // Reconstruir el contenedor del carrusel
        carouselInner.innerHTML = "";
        filteredSlides.forEach((slide, index) => {
          slide.classList.remove("active");
          if (index === 0) {
            slide.classList.add("active");
          }
          carouselInner.appendChild(slide);
        });

        // Reiniciar instancia del carrusel de Bootstrap
        if (galleryCarouselEl && typeof bootstrap !== "undefined") {
          const carouselInstance = bootstrap.Carousel.getOrCreateInstance(galleryCarouselEl);
          carouselInstance.to(0);
        }
      });
    });
  }

  // 4. Modal Lightbox para ampliar fotografías (#galleryModal)
  const galleryModal = document.getElementById("galleryModal");
  if (galleryModal) {
    galleryModal.addEventListener("show.bs.modal", function (event) {
      const trigger = event.relatedTarget;
      if (!trigger) return;

      const imgSrc = trigger.getAttribute("data-img");
      const title = trigger.getAttribute("data-title");
      const desc = trigger.getAttribute("data-desc");

      const modalImg = document.getElementById("galleryModalImg");
      const modalTitle = document.getElementById("galleryModalTitle");
      const modalDesc = document.getElementById("galleryModalDesc");

      if (modalImg) modalImg.src = imgSrc || "";
      if (modalTitle) modalTitle.textContent = title || "Vista Fotográfica";
      if (modalDesc) modalDesc.textContent = desc || "";
    });
  }

  // 5. Cerrar automáticamente el menú hamburguesa al hacer clic en un salto de sección (Móvil)
  const navLinks = document.querySelectorAll("#navbarNav .nav-link:not(.dropdown-toggle), #navbarNav .dropdown-item, #navbarNav .ev-btn-gold");
  const navbarCollapse = document.getElementById("navbarNav");

  if (navbarCollapse && typeof bootstrap !== "undefined") {
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        if (navbarCollapse.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          bsCollapse.hide();
        }
      });
    });
  }
});
