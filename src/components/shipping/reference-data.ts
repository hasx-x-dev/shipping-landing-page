import reference from '@/data/shipping-reference.json';
import type { Language } from './language';

export type SourceNode = string | { tag: string; attrs: Record<string, string | boolean | number>; children: SourceNode[] };
export interface ReferenceDocument { header: SourceNode; main: SourceNode; footer: SourceNode; title: string; description: string }
type LanguagePages = Record<string, ReferenceDocument | SourceNode>;
const data = reference as unknown as Record<Language, LanguagePages>;
export const publicPaths = ['/', '/about', '/services', '/contact', '/blog', '/privacy-policy', '/blog/sea-freight-to-syria-guide', '/blog/air-freight-when-it-makes-sense', '/blog/land-transport-routes', '/blog/customs-clearance-essentials', '/blog/documentation-checklist', '/blog/fcl-vs-lcl', '/blog/delivery-across-syrian-governorates', '/blog/warehousing-and-storage', '/blog/cargo-insurance-basics'];
export function getDocument(language: Language, path: string): ReferenceDocument | undefined {
  const value = data[language][path];
  if (value && typeof value === 'object' && 'main' in value) return value;
  return undefined;
}
export function getFragment(language: Language, key: 'menu' | 'whatsapp'): SourceNode | undefined {
  const value = data[language][key];
  if (value && (typeof value === 'string' || !('main' in value))) return value;
  return undefined;
}
export function pageHead(path: string) {
  const page = getDocument('en', path);
  const title = `${page?.title ?? 'Page unavailable'} | Shipping Services`;
  const description = page?.description ?? 'Specialist freight forwarding and import services into Syria.';
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}