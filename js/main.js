/* =========================================================
   LAUNANE · Animaciones e interacciones
   ========================================================= */
(function () {
    "use strict";

    var doc = document.documentElement;
    doc.classList.add("js");

    var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 0. Menú móvil ---------- */
    var botonMenu = document.querySelector(".menu-icono");
    var menu = document.getElementById("menu-principal");
    if (botonMenu && menu) {
        function alternarMenu(abrir) {
            botonMenu.setAttribute("aria-expanded", String(abrir));
            botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
            botonMenu.textContent = abrir ? "✕" : "☰";
            menu.classList.toggle("abierto", abrir);
        }
        botonMenu.addEventListener("click", function () {
            alternarMenu(botonMenu.getAttribute("aria-expanded") !== "true");
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.classList.contains("abierto")) {
                alternarMenu(false);
                botonMenu.focus();
            }
        });
    }

    /* ---------- 1. Aparición al hacer scroll ---------- */
    var selectoresRevelar = [
        ".titulo-seccion",
        ".producto",
        ".filosofia .contenedor > *",
        ".valores > div",
        ".galeria-item",
        ".resena",
        ".banda .contenedor > *",
        ".newsletter .contenedor > *",
        ".pie-columnas > div",
        ".cabecera-pagina .contenedor > *",
        ".dato",
        ".formulario",
        ".resumen",
        ".puntuacion-global",
        ".mapa"
    ];

    var elementos = document.querySelectorAll(selectoresRevelar.join(","));

    elementos.forEach(function (el) {
        el.classList.add("revelar");
        // Retardo escalonado según su posición entre hermanos revelables
        var hermanos = Array.prototype.filter.call(el.parentElement.children, function (h) {
            return h.matches(selectoresRevelar.join(","));
        });
        var indice = hermanos.indexOf(el);
        el.style.setProperty("--retardo", Math.min(indice, 6) * 0.12 + "s");
    });

    function mostrarTodo(lista) {
        lista.forEach(function (el) { el.classList.add("visible"); });
    }

    if (sinMovimiento || !("IntersectionObserver" in window)) {
        mostrarTodo(elementos);
    } else {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });

        elementos.forEach(function (el) { observador.observe(el); });
    }

    /* ---------- 2. Contadores animados (+2.500, 4,9, 100%) ---------- */
    function formatear(valor, decimales) {
        var partes = valor.toFixed(decimales).split(".");
        partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        return partes.join(",");
    }

    function animarContador(el) {
        var original = el.textContent.trim();
        var m = original.match(/^(\D*)([\d.,]+)(\D*)$/);
        if (!m) return;
        var numeroTexto = m[2];
        var decimales = numeroTexto.indexOf(",") > -1 ? numeroTexto.split(",")[1].length : 0;
        var objetivo = parseFloat(numeroTexto.replace(/\./g, "").replace(",", "."));
        var duracion = 1800;
        var inicio = null;

        function paso(t) {
            if (!inicio) inicio = t;
            var p = Math.min((t - inicio) / duracion, 1);
            var suave = 1 - Math.pow(1 - p, 3);
            el.textContent = m[1] + formatear(objetivo * suave, decimales) + m[3];
            if (p < 1) requestAnimationFrame(paso);
            else el.textContent = original;
        }
        requestAnimationFrame(paso);
    }

    var contadores = document.querySelectorAll(".hero-datos strong, .nota-media strong");
    if (!sinMovimiento && "IntersectionObserver" in window) {
        var obsContador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    animarContador(entrada.target);
                    obsContador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.6 });
        contadores.forEach(function (c) { obsContador.observe(c); });
    }

    /* ---------- 3. Barras de valoraciones ---------- */
    var barras = document.querySelectorAll(".barra");
    if (sinMovimiento || !("IntersectionObserver" in window)) {
        mostrarTodo(barras);
    } else {
        var obsBarras = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    obsBarras.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.5 });
        barras.forEach(function (b, i) {
            b.style.setProperty("--retardo", i * 0.12 + "s");
            obsBarras.observe(b);
        });
    }

    /* ---------- 4. Cabecera con sombra, barra de progreso y parallax ---------- */
    var cabecera = document.querySelector(".cabecera");
    var progreso = document.createElement("div");
    progreso.className = "progreso";
    document.body.appendChild(progreso);

    var fotoHero = document.querySelector(".hero-imagen .foto");
    var selloHero = document.querySelector(".hero-imagen .sello");
    var pendiente = false;

    function alHacerScroll() {
        var y = window.scrollY;
        var alto = document.documentElement.scrollHeight - window.innerHeight;

        if (cabecera) cabecera.classList.toggle("con-scroll", y > 20);
        progreso.style.transform = "scaleX(" + (alto > 0 ? y / alto : 0) + ")";

        if (!sinMovimiento && y < window.innerHeight) {
            if (fotoHero) fotoHero.style.setProperty("--parallax", y * 0.08 + "px");
            if (selloHero) selloHero.style.setProperty("--parallax", y * -0.15 + "px");
        }
        pendiente = false;
    }

    window.addEventListener("scroll", function () {
        if (!pendiente) {
            pendiente = true;
            requestAnimationFrame(alHacerScroll);
        }
    }, { passive: true });
    alHacerScroll();

    /* ---------- 5. Galería con visor (lightbox) ---------- */
    var items = Array.prototype.slice.call(document.querySelectorAll(".galeria-item"));
    if (items.length) {
        var visor = document.createElement("div");
        visor.className = "visor";
        visor.setAttribute("role", "dialog");
        visor.setAttribute("aria-modal", "true");
        visor.setAttribute("aria-label", "Imagen ampliada");
        visor.innerHTML =
            '<button class="visor-cerrar" type="button" aria-label="Cerrar">×</button>' +
            '<button class="visor-flecha visor-anterior" type="button" aria-label="Anterior">‹</button>' +
            '<figure><img alt=""><figcaption></figcaption></figure>' +
            '<button class="visor-flecha visor-siguiente" type="button" aria-label="Siguiente">›</button>';
        document.body.appendChild(visor);

        var visorImg = visor.querySelector("img");
        var visorTexto = visor.querySelector("figcaption");
        var actual = 0;
        var ultimoFoco = null;

        function mostrar(i) {
            actual = (i + items.length) % items.length;
            var img = items[actual].querySelector("img");
            visorImg.classList.remove("entrando");
            void visorImg.offsetWidth; // reinicia la animación
            visorImg.src = img.src;
            visorImg.alt = img.alt;
            visorTexto.textContent = items[actual].dataset.titulo || "";
            visorImg.classList.add("entrando");
        }

        function abrir(i) {
            ultimoFoco = document.activeElement;
            mostrar(i);
            visor.classList.add("abierto");
            document.body.style.overflow = "hidden";
            visor.querySelector(".visor-cerrar").focus();
        }

        function cerrar() {
            visor.classList.remove("abierto");
            document.body.style.overflow = "";
            if (ultimoFoco) ultimoFoco.focus();
        }

        items.forEach(function (item, i) {
            item.addEventListener("click", function () { abrir(i); });
        });
        visor.querySelector(".visor-cerrar").addEventListener("click", cerrar);
        visor.querySelector(".visor-anterior").addEventListener("click", function () { mostrar(actual - 1); });
        visor.querySelector(".visor-siguiente").addEventListener("click", function () { mostrar(actual + 1); });
        visor.addEventListener("click", function (e) {
            if (e.target === visor) cerrar();
        });
        document.addEventListener("keydown", function (e) {
            if (!visor.classList.contains("abierto")) return;
            if (e.key === "Escape") cerrar();
            if (e.key === "ArrowLeft") mostrar(actual - 1);
            if (e.key === "ArrowRight") mostrar(actual + 1);
        });
    }

    /* ---------- 6. Efecto inclinación 3D en tarjetas de producto ---------- */
    if (!sinMovimiento && window.matchMedia("(hover: hover)").matches) {
        document.querySelectorAll(".producto").forEach(function (tarjeta) {
            tarjeta.addEventListener("mousemove", function (e) {
                var r = tarjeta.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width - 0.5;
                var y = (e.clientY - r.top) / r.height - 0.5;
                tarjeta.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
                tarjeta.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
            });
            tarjeta.addEventListener("mouseleave", function () {
                tarjeta.style.setProperty("--rx", "0deg");
                tarjeta.style.setProperty("--ry", "0deg");
            });
        });
    }
})();
