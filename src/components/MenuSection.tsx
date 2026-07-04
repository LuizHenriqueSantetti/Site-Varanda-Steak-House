import {useMemo,useState} from 'react';
import {ArrowRight,ExternalLink,Search,UtensilsCrossed} from 'lucide-react';
import {filterMenu,menuDocuments,menuItems} from '../data/menu';
import {menuMessage} from '../utils/whatsapp';
import '../styles/menu-categories.css';

const formatPrice=(price:number)=>price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const categories=[...new Set(menuItems.map(item=>item.category))];

export function MenuSection(){
  const[q,setQ]=useState('');
  const[category,setCategory]=useState(categories[0]??'');
  const visible=useMemo(()=>filterMenu(menuItems,q,category),[q,category]);
  return <section id="cardapio" className="section menu-section">
    <div className="menu-heading"><div><p className="kicker">Da brasa para a mesa</p><h2>Nosso <em>cardápio.</em></h2></div><p>Consulte os itens, composições e valores informados no cardápio oficial do Varanda Steak House.</p></div>
    <div className="menu-documents" aria-label="Cardápios completos">{menuDocuments.map(document=><a href={document.src} target="_blank" rel="noopener noreferrer" key={document.src}><img src={document.src} alt={`Prévia do ${document.label.toLocaleLowerCase('pt-BR')}`} width="420" height="560" loading="lazy" onError={event=>{event.currentTarget.hidden=true}}/><span>{document.label}<ExternalLink/></span></a>)}</div>
    <div className="menu-tools"><div className="menu-categories" aria-label="Categorias do cardápio">{categories.map(item=><button key={item} className={category===item?'active':''} onClick={()=>setCategory(item)}>{item}</button>)}</div><label className="menu-search"><Search/><span className="sr-only">Buscar no cardápio</span><input value={q} onChange={event=>setQ(event.target.value)} placeholder="Buscar um item"/></label></div>
    {visible.length?<div className="menu-grid">{visible.map(item=><article className={item.image?'has-image':undefined} key={item.id}>{item.image&&<img src={item.image} alt="" width="90" height="72" loading="lazy"/>}<div><h3>{item.name}</h3>{item.description&&<p>{item.description}</p>}<a href={menuMessage(item.name)} target="_blank" rel="noopener noreferrer">Consultar item</a></div><strong>{item.priceLabel??(item.price!==null?formatPrice(item.price):'Consulte')}</strong></article>)}</div>:<div className="menu-empty"><UtensilsCrossed/><div><h3>Nenhum item encontrado.</h3><p>Tente outra busca ou selecione uma categoria diferente.</p></div><button className="text-link" type="button" onClick={()=>{setQ('');setCategory(categories[0]??'')}}>Limpar filtros <ArrowRight/></button></div>}
    <p className="disclaimer">Valores, disponibilidade e composição podem sofrer alterações. Confirme pelo WhatsApp.</p>
  </section>;
}
