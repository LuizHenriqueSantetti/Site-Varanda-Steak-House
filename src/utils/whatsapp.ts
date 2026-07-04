import {site} from '../data/site';
export type Reservation={name?:string;date?:string;time?:string;guests?:string;notes?:string};
export const sanitizeText=(value='')=>value.replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,300);
export const whatsappUrl=(message:string)=>`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(sanitizeText(message))}`;
export const menuMessage=(name:string)=>whatsappUrl(`Olá! Vim pelo site do Varanda Steak House e gostaria de saber mais sobre o item ${sanitizeText(name)}.`);
export const reservationMessage=(data:Reservation)=>{const details=[data.name&&`Nome: ${sanitizeText(data.name)}`,data.date&&`Data: ${data.date}`,data.time&&`Horário: ${data.time}`,data.guests&&`Pessoas: ${sanitizeText(data.guests)}`,data.notes&&`Observações: ${sanitizeText(data.notes)}`].filter(Boolean);return whatsappUrl(`Olá! Vim pelo site do Varanda Steak House e gostaria de fazer uma reserva.${details.length?`\n${details.join('\n')}`:''}`)};
