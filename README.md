# Urbanwash Pokhara

Build a high-converting, mobile-first, multipage website for a laundry and dry cleaning business called Urbanwashpokhara, based in Pokhara, Nepal. Use a fresh palette (deep blue, white, bright aqua accent) and a clean sans-serif font. Use plain HTML, CSS, and JS with no frameworks, and share one style.css, one script.js, and the same header and footer across all pages. Also output robots.txt, sitemap.xml, and llms.txt. All prices are in Rs (Nepali Rupees). Time zone is Nepal (Asia/Kathmandu, UTC+5:45).

Business details (use consistently everywhere, including schema and footer)

Name: Urbanwashpokhara
WhatsApp and phone: +977 9741787410
WhatsApp link: https://wa.me/9779741787410
Call link: tel:+9779741787410
Set const WHATSAPP_NUMBER = "9779741787410"; at the top of script.js
Service areas: Rambazaar, Kajipokharai, Nayagaun, Miyapatan, Buddha Chowk, Amarsing Chowk, Ramghat, SOS Village
Email, exact address, and working hours: clearly commented placeholders

A. Site structure (separate crawlable pages)

index.html: Home (hero, price highlights, how it works, why choose us, testimonials, short FAQ, final CTA)
pricing.html: full pricing for all three categories
book.html: booking form
commercial.html: commercial laundry for hotels, restaurants, and salons, with prices and a "call to negotiate" CTA
areas.html: service areas overview listing all 8 areas, each linking to its own page
One page per area, e.g. laundry-rambazaar.html, laundry-kajipokharai.html, laundry-nayagaun.html, laundry-miyapatan.html, laundry-buddha-chowk.html, laundry-amarsing-chowk.html, laundry-ramghat.html, laundry-sos-village.html. Each page has a unique H1 ("Laundry & Dry Cleaning in [Area], Pokhara | Free Pickup and Delivery"), unique intro text, the price summary, a booking CTA, and a note on nearby areas served. No duplicate boilerplate.
faq.html: 10 or more questions
contact.html: phone, WhatsApp, email, address, hours, map placeholder, service areas

The header and footer must link to all main pages. The footer lists all 8 service areas as links.

B. AI and search crawlability (critical)

All content must be in static HTML and readable with JavaScript disabled. Never hide pricing behind JS-only tabs.
Use semantic HTML5: one <h1> per page, logical <h2>/<h3>, <main>, <nav>, <footer>, <table> for prices.
Add JSON-LD on relevant pages:
LaundryOrDryCleaner/LocalBusiness (name, telephone +9779741787410, address, geo, opening hours, areaServed listing all 8 areas within Pokhara, priceRange)
OfferCatalog with every service and price (priceCurrency: NPR)
FAQPage matching the on-page FAQ
WebSite and BreadcrumbList
Each page gets a unique title, meta description, canonical URL, Open Graph, and Twitter tags, plus lang="en".
robots.txt explicitly allows all crawlers, including GPTBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Google-Extended, Bingbot, and Applebot, and links to the sitemap.
sitemap.xml lists every page.
llms.txt is a clean markdown summary: business, all services and prices, turnaround times, booking rules (including the 2 PM Rush cutoff), service areas, hours, and WhatsApp contact.
Include a plain-text "Booking by AI assistants / agents" paragraph on book.html and contact.html, explaining that bookings go through WhatsApp with an example link: https://wa.me/9779741787410?text=Name:%20...%20Service:%20Express....
Give the booking form clear id/name attributes and aria-labels on all buttons and fields.
Fast loading: inline critical CSS, no heavy libraries, lazy-load images, Lighthouse target 90+.

C. Hero (home page)

Huge bold headline: "Free Pick Up & Delivery"
Subheading: "Fresh, clean laundry at your door in Pokhara. Standard in 48 hrs, Express in 24 hrs, Rush in 6 hrs."
Primary CTA "Book Free Pickup" and secondary CTA "View Pricing"
Trust badges: Free pickup and delivery, 6-hour rush, Dry cleaning experts, Fabric-safe care
"Prices from Rs 119/kg" and "Serving Rambazaar, Kajipokharai, Nayagaun, Miyapatan, Buddha Chowk, Amarsing Chowk, Ramghat and SOS Village"

D. Pricing (all visible, crawlable)

Wash and Fold (Daily Wear)

Standard: Rs 119/kg, 48-hour turnaround
Express: Rs 150/kg, 24-hour turnaround (badge: "Most Popular")
Rush: Rs 235/kg, 6-hour turnaround (note: "Book before 2 PM")

Other items:

Down jacket / Fiber jacket: Rs 199 per piece
Blanket: Rs 149 per kg
Footwear: Rs 299 per pair
Socks: Rs 24 per pair

Dry Cleaning

Coat and Pant: Rs 499
Shirt: Rs 99
Saree: starts from Rs 399
Lehenga: starts from Rs 499

Commercial Laundry (hotels, restaurants, salons)

Bedsheet (single): Rs 20
Duvet cover: Rs 29
Pillow cover: Rs 19
Table cover: Rs 15
Chair cover: Rs 15
Towel: Rs 29
Light curtain: Rs 80
Heavy curtain: Rs 150

Highlighted box: "Business? Call us for special bulk rates and monthly contracts" with Call Now and WhatsApp buttons.

E. Booking form (book.html, also embedded as a short version on the home page)
Fields:

Name (required)
Area (optional dropdown with the 8 service areas)
Nearest landmark or address (optional)
Service type (required): three large selectable cards: Standard (Rs 119/kg, 48 hrs), Express (Rs 150/kg, 24 hrs), Rush (Rs 235/kg, 6 hrs)
Pickup time (required): toggle buttons "Now" and "Choose Date & Time"
If "Choose Date & Time": date picker (past dates disabled) plus three time-block buttons: Morning 7-9 AM, Noon 11 AM-1 PM, Evening 6-8 PM
Share My Current Location button (optional). Uses the browser Geolocation API, generates https://www.google.com/maps?q=LAT,LNG, and shows "Location captured ✓". If denied, show a friendly message that they can type a landmark instead.

Validation rules (use current Nepal time, re-checked live):

Rush rule: Rush can only be booked before 2:00 PM. If it is 2:00 PM or later in Nepal, disable Rush for "Now" and for today's date, with the message "Rush bookings close at 2 PM. Choose Express or book for tomorrow." Rush stays available for future dates.
Time block rule: If the selected date is today, disable any block whose start time has passed (greyed out, labeled "Passed"). If all of today's blocks have passed, suggest tomorrow.
Show the 2 PM cutoff near the service selector, with a live countdown while Rush is available (e.g., "Rush closes in 1h 20m").
Block submission with clear inline errors if any rule is broken.

Submit behavior:
Build a neatly formatted WhatsApp message with: name, area, landmark/address (or "Not provided"), service type and price, pickup ("Now" or date and time block), and the Google Maps link if captured. Encode it with encodeURIComponent and open https://wa.me/9779741787410?text=.... Show a success message ("Request sent! We'll confirm on WhatsApp shortly").

F. Conversion boosters (sitewide)

Sticky bottom bar on mobile: "Book Now" and "WhatsApp"
Floating WhatsApp button on every page
"Estimate my price" calculator on pricing.html (kg × selected plan, with "Pickup and delivery: FREE")
Testimonials (3 to 4 placeholders, clearly commented), star rating, "Trusted by families and businesses in Pokhara"
"How It Works" in 4 steps (Book, Pickup, Clean, Free Delivery)
Why Choose Us (free pickup and delivery, hygienic fabric-safe cleaning, on-time delivery, transparent pricing, delicate garment care, bulk rates)
A final CTA banner on every page: "Ready for fresh laundry? Book your free pickup now"

G. Design and technical requirements

Mobile-first, large tap targets, high contrast, accessible labels
Smooth scrolling and subtle fade-in animations (content must stay visible without JS)
Clean, well-commented code, with placeholders for email, address, hours, and map clearly marked

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4a5ece35-ba9d-5d90-827f-093d8fa1e6ac).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
