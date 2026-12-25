import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter, Routes, Route, Link, NavLink, Navigate, useLocation } from 'react-router-dom';
import '@fontsource/archivo-black/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './styles.css';

const img = name => `${import.meta.env.BASE_URL}images/${name}`;
const craft = [
 {name:'Development', color:'teal', photo:'writing.jpg', title:'Start with a story.', description:'Script development, story and screenplay writing, creative concepts and narrative development.'},
 {name:'Production', color:'red', photo:'production.jpg', title:'Ideas into motion.', description:'Creative direction, filmmaking, production management, planning and on-set execution.'},
 {name:'Post-production', color:'blue', photo:'music.jpg', title:'Bring it all together.', description:'Editing, sound, music, visual effects and the final finishing of every frame.'},
 {name:'Casting & talent', color:'pink', photo:'acting.jpg', title:'Find the right voice.', description:'Casting, talent management and creative collaboration with artists and performers.'},
];
function Logo(){return <Link to="/" className="logo" aria-label="28A Films home"><span>28A</span><span>FILMS</span><i /></Link>}
function Header(){ const [open,setOpen]=useState(false);const {pathname}=useLocation();useEffect(()=>setOpen(false),[pathname]);return <header className="header"><Logo/><button className="menu-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button><nav className={open?'nav open':'nav'} id="main-nav" aria-label="Main navigation">{[['/studio','Studio'],['/craft','Craft'],['/contact','Contact']].map(([to,label])=><NavLink to={to} key={to} onClick={()=>setOpen(false)}>{label}</NavLink>)}</nav></header>}
function Footer(){return <footer className="footer"><div className="footer-top"><Logo/><div><h2>Cinema<br/>beyond capital.</h2><p>Mumbai, India</p></div><nav aria-label="Footer navigation"><Link to="/studio">Studio</Link><Link to="/craft">Craft</Link><Link to="/contact">Contact</Link></nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} 28A Films</span><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>Back to top</a></div></footer>}
function Button({to,children,tone='pink'}){return <Link className={`button ${tone}`} to={to}><span>{children}</span><span aria-hidden="true" className="arrow">→</span></Link>}
function CraftCard({item,index}){return <Link to={`/craft?service=${index}`} className={`craft-card ${item.color}`}><div className="craft-label"><h2>{item.name}</h2><span aria-hidden="true">→</span></div><img src={img(item.photo)} loading="lazy" alt={item.name}/></Link>}
function Home(){return <><section className="hero"><img className="hero-art" src={img('hero-collage.png')} alt="" fetchPriority="high"/><div className="hero-copy"><h1>Cinema<br/><em>Beyond</em><br/>Capital.</h1><p>From the first spark to the final frame.</p><Button to="/craft">Explore our craft</Button></div></section><section className="craft-strip" aria-label="Explore our craft">{craft.slice(0,3).map((item,i)=><CraftCard key={item.name} item={item} index={i}/>)}</section><section className="home-studio split section-gap"><div className="split-photo"><img src={img('direction.jpg')} alt="A crew preparing a film scene" loading="lazy"/></div><div className="split-content yellow"><h2>Made for<br/><em>the screen.</em></h2><p>Rooted in India's rich storytelling traditions, 28A Films brings creative vision and cinematic precision together. From independent stories to digital content, we believe bold ideas deserve to be seen.</p><Button to="/studio">Meet the studio</Button></div></section><ContactCards compact /></>}
function PageHero({label,title,accent,description,photo,tone='yellow'}){return <section className={`page-hero ${tone}`}><div className="page-hero-copy"><p className="eyebrow">{label}</p><h1>{title}<br/><em>{accent}</em></h1><p>{description}</p></div><div className="page-hero-photo"><img src={img(photo)} alt="" /></div></section>}
function Studio(){return <><PageHero label="The studio" title="Cinema" accent="without limits." description="A creative production house rooted in India, committed to powerful stories and cinematic experiences." photo="direction.jpg"/><section className="editorial section-gap"><div className="editorial-head"><p className="eyebrow">Who we are</p><h2>Made of ideas.<br/>Built for <em>cinema.</em></h2></div><div><p>Rooted in the rich narrative traditions of India, our production house is a dynamic creative studio committed to crafting compelling visual experiences across film, digital and branded content.</p><p>We blend innovative storytelling with cinematic precision, building stories that resonate globally while staying connected to cultural authenticity.</p></div></section><section className="split vision"><div className="split-content blue"><p className="eyebrow">Our vision</p><h2>Stories that<br/><em>go further.</em></h2><p>To create intellectually rich, emotionally resonant and visually arresting narratives that celebrate and reimagine the Indian experience. We believe in creative collaboration, artistic integrity and stories that spark dialogue across borders and generations.</p><Button to="/craft" tone="yellow">Discover our craft</Button></div><div className="split-photo"><img src={img('filmMaking.jpg')} alt="Film production crew in a blue-lit studio" loading="lazy"/></div></section><section className="end-cta"><h2>Build with <em>us.</em></h2><Button to="/contact">Start a conversation</Button></section></>}
function Craft(){const {search}=useLocation();const selected=new URLSearchParams(search).get('service');useEffect(()=>{if(selected!==null) requestAnimationFrame(()=>document.getElementById('craft-'+selected)?.scrollIntoView({behavior:'smooth',block:'start'}))},[selected]);return <><PageHero label="What we do" title="From spark" accent="to screen." description="The complete creative journey, from script development to the final frame." photo="production.jpg" tone="teal"/><section className="service-list section-gap">{craft.map((x,i)=><article className={`service-detail ${x.color}`} id={`craft-${i}`} key={x.name}><img src={img(x.photo)} alt={x.name} loading="lazy"/><div><p className="eyebrow">{x.name}</p><h2>{x.title}</h2><p>{x.description}</p><Button to="/contact" tone="yellow">Start a conversation</Button></div></article>)}</section></>}
const contactInfo = {
  email: (import.meta.env.VITE_CONTACT_EMAIL || 'sahil@28afilms.in').trim(),
  phone: (import.meta.env.VITE_CONTACT_PHONE || '+91 93720 71103').trim(),
  whatsapp: (import.meta.env.VITE_CONTACT_WHATSAPP || '+91 93720 71103').trim(),
};
function ContactCards({compact=false}){
 const {email,phone,whatsapp}=contactInfo;
 const phoneHref=phone ? 'tel:'+phone.replace(/[^+\d]/g,'') : '';
 const digits=whatsapp.replace(/\D/g,'');
 const waHref=digits ? 'https://wa.me/'+digits+'?text='+encodeURIComponent("Hi 28A Films! I'd like to discuss a creative project.") : '';
 const cards=[
   {title:'Email',subtitle:'Write to us',symbol:'@',color:'pink',value:email,href:email?'mailto:'+email:''},
   {title:'Call',subtitle:'Talk to us',symbol:'☎',color:'blue',value:phone,href:phoneHref},
   {title:'WhatsApp',subtitle:'Chat with us',symbol:'WA',color:'teal',value:whatsapp,href:waHref,external:true}
 ];
 return <section className={`contact-cards-section ${compact?'contact-home':''}`} aria-labelledby={compact?'home-contact-title':'contact-title'}>
   <div className="contact-cards-heading"><div><h2 id={compact?'home-contact-title':'contact-title'}>Let's make<br/><em>something.</em></h2><p>Have a story, a collaboration or a creative project in mind? We're just a conversation away.</p></div><span className="contact-location">Mumbai, India</span></div>
   <div className="contact-cards-grid">{cards.map(card=>{
     const contents=<><span className="contact-card-symbol" aria-hidden="true">{card.symbol}</span><div className="contact-card-text"><span className="contact-card-kicker">{card.subtitle}</span><h3>{card.title}</h3><p>{card.value || 'Contact details coming soon'}</p></div>{card.href&&<span className="contact-card-arrow" aria-hidden="true">↗</span>}</>;
     return card.href?<a className={`direct-contact-card ${card.color}`} href={card.href} key={card.title} {...(card.external?{target:'_blank',rel:'noopener noreferrer'}:{})}>{contents}</a>:<article className={`direct-contact-card ${card.color}`} key={card.title}>{contents}</article>
   })}</div>
 </section>
}
function Contact(){return <><ContactCards/><section className="contact-film"><img src={img('production.jpg')} alt="Film production set" /><div><h2>Cinema <em>beyond</em> capital.</h2><p>From the first spark to the final frame.</p></div></section></>}
function NotFound(){return <section className="end-cta"><h1>That frame is missing.</h1><Button to="/">Back home</Button></section>}
function ScrollManager(){const {pathname,search}=useLocation();useEffect(()=>{window.scrollTo(0,0);const title={'/':'Cinema Beyond Capital','/studio':'Studio','/craft':'Craft','/contact':'Contact','/ourvision':'Our vision','/ourservices':'Our craft'}[pathname]||'Page not found';document.title=`28A Films — ${title}`},[pathname]);return null}
function App(){return <><ScrollManager/><Header/><main id="top"><Routes><Route path="/" element={<Home/>}/><Route path="/studio" element={<Studio/>}/><Route path="/ourvision" element={<Studio/>}/><Route path="/craft" element={<Craft/>}/><Route path="/ourservices" element={<Craft/>}/><Route path="/talent" element={<Navigate to="/contact" replace/>}/><Route path="/submit-profile" element={<Navigate to="/contact" replace/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>}
const Router=import.meta.env.VITE_ROUTER_MODE==='browser'?BrowserRouter:HashRouter;
createRoot(document.getElementById('root')).render(<Router><App/></Router>);
