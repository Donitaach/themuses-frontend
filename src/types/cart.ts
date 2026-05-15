import type { Product } from "./product"

export interface CartItem {
  id: number
  cart_id: number
  product_id: number
  quantity: number
  // frontend only
  selected: boolean
  product: Product
}