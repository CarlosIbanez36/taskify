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
