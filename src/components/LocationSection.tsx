import {Clock3,MapPin,Navigation} from 'lucide-react';
import {site} from '../data/site';
import {getOpenStatus,schedule} from '../utils/hours';

function OpeningHours(){
  const status=getOpenStatus();
  return <div className="location-hours"><div className="location-hours-title"><Clock3/><span>Horários</span></div><div className="location-hours-list">{schedule.map((row,index)=><div className={`location-hours-row ${index===status.dayIndex?'is-today':''}`} key={row.day}><span>{row.day}</span><strong>{row.label}</strong></div>)}</div></div>;
}

function LocationMapCard(){
  return <div className="location-map-column"><div className="location-map-card"><iframe src={site.mapEmbed} title="Localização do Varanda Steak House" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/></div><a className="route-button" href={site.maps} target="_blank" rel="noopener noreferrer"><Navigation/>Traçar rota</a></div>;
}

export function LocationSection(){
  const status=getOpenStatus();
  return <section id="localizacao" className="location-premium"><div className="location-premium-inner"><div className="location-editorial"><div className="location-overline"><span>Onde estamos</span><i/></div><h2>Seu lugar à mesa,<br/><em>em Cascavel.</em></h2><div className="location-address"><MapPin/><address><span>{site.address.street}</span><span>{site.address.district} — {site.address.cityState}</span><span>CEP {site.address.zip}</span></address></div><div className={`location-open-status ${status.open?'is-open':'is-closed'}`}><i/><Clock3/><strong>{status.open?'Aberto agora':'Fechado agora'}</strong><span>{status.text.replace(/^(Aberto agora|Fechado agora)\s*·?\s*/,'')}</span></div><OpeningHours/></div><LocationMapCard/></div></section>;
}
