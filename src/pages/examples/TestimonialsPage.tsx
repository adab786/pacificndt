import TestimonialsPage from '../TestimonialsPage';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function TestimonialsPageExample() {
  return (
    <LanguageProvider>
      <TestimonialsPage />
    </LanguageProvider>
  );
}
