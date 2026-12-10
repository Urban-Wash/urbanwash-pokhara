import { createFileRoute } from '@tanstack/react-router';
import { AreasPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/areas.html')({component:AreasPage,head:()=>pageHead('Free Laundry Pickup Service Areas in Pokhara','Find free Urbanwashpokhara pickup and delivery in Rambazaar, Kajipokharai, Nayagaun, Miyapatan, Buddha Chowk, Amarsing Chowk, Ramghat and SOS Village.','/areas.html')});
