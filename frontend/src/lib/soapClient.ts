import { XMLParser } from "fast-xml-parser";

type SoapDeliveryService = {
  name: string;
};

const parser = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: true,
  removeNSPrefix: true,
});

function deliveryEnvelope(providerName: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:gs="http://spring.io/guides/gs-producing-web-service">
  <soapenv:Header/>
  <soapenv:Body>
    <gs:getServicelivraisonRequest>
      <gs:name>${providerName}</gs:name>
    </gs:getServicelivraisonRequest>
  </soapenv:Body>
</soapenv:Envelope>`;
}

function getSoapServiceUrl() {
  return process.env.SOAP_SERVICE_URL || process.env.SOAP_URL || "http://localhost:8080/ws";
}

export async function getDeliveryServiceFromSoap(providerName: string): Promise<SoapDeliveryService> {
  const url = getSoapServiceUrl();
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "text/xml;charset=UTF-8",
    },
    body: deliveryEnvelope(providerName),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`SOAP indisponible (${response.status})`);
  }

  const xml = await response.text();
  const parsed = parser.parse(xml);

  // Supporte plusieurs formes possibles selon l'implémentation SOAP fournie.
  const node =
    parsed?.Envelope?.Body?.getServicelivraisonResponse?.servicelivraison ||
    parsed?.Envelope?.Body?.getServicelivraisonResponse?.service ||
    parsed?.Envelope?.Body?.getServiceLivraisonResponse?.serviceLivraison ||
    parsed?.["SOAP-ENV:Envelope"]?.["SOAP-ENV:Body"]?.["ns2:getServicelivraisonResponse"]?.[
      "ns2:servicelivraison"
    ] ||
    parsed?.["SOAP-ENV:Envelope"]?.["SOAP-ENV:Body"]?.["ns2:getServiceLivraisonResponse"]?.[
      "ns2:serviceLivraison"
    ];

  const detectedName =
    String(node?.name ?? node?.nom ?? node?.provider ?? node?.serviceName ?? "").trim() ||
    providerName;

  return { name: detectedName };
}
