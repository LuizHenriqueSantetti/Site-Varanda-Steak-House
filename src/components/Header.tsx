import {useEffect,useState} from 'react';
import {Menu,X} from 'lucide-react';
import {nav,site} from '../data/site';
import {whatsappUrl} from '../utils/whatsapp';

export function Header(){
  const[open,setOpen]=useState(false);
  const[scrolled,setScrolled]=useState(false);
  const[active,setActive]=useState('inicio');
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>36);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
  useEffect(()=>{const sections=nav.map(([,id])=>document.getElementById(id)).filter(Boolean) as HTMLElement[];const observer=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(visible)setActive(visible.target.id)},{rootMargin:'-32% 0px -58%',threshold:[0,.15,.4]});sections.forEach(section=>observer.observe(section));return()=>observer.disconnect()},[]);
  useEffect(()=>{document.body.classList.toggle('nav-open',open);const close=(event:KeyboardEvent)=>event.key==='Escape'&&setOpen(false);document.addEventListener('keydown',close);return()=>{document.body.classList.remove('nav-open');document.removeEventListener('keydown',close)}},[open]);
  useEffect(()=>{if(!open)return;const menu=document.getElementById('menu-principal');const focusable=menu?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])');const first=focusable?.[0];const last=focusable?.[focusable.length-1];first?.focus();const trap=(event:KeyboardEvent)=>{if(event.key!=='Tab'||!first||!last)return;if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}};document.addEventListener('keydown',trap);return()=>document.removeEventListener('keydown',trap)},[open]);
  return <header className={`site-header ${scrolled?'scrolled':''}`}><div className="header-inner">
    <a className="wordmark" href="#inicio" aria-label={`${site.name}, início`}><strong>Varanda</strong><span>Steak House</span></a>
    <nav id="menu-principal" className={`main-nav ${open?'is-open':''}`} aria-label="Navegação principal"><div className="mobile-nav-brand" aria-hidden="true"><strong>Varanda</strong><span>Steak House</span></div>{nav.filter(([,id])=>id!=='contato').map(([label,id])=><a className={`nav-link ${active===id?'active':''}`} aria-current={active===id?'page':undefined} key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-reserve" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House e gostaria de fazer uma reserva.')} target="_blank" rel="noopener noreferrer">Reservar pelo WhatsApp</a></nav>
    <div className="header-actions"><a className="reserve-link" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House e gostaria de fazer uma reserva.')} target="_blank" rel="noopener noreferrer">Reservar</a><button className="menu-toggle" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} aria-controls="menu-principal" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div></header>;
}
