import { useLanguage } from '@/i18n/Language';
import { ArrowRight, PencilLine, Palette, Send } from 'lucide-react';
const About = () => {
  const { t } = useLanguage();
  const steps = [{ icon: PencilLine, title: 'Create Form', text: 'Intuitive drag and drop interface to create forms in minutes without any coding.' }, { icon: Palette, title: 'Make it yours', text: 'Change colors, fonts, and styles to match your brand with our design customization tools.' }, { icon: Send, title: 'Share Form', text: 'Invite team members to edit forms together with role-based permissions.' }];
  return <section id="about" className="border-y border-border py-16 bg-card/50"><div className="container mx-auto px-6"><p className="text-primary font-semibold text-xs mb-2">{t('About FormFlow')}</p><h2 className="text-3xl font-bold mb-10">{t('Everything starts with an idea')}</h2><div className="grid md:grid-cols-3 gap-10">{steps.map((step, i) => <div key={step.title} className="relative"><div className="flex items-center gap-3 mb-5"><span className="text-primary font-bold text-sm">0{i + 1}</span><step.icon className="w-6 h-6 text-primary" />{i < 2 && <ArrowRight className="hidden md:block ms-auto w-5 h-5 text-muted-foreground rtl:rotate-180" />}</div><h3 className="text-xl font-bold mb-3">{t(step.title)}</h3><p className="text-sm leading-relaxed text-muted-foreground max-w-xs">{t(step.text)}</p></div>)}</div></div></section>;
};
export default About;
