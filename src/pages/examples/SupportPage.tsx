import SupportPage from '../SupportPage';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { Toaster } from '@/components/ui/toaster';

export default function SupportPageExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SupportPage />
        <Toaster />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
