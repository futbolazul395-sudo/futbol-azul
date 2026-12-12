// FÚTBOL AZUL - SISTEMA DE PARTIDOS

// Datos ficticios para pruebas de diseño

const partidos = [
    {
        local: "Municipal",
        visitante: "Antigua GFC",
        marcador: "2 - 1",
        estado: "vivo",
        minuto: 67,
        estadio: "Estadio El Trébol",
        torneo: "apertura"
    },
    {
        local: "Malacateco",
        visitante: "Guastatoya",
        marcador: "1 - 0",
        estado: "finalizado",
        estadio: "Estadio Santa Lucía",
        torneo: "apertura"
    },
    {
        local: "Cobán Imperial",
        visitante: "Mixco",
        marcador: "VS",
        estado: "proximo",
        hora: "19:00",
        estadio: "Estadio José Ángel Rossi",
        torneo: "apertura"
    },
    {
        local: "Comunicaciones",
        visitante: "Xelajú MC",
        marcador: "0 - 0",
        estado: "vivo",
        minuto: 34,
        estadio: "Estadio Cementos Progreso",
        torneo: "apertura"
    }
];

let filtroActual = "todos";

const lista = document.getElementById("lista-partidos");
const torneo = document.getElementById("torneo");
const filtros = document.querySelectorAll(".filtro");

// MOSTRAR PARTIDOS

function mostrarPartidos() {

    lista.innerHTML = "";

    const seleccionados = partidos.filter(partido => {

        const coincideTorneo =
            partido.torneo === torneo.value;

        const coincideEstado =
            filtroActual === "todos" ||
            partido.estado === filtroActual;

        return coincideTorneo && coincideEstado;
    });

    if (seleccionados.length === 0) {
        lista.innerHTML = `
            <p style="text-align:center; padding:25px;">
                No hay partidos de prueba disponibles.
            </p>
        `;
        return;
    }

    seleccionados.forEach(partido => {

        let estadoTexto = "";

        if (partido.estado === "vivo") {
            estadoTexto =
                `● EN VIVO · ${partido.minuto}'`;
        }

        if (partido.estado === "finalizado") {
            estadoTexto = "FINALIZADA";
        }

        if (partido.estado === "proximo") {
            estadoTexto = `${partido.hora} HORAS`;
        }

        const tarjeta = document.createElement("article");

        tarjeta.className = "partido";

        tarjeta.innerHTML = `
            <div class="estado ${partido.estado}">
                ${estadoTexto}
            </div>

            <div class="encuentro">

                <div class="equipo">
                    ${partido.local}
                </div>

                <div class="marcador">
                    ${partido.marcador}
                </div>

                <div class="equipo">
                    ${partido.visitante}
                </div>

            </div>

            <div class="estadio">
                🏟 ${partido.estadio}
            </div>

            <button class="detalles" type="button">
                Detalles del partido ›
            </button>
        `;

        tarjeta.querySelector(".detalles")
            .addEventListener("click", () => {
                alert(
                    "Próximamente: alineaciones, goles, " +
                    "tarjetas y estadísticas del partido."
                );
            });

        lista.appendChild(tarjeta);
    });
}

// FUNCIONAMIENTO DE LOS FILTROS

filtros.forEach(boton => {

    boton.addEventListener("click", () => {

        filtros.forEach(f => {
            f.classList.remove("activo");
        });

        boton.classList.add("activo");

        filtroActual = boton.dataset.filtro;

        mostrarPartidos();
    });
});

// CAMBIAR TORNEO

torneo.addEventListener("change", mostrarPartidos);

// INICIAR SISTEMA

mostrarPartidos();
