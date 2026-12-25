import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { getAuthErrorMessage } from "../utils/authErrors";
import { auth } from '../config/firebase.js';

function toAuthUser(firebaseUser, displayName = firebaseUser?.displayName) {
  if (!firebaseUser) {
    return null;
  }

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email ?? null,
    displayName: displayName || null,
  };
}

function toAuthError(error) {
  const translatedError = new Error(getAuthErrorMessage(error), {
    cause: error,
  });

  if (error?.code) {
    translatedError.code = error.code;
  }

  return translatedError;
}

export function getCurrentUser() {
  return toAuthUser(auth.currentUser);
}

export async function loginUser(email, password, rememberSession = false) {
  try {
    const persistence = rememberSession
      ? browserLocalPersistence
      : browserSessionPersistence;

    // La persistencia debe quedar resuelta antes de iniciar sesión.
    await setPersistence(auth, persistence);

    const credential = await signInWithEmailAndPassword(auth, email, password);
    return toAuthUser(credential.user);
  } catch (error) {
    throw toAuthError(error);
  }
}

export async function registerUser(name, email, password) {
  try {
    const displayName = name.trim();
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    try {
      await updateProfile(credential.user, { displayName });
    } catch (profileError) {
      try {
        await deleteUser(credential.user);
      } catch (rollbackError) {
        // Conservamos el error original y dejamos rastro del fallo de compensación.
        console.error(
          "No se pudo revertir el usuario creado en Firebase Auth.",
          rollbackError,
        );
      }

      throw profileError;
    }

    return toAuthUser(credential.user, displayName);
  } catch (error) {
    throw toAuthError(error);
  }
}

export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    throw toAuthError(error);
  }
}

export function subscribeToAuthState(callback) {
  return onAuthStateChanged(auth, (firebaseUser) => {
    callback(toAuthUser(firebaseUser));
  });
}

export const authService = {
  login: loginUser,
  register: registerUser,
  logout: logoutUser,
  subscribeToAuthState,
  getCurrentUser,
};
