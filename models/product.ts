export interface ProductInfo {
  uid: string
  name: string
  slug: string
  description: string
}

export interface ProductOption {
  uid: string
  skuCode: string
  displayName: string
  price: number
}

export interface ProductOptionType {
  optionTypeId: number
  displayName: string
  options: ProductOption[]
}

export interface ProductPayload {
  product: ProductInfo
  optionTypes: ProductOptionType[]
}

