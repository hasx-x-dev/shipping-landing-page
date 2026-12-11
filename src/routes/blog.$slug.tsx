import { createFileRoute, notFound } from '@tanstack/react-router';
import { ReferencePage } from '@/components/shipping/reference-page';
import { pageHead, publicPaths } from '@/components/shipping/reference-data';
export const Route = createFileRoute('/blog/$slug')({
  beforeLoad: ({ params }) => { if (!publicPaths.includes(`/blog/${params.slug}`)) throw notFound(); },
  head: ({ params }) => pageHead(`/blog/${params.slug}`),
  component: ReferencePage,
});