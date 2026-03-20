import { Product } from "@/types/shop";

const EXACT_IMAGE_BY_PRODUCT: Record<string, string> = {
  "AERIS Velocity Pro": "AERIS Velocity Pro.png",
  "AERIS Night Sprint": "AERIS Night Sprint.png",
  "AERIS Horizon Elite": "AERIS Horizon Elite.png",
  "AERIS Core Tee": "AERIS Core Tee.png",
  "AERIS Motion Shorts": "AERIS Motion Shorts.png",
  "AERIS Tempo Jacket": "AERIS Tempo Jacket.png",
  "AERIS Pulse Hoodie": "AERIS Pulse Hoodie.png",
  "AERIS Urban Jogger": "AERIS Urban Jogger.png",
  "AERIS Crewneck Studio": "AERIS Crewneck Studio.png",
  "AERIS Race Cap": "AERIS Race Cap.png",
  "AERIS Performance Socks": "AERIS Performance Socks.png",
  "AERIS Hydration Bottle": "AERIS Hydration Bottle.png",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProductImageCandidates(product: Product) {
  const slug = slugify(product.name);
  const baseFolders = ["/products", "/images/products", "/aeris"];
  const extensions = ["webp", "png", "jpg", "jpeg", "avif"];

  const paths: string[] = [];

  const exactFilename = EXACT_IMAGE_BY_PRODUCT[product.name];
  if (exactFilename) {
    for (const folder of baseFolders) {
      paths.push(encodeURI(`${folder}/${exactFilename}`));
    }
  }

  for (const folder of baseFolders) {
    for (const extension of extensions) {
      paths.push(`${folder}/${product.id}.${extension}`);
      paths.push(`${folder}/${slug}.${extension}`);
    }
  }

  return Array.from(new Set(paths));
}
