/* =========================================================
   EcoRenacer - Lógica JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------------------------------------------------------
       1. MENÚ DESPLEGABLE INTERACTIVO ("¿Cómo puedo ayudar?")
       --------------------------------------------------------- */
    const botonDesplegar = document.getElementById("boton-desplegar");
    const menuDesplegable = document.getElementById("menu-desplegable");

    if (botonDesplegar && menuDesplegable) {
        botonDesplegar.addEventListener("click", function () {
            menuDesplegable.classList.toggle("oculto");

            if (menuDesplegable.classList.contains("oculto")) {
                botonDesplegar.textContent = "Ver Acciones Guiadas 🔽";
            } else {
                botonDesplegar.textContent = "Ocultar Acciones 🔼";
            }
        });
    }

    /* ---------------------------------------------------------
       2. VALIDACIÓN DEL FORMULARIO DE CONTACTO
       --------------------------------------------------------- */
    const formulario = document.getElementById("formulario-contacto");
    const respuesta = document.getElementById("mensaje-respuesta");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();

            if (nombre === "" || correo === "" || mensaje === "") {
                respuesta.textContent = "⚠️ Por favor, llena todos los campos obligatorios.";
                respuesta.className = "respuesta-oculta respuesta-error";
                return;
            }

            respuesta.textContent = "¡Gracias por formar parte de EcoRenacer!";
            respuesta.className = "respuesta-oculta respuesta-exito";

            formulario.reset();
        });
    }

    /* ---------------------------------------------------------
       3. MENÚ RESPONSIVO PARA MÓVILES (BOTÓN HAMBURGUESA)
       --------------------------------------------------------- */
    const botonMenu = document.getElementById("boton-menu");
    const menuPrincipal = document.getElementById("menu-principal");

    if (botonMenu && menuPrincipal) {
        // Abrir o cerrar menú al pulsar el botón hamburguesa
        botonMenu.addEventListener("click", function (e) {
            e.stopPropagation();
            menuPrincipal.classList.toggle("activo");
        });

        // Cerrar el menú automáticamente al hacer clic en cualquier opción
        const enlacesMenu = menuPrincipal.querySelectorAll("a");
        enlacesMenu.forEach(function (enlace) {
            enlace.addEventListener("click", function () {
                menuPrincipal.classList.remove("activo");
            });
        });
    }

});