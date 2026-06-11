document.addEventListener('DOMContentLoaded', function() {
    
    // 1. CARGA MODULAR EN PARALELO
    Promise.all([
        cargarSeccion("contenedor-navbar", "./1.navbar/navbar.html"),
        cargarSeccion("contenedor-hero", "./2.hero/hero.html"),
        cargarSeccion("contenedor-bio", "./3.seccion-bio/seccion-bio.html"),
        cargarSeccion("contenedor-trayectoria", "./4.trayectoria/trayectoria.html"),
        cargarSeccion("contenedor-proyectos", "./5.proyectos/proyectos.html"),
        cargarSeccion("contenedor-contactos", "./6.contactos/contactos.html"), 
        cargarSeccion("contenedor-derechos", "./7.derechos/derechos.html")
    ])
    .then(() => {
        console.log("¡Todo cargado en script.js: orden perfecto!");
        
        // 2. INICIALIZAR TODA LA LÓGICA DE INTERACCIONES Y EFECTOS
        inicializarInteraccionesEfectos();
    })
    .catch(error => console.error("Error en la carga modular:", error));
});

// FUNCIÓN AUXILIAR: Inyección de fragmentos HTML
function cargarSeccion(idContenedor, rutaArchivo) {
    return fetch(rutaArchivo)
        .then(response => {
            if (!response.ok) throw new Error(`Fallo al cargar: ${rutaArchivo}`);
            return response.text();
        })
        .then(html => {
            const contenedor = document.getElementById(idContenedor);
            if (contenedor) {
                contenedor.innerHTML = html;
            }
        });
}

// CONTENEDOR DE LA LÓGICA DE INTERACCIÓN
function inicializarInteraccionesEfectos() {

    // 1. MOTOR DE CAMBIO DE FOTOS DE FONDO RESPONSIVO
    const misFotos = [
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927729/3_oxhvp0.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927744/2_pcm1xn.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927752/4_tmaokk.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927754/1_usof0w.jpg"
    ];

    let indiceActual = 0;
    const portada = document.getElementById('inicio');

    function cambiarFondo() {
        if (portada) {
            // Reglas críticas para pantallas grandes y laptops:
            portada.style.backgroundSize = "cover";       // Ajusta la imagen al ancho y alto sin deformar
            portada.style.backgroundRepeat = "no-repeat"; // Elimina la doble foto
            portada.style.backgroundPosition = "center top";  // Centra la imagen en cualquier resolución
            portada.style.transition = "background-image 1.2s ease-in-out"; // Transición suave
            
            // Inyecta la imagen correspondiente
            portada.style.backgroundImage = `url('${misFotos[indiceActual]}')`;
            indiceActual = (indiceActual + 1) % misFotos.length;
        }
    }

    if (portada) {
        cambiarFondo();
        setInterval(cambiarFondo, 5000); // Cambia cada 5 segundos de forma limpia
    }


    // 2. LÓGICA DE DESLIZAMIENTO SUAVE (SCROLL)
    const btnSaberMas = document.querySelector('.hero-section .btn') || document.querySelector('.portada-dinamica .btn');
    const seccionBiografia = document.getElementById('biografia');

    if (btnSaberMas && seccionBiografia) {
        btnSaberMas.addEventListener('click', function(e) {
            e.preventDefault(); 
            seccionBiografia.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    }


    // 3. ENLACES DEL MENÚ DE NAVEGACIÓN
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
                    if (colapsoNavbar && colapsoNavbar.classList.contains('show') && bsCollapse) {
                        bsCollapse.hide();
                    }
                    
                    const navbarElement = document.querySelector('.navbar');
                    const alturaMenu = navbarElement ? navbarElement.offsetHeight : 70;
                    const posicionSeccion = seccionDestino.getBoundingClientRect().top + window.scrollY;
                    
                    window.scrollTo({
                        top: posicionSeccion - alturaMenu + 10, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}