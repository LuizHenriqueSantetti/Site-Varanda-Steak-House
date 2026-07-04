import {Clock3,MapPin,Navigation} from 'lucide-react';
import {site} from '../data/site';

type DayHours={day:string;short:string;intervals:[number,number][];label:string};

const schedule:DayHours[]=[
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

function getOpenStatus(){
  const{dayIndex,time}=getRestaurantTime();
  const today=schedule[dayIndex];
  const previous=schedule[(dayIndex+6)%7];
  const previousOvernight=previous.intervals.find(([,end])=>end>24&&time<end-24);
  if(previousOvernight)return{open:true,text:`Aberto agora até ${String(previousOvernight[1]-24).padStart(2,'0')}:00`,dayIndex};
  const active=today.intervals.find(([start,end])=>time>=start&&time<Math.min(end,24));
  if(active){const closing=active[1]===24?'00:00':`${String(active[1]-24).padStart(2,'0')}:00`;return{open:true,text:`Aberto agora até ${closing}`,dayIndex}}
  return{open:false,text:today.intervals.length?`Fechado agora · abre às ${String(today.intervals[0][0]).padStart(2,'0')}:00`:'Fechado hoje',dayIndex};
}

function OpeningHours(){
  const status=getOpenStatus();
  return <div className="location-hours"><div className="location-hours-title"><Clock3/><span>Horários</span></div><div className="location-hours-list">{schedule.map((row,index)=><div className={`location-hours-row ${index===status.dayIndex?'is-today':''}`} key={row.day}><span>{row.day}</span><strong>{row.label}</strong></div>)}</div></div>;
}

function LocationMapCard(){
  return <div className="location-map-column"><div className="location-map-card"><iframe src={site.mapEmbed} title="Localização do Varanda Steak House" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/></div><a className="route-button" href={site.maps} target="_blank" rel="noopener noreferrer"><Navigation/>Traçar rota</a></div>;
}

export function LocationSection(){
  const status=getOpenStatus();
  return <section id="localizacao" className="location-premium"><div className="location-premium-inner"><div className="location-editorial"><div className="location-overline"><span>Onde estamos</span><i/></div><h2>Seu lugar à mesa,<br/><em>em Cascavel.</em></h2><div className="location-address"><MapPin/><address><span>Rua Marechal Cândido Rondon, 2553</span><span>Centro — Cascavel/PR</span><span>CEP 85810-120</span></address></div><div className={`location-open-status ${status.open?'is-open':'is-closed'}`}><i/><Clock3/><strong>{status.open?'Aberto agora':'Fechado agora'}</strong><span>{status.text.replace(/^(Aberto agora|Fechado agora)\s*·?\s*/,'')}</span></div><OpeningHours/></div><LocationMapCard/></div></section>;
}
