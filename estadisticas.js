/* ESTADÍSTICAS - FÚTBOL AZUL */

/* DATOS DE DEMOSTRACIÓN POR PARTIDO */

const estadisticasPartidos = {

    1: {

        colorLocal: "#E51C35",
        colorVisitante: "#FFFFFF",

        posesion: [58, 42],

        remates: [12, 8],
        rematesPorteria: [6, 3],
        rematesFuera: [4, 3],
        rematesBloqueados: [2, 2],
        tirosEsquina: [5, 4],

        faltas: [10, 13],
        amarillas: [1, 1],
        rojas: [1, 0],
        fueraJuego: [2, 3],

        pases: [320, 245],
        precisionPases: [85, 78],

        atajadas: [2, 4]

    }

};


/* VALIDAR DATOS */

function datosEstadisticosValidos(valores) {

    return Array.isArray(valores) &&
        valores.length === 2 &&
        valores.every(valor =>
            Number.isFinite(valor) && valor >= 0
        );

}


/* MOSTRAR LOS NOMBRES DE LOS EQUIPOS */

function crearEquiposEstadisticas(
    partido,
    colorLocal,
    colorVisitante
) {

    return `

        <div class="estadisticas-equipos">

            <div class="estadisticas-equipo-local">

                <span class="color-equipo"
                      style="background:${colorLocal}">
                </span>

                ${partido.local}

            </div>

            <div class="estadisticas-equipo-visitante">

                ${partido.visitante}

                <span class="color-equipo"
                      style="background:${colorVisitante}">
                </span>

            </div>

        </div>

    `;

}


/* POSESIÓN DEL BALÓN */

function crearPosesion(datos) {

    if (
        !datosEstadisticosValidos(datos.posesion) ||
        datos.posesion[0] + datos.posesion[1] !== 100
    ) {

        return `
            <div class="posesion-bloque">

                <div class="posesion-titulo">
                    POSESIÓN DEL BALÓN
                </div>

                <p class="sin-datos">
                    Sin datos disponibles
                </p>

            </div>
        `;

    }

    const [local, visitante] = datos.posesion;

    return `

        <div class="posesion-bloque">

            <div class="posesion-titulo">

                POSESIÓN DEL BALÓN

            </div>

            <div class="posesion-valores">

                <span>${local}%</span>

                <span>${visitante}%</span>

            </div>

            <div class="posesion-barra">

                <div class="posesion-local"
                     style="
                        width:${local}%;
                        background:${datos.colorLocal};
                     ">
                </div>

                <div class="posesion-visitante"
                     style="
                        width:${visitante}%;
                        background:${datos.colorVisitante};
                     ">
                </div>

            </div>

        </div>

    `;

}


/* CREAR CADA ESTADÍSTICA */

function crearFilaEstadistica(
    nombre,
    valores,
    datos,
    porcentaje = false
) {

    if (!datosEstadisticosValidos(valores)) {

        return `

            <div class="fila-estadistica">

                <div class="estadistica-valores">

                    <span class="valor-local">—</span>

                    <span class="nombre-estadistica">
                        ${nombre}
                    </span>

                    <span class="valor-visitante">—</span>

                </div>

            </div>

        `;

    }

    const [local, visitante] = valores;

    const maximo = porcentaje
        ? 100
        : Math.max(local, visitante, 1);

    const anchoLocal =
        Math.min(100, local / maximo * 100);

    const anchoVisitante =
        Math.min(100, visitante / maximo * 100);

    const simbolo = porcentaje ? "%" : "";

    return `

        <div class="fila-estadistica">

            <div class="estadistica-valores">

                <span class="valor-local">

                    ${local}${simbolo}

                </span>

                <span class="nombre-estadistica">

                    ${nombre}

                </span>

                <span class="valor-visitante">

                    ${visitante}${simbolo}

                </span>

            </div>

            <div class="barras-estadistica">

                <div class="barra-fondo local">

                    <div class="barra-valor"
                         style="
                            width:${anchoLocal}%;
                            background:${datos.colorLocal};
                         ">
                    </div>

                </div>

                <div class="barra-fondo visitante">

                    <div class="barra-valor"
                         style="
                            width:${anchoVisitante}%;
                            background:${datos.colorVisitante};
                         ">
                    </div>

                </div>

            </div>

        </div>

    `;

}


/* CREAR GRUPOS DE ESTADÍSTICAS */

function crearGrupoEstadisticas(titulo, contenido) {

    return `

        <section class="grupo-estadisticas">

            <h3>${titulo}</h3>

            ${contenido}

        </section>

    `;

}


/* CUANDO NO EXISTEN ESTADÍSTICAS */

function mostrarEstadisticasNoDisponibles(
    contenedor,
    partido
) {

    contenedor.innerHTML = `

        <div class="estadisticas-equipos">

            <div class="estadisticas-equipo-local">

                ${partido.local}

            </div>

            <div class="estadisticas-equipo-visitante">

                ${partido.visitante}

            </div>

        </div>

        <div class="estadisticas-no-disponibles">

            <svg viewBox="0 0 48 48">

                <rect x="6" y="25"
                      width="9" height="17"
                      rx="2" fill="#FFFFFF"/>

                <rect x="20" y="15"
                      width="9" height="27"
                      rx="2" fill="#FFFFFF"/>

                <rect x="34" y="5"
                      width="9" height="37"
                      rx="2" fill="#FFFFFF"/>

            </svg>

            <h3>

                ESTADÍSTICAS NO DISPONIBLES

            </h3>

            <p>

                Sin datos disponibles

            </p>

        </div>

    `;

}


/* MOSTRAR TODAS LAS ESTADÍSTICAS */

function mostrarEstadisticas(idPartido, partido) {

    const contenedor = document.getElementById(
        "contenido-estadisticas"
    );

    if (!contenedor || !partido) return;

    const datos = Object.hasOwn(
        estadisticasPartidos,
        idPartido
    )
        ? estadisticasPartidos[idPartido]
        : null;

    if (!datos) {

        mostrarEstadisticasNoDisponibles(
            contenedor,
            partido
        );

        return;

    }


    /* ATAQUE */

    const ataque =

        crearFilaEstadistica(
            "Remates totales",
            datos.remates,
            datos
        ) +

        crearFilaEstadistica(
            "Remates a portería",
            datos.rematesPorteria,
            datos
        ) +

        crearFilaEstadistica(
            "Remates fuera",
            datos.rematesFuera,
            datos
        ) +

        crearFilaEstadistica(
            "Remates bloqueados",
            datos.rematesBloqueados,
            datos
        ) +

        crearFilaEstadistica(
            "Tiros de esquina",
            datos.tirosEsquina,
            datos
        );


    /* DISCIPLINA */

    const disciplina =

        crearFilaEstadistica(
            "Faltas cometidas",
            datos.faltas,
            datos
        ) +

        crearFilaEstadistica(
            '<span class="icono-tarjeta amarilla"></span>Tarjetas amarillas',
            datos.amarillas,
            datos
        ) +

        crearFilaEstadistica(
            '<span class="icono-tarjeta roja"></span>Tarjetas rojas',
            datos.rojas,
            datos
        ) +

        crearFilaEstadistica(
            "Fuera de juego",
            datos.fueraJuego,
            datos
        );


    /* PASES */

    const pases =

        crearFilaEstadistica(
            "Pases totales",
            datos.pases,
            datos
        ) +

        crearFilaEstadistica(
            "Precisión de pases",
            datos.precisionPases,
            datos,
            true
        );


    /* PORTEROS */

    const porteros =

        crearFilaEstadistica(
            "Atajadas del portero",
            datos.atajadas,
            datos
        );


    /* MOSTRAR CONTENIDO COMPLETO */

    contenedor.innerHTML = `

        <p class="estadisticas-aviso">

            Demostración - Datos de prueba

        </p>

        ${crearEquiposEstadisticas(
            partido,
            datos.colorLocal,
            datos.colorVisitante
        )}

        ${crearPosesion(datos)}

        ${crearGrupoEstadisticas(
            "ATAQUE",
            ataque
        )}

        ${crearGrupoEstadisticas(
            "DISCIPLINA",
            disciplina
        )}

        ${crearGrupoEstadisticas(
            "PASES",
            pases
        )}

        ${crearGrupoEstadisticas(
            "PORTEROS",
            porteros
        )}

    `;

}
