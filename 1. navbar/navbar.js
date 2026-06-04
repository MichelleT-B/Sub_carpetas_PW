// =================================================================
// 1. navbar/navbar.js
// =================================================================

setTimeout(function() {
    // OPTIMIZACIÓN DEL MENÚ MÓVIL Y SCROLL - ENLACES MENÚ
    const enlacesMenu = document.querySelectorAll('.navbar-nav .nav-link');
    const colapsoNavbar = document.getElementById('navbarNav');
    
    let bsCollapse = null;
    if (colapsoNavbar && typeof bootstrap !== 'undefined') {
        bsCollapse = new bootstrap.Collapse(colapsoNavbar, { toggle: false });
    }

    enlacesMenu.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            const destinoId = this.getAttribute('href');
            
            if (destinoId && destinoId.startsWith('#') && destinoId !== '#') {
                e.preventDefault();
                const seccionDestino = document.querySelector(destinoId);
                
                if (seccionDestino) {
                    // 1. Cierra el menú en celulares
                    if (colapsoNavbar && colapsoNavbar.classList.contains('show') && bsCollapse) {
                        bsCollapse.hide();
                    }
                    
                    // 2. Calcula la altura para no tapar los títulos
                    const alturaMenu = document.querySelector('.navbar').offsetHeight;
                    const posicionSeccion = seccionDestino.getBoundingClientRect().top + window.scrollY;
                    
                    window.scrollTo({
                        top: posicionSeccion - alturaMenu + 10, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}, 500); // Espera medio segundo a que el fetch del navbar termine