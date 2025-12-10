import { MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: MapPin,
      label: translations.contact.address,
      value: translations.contact.addressValue,
      testId: "address",
    },
    {
      icon: Phone,
      label: translations.contact.phone,
      value: translations.contact.phoneValue,
      testId: "phone",
    },
    {
      icon: Mail,
      label: translations.contact.email,
      value: translations.contact.emailValue,
      testId: "email",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1
        className="text-4xl md:text-5xl font-bold text-center mb-12"
        data-testid="text-contact-title"
      >
        {t(translations.contact.title)}
      </h1>

      <div className="max-w-2xl mx-auto space-y-6">
        {contactInfo.map((info, index) => (
          <Card key={index}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <info.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3
                  className="font-semibold mb-1"
                  data-testid={`text-${info.testId}-label`}
                >
                  {t(info.label)}
                </h3>
                <p
                  className="text-muted-foreground"
                  data-testid={`text-${info.testId}-value`}
                >
                  {t(info.value)}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Google Map */}
        <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden shadow">
          {/* <iframe
            title="google-map"
            data-testid="google-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509298!2d144.95565131531845!3d-37.81732797975143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5776c52a7c3bc58!2sYour%20Address!5e0!3m2!1sen!2s!4v0000000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe> */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.264646877123!2d72.85360337498028!3d19.183639982043175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b703921ad5ed%3A0x7551650c98b397a5!2sBalajee%20Hospital!5e0!3m2!1sen!2sin!4v1764699796671!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
