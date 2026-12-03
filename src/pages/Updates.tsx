import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Megaphone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import SiteUpdates from '@/components/SiteUpdates';
import { useLanguage } from '@/i18n/Language';

const Updates = () => {
  const { t } = useLanguage();
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <main className="relative pt-28">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
        <section className="container mx-auto px-4 text-center relative">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />{t('Back to home')}
          </Link>
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5 }}
            className="mx-auto mb-6 w-20 h-20 rounded-2xl glass glow-border flex items-center justify-center">
            <Megaphone className="w-10 h-10 text-primary" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30, letterSpacing: '0.4em' }} animate={{ opacity: 1, y: 0, letterSpacing: '0.02em' }} transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-orbitron font-bold gradient-text glow-text mb-4">{t('Updates')}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-lg text-muted-foreground">
            {t('Everything new on the site, in one place.')}
          </motion.p>
        </section>
        <SiteUpdates standalone />
      </main>
      <Footer />
    </div>
  );
};
export default Updates;
