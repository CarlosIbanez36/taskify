export const authService = {
  async login(credentials) {
    return {
      id: "demo-user",
      email: credentials?.email ?? "user@taskify.local",
    };
  },

  async register(data) {
    return {
      id: "demo-user",
      email: data?.email ?? "user@taskify.local",
      name: data?.name ?? "Usuario",
    };
  },

  async logout() {
    return true;
  },
};

export const loginUser = (email, password) =>
  authService.login({ email, password });

export const registerUser = (email, password, name) =>
  authService.register({ email, password, name });

export const logoutUser = () => authService.logout();
