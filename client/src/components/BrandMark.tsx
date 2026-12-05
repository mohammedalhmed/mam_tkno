type BrandMarkProps = {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  eager?: boolean;
  onDark?: boolean;
};

const sizeClasses = {
  sm: 'h-12 w-12',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
};

export default function BrandMark({ size = 'md', className = '', eager = false, onDark = false }: BrandMarkProps) {
  return (
    <span className={`group/mark relative isolate block shrink-0 ${sizeClasses[size]} ${className}`} aria-hidden="true">
      <span
        className={`absolute -inset-1.5 rounded-full border transition-transform duration-200 group-hover/mark:scale-105 ${
          onDark ? 'border-[#06BED9]/60 bg-[#06BED9]/10 shadow-[0_0_0_4px_rgba(6,190,217,.06)]' : 'border-[#0758B5]/25 bg-[#06BED9]/12 shadow-[0_0_0_4px_rgba(6,190,217,.08)]'
        }`}
      />
      <img
        src="/manus-storage/public/MAM_Original_e1dac4af_7c48a069.webp"
        alt="شعار MAM-Tkno لخدمات الجرافيكس والبرمجة"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width="1080"
        height="1080"
        className="relative h-full w-full rounded-full bg-white object-cover p-[2px] shadow-[0_8px_24px_rgba(7,21,74,.28)] transition-transform duration-200 group-hover/mark:-rotate-2"
      />
      <span className="absolute -bottom-0.5 -left-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#FF7A14] shadow-[0_0_0_2px_rgba(7,21,74,.12)]" />
    </span>
  );
}
