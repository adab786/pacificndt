import React from "react";
import { useRoute } from "wouter";
import routebasedDataofmachine from "@/lib/routebasedDataofmachine";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

const RouteBasedMachineData: React.FC = () => {
  // Match dynamic route like /category/ultrasonic-flaw-detectors
  const [match, params] = useRoute("/category/:slug");

  const { t, lang } = useLanguage();

  if (!match) {
    return <div>{t(translations.error.noData)}</div>;
  }

  // Build route key exactly as in your data object
  const routeKey = `/category/${params.slug}`;

  const routeData = routebasedDataofmachine[routeKey];

  console.log("Route Data:", routeData);

  if (!routeData) {
    return <div>{t(translations.error.noData)}</div>;
  }

  // Optional: extract a dynamic title from first item
  const pageTitle =
    routeData[0]?.title?.[lang] ?? t(translations.categories.title);

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
          {pageTitle}
        </h1>

        {/* Render all items for this category */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {routeData.map((item: any, index: number) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.title[lang]}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                {/* <h2 className="text-2xl font-semibold mb-4">
                  {item.title[lang]}
                </h2>
                <p className="text-lg text-gray-700">
                  {item.description[lang]}
                </p> */}

                <h2>{item.title[lang] ?? item.title.en}</h2>
                {/* <p>{item.description[lang] ?? item.description.en}</p> */}
              </div>
            </div>
          ))}
        </div>

        {/* <div className="mt-12 text-center">
          <a href="/" className="text-blue-600 hover:underline text-lg">
            {t(translations.backToHome)}
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default RouteBasedMachineData;
