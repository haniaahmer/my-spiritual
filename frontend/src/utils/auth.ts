// src/utils/auth.ts

const USER_KEY = 'dhikr_user';
const TOKEN_KEY = 'token';

export const auth = {
  // Save user to localStorage
  login(user: any) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  // Get current user from localStorage
  getCurrentUser() {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated (based on user data or token)
  isAuthenticated() {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  // Save token to localStorage
  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  },

  // Logout user
  logout() {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
  },
};
