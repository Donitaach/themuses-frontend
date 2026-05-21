export interface CheckoutForm {
  first_name: string
  last_name: string
  phone: string
  email: string
  delivery_method: 'store' | 'delivery'
  city: string
  address: string
  notes: string
}

export interface CheckoutResponse {
  invoice_url: string
}