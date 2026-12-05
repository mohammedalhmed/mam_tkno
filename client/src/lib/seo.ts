export const SITE_URL = 'https://mahmoudfolio-izrbytxa.manus.space';
export const BRAND_IMAGE = `${SITE_URL}/manus-storage/public/MAM_Original_e1dac4af_7c48a069.webp`;

export type PageMetadata = {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  image?: string;
};

export const HOME_METADATA: PageMetadata = {
  title: 'MAM_Tkno | تصميم وتطوير المواقع وثيمات سلة وباني brief',
  description: 'MAM_Tkno استوديو عربي لتصميم وتطوير المواقع وثيمات متاجر سلة، يساعدك على اختيار نوع الموقع وصفحاته وإضافاته قبل دراسة النطاق والتكلفة.',
  canonicalPath: '/',
  ogType: 'website',
  image: BRAND_IMAGE,
};

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export function setPageMetadata(metadata: PageMetadata) {
  document.title = metadata.title;
  const canonicalUrl = `${SITE_URL}${metadata.canonicalPath}`;
  upsertMeta('name', 'description', metadata.description);
  upsertMeta('property', 'og:title', metadata.title);
  upsertMeta('property', 'og:description', metadata.description);
  upsertMeta('property', 'og:type', metadata.ogType ?? 'website');
  upsertMeta('property', 'og:url', canonicalUrl);
  if (metadata.image) {
    upsertMeta('property', 'og:image', metadata.image);
    upsertMeta('property', 'og:image:alt', metadata.image === BRAND_IMAGE ? 'شعار MAM_Tkno — استوديو تصميم وتطوير المواقع وثيمات سلة' : metadata.title);
  }
  upsertMeta('name', 'twitter:title', metadata.title);
  upsertMeta('name', 'twitter:description', metadata.description);
  if (metadata.image) {
    upsertMeta('name', 'twitter:image', metadata.image);
    upsertMeta('name', 'twitter:image:alt', metadata.image === BRAND_IMAGE ? 'شعار MAM_Tkno — استوديو تصميم وتطوير المواقع وثيمات سلة' : metadata.title);
  }

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
}

export function setJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id);
  existing?.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
