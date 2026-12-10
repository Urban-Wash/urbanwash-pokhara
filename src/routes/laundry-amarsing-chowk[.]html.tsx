import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-amarsing-chowk.html')({component:()=> <AreaPage slug="amarsing-chowk"/>,head:()=>pageHead('Laundry & Dry Cleaning in Amarsing Chowk, Pokhara','Free laundry pickup and delivery in Amarsing Chowk, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-amarsing-chowk.html')});
