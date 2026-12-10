export const BUSINESS = "Urbanwashpokhara";
export const PHONE = "+977 9741787410";
export const CALL = "tel:+9779741787410";
export const WHATSAPP = "https://wa.me/9779741787410";
export const areas = [
 { name: "Rambazaar", slug: "rambazaar", intro: "From everyday outfits to the blankets that make home comfortable, we make laundry day easier in Rambazaar. Leave the washing to us and enjoy fresh clothes without a trip to the laundry." },
 { name: "Kajipokharai", slug: "kajipokharai", intro: "A busy week in Kajipokharai should not mean a growing laundry pile. Choose a turnaround that fits your schedule and let our team collect, clean and return your clothes to your door." },
 { name: "Nayagaun", slug: "nayagaun", intro: "Keep your family’s clothes fresh in Nayagaun with convenient doorstep laundry. From daily wear to seasonal jackets, our fabric-conscious care gives every item the attention it deserves." },
 { name: "Miyapatan", slug: "miyapatan", intro: "Fresh shirts for work, clean outfits for the weekend: our Miyapatan pickup service helps you stay ready. Book Standard, Express or Rush care and skip the washing, drying and folding." },
 { name: "Buddha Chowk", slug: "buddha-chowk", intro: "Around Buddha Chowk, we take the detour out of dry cleaning. Have your everyday laundry and occasion wear collected from your doorstep, with clear prices before you book." },
 { name: "Amarsing Chowk", slug: "amarsing-chowk", intro: "Make more time for your day in Amarsing Chowk. Our free collection and delivery brings carefully cleaned daily wear, jackets and household laundry back to you, ready to use." },
 { name: "Ramghat", slug: "ramghat", intro: "Bring freshness back to your wardrobe in Ramghat. Whether it is a regular wash-and-fold order or a delicate garment that needs dry cleaning, we arrange convenient pickup over WhatsApp." },
 { name: "SOS Village", slug: "sos-village", intro: "Laundry care near SOS Village is just a message away. Let us take care of family laundry, bedding and special garments while you get on with what matters most." },
];
export const plans = [
 {name:"Standard",price:119,hours:48,description:"A fresh start for everyday laundry."},
 {name:"Express",price:150,hours:24,description:"Fresh tomorrow. Ready for your day."},
 {name:"Rush",price:235,hours:6,description:"For the days that just can’t wait."},
];
export const otherItems = [["Down jacket / Fiber jacket","199","per piece"],["Blanket","149","per kg"],["Footwear","299","per pair"],["Socks","24","per pair"]];
export const dryItems = [["Coat and Pant","499",""],["Shirt","99",""],["Saree","399","starts from"],["Lehenga","499","starts from"]];
export const commercialItems = [["Bedsheet (single)","20",""],["Duvet cover","29",""],["Pillow cover","19",""],["Table cover","15",""],["Chair cover","15",""],["Towel","29",""],["Light curtain","80",""],["Heavy curtain","150",""]];
export const faqs = [
 ["Is pickup and delivery really free?","Yes. Pickup and delivery are free in all eight of our listed service areas in Pokhara."],
 ["How long does laundry take?","Standard wash and fold takes 48 hours, Express takes 24 hours and Rush takes 6 hours. We confirm your pickup and order on WhatsApp."],
 ["When can I book a Rush order?","Book Rush before 2 PM Nepal time. At 2 PM or later, choose Express or schedule Rush for a future date."],
 ["How much does wash and fold cost?","Standard is Rs 119/kg, Express is Rs 150/kg and Rush is Rs 235/kg. Pickup and delivery are free."],
 ["Which areas do you serve?","We serve Rambazaar, Kajipokharai, Nayagaun, Miyapatan, Buddha Chowk, Amarsing Chowk, Ramghat and SOS Village in Pokhara."],
 ["How do I book a pickup?","Fill in your name, select a service and pickup time, then send your request through WhatsApp. Our team will confirm the arrangement."],
 ["Can I schedule my pickup?","Yes. Choose a date and a Morning (7–9 AM), Noon (11 AM–1 PM) or Evening (6–8 PM) block. Blocks that have already started today are unavailable."],
 ["Do you offer dry cleaning?","Yes. Coat and Pant is Rs 499, Shirt is Rs 99, Saree starts from Rs 399 and Lehenga starts from Rs 499. Tell us about your garments on WhatsApp."],
 ["Can you clean jackets, blankets and shoes?","Yes. Down or fiber jackets are Rs 199 per piece, blankets Rs 149/kg, footwear Rs 299 per pair and socks Rs 24 per pair."],
 ["Do you work with hotels, restaurants and salons?","Yes. We offer commercial laundry for bedding, table linen, towels and curtains. Call +977 9741787410 to negotiate bulk rates or a monthly contract."],
 ["Do I have to share my live location?","No. Location sharing is optional. You can type a nearest landmark or address instead."],
 ["Is my booking confirmed when I submit the form?","Your form opens a prepared WhatsApp message. Send that message to our team; your pickup is confirmed when we reply on WhatsApp."],
];
export function pageHead(title:string,description:string,path:string) {
 return {meta:[{title:`${title} | Urbanwashpokhara`},{name:"description",content:description},{property:"og:title",content:`${title} | Urbanwashpokhara`},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:path},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:title",content:`${title} | Urbanwashpokhara`},{name:"twitter:description",content:description}],links:[{rel:"canonical",href:path}]};
}
export function schemas(title:string,path:string,includeFaq=false) {
 const services = [...plans.map(p=>[`${p.name} Wash and Fold`,String(p.price),"per kg"]),...otherItems,...dryItems,...commercialItems];
 // TODO: Add verified street address, geo coordinates, email and openingHoursSpecification. Do not publish invented details.
 const local = {"@context":"https://schema.org","@type":"DryCleaningOrLaundry",name:BUSINESS,telephone:"+9779741787410",address:{"@type":"PostalAddress",addressLocality:"Pokhara",addressCountry:"NP"},areaServed:areas.map(a=>({"@type":"Place",name:`${a.name}, Pokhara, Nepal`})),priceRange:"Rs 15–499",hasOfferCatalog:{"@type":"OfferCatalog",name:"Laundry and dry cleaning services",itemListElement:services.map(([name,price,unit])=>({"@type":"Offer",price,priceCurrency:"NPR",description:unit,itemOffered:{"@type":"Service",name}}))}};
 return [local,{"@context":"https://schema.org","@type":"WebSite",name:BUSINESS,url:"/"},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"/"},...(path==="/"?[]:[{"@type":"ListItem",position:2,name:title,item:path}])]},...(includeFaq?[{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}]:[])];
}
