import { useLanguage } from '@/i18n/Language';
import { ArrowRight, ArrowUpRight, Sparkles, Megaphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import heroAsset from '@/assets/forms-studio.png.asset.json';

const Hero = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const destination = user ? '/dashboard' : '/auth';
  return (
    <>
      <section className="site-hero relative overflow-hidden mt-[76px]">
        <img src={heroAsset.url} alt="" className="site-hero-image" fetchPriority="high" />
        <div className="container mx-auto px-6 py-14 sm:py-16 min-h-[440px] flex items-center">
          <div className="site-hero-copy">
            <div className="flex items-center gap-2 text-sm font-medium mb-5"><Sparkles className="w-4 h-4" />{t('Your ideas. Your forms.')}</div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4" dir="ltr">CrazyForums<span className="text-accent-foreground">.</span></h1>
            <p className="text-xl sm:text-2xl font-semibold mb-3">{t('A little creativity. Endless possibilities.')}</p>
            <p className="text-sm sm:text-base leading-relaxed opacity-85 max-w-sm mb-7">{t('Create stunning forms with our drag & drop builder. Customize designs, add fields, and share with your team in seconds.')}</p>
            <Button variant="secondary" size="lg" className="bg-card text-card-foreground hover:bg-card/90 rounded-md" asChild><Link to={destination}>{t(user ? 'Forms Area' : 'Start Building Free')}<ArrowRight className="rtl:rotate-180" /></Link></Button>
            <div className="flex flex-wrap gap-5 text-xs mt-6 opacity-90"><span className="flex items-center gap-1"><Check className="w-3.5 h-3.5" />{t('Free')}</span><span className="flex items-center gap-1"><Check className="w-3.5 h-3.5" />{t('Customizable')}</span><span className="flex items-center gap-1"><Check className="w-3.5 h-3.5" />{t('Team Collaboration')}</span></div>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-6 pt-7 grid sm:grid-cols-2 gap-5">
        <Link to={destination} className="site-tile site-green rounded-lg p-6 flex items-center justify-between gap-4 group">
          <div><p className="text-xs opacity-80 mb-2">{t('Open the studio')}</p><h2 className="text-xl font-bold">{t('Build something great')}</h2><p className="text-sm mt-2 opacity-85">{t('Create. Customize. Share.')}</p></div>
          <ArrowUpRight className="w-10 h-10 shrink-0 group-hover:-translate-y-1 transition-transform rtl:-scale-x-100" />
        </Link>
        <Link to="/updates" className="site-tile site-purple rounded-lg p-6 flex items-center justify-between gap-4 group">
          <div><p className="text-xs opacity-80 mb-2">{t('Updates')}</p><h2 className="text-xl font-bold">{t("See what's new")}</h2><p className="text-sm mt-2 opacity-85">{t('Everything new on the site, in one place.')}</p></div>
          <Megaphone className="w-10 h-10 shrink-0 group-hover:rotate-12 transition-transform" />
        </Link>
      </div>
    </>
  );
};
export default Hero;
