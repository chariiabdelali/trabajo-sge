// =============================================
// JAVASCRIPT - Trabajo SGE Dolibarr
// =============================================

// Esperamos a que cargue toda la página
window.onload = function() {

    // ---- MENÚ HAMBURGUESA ----
    // Cogemos el botón y el menú del HTML
    var botonHamburguesa = document.getElementById("btn-hamburguesa");
    var menuMovil = document.getElementById("menu-movil");

    // Cuando hacemos clic en el botón hamburguesa
    if (botonHamburguesa) {
        botonHamburguesa.onclick = function() {
            // Si el menú está cerrado, lo abrimos. Si está abierto, lo cerramos.
            if (menuMovil.classList.contains("abierto")) {
                menuMovil.classList.remove("abierto");
                botonHamburguesa.innerHTML = '<i class="fa-solid fa-bars"></i>';
            } else {
                menuMovil.classList.add("abierto");
                botonHamburguesa.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            }
        };

        // Si hacemos clic en un enlace del menú móvil, cerramos el menú
        var enlacesMovil = menuMovil.querySelectorAll("a");
        for (var i = 0; i < enlacesMovil.length; i++) {
            enlacesMovil[i].onclick = function() {
                menuMovil.classList.remove("abierto");
                botonHamburguesa.innerHTML = '<i class="fa-solid fa-bars"></i>';
            };
        }
    }

    // ---- MARCAR ENLACE ACTIVO ----
    // Cogemos el nombre de la página actual
    var paginaActual = window.location.pathname.split("/").pop();
    if (paginaActual === "") {
        paginaActual = "index.html";
    }

    // Buscamos todos los enlaces del menú
    var todosEnlaces = document.querySelectorAll(".nav-enlaces a, .menu-movil a");
    for (var j = 0; j < todosEnlaces.length; j++) {
        // Si el enlace coincide con la página actual, le añadimos la clase activo
        if (todosEnlaces[j].getAttribute("href") === paginaActual) {
            todosEnlaces[j].classList.add("activo");
        }
    }

    // ---- BOTÓN VOLVER ARRIBA ----
    var botonArriba = document.getElementById("btn-arriba");

    if (botonArriba) {
        // Mostramos u ocultamos el botón según el scroll
        window.onscroll = function() {
            if (window.scrollY > 300) {
                botonArriba.style.opacity = "1";
                botonArriba.style.pointerEvents = "auto";
            } else {
                botonArriba.style.opacity = "0";
                botonArriba.style.pointerEvents = "none";
            }
        };

        // Al hacer clic, volvemos arriba del todo
        botonArriba.onclick = function() {
            window.scrollTo({ top: 0, behavior: "smooth" });
        };
    }

};

/*I Used IA For this page */