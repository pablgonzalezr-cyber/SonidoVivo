
import {
    beforeEach,
    describe,
    expect,
    it,
    vi
} from "vitest";

import {
    obtenerExpiracionToken,
    recuperarSesion,
    obtenerSesion,
    obtenerToken
} from "../services/authService";

vi.mock("../services/carritoService", () => ({
    migrarCarritoInvitado: vi.fn()
}));

function crearToken(exp) {
    const payload = btoa(
        JSON.stringify({ exp })
    )
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

    return `e30.${payload}.firma`;
}

beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
});

describe("Validacion de sesiones JWT", () => {
    it("lee la expiracion de un token JWT", () => {
        const expiracion = Math.floor(Date.now() / 1000) + 3600;

        localStorage.setItem(
            "sonidoVivoJwt",
            crearToken(expiracion)
        );

        expect(obtenerExpiracionToken()).toBe(
            expiracion * 1000
        );
    });

    it("detecta tokens malformados", () => {
        localStorage.setItem(
            "sonidoVivoJwt",
            "token-invalido"
        );

        expect(obtenerExpiracionToken()).toBeNull();
    });

    it("detecta una carga JWT sin expiracion", () => {
        localStorage.setItem(
            "sonidoVivoJwt",
            crearToken(undefined)
        );

        expect(obtenerExpiracionToken()).toBeNull();
    });

    it("no recupera sesiones sin token", async () => {
        const resultado = await recuperarSesion();

        expect(resultado).toBeNull();
        expect(obtenerSesion()).toBeNull();
        expect(obtenerToken()).toBeNull();
    });

    it("elimina sesiones rechazadas por Spring Boot", async () => {
        localStorage.setItem(
            "sonidoVivoJwt",
            crearToken(Math.floor(Date.now() / 1000) - 60)
        );

        localStorage.setItem(
            "sonidoVivoSesion",
            JSON.stringify({
                id: 5,
                rol: "CLIENTE"
            })
        );

        vi.spyOn(globalThis, "fetch").mockResolvedValue({
            ok: false,
            status: 401,
            json: async () => null
        });

        const resultado = await recuperarSesion();

        expect(resultado).toBeNull();
        expect(obtenerSesion()).toBeNull();
        expect(obtenerToken()).toBeNull();
    });
});
