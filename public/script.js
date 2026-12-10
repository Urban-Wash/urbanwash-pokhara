const WHATSAPP_NUMBER = "9779741787410";
export { WHATSAPP_NUMBER };
export const BLOCKS = [{id:"morning",label:"Morning 7–9 AM",hour:7},{id:"noon",label:"Noon 11 AM–1 PM",hour:11},{id:"evening",label:"Evening 6–8 PM",hour:18}];
export function nepalClock(now = new Date()) {
 const parts = new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kathmandu",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now);
 const get = type => parts.find(p=>p.type===type)?.value || "0";
 return {date:`${get("year")}-${get("month")}-${get("day")}`,minutes:Number(get("hour"))*60+Number(get("minute"))};
}
export function rushAvailable(date,now = new Date()) { const n=nepalClock(now); return date > n.date || ((!date || date===n.date) && n.minutes<840); }
export function blockAvailable(date,hour,now = new Date()) { const n=nepalClock(now); return date > n.date || (date===n.date && n.minutes<hour*60); }
export function estimate(kg,price) { return Math.round(kg*price*100)/100; }
export function bookingUrl(data) {
 const lines=["🧺 Urbanwashpokhara — Free Pickup Request",`Name: ${data.name}`,`Area: ${data.area || "Not provided"}`,`Landmark / Address: ${data.landmark || "Not provided"}`,`Service: ${data.service} (Rs ${data.price}/kg)`,`Pickup: ${data.pickup}`];
 if(data.location) lines.push(`Location: ${data.location}`);
 return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
