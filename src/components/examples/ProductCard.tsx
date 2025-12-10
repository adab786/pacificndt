import { ProductCard } from "../ProductCard";
import { LanguageProvider } from "@/contexts/LanguageContext";
// import smartwatchImg from '@assets/generated_images/Smartwatch_product_image_15b2e6a6.png';
import machine from "@assets/generated_images/EECI.png";

export default function ProductCardExample() {
  const product = {
    id: "1",
    name: { en: "Gamma Radiation Monitor", ar: "ساعة ذكية متميزة" },
    price: 299,
    image: machine,
    category: "accessories",
    description: {
      en: "Advanced fitness tracking with heart rate monitoring and GPS",
      ar: "تتبع لياقة متقدم مع مراقبة معدل ضربات القلب و GPS",
    },
    specs: {
      en: [
        "AMOLED Display",
        "Water Resistant",
        "7-day battery",
        "Health tracking",
      ],
      ar: ["شاشة AMOLED", "مقاومة للماء", "بطارية 7 أيام", "تتبع الصحة"],
    },
  };

  return (
    <LanguageProvider>
      <div className="p-8 max-w-sm">
        <ProductCard
          product={product}
          onQuickView={(p) => console.log("Quick view:", p)}
        />
      </div>
    </LanguageProvider>
  );
}
