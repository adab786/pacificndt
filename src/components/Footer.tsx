import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { Link } from 'wouter';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">TechStore</h3>
            <p className="text-sm text-muted-foreground">
              {t(translations.about.missionText)}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t(translations.footer.about)}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground hover-elevate rounded px-2 py-1 -mx-2" data-testid="link-footer-about">
                  {t(translations.footer.about)}
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-muted-foreground hover:text-foreground hover-elevate rounded px-2 py-1 -mx-2" data-testid="link-footer-support">
                  {t(translations.footer.support)}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground hover-elevate rounded px-2 py-1 -mx-2" data-testid="link-footer-contact">
                  {t(translations.footer.contact)}
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-muted-foreground hover:text-foreground hover-elevate rounded px-2 py-1 -mx-2" data-testid="link-footer-testimonials">
                  {t(translations.footer.testimonials)}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t(translations.footer.followUs)}</h3>
            <div className="flex gap-4">
              <a href="#" className="hover-elevate active-elevate-2 rounded-md p-2" data-testid="link-social-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate active-elevate-2 rounded-md p-2" data-testid="link-social-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate active-elevate-2 rounded-md p-2" data-testid="link-social-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate active-elevate-2 rounded-md p-2" data-testid="link-social-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="text-center text-sm text-muted-foreground" data-testid="text-copyright">
          {t(translations.footer.copyright)}
        </div>
      </div>
    </footer>
  );
}
