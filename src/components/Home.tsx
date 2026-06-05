import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Users, Landmark, HeartPulse, BadgeDollarSign, Map } from 'lucide-react';

export const Home = () => {
  const { t } = useLanguage();

  const offices = [
    { id: 'mayor', name: t.nav.mayor, icon: Shield, color: 'bg-blue-500/10 text-blue-600' },
    { id: 'finance', name: t.nav.finance, icon: BadgeDollarSign, color: 'bg-green-500/10 text-green-600' },
    { id: 'land', name: t.nav.land, icon: Map, color: 'bg-amber-500/10 text-amber-600' },
    { id: 'trade', name: t.nav.trade, icon: Landmark, color: 'bg-indigo-500/10 text-indigo-600' },
    { id: 'health', name: t.nav.health, icon: HeartPulse, color: 'bg-red-500/10 text-red-600' },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/94213c29-7c13-4bf9-8ad0-a3562a12a4bb/boditi-city-hall-6970af6c-1780677242112.webp" 
            alt="Boditi City" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" className="rounded-full px-8" asChild>
              <a href="#offices">{t.hero.explore} <ArrowRight className="ml-2 h-5 w-5" /></a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Offices Grid */}
      <section id="offices" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t.nav.offices}</h2>
          <div className="h-1 w-20 bg-primary mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offices.map((office) => (
            <motion.div
              key={office.id}
              whileHover={{ y: -5 }}
              className="group rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md"
            >
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${office.color}`}>
                <office.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{office.name}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">
                {t.offices[office.id as keyof typeof t.offices].desc}
              </p>
              <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground" asChild>
                <Link to={`/office/${office.id}`}>
                  {t.hero.explore}
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats/Features */}
      <section className="bg-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">24/7</h4>
              <p className="text-muted-foreground">Online Access</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">5+</h4>
              <p className="text-muted-foreground">Major Departments</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">100%</h4>
              <p className="text-muted-foreground">Transparency</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
