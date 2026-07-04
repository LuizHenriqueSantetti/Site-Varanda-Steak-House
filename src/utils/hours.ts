export type DayHours={day:string;short:string;intervals:[number,number][];label:string};

export const schedule:DayHours[]=[
  {day:'Segunda-feira',short:'segunda-feira',intervals:[],label:'Fechado'},
  {day:'Terça-feira',short:'terça-feira',intervals:[[18,24]],label:'18:00–00:00'},
  {day:'Quarta-feira',short:'quarta-feira',intervals:[[18,24]],label:'18:00–00:00'},
  {day:'Quinta-feira',short:'quinta-feira',intervals:[[18,24]],label:'18:00–00:00'},
  {day:'Sexta-feira',short:'sexta-feira',intervals:[[18,25]],label:'18:00–01:00'},
  {day:'Sábado',short:'sábado',intervals:[[11,25]],label:'11:00–01:00'},
  {day:'Domingo',short:'domingo',intervals:[[12,24]],label:'12:00–00:00'}
];

function getRestaurantTime(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  const weekday=parts.find(part=>part.type==='weekday')?.value??'Mon';
  const dayIndex=({Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6} as Record<string,number>)[weekday]??0;
  const hour=Number(parts.find(part=>part.type==='hour')?.value??0);
  const minute=Number(parts.find(part=>part.type==='minute')?.value??0);
  return{dayIndex,time:hour+minute/60};
}

export function getOpenStatus(){
  const{dayIndex,time}=getRestaurantTime();
  const today=schedule[dayIndex];
  const previous=schedule[(dayIndex+6)%7];
  const previousOvernight=previous.intervals.find(([,end])=>end>24&&time<end-24);
  if(previousOvernight)return{open:true,text:`Aberto agora até ${String(previousOvernight[1]-24).padStart(2,'0')}:00`,dayIndex};
  const active=today.intervals.find(([start,end])=>time>=start&&time<Math.min(end,24));
  if(active){const closing=active[1]===24?'00:00':`${String(active[1]-24).padStart(2,'0')}:00`;return{open:true,text:`Aberto agora até ${closing}`,dayIndex}}
  return{open:false,text:today.intervals.length?`Fechado agora · abre às ${String(today.intervals[0][0]).padStart(2,'0')}:00`:'Fechado hoje',dayIndex};
}
