import { NextResponse } from "next/server";

import { getDeliveryServiceFromSoap } from "@/lib/soapClient";
import { ShippingOption } from "@/lib/types";

const providers = [
  { key: "fedex", name: "FedEx", price: 14.99, etaDays: 3 },
  { key: "ups", name: "UPS", price: 12.99, etaDays: 4 },
  { key: "postes-canada", name: "Postes Canada", price: 9.99, etaDays: 5 },
];

const fallbackOptions: ShippingOption[] = [
  {
    id: "svc-fedex",
    label: "FedEx",
    country: "Canada",
    price: 14.99,
    etaDays: 3,
  },
  {
    id: "svc-ups",
    label: "UPS",
    country: "Canada",
    price: 12.99,
    etaDays: 4,
  },
  {
    id: "svc-postes-canada",
    label: "Postes Canada",
    country: "Canada",
    price: 9.99,
    etaDays: 5,
  },
];

export async function GET() {
  try {
    const services = await Promise.all(
      providers.map(async (provider) => {
        const service = await getDeliveryServiceFromSoap(provider.name);
        return {
          id: `svc-${provider.key}`,
          label: service.name,
          country: "Canada",
          price: provider.price,
          etaDays: provider.etaDays,
        } satisfies ShippingOption;
      }),
    );

    return NextResponse.json(services);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur SOAP.";
    return NextResponse.json(
      {
        warning: `SOAP indisponible. Options de secours utilisees. Detail: ${message}`,
        options: fallbackOptions,
      },
      { status: 200 },
    );
  }
}
