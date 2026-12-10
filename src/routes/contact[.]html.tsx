import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/site/pages';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/contact.html')({component:ContactPage,head:()=>pageHead('Contact Urbanwashpokhara in Pokhara','Call or WhatsApp +977 9741787410 for laundry pickup, dry cleaning and commercial laundry in Pokhara. Free pickup across eight service areas.','/contact.html')});
