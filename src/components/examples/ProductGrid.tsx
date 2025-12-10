import { ProductGrid } from '../ProductGrid';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { mockProducts } from '@/lib/mockData';
import { Toaster } from '@/components/ui/toaster';

export default function ProductGridExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <CartProvider>
          <ProductGrid products={mockProducts.slice(0, 4)} />
          <Toaster />
        </CartProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
