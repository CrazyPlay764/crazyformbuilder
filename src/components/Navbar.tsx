import { useLanguage } from '@/i18n/Language';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Layers3, Home, Megaphone, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll(); window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setIsMobileMenuOpen(false); }, [location.pathname]);
  const links = [{ name: 'Home', href: '/', icon: Home }, { name: 'Features', href: '#features', icon: Layers3 }, { name: 'About', href: '#about' }, { name: 'Updates', href: '/updates', icon: Megaphone }];
  const go = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      if (location.pathname !== '/') navigate('/' + href);
      else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '/' && location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate(href);
  };
  return <>
    <nav className={`fixed top-0 inset-x-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border transition-shadow ${isScrolled ? 'shadow-md' : ''}`} aria-label={t('Menu')}>
      <div className="container mx-auto px-6 h-[76px] flex items-center justify-between gap-4">
        <Link to="/" onClick={() => go('/')} className="flex items-center gap-2.5 shrink-0"><span className="bg-primary/10 text-primary rounded-lg p-2"><Layers3 className="w-6 h-6" /></span><span className="font-orbitron font-bold text-lg" dir="ltr">CrazyForums<span className="text-primary">.</span></span></Link>
        <div className="hidden md:flex items-center gap-1">{links.map(link => <Button key={link.name} variant="ghost" size="sm" onClick={() => go(link.href)} className={(location.pathname === link.href ? 'bg-primary/10 text-primary' : 'text-muted-foreground') + ' rounded-md'}>{link.icon && <link.icon className="w-4 h-4" />}{t(link.name)}</Button>)}</div>
        <div className="hidden md:flex items-center gap-2">{!loading && user ? <Button size="sm" asChild><Link to="/dashboard">{t('Forms Area')}<ArrowUpRight /></Link></Button> : <><Button variant="ghost" size="sm" asChild><Link to="/auth">{t('Sign In')}</Link></Button><Button size="sm" asChild><Link to="/auth">{t('Get Started')}<ArrowUpRight /></Link></Button></>}</div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={t('Menu')} aria-expanded={isMobileMenuOpen}>{isMobileMenuOpen ? <X /> : <Menu />}</Button>
      </div>
      {isMobileMenuOpen && <div className="md:hidden border-t border-border px-6 py-5 flex flex-col gap-2 bg-card">{links.map(link => <Button key={link.name} variant="ghost" className="justify-start" onClick={() => go(link.href)}>{t(link.name)}</Button>)}<Button asChild><Link to={user ? '/dashboard' : '/auth'}>{t(user ? 'Forms Area' : 'Get Started')}</Link></Button></div>}
    </nav>
  </>;
};
export default Navbar;
