export interface BestsellersProps {
  className?: string;
}

interface ProductCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  intensity: number;
  sweetness: number;
  price: string;
}

const BESTSELLERS_PRODUCTS: ProductCard[] = [
  {
    id: "1",
    title: "Classico",
    subtitle: "1 kg - café en grains - 100% arabica",
    badge: "Bio & Équitable",
    intensity: 4,
    sweetness: 2,
    price: "31.90€",
  },
  {
    id: "2",
    title: "Éthiopie Yirgacheffe",
    subtitle: "1 kg - café en grains - 100% arabica",
    badge: "Bio & Équitable",
    intensity: 4,
    sweetness: 2,
    price: "31.90€",
  },
  {
    id: "3",
    title: "Pérou Décaféiné Doux",
    subtitle: "1 kg - café en grains - 100% arabica",
    badge: "Bio & Équitable",
    intensity: 4,
    sweetness: 2,
    price: "31.90€",
  },
];

export function Bestsellers({ className = "" }: BestsellersProps) {
  return (
    <section className={`w-full max-w-[1440px] bg-white px-20 py-20 flex flex-col gap-12 ${className}`}>
      {/* Header / Titre */}
      <div className="flex justify-between items-end w-full px-2.5">
        <div className="flex flex-col gap-2">
          <h2 className="text-[36px] leading-[43.2px] font-normal text-[#2E1508] font-sans tracking-[0.36px]">
            Nos incontournables
          </h2>
          <p className="text-[16px] leading-[20px] font-normal text-[#6E655F] font-sans tracking-[0.16px]">
            Les cafés préférés de nos amateurs, fraîchement torréfiés chaque semaine.
          </p>
        </div>
        <span className="text-[16px] leading-[20px] font-normal text-[#2E1508] font-sans tracking-[0.16px]">
          {/* Icon: arrow */}
        </span>
      </div>

      {/* Zone Bestsellers (Grid / List) */}
      <div className="flex gap-6 w-full items-center justify-center">
        {BESTSELLERS_PRODUCTS.map((product) => (
          <article
            key={product.id}
            className="flex-1 bg-white rounded-[24px] overflow-hidden flex flex-col border border-transparent"
          >
            {/* Zone haute (Image & Badge) */}
            <div className="relative bg-[#B8824D] px-8 py-6 flex items-center justify-center h-[238px]">
              <span className="absolute top-6 left-6 bg-[#7C9A52] text-white px-6 py-2 rounded-full text-[12px] leading-[15px] font-medium tracking-[0.12px] uppercase">
                {product.badge}
              </span>
              <div className="w-full h-full p-2.5 overflow-hidden flex items-center justify-center">
                {/* Image du produit */}
                <span className="w-full h-full block bg-cover bg-center" />
              </div>
            </div>

            {/* Zone bas (Informations & Actions) */}
            <div className="bg-white p-6 flex flex-col gap-4">
              {/* Titre */}
              <div className="flex items-center justify-center">
                <h3 className="text-[24px] leading-[30px] font-normal text-[#2E1508] font-sans text-center tracking-[0.24px]">
                  {product.title}
                </h3>
              </div>

              {/* Sous-titre */}
              <div className="flex items-center justify-center">
                <p className="text-[13px] leading-[14.3px] font-normal text-[#6E655F] font-sans tracking-[0.13px]">
                  {product.subtitle}
                </p>
              </div>

              {/* Meta / Rating 1: Intensité */}
              <div className="flex items-center justify-between">
                <span className="text-[16px] leading-[20px] font-normal text-[#6E655F] font-sans tracking-[0.16px]">
                  Intensité
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={`star-int-${i}`}
                      className={`w-4 h-4 inline-block ${
                        i < product.intensity ? "bg-[#B8824D]" : "border border-[#B8824D]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Meta / Rating 2: Gourmandise */}
              <div className="flex items-center justify-between">
                <span className="text-[16px] leading-[20px] font-normal text-[#6E655F] font-sans tracking-[0.16px]">
                  Gourmandise
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={`star-gourm-${i}`}
                      className={`w-4 h-4 inline-block ${
                        i < product.sweetness ? "bg-[#B8824D]" : "border border-[#B8824D]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Actions (Prix & Bouton Ajouter) */}
              <div className="flex items-center gap-2 w-full pt-1">
                <button
                  type="button"
                  className="flex-1 bg-white border border-[#4A2511] text-[#4A2511] px-6 py-4 rounded-[16px] text-[16px] leading-[20px] font-semibold tracking-[0.16px] uppercase flex items-center justify-center"
                >
                  {product.price}
                </button>
                <button
                  type="button"
                  className="flex-1 bg-[#4A2511] text-white px-6 py-4 rounded-[16px] text-[16px] leading-[20px] font-semibold tracking-[0.16px] uppercase flex items-center justify-center"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}