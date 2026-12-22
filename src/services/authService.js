import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

const SESSION_KEY = "taskify_auth_session";

const ERROR_MESSAGES = {
  "auth/email-already-in-use": "Ese email ya está registrado",
  "auth/invalid-email": "El email no es válido",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres",
  "auth/invalid-credential": "Email o contraseña incorrectos",
  "auth/too-many-requests": "Demasiados intentos. Espera un momento",
  "auth/network-request-failed": "Sin conexión a Internet",
};

const translateError = (code) => ERROR_MESSAGES[code] || "Ha ocurrido un error inesperado";

const normalizeUser = (firebaseUser) => {
  if (!firebaseUser) return null;
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email,
  };
};

export const registerUser = async (email, password) => {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    return normalizeUser(credential.user);
  } catch (error) {
    throw new Error(translateError(error.code));
  }
};

export const loginUser = async (email, password) => {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return normalizeUser(credential.user);
  } catch (error) {
    throw new Error(translateError(error.code));
  }
};

export const logoutUser = () => signOut(auth);

export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, (firebaseUser) => {
    callback(normalizeUser(firebaseUser));
  });
};
export function subscribeToAuthState(callback) {
  const raw = window.localStorage.getItem(SESSION_KEY) || window.sessionStorage.getItem(SESSION_KEY);

  let parsed = null;
  if (raw) {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
  }

  callback(parsed);
  return () => {};
}
