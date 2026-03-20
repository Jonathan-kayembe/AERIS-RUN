import { CartItem, ShippingOption } from "@/types/shop";

export const CHECKOUT_DRAFT_KEY = "aeris-checkout-draft";

export type CheckoutCard = {
  cardHolder: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
};

export type CheckoutDraftPayload = {
  version: 1;
  items: CartItem[];
  customerName: string;
  shippingAddress: string;
  shipping: ShippingOption;
  card: CheckoutCard;
};

export function normalizeCartItem(raw: unknown): CartItem | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const o = raw as Record<string, unknown>;
  const productId = Number(o.productId);
  if (!Number.isFinite(productId)) {
    return null;
  }
  return {
    productId,
    name: typeof o.name === "string" ? o.name : "",
    description: typeof o.description === "string" ? o.description : "",
    productType: typeof o.productType === "string" ? o.productType : "",
    price: typeof o.price === "number" ? o.price : Number(o.price) || 0,
    quantity: typeof o.quantity === "number" && o.quantity > 0 ? o.quantity : 1,
  };
}

export function saveCheckoutDraft(payload: CheckoutDraftPayload) {
  if (typeof window === "undefined") {
    return;
  }
  sessionStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(payload));
}

export function readCheckoutDraft(): CheckoutDraftPayload | null {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = sessionStorage.getItem(CHECKOUT_DRAFT_KEY);
  if (!raw) {
    return null;
  }
  try {
    const data = JSON.parse(raw) as Partial<CheckoutDraftPayload>;
    if (data.version !== 1 || !Array.isArray(data.items) || !data.shipping) {
      return null;
    }
    const items = data.items.map(normalizeCartItem).filter(Boolean) as CartItem[];
    if (items.length === 0) {
      return null;
    }
    return {
      version: 1,
      items,
      customerName: typeof data.customerName === "string" ? data.customerName : "",
      shippingAddress: typeof data.shippingAddress === "string" ? data.shippingAddress : "",
      shipping: data.shipping as ShippingOption,
      card: {
        cardHolder: typeof data.card?.cardHolder === "string" ? data.card.cardHolder : "",
        cardNumber: typeof data.card?.cardNumber === "string" ? data.card.cardNumber : "",
        expiryMonth: typeof data.card?.expiryMonth === "string" ? data.card.expiryMonth : "",
        expiryYear: typeof data.card?.expiryYear === "string" ? data.card.expiryYear : "",
        cvv: typeof data.card?.cvv === "string" ? data.card.cvv : "",
      },
    };
  } catch {
    return null;
  }
}

export function clearCheckoutDraft() {
  if (typeof window === "undefined") {
    return;
  }
  sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
}
