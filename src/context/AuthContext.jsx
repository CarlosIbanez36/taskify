import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  subscribeToAuthState,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const isRegisteringRef = useRef(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((nextUser) => {
      setLoading(false);

      // createUserWithEmailAndPassword inicia sesión antes de que termine
      // updateProfile. Ignoramos ese estado intermedio y publicamos el
      // resultado final cuando termina la acción register.
      if (!isRegisteringRef.current) {
        setUser(nextUser);
      }
    });

    return unsubscribe;
  }, []);

  async function login(email, password, rememberSession = false) {
    const nextUser = await loginUser(email, password, rememberSession);
    setUser(nextUser);
    return nextUser;
  }

  async function register(name, email, password) {
    isRegisteringRef.current = true;

    try {
      const nextUser = await registerUser(name, email, password);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      setUser(getCurrentUser());
      throw error;
    } finally {
      isRegisteringRef.current = false;
    }
  }

  async function logout() {
    await logoutUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return context;
}
