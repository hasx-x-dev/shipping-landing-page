import { describe, expect, it } from 'vitest';
import { getDocument, getFragment, publicPaths, type SourceNode } from '@/components/shipping/reference-data';

function hrefs(node: SourceNode): string[] {
  if (typeof node === 'string') return [];
  const href = node.attrs['href'];
  return [...(typeof href === 'string' ? [href] : []), ...node.children.flatMap(hrefs)];
}

function textContent(node: SourceNode): string {
  return typeof node === 'string' ? node : node.children.map(textContent).join('');
}

describe('Public reconstruction exclusions', () => {
  const allLinks = (['en', 'ar', 'zh'] as const).flatMap(language =>
    publicPaths.flatMap(path => {
      const page = getDocument(language, path);
      if (!page) throw new Error(`Missing ${language} ${path}`);
      return [
        page.header,
        page.main,
        page.footer,
        getFragment(language, 'menu'),
        getFragment(language, 'whatsapp'),
      ].flatMap(node => (node ? hrefs(node) : []));
    }),
  );

  it('excludes admin dashboard and authentication access', () => {
    expect(allLinks.some(href => /\/(admin|auth|dashboard)(\/|$)/.test(href))).toBe(false);
    expect(publicPaths).not.toContain('/auth');
    expect(publicPaths).not.toContain('/admin');
  });

  it('excludes offers and promotions', () => {
    expect(allLinks.some(href => /\/(offers|promotions)(\/|$)/.test(href))).toBe(false);
    expect(publicPaths).not.toContain('/offers');
  });

  it('excludes advertisements', () => {
    expect(allLinks.some(href => /\/(advertisements|ads)(\/|$)/.test(href))).toBe(false);
    expect(publicPaths).not.toContain('/advertisements');
  });

  it('removes the translated homepage hero eyebrow while preserving the heading', () => {
    const labels = [
      ['ar', 'استيراد إلى سوريا — جو · بحر · بر', 'شريكك الموثوق لاستيراد'],
      ['en', 'Importing to Syria — Air · Sea · Land', 'Your Trusted Partner for Importing'],
      ['zh', '进口至叙利亚 — 空运 · 海运 · 陆运', '您可信赖的叙利亚进口合作伙伴'],
    ] as const;

    for (const [language, removedLabel, retainedHeading] of labels) {
      const page = getDocument(language, '/');
      if (!page) throw new Error(`Missing ${language} home page`);
      const mainText = textContent(page.main);
      expect(mainText).not.toContain(removedLabel);
      expect(mainText).toContain(retainedHeading);
    }
  });
});
