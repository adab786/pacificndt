import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { mockFAQs } from '@/lib/mockData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function SupportPage() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: language === 'en' ? 'Message sent!' : 'تم إرسال الرسالة!',
      description: language === 'en' ? 'We will get back to you soon.' : 'سنعود إليك قريبًا.',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12" data-testid="text-support-title">
        {t(translations.support.title)}
      </h1>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6" data-testid="text-faq-title">
            {t(translations.support.faqTitle)}
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {mockFAQs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-${index}`}>
                <AccordionTrigger data-testid={`faq-question-${index}`}>
                  {t(faq.question)}
                </AccordionTrigger>
                <AccordionContent data-testid={`faq-answer-${index}`}>
                  {t(faq.answer)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-contact-form-title">
                {t(translations.support.contactForm)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">{t(translations.support.name)}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t(translations.support.namePlaceholder)}
                    required
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">{t(translations.support.email)}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t(translations.support.emailPlaceholder)}
                    required
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label htmlFor="message">{t(translations.support.message)}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t(translations.support.messagePlaceholder)}
                    rows={5}
                    required
                    data-testid="textarea-message"
                  />
                </div>
                <Button type="submit" className="w-full" data-testid="button-submit">
                  {t(translations.support.send)}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
