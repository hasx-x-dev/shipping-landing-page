import { createElement, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language';
import { getDocument, getFragment, publicPaths, type SourceNode } from './reference-data';
import heroImage from '@/assets/hero-BTgP6d6R.jpg';
import containersImage from '@/assets/containers-DMfqtOcr.jpg';
import seaImage from '@/assets/sea-CgxpxGfP.jpg';
import airImage from '@/assets/air-CwADkZN6.jpg';
import landImage from '@/assets/land-BGju_4kl.jpg';
import portImage from '@/assets/port-C3GHnPJk.jpg';
import warehouseImage from '@/assets/warehouse-D-D6bO2K.jpg';
import customsImage from '@/assets/customs-e3mbyTaU.jpg';

const imageAssets: Record<string, string> = {
  'hero-BTgP6d6R.jpg': heroImage,
  'containers-DMfqtOcr.jpg': containersImage,
  'sea-CgxpxGfP.jpg': seaImage,
  'air-CwADkZN6.jpg': airImage,
  'land-BGju_4kl.jpg': landImage,
  'port-C3GHnPJk.jpg': portImage,
  'warehouse-D-D6bO2K.jpg': warehouseImage,
  'customs-e3mbyTaU.jpg': customsImage,
};

function resolveImageSource(src: string): string {
  const filename = src.split('/').at(-1);
  return filename ? imageAssets[filename] ?? src : src;
}

function InternalLink({ href, children, className }: { href: string; children: ReactNode; className: string }) {
  switch (href) {
    case '/': return <Link to="/" className={className}>{children}</Link>;
    case '/about': return <Link to="/about" className={className}>{children}</Link>;
    case '/services': return <Link to="/services" className={className}>{children}</Link>;
    case '/contact': return <Link to="/contact" className={className}>{children}</Link>;
    case '/blog': return <Link to="/blog" className={className}>{children}</Link>;
    case '/privacy-policy': return <Link to="/privacy-policy" className={className}>{children}</Link>;
    default: {
      if (href.startsWith('/blog/') && publicPaths.includes(href)) return <Link to="/blog/$slug" params={{ slug: href.slice(6) }} className={className}>{children}</Link>;
      return null;
    }
  }
}

function textOf(node: SourceNode): string { return typeof node === 'string' ? node : node.children.map(textOf).join(''); }

export function ReferencePage() {
  const { language, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const page = getDocument(language, pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null | undefined>();
  const [draft, setDraft] = useState<string | null>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setMenuOpen(false); setWhatsappOpen(false); setDraft(null); }, [pathname, language]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); setWhatsappOpen(false); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = Array.from(form.querySelectorAll('input, textarea'));
    const lines = fields.flatMap(field => {
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.value.trim()) return [];
      const label = field.parentElement?.querySelector('label')?.textContent ?? field.name;
      return [`${label}: ${field.value.trim()}`];
    });
    setDraft(`https://wa.me/963997208904?text=${encodeURIComponent(lines.join('\n'))}`);
  }

  function render(node: SourceNode | undefined, key = 'root'): ReactNode {
    if (node === undefined) return null;
    if (typeof node === 'string') return node;
    const { tag, attrs } = node;
    let className = typeof attrs['className'] === 'string' ? attrs['className'] : '';
    const children = node.children.map((child, i) => render(child, `${key}.${i}`));
    if (tag === 'a') {
      const href = String(attrs['href'] ?? '');
      if (href.startsWith('/')) {
        return <InternalLink key={key} href={href} className={className}>{children}</InternalLink>;
      }
      return <a key={key} {...attrs} className={className} href={href} rel="noreferrer" target="_blank">{children}</a>;
    }
    if (tag === 'button') {
      const label = textOf(node).trim();
      const code = label === 'EN' ? 'en' : label === 'عربي' ? 'ar' : label === '中文' ? 'zh' : null;
      if (code) return <Button key={key} variant="reference" className={className} aria-pressed={language === code} onClick={() => setLanguage(code)}>{children}</Button>;
      if (attrs['aria-label'] === 'Toggle menu') return <Button key={key} variant="reference" className={className} aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</Button>;
      if (attrs['aria-label'] === 'Open WhatsApp') return <Button key={key} variant="reference" className={className} aria-label="Open WhatsApp" aria-expanded={whatsappOpen} onClick={() => setWhatsappOpen(!whatsappOpen)}>{whatsappOpen ? <X size={22} /> : <MessageCircle size={24} />}</Button>;
      return <Button key={key} variant="reference" {...attrs} className={className} type={attrs['type'] === 'submit' ? 'submit' : 'button'}>{children}</Button>;
    }
    if (tag === 'div' && node.children.length === 2) {
      const first = node.children[0];
      const second = node.children[1];
      if (first && second && typeof first !== 'string' && typeof second !== 'string' && first.tag === 'button' && second.tag === 'div' && String(second.attrs['className']).includes('overflow-hidden')) {
        const expanded = openFaq === undefined ? key.endsWith('.0') : openFaq === key;
        return <div key={key}><Button variant="reference" className={String(first.attrs['className'] ?? '')} aria-expanded={expanded} aria-controls={`faq-${key}`} onClick={() => setOpenFaq(expanded ? null : key)}>{first.children.map((child, i) => <span key={i} className={i === 1 ? `faq-chevron ${expanded ? 'faq-chevron-open' : ''}` : ''}>{render(child, `${key}.question.${i}`)}</span>)}</Button><div id={`faq-${key}`} hidden={!expanded} className={String(second.attrs['className'] ?? '')}>{second.children.map((child, i) => render(child, `${key}.answer.${i}`))}</div></div>;
      }
    }
    if (tag === 'header') {
      if (scrolled) className = className.replace('py-4', 'py-2');
      return <header key={key} className={className}>{children}{menuOpen && render(getFragment(language, 'menu'), 'menu')}</header>;
    }
    if (key === 'header.0.0' && scrolled) className = className.replace('border-transparent bg-transparent', 'border-border/60 bg-background/90 backdrop-blur-xl shadow-elegant');
    if (key === 'whatsapp.0' && !whatsappOpen) return null;
    if (tag === 'form') return <form key={key} className={className} onSubmit={submit}>{children}{draft && <div className="contact-result" role="alert"><p>{language === 'ar' ? 'لم يتم إرسال رسالتك. خدمة إرسال النموذج الأصلي غير متصلة. يمكنك إرسال التفاصيل عبر واتساب.' : language === 'zh' ? '您的消息尚未发送。原始表单服务未连接。您可以通过 WhatsApp 发送详情。' : 'Your message has not been sent. The original form delivery service is not connected. You can send your details through WhatsApp.'}</p><a href={draft} target="_blank" rel="noreferrer">{language === 'ar' ? 'إرسال التفاصيل عبر واتساب' : language === 'zh' ? '通过 WhatsApp 发送详情' : 'Send details through WhatsApp'} <MessageCircle size={16} /></a></div>}</form>;
    if (tag === 'div' && node.children.some(child => typeof child !== 'string' && child.tag === 'label') && node.children.some(child => typeof child !== 'string' && (child.tag === 'input' || child.tag === 'textarea'))) {
      return <div key={key} className={className}>{node.children.map((child, i) => {
        if (typeof child === 'string') return child;
        if (child.tag === 'label') return <label key={i} className={String(child.attrs['className'] ?? '')} htmlFor={`field-${key}`}>{child.children.map((c, j) => render(c, `${key}.${i}.${j}`))}</label>;
        if (child.tag === 'input' || child.tag === 'textarea') return createElement(child.tag, { ...child.attrs, key: i, id: `field-${key}`, name: `field-${key}` });
        return render(child, `${key}.${i}`);
      })}</div>;
    }
    if (tag === 'img') {
      const source = typeof attrs['src'] === 'string' ? attrs['src'] : '';
      const imageClassName = source.endsWith('hero-BTgP6d6R.jpg')
        ? 'hero-background-image'
        : source.endsWith('containers-DMfqtOcr.jpg') && key === 'main.1.0.0.0.0.0'
          ? 'about-feature-image'
          : '';
      return createElement(tag, {
        ...attrs,
        src: resolveImageSource(source),
        className: [className, imageClassName].filter(Boolean).join(' '),
        key,
        loading: attrs['loading'] === 'eager' ? 'eager' : 'lazy',
      });
    }
    if (tag === 'div' && key === 'main.1.0.0.0.0') {
      className = `${className} about-feature-frame`;
    }
    if (tag === 'input' || tag === 'br') return createElement(tag, { ...attrs, className, key });
    return createElement(tag, { ...attrs, className, key }, ...children);
  }

  if (!page) return <section className="container-x pt-40"><h1>Page not found</h1><Link to="/">Home</Link></section>;
  return <div className="reference-page" dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language}>{render(page.header, 'header')}{render(page.main, 'main')}{render(page.footer, 'footer')}{render(getFragment(language, 'whatsapp'), 'whatsapp')}</div>;
}