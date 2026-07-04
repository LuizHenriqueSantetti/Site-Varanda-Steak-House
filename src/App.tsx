import {useEffect,useMemo,useState} from 'react';
import {ArrowRight,CalendarX,Camera as Instagram,ChevronLeft,ChevronRight,ChevronUp,Clock3,ExternalLink,MapPin,MessageCircle,X} from 'lucide-react';
import {AnimatePresence,motion} from 'motion/react';
import {Header} from './components/Header';
import {LocationSection} from './components/LocationSection';
import {MenuSection} from './components/MenuSection';
import {Reservation} from './components/Reservation';
import {events} from './data/events';
import {gallery,galleryCategories} from './data/gallery';
import {site} from './data/site';
import {whatsappUrl} from './utils/whatsapp';
import './styles/gallery-images.css';

const reveal={initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.16},transition:{duration:.7,ease:[.22,1,.36,1]}} as const;
const todayLabel=site.hoursConfirmed?'Consulte o horário de hoje':'Horários em confirmação';

export default function App(){
  const[lightbox,setLightbox]=useState<number|null>(null);
  const[galleryFilter,setGalleryFilter]=useState('Todas');
  const filteredGallery=useMemo(()=>gallery.filter(image=>galleryFilter==='Todas'||image.category===galleryFilter),[galleryFilter]);
  useEffect(()=>{if(lightbox===null)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setLightbox(null);if(event.key==='ArrowRight')setLightbox(current=>current===null?null:(current+1)%filteredGallery.length);if(event.key==='ArrowLeft')setLightbox(current=>current===null?null:(current-1+filteredGallery.length)%filteredGallery.length)};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[lightbox,filteredGallery.length]);
  const changeImage=(direction:number)=>setLightbox(current=>current===null?null:(current+direction+filteredGallery.length)%filteredGallery.length);
  return <><Header/><main id="conteudo">
    <section id="inicio" className="hero"><img className="hero-media" src="/images/hero/hero-fire.webp" alt="Carne grelhando sobre brasas" width="1918" height="820" fetchPriority="high"/><div className="hero-shade"/><motion.div className="hero-content" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85}}><p className="kicker">Varanda Steak House <i/> Cascavel</p><h1>Fogo, sabor<br/>e <em>bons momentos.</em></h1><p className="hero-lead">Carnes na brasa, experiências marcantes e noites que ficam na memória, no coração de Cascavel.</p><div className="hero-actions"><a className="button button-solid" href="#cardapio">Conheça o cardápio</a><a className="button button-ghost" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House e gostaria de fazer uma reserva.')} target="_blank" rel="noopener noreferrer">Reservar uma mesa <ArrowRight/></a></div></motion.div>
      <div className="hero-rail"><div><MapPin/><span>{site.address.street}<small>{site.address.cityState}</small></span></div><div><Clock3/><span>Hoje<small>{todayLabel}</small></span></div><a href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram/><span>Instagram<small>@varandasteakhouse</small></span></a><a className="rail-map" href={site.maps} target="_blank" rel="noopener noreferrer">Abrir mapa <ArrowRight/></a></div>
    </section>

    <motion.section {...reveal} id="nossa-casa" className="editorial section"><div className="editorial-copy"><p className="kicker">Nossa Casa</p><h2>O encontro acontece <em>ao redor do fogo.</em></h2><p className="lead">O Varanda é o ponto de encontro para quem aprecia carne na brasa, bebida gelada, música e bons momentos.</p><p>Uma casa feita para reunir amigos, famílias e histórias — com a informalidade certa e uma atmosfera que convida a ficar.</p><dl><div><dt>Experiência</dt><dd>Brasa, música e encontros</dd></div><div><dt>Atmosfera</dt><dd>Noturna, quente e acolhedora</dd></div></dl></div><div className="editorial-images"><figure className="editorial-main"><img src="/images/house/house-night.webp" alt="Amigos reunidos à mesa no ambiente noturno" width="1672" height="941" loading="lazy"/></figure><figure className="editorial-detail"><img src="/images/hero/hero-fire.webp" alt="Detalhe da carne sobre as brasas" width="1918" height="820" loading="lazy"/><figcaption>Da brasa para a mesa.</figcaption></figure></div></motion.section>

    <section id="destaques" className="signature"><motion.div {...reveal} className="signature-copy"><p className="kicker">Melhores da Casa</p><h2>Sabores que começam <em>na brasa.</em></h2><p>Os destaques, nomes e preços serão apresentados somente após validação oficial do cardápio. Enquanto isso, nossa equipe informa as opções do dia.</p><a className="text-link" href={whatsappUrl('Olá! Gostaria de consultar os destaques e o cardápio atual do Varanda Steak House.')} target="_blank" rel="noopener noreferrer">Consultar destaques <ArrowRight/></a></motion.div><div className="signature-visual"><img src="/images/destaques/prato-varanda.webp" alt="Prato com carne grelhada e risoto servido no Varanda Steak House" width="1170" height="1454" loading="lazy" onError={event=>{event.currentTarget.hidden=true}}/><span>Fogo de verdade.<br/>Sabor sem atalhos.</span></div></section>

    <MenuSection/>

    <section id="eventos" className="section events"><motion.div {...reveal} className="section-heading"><p className="kicker">Agenda Varanda</p><h2>Noites para <em>ficar na memória.</em></h2><p>Música, encontros e experiências ao redor da mesa.</p></motion.div>{events.length?<div className="event-list">{events.map(event=><article key={event.id}><img src={event.image} alt=""/><time>{event.date}</time><h3>{event.title}</h3><p>{event.description}</p></article>)}</div>:<div className="events-empty"><CalendarX/><div><h3>Nenhum evento confirmado no momento.</h3><p>Acompanhe a agenda oficial pelo Instagram.</p></div><a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Ver Instagram <ExternalLink/></a></div>}</section>

    <section id="galeria" className="gallery-section"><div className="section gallery-intro"><motion.div {...reveal} className="section-heading"><p className="kicker">Galeria</p><h2>Entre brasas, brindes <em>e encontros.</em></h2></motion.div><div className="gallery-filters" aria-label="Filtrar galeria">{galleryCategories.map(filter=><button className={galleryFilter===filter?'active':''} onClick={()=>{setGalleryFilter(filter);setLightbox(null)}} key={filter}>{filter}</button>)}</div></div><div className={`gallery-mosaic count-${filteredGallery.length}`}>{filteredGallery.map((image,index)=><button key={image.id} onClick={()=>setLightbox(index)} aria-label={`Ampliar: ${image.alt}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} style={{objectPosition:image.position}} loading="lazy" onError={event=>{event.currentTarget.hidden=true}}/><span>{image.label}</span></button>)}</div><a className="gallery-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram/> Continue no Instagram <ArrowRight/></a></section>

    <Reservation/>

    <LocationSection/>
  </main>

  <footer><div className="footer-top"><div className="footer-identity"><div className="wordmark"><strong>Varanda</strong><span>Steak House</span></div><p>Fogo, sabor e bons momentos no coração de Cascavel.</p></div><nav aria-label="Navegação do rodapé"><a href="#nossa-casa">Nossa Casa</a><a href="#cardapio">Cardápio</a><a href="#eventos">Eventos</a><a href="#galeria">Galeria</a></nav><div className="footer-contact"><address>{site.address.street}<br/>{site.address.cityState}</address><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House.')} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Varanda Steak House.</span><span>Informações sujeitas a confirmação.</span><a href="#inicio" aria-label="Voltar ao topo"><ChevronUp/></a></div></footer>
  <a className="whatsapp-float" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House.')} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle/></a>
  <AnimatePresence>{lightbox!==null&&<motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Imagem ampliada" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close" autoFocus aria-label="Fechar imagem"><X/></button>{filteredGallery.length>1&&<button className="lightbox-prev" onClick={event=>{event.stopPropagation();changeImage(-1)}} aria-label="Imagem anterior"><ChevronLeft/></button>}<img src={filteredGallery[lightbox].src} alt={filteredGallery[lightbox].alt} onClick={event=>event.stopPropagation()}/>{filteredGallery.length>1&&<button className="lightbox-next" onClick={event=>{event.stopPropagation();changeImage(1)}} aria-label="Próxima imagem"><ChevronRight/></button>}</motion.div>}</AnimatePresence></>;
}
