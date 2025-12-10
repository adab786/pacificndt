import { Hero } from "@/components/Hero";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ProductGrid } from "@/components/ProductGrid";
import { PromotionBanner } from "@/components/PromotionBanner";
import { mockProducts } from "@/lib/mockData";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <ProductGrid products={mockProducts} />
      <PromotionBanner />
      <CategoryGrid />
    </div>
  );
}
