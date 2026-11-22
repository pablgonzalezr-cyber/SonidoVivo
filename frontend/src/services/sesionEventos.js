
const EVENTO_SESION_INVALIDADA = "sonidoVivo:sesion-invalidada";

const CLAVE_TOKEN = "sonidoVivoJwt";
const CLAVE_SESION = "sonidoVivoSesion";

function invalidarSesion(tokenUtilizado = null) {
    const tokenActual = localStorage.getItem(CLAVE_TOKEN);

    if (
        tokenUtilizado !== null &&
        tokenActual !== tokenUtilizado
    ) {
        return false;
    }

    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_SESION);

    window.dispatchEvent(
        new Event(EVENTO_SESION_INVALIDADA)
    );

    return true;
}

export {
    EVENTO_SESION_INVALIDADA,
    invalidarSesion
};
