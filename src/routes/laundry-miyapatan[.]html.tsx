import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-miyapatan.html')({component:()=> <AreaPage slug="miyapatan"/>,head:()=>pageHead('Laundry & Dry Cleaning in Miyapatan, Pokhara','Free laundry pickup and delivery in Miyapatan, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-miyapatan.html')});
