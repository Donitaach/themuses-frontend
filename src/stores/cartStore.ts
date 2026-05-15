import { defineStore } from "pinia"
import api from "@/services/api"
import type { CartItem } from "@/types/cart"
import type { Product } from "@/types/product"

// =========================
// STATE TYPE
// =========================
interface CartState {
  items: CartItem[]
  loading: boolean
}

export const useCartStore = defineStore("cart", {
  // =========================
  // STATE
  // =========================
  state: (): CartState => ({
    items: [],
    loading: false,
  }),

  // =========================
  // GETTERS
  // =========================
  getters: {
    // Total semua quantity dalam keranjang
    totalItems: (state): number => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },

    // Total harga item yang sedang dicentang (selected)
    subtotalSelected: (state): number => {
      return state.items
        .filter((item) => item.selected)
        .reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        )
    },

    // Array item yang sedang terpilih untuk checkout
    selectedItems: (state): CartItem[] => {
      return state.items.filter((item) => item.selected)
    },
  },

  // =========================
  // ACTIONS
  // =========================
  actions: {
    // =========================
    // LOAD CART
    // =========================
    async loadCart() {
      this.loading = true
      try {
        const token = localStorage.getItem("token")
        const response = await api.get("/cart", {
          headers: { Authorization: `Bearer ${token}` },
        })

        // Mapping response backend agar sesuai dengan kebutuhan UI
        this.items = response.data.items.map((item: any) => ({
          id: item.id,
          cart_id: item.cart_id,
          product_id: item.product_id,
          quantity: item.quantity,
          selected: false, // Default: tidak terpilih saat load awal
          product: {
            ...item.product,
            image_url: "http://localhost:8000/storage/" + item.product.image_url,
          },
        }))
      } catch (error) {
        console.error("Gagal load cart:", error)
      } finally {
        this.loading = false
      }
    },

    // =========================
    // ADD TO CART
    // =========================
    async addToCart(product: Product) {
      try {
        const response = await api.post("/cart", {
          product_id: product.id,
        })

        await this.loadCart() // Refresh data terbaru
        return { success: true, message: "Produk berhasil ditambahkan" }
      } catch (error: any) {
        return {
          success: false,
          message: error.response?.data?.message ?? "Gagal tambah produk",
        }
      }
    },

    // =========================
    // TAMBAH QUANTITY (With Stock Check)
    // =========================
    async increaseQty(itemId: number) {
      const item = this.items.find((i) => i.id === itemId)
      if (!item) return

      // VALIDASI STOK: Jangan tambah jika sudah mencapai batas stok database
      if (item.quantity >= item.product.stock) {
        alert(`Maaf, stok ${item.product.name} hanya tersedia ${item.product.stock} unit.`)
        return
      }

      item.quantity++ // Optimistic Update UI

      try {
        await api.put(`/cart/${itemId}`, { quantity: item.quantity })
      } catch (error: any) {
        item.quantity-- // Rollback jika backend menolak (stok tidak cukup)
        console.error("Gagal update quantity:", error)
      }
    },

    // =========================
    // KURANGI QUANTITY
    // =========================
    async decreaseQty(itemId: number) {
      const item = this.items.find((i) => i.id === itemId)
      if (!item || item.quantity <= 1) return

      item.quantity-- // Optimistic Update UI

      try {
        await api.put(`/cart/${itemId}`, { quantity: item.quantity })
      } catch (error) {
        item.quantity++ // Rollback jika gagal
        console.error("Gagal update quantity:", error)
      }
    },

    // =========================
    // HAPUS ITEM
    // =========================
    async removeItem(itemId: number) {
      try {
        await api.delete(`/cart/${itemId}`)
        this.items = this.items.filter((item) => item.id !== itemId)
      } catch (error) {
        console.error("Gagal hapus item:", error)
      }
    },

    // =========================
    // SELECT ITEM (Checkbox)
    // =========================
    toggleSelect(itemId: number) {
      const item = this.items.find((i) => i.id === itemId)
      if (item) item.selected = !item.selected
    },

    // =========================
    // SELECT ALL (Checkbox All)
    // =========================
    toggleSelectAll() {
      const isCurrentlyAllSelected = this.items.every((item) => item.selected)
      this.items.forEach((item) => {
        item.selected = !isCurrentlyAllSelected
      })
    },

    // =========================
    // CLEAR CART
    // =========================
    async clearCart() {
      try {
        await api.delete("/cart-clear")
        this.items = []
      } catch (error) {
        console.error("Gagal clear cart:", error)
      }
    },
  },
})