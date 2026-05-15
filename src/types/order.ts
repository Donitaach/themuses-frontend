export interface Product {

  id: number

  name: string
}

export interface OrderItem {

  id: number

  quantity: number

  subtotal: number

  product: Product
}

export interface Order {

  id: number

  status: string

  created_at: string

  total_price: number

  payment_method: string | null

  items: OrderItem[]
}