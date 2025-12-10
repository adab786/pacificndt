import { PromotionBanner } from '../PromotionBanner';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function PromotionBannerExample() {
  return (
    <LanguageProvider>
      <PromotionBanner />
    </LanguageProvider>
  );
}
