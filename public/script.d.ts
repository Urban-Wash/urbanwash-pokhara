export const WHATSAPP_NUMBER: string;
export const BLOCKS: {id:string;label:string;hour:number}[];
export function nepalClock(now?:Date): {date:string;minutes:number};
export function rushAvailable(date:string,now?:Date):boolean;
export function blockAvailable(date:string,hour:number,now?:Date):boolean;
export function estimate(kg:number,price:number):number;
export function bookingUrl(data:{name:string;area:string;landmark:string;service:string;price:number;pickup:string;location:string}):string;
