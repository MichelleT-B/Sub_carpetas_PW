// =================================================================
// script.js (En la raíz de tu proyecto)
// =================================================================

// 1. Cargar Navbar
fetch('1. navbar/navbar.html')
    .then(res => res.text())
    .then(data => document.getElementById('navbar-container').innerHTML = data)
    .catch(err => console.error('Error Navbar:', err));

// 2. Cargar Hero
fetch('2. hero/hero.html')
    .then(res => res.text())
    .then(data => document.getElementById('hero-container').innerHTML = data)
    .catch(err => console.error('Error Hero:', err));

// 3. Cargar Biografía
fetch('3. seccion-bio/bio.html')
    .then(res => res.text())
    .then(data => document.getElementById('bio-container').innerHTML = data)
    .catch(err => console.error('Error Biografía:', err));

// 4. Cargar Trayectoria
fetch('4. trayectoria/trayectoria.html')
    .then(res => res.text())
    .then(data => document.getElementById('trayectoria-container').innerHTML = data)
    .catch(err => console.error('Error Trayectoria:', err));