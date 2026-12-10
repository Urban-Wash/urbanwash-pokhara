import { createFileRoute } from '@tanstack/react-router';
import { PricingPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/pricing.html')({component:PricingPage,head:()=>pageHead('Laundry & Dry Cleaning Prices','All Urbanwashpokhara laundry prices in Rs: wash and fold from Rs 119/kg, dry cleaning, jackets, blankets and commercial linen.','/pricing.html')});
