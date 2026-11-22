import { migrarCarritoInvitado } from "./carritoService";
import { invalidarSesion } from "./sesionEventos";


const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/+$/, "");

const CLAVE_TOKEN = "sonidoVivoJwt";
const CLAVE_SESION = "sonidoVivoSesion";

function obtenerToken() {
    return localStorage.getItem(CLAVE_TOKEN);
}

function guardarUsuarioLocal(usuario) {
    localStorage.setItem(
        CLAVE_SESION,
        JSON.stringify(usuario)
    );
}


function cerrarSesion() {
    invalidarSesion();
}


function obtenerSesion() {
    if (!obtenerToken()) {
        return null;
    }

    try {
        const datos = localStorage.getItem(CLAVE_SESION);
        return datos ? JSON.parse(datos) : null;
    } catch {
        return null;
    }
}

async function solicitar(ruta, opciones = {}) {
    let respuesta;

    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: opciones.method || "GET",
            headers: {
                "Content-Type": "application/json",
                ...(opciones.token
                    ? { Authorization: `Bearer ${opciones.token}` }
                    : {})
            },
            body: opciones.body
                ? JSON.stringify(opciones.body)
                : undefined
        });
    } catch {
        throw new Error(
            "No se pudo conectar con el backend de Sonido Vivo."
        );
    }

    const datos = await respuesta.json().catch(() => null);

    if (!respuesta.ok) {
        if (respuesta.status === 401) {
            throw new Error(
                "Correo o contrasena incorrectos, o sesion vencida."
            );
        }

        if (respuesta.status === 409) {
            throw new Error(
                "El correo ya se encuentra registrado."
            );
        }

        if (respuesta.status === 403) {
            throw new Error("No tienes permisos para esta operacion.");
        }

        if (respuesta.status === 400) {
            throw new Error(
                "Los datos ingresados no cumplen las validaciones."
            );
        }

        throw new Error(
            datos?.detail ||
            datos?.message ||
            `Error del servidor: HTTP ${respuesta.status}.`
        );
    }

    return datos;
}

async function registrarCuenta(usuario) {
    return solicitar("/api/auth/registro", {
        method: "POST",
        body: usuario
    });
}

async function iniciarSesion(correo, contrasena) {
    const respuesta = await solicitar("/api/auth/login", {
        method: "POST",
        body: {
            correo: correo.trim().toLowerCase(),
            contrasena
        }
    });

    if (!respuesta?.token || !respuesta?.usuario) {
        throw new Error(
            "El servidor no devolvio una sesion valida."
        );
    }

    localStorage.setItem(CLAVE_TOKEN, respuesta.token);
    guardarUsuarioLocal(respuesta.usuario);

    if (respuesta.usuario.rol === "CLIENTE") {
        migrarCarritoInvitado(respuesta.usuario.id);
    }

    return respuesta.usuario;
}


async function recuperarSesion() {
    const token = obtenerToken();

    if (!token) {
        localStorage.removeItem(CLAVE_SESION);
        return null;
    }

    let respuesta;

    try {
        respuesta = await fetch(`${API_URL}/api/auth/me`, {
            method: "GET",
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token}`
            }
        });
    } catch {
        throw new Error(
            "No fue posible verificar la sesión con Spring Boot."
        );
    }

    if (respuesta.status === 401 || respuesta.status === 403) {
        invalidarSesion(token);
        return null;
    }

    if (!respuesta.ok) {
        throw new Error(
            `Error al verificar la sesión: HTTP ${respuesta.status}.`
        );
    }

    const usuario = await respuesta.json().catch(() => null);

    if (
        !usuario ||
        usuario.id == null ||
        !["ADMIN", "VENDEDOR", "CLIENTE"].includes(usuario.rol) ||
        usuario.activo !== true
    ) {
        invalidarSesion(token);
        return null;
    }

    if (localStorage.getItem(CLAVE_TOKEN) !== token) {
        return null;
    }

    guardarUsuarioLocal(usuario);
    return usuario;
}



function obtenerExpiracionToken() {
    const token = obtenerToken();

    if (!token) {
        return null;
    }

    try {
        const partes = token.split(".");

        if (partes.length !== 3) {
            return null;
        }

        const contenidoBase64 = partes[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const contenidoNormalizado = contenidoBase64.padEnd(
            Math.ceil(contenidoBase64.length / 4) * 4,
            "="
        );

        const contenido = JSON.parse(
            atob(contenidoNormalizado)
        );

        if (
            typeof contenido.exp !== "number" ||
            !Number.isSafeInteger(contenido.exp) ||
            contenido.exp <= 0
        ) {
            return null;
        }

        return contenido.exp * 1000;
    } catch {
        return null;
    }
}


export {
    iniciarSesion,
    registrarCuenta,
    recuperarSesion,
    obtenerSesion,
    obtenerToken,
    obtenerExpiracionToken,
    cerrarSesion
};
