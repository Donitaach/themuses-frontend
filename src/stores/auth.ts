// pinia
import { defineStore } from "pinia";

// api service
import api from "@/services/api";

/**
 * type user
 */
interface User {

  id?: number

  name?: string

  email?: string

  phone?: string

  address?: string

  avatar?: string
}

/**
 * auth store
 */
export const useAuthStore = defineStore("auth", {

  /**
   * state
   */
  state: () => ({

    /**
     * user login
     */
    user: null as User | null,

    /**
     * token login
     */
    token: localStorage.getItem("token") || "",
  }),

  /**
   * getters
   */
  getters: {

    /**
     * cek login
     */
    isAuthenticated: (state) => !!state.token,
  },

  /**
   * actions
   */
  actions: {

    /**
     * REGISTER
     */
    async register(data: any) {

      const response = await api.post("/register", data);

      /**
       * save user
       */
      this.user = response.data.user;

      /**
       * save token
       */
      this.token = response.data.token;

      /**
       * save localstorage
       */
      localStorage.setItem("token", this.token);
    },

    /**
     * LOGIN
     */
    async login(data: any) {

      const response = await api.post("/login", data);

      /**
       * save user
       */
      this.user = response.data.user;

      /**
       * save token
       */
      this.token = response.data.token;

      /**
       * save localstorage
       */
      localStorage.setItem("token", this.token);

      /**
       * set bearer token langsung
       */
      api.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${this.token}`;
    },

    /**
     * GET PROFILE
     */
    async getProfile() {

      try {

        /**
         * request profile
         */
        const response = await api.get('/profile')

        /**
         * save user
         */
        this.user = response.data.user

      } catch (error) {

        console.log(error)

        /**
         * logout kalau token invalid
         */
        this.logout()
      }
    },

    /**
     * SET USER
     */
    setUser(user: User) {

      this.user = user
    },

    /**
     * LOGOUT
     */
    async logout() {

      try {

        /**
         * request logout backend
         */
        await api.post('/logout')

      } catch (error) {

        console.log(error)
      }

      /**
       * reset user
       */
      this.user = null;

      /**
       * reset token
       */
      this.token = "";

      /**
       * hapus localstorage
       */
      localStorage.removeItem("token");

      /**
       * hapus bearer token
       */
      delete api.defaults.headers.common["Authorization"];
    }
  }
});

