import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/')({component:HomePage,head:()=>pageHead('Free Pick Up & Delivery in Pokhara','Laundry and dry cleaning in Pokhara from Rs 119/kg. Free pickup and delivery. Standard 48 hrs, Express 24 hrs, Rush 6 hrs.','/')});
