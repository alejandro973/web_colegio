const CLAVE_TOKEN = "colegio_jwt_token";

export interface DatosSesion {
  token: string;
  username: string;
  rol: string; // Ej.: "ROLE_ADMIN" o "ROLE_FUNCIONARIO"
}

function decodificarPayload(token: string): Record<string, unknown> | null {
  try {
    const partes = token.split(".");
    if (partes.length !== 3) return null;

    const base64 = partes[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function guardarToken(token: string): DatosSesion | null {
  const payload = decodificarPayload(token);
  if (!payload) return null;

  const username = typeof payload.sub === "string" ? payload.sub : "";
  const rol = typeof payload.rol === "string" ? payload.rol : "";
  const exp = typeof payload.exp === "number" ? payload.exp : null;

  if (exp && Date.now() >= exp * 1000) {
    cerrarSesion();
    return null;
  }

  localStorage.setItem(CLAVE_TOKEN, token);
  return { token, username, rol };
}

export function obtenerSesionActual(): DatosSesion | null {
  const token = localStorage.getItem(CLAVE_TOKEN);
  if (!token) return null;

  const payload = decodificarPayload(token);
  if (!payload) {
    cerrarSesion();
    return null;
  }

  const exp = typeof payload.exp === "number" ? payload.exp : null;
  if (exp && Date.now() >= exp * 1000) {
    cerrarSesion();
    return null;
  }

  return {
    token,
    username: typeof payload.sub === "string" ? payload.sub : "",
    rol: typeof payload.rol === "string" ? payload.rol : "",
  };
}

export function cerrarSesion(): void {
  localStorage.removeItem(CLAVE_TOKEN);
}