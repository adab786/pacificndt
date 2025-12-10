import { CategoryGrid } from '../CategoryGrid';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function CategoryGridExample() {
  return (
    <LanguageProvider>
      <CategoryGrid />
    </LanguageProvider>
  );
}
