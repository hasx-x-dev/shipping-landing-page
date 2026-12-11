import { createFileRoute } from '@tanstack/react-router';
import { ReferencePage } from '@/components/shipping/reference-page';
import { pageHead } from '@/components/shipping/reference-data';
export const Route = createFileRoute('/privacy-policy')({ head: () => pageHead('/privacy-policy'), component: ReferencePage });