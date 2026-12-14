// ========================================
// FÚTBOL AZUL - FAVORITOS
// LA VOZ DE LA AFICIÓN
// ========================================

"use strict";

// CONFIGURACIÓN INICIAL

const configuracionVotacion = {
    anio: 2027,
    habilitada: false
};

// EQUIPOS PARTICIPANTES
// Lista provisional hasta confirmar la temporada.

const equiposAficion = [
    { id: 1, nombre: "Achuapa", votos: 0 },
    { id: 2, nombre: "Antigua GFC", votos: 0 },
    { id: 3, nombre: "Aurora", votos: 0 },
    { id: 4, nombre: "Cobán Imperial", votos: 0 },
    { id: 5, nombre: "Comunicaciones", votos: 0 },
    { id: 6, nombre: "Guastatoya", votos: 0 },
    { id: 7, nombre: "Malacateco", votos: 0 },
    { id: 8, nombre: "Marquense", votos: 0 },
    { id: 9, nombre: "Mictlán", votos: 0 },
    { id: 10, nombre: "Mixco", votos: 0 },
    { id: 11, nombre: "Municipal", votos: 0 },
    { id: 12, nombre: "Xelajú MC", votos: 0 }
];

// FORMATO DE NÚMEROS

function formatoNumero(numero) {
    return new Intl.NumberFormat("es-GT").format(numero);
}

// CALCULAR TOTAL DE VOTOS

function calcularTotalVotos() {
    return equiposAficion.reduce(
        (total, equipo) => total + equipo.votos,
        0
    );
}

// CALCULAR PORCENTAJES

function calcularPorcentaje(votos, total) {
    if (total === 0) {
        return 0;
    }

    return (votos / total) * 100;
}

// ORDENAR EQUIPOS

function ordenarAficiones() {
    return [...equiposAficion].sort((a, b) => {

        if (b.votos !== a.votos) {
            return b.votos - a.votos;
        }

        return a.nombre.localeCompare(b.nombre, "es");
    });
}

// MOSTRAR RANKING DE AFICIONES

function mostrarRanking() {

    const contenedor = document.getElementById(
        "lista-aficiones"
    );

    const contador = document.getElementById(
        "total-votos"
    );

    const total = calcularTotalVotos();

    contador.textContent = formatoNumero(total);

    contenedor.innerHTML = "";

    const equiposOrdenados = ordenarAficiones();

    let puesto = 1;

    equiposOrdenados.forEach((equipo, indice) => {

        if (
            indice > 0 &&
            equipo.votos !== equiposOrdenados[indice - 1].votos
        ) {
            puesto = indice + 1;
        }

        const porcentaje = calcularPorcentaje(
            equipo.votos,
            total
        );

        const fila = document.createElement("article");

        fila.className = "fila-aficion";

        const informacion = document.createElement("div");

        informacion.className = "info-aficion";

        // PUESTO

        const posicion = document.createElement("div");

        posicion.className = "puesto-aficion";

        posicion.textContent = total === 0
            ? "—"
            : puesto + ".";

        // NOMBRE Y CANTIDAD DE VOTOS

        const datos = document.createElement("div");

        datos.className = "datos-aficion";

        const nombre = document.createElement("div");

        nombre.className = "nombre-aficion";

        nombre.textContent = equipo.nombre;

        const cantidad = document.createElement("div");

        cantidad.className = "cantidad-votos";

        cantidad.textContent =
            formatoNumero(equipo.votos) +
            (equipo.votos === 1 ? " voto" : " votos");

        datos.appendChild(nombre);

        datos.appendChild(cantidad);

        // PORCENTAJE

        const porcentajeTexto = document.createElement("div");

        porcentajeTexto.className = "porcentaje-aficion";

        porcentajeTexto.textContent =
            porcentaje.toFixed(1) + "%";

        // BARRA DE PROGRESO

        const barra = document.createElement("div");

        barra.className = "barra-aficion";

        barra.setAttribute("role", "progressbar");

        barra.setAttribute("aria-label", equipo.nombre);

        barra.setAttribute("aria-valuemin", "0");

        barra.setAttribute("aria-valuemax", "100");

        barra.setAttribute(
            "aria-valuenow",
            porcentaje.toFixed(1)
        );

        const progreso = document.createElement("div");

        progreso.className = "progreso-aficion";

        progreso.style.width = "0%";

        barra.appendChild(progreso);

        // CONSTRUIR FILA

        informacion.appendChild(posicion);

        informacion.appendChild(datos);

        informacion.appendChild(porcentajeTexto);

        fila.appendChild(informacion);

        fila.appendChild(barra);

        contenedor.appendChild(fila);

        requestAnimationFrame(() => {
            progreso.style.width = porcentaje + "%";
        });

    });
}

// CAMBIAR ENTRE PESTAÑAS

function configurarPestanas() {

    const pestanas = document.querySelectorAll(".pestana");

    const secciones = document.querySelectorAll(".seccion");

    pestanas.forEach((boton) => {

        boton.addEventListener("click", () => {

            pestanas.forEach((pestana) => {

                pestana.classList.remove("seleccionada");

                pestana.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            secciones.forEach((seccion) => {

                seccion.classList.remove("visible");

                seccion.hidden = true;

            });

            boton.classList.add("seleccionada");

            boton.setAttribute("aria-pressed", "true");

            const destino = document.getElementById(
                boton.dataset.seccion
            );

            if (destino) {

                destino.hidden = false;

                destino.classList.add("visible");

            }

        });

    });

}

// CONFIGURAR VOTACIÓN

function configurarVotacion() {

    const anio = document.getElementById(
        "anio-votacion"
    );

    const boton = document.getElementById(
        "boton-votar"
    );

    const estado = document.getElementById(
        "estado-votacion"
    );

    anio.textContent = configuracionVotacion.anio;

    // La votación permanece bloqueada hasta
    // conectar Google y Supabase.

    boton.disabled = true;

    estado.textContent =
        "Votación próximamente disponible";

}

// CONFIGURAR MI ZONA FUTBOLÍSTICA

function configurarZonaFutbolistica() {

    const nombre = document.getElementById(
        "nombre-equipo-favorito"
    );

    const estado = document.getElementById(
        "estado-equipo-favorito"
    );

    nombre.textContent = "Aún no has votado";

    estado.textContent =
        "Vota por tu equipo para personalizar tu zona futbolística.";

    document.querySelectorAll(".opcion-zona")
        .forEach((boton) => {

            boton.disabled = true;

        });

}

// INICIAR PÁGINA

document.addEventListener("DOMContentLoaded", () => {

    configurarPestanas();

    configurarVotacion();

    mostrarRanking();

    configurarZonaFutbolistica();

});

// INICIAR SESIÓN CON GOOGLE

async function iniciarSesionGoogle() {

    const { error } = await clienteSupabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: "https://futbolazul395-sudo.github.io/futbol-azul/favoritos.html"
        }
    });

    if (error) {
        console.error("Error de autenticación:", error.message);
        alert("No se pudo iniciar sesión con Google.");
    }

}


// CERRAR SESIÓN

async function cerrarSesionGoogle() {

    const { error } = await clienteSupabase.auth.signOut();

    if (error) {
        console.error("Error al cerrar sesión:", error.message);
        alert("No se pudo cerrar la sesión.");
    }

}


// CONFIGURAR AUTENTICACIÓN

function configurarAutenticacion() {

    const botonGoogle =
        document.getElementById("boton-google");

    const botonCerrar =
        document.getElementById("boton-cerrar-sesion");

    const estado =
        document.getElementById("estado-sesion");

    botonGoogle.addEventListener(
        "click", iniciarSesionGoogle
    );

    botonCerrar.addEventListener(
        "click", cerrarSesionGoogle
    );

    clienteSupabase.auth.onAuthStateChange(
        (evento, sesion) => {

            if (sesion && sesion.user) {

                botonGoogle.hidden = true;
                botonCerrar.hidden = false;

                estado.textContent =
                    "¡Bienvenido a Fútbol Azul! Sesión iniciada.";

            } else {

                botonGoogle.hidden = false;
                botonGoogle.disabled = false;
                botonCerrar.hidden = true;

                estado.textContent = "";

            }

        }
    );

}

document.addEventListener(
    "DOMContentLoaded",
    configurarAutenticacion
);
