import { defineStore } from "pinia";
import api from "@/services/api";
import { useCartStore } from "./cartStore"; // <-- 1. Import cart store kamu di sini

interface User {
  id?: number
  name?: string
  email?: string
  phone?: string
  address?: string
  avatar?: string
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    token: localStorage.getItem("token") || "",
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async register(data: any) {
      const response = await api.post("/register", data);
      this.user = response.data.user;
      this.token = response.data.token;
      localStorage.setItem("token", this.token);
    },

    async login(data: any) {
      const response = await api.post("/login", data);
      this.user = response.data.user;
      this.token = response.data.token;
      localStorage.setItem("token", this.token);

      api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;
    },

    async getProfile() {
      try {
        const response = await api.get('/profile')
        this.user = response.data.user
      } catch (error) {
        console.log(error)
        this.logout()
      }
    },

    setUser(user: User) {
      this.user = user
    },

    /**
     * LOGOUT (Sudah diperbaiki untuk membersihkan data sisa keranjang)
     */
    async logout() {
      try {
        await api.post('/logout')
      } catch (error) {
        console.log(error)
      }

      // 2. Bersihkan isi array items di dalam cart store sebelum token dibuang
      const cartStore = useCartStore()
      cartStore.$reset() // Membawa state cart kembali ke awal (items: [], loading: false)

      // Reset data user auth
      this.user = null;
      this.token = "";

      // Hapus sisa penyimpanan browser
      localStorage.removeItem("token");
      delete api.defaults.headers.common["Authorization"];
    }
  }
});