import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import aboutImage from "@assets/generated_images/About_us_company_photo_ef134232.png";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1
        className="text-4xl md:text-5xl font-bold text-center mb-12"
        data-testid="text-about-title"
      >
        {t(translations.about.title)}
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <img
          src={aboutImage}
          alt="About Pacificndt"
          className="rounded-lg w-full"
          data-testid="img-about"
        />
        <div className="space-y-6">
          <div>
            <h2
              className="text-2xl font-bold mb-4"
              data-testid="text-mission-title"
            >
              {t(translations.about.mission)}
            </h2>
            <p
              className="text-muted-foreground leading-relaxed"
              data-testid="text-mission-content"
            >
              {t(translations.about.missionText)}
            </p>
          </div>
          <div>
            <h2
              className="text-2xl font-bold mb-4"
              data-testid="text-values-title"
            >
              {t(translations.about.values)}
            </h2>
            <p
              className="text-muted-foreground leading-relaxed"
              data-testid="text-values-content"
            >
              {t(translations.about.valuesText)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
