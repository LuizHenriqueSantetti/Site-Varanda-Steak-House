import {useEffect,useMemo,useRef,useState} from 'react';
import {ArrowRight,CalendarX,Camera as Instagram,ChevronLeft,ChevronRight,ChevronUp,Clock3,ExternalLink,MapPin,MessageCircle,Quote,Star,X} from 'lucide-react';
import {AnimatePresence,motion,useInView} from 'motion/react';
import {Header} from './components/Header';
import {LocationSection} from './components/LocationSection';
import {MenuSection} from './components/MenuSection';
import {Reservation} from './components/Reservation';
import {events} from './data/events';
import {gallery,galleryCategories} from './data/gallery';
import {site} from './data/site';
import {getOpenStatus} from './utils/hours';
import {whatsappUrl} from './utils/whatsapp';
import './styles/gallery-images.css';

const reveal={initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.16},transition:{duration:.7,ease:[.22,1,.36,1]}} as const;

const highlights=[
  ['Picanha na brasa','Assada no ponto certo, acompanha farofa e molhos da casa.','R$ 210'],
  ['Bife ancho','Corte nobre do churrasco argentino, suculento e marmorizado.','R$ 165'],
  ['Costela em tiras','Direto da churrasqueira, com farofa e molhos.','R$ 165'],
  ['Camarão à milanesa','Crocante por fora, macio por dentro. Perfeito para compartilhar.','R$ 95'],
] as const;

const testimonials=[
  ['Muito bom lugar pra quem curte boa comida, ótimas carnes.','Avaliação no Google'],
  ['Hambúrguer de primeira, banda ao vivo, cerveja gelada, atendimento show.','Avaliação no Google'],
  ['As carnes são muito boas. O lugar é ótimo para tomar um chopp e comer uma carne assada.','Avaliação no Tripadvisor'],
] as const;

const marqueeWords=['Carnes na brasa','Chopp gelado','Drinks autorais','Música ao vivo','Happy hour'];

function Counter({to,suffix=''}:{to:number;suffix?:string}){
  const ref=useRef<HTMLSpanElement>(null);
  const inView=useInView(ref,{once:true,margin:'-40px'});
  const[value,setValue]=useState(0);
  useEffect(()=>{
    if(!inView)return;
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start=performance.now();
    let frame=0;
    const tick=(now:number)=>{const progress=reduceMotion?1:Math.min((now-start)/1400,1);setValue(Math.round(to*(1-Math.pow(1-progress,3))));if(progress<1)frame=requestAnimationFrame(tick)};
    frame=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(frame);
  },[inView,to]);
  return <span ref={ref}>{value.toLocaleString('pt-BR')}{suffix}</span>;
}

export default function App(){
  const[lightbox,setLightbox]=useState<number|null>(null);
  const[galleryFilter,setGalleryFilter]=useState('Todas');
  const filteredGallery=useMemo(()=>gallery.filter(image=>galleryFilter==='Todas'||image.category===galleryFilter),[galleryFilter]);
  useEffect(()=>{if(lightbox===null)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setLightbox(null);if(event.key==='ArrowRight')setLightbox(current=>current===null?null:(current+1)%filteredGallery.length);if(event.key==='ArrowLeft')setLightbox(current=>current===null?null:(current-1+filteredGallery.length)%filteredGallery.length)};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[lightbox,filteredGallery.length]);
  const changeImage=(direction:number)=>setLightbox(current=>current===null?null:(current+direction+filteredGallery.length)%filteredGallery.length);
  const openStatus=getOpenStatus();
  return <><Header/><main id="conteudo">
    <section id="inicio" className="hero"><img className="hero-media" src="/images/hero/hero-fire.webp" alt="Carne grelhando sobre brasas" width="1918" height="820" fetchPriority="high"/><div className="hero-shade"/><div className="hero-embers" aria-hidden="true">{Array.from({length:14},(_,index)=><i key={index} style={{left:`${(index*29+7)%96}%`,animationDelay:`${(index*1.15)%8}s`,animationDuration:`${6+index%5}s`}}/>)}</div><motion.div className="hero-content" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85}}><p className="kicker">Varanda Steak House <i/> Cascavel</p><h1>Fogo, sabor<br/>e <em>bons momentos.</em></h1><p className="hero-lead">Carnes na brasa, experiências marcantes e noites que ficam na memória, no coração de Cascavel.</p><div className="hero-actions"><a className="button button-solid" href="#cardapio">Conheça o cardápio</a><a className="button button-ghost" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House e gostaria de fazer uma reserva.')} target="_blank" rel="noopener noreferrer">Reservar uma mesa <ArrowRight/></a></div></motion.div>
      <div className="hero-rail"><div><MapPin/><span>{site.address.street}<small>{site.address.cityState}</small></span></div><div><Clock3/><span>{openStatus.open?'Aberto agora':'Hoje'}<small>{openStatus.text}</small></span></div><a href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram/><span>Instagram<small>@varandasteakhouse</small></span></a><a className="rail-map" href={site.maps} target="_blank" rel="noopener noreferrer">Abrir mapa <ArrowRight/></a></div>
    </section>

    <section className="stats-band" aria-label="Varanda em números"><motion.div {...reveal} className="stats-inner"><div><strong>{site.rating.score} <Star aria-hidden="true"/></strong><span>Nota no Google</span></div><div><strong><Counter to={site.rating.count}/>+</strong><span>Avaliações reais</span></div><div><strong><Counter to={39} suffix=" mil"/></strong><span>Seguidores no Instagram</span></div><div><strong>Ter–Dom</strong><span>Noites de brasa e música</span></div></motion.div></section>

    <motion.section {...reveal} id="nossa-casa" className="editorial section"><div className="editorial-copy"><p className="kicker">Nossa Casa</p><h2>O encontro acontece <em>ao redor do fogo.</em></h2><p className="lead">O Varanda é o ponto de encontro para quem aprecia carne na brasa, bebida gelada, música e bons momentos.</p><p>Uma casa feita para reunir amigos, famílias e histórias — com a informalidade certa e uma atmosfera que convida a ficar.</p><dl><div><dt>Experiência</dt><dd>Brasa, música e encontros</dd></div><div><dt>Atmosfera</dt><dd>Noturna, quente e acolhedora</dd></div></dl></div><div className="editorial-images"><figure className="editorial-main"><img src="/images/house/house-night.webp" alt="Amigos reunidos à mesa no ambiente noturno" width="1672" height="941" loading="lazy"/></figure><figure className="editorial-detail"><img src="/images/hero/hero-fire.webp" alt="Detalhe da carne sobre as brasas" width="1918" height="820" loading="lazy"/><figcaption>Da brasa para a mesa.</figcaption></figure></div></motion.section>

    <section id="destaques" className="signature"><motion.div {...reveal} className="signature-copy"><p className="kicker">Melhores da Casa</p><h2>Sabores que começam <em>na brasa.</em></h2><p>Os cortes que fizeram a fama da casa, preparados no fogo e servidos direto na mesa.</p><ol className="signature-list">{highlights.map(([name,description,price],index)=><motion.li key={name} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.5}} transition={{duration:.55,delay:index*.09,ease:[.22,1,.36,1]}}><span>{String(index+1).padStart(2,'0')}</span><div><h3>{name}</h3><p>{description}</p></div><strong>{price}</strong></motion.li>)}</ol><a className="text-link" href="#cardapio">Ver cardápio completo <ArrowRight/></a></motion.div><div className="signature-visual"><img src="/images/destaques/prato-varanda.webp" alt="Prato com carne grelhada e risoto servido no Varanda Steak House" width="1170" height="1454" loading="lazy" onError={event=>{event.currentTarget.hidden=true}}/><span>Fogo de verdade.<br/>Sabor sem atalhos.</span></div></section>

    <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0,1].map(copy=><span key={copy}>{marqueeWords.map(word=><em key={word}>{word}<i/></em>)}</span>)}</div></div>

    <MenuSection/>

    <section id="eventos" className="section events"><motion.div {...reveal} className="section-heading"><p className="kicker">Agenda Varanda</p><h2>Noites para <em>ficar na memória.</em></h2><p>Música, encontros e experiências ao redor da mesa.</p></motion.div>{events.length?<div className="event-list">{events.map(event=><article key={event.id}><img src={event.image} alt=""/><time>{event.date}</time><h3>{event.title}</h3><p>{event.description}</p></article>)}</div>:<div className="events-empty"><CalendarX/><div><h3>Nenhum evento confirmado no momento.</h3><p>Acompanhe a agenda oficial pelo Instagram.</p></div><a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Ver Instagram <ExternalLink/></a></div>}</section>

    <section id="galeria" className="gallery-section"><div className="section gallery-intro"><motion.div {...reveal} className="section-heading"><p className="kicker">Galeria</p><h2>Entre brasas, brindes <em>e encontros.</em></h2></motion.div><div className="gallery-filters" aria-label="Filtrar galeria">{galleryCategories.map(filter=><button className={galleryFilter===filter?'active':''} onClick={()=>{setGalleryFilter(filter);setLightbox(null)}} key={filter}>{filter}</button>)}</div></div><div className={`gallery-mosaic count-${filteredGallery.length}`}>{filteredGallery.map((image,index)=><button key={image.id} onClick={()=>setLightbox(index)} aria-label={`Ampliar: ${image.alt}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} style={{objectPosition:image.position}} loading="lazy" onError={event=>{event.currentTarget.hidden=true}}/><span>{image.label}</span></button>)}</div><a className="gallery-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram/> Continue no Instagram <ArrowRight/></a></section>

    <section className="section testimonials" aria-label="O que dizem sobre o Varanda"><motion.div {...reveal} className="section-heading"><p className="kicker">Quem foi, recomenda</p><h2>{site.rating.score} estrelas, <em>mais de {site.rating.count} avaliações.</em></h2></motion.div><div className="testimonial-grid">{testimonials.map(([quote,source],index)=><motion.blockquote key={source+index} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.6,delay:index*.12,ease:[.22,1,.36,1]}}><Quote aria-hidden="true"/><div className="testimonial-stars" aria-label="5 estrelas">{Array.from({length:5},(_,star)=><Star key={star} aria-hidden="true"/>)}</div><p>“{quote}”</p><cite>{source}</cite></motion.blockquote>)}</div><a className="text-link" href={site.maps} target="_blank" rel="noopener noreferrer">Ver avaliações no Google <ExternalLink/></a></section>

    <Reservation/>

    <LocationSection/>
  </main>

  <footer><div className="footer-top"><div className="footer-identity"><div className="wordmark"><strong>Varanda</strong><span>Steak House</span></div><p>Fogo, sabor e bons momentos no coração de Cascavel.</p></div><nav aria-label="Navegação do rodapé"><a href="#nossa-casa">Nossa Casa</a><a href="#cardapio">Cardápio</a><a href="#eventos">Eventos</a><a href="#galeria">Galeria</a></nav><div className="footer-contact"><address>{site.address.street}<br/>{site.address.cityState}</address><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House.')} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Varanda Steak House.</span><span>Informações sujeitas a confirmação.</span><a href="#inicio" aria-label="Voltar ao topo"><ChevronUp/></a></div></footer>
  <a className="whatsapp-float" href={whatsappUrl('Olá! Vim pelo site do Varanda Steak House.')} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle/></a>
  <AnimatePresence>{lightbox!==null&&<motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Imagem ampliada" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close" autoFocus aria-label="Fechar imagem"><X/></button>{filteredGallery.length>1&&<button className="lightbox-prev" onClick={event=>{event.stopPropagation();changeImage(-1)}} aria-label="Imagem anterior"><ChevronLeft/></button>}<img src={filteredGallery[lightbox].src} alt={filteredGallery[lightbox].alt} onClick={event=>event.stopPropagation()}/>{filteredGallery.length>1&&<button className="lightbox-next" onClick={event=>{event.stopPropagation();changeImage(1)}} aria-label="Próxima imagem"><ChevronRight/></button>}</motion.div>}</AnimatePresence></>;
}
