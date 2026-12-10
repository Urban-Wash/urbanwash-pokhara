import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-kajipokharai.html')({component:()=> <AreaPage slug="kajipokharai"/>,head:()=>pageHead('Laundry & Dry Cleaning in Kajipokharai, Pokhara','Free laundry pickup and delivery in Kajipokharai, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-kajipokharai.html')});
