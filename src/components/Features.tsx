import { useLanguage } from '@/i18n/Language';
import { MousePointer2, Type, Upload, Users, SlidersHorizontal, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import designAsset from '@/assets/forms-design.png.asset.json';

const Features = () => {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const items = [
    { icon: MousePointer2, title: 'Drag & Drop Builder', description: 'Intuitive drag and drop interface to create forms in minutes without any coding.' },
    { icon: Type, title: 'Advanced Field Types', description: 'Text, email, number, textarea, checkboxes, date pickers, file uploads, dropdowns, and more.' },
    { icon: Upload, title: 'Save & Export', description: 'Save your forms to the cloud and access them from anywhere, anytime.' },
    { icon: Users, title: 'Team Collaboration', description: 'Invite team members to edit forms together with role-based permissions.' },
  ];
  return <section id="features" className="py-16 sm:py-20">
    <div className="container mx-auto px-6">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-primary text-xs font-semibold mb-2">{t('One place for every idea.')}</p><h2 className="text-3xl font-bold">{t('Powerful Features')}</h2><p className="text-muted-foreground text-sm mt-3">{t('Everything you need to create, customize, and manage beautiful forms.')}</p></div><Sparkles className="hidden sm:block w-8 h-8 text-accent" /></div>
      <div className="grid md:grid-cols-3 gap-5 mb-5">
        <article className="site-tile site-lavender relative rounded-lg overflow-hidden md:col-span-2 min-h-[290px]">
          <img src={designAsset.url} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-75" />
          <div className="relative p-7 max-w-[260px]"><SlidersHorizontal className="w-7 h-7 text-accent mb-5" /><h3 className="text-2xl font-bold mb-3">{t('Custom Design')}</h3><p className="text-sm leading-relaxed">{t('Change colors, fonts, and styles to match your brand with our design customization tools.')}</p></div>
        </article>
        <article className="site-tile site-pink rounded-lg p-7 flex flex-col justify-between min-h-[290px]"><Sparkles className="w-10 h-10" /><div><h3 className="text-2xl font-bold mb-3">{t('Your form, your style')}</h3><p className="text-sm leading-relaxed opacity-90">{t('Animations')} · {t('Background Media')} · {t('Custom Design')}</p></div><div className="flex gap-2 mt-5" aria-hidden="true"><span className="w-9 h-2 bg-primary-foreground/60 rounded-full" /><span className="w-5 h-2 bg-primary-foreground/30 rounded-full" /><span className="w-5 h-2 bg-primary-foreground/30 rounded-full" /></div></article>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{items.map((item, i) => <motion.article key={item.title} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="site-tile rounded-lg bg-card border border-border p-6"><div className="flex items-center justify-between mb-6"><item.icon className="w-6 h-6 text-primary" /><span className="text-xs text-muted-foreground">0{i + 1}</span></div><h3 className="text-base font-bold mb-3">{t(item.title)}</h3><p className="text-sm text-muted-foreground leading-relaxed">{t(item.description)}</p></motion.article>)}</div>
    </div>
  </section>;
};
export default Features;
