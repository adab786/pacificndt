import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { translations } from '@/lib/translations';

interface CartModalProps {
  open: boolean;
  onClose: () => void;
}

export function CartModal({ open, onClose }: CartModalProps) {
  const { t, language } = useLanguage();
  const { items, removeItem, updateQuantity, total, itemCount } = useCart();

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg" data-testid="sheet-cart">
        <SheetHeader>
          <SheetTitle data-testid="text-cart-title">
            {t(translations.cart.title)} ({itemCount} {t(translations.cart.items)})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <p className="text-muted-foreground text-lg" data-testid="text-cart-empty">
              {t(translations.cart.empty)}
            </p>
            <Button 
              className="mt-4"
              onClick={onClose}
              data-testid="button-continue-shopping"
            >
              {t(translations.cart.continueShopping)}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto py-6 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4" data-testid={`cart-item-${item.id}`}>
                  <img 
                    src={item.image} 
                    alt={t(item.name)}
                    className="w-20 h-20 object-cover rounded-md bg-muted"
                    data-testid={`img-cart-item-${item.id}`}
                  />
                  <div className="flex-1 space-y-2">
                    <h4 className="font-semibold" data-testid={`text-cart-item-name-${item.id}`}>
                      {t(item.name)}
                    </h4>
                    <p className="text-sm font-medium text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                      ${item.price}
                    </p>
                    <div className="flex items-center gap-2">
                      <Button 
                        size="icon" 
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm" data-testid={`text-quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button 
                        size="icon" 
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeItem(item.id)}
                    data-testid={`button-remove-${item.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span data-testid="text-total-label">{t(translations.cart.total)}:</span>
                <span data-testid="text-total-amount">${total.toFixed(2)}</span>
              </div>
              <Button 
                className="w-full" 
                size="lg"
                data-testid="button-checkout"
              >
                {t(translations.cart.checkout)}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
