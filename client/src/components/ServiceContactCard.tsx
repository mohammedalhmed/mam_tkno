import { useMemo, useState } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { contactDetails } from '@/lib/portfolio-data';

type ServiceContactCardProps = {
  serviceTitle: string;
  accent: string;
};

export default function ServiceContactCard({ serviceTitle, accent }: ServiceContactCardProps) {
  const [name, setName] = useState('');
  const [summary, setSummary] = useState('');
  const [ready, setReady] = useState(false);

  const message = useMemo(() => [
    `مرحبًا ${contactDetails.businessName}، أريد مناقشة خدمة: ${serviceTitle}`,
    '',
    `الاسم أو الجهة: ${name.trim() || 'لم يُذكر'}`,
    'الخدمة المطلوبة: ' + serviceTitle,
    '',
    'ملخص الاحتياج:',
    summary.trim() || 'أحتاج جلسة أولية لفهم النطاق.',
  ].join('\n'), [name, serviceTitle, summary]);

  const mailto = `mailto:${contactDetails.email}?subject=${encodeURIComponent(`استفسار حول ${serviceTitle}`)}&body=${encodeURIComponent(message)}`;
  const whatsapp = `${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`;
  const canPrepare = name.trim().length > 1 && summary.trim().length > 5;

  return (
    <section id="service-contact" className="service-contact-card border border-white/14 bg-[#061935] p-6 text-white shadow-[8px_8px_0_rgba(22,213,223,.12)] sm:p-8" aria-labelledby="service-contact-title">
      <div className="grid gap-7 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
        <div>
          <span className="font-latin text-[10px] font-extrabold tracking-[.16em]" style={{ color: accent }}>START / {serviceTitle.toUpperCase()}</span>
          <h2 id="service-contact-title" className="mt-4 font-display text-3xl font-bold leading-tight text-white">أرسل نقطة البداية.</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/60">اسمك وملخص قصير يكفيان لفتح حوار أولي حول النطاق. لن تُرسل البيانات تلقائيًا؛ راجع رسالتك قبل الإرسال.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold text-white/78">
            الاسم أو الجهة
            <input value={name} onChange={(event) => { setName(event.target.value); setReady(false); }} className="mt-2 min-h-12 w-full border border-white/16 bg-white/[.06] px-4 text-sm font-normal text-white outline-none transition focus:border-[#06bed9] focus:ring-2 focus:ring-[#06bed9]/20" placeholder="مثال: متجر…" autoComplete="name" />
          </label>
          <label className="text-sm font-bold text-white/78 sm:col-span-2">
            ما الذي تريد بناءه أو تحسينه؟
            <textarea value={summary} onChange={(event) => { setSummary(event.target.value); setReady(false); }} className="mt-2 min-h-28 w-full resize-y border border-white/16 bg-white/[.06] px-4 py-3 text-sm font-normal leading-7 text-white outline-none transition focus:border-[#06bed9] focus:ring-2 focus:ring-[#06bed9]/20" placeholder="صف الهدف أو التحدي في سطرين…" />
          </label>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-6 text-white/42" role="status">{ready ? 'تم تجهيز الرسالة. اختر القناة المناسبة لإرسالها.' : 'الحقول المختصرة تساعدنا على فهم نقطة البداية.'}</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a href={canPrepare ? whatsapp : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!canPrepare} onClick={() => canPrepare && setReady(true)} className={`inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm font-extrabold transition ${canPrepare ? 'bg-[#06bed9] text-[#07154a] hover:-translate-y-0.5' : 'cursor-not-allowed bg-white/10 text-white/35'}`}><MessageCircle className="h-4 w-4" /> واتساب</a>
          <a href={canPrepare ? mailto : undefined} aria-disabled={!canPrepare} onClick={() => canPrepare && setReady(true)} className={`inline-flex min-h-11 items-center justify-center gap-2 border px-4 text-sm font-bold transition ${canPrepare ? 'border-white/22 text-white hover:border-[#06bed9] hover:text-[#06bed9]' : 'cursor-not-allowed border-white/10 text-white/35'}`}><Mail className="h-4 w-4" /> البريد</a>
        </div>
      </div>
      {!canPrepare && <p className="mt-3 flex items-center gap-2 text-xs text-[#ffb27c]" role="note"><Send className="h-3.5 w-3.5" /> اكتب الاسم وملخصًا من ستة أحرف على الأقل لتفعيل القنوات.</p>}
    </section>
  );
}
