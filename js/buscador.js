// =====================================================
// BUSCADOR DE LA WEB (Nagely)
// Busca productos, gatos e información en todas las páginas.
// =====================================================

// Índice con todo lo que se puede buscar: nombre, página y sección
const indice = [
    // Cafetería
    { nombre: "Cappuccino gatuno", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Matcha latte", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Mocha ronroneo", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Croissant de mantequilla", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Tostada de aguacate", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Tortitas de gatito", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Tiramisú gatuno", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Galletas de huellita", pagina: "cafeteria.html", seccion: "Cafetería" },
    { nombre: "Brownie de chocolate", pagina: "cafeteria.html", seccion: "Cafetería" },
    // Productos
    { nombre: "Taza gatuna", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Termo con pajita", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Posavasos de gatitos", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Peluche gatito", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Llavero de tu gato", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Diadema de orejitas", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Libreta gatuna", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Pegatinas de gatos", pagina: "productos.html", seccion: "Tienda" },
    { nombre: "Bolsa gatuna", pagina: "productos.html", seccion: "Tienda" },
    // Vegano
    { nombre: "Chai latte de avena", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Golden latte", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Batido de frutas", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Bowl gatuno", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Tostada de hummus", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Onigiri de gatito", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Galletas de avena", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Cupcake de chocolate", pagina: "vegano.html", seccion: "Vegano" },
    { nombre: "Banana bread", pagina: "vegano.html", seccion: "Vegano" },
    // Gatos de la casa
    { nombre: "Canela", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Luna", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Nube", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Mochi", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Churro", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Bombón", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    { nombre: "Tory", pagina: "sobreNosotros.html", seccion: "Nuestros gatos" },
    // Información
    { nombre: "Dónde estamos", pagina: "encuentranos.html", seccion: "Encuéntranos", extra: "direccion metro mapa ubicacion" },
    { nombre: "Horario", pagina: "encuentranos.html", seccion: "Encuéntranos", extra: "abierto cerrado horas" },
    { nombre: "Antes de venir", pagina: "encuentranos.html", seccion: "Encuéntranos", extra: "normas reglas" },
    { nombre: "Escríbenos", pagina: "contacto.html", seccion: "Contacto", extra: "reserva reservar mesa formulario mensaje telefono correo" },
    { nombre: "Adopción", pagina: "sobreNosotros.html", seccion: "Sobre nosotros", extra: "adoptar busca hogar protectora" },
    { nombre: "Nuestra historia", pagina: "sobreNosotros.html", seccion: "Sobre nosotros", extra: "quienes somos" }
];

// Quita tildes y mayúsculas para comparar ("Tiramisú" = "tiramisu")
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

// Devuelve los resultados que contienen lo escrito (como mucho 6)
function buscar(texto) {
    const busqueda = normalizar(texto);
    if (busqueda === "") {
        return [];
    }
    return indice
        .filter(item => normalizar(item.nombre + " " + item.seccion + " " + (item.extra || "")).includes(busqueda))
        .slice(0, 6);
}

// Enlace a la página con el nombre buscado, para resaltarlo al llegar
function enlace(item) {
    return item.pagina + "?buscar=" + encodeURIComponent(item.nombre);
}

// ---------- 1. Lista de sugerencias mientras escribes ----------
function prepararBuscador() {
    const caja = document.querySelector("search");
    if (!caja) {
        return;
    }
    const input = caja.querySelector("input");
    const boton = caja.querySelector("#search-btt");

    input.placeholder = "Buscar…";
    input.setAttribute("aria-label", "Buscar en la web");

    const lista = document.createElement("ul");
    lista.className = "buscador__resultados";
    caja.appendChild(lista);

    function pintar() {
        const resultados = buscar(input.value);
        lista.innerHTML = "";

        if (input.value.trim() === "") {
            lista.classList.remove("buscador__resultados--abierto");
            return;
        }

        if (resultados.length === 0) {
            lista.innerHTML = '<li class="buscador__vacio">No hemos encontrado nada 😿</li>';
        } else {
            resultados.forEach(item => {
                const li = document.createElement("li");
                li.innerHTML = '<a href="' + enlace(item) + '">' + item.nombre +
                    '<span class="buscador__seccion">' + item.seccion + '</span></a>';
                lista.appendChild(li);
            });
        }
        lista.classList.add("buscador__resultados--abierto");
    }

    // Al pulsar Enter o la lupa, va al primer resultado
    function irAlPrimero() {
        const resultados = buscar(input.value);
        if (resultados.length > 0) {
            window.location.href = enlace(resultados[0]);
        } else {
            pintar();
        }
    }

    input.addEventListener("input", pintar);
    input.addEventListener("keydown", evento => {
        if (evento.key === "Enter") {
            irAlPrimero();
        }
        if (evento.key === "Escape") {
            input.value = "";
            pintar();
        }
    });
    boton.addEventListener("click", irAlPrimero);

    // Si haces clic fuera del buscador, la lista se cierra
    document.addEventListener("click", evento => {
        if (!caja.contains(evento.target)) {
            lista.classList.remove("buscador__resultados--abierto");
        }
    });
}

// ---------- 2. Al llegar a la página, resalta lo que buscaste ----------
function resaltarBusqueda() {
    const parametros = new URLSearchParams(window.location.search);
    const buscado = parametros.get("buscar");
    if (!buscado) {
        return;
    }

    const titulos = document.querySelectorAll(".producto__nombre, .michi__nombre, .info__titulo, .nota__titulo");
    const encontrado = Array.from(titulos).find(titulo => normalizar(titulo.textContent) === normalizar(buscado));
    if (!encontrado) {
        return;
    }

    const ficha = encontrado.closest("article") || encontrado;
    ficha.scrollIntoView({ behavior: "smooth", block: "center" });
    ficha.classList.add("resaltado");
    setTimeout(() => ficha.classList.remove("resaltado"), 3000);
}

document.addEventListener("DOMContentLoaded", () => {
    prepararBuscador();
    resaltarBusqueda();
});
