export interface HeroProps {
  badgeText?: string;
  title?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  imageSrc?: string;
  imageAlt?: string;
}

export function Hero({
  badgeText = "100 % Arabica • Torréfaction artisanale",
  title = "Le café d'exception, torréfié avec passion.",
  description = "Découvrez nos crus biologiques issus du commerce équitable, fraîchement torréfiés en petits lots pour révéler chaque arôme.",
  primaryButtonText = "Découvrir nos cafés",
  secondaryButtonText = "Nos abonnements",
  onPrimaryClick,
  onSecondaryClick,
  imageSrc = "",
  imageAlt = "Café d'exception",
}: HeroProps) {
  return (
    <section className="bg-[#faf6f2] w-full max-w-[1440px] px-20 py-20 flex items-center justify-between gap-16 mx-auto box-border overflow-hidden">
      <div className="flex flex-col items-start gap-6 flex-1 p-[10px] box-border">
        <div className="bg-[#7c9a52] text-white px-6 py-2 rounded-[9999px] inline-flex items-center justify-center">
          <span className="font-['Lexend'] font-medium text-xs tracking-[0.12px] uppercase">
            {badgeText}
          </span>
        </div>

        <h1 className="font-['Sansita_One'] font-normal text-[56px] leading-[61.6px] tracking-[0.56px] text-[#2e1508] w-full">
          {title}
        </h1>

        <p className="font-['Lexend'] font-normal text-lg leading-[22.5px] tracking-[0.18px] text-[#6e655f] w-full">
          {description}
        </p>

        <div className="flex items-center gap-4 pt-2">
          <button
            onClick={onPrimaryClick}
            className="bg-[#4a2511] text-white font-['Lexend'] font-semibold text-base leading-5 tracking-[0.16px] uppercase px-6 py-4 rounded-2xl flex items-center justify-center transition-colors hover:opacity-90 cursor-pointer"
          >
            {primaryButtonText}
          </button>

          <button
            onClick={onSecondaryClick}
            className="bg-white text-[#4a2511] border border-[#4a2511] font-['Lexend'] font-semibold text-base leading-5 tracking-[0.16px] uppercase px-6 py-4 rounded-2xl flex items-center justify-center transition-colors hover:bg-neutral-50 cursor-pointer"
          >
            {secondaryButtonText}
          </button>
        </div>
      </div>

      <div className="w-[680px] h-[480px] rounded-[24px] overflow-hidden flex-shrink-0 bg-[#e5e0dc] relative">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        ) : (
          /* Icon: Image Placeholder */
          <span className="w-full h-full block bg-[#e5e0dc]" />
        )}
      </div>
    </section>
  );
}