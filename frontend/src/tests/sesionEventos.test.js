
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from "vitest";

import {
    EVENTO_SESION_INVALIDADA,
    invalidarSesion
} from "../services/sesionEventos";

beforeEach(() => {
    localStorage.clear();
});

describe("Invalidación de sesiones", () => {
    it("elimina el JWT y la sesión local", () => {
        localStorage.setItem("sonidoVivoJwt", "token-antiguo");

        localStorage.setItem(
            "sonidoVivoSesion",
            JSON.stringify({
                id: 5,
                rol: "CLIENTE"
            })
        );

        const resultado = invalidarSesion("token-antiguo");

        expect(resultado).toBe(true);

        expect(
            localStorage.getItem("sonidoVivoJwt")
        ).toBeNull();

        expect(
            localStorage.getItem("sonidoVivoSesion")
        ).toBeNull();
    });

    it("notifica a React que la sesión terminó", () => {
        localStorage.setItem("sonidoVivoJwt", "token-prueba");

        const receptor = vi.fn();

        window.addEventListener(
            EVENTO_SESION_INVALIDADA,
            receptor
        );

        invalidarSesion("token-prueba");

        expect(receptor).toHaveBeenCalledTimes(1);

        window.removeEventListener(
            EVENTO_SESION_INVALIDADA,
            receptor
        );
    });

    it("no elimina una sesión nueva por una petición antigua", () => {
        localStorage.setItem(
            "sonidoVivoJwt",
            "token-nuevo"
        );

        const resultado = invalidarSesion("token-antiguo");

        expect(resultado).toBe(false);

        expect(
            localStorage.getItem("sonidoVivoJwt")
        ).toBe("token-nuevo");
    });

    it("permite cerrar sesión manualmente", () => {
        localStorage.setItem(
            "sonidoVivoJwt",
            "token-prueba"
        );

        invalidarSesion();

        expect(
            localStorage.getItem("sonidoVivoJwt")
        ).toBeNull();
    });
});
