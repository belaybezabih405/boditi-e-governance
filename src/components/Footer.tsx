import { useLanguage } from './LanguageContext';
import { Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Boditi City Admin</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              {t.hero.subtitle}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">{t.nav.contact}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +251 46 000 0000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> info@boditi.gov.et
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Boditi, Ethiopia
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">{t.footer.follow}</h3>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-6 w-6" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};
