export type Event={id:string;title:string;date:string;time?:string;image:string;description:string;ticketUrl?:string;whatsappUrl?:string;ageRating?:string;status:'upcoming'|'sold-out'|'finished'};
export const events:Event[]=[];
