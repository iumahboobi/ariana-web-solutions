import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Code2, Globe2, LayoutTemplate, Menu, MessageCircle, MonitorSmartphone, ServerCog, ShoppingBag, X, MapPin, Smartphone, Headset, ExternalLink, GraduationCap } from 'lucide-react';
import { content, languages, projects, type Lang } from './content';
import './style.css';

const PHONE = '491781119665';
const NUMBER = '+49 178 111 9665';
const navIds = ['services','portfolio','about','contact'];
const serviceIcons = [LayoutTemplate, ShoppingBag, MessageCircle, Globe2, Code2, ServerCog];
const benefitIcons = [MonitorSmartphone, Globe2, MessageCircle, Headset];
const langCodes: Record<Lang,string> = {en:'en',ps:'ps',fa:'fa-AF',ur:'ur-PK'};
const isLang = (s: unknown): s is Lang => typeof s === 'string' && s in languages;
const whatsapp = (msg:string) => 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg);
function Brand() { return <a className="brand" href="#home" aria-label="Ariana Web Solutions"><span className="brand-mark" aria-hidden="true"><i>‹</i><b>A</b><i>›</i><em/></span><span className="brand-name">ARIANA <strong>WEB SOLUTIONS</strong></span></a> }
function App(){
 const [lang,setLang] = useState<Lang>(()=> {try {const v=localStorage.getItem('ariana-lang');return isLang(v)?v:'en';}catch{return 'en';}});
 const [mobileMenu,setMobileMenu]=useState(false);
 const [service,setService]=useState('');
 const [faq,setFaq]=useState<number|null>(null);
 const c=content[lang]; const rtl=lang!=='en';
 useEffect(()=>{document.documentElement.lang=langCodes[lang];document.documentElement.dir=rtl?'rtl':'ltr';try{localStorage.setItem('ariana-lang',lang);}catch{}},[lang,rtl]);
 const wa=whatsapp(c.message);
 function submit(e: React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  const values=new FormData(e.currentTarget);
  const selected=service==='other'?c.other:c.services[Number(service)]?.[0]??'';
  const message=[c.message,'',c.formFields[0]+': '+values.get('name'),c.formFields[1]+': '+values.get('business'),c.formFields[2]+': '+selected,c.formFields[3]+': '+values.get('details')].join('\n');
  window.open(whatsapp(message),'_blank','noopener,noreferrer');
 }
 return <>
 <header className="header" id="home">
  <div className="container nav">
   <Brand/>
   <nav aria-label={c.menu} className={mobileMenu?'nav-links open':'nav-links'}>{navIds.map((id,i)=><a key={id} href={'#'+id} onClick={()=>setMobileMenu(false)}>{c.nav[i]}</a>)}</nav>
   <div className="nav-actions"><div className="lang-select"><Globe2 size={16} aria-hidden="true"/><select aria-label={c.lang} value={lang} onChange={e=>{if(isLang(e.target.value))setLang(e.target.value);}}>{Object.entries(languages).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><ChevronDown size={13} aria-hidden="true"/></div>
   <a className="btn btn-small" href="#contact">{c.cta}<ArrowUpRight size={16}/></a>
   <button className="menu-toggle" aria-label={c.menu} aria-expanded={mobileMenu} onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button></div>
  </div>
 </header>
 <main>
  <section className="hero">
   <div className="container hero-grid">
    <div className="hero-content"><p className="eyebrow"><span className="dot"/>{c.tag}</p><h1>{c.hero[0]} <span>{c.hero[1]}</span></h1><p className="hero-intro">{c.intro}</p><div className="hero-actions"><a className="btn" href="#contact">{c.cta}<ArrowUpRight size={19}/></a><a className="btn outline" href="#portfolio">{c.workBtn}<ArrowRight size={18} className="directional"/></a></div></div>
    <div className="hero-visual"><img src={import.meta.env.BASE_URL+'images/hero.webp'} alt={c.heroAlt} fetchPriority="high"/><div className="device-label"><MonitorSmartphone size={21}/><span>{c.benefits[0]}</span></div></div>
   </div>
   <div className="container benefits">{c.benefits.map((b,i)=>{const I=benefitIcons[i];return <div className="benefit" key={i}><I size={22}/><span>{b}</span></div>})}</div>
  </section>
  <section className="section" id="portfolio">
   <div className="container"><div className="section-heading"><div><h2>{c.workTitle}</h2><p>{c.workDesc}</p></div><span className="subtle">{c.demoNote}</span></div>
    <div className="project-grid">{projects.map((project,i)=><article className="project" key={project.slug}>
     <a className={'project-art '+project.theme} href={'https://iumahboobi.github.io/'+project.slug+'/'} target="_blank" rel="noopener noreferrer" aria-label={project.name+' — '+c.demo}>
      <img src={import.meta.env.BASE_URL+project.image} alt={project.name} loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/>
      <span className="project-preview">{project.name}<ExternalLink size={15}/></span>
     </a><div className="project-body"><p className="category">{c.projects[i][0]}</p><h3 dir="ltr">{project.name}</h3><p>{c.projects[i][1]}</p><a className="text-link" href={'https://iumahboobi.github.io/'+project.slug+'/'} target="_blank" rel="noopener noreferrer">{c.demo}<ArrowUpRight size={16}/></a></div>
    </article>)}</div>
   </div>
  </section>
  <section className="section services-section" id="services">
   <div className="container"><div className="section-heading"><div><h2>{c.serviceTitle}</h2><p>{c.serviceDesc}</p></div></div>
    <div className="service-grid">{c.services.map(([title,desc],i)=>{const I=serviceIcons[i];return <article className="service-card" key={i}><div className="service-icon"><I size={25} strokeWidth={1.8}/></div><h3>{title}</h3><p>{desc}</p><a href="#contact" onClick={()=>setService(String(i))} className="card-link" aria-label={title+' — '+c.cta}><ArrowUpRight size={19}/></a></article>})}</div>
   </div>
  </section>
  <section className="section dark process" id="process">
   <div className="container"><div className="section-heading"><div><h2>{c.processTitle}</h2><p>{c.processDesc}</p></div></div><div className="steps">{c.steps.map(([title,desc],i)=><article className="step" key={i}><div className="step-number">0{i+1}</div><h3>{title}</h3><p>{desc}</p></article>)}</div></div>
  </section>
  <section id="about" className="section about">
   <div className="container about-grid"><div className="about-visual"><div className="founder-icon"><GraduationCap size={42} strokeWidth={1.2}/></div><h3>{c.founder}</h3><p>{c.role}</p><div className="founder-line"/><div className="tech-stack" dir="ltr"><span>React</span><span>TypeScript</span><span>Node.js</span><span>PostgreSQL</span></div></div><div className="about-content"><h2>{c.aboutTitle}</h2><p>{c.about}</p><ul>{c.aboutPoints.map(point=><li key={point}><Check size={18}/>{point}</li>)}</ul><a className="text-link" href="#contact">{c.cta}<ArrowUpRight size={18}/></a></div></div>
  </section>
  <section className="section faq-section"><div className="container faq-grid"><div><h2>{c.faqTitle}</h2><a href="#contact" className="text-link">{c.nav[3]}<ArrowUpRight size={18}/></a></div><div className="faqs">{c.faqs.map(([q,a],i)=><div className="faq" key={i}><button type="button" aria-expanded={faq===i} aria-controls={'faq-'+i} onClick={()=>setFaq(faq===i?null:i)}>{q}<ChevronDown size={20} className={faq===i?'rotated':''}/></button><div id={'faq-'+i} hidden={faq!==i}><p>{a}</p></div></div>)}</div></div></section>
  <section className="section contact dark" id="contact">
   <div className="container contact-grid"><div className="contact-copy"><h2>{c.contactTitle}</h2><p>{c.contactDesc}</p><a className="contact-info" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={22}/><div><small>{c.phone}</small><strong dir="ltr">{NUMBER}</strong></div><ArrowUpRight size={18}/></a><div className="contact-info"><MapPin size={22}/><div><strong>{c.location}</strong></div></div></div>
   <form className="contact-form" onSubmit={submit}><div className="form-row"><label>{c.name}<input name="name" required maxLength={100} autoComplete="name"/></label><label>{c.business}<input name="business" required maxLength={100} autoComplete="organization"/></label></div><label>{c.service}<select name="service" value={service} required onChange={e=>setService(e.target.value)}><option value="" disabled>{c.choose}</option>{c.services.map(([title],i)=><option key={i} value={i}>{title}</option>)}<option value="other">{c.other}</option></select></label><label>{c.details}<textarea name="details" required maxLength={1500} rows={4}/></label><button className="btn" type="submit"><MessageCircle size={20}/>{c.send}<ArrowUpRight size={18}/></button><p className="form-note">{c.formNote}</p></form></div>
  </section>
 </main>
 <footer className="footer"><div className="container footer-main"><div><Brand/><p>{c.footer}</p></div><nav>{navIds.map((id,i)=><a href={'#'+id} key={id}>{c.nav[i]}</a>)}</nav><a href={wa} target="_blank" rel="noopener noreferrer" className="footer-phone"><MessageCircle size={18}/><span dir="ltr">{NUMBER}</span></a></div><div className="container copyright">© {new Date().getFullYear()} Ariana Web Solutions. {c.rights}</div></footer>
 <a className="wa-float" aria-label={c.phone+' '+NUMBER} title={c.phone} href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={26}/></a>
 </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
