/* ALINEACIONES - FÚTBOL AZUL */

/* DATOS DE DEMOSTRACIÓN */

const alineacionPrueba = {
    local: {
        nombre: "Municipal",
        color: "#E51C35",
        detalles: "#092D70",
        dorsalColor: "#FFFFFF",
        formacion: "4-3-3",
        entrenador: "Sin datos disponibles",
        jugadores: [
            [1, "Portero", []],
            [2, "Jugador 2", []],
            [4, "Jugador 4", ["amarilla"]],
            [5, "Jugador 5", ["roja"]],
            [3, "Jugador 3", []],
            [6, "Jugador 6", []],
            [8, "Jugador 8", ["asistencia"]],
            [10, "Jugador 10", []],
            [7, "Jugador 7", []],
            [9, "J. Martínez", ["gol", "gol"]],
            [11, "Jugador 11", ["lesion"]]
        ],
        suplentes: [
            [12, "Jugador de prueba"],
            [14, "Jugador de prueba"],
            [16, "Jugador de prueba"],
            [18, "Jugador de prueba"],
            [20, "Jugador de prueba"]
        ],
        bajas: [
            ["Jugador de prueba", "Lesionado"]
        ]
    },

    visitante: {
        nombre: "Antigua GFC",
        color: "#FFFFFF",
        detalles: "#168444",
        dorsalColor: "#168444",
        formacion: "4-4-2",
        entrenador: "Sin datos disponibles",
        jugadores: [
            [1, "Portero", []],
            [2, "Jugador 2", []],
            [4, "Jugador 4", ["amarilla"]],
            [5, "Jugador 5", []],
            [3, "Jugador 3", []],
            [6, "Jugador 6", []],
            [8, "Jugador 8", []],
            [10, "Jugador 10", ["asistencia"]],
            [11, "Jugador 11", []],
            [7, "Ó. Santis", ["gol"]],
            [9, "Jugador 9", []]
        ],
        suplentes: [
            [12, "Jugador de prueba"],
            [13, "Jugador de prueba"],
            [15, "Jugador de prueba"],
            [17, "Jugador de prueba"],
            [21, "Jugador de prueba"]
        ],
        bajas: [
            ["Jugador de prueba", "Suspendido"]
        ]
    }
};


/* ICONOS DE LOS JUGADORES */

const iconosAlineacion = {
    gol: "⚽",
    amarilla: "🟨",
    roja: "🟥",
    asistencia: "Ⓐ",
    lesion: "✚",
    cambio: "🔄"
};


/* DISEÑO DE CAMISETAS DEPORTIVAS */

function crearCamiseta(numero, equipo, portero) {

    const color = portero
        ? "#F5C518"
        : equipo.color;

    const detalles = portero
        ? "#222222"
        : equipo.detalles;

    const dorsalColor = portero
        ? "#222222"
        : equipo.dorsalColor;

    return `
        <svg viewBox="0 0 100 100">

            <path
                d="M32 8 L12 18 L2 40
                   L20 50 L28 38
                   L28 91 Q50 96 72 91
                   L72 38 L80 50 L98 40
                   L88 18 L68 8
                   Q50 24 32 8 Z"
                fill="${color}"
                stroke="#17202A"
                stroke-width="2"
            />

            <path
                d="M32 8 Q50 30 68 8
                   L62 6 Q50 19 38 6 Z"
                fill="${detalles}"
            />

            <path
                d="M2 40 L20 50 L24 44
                   L5 34 Z
                   M98 40 L80 50 L76 44
                   L95 34 Z"
                fill="${detalles}"
            />

            <path
                d="M32 38 L32 88
                   M68 38 L68 88"
                stroke="${detalles}"
                stroke-width="3"
                opacity="0.45"
            />

            <path
                d="M15 20 L29 13
                   M85 20 L71 13"
                stroke="${detalles}"
                stroke-width="4"
            />

            <text
                x="50"
                y="67"
                text-anchor="middle"
                font-size="34"
                font-family="Arial"
                font-weight="900"
                fill="${dorsalColor}">
                ${numero}
            </text>

        </svg>
    `;
}


/* DIBUJAR LAS LÍNEAS DE LA CANCHA */

function crearLineasCancha() {

    return `
        <svg class="lineas-cancha"
             viewBox="0 0 400 600"
             preserveAspectRatio="none">

            <g fill="none"
               stroke="white"
               stroke-width="2"
               opacity="0.9">

                <rect x="12" y="12"
                      width="376" height="576"/>

                <line x1="12" y1="300"
                      x2="388" y2="300"/>

                <circle cx="200" cy="300" r="48"/>

                <rect x="95" y="12"
                      width="210" height="75"/>

                <rect x="150" y="12"
                      width="100" height="30"/>

                <rect x="95" y="513"
                      width="210" height="75"/>

                <rect x="150" y="558"
                      width="100" height="30"/>

                <path d="M160 87 Q200 128 240 87"/>

                <path d="M160 513 Q200 472 240 513"/>

                <path d="M12 25 Q25 25 25 12"/>
                <path d="M375 12 Q375 25 388 25"/>
                <path d="M12 575 Q25 575 25 588"/>
                <path d="M375 588 Q375 575 388 575"/>

            </g>

            <g fill="white">
                <circle cx="200" cy="300" r="3"/>
                <circle cx="200" cy="65" r="3"/>
                <circle cx="200" cy="535" r="3"/>
            </g>

        </svg>
    `;
}


/* CREAR CADA JUGADOR */

function crearJugador(jugador, equipo, x, y, portero) {

    const [numero, nombre, eventos] = jugador;

    const iconos = eventos.map(evento => `
        <span class="evento-jugador"
              title="${evento}">
            ${iconosAlineacion[evento] || ""}
        </span>
    `).join("");

    return `
        <div class="jugador-cancha"
             style="left:${x}%; top:${y}%">

            <div class="camiseta-jugador">

                ${crearCamiseta(numero, equipo, portero)}

                <div class="eventos-jugador">
                    ${iconos}
                </div>

            </div>

            <span class="nombre-jugador">
                ${nombre}
            </span>

        </div>
    `;
}


/* DISTRIBUIR LA FORMACIÓN TÁCTICA */

function distribuirEquipo(equipo, visitante) {

    const lineas = [
        1,
        ...equipo.formacion.split("-").map(Number)
    ];

    let resultado = "";
    let indice = 0;

    lineas.forEach((cantidad, fila) => {

        const distancia =
            36 / (lineas.length - 1);

        const y = visitante
            ? 93 - fila * distancia
            : 7 + fila * distancia;

        for (let i = 0; i < cantidad; i++) {

            const x =
                ((i + 1) / (cantidad + 1)) * 100;

            const jugador = equipo.jugadores[indice];

            if (jugador) {

                resultado += crearJugador(
                    jugador,
                    equipo,
                    x,
                    y,
                    fila === 0
                );

            }

            indice++;
        }

    });

    return resultado;
}


/* LISTAS DE SUPLENTES */

function crearSuplentes(equipo) {

    return `
        <div>
            <strong>${equipo.nombre}</strong>

            <ul class="lista-jugadores">

                ${equipo.suplentes.map(jugador => `
                    <li>
                        <span class="dorsal-jugador">
                            ${jugador[0]}
                        </span>

                        ${jugador[1]}
                    </li>
                `).join("")}

            </ul>
        </div>
    `;
}


/* LESIONADOS Y SUSPENDIDOS */

function crearBajas(equipo) {

    return `
        <div>

            <strong>${equipo.nombre}</strong>

            <ul class="lista-jugadores">

                ${equipo.bajas.length
                    ? equipo.bajas.map(jugador => `
                        <li>
                            ${jugador[1] === "Lesionado"
                                ? "✚"
                                : "🟥"}

                            ${jugador[0]}

                            <br>

                            ${jugador[1]}
                        </li>
                    `).join("")
                    : "<li>Sin datos disponibles</li>"
                }

            </ul>

        </div>
    `;
}


/* MOSTRAR TODA LA SECCIÓN */

function mostrarAlineaciones(datos = alineacionPrueba) {

    const contenedor =
        document.getElementById("contenido-alineaciones");

    if (!contenedor) return;

    const local = datos.local;
    const visitante = datos.visitante;

    contenedor.innerHTML = `

        <p style="text-align:center; font-size:12px;">
            Demostración - Datos de prueba
        </p>

        <div class="formacion-equipo">
            <strong>${local.nombre}</strong>
            <span class="formacion-tactica">
                ${local.formacion}
            </span>
        </div>

        <div class="alineacion-cancha">

            ${crearLineasCancha()}

            ${distribuirEquipo(local, false)}

            ${distribuirEquipo(visitante, true)}

        </div>

        <div class="formacion-equipo">
            <strong>${visitante.nombre}</strong>
            <span class="formacion-tactica">
                ${visitante.formacion}
            </span>
        </div>

        <div class="leyenda-alineaciones">

            <span>⚽ Gol</span>
            <span>Ⓐ Asistencia</span>
            <span>🟨 Amarilla</span>
            <span>🟥 Roja</span>
            <span>✚ Lesión</span>
            <span>🔄 Cambio</span>

        </div>

        <section class="bloque-alineaciones">

            <h3>DIRECTORES TÉCNICOS</h3>

            <div class="columnas-equipos">

                <div>
                    <strong>${local.nombre}</strong>
                    <p>${local.entrenador}</p>
                </div>

                <div>
                    <strong>${visitante.nombre}</strong>
                    <p>${visitante.entrenador}</p>
                </div>

            </div>

        </section>

        <section class="bloque-alineaciones">

            <h3>SUPLENTES</h3>

            <div class="columnas-equipos">

                ${crearSuplentes(local)}
                ${crearSuplentes(visitante)}

            </div>

        </section>

        <section class="bloque-alineaciones">

            <h3>LESIONADOS Y SUSPENDIDOS</h3>

            <div class="columnas-equipos">

                ${crearBajas(local)}
                ${crearBajas(visitante)}

            </div>

        </section>
    `;
}
