import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export interface Product {
  id: string;
  name: { en: string; ar: string };
  price: number;
  image: string;
  category: string;
  description: { en: string; ar: string };
  specs: { en: string[]; ar: string[] };
}

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { t, language } = useLanguage();

  return (
    <Card
      className="group overflow-hidden"
      data-testid={`card-product-${product.id}`}
    >
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={t(product.name)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4">
        <div className="w-full">
          <h3
            className="font-semibold text-lg mb-2"
            data-testid={`text-product-name-${product.id}`}
          >
            {t(product.name)}
          </h3>
          {/* <p className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
            ${product.price}
          </p> */}
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => onQuickView(product)}
          data-testid={`button-quick-view-${product.id}`}
        >
          {t(translations.products.quickView)}
        </Button>
      </CardFooter>
    </Card>
  );
}
