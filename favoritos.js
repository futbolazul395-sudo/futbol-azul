// ========================================
// FÚTBOL AZUL - FAVORITOS
// LA VOZ DE LA AFICIÓN
// ========================================

"use strict";

// CONFIGURACIÓN INICIAL

const configuracionVotacion = {
    periodoId: null,
    anio: 2027,
    habilitada: false,
    fechaInicio: null,
    fechaFin: null
};

// EQUIPOS PARTICIPANTES
// EQUIPOS PARTICIPANTES DESDE SUPABASE

let equiposAficion = [];

// CARGAR PERÍODO DE VOTACIÓN DESDE SUPABASE

async function cargarPeriodoVotacion() {

    try {

        const { data, error } = await clienteSupabase
            .from("periodos_votacion")
            .select("id, anio, habilitada, fecha_inicio, fecha_fin")
            .eq("anio", configuracionVotacion.anio)
            .single();

        if (error) {
            throw error;
        }

        configuracionVotacion.periodoId = data.id;
        configuracionVotacion.anio = data.anio;
        configuracionVotacion.habilitada = data.habilitada;
        configuracionVotacion.fechaInicio = data.fecha_inicio;
        configuracionVotacion.fechaFin = data.fecha_fin;

    } catch (error) {

        configuracionVotacion.habilitada = false;

        console.error(
            "Error al cargar el período de votación:",
            error
        );

    }

}

// CARGAR RANKING DESDE SUPABASE

async function cargarRankingSupabase() {

    try {

        const { data, error } = await clienteSupabase
            .from("ranking_aficion")
            .select("equipo_id, equipo, votos")
            .eq("anio", configuracionVotacion.anio)
            .order("votos", { ascending: false })
            .order("equipo", { ascending: true });

        if (error) {
            throw error;
        }

        equiposAficion = data.map(equipo => ({
            id: equipo.equipo_id,
            nombre: equipo.equipo,
            votos: Number(equipo.votos)
        }));

        mostrarRanking();

    } catch (error) {

        console.error("Error al cargar el ranking:", error);

        document.getElementById("total-votos").textContent = "—";

        document.getElementById("lista-aficiones").textContent =
            "No se pudo cargar el ranking. Intenta nuevamente.";

    }

}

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

    const anio = document.getElementById("anio-votacion");
    const boton = document.getElementById("boton-votar");
    const estado = document.getElementById("estado-votacion");

    const ventana = document.getElementById("ventana-votacion");
    const lista = document.getElementById("lista-equipos-votacion");
    const seleccionado = document.getElementById("equipo-seleccionado");
    const confirmar = document.getElementById("confirmar-eleccion");
    const botonConfirmar = document.getElementById("confirmar-voto");
    const cancelar = document.getElementById("cancelar-voto");
    const mensaje = document.getElementById("mensaje-votacion");

    let equipoElegido = null;

    anio.textContent = configuracionVotacion.anio;

    // COMPROBAR DISPONIBILIDAD DE LA VOTACIÓN

let votoRegistrado = false;
let verificandoVoto = true;

function actualizarEstadoVotacion() {

    const ahora = Date.now();

const inicio = Date.parse(
    configuracionVotacion.fechaInicio
);

const fin = Date.parse(
    configuracionVotacion.fechaFin
);

const votacionDisponible =
    configuracionVotacion.habilitada === true &&
    Number.isFinite(inicio) &&
    Number.isFinite(fin) &&
    ahora >= inicio &&
    ahora < fin;

boton.disabled =
    !votacionDisponible ||
    votoRegistrado ||
    verificandoVoto ||
    !usuarioVotacion;

    if (votoRegistrado) {
    estado.textContent =
        "Ya has registrado tu voto de este año.";
    return;
}

const formatoFechaVotacion = new Intl.DateTimeFormat("es-GT", {
    timeZone: "America/Guatemala",
    day: "numeric",
    month: "long",
    year: "numeric"
});

const formatoHoraVotacion = new Intl.DateTimeFormat("es-GT", {
    timeZone: "America/Guatemala",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
});

estado.classList.toggle("estado-abierta", votacionDisponible);

if (!Number.isFinite(inicio) || !Number.isFinite(fin)) {

    estado.textContent = "Fechas de votación no disponibles";

} else if (votacionDisponible) {

    estado.innerHTML = `
        <span class="estado-titulo">
            ¡VOTACIÓN ABIERTA!
        </span>

        <span class="estado-etiqueta">
            DISPONIBLE HASTA
        </span>

        <span class="estado-fecha">
            ${formatoFechaVotacion.format(fin - 1).toUpperCase()}
        </span>

        <span class="estado-hora">
            Tu equipo. Tu pasión. Tu voto.
        </span>
    `;

} else if (ahora < inicio) {

    estado.innerHTML = `
        <span class="estado-titulo">
            PRÓXIMAMENTE
        </span>

        <span class="estado-etiqueta">
            APERTURA PROGRAMADA
        </span>

        <span class="estado-fecha">
            ${formatoFechaVotacion.format(inicio).toUpperCase()}
        </span>

        <span class="estado-hora">
            ${formatoHoraVotacion.format(inicio)} horas · Guatemala
        </span>
    `;

} else if (ahora >= fin) {

    estado.innerHTML = `
        <span class="estado-titulo">
            VOTACIÓN FINALIZADA
        </span>
    `;

} else {

    estado.innerHTML = `
        <span class="estado-titulo">
            VOTACIÓN CERRADA
        </span>

        <span class="estado-hora">
            Pendiente de habilitación.
        </span>
    `;

}

    }

    let numeroConsultaVoto = 0;

actualizarVotoUsuario = async function () {

    const consulta = ++numeroConsultaVoto;
    const usuarioId = usuarioVotacion?.id;
    const periodoId = configuracionVotacion.periodoId;

    verificandoVoto = true;
    votoRegistrado = false;

    configurarZonaFutbolistica();

    actualizarEstadoVotacion();

    if (!usuarioId || !periodoId) {

        verificandoVoto = false;
        actualizarEstadoVotacion();
        return;

    }

    document.getElementById(
        "nombre-equipo-favorito"
    ).textContent = "Consultando tu equipo...";

    document.getElementById(
        "estado-equipo-favorito"
    ).textContent = "Verificando tu voto.";

    const { data, error } = await clienteSupabase
        .from("votos_aficion")
        .select("equipo_id")
        .eq("usuario_id", usuarioId)
        .eq("periodo_id", periodoId)
        .maybeSingle();

    if (
        consulta !== numeroConsultaVoto ||
        usuarioVotacion?.id !== usuarioId ||
        configuracionVotacion.periodoId !== periodoId
    ) {
        return;
    }

    if (error) {

        console.error("Error al consultar el voto:", error);

        boton.disabled = true;

        estado.textContent =
            "No se pudo verificar tu voto.";

        document.getElementById(
            "nombre-equipo-favorito"
        ).textContent = "Información no disponible";

        document.getElementById(
            "estado-equipo-favorito"
        ).textContent = "Intentaremos consultar tu voto nuevamente.";

        return;

    }

    votoRegistrado = Boolean(data);
    verificandoVoto = false;

    const equipoFavorito = data
        ? equiposAficion.find(
            equipo => String(equipo.id) === String(data.equipo_id)
        )
        : null;

    configurarZonaFutbolistica(equipoFavorito);

    if (data && !equipoFavorito) {

        document.getElementById(
            "nombre-equipo-favorito"
        ).textContent = "Equipo favorito registrado";

        document.getElementById(
            "estado-equipo-favorito"
        ).textContent = "Información del equipo no disponible.";

    }

    actualizarEstadoVotacion();

};

actualizarVotoUsuario();

actualizarEstadoVotacion();

setInterval(async () => {

    const periodoAnterior = configuracionVotacion.periodoId;

    await cargarPeriodoVotacion();

    if (
        verificandoVoto ||
        periodoAnterior !== configuracionVotacion.periodoId
    ) {

        await actualizarVotoUsuario();

    } else {

        actualizarEstadoVotacion();

    }

}, 60000);

boton.addEventListener("click", async () => {
    if (!usuarioVotacion) {
        alert("Debes iniciar sesión con Google para votar.");
        return;
    }
        const { data: votoExistente, error } =
    await clienteSupabase
        .from("votos_aficion")
        .select("equipo_id")
        .eq("usuario_id", usuarioVotacion.id)
        .eq("periodo_id", configuracionVotacion.periodoId)
        .maybeSingle();

if (error) {
    console.error("Error al consultar el voto:", error);
    alert("No se pudo verificar tu voto. Intenta nuevamente.");
    return;
}

if (votoExistente) {
    alert("Ya has registrado tu voto de este año.");
    return;
}


    if (equiposAficion.length === 0) {
        alert("Los equipos no están disponibles. Intenta nuevamente.");
        return;
    }

        if (equiposAficion.length === 0) {
            alert("Los equipos no están disponibles. Intenta nuevamente.");
            return;
        }

        equipoElegido = null;

        lista.replaceChildren();

        seleccionado.textContent = "";

        confirmar.checked = false;
        confirmar.disabled = true;

        botonConfirmar.disabled = true;

        mensaje.textContent =
    "Tu voto será definitivo durante este año.";

cancelar.textContent = "Cancelar";

        document.getElementById("anio-confirmacion")
            .textContent = configuracionVotacion.anio;

        const equipos = [...equiposAficion].sort(
            (a, b) => a.nombre.localeCompare(b.nombre, "es")
        );

        equipos.forEach(equipo => {

            const opcion = document.createElement("button");

            opcion.type = "button";
            opcion.className = "equipo-votacion";
            opcion.textContent = equipo.nombre;
            opcion.setAttribute("aria-pressed", "false");

            opcion.addEventListener("click", () => {

                lista.querySelectorAll(".equipo-votacion")
                    .forEach(elemento => {
                        elemento.classList.remove("seleccionado");
                        elemento.setAttribute("aria-pressed", "false");
                    });

                opcion.classList.add("seleccionado");
                opcion.setAttribute("aria-pressed", "true");

                equipoElegido = equipo;

                seleccionado.textContent =
                    "Tu elección: " + equipo.nombre;

                confirmar.disabled = false;
                confirmar.checked = false;

                botonConfirmar.disabled = true;

            });

            lista.appendChild(opcion);

        });

        ventana.showModal();

    });

    confirmar.addEventListener("change", () => {

        botonConfirmar.disabled =
            !equipoElegido || !confirmar.checked;

    });

    cancelar.addEventListener("click", () => {

        ventana.close();

    });

   botonConfirmar.addEventListener("click", async () => {

    if (!equipoElegido || !confirmar.checked) {
        return;
    }

    if (!usuarioVotacion) {
        mensaje.textContent =
            "Debes iniciar sesión con Google.";
        return;
    }

    botonConfirmar.disabled = true;
    confirmar.disabled = true;
    cancelar.disabled = true;

    lista.querySelectorAll("button").forEach(opcion => {
        opcion.disabled = true;
    });

    mensaje.textContent = "Registrando tu voto...";

    try {

        const { error } = await clienteSupabase.rpc(
            "registrar_voto",
            {
                p_equipo_id: equipoElegido.id
            }
        );

        if (error) {
            throw error;
        }

    } catch (error) {

        console.error("Error al registrar voto:", error);

        mensaje.textContent =
            "No se pudo confirmar el registro. Verifica tu voto antes de intentarlo nuevamente.";

        cancelar.disabled = false;
        return;

    }

    votoRegistrado = true;

boton.disabled = true;

estado.textContent =
    "Ya has registrado tu voto de este año.";

    mensaje.textContent =
        "¡Tu voto ha sido registrado correctamente!";

    cancelar.disabled = false;
    cancelar.textContent = "Cerrar";

    await cargarRankingSupabase();
await actualizarVotoUsuario();
});

}

// CONFIGURAR MI ZONA FUTBOLÍSTICA

function configurarZonaFutbolistica(equipo = null) {

    const nombre = document.getElementById(
        "nombre-equipo-favorito"
    );

    const estado = document.getElementById(
        "estado-equipo-favorito"
    );

    if (!usuarioVotacion) {

        nombre.textContent = "Inicia sesión con Google";

        estado.textContent =
            "Accede para personalizar tu zona futbolística.";

    } else if (!equipo) {

        nombre.textContent = "Aún no has votado";

        estado.textContent =
            "Elige tu equipo cuando se abra la votación.";

    } else {

        nombre.textContent = equipo.nombre.toUpperCase();

        estado.textContent =
            "✓ Equipo favorito confirmado";

    }

    const contenido =
    document.getElementById("contenido-zona");

contenido.replaceChildren();

contenido.classList.remove("activo");

contenido.dataset.equipoId =
    usuarioVotacion && equipo ? String(equipo.id) : "";

document.querySelectorAll(".opcion-zona")
    .forEach((boton) => {

        const opcion = boton.dataset.opcion;

        const opcionesDisponibles = [
    "proximos-partidos"
];
            "calendario-inteligente"
        ];

        boton.disabled = !usuarioVotacion ||
            !equipo ||
            !opcionesDisponibles.includes(opcion);

        boton.onclick = null;

        if (!boton.disabled) {

            boton.onclick = () => {

                if (opcion === "proximos-partidos") {
                    mostrarProximosPartidos(equipo);
                }

                if (opcion === "calendario-inteligente") {
                    mostrarCalendarioInteligente(equipo);
                }

            };

        }

    });
    
}

// CONSULTAR PRÓXIMOS PARTIDOS

async function consultarProximosPartidos(equipoId) {

    const { data, error } = await clienteSupabase
        .from("partidos")
        .select(`
            id,
            jornada,
            fecha_hora,
            estadio,
            estado,
            local:equipos!partidos_equipo_local_id_fkey(nombre),
            visitante:equipos!partidos_equipo_visitante_id_fkey(nombre)
        `)
        .or(`equipo_local_id.eq.${equipoId},equipo_visitante_id.eq.${equipoId}`)
        .eq("estado", "programado")
        .gte("fecha_hora", new Date().toISOString())
        .order("fecha_hora", { ascending: true });

    if (error) {
        throw error;
    }

    return data ?? [];

}

// MOSTRAR PRÓXIMOS PARTIDOS

async function mostrarProximosPartidos(equipo) {

    const contenido =
        document.getElementById("contenido-zona");

    contenido.classList.add("activo");

    contenido.textContent = "Consultando próximos partidos...";

    try {

        const partidos =
            await consultarProximosPartidos(equipo.id);

        if (contenido.dataset.equipoId !== String(equipo.id)) {
            return;
        }

        contenido.replaceChildren();

        const titulo = document.createElement("h3");

        titulo.textContent = "PRÓXIMOS PARTIDOS";

        contenido.appendChild(titulo);

        if (partidos.length === 0) {

            const aviso = document.createElement("p");

            aviso.textContent =
                "No hay próximos partidos programados.";

            contenido.appendChild(aviso);

            return;

        }

        partidos.forEach(partido => {

            const tarjeta = document.createElement("div");

            tarjeta.className = "partido-zona";

            const encuentro = document.createElement("h4");

            encuentro.textContent =
                `${partido.local?.nombre ?? "Por confirmar"} vs ${partido.visitante?.nombre ?? "Por confirmar"}`;

            const fecha = document.createElement("p");

            fecha.textContent = new Date(
                partido.fecha_hora
            ).toLocaleString("es-GT", {
                timeZone: "America/Guatemala",
                dateStyle: "full",
                timeStyle: "short"
            });

            const estadio = document.createElement("p");

            estadio.textContent =
                "🏟️ " + (partido.estadio || "Estadio por confirmar");

            tarjeta.append(encuentro, fecha, estadio);

            contenido.appendChild(tarjeta);

        });

    } catch (error) {

        console.error("Error al consultar partidos:", error);

        if (contenido.dataset.equipoId === String(equipo.id)) {

            contenido.textContent =
                "No se pudieron consultar los partidos. Intenta nuevamente.";

        }

    }

}
// INICIAR PÁGINA

document.addEventListener("DOMContentLoaded", async () => {

    configurarPestanas();

    configurarZonaFutbolistica();

    await cargarPeriodoVotacion();

    await cargarRankingSupabase();

    configurarVotacion();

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

let usuarioVotacion = null;

let actualizarVotoUsuario = null;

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

        usuarioVotacion = sesion?.user ?? null;

setTimeout(() => {

    if (typeof actualizarVotoUsuario === "function") {

        actualizarVotoUsuario();

    }

}, 0);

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

// CALENDARIO INTELIGENTE - FÚTBOL AZUL

function mostrarCalendarioInteligente(equipo) {

    const contenido = document.getElementById("contenido-zona");

    if (!contenido || !equipo) return;

    contenido.classList.add("activo");

    contenido.innerHTML = `
        <div class="calendario-inteligente">

            <div class="calendario-icono">📅</div>

            <h3 class="calendario-titulo">
                CALENDARIO INTELIGENTE
            </h3>

            <p class="calendario-eslogan">
                Tu equipo. Tu calendario. Tu pasión.
            </p>

            <h4 id="calendario-nombre-equipo"></h4>

            <p class="calendario-descripcion">
                Lleva los partidos de tu equipo favorito
                al calendario de tu teléfono o computadora.
            </p>

            <div class="calendario-botones">

                <button type="button"
                        class="boton-calendario"
                        data-calendario="google">
                    Google Calendar
                </button>

                <button type="button"
                        class="boton-calendario"
                        data-calendario="apple">
                    Apple Calendar
                </button>

                <button type="button"
                        class="boton-calendario"
                        data-calendario="outlook">
                    Microsoft Outlook
                </button>

                <button type="button"
                        class="boton-calendario"
                        data-calendario="ics">
                    Descargar calendario (.ics)
                </button>

            </div>

            <div class="calendario-recordatorios">

                <h4>🔔 Recordatorios de partidos</h4>

                <p>1 día antes</p>
                <p>1 hora antes</p>
                <p>15 minutos antes</p>

                <small>
                    Las notificaciones dependen de la
                    configuración de tu dispositivo.
                </small>

            </div>

            <p class="calendario-descripcion">
                Los calendarios suscritos pueden actualizarse
                cuando cambien las fechas, horarios o estadios.
            </p>

        </div>
    `;

    document.getElementById(
        "calendario-nombre-equipo"
    ).textContent = equipo.nombre;

        contenido.querySelectorAll("[data-calendario]")
        .forEach((boton) => {

            boton.onclick = () => {

                abrirCalendario(
                    boton.dataset.calendario,
                    equipo
                );

            };

        });
}

// CONECTAR SERVICIOS DE CALENDARIO

async function abrirCalendario(tipo, equipo) {

    if (!equipo || !equipo.id) return;

    const url = new URL(
        "https://ijhupwjdfealqxfmbazh.supabase.co/functions/v1/calendario-equipo"
    );

    url.searchParams.set("equipo", equipo.id);

    const enlace = url.toString();

    if (tipo === "google") {

        window.open(
            "https://calendar.google.com/calendar/u/0/r/settings/addbyurl?cid=" +
            encodeURIComponent(enlace),
            "_blank",
            "noopener,noreferrer"
        );

    } else if (tipo === "apple") {

        window.location.href = enlace.replace(
            "https://",
            "webcal://"
        );

    } else if (tipo === "outlook") {

        window.open(
            "https://outlook.live.com/calendar/0/addcalendar",
            "_blank",
            "noopener,noreferrer"
        );

        try {

            await navigator.clipboard.writeText(enlace);

            alert(
                "Enlace copiado. Selecciona Suscribirse desde la web y pega el enlace."
            );

        } catch {

            window.prompt(
                "Copia este enlace para suscribirte en Outlook:",
                enlace
            );

        }

    } else if (tipo === "ics") {

        try {

            const respuesta = await fetch(enlace);

            if (!respuesta.ok) {
                throw new Error("Calendario no disponible");
            }

            const archivo = await respuesta.blob();

            const descarga = document.createElement("a");

            descarga.href = URL.createObjectURL(archivo);

            descarga.download =
                "Futbol-Azul-" +
                equipo.nombre.replace(/\s+/g, "-") +
                "-PRUEBAS.ics";

            document.body.appendChild(descarga);

            descarga.click();

            setTimeout(() => {
                URL.revokeObjectURL(descarga.href);
                descarga.remove();
            }, 1000);

        } catch {

            alert(
                "No se pudo descargar el calendario. Intenta nuevamente."
            );

        }

    }

}
