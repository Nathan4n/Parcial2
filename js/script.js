/* ==========================================================================
   PIXEL & PERSONA · Interactividad del sitio
   Autor: Nathan Andreve · Desarrollo de Software V
   JavaScript sin librerías. Cada bloque revisa si el elemento existe en la
   página antes de usarlo, así el mismo archivo sirve para todas las páginas.
   ========================================================================== */


/* ---------- 1. Menú para pantallas pequeñas ---------- */
const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector(".menu");

if (botonMenu && menu) {
    botonMenu.addEventListener("click", function () {
        const abierto = menu.classList.toggle("abierto");

        // Se informa el estado del menú a los lectores de pantalla
        botonMenu.setAttribute("aria-expanded", abierto);
        botonMenu.textContent = abierto ? "✕ Cerrar" : "☰ Menú";
    });

    // La tecla Escape cierra el menú (control y libertad del usuario)
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && menu.classList.contains("abierto")) {
            menu.classList.remove("abierto");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.textContent = "☰ Menú";
            botonMenu.focus();
        }
    });
}


/* ---------- 2. Botón "volver arriba" ---------- */
const botonArriba = document.querySelector(".boton-arriba");

if (botonArriba) {
    // Se muestra solo cuando el usuario ha bajado más de 500 px
    window.addEventListener("scroll", function () {
        if (window.scrollY > 500) {
            botonArriba.classList.add("visible");
        } else {
            botonArriba.classList.remove("visible");
        }
    });

    botonArriba.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* ---------- 3. Filtro de herramientas por categoría ---------- */
const botonesFiltro = document.querySelectorAll(".filtro");
const herramientas = document.querySelectorAll(".herramienta");
const contador = document.querySelector(".contador");

function filtrarHerramientas(categoria) {
    let visibles = 0;

    herramientas.forEach(function (tarjeta) {
        const coincide = categoria === "todas" || tarjeta.dataset.categoria === categoria;
        tarjeta.classList.toggle("oculto", !coincide);
        if (coincide) {
            visibles++;
        }
    });

    // Retroalimentación: cuántas herramientas se están mostrando
    if (contador) {
        contador.textContent = "Mostrando " + visibles + " de " + herramientas.length + " herramientas.";
    }
}

botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        botonesFiltro.forEach(function (otro) {
            otro.setAttribute("aria-pressed", "false");
        });
        boton.setAttribute("aria-pressed", "true");
        filtrarHerramientas(boton.dataset.filtro);
    });
});

if (herramientas.length > 0) {
    filtrarHerramientas("todas");
}


/* ---------- 4. Cuestionario: ¿qué heurística se aplica? ---------- */
const formQuiz = document.querySelector("#quiz-form");
const resultadoQuiz = document.querySelector("#quiz-resultado");

if (formQuiz && resultadoQuiz) {
    const preguntas = formQuiz.querySelectorAll(".quiz-pregunta");

    formQuiz.addEventListener("submit", function (evento) {
        evento.preventDefault();   // evita que la página se recargue

        let aciertos = 0;
        let sinResponder = 0;

        preguntas.forEach(function (pregunta) {
            const correcta = pregunta.dataset.correcta;
            const elegida = pregunta.querySelector("input:checked");

            // Se limpian los colores de un intento anterior
            pregunta.querySelectorAll("label").forEach(function (label) {
                label.classList.remove("correcta", "incorrecta");
            });

            if (!elegida) {
                sinResponder++;
                return;
            }

            const labelElegida = elegida.closest("label");
            if (elegida.value === correcta) {
                aciertos++;
                labelElegida.classList.add("correcta");
            } else {
                labelElegida.classList.add("incorrecta");
                // Se marca también la opción correcta para aprender del error
                const inputCorrecto = pregunta.querySelector('input[value="' + correcta + '"]');
                inputCorrecto.closest("label").classList.add("correcta");
            }
        });

        // Prevención de errores: se avisa si faltan preguntas
        if (sinResponder > 0) {
            resultadoQuiz.textContent = "Te falta responder " + sinResponder +
                " pregunta(s). Selecciona una opción en cada una y vuelve a intentarlo.";
            return;
        }

        let mensaje = "Obtuviste " + aciertos + " de " + preguntas.length + " respuestas correctas. ";
        if (aciertos === preguntas.length) {
            mensaje += "¡Excelente! Dominas las heurísticas.";
        } else if (aciertos >= preguntas.length / 2) {
            mensaje += "¡Buen trabajo! Revisa las respuestas marcadas en verde.";
        } else {
            mensaje += "Repasa las heurísticas de esta página e inténtalo de nuevo.";
        }
        resultadoQuiz.textContent = mensaje;
    });

    // Reiniciar: permite deshacer y comenzar otra vez
    formQuiz.addEventListener("reset", function () {
        formQuiz.querySelectorAll("label").forEach(function (label) {
            label.classList.remove("correcta", "incorrecta");
        });
        resultadoQuiz.textContent = "Selecciona una opción en cada pregunta y presiona «Revisar respuestas».";
    });
}


/* ---------- 5. Año actual en el pie de página ---------- */
const anio = document.querySelector("#anio");

if (anio) {
    anio.textContent = new Date().getFullYear();
}
