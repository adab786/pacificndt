import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { translations } from "@/lib/translations";
import { Product } from "./ProductCard";
import { useToast } from "@/hooks/use-toast";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
    toast({
      title: language === "en" ? "Added to cart" : "تمت الإضافة إلى السلة",
      description: `${t(product.name)} x${quantity}`,
    });
    setQuantity(1);
    onClose();
  };

  return (
    <Dialog open={!!product} onOpenChange={() => onClose()}>
      <DialogContent
        className="max-w-4xl max-h-[90vh] overflow-y-auto"
        data-testid="modal-product"
      >
        <DialogHeader>
          <DialogTitle data-testid="text-modal-product-name">
            {t(product.name)}
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={t(product.name)}
              className="w-full h-full object-cover"
              data-testid="img-modal-product"
            />
          </div>

          <div className="space-y-6">
            <div>
              <p
                className="text-3xl font-bold text-primary mb-4"
                data-testid="text-modal-product-price"
              >
                {/* ${product.price} */}
              </p>
              <p
                className="text-muted-foreground"
                data-testid="text-modal-product-description"
              >
                {t(product.description)}
              </p>
            </div>

            <div>
              {/* <h3 className="font-semibold mb-2">
                {t(translations.products.specifications)}
              </h3> */}
              {/* <ul className="space-y-1 text-sm text-muted-foreground">
                {product.specs[language].map((spec, index) => (
                  <li key={index} data-testid={`text-spec-${index}`}>
                    • {spec}
                  </li>
                ))}
              </ul> */}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
