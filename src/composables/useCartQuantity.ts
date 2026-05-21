import { ref } from 'vue'

export function useCartQuantity(cartStore: any) {
  const isUpdating = ref(false)

  // Fungsi Tambah Qty (Menerima item secara dinamis)
  const handleIncrease = async (item: any) => {
    if (!item) return

    if (item.quantity >= item.product.stock) {
      alert(`Maaf, stok ${item.product.name} hanya tersedia ${item.product.stock} unit.`)
      return
    }

    isUpdating.value = true
    try {
      await cartStore.increaseQty(item.id)
    } catch (error) {
      console.error(error)
    } finally {
      isUpdating.value = false
    }
  }

  // Fungsi Kurang Qty (Menerima item secara dinamis)
  const handleDecrease = async (item: any) => {
    if (!item || item.quantity <= 1) return

    isUpdating.value = true
    try {
      await cartStore.decreaseQty(item.id)
    } catch (error) {
      console.error(error)
    } finally {
      isUpdating.value = false
    }
  }

  return {
    isUpdating,
    handleIncrease,
    handleDecrease
  }
}