import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
// import promoImage from "@assets/generated_images/Promotional_banner_background_5919a65e.png";
import promoImage from "../../public/Ultrasonic_Railway_Solutions_Advanced_Rail_Inspection_Technology_EECI/10001.png";

export function PromotionBanner() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div
          className="relative rounded-lg overflow-hidden min-h-[300px] flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url(${promoImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
          <div className="relative z-10 text-center text-white px-4">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 md:mb-6"
              data-testid="text-promo-title"
            >
              {t(translations.promotion.title)}
            </h2>

            <p
              className="text-2xl md:text-3xl font-semibold"
              data-testid="text-promo-discount"
            >
              {/* {t(translations.promotion.discount)} */}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
