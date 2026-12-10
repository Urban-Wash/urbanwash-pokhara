import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-buddha-chowk.html')({component:()=> <AreaPage slug="buddha-chowk"/>,head:()=>pageHead('Laundry & Dry Cleaning in Buddha Chowk, Pokhara','Free laundry pickup and delivery in Buddha Chowk, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-buddha-chowk.html')});
