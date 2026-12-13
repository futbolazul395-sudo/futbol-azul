// FÚTBOL AZUL - DETALLES DEL PARTIDO

// INFORMACIÓN DE DEMOSTRACIÓN

const partidos = {
    1: {
        local: "Municipal",
        visitante: "Antigua GFC",
        marcador: "2 - 1",
        estado: "● EN VIVO · 67'",
        color: "#39FF70",
        estadio: "Estadio El Trébol",
        descanso: "1 - 1",
        alineaciones: true,
        eventos: [
            {
                minuto: 62,
                icono: "⚽",
                jugador: "José Martínez",
                lado: "local",
                resultado: "2 - 1"
            },
            {
                minuto: 53,
                icono: "🟨",
                jugador: "Jugador de prueba 2",
                lado: "visitante"
            },
            {
                minuto: 49,
                icono: "🟥",
                jugador: "Jugador de prueba 3",
                lado: "local"
            },
            {
                minuto: 38,
                icono: "⚽",
                jugador: "Óscar Santis",
                lado: "visitante",
                resultado: "1 - 1"
            },
            {
                minuto: 25,
                icono: "🟨",
                jugador: "Jugador de prueba 4",
                lado: "local"
            },
            {
                minuto: 12,
                icono: "⚽",
                jugador: "José Martínez",
                lado: "local",
                resultado: "1 - 0"
            }
        ]
    },

    2: {
        local: "Malacateco",
        visitante: "Guastatoya",
        marcador: "1 - 0",
        estado: "FINALIZADA",
        color: "#FF5050",
        estadio: "Estadio Santa Lucía",
        descanso: "0 - 0",
        alineaciones: false,
        eventos: [
            {
                minuto: 75,
                icono: "⚽",
                jugador: "Jugador de prueba 5",
                lado: "local",
                resultado: "1 - 0"
            }
        ]
    },

    3: {
        local: "Cobán Imperial",
        visitante: "Mixco",
        marcador: "VS",
        estado: "19:00 HORAS",
        color: "#FFFFFF",
        estadio: "Estadio José Ángel Rossi",
        alineaciones: false,
        eventos: []
    },

    4: {
        local: "Comunicaciones",
        visitante: "Xelajú MC",
        marcador: "0 - 0",
        estado: "● EN VIVO · 34'",
        color: "#39FF70",
        estadio: "Estadio Cementos Progreso",
        alineaciones: false,
        eventos: [
            {
                minuto: 20,
                icono: "🟨",
                jugador: "Jugador de prueba 6",
                lado: "visitante"
            }
        ]
    }
};


// IDENTIFICAR EL PARTIDO

const parametros = new URLSearchParams(
    window.location.search
);

const id = parametros.get("id") || "1";

const partido = Object.hasOwn(partidos, id)
    ? partidos[id]
    : null;


// MOSTRAR INFORMACIÓN DEL PARTIDO

if (partido) {

    const equipos =
        document.querySelectorAll(".equipo");

    equipos[0].textContent = partido.local;

    equipos[1].textContent = partido.visitante;

    document.querySelector(".goles").textContent =
        partido.marcador;

    const estado =
        document.querySelector(".estado");

    estado.textContent = partido.estado;

    estado.style.color = partido.color;

    document.querySelector(".estadio").textContent =
        "🏟️ " + partido.estadio;


    // RESUMEN DEL PARTIDO

    const resumen =
        document.getElementById("resumen");

    resumen.innerHTML = "";


    // MOSTRAR CADA ACONTECIMIENTO

    function mostrarEvento(evento) {

        const fila =
            document.createElement("div");

        fila.className =
            "evento " + evento.lado;

        const minuto =
            document.createElement("span");

        minuto.textContent =
            evento.minuto + "'";

        const jugador =
            document.createElement("span");

        jugador.textContent =
            evento.icono + " " + evento.jugador;

        fila.append(minuto, jugador);

        if (evento.resultado) {

            const resultado =
                document.createElement("strong");

            resultado.textContent =
                evento.resultado;

            fila.appendChild(resultado);

        }

        resumen.appendChild(fila);

    }


    // MOSTRAR LOS TIEMPOS DEL PARTIDO

    if (partido.eventos.length === 0) {

        resumen.innerHTML =
            '<p class="sin-datos">El partido aún no ha comenzado.</p>';

    } else {

        if (
            partido.descanso ||
            partido.eventos.some(e => e.minuto > 45)
        ) {

            resumen.innerHTML +=
                "<h2>SEGUNDO TIEMPO</h2>";

            partido.eventos
                .filter(e => e.minuto > 45)
                .forEach(mostrarEvento);

        }

        if (partido.descanso) {

            resumen.innerHTML +=
                "<h2>DESCANSO · " +
                partido.descanso +
                "</h2>";

        }

        resumen.innerHTML +=
            "<h2>PRIMER TIEMPO</h2>";

        partido.eventos
            .filter(e => e.minuto <= 45)
            .forEach(mostrarEvento);

    }


    // ALINEACIONES INDEPENDIENTES

    const contenedorAlineaciones =
        document.getElementById(
            "contenido-alineaciones"
        );

    if (contenedorAlineaciones) {

        if (
            id === "1" &&
            partido.alineaciones &&
            typeof mostrarAlineaciones === "function"
        ) {

            mostrarAlineaciones(alineacionPrueba);

        } else {

            contenedorAlineaciones.innerHTML = `

                <div class="formacion-equipo">

                    <strong>${partido.local}</strong>

                    <span>--</span>

                </div>

                <div style="
                    text-align:center;
                    padding:35px 15px;
                    border:1px solid rgba(255,255,255,0.5);
                    border-radius:8px;
                    margin:15px 0;
                ">

                    <div style="font-size:35px;">
                        ⚽
                    </div>

                    <h3>
                        ALINEACIONES NO DISPONIBLES
                    </h3>

                    <p>
                        Sin datos disponibles
                    </p>

                </div>

                <div class="formacion-equipo">

                    <strong>${partido.visitante}</strong>

                    <span>--</span>

                </div>

                <section class="bloque-alineaciones">

                    <h3>DIRECTORES TÉCNICOS</h3>

                    <div class="columnas-equipos">

                        <div>
                            <strong>${partido.local}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                        <div>
                            <strong>${partido.visitante}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                    </div>

                </section>

                <section class="bloque-alineaciones">

                    <h3>SUPLENTES</h3>

                    <div class="columnas-equipos">

                        <div>
                            <strong>${partido.local}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                        <div>
                            <strong>${partido.visitante}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                    </div>

                </section>

                <section class="bloque-alineaciones">

                    <h3>LESIONADOS Y SUSPENDIDOS</h3>

                    <div class="columnas-equipos">

                        <div>
                            <strong>${partido.local}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                        <div>
                            <strong>${partido.visitante}</strong>
                            <p>Sin datos disponibles</p>
                        </div>

                    </div>

                </section>

            `;

        }

    }

// MOSTRAR ESTADÍSTICAS DEL PARTIDO

    if (typeof mostrarEstadisticas === "function") {

        mostrarEstadisticas(id, partido);

    }

} else {

    document.querySelector("main").textContent =
        "Partido no disponible.";

}
