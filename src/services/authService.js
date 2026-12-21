// Stub temporal para probar AuthContext y rutas en feat/auth-router.
// Sustituir por el authService.js real de Firebase cuando se fusione.

let currentUser = null;
const listeners = new Set();

const notify = () => {
  listeners.forEach((cb) => cb(currentUser));
};

export const registerUser = async (email, password, name = "") => {
  currentUser = { id: "temp-uid", email, name };
  notify();
  return currentUser;
};

export const loginUser = async (email) => {
  currentUser = { id: "temp-uid", email };
  notify();
  return currentUser;
};

export const logoutUser = async () => {
  currentUser = null;
  notify();
};

export const subscribeToAuthChanges = (callback) => {
  listeners.add(callback);
  callback(currentUser);
  return () => listeners.delete(callback);
};
