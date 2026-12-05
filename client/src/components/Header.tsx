import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpLeft, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation } from 'wouter';
import BrandMark from '@/components/BrandMark';
import { useTheme } from '@/contexts/ThemeContext';

const navItems = [
  { label: 'البداية', href: '/#home', id: 'home' },
  { label: 'الهوية', href: '/identity', id: 'identity' },
  { label: 'الخدمات', href: '/#services', id: 'services' },
  { label: 'أنواع المواقع', href: '/#website-types', id: 'website-types' },
  { label: 'الأعمال', href: '/#projects', id: 'projects' },
  { label: 'المنهجية', href: '/#skills', id: 'skills' },
  { label: 'الأسئلة', href: '/#faq', id: 'faq' },
];

const serviceGroups = [
  { code: '01 / TECHNOLOGY', title: 'البرمجة والحلول التقنية', description: 'مواقع، متاجر، تطبيقات وأنظمة تُبنى حول هدف تجاري واضح.', href: '/services/technology' },
  { code: '02 / DESIGN', title: 'الجرافيكس والتصميم', description: 'هويات وواجهات ومحتوى بصري يصنع حضورًا متسقًا للعلامة.', href: '/services/design' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const servicesRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const scrollFrame = useRef<number | null>(null);

  useEffect(() => {
    const routeSection = location === '/identity'
      ? 'identity'
      : location.startsWith('/services/')
        ? 'services'
        : location.startsWith('/case-studies/')
          ? 'projects'
          : null;

    const handleScroll = () => {
      if (scrollFrame.current) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY.current;
        setScrolled(currentScrollY > 24);
        if (currentScrollY < 80 || delta < -6) setIsHeaderVisible(true);
        else if (delta > 8 && !isOpen) setIsHeaderVisible(false);
        lastScrollY.current = currentScrollY;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? Math.min((currentScrollY / scrollableHeight) * 100, 100) : 0);

        const current = navItems.find((item) => {
          const element = document.getElementById(item.id);
          if (!element) return false;
          const rect = element.getBoundingClientRect();
          return rect.top <= 160 && rect.bottom >= 160;
        });
        if (routeSection) setActiveSection(routeSection);
        else if (current) setActiveSection(current.id);
        scrollFrame.current = null;
      });
    };

    if (routeSection) setActiveSection(routeSection);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollFrame.current) window.cancelAnimationFrame(scrollFrame.current);
      scrollFrame.current = null;
    };
  }, [isOpen, location]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (isServicesOpen) setIsServicesOpen(false);
      if (isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (isServicesOpen && servicesRef.current && !servicesRef.current.contains(event.target as Node)) setIsServicesOpen(false);
    };
    document.body.style.overflow = isOpen ? 'hidden' : '';
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [isOpen, isServicesOpen]);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">تخطي إلى المحتوى</a>
      <header className={`site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[transform,opacity] duration-300 ease-out sm:px-5 sm:pt-4 ${isHeaderVisible ? 'translate-y-0 opacity-100' : '-translate-y-[calc(100%+1rem)] pointer-events-none opacity-0'}`} data-scrolled={scrolled}>
        <div className={`mx-auto max-w-7xl border transition-[background-color,border-color,box-shadow] duration-200 ${scrolled ? 'border-white/20 bg-[#07154a]/98 shadow-[0_14px_42px_rgba(0,7,30,.34)] backdrop-blur-xl' : 'border-white/12 bg-[#07154a]/94 backdrop-blur-md'}`}>
          <div className="relative flex min-h-[3.9rem] items-center gap-3 px-3 sm:min-h-[4.1rem] sm:px-5">
            <a href="/#home" className="group flex min-w-0 flex-1 items-center gap-3 lg:flex-none" aria-label="العودة إلى بداية موقع MAM_Tkno">
              <BrandMark size="sm" eager />
              <span className="min-w-0"><strong className="block truncate font-display text-base font-bold tracking-[-.035em] text-white sm:text-lg">MAM_Tkno التقنية</strong><span className="font-latin mt-1 block text-[8px] font-extrabold tracking-[.13em] text-[#dce5f0]/70">PRODUCTS · DESIGN · SYSTEMS</span></span>
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                if (item.id === 'services') {
                  return (
                    <div ref={servicesRef} key={item.id} className="relative">
                      <button type="button" className={`relative flex min-h-11 items-center gap-1.5 px-3 text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-white/62 hover:text-white'}`} aria-expanded={isServicesOpen} aria-controls="services-navigation" onClick={() => setIsServicesOpen((value) => !value)}>
                        {item.label}<ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                        {isActive && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[#06bed9]" />}
                      </button>
                      {isServicesOpen && <div id="services-navigation" className="absolute right-1/2 top-[calc(100%+1rem)] w-[min(42rem,calc(100vw-2rem))] translate-x-1/2 border border-white/14 bg-[#0a2050] p-3 shadow-[0_24px_70px_rgba(0,7,30,.4)]">
                        <div className="grid gap-2 sm:grid-cols-2">{serviceGroups.map((group) => <a key={group.code} href={group.href} className="focus-card border border-white/12 bg-white/[.055] p-5" onClick={() => setIsServicesOpen(false)}><span className="text-xs font-bold text-[#dce5f0]">{group.code}</span><strong className="mt-3 block font-display text-lg font-bold text-white">{group.title}</strong><span className="mt-2 block text-sm leading-7 text-white/64">{group.description}</span><span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#06bed9]">استكشف الخدمات <ArrowUpLeft className="h-4 w-4" /></span></a>)}</div>
                        <a href="/#contact" className="mt-3 flex min-h-12 items-center justify-between bg-[#06bed9] px-4 text-sm font-bold text-[#07154a]" onClick={() => setIsServicesOpen(false)}>ابدأ طلب مشروعك<ArrowUpLeft className="h-4 w-4 text-[#07154a]" aria-hidden="true" /></a>
                      </div>}
                    </div>
                  );
                }
                return <a key={item.id} href={item.href} aria-current={isActive ? 'page' : undefined} className={`relative flex min-h-11 items-center px-3 text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-white/62 hover:text-white'}`}>{item.label}{isActive && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[#06bed9]" />}</a>;
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button type="button" className="theme-toggle theme-toggle-desktop" onClick={toggleTheme} aria-label={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'} title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}>{theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}<span className="sr-only">{theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}</span></button>
              <a href="/#contact" className="hidden min-h-11 items-center gap-2 rounded-[.8rem] bg-[#06bed9] px-4 text-sm font-bold text-[#07154a] shadow-[3px_3px_0_#0758b5] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex">اطلب عرضًا<ArrowUpLeft className="h-4 w-4" aria-hidden="true" /></a>
              <button ref={menuButtonRef} type="button" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[.8rem] border border-white/16 bg-white/10 text-white" aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen((value) => !value)}>{isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
            </div>
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/8" aria-hidden="true"><span className="block h-full bg-[#06bed9] transition-transform duration-150" style={{ transform: `scaleX(${scrollProgress / 100})`, transformOrigin: 'right center' }} /></span>
          </div>
        </div>
      </header>

      {isOpen && <div id="mobile-navigation" className="mobile-navigation fixed inset-0 z-40 pt-[5.8rem] lg:hidden" role="dialog" aria-modal="true" aria-label="قائمة التنقل الجوالة">
        <button type="button" className="absolute inset-0 bg-[#020817]/72 backdrop-blur-sm" onClick={closeMobileMenu} aria-label="إغلاق القائمة" />
        <nav className="mobile-navigation__panel relative ml-auto flex h-full w-[min(92vw,30rem)] flex-col overflow-y-auto border-l border-white/12 bg-[#071a43] p-5 shadow-[-24px_0_70px_rgba(0,7,30,.42)]" aria-label="قائمة الجوال">
          <div className="mobile-navigation__header flex items-start justify-between gap-4 border-b border-white/12 pb-5"><div><span className="text-xs font-bold text-[#dce5f0]">MAM_TKNO / NAVIGATION</span><p className="mt-2 font-display text-2xl font-bold text-white">أين تريد أن نبدأ؟</p></div><button type="button" className="mobile-navigation__close flex h-10 w-10 shrink-0 items-center justify-center border border-white/16 bg-white/[.07] text-white" onClick={closeMobileMenu} aria-label="إغلاق القائمة"><X className="h-5 w-5" /></button></div>
          <div className="mt-4 space-y-1">{navItems.map((item, index) => <a key={item.id} href={item.href} aria-current={activeSection === item.id ? 'page' : undefined} className={`flex min-h-14 items-center justify-between border-b border-white/10 px-2 text-base font-bold ${activeSection === item.id ? 'text-white' : 'text-white/62'}`} onClick={closeMobileMenu}><span>{item.label}</span><span className="font-latin text-[10px] font-extrabold text-[#dce5f0]">0{index + 1}</span></a>)}</div>
          <button type="button" className="theme-toggle theme-toggle-mobile mt-5 w-full justify-between px-4" onClick={toggleTheme} aria-label={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}><span className="flex items-center gap-3">{theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}<span>{theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}</span></span></button>
          <div className="mt-6 grid gap-2">{serviceGroups.map((group) => <a key={group.code} href={group.href} className="border border-white/12 bg-white/[.055] p-4" onClick={closeMobileMenu}><span className="text-xs font-bold text-[#dce5f0]">{group.code}</span><strong className="mt-2 block font-display text-base text-white">{group.title}</strong></a>)}</div>
          <a href="/#contact" className="mt-auto flex min-h-14 items-center justify-between bg-[#06bed9] px-4 font-bold text-[#07154a]" onClick={closeMobileMenu}>ابدأ طلبك<ArrowUpLeft className="h-5 w-5 text-[#07154a]" /></a>
        </nav>
      </div>}

      {scrolled && <button type="button" onClick={scrollToTop} className="scroll-top-button fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center border border-[#06bed9]/50 bg-[#07154a]/92 text-[#06bed9] shadow-[0_10px_30px_rgba(0,7,30,.32)] backdrop-blur-md transition hover:-translate-y-1 hover:bg-[#06bed9] hover:text-[#07154a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06bed9]" aria-label="العودة إلى أعلى الصفحة" title="العودة إلى أعلى الصفحة"><ArrowUp className="h-4 w-4" /></button>}
    </>
  );
}
