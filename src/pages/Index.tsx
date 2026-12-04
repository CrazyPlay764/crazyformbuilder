import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import About from '@/components/About';
import SiteLinks from '@/components/SiteLinks';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Index = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [hash]);
  return (
    <div className="site-theme relative min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <SiteLinks />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
