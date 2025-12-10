import ContactPage from '../ContactPage';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function ContactPageExample() {
  return (
    <LanguageProvider>
      <ContactPage />
    </LanguageProvider>
  );
}
