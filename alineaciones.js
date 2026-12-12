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


/* ICONOS DEPORTIVOS PERSONALIZADOS */

const iconosAlineacion = {

    gol: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <circle cx="24" cy="20" r="16"
                    fill="white" stroke="#263344"/>

            <path
                d="M24 12 32 18 29 27 19 27 16 18Z
                   M17 5 24 9 31 5
                   M9 13 13 20 9 27
                   M39 13 35 20 39 27
                   M16 33 24 29 32 33"
                fill="#17212d"
                stroke="#17212d"
                stroke-width="2"/>
        </svg>
    `,

    asistencia: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <path
                d="M5 8 18 9 21 19 29 23 40 25
                   Q46 27 44 32 H5 Q2 30 4 23Z"
                fill="#263344"
                stroke="#8190a3"/>

            <path
                d="M5 28 Q24 30 44 28 V33 H5Z"
                fill="#8190a3"/>

            <path
                d="M9 33V36 M17 33V36
                   M34 33V36 M41 33V36"
                stroke="#263344"
                stroke-width="3.5"
                stroke-linecap="round"/>

            <path
                d="M19 17 24 15
                   M22 21 27 19
                   M26 24 31 22"
                stroke="white"
                stroke-width="2"/>
        </svg>
    `,

    amarilla: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <rect x="13" y="5"
                  width="22" height="30"
                  rx="2"
                  fill="#FFDA26"
                  stroke="#A88B00"/>
        </svg>
    `,

    roja: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <rect x="13" y="5"
                  width="22" height="30"
                  rx="2"
                  fill="#F03240"
                  stroke="#A51C28"/>
        </svg>
    `,

    lesion: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <circle cx="24" cy="20" r="17"
                    fill="white"/>

            <path d="M24 10V30 M14 20H34"
                  stroke="#E33143"
                  stroke-width="7"/>
        </svg>
    `,

    cambio: `
        <svg viewBox="0 0 48 40"
             width="16" height="16"
             style="max-width:18px;max-height:18px;vertical-align:middle">

            <path
                d="M5 12H39L30 4 M39 12 30 20"
                fill="none"
                stroke="#168444"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"/>

            <path
                d="M43 28H9L18 20 M9 28 18 36"
                fill="none"
                stroke="#E33143"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"/>
        </svg>
    `
};


/* CAMISETAS DEPORTIVAS PROFESIONALES */

let contadorCamisetas = 0;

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

    const id = `camiseta-${++contadorCamisetas}`;

    return `
        <svg viewBox="0 0 110 108">

            <defs>
                <linearGradient id="${id}"
                    x1="0" y1="0"
                    x2="1" y2="0.3">

                    <stop offset="0"
                          stop-color="#000000"
                          stop-opacity=".24"/>

                    <stop offset=".48"
                          stop-color="#FFFFFF"
                          stop-opacity=".15"/>

                    <stop offset="1"
                          stop-color="#000000"
                          stop-opacity=".16"/>

                </linearGradient>
            </defs>

            <g transform="translate(55 48)">

                <!-- SOMBRA -->

                <path
                    d="M-16 -40
                       L-37 -31
                       L-51 -5
                       L-31 8
                       L-23 -4
                       L-25 49
                       Q0 54 25 49
                       L23 -4
                       L31 8
                       L51 -5
                       L37 -31
                       L16 -40
                       Q0 -30 -16 -40Z"

                    fill="#000000"
                    opacity=".22"
                    transform="translate(1 3)"
                />

                <!-- CUERPO DE LA CAMISETA -->

                <path
                    d="M-16 -40
                       L-37 -31
                       L-51 -5
                       L-31 8
                       L-23 -4
                       L-25 49
                       Q0 54 25 49
                       L23 -4
                       L31 8
                       L51 -5
                       L37 -31
                       L16 -40
                       Q0 -30 -16 -40Z"

                    fill="${color}"
                    stroke="${detalles}"
                    stroke-width="1.2"
                    stroke-linejoin="round"
                />

                <!-- ILUMINACIÓN Y VOLUMEN -->

                <path
                    d="M-16 -40
                       L-37 -31
                       L-51 -5
                       L-31 8
                       L-23 -4
                       L-25 49
                       Q0 54 25 49
                       L23 -4
                       L31 8
                       L51 -5
                       L37 -31
                       L16 -40
                       Q0 -30 -16 -40Z"

                    fill="url(#${id})"
                />

                <!-- CUELLO -->

                <path
                    d="M-16 -40
                       Q0 -15 16 -40
                       Q0 -30 -16 -40Z"

                    fill="${detalles}"
                />

                <!-- BORDES DE LAS MANGAS -->

                <path
                    d="M-49 -9 L-29 4
                       M49 -9 L29 4"

                    stroke="${detalles}"
                    stroke-width="4"
                />

                <!-- COSTURAS -->

                <path
                    d="M-25 -29 L-23 -4 L-25 46
                       M25 -29 L23 -4 L25 46
                       M-20 44 Q0 48 20 44"

                    fill="none"
                    stroke="${detalles}"
                    opacity=".35"
                />

                <!-- DORSAL -->

                <text
                    x="0"
                    y="20"
                    font-size="32"
                    font-weight="800"
                    font-family="Barlow Condensed, Arial, sans-serif"
                    fill="${dorsalColor}"
                    text-anchor="middle">

                    ${numero}

                </text>

            </g>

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
            33 / (lineas.length - 1);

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
                                ? iconosAlineacion.lesion
                                : iconosAlineacion.roja}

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

            <span>${iconosAlineacion.gol} Gol</span>

            <span>${iconosAlineacion.asistencia} Asistencia</span>

            <span>${iconosAlineacion.amarilla} Amarilla</span>

            <span>${iconosAlineacion.roja} Roja</span>

            <span>${iconosAlineacion.lesion} Lesión</span>

            <span>${iconosAlineacion.cambio} Cambio</span>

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
