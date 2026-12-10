import { createFileRoute } from '@tanstack/react-router';
import { BookPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/book.html')({component:BookPage,head:()=>pageHead('Book Free Laundry Pickup','Book laundry pickup in Pokhara on WhatsApp. Choose Standard, Express or Rush with live Nepal-time scheduling and free delivery.','/book.html')});
