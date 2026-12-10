import { createFileRoute } from '@tanstack/react-router';
import { AreaPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/laundry-sos-village.html')({component:()=> <AreaPage slug="sos-village"/>,head:()=>pageHead('Laundry & Dry Cleaning in SOS Village, Pokhara','Free laundry pickup and delivery in SOS Village, Pokhara. Wash and fold from Rs 119/kg. Book Standard, Express or 6-hour Rush on WhatsApp.','/laundry-sos-village.html')});
