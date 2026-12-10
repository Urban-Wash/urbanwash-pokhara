import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-nayagaun.html')({component:()=> <AreaPage slug="nayagaun"/>,head:()=>pageHead('Laundry & Dry Cleaning in Nayagaun, Pokhara','Free laundry pickup and delivery in Nayagaun, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-nayagaun.html')});
