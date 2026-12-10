import { createFileRoute } from '@tanstack/react-router';
import { FAQPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/faq.html')({component:FAQPage,head:()=>pageHead('Laundry & Pickup Frequently Asked Questions','Answers about laundry pricing, the 2 PM Nepal-time Rush cutoff, free pickup, dry cleaning and commercial laundry in Pokhara.','/faq.html')});
