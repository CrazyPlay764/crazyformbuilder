import { useLanguage } from '@/i18n/Language';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
const CTA = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  return <section id="contact" className="py-16 sm:py-20"><div className="container mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-7"><div><p className="text-primary text-sm font-medium mb-3">{t('Made for your next idea.')}</p><h2 className="text-3xl sm:text-4xl font-bold">{t('Ready to Create')} {t('Your First Form?')}</h2></div><Button size="lg" asChild><Link to={user ? '/dashboard' : '/auth'}>{t(user ? 'Forms Area' : 'Get Started Free')}<ArrowRight className="rtl:rotate-180" /></Link></Button></div></section>;
};
export default CTA;
