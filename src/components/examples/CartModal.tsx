import { useState } from 'react';
import { CartModal } from '../CartModal';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

export default function CartModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <LanguageProvider>
      <CartProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Cart</Button>
          <CartModal open={open} onClose={() => setOpen(false)} />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
