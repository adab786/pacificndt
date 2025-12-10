import { useState } from "react";
import { ProductCard, Product } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const sortedAndFiltered = [...products]
    .filter((p) => categoryFilter === "all" || p.category === categoryFilter)
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  const categories = [
    "all",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  return (
    <section className="py-12 md:py-20 bg-muted/30 m-5">
      <div className="container mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-8"
          data-testid="text-products-title"
        >
          {t(translations.products.title)}
        </h2>

        {/* <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[200px]" data-testid="select-category">
              <SelectValue placeholder={t(translations.filters.category)} />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem
                  key={cat}
                  value={cat}
                  data-testid={`option-category-${cat}`}
                >
                  {cat === "all" ? t(translations.filters.all) : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[200px]" data-testid="select-sort">
              <SelectValue placeholder={t(translations.filters.sortBy)} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default" data-testid="option-sort-default">
                {t(translations.filters.popular)}
              </SelectItem>
              <SelectItem value="price-low" data-testid="option-sort-price-low">
                {t(translations.filters.priceLowToHigh)}
              </SelectItem>
              <SelectItem
                value="price-high"
                data-testid="option-sort-price-high"
              >
                {t(translations.filters.priceHighToLow)}
              </SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {sortedAndFiltered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </section>
  );
}
