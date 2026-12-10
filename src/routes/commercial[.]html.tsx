import { createFileRoute } from '@tanstack/react-router';
import { CommercialPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/commercial.html')({component:CommercialPage,head:()=>pageHead('Commercial Laundry for Hotels, Restaurants & Salons','Fresh commercial linen in Pokhara: bedsheets Rs 20, towels Rs 29 and more. Call Urbanwashpokhara for bulk rates and monthly contracts.','/commercial.html')});
