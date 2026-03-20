import { Product } from "@/types/shop";
import { SiteLang } from "@/lib/i18n-shared";

type ProductDetailData = {
  subtitle: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
};

export function getProductDetailData(product: Product, lang: SiteLang): ProductDetailData {
  const isFr = lang === "fr";

  if (product.product_type === "running-shoes") {
    return {
      subtitle: isFr ? "Concue pour la performance running" : "Built for running performance",
      highlights: isFr
        ? [
            "Mousse reactive pour un meilleur retour d'energie",
            "Tige mesh respirante et maintien lateral stable",
            "Semelle exterieure grip urbain et piste",
          ]
        : [
            "Responsive foam for better energy return",
            "Breathable mesh upper and lateral support",
            "Urban and track grip outsole",
          ],
      specs: isFr
        ? [
            { label: "Usage", value: "Entrainement / tempo / sortie quotidienne" },
            { label: "Poids", value: "235g - 280g selon taille" },
            { label: "Drop", value: "8 mm" },
          ]
        : [
            { label: "Use", value: "Training / Tempo / Daily run" },
            { label: "Weight", value: "235g - 280g by size" },
            { label: "Drop", value: "8 mm" },
          ],
    };
  }

  if (product.product_type === "apparel") {
    return {
      subtitle: isFr ? "Vetement technique running" : "Technical running apparel",
      highlights: isFr
        ? [
            "Tissu respirant et sechage rapide",
            "Coupe athletique pour la liberte de mouvement",
            "Confort longue session et entretien facile",
          ]
        : [
            "Breathable quick-dry fabric",
            "Athletic fit for full mobility",
            "Long-session comfort and easy care",
          ],
      specs: isFr
        ? [
            { label: "Coupe", value: "Coupe athletique" },
            { label: "Matiere", value: "Polyester recycle / elastane" },
            { label: "Entretien", value: "Lavage a froid" },
          ]
        : [
            { label: "Fit", value: "Athletic fit" },
            { label: "Material", value: "Recycled polyester / Elastane" },
            { label: "Care", value: "Cold wash" },
          ],
    };
  }

  if (product.product_type === "streetwear") {
    return {
      subtitle: isFr ? "Lifestyle premium apres-run" : "Premium post-run lifestyle",
      highlights: isFr
        ? [
            "Matiere douce avec tenue structuree",
            "Look minimaliste compatible quotidien",
            "Design unisexe et polyvalent",
          ]
        : [
            "Soft fabric with structured fit",
            "Minimal look for everyday wear",
            "Unisex and versatile design",
          ],
      specs: isFr
        ? [
            { label: "Style", value: "Athleisure / urbain" },
            { label: "Saison", value: "Mi-saison / hiver leger" },
            { label: "Coupe", value: "Regular ou ample" },
          ]
        : [
            { label: "Style", value: "Athleisure / Urban" },
            { label: "Season", value: "Mid-season / Light winter" },
            { label: "Fit", value: "Regular or relaxed" },
          ],
    };
  }

  return {
    subtitle: isFr ? "Accessoire utile au quotidien" : "Everyday performance accessory",
    highlights: isFr
      ? [
          "Concu pour entrainement et deplacement",
          "Format compact et robuste",
          "Finition premium AERIS RUN",
        ]
      : [
          "Designed for training and commuting",
          "Compact and durable",
          "Premium AERIS RUN finish",
        ],
    specs: isFr
      ? [
          { label: "Categorie", value: "Accessoire performance" },
          { label: "Usage", value: "Sport + quotidien" },
          { label: "Garantie", value: "1 an" },
        ]
      : [
          { label: "Category", value: "Performance accessory" },
          { label: "Use", value: "Sport + everyday" },
          { label: "Warranty", value: "1 year" },
        ],
  };
}
