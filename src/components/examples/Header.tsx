import { Header } from '../Header';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';

export default function HeaderExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <CartProvider>
          <Header onCartClick={() => console.log('Cart clicked')} />
        </CartProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
