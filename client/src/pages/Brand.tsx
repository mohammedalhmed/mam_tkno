import { useEffect } from 'react';
import { ArrowUpLeft, Check, Palette, PenTool, Ruler, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { setJsonLd, setPageMetadata, SITE_URL, BRAND_IMAGE } from '@/lib/seo';

const services = [
  { code: '01 / BUILD', title: 'تصميم وتطوير المواقع', text: 'واجهات عربية متجاوبة، بنية واضحة، ومسارات استخدام تقود الزائر إلى الإجراء المناسب.', icon: Ruler, accent: '#06bed9' },
  { code: '02 / SALLA', title: 'ثيمات متاجر سلة', text: 'تطوير ثيمات قابلة للصيانة من GitHub إلى منصة سلة، مع عناية بالتجربة والأداء وRTL.', icon: Sparkles, accent: '#0758b5' },
  { code: '03 / IDENTITY', title: 'الهوية والواجهات', text: 'نظام بصري منظم يربط الشعار واللون والخط بالواجهة والمحتوى ونقاط التواصل.', icon: Palette, accent: '#ff7a14' },
  { code: '04 / DIRECTION', title: 'تحديد النطاق', text: 'نحوّل الفكرة إلى brief واضح يحدد نوع الموقع وصفحاته وإضافاته قبل دراسة التكلفة.', icon: PenTool, accent: '#06bed9' },
];

export default function Brand() {
  useEffect(() => {
    const title = 'الهوية والخدمات | MAM_Tkno';
    const description = 'تعرف على هوية MAM_Tkno الرسمية وخدمات الاستوديو العربي في تصميم المواقع وثيمات متاجر سلة والواجهات والهوية البصرية.';
    setPageMetadata({ title, description, canonicalPath: '/identity', image: BRAND_IMAGE });
    setJsonLd('brand-page-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: title,
      description,
      url: `${SITE_URL}/identity`,
      image: BRAND_IMAGE,
      mainEntity: { '@type': 'Organization', name: 'MAM_Tkno', url: SITE_URL, description },
    });
    return () => setJsonLd('brand-page-jsonld', null);
  }, []);

  return (
    <div className="site-shell">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <section className="relative overflow-hidden bg-[#07154a] pb-20 pt-36 text-white md:pb-28 md:pt-48">
          <img src="/manus-storage/public/MAM-Tkno_Desktop_Wallpaper_FullHD_1920x1080_de67406a_3ec6d2cb.webp" alt="خلفية الهوية الرقمية لـ MAM_Tkno" loading="lazy" decoding="async" width="1920" height="1080" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" aria-hidden="true" />
          <div className="canva-page-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="container relative grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <div>
              <p className="canva-chip inline-flex">MAM_TKNO / BRAND SYSTEM R02</p>
              <div className="mt-8 w-fit border border-white/15 bg-white p-3 shadow-[7px_7px_0_#ff7a14]"><img src="/manus-storage/MAM_Horizontal_980b7971.svg" alt="شعار MAM-Tkno الأفقي" className="h-auto w-[min(20rem,76vw)]" /></div>
              <p className="mt-8 max-w-sm border-r-2 border-[#06bed9] pr-4 text-sm leading-8 text-white/62">هوية تقنية عربية تبدأ من وضوح الفكرة، ثم تمنحها نظامًا بصريًا وتجربة قابلة للتنفيذ.</p>
            </div>
            <div>
              <span className="font-latin text-[10px] font-extrabold tracking-[.16em] text-[#06bed9]">ABOUT / MAM_TKNO</span>
              <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,8vw,7.5rem)] font-[750] leading-[1.02] tracking-[-.055em]">نبني حضورًا رقميًا يمكن فهمه وتطويره.</h1>
              <p className="mt-7 max-w-2xl text-lg leading-9 text-white/68 sm:text-xl">MAM_Tkno استوديو عربي لتصميم وتطوير المواقع وثيمات متاجر سلة. نرتب القرار قبل التنفيذ، ونبني واجهات تحترم نشاطك وسلوك عميلك.</p>
              <a href="/#website-types" className="lime-button mt-8">ابدأ بتحديد نوع موقعك <ArrowUpLeft className="h-5 w-5" /></a>
            </div>
          </div>
        </section>

        <section className="surface-ink section-pad text-white" aria-labelledby="brand-services-title">
          <div className="container">
            <header className="grid gap-6 border-b border-white/14 pb-9 lg:grid-cols-[.55fr_1fr] lg:items-end"><p className="section-number">SERVICES / 04 PATHS</p><div><h2 id="brand-services-title" className="font-display text-[clamp(2.4rem,5vw,4.8rem)] font-[750] leading-[1.05] tracking-[-.05em]">الخدمة تبدأ من القرار الصحيح.</h2><p className="mt-4 max-w-2xl text-base leading-8 text-white/62">أربع نقاط دخول مترابطة؛ يمكنك البدء من الفكرة أو الهوية أو المتجر أو تجربة تحتاج إلى تحسين.</p></div></header>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {services.map(({ code, title, text, icon: Icon, accent }) => <article key={code} className="group border border-white/14 bg-white/[.045] p-6 transition-transform duration-200 hover:-translate-y-1 hover:bg-white/[.08] sm:p-8"><div className="flex items-center justify-between"><span className="font-latin text-[10px] font-extrabold tracking-[.15em]" style={{ color: accent }}>{code}</span><Icon className="h-5 w-5" style={{ color: accent }} aria-hidden="true" /></div><h3 className="mt-10 font-display text-2xl font-bold text-white sm:text-3xl">{title}</h3><p className="mt-4 max-w-xl text-sm leading-8 text-white/62">{text}</p><span className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-[#06bed9]">نحو نطاق أوضح <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /></span></article>)}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#0b2459] py-16 text-white md:py-24" aria-labelledby="brand-language-title">
          <div className="container grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center"><div><p className="section-number">SYSTEM / VISUAL LANGUAGE</p><h2 id="brand-language-title" className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">ألوان واضحة. خط عربي. نظام قابل للاستخدام.</h2><p className="mt-5 max-w-md text-sm leading-8 text-white/62">الهوية ليست زخرفة؛ هي قواعد تساعد كل صفحة وثيم ومتجر على أن يتحدث بصوت واحد.</p></div><div className="grid gap-3 sm:grid-cols-2"><div className="border border-white/14 bg-[#07154a] p-5"><span className="font-latin text-[10px] font-bold text-[#06bed9]">COLOR / 01</span><div className="mt-4 flex gap-2"><span className="h-12 w-12 bg-[#07154a] ring-1 ring-white/20" title="#07154A" /><span className="h-12 w-12 bg-[#0758b5]" title="#0758B5" /><span className="h-12 w-12 bg-[#06bed9]" title="#06BED9" /><span className="h-12 w-12 bg-[#ff7a14]" title="#FF7A14" /></div><p className="mt-4 text-sm leading-7 text-white/62">كحلي يثبت النظام، سماوي للحركة، وبرتقالي للتأكيد.</p></div><div className="border border-white/14 bg-[#07154a] p-5"><span className="font-latin text-[10px] font-bold text-[#06bed9]">TYPE / 02</span><p className="mt-4 font-display text-3xl font-bold">Almarai</p><p className="mt-3 text-sm leading-7 text-white/62">أوزان متدرجة للقراءة العربية، من النص الهادئ إلى النداء الواضح.</p></div></div></div>
        </section>

        <section className="surface-ink section-pad text-white" aria-labelledby="brand-start-title"><div className="container flex flex-col gap-7 border border-[#06bed9]/30 bg-[#061935] p-7 shadow-[8px_8px_0_rgba(22,213,223,.12)] sm:p-10 md:flex-row md:items-center md:justify-between"><div><p className="section-number">NEXT / START A PROJECT</p><h2 id="brand-start-title" className="mt-3 font-display text-3xl font-bold sm:text-4xl">هل لديك فكرة تحتاج إلى ترتيب؟</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/58">استخدم الباني التفاعلي أو اذهب مباشرة إلى المسار الأقرب لاحتياجك.</p></div><div className="flex flex-col gap-3 sm:flex-row"><a href="/#website-types" className="lime-button">ابنِ brief المشروع <ArrowUpLeft className="h-4 w-4" /></a><a href="/services/technology" className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/20 px-5 text-sm font-bold text-white transition hover:border-[#06bed9] hover:text-[#06bed9]">استكشف الخدمات <Check className="h-4 w-4" /></a></div></div></section>
      </main>
      <Footer />
    </div>
  );
}
