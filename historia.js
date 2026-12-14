// ========================================
// FÚTBOL AZUL - HISTORIA
// GRANDEZA ETERNA
// ========================================

// LISTA PRELIMINAR DE CAMPEONES
// Los títulos y fechas se incorporarán
// después de verificar los datos históricos.

const campeones = [
    {
        id: 1,
        equipo: "Municipal",
        titulos: []
    },
    {
        id: 2,
        equipo: "Comunicaciones",
        titulos: []
    },
    {
        id: 3,
        equipo: "Aurora",
        titulos: []
    },
    {
        id: 4,
        equipo: "Xelajú MC",
        titulos: []
    },
    {
        id: 5,
        equipo: "Antigua GFC",
        titulos: []
    },
    {
        id: 6,
        equipo: "Suchitepéquez",
        titulos: []
    },
    {
        id: 7,
        equipo: "Cobán Imperial",
        titulos: []
    },
    {
        id: 8,
        equipo: "Guastatoya",
        titulos: []
    }
];

// ICONO DORADO DE TROFEO

const iconoTrofeo = `
    <svg class="icono-campeon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">

        <path d="M8 21h8"/>
        <path d="M12 17v4"/>
        <path d="M7 3h10v7a5 5 0 0 1-10 0z"/>
        <path d="M7 5H3v3a4 4 0 0 0 4 4"/>
        <path d="M17 5h4v3a4 4 0 0 1-4 4"/>

    </svg>
`;

// PROTEGER LOS TEXTOS

function textoSeguro(valor) {

    const elemento = document.createElement("div");

    elemento.textContent = String(valor ?? "");

    return elemento.innerHTML;

}

// ORDENAR CAMPEONES

function ordenarCampeones() {

    return [...campeones].sort((a, b) => {

        const diferencia =
            b.titulos.length - a.titulos.length;

        if (diferencia !== 0) {
            return diferencia;
        }

        return a.equipo.localeCompare(b.equipo, "es");

    });

}

// GENERAR HISTORIAL DE TÍTULOS

function generarHistorial(campeon) {

    if (campeon.titulos.length === 0) {

        return `
            <div class="historial-titulos">

                <h3 class="titulo-historial">
                    HISTORIAL DE TÍTULOS
                </h3>

                <p class="mensaje-historia">
                    Campeonatos y fechas pendientes
                    de verificar.
                </p>

            </div>
        `;

    }

    const filas = campeon.titulos.map((titulo, indice) => {

        return `
            <tr>
                <td>${indice + 1}</td>
                <td>${textoSeguro(titulo.torneo)}</td>
                <td>${textoSeguro(titulo.anio)}</td>
            </tr>
        `;

    }).join("");

    return `
        <div class="historial-titulos">

            <h3 class="titulo-historial">
                HISTORIAL DE TÍTULOS
            </h3>

            <table class="tabla-titulos">

                <thead>
                    <tr>
                        <th scope="col">N.º</th>
                        <th scope="col">CAMPEONATO</th>
                        <th scope="col">AÑO</th>
                    </tr>
                </thead>

                <tbody>
                    ${filas}
                </tbody>

            </table>

        </div>
    `;

}

// GENERAR TARJETAS DE CAMPEONES

function mostrarCampeones() {

    const contenedor =
        document.getElementById("lista-campeones");

    if (!contenedor) {
        return;
    }

    const equiposOrdenados = ordenarCampeones();

    contenedor.innerHTML = equiposOrdenados.map(campeon => {

        const total = campeon.titulos.length > 0
            ? campeon.titulos.length
            : "—";

        return `
            <details class="tarjeta-campeon">

                <summary class="cabecera-campeon">

                    ${iconoTrofeo}

                    <div class="informacion-campeon">

                        <h3 class="nombre-campeon">
                            ${textoSeguro(campeon.equipo)}
                        </h3>

                        <span class="etiqueta-campeon">
                            Campeonatos nacionales
                        </span>

                    </div>

                    <span class="total-titulos">
                        ${total}
                    </span>

                    <span class="flecha-campeon"
                        aria-hidden="true">
                        ﹀
                    </span>

                </summary>

                ${generarHistorial(campeon)}

            </details>
        `;

    }).join("");

    configurarTarjetas();

}

// ABRIR SOLAMENTE UN EQUIPO A LA VEZ

function configurarTarjetas() {

    const tarjetas =
        document.querySelectorAll(".tarjeta-campeon");

    tarjetas.forEach(tarjeta => {

        tarjeta.addEventListener("toggle", () => {

            if (tarjeta.open) {

                tarjetas.forEach(otraTarjeta => {

                    if (otraTarjeta !== tarjeta) {
                        otraTarjeta.open = false;
                    }

                });

            }

        });

    });

}

// INICIAR LA SECCIÓN HISTORIA

document.addEventListener("DOMContentLoaded", () => {

    mostrarCampeones();

});
