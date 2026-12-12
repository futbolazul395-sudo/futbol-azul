// FÚTBOL AZUL - DETALLES DEL PARTIDO

// Información de demostración
const partidos = {
    1: {
        local: "Municipal",
        visitante: "Antigua GFC",
        marcador: "2 - 1",
        estado: "● EN VIVO · 67'",
        color: "#39FF70",
        estadio: "Estadio El Trébol",
        descanso: "1 - 1",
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
        eventos: []
    },

    4: {
        local: "Comunicaciones",
        visitante: "Xelajú MC",
        marcador: "0 - 0",
        estado: "● EN VIVO · 34'",
        color: "#39FF70",
        estadio: "Estadio Cementos Progreso",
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
const partido = partidos[id];

// MOSTRAR INFORMACIÓN

if (partido) {

    const equipos = document.querySelectorAll(".equipo");

    equipos[0].textContent = partido.local;
    equipos[1].textContent = partido.visitante;

    document.querySelector(".goles").textContent =
        partido.marcador;

    const estado = document.querySelector(".estado");

    estado.textContent = partido.estado;
    estado.style.color = partido.color;

    document.querySelector(".estadio").textContent =
        "🏟️ " + partido.estadio;

    const resumen = document.getElementById("resumen");

    resumen.innerHTML = "";

    function mostrarEvento(evento) {

        const fila = document.createElement("div");

        fila.className = "evento " + evento.lado;

        const minuto = document.createElement("span");
        minuto.textContent = evento.minuto + "'";

        const jugador = document.createElement("span");
        jugador.textContent =
            evento.icono + " " + evento.jugador;

        fila.append(minuto, jugador);

        if (evento.resultado) {
            const resultado = document.createElement("strong");
            resultado.textContent = evento.resultado;
            fila.appendChild(resultado);
        }

        resumen.appendChild(fila);
    }

    if (partido.eventos.length === 0) {

        resumen.innerHTML =
            '<p class="sin-datos">El partido aún no ha comenzado.</p>';

    } else {

        if (partido.descanso) {

            resumen.innerHTML += "<h2>SEGUNDO TIEMPO</h2>";

            partido.eventos
                .filter(e => e.minuto > 45)
                .forEach(mostrarEvento);

            resumen.innerHTML +=
                "<h2>DESCANSO · " +
                partido.descanso + "</h2>";
        }

        resumen.innerHTML += "<h2>PRIMER TIEMPO</h2>";

        partido.eventos
            .filter(e => e.minuto <= 45)
            .forEach(mostrarEvento);
    }

} else {

    document.querySelector("main").textContent =
        "Partido no disponible.";

}
