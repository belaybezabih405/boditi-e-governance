import { useLanguage } from './LanguageContext';
import { AppointmentForm } from './AppointmentForm';
import { Phone, MapPin, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface OfficePageProps {
  officeKey: 'mayor' | 'finance' | 'land' | 'trade' | 'health';
}

export const OfficePage = ({ officeKey }: OfficePageProps) => {
  const { t } = useLanguage();
  const office = t.offices[officeKey];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">{office.name}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {office.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 rounded-lg border p-6 bg-muted/20">
              <Phone className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-bold">{t.form.phone}</h4>
                <p className="text-muted-foreground">{office.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-lg border p-6 bg-muted/20">
              <MapPin className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-bold">{t.nav.contact}</h4>
                <p className="text-muted-foreground">{office.address}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg border">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/94213c29-7c13-4bf9-8ad0-a3562a12a4bb/office-interior-7622c06e-1780677242426.webp" 
              alt="Office" 
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        <div>
          <AppointmentForm officeSlug={officeKey} />
        </div>
      </div>
    </motion.div>
  );
};
