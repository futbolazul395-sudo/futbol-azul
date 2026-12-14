/* FÚTBOL AZUL - TABLA DE GOLEADORES */

/* DATOS DE DEMOSTRACIÓN */

const goleadores = {

    apertura: [

        {
            id: 1,
            jugador: "José Martínez",
            equipo: "Municipal",
            pj: 10,
            goles: 12
        },

        {
            id: 2,
            jugador: "Óscar Santis",
            equipo: "Antigua GFC",
            pj: 10,
            goles: 10
        },

        {
            id: 3,
            jugador: "Jugador 3",
            equipo: "Comunicaciones",
            pj: 9,
            goles: 9
        },

        {
            id: 4,
            jugador: "Jugador 4",
            equipo: "Xelajú MC",
            pj: 10,
            goles: 8
        },

        {
            id: 5,
            jugador: "Jugador 5",
            equipo: "Mixco",
            pj: 9,
            goles: 7
        },

        {
            id: 6,
            jugador: "Jugador 6",
            equipo: "Cobán Imperial",
            pj: 10,
            goles: 6
        },

        {
            id: 7,
            jugador: "Jugador 7",
            equipo: "Malacateco",
            pj: 8,
            goles: 5
        },

        {
            id: 8,
            jugador: "Jugador 8",
            equipo: "Guastatoya",
            pj: 10,
            goles: 4
        },

        {
            id: 9,
            jugador: "Jugador 9",
            equipo: "Achuapa",
            pj: 9,
            goles: 3
        },

        {
            id: 10,
            jugador: "Jugador 10",
            equipo: "Marquense",
            pj: 10,
            goles: 2
        }

    ],

    clausura: []

};


/* NOMBRES DE LOS TORNEOS */

const nombresTorneos = {

    apertura: "TORNEO APERTURA",

    clausura: "TORNEO CLAUSURA",

    temporada: "TEMPORADA COMPLETA"

};


/* CALCULAR GOLES DE TODA LA TEMPORADA */

function calcularTemporada() {

    const jugadores = new Map();

    const datos = [

        ...goleadores.apertura,

        ...goleadores.clausura

    ];

    datos.forEach(jugador => {

        if (!jugadores.has(jugador.id)) {

            jugadores.set(jugador.id, {

                id: jugador.id,

                jugador: jugador.jugador,

                equipo: jugador.equipo,

                pj: 0,

                goles: 0

            });

        }

        const acumulado = jugadores.get(jugador.id);

        acumulado.pj += jugador.pj;

        acumulado.goles += jugador.goles;

        acumulado.equipo = jugador.equipo;

    });

    return Array.from(jugadores.values());

}


/* ORDENAR GOLEADORES */

function ordenarGoleadores(datos) {

    return [...datos]

        .filter(jugador => jugador.goles > 0)

        .sort((a, b) =>

            b.goles - a.goles ||

            a.jugador.localeCompare(b.jugador, "es")

        );

}


/* COLORES AUTOMÁTICOS */

function obtenerColor(posicion) {

    if (posicion === 1) {

        return "oro";

    }

    if (posicion === 2) {

        return "plata";

    }

    if (posicion === 3) {

        return "bronce";

    }

    return "neutral";

}


/* MEDALLAS AUTOMÁTICAS */

function obtenerMedalla(posicion) {

    if (posicion === 1) {

        return '<span class="medalla" aria-label="Primer lugar">🥇</span>';

    }

    if (posicion === 2) {

        return '<span class="medalla" aria-label="Segundo lugar">🥈</span>';

    }

    if (posicion === 3) {

        return '<span class="medalla" aria-label="Tercer lugar">🥉</span>';

    }

    return posicion;

}


/* PROTEGER TEXTOS */

function textoSeguro(valor) {

    const elemento = document.createElement("span");

    elemento.textContent = valor ?? "";

    return elemento.innerHTML;

}


/* MOSTRAR TABLA DE GOLEADORES */

function mostrarGoleadores(torneo) {

    const cuerpo = document.getElementById(
        "cuerpo-goleadores"
    );

    const titulo = document.getElementById(
        "titulo-torneo"
    );

    titulo.textContent = nombresTorneos[torneo];


    /* SELECCIONAR TORNEO */

    const datos = torneo === "temporada"

        ? calcularTemporada()

        : goleadores[torneo];


    const jugadores = ordenarGoleadores(datos || []);


    /* SIN DATOS DISPONIBLES */

    if (jugadores.length === 0) {

        cuerpo.innerHTML = `

            <tr>

                <td colspan="4" class="sin-datos">

                    Sin datos disponibles

                </td>

            </tr>

        `;

        return;

    }


    /* CLASIFICACIÓN Y EMPATES */

    let posicion = 0;

    let golesAnteriores = null;


    /* GENERAR FILAS */

    cuerpo.innerHTML = jugadores.map((jugador, indice) => {

        if (jugador.goles !== golesAnteriores) {

            posicion = indice + 1;

        }

        golesAnteriores = jugador.goles;

        const color = obtenerColor(posicion);

        const medalla = obtenerMedalla(posicion);

        return `

            <tr class="${color}">

                <td>

                    ${medalla}

                </td>

                <td>

                    <span class="nombre-jugador">

                        ${textoSeguro(jugador.jugador)}

                    </span>

                    <span class="equipo-jugador">

                        ${textoSeguro(jugador.equipo)}

                    </span>

                </td>

                <td>

                    ${jugador.pj}

                </td>

                <td class="total-goles">

                    ${jugador.goles}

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

        mostrarGoleadores(boton.dataset.torneo);

    });

});


/* MOSTRAR APERTURA AL ENTRAR */

mostrarGoleadores("apertura");
