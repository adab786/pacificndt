import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CartProvider } from "@/contexts/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartModal } from "@/components/CartModal";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import SupportPage from "@/pages/SupportPage";
import ContactPage from "@/pages/ContactPage";
import TestimonialsPage from "@/pages/TestimonialsPage";
import NotFound from "@/pages/not-found";
import RouteBasedMachineData from "@/components/RouteBasedMachineData";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/support" component={SupportPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/testimonials" component={TestimonialsPage} />
      {/* 🌟 Dynamic category route */}
      <Route path="/category/:slug" component={RouteBasedMachineData} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen">
              <Header onCartClick={() => setCartOpen(true)} />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
              <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
            </div>
            <Toaster />
          </CartProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
