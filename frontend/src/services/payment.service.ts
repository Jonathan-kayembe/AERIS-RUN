import { ShippingOption } from "@/types/shop";

type ShippingResponse = ShippingOption[] | { warning?: string; options: ShippingOption[] };

export async function getShippingOptions() {
  const response = await fetch("/api/soap/livraison", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Unable to fetch shipping options.");
  }
  const data = (await response.json()) as ShippingResponse;
  if (Array.isArray(data)) {
    return { options: data, warning: "" };
  }
  return { options: data.options, warning: data.warning || "" };
}
