import { useLanguage } from '@/i18n/Language';
import { Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
const Footer = () => {
  const { t } = useLanguage();
  return <footer className="border-t border-border bg-card py-9"><div className="container mx-auto px-6"><div className="flex flex-col sm:flex-row justify-between gap-6 mb-7"><Link to="/" className="flex items-center gap-2"><Layers3 className="w-5 h-5 text-primary" /><span className="font-bold" dir="ltr">CrazyForums.</span></Link><div className="flex flex-wrap gap-6 text-sm text-muted-foreground"><Link to="/#features" className="hover:text-primary">{t('Features')}</Link><Link to="/#about" className="hover:text-primary">{t('About')}</Link><Link to="/updates" className="hover:text-primary">{t('Updates')}</Link><Link to="/dashboard" className="hover:text-primary">{t('Forms Area')}</Link></div></div><div className="border-t border-border pt-5 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground"><span>© {new Date().getFullYear()} CrazyForums. {t('All rights reserved.')}</span><span>{t('Your ideas. Your forms.')}</span></div></div></footer>;
};
export default Footer;
