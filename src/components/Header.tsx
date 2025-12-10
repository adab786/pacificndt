import { ShoppingCart, Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { translations } from "@/lib/translations";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import Logo from "../../attached_assets/generated_images/logo.png";

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const navLinks = [
    { path: "/", label: translations.nav.home },
    { path: "/about", label: translations.nav.about },
    { path: "/support", label: translations.nav.support },
    { path: "/contact", label: translations.nav.contact },
    { path: "/testimonials", label: translations.nav.testimonials },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2"
            data-testid="link-home"
          >
            <div className="flex h-24 w-12 items-center justify-center rounded-md  text-primary-foreground">
              {/* <span className="text-lg font-bold">T</span> */}
              <img src={Logo} alt="Logo" className="h-24 w-12 object-contain" />
            </div>
            <span className="text-lg font-bold">Pacificndt</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${
                  location === link.path ? "bg-accent" : ""
                }`}
                data-testid={`link-${link.path.slice(1) || "home"}`}
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              data-testid="button-language-toggle"
            >
              <Globe className="h-5 w-5" />
            </Button>

            {/* <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {itemCount}
                </Badge>
              )}
            </Button> */}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`block px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${
                  location === link.path ? "bg-accent" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${link.path.slice(1) || "home"}`}
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
