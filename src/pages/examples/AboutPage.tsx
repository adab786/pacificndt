import AboutPage from '../AboutPage';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function AboutPageExample() {
  return (
    <LanguageProvider>
      <AboutPage />
    </LanguageProvider>
  );
}
