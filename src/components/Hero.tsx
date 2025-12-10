import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import heroImage from "@assets/generated_images/880-Delta.png";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1
          className="text-5xl md:text-6xl font-bold mb-6"
          data-testid="text-hero-title"
        >
          {t(translations.hero.title)}
        </h1>
        <p
          className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90"
          data-testid="text-hero-subtitle"
        >
          {t(translations.hero.subtitle)}
        </p>
        <Button
          size="lg"
          className="text-lg px-8 backdrop-blur-sm bg-primary/90 hover:bg-primary border border-primary-border"
          data-testid="button-shop-now"
        >
          {t(translations.hero.shopNow)}
        </Button>
      </div>
    </section>
  );
}
