export type Product = {
  id: number;
  name: string;
  description: string;
  product_type: string;
  price: string;
  quantity: number;
};

export type CartItem = {
  productId: number;
  name: string;
  /** Description produit (catalogue REST Django) */
  description: string;
  /** Slug type (ex. running-shoes) — affichage via productTypeLabel */
  productType: string;
  price: number;
  quantity: number;
};

export type ShippingOption = {
  id: string;
  label: string;
  country: string;
  price: number;
  etaDays: number;
};
