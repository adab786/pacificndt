import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import { mockTestimonials } from "@/lib/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import logo1 from "../../public/Esteemed_Customers_logos/10001.jpg";
import logo2 from "../../public/Esteemed_Customers_logos/10002.png";
import logo3 from "../../public/Esteemed_Customers_logos/10003.png";
import logo4 from "../../public/Esteemed_Customers_logos/10004.png";
import logo5 from "../../public/Esteemed_Customers_logos/10005.jpg";

export default function TestimonialsPage() {
  const { t } = useLanguage();

  return (
    // <div className="container mx-auto px-4 py-12 md:py-20">
    //   <h1 className="text-4xl md:text-5xl font-bold text-center mb-12" data-testid="text-testimonials-title">
    //     {t(translations.testimonials.title)}
    //   </h1>

    //   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    //     {mockTestimonials.map((testimonial) => {
    //       const imageUrl = testimonial.image.replace('@assets/', '/src/../attached_assets/');

    //       return (
    //         <Card key={testimonial.id} data-testid={`card-testimonial-${testimonial.id}`}>
    //           <CardContent className="p-6 space-y-4">
    //             <div className="flex items-center gap-4">
    //               <Avatar className="h-16 w-16">
    //                 <AvatarImage src={imageUrl} alt={t(testimonial.name)} />
    //                 <AvatarFallback>{t(testimonial.name).charAt(0)}</AvatarFallback>
    //               </Avatar>
    //               <div>
    //                 <h3 className="font-semibold" data-testid={`text-name-${testimonial.id}`}>
    //                   {t(testimonial.name)}
    //                 </h3>
    //                 <p className="text-sm text-muted-foreground" data-testid={`text-role-${testimonial.id}`}>
    //                   {t(testimonial.role)}
    //                 </p>
    //               </div>
    //             </div>

    //             <div className="flex gap-1" data-testid={`stars-${testimonial.id}`}>
    //               {Array.from({ length: testimonial.rating }).map((_, i) => (
    //                 <Star key={i} className="h-4 w-4 fill-primary text-primary" />
    //               ))}
    //             </div>

    //             <p className="text-muted-foreground" data-testid={`text-review-${testimonial.id}`}>
    //               "{t(testimonial.review)}"
    //             </p>
    //           </CardContent>
    //         </Card>
    //       );
    //     })}
    //   </div>
    // </div>
    <>
      <div className="mx-auto px-4 py-12 md:py-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Esteemed Clients
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 place-items-center">
          <img
            src={logo1}
            alt="Client Logo 1"
            className="h-20 object-contain grayscale hover:grayscale-0 transition"
          />
          <img
            src={logo2}
            alt="Client Logo 2"
            className="h-20 object-contain grayscale hover:grayscale-0 transition"
          />
          <img
            src={logo3}
            alt="Client Logo 3"
            className="h-20 object-contain grayscale hover:grayscale-0 transition"
          />
          <img
            src={logo4}
            alt="Client Logo 4"
            className="h-20 object-contain grayscale hover:grayscale-0 transition"
          />
          <img
            src={logo5}
            alt="Client Logo 5"
            className="h-20 object-contain grayscale hover:grayscale-0 transition"
          />
        </div>
      </div>
    </>
  );
}
