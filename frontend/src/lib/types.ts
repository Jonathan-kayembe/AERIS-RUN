export type Product = {
  id: number;
  name: string;
  description: string;
  product_type: string;
  price: string;
  quantity: number;
};

export type ShippingOption = {
  id: string;
  label: string;
  country: string;
  price: number;
  etaDays: number;
};

export type OrderLine = {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type CreditCardInput = {
  cardHolder: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
};

export type OrderDraft = {
  customerName: string;
  shippingAddress: string;
  lines: OrderLine[];
  shipping: ShippingOption;
  subtotal: number;
  shippingCost: number;
  total: number;
  card?: CreditCardInput;
};
