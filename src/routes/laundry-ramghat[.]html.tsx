import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-ramghat.html')({component:()=> <AreaPage slug="ramghat"/>,head:()=>pageHead('Laundry & Dry Cleaning in Ramghat, Pokhara','Free laundry pickup and delivery in Ramghat, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-ramghat.html')});
