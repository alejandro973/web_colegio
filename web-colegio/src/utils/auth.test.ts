import { beforeEach, describe, expect, it } from "vitest";
import { cerrarSesion, guardarToken, obtenerSesionActual } from "./auth";

function crearJwtPrueba(payload: Record<string, unknown>): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa(JSON.stringify(payload));
  return `${header}.${body}.firma_simulada`;
}

describe("Utilidades de autenticación (auth.ts)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("guarda y recupera correctamente un token JWT válido con rol y username", () => {
    const expFutura = Math.floor(Date.now() / 1000) + 3600;
    const token = crearJwtPrueba({
      sub: "admin@colegio.cl",
      rol: "ROLE_ADMIN",
      exp: expFutura,
    });

    const sesionGuardada = guardarToken(token);
    expect(sesionGuardada).toEqual({
      token,
      username: "admin@colegio.cl",
      rol: "ROLE_ADMIN",
    });

    const sesionActual = obtenerSesionActual();
    expect(sesionActual).toEqual({
      token,
      username: "admin@colegio.cl",
      rol: "ROLE_ADMIN",
    });
  });

  it("rechaza un token malformado y limpia la sesión si estaba guardado", () => {
    expect(guardarToken("token-invalido")).toBeNull();
    expect(localStorage.getItem("colegio_jwt_token")).toBeNull();

    localStorage.setItem("colegio_jwt_token", "otro.token.malo");
    expect(obtenerSesionActual()).toBeNull();
    expect(localStorage.getItem("colegio_jwt_token")).toBeNull();
  });

  it("rechaza un token expirado y elimina el almacenamiento", () => {
    const expPasada = Math.floor(Date.now() / 1000) - 60;
    const tokenExpirado = crearJwtPrueba({
      sub: "funcionario@colegio.cl",
      rol: "ROLE_FUNCIONARIO",
      exp: expPasada,
    });

    expect(guardarToken(tokenExpirado)).toBeNull();
    expect(localStorage.getItem("colegio_jwt_token")).toBeNull();

    localStorage.setItem("colegio_jwt_token", tokenExpirado);
    expect(obtenerSesionActual()).toBeNull();
    expect(localStorage.getItem("colegio_jwt_token")).toBeNull();
  });

  it("cierra sesión eliminando el token de localStorage", () => {
    const expFutura = Math.floor(Date.now() / 1000) + 3600;
    const token = crearJwtPrueba({
      sub: "admin@colegio.cl",
      rol: "ROLE_ADMIN",
      exp: expFutura,
    });

    guardarToken(token);
    expect(obtenerSesionActual()).not.toBeNull();

    cerrarSesion();
    expect(obtenerSesionActual()).toBeNull();
    expect(localStorage.getItem("colegio_jwt_token")).toBeNull();
  });
});