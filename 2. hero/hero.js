// =================================================================
// 2. hero/hero.js
// =================================================================

setTimeout(function() {
    // 1. MOTOR DE CAMBIO DE FOTOS DE FONDO
    const misFotos = [
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927729/3_oxhvp0.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927744/2_pcm1xn.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927752/4_tmaokk.jpg",
        "https://res.cloudinary.com/doset1424/image/upload/q_auto/f_auto/v1779927754/1_usof0w.jpg"
    ];

    let indiceActual = 0;
    const portada = document.getElementById('inicio'); // Tu etiqueta <section> en hero.html debe tener id="inicio"

    function cambiarFondo() {
        if (portada) {
            portada.style.backgroundImage = `url('${misFotos[indiceActual]}')`;
            indiceActual = (indiceActual + 1) % misFotos.length;
        }
    }

    // Iniciar el carrusel de fondo
    cambiarFondo();
    setInterval(cambiarFondo, 4500);


    // 2. LOGICA DE DESLIZAMIENTO SUAVE (SCROLL) - BOTÓN PORTADA
    const btnSaberMas = document.querySelector('.portada-dinamica .btn');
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
}, 500); // Espera medio segundo a que el fetch del hero termine