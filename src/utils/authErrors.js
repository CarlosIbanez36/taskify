export const AUTH_ERROR_MESSAGES = Object.freeze({
  "auth/invalid-credential":
    "El correo electrónico o la contraseña no son correctos.",
  "auth/invalid-email": "El correo electrónico no es válido.",
  "auth/user-not-found":
    "El correo electrónico o la contraseña no son correctos.",
  "auth/wrong-password":
    "El correo electrónico o la contraseña no son correctos.",
  "auth/user-disabled": "Esta cuenta está deshabilitada.",
  "auth/email-already-in-use":
    "Ya existe una cuenta con este correo electrónico.",
  "auth/weak-password":
    "La contraseña no cumple los requisitos mínimos de seguridad.",
  "auth/missing-email": "Introduce tu correo electrónico.",
  "auth/missing-password": "Introduce tu contraseña.",
  "auth/too-many-requests":
    "Demasiados intentos fallidos. Espera unos minutos antes de volver a intentarlo.",
  "auth/network-request-failed":
    "No se pudo conectar. Comprueba tu conexión a Internet e inténtalo de nuevo.",
  "auth/operation-not-allowed":
    "El inicio de sesión con correo y contraseña no está disponible.",
  "auth/unauthorized-domain":
    "Este dominio no está autorizado para usar la autenticación.",
  "auth/unsupported-persistence-type":
    "Este navegador no permite usar el tipo de sesión solicitado.",
  "auth/invalid-api-key": "La configuración de Firebase no es válida.",
  "auth/internal-error":
    "El servicio de autenticación no está disponible. Inténtalo de nuevo más tarde.",
});

export const DEFAULT_AUTH_ERROR_MESSAGE =
  "No se pudo completar la autenticación. Inténtalo de nuevo.";

export function getAuthErrorMessage(error) {
  const code = typeof error === "string" ? error : error?.code;

  return Object.hasOwn(AUTH_ERROR_MESSAGES, code)
    ? AUTH_ERROR_MESSAGES[code]
    : DEFAULT_AUTH_ERROR_MESSAGE;
}
