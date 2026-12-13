/* FÚTBOL AZUL - TABLA DE POSICIONES */

/* DATOS DE DEMOSTRACIÓN */

const clasificaciones = {

    apertura: [

        {
            equipo: "Municipal",
            pj: 10, g: 7, e: 2, p: 1,
            gf: 22, gc: 9,
            forma: ["G", "G", "E", "G", "G"]
        },

        {
            equipo: "Antigua GFC",
            pj: 10, g: 6, e: 3, p: 1,
            gf: 18, gc: 8,
            forma: ["G", "P", "G", "E", "G"]
        },

        {
            equipo: "Comunicaciones",
            pj: 10, g: 6, e: 2, p: 2,
            gf: 17, gc: 9,
            forma: ["E", "G", "G", "P", "G"]
        },

        {
            equipo: "Xelajú MC",
            pj: 10, g: 5, e: 3, p: 2,
            gf: 16, gc: 10,
            forma: ["P", "G", "E", "G", "E"]
        },

        {
            equipo: "Cobán Imperial",
            pj: 10, g: 5, e: 2, p: 3,
            gf: 15, gc: 11,
            forma: ["G", "P", "E", "G", "P"]
        },

        {
            equipo: "Mixco",
            pj: 10, g: 4, e: 3, p: 3,
            gf: 13, gc: 11,
            forma: ["E", "G", "P", "G", "E"]
        },

        {
            equipo: "Malacateco",
            pj: 10, g: 4, e: 2, p: 4,
            gf: 12, gc: 12,
            forma: ["G", "P", "G", "E", "P"]
        },

        {
            equipo: "Guastatoya",
            pj: 10, g: 3, e: 4, p: 3,
            gf: 11, gc: 12,
            forma: ["E", "P", "E", "G", "E"]
        },

        {
            equipo: "Achuapa",
            pj: 10, g: 3, e: 2, p: 5,
            gf: 9, gc: 14,
            forma: ["P", "G", "P", "E", "P"]
        },

        {
            equipo: "Marquense",
            pj: 10, g: 2, e: 3, p: 5,
            gf: 8, gc: 16,
            forma: ["P", "E", "P", "G", "P"]
        },

        {
            equipo: "Aurora",
            pj: 10, g: 1, e: 4, p: 5,
            gf: 7, gc: 19,
            forma: ["E", "P", "E", "P", "E"]
        },

        {
            equipo: "Mictlán",
            pj: 10, g: 1, e: 2, p: 7,
            gf: 5, gc: 22,
            forma: ["P", "P", "E", "P", "P"]
        }

    ],

    clausura: [],

    acumulada: []

};


/* NOMBRES DE LOS TORNEOS */

const nombresTorneos = {

    apertura: "TORNEO APERTURA",

    clausura: "TORNEO CLAUSURA",

    acumulada: "TABLA ACUMULADA"

};


/* CALCULAR PUNTOS Y DIFERENCIA DE GOLES */

function calcularClasificacion(equipos) {

    return equipos.map(equipo => ({

        ...equipo,

        puntos: equipo.g * 3 + equipo.e,

        diferencia: equipo.gf - equipo.gc

    })).sort((a, b) =>

        b.puntos - a.puntos ||

        b.diferencia - a.diferencia ||

        b.gf - a.gf ||

        a.equipo.localeCompare(b.equipo, "es")

    );

}


/* GENERAR TABLA ACUMULADA */

function calcularAcumulada() {

    const equipos = new Map();

    const torneos = [

        ...clasificaciones.apertura,

        ...clasificaciones.clausura

    ];

    torneos.forEach(equipo => {

        if (!equipos.has(equipo.equipo)) {

            equipos.set(equipo.equipo, {

                equipo: equipo.equipo,

                pj: 0,
                g: 0,
                e: 0,
                p: 0,
                gf: 0,
                gc: 0,

                forma: []

            });

        }

        const acumulado = equipos.get(equipo.equipo);

        acumulado.pj += equipo.pj;
        acumulado.g += equipo.g;
        acumulado.e += equipo.e;
        acumulado.p += equipo.p;
        acumulado.gf += equipo.gf;
        acumulado.gc += equipo.gc;

        acumulado.forma = [

            ...acumulado.forma,

            ...(equipo.forma || [])

        ].slice(-5);

    });

    return Array.from(equipos.values());

}


/* COLORES AUTOMÁTICOS POR POSICIÓN */

function obtenerZona(posicion, torneo, total) {

    /* TABLA ACUMULADA */

    if (torneo === "acumulada") {

        if (total >= 12 && posicion > total - 2) {

            return "descenso";

        }

        return "neutral";

    }

    /* APERTURA Y CLAUSURA */

    if (posicion <= 2) {

        return "semifinales";

    }

    if (posicion <= 6) {

        return "cuartos";

    }

    return "neutral";

}


/* ÚLTIMOS CINCO PARTIDOS */

function crearForma(forma) {

    if (!forma || forma.length === 0) {

        return "—";

    }

    const clases = {

        G: "ganado",

        E: "empatado",

        P: "perdido"

    };

    const nombres = {

        G: "Ganado",

        E: "Empatado",

        P: "Perdido"

    };

    return `

        <div class="forma-equipo">

            ${forma.filter(resultado =>
                Object.hasOwn(clases, resultado)
            ).slice(-5).map(resultado => `

                <span class="forma ${clases[resultado]}"
                      title="${nombres[resultado]}">

                    ${resultado}

                </span>

            `).join("")}

        </div>

    `;

}


/* ACTUALIZAR LEYENDA DE COLORES */

function actualizarLeyenda(torneo) {

    const leyenda = document.getElementById(
        "leyenda-posiciones"
    );

    const acumulada = torneo === "acumulada";

    leyenda.innerHTML = `

        <h3>

            ${acumulada
                ? "ZONAS DE LA TABLA ACUMULADA"
                : "ZONAS DE CLASIFICACIÓN"}

        </h3>

        ${acumulada ? `

            <div class="leyenda-fila">

                <span class="color-leyenda neutral"></span>

                <span>Fuera de la zona de descenso</span>

            </div>

            <div class="leyenda-fila">

                <span class="color-leyenda descenso"></span>

                <span>Zona de descenso</span>

            </div>

        ` : `

            <div class="leyenda-fila">

                <span class="color-leyenda semifinales"></span>

                <span>
                    Clasificación directa a semifinales
                </span>

            </div>

            <div class="leyenda-fila">

                <span class="color-leyenda cuartos"></span>

                <span>
                    Clasificación a cuartos de final
                </span>

            </div>

            <div class="leyenda-fila">

                <span class="color-leyenda neutral"></span>

                <span>Fuera de la fase final</span>

            </div>

        `}

    `;

}


/* MOSTRAR TABLA DE POSICIONES */

function mostrarPosiciones(torneo) {

    const cuerpo = document.getElementById(
        "cuerpo-posiciones"
    );

    const titulo = document.getElementById(
        "titulo-torneo"
    );

    titulo.textContent = nombresTorneos[torneo];

    actualizarLeyenda(torneo);

    const datos = torneo === "acumulada"

        ? calcularAcumulada()

        : clasificaciones[torneo];


    /* SI NO EXISTEN DATOS */

    if (!datos || datos.length === 0) {

        cuerpo.innerHTML = `

            <tr>

                <td colspan="11" class="sin-datos">

                    Sin datos disponibles

                </td>

            </tr>

        `;

        return;

    }


    /* ORDENAR EQUIPOS */

    const equipos = calcularClasificacion(datos);


    /* CREAR FILAS */

    cuerpo.innerHTML = equipos.map((equipo, indice) => {

        const posicion = indice + 1;

        const zona = obtenerZona(
            posicion,
            torneo,
            equipos.length
        );

        const diferencia = equipo.diferencia > 0

            ? "+" + equipo.diferencia

            : equipo.diferencia;

        return `

            <tr class="${zona}">

                <td>${posicion}</td>

                <td>${equipo.equipo}</td>

                <td>${equipo.pj}</td>

                <td>${equipo.g}</td>

                <td>${equipo.e}</td>

                <td>${equipo.p}</td>

                <td>${equipo.gf}</td>

                <td>${equipo.gc}</td>

                <td>${diferencia}</td>

                <td>${equipo.puntos}</td>

                <td>

                    ${crearForma(equipo.forma)}

                </td>

            </tr>

        `;

    }).join("");

}


/* BOTONES DE LOS TORNEOS */

const botonesTorneos = document.querySelectorAll(
    ".selector-torneos button"
);

botonesTorneos.forEach(boton => {

    boton.addEventListener("click", () => {

        botonesTorneos.forEach(elemento => {

            elemento.classList.remove("torneo-activo");

            elemento.setAttribute("aria-pressed", "false");

        });

        boton.classList.add("torneo-activo");

        boton.setAttribute("aria-pressed", "true");

        mostrarPosiciones(boton.dataset.torneo);

    });

    boton.setAttribute(
        "aria-pressed",
        String(boton.classList.contains("torneo-activo"))
    );

});


/* MOSTRAR APERTURA AL ENTRAR */

mostrarPosiciones("apertura");
