import Mind from './Mind';
import Lenis from 'lenis';
import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { ArrowUpRight, ArrowRight, Copy, Check, X, Mail, Workflow, Pause, Play } from 'lucide-react';
import { projects, tools, type Project } from './data';
import type { CSSProperties } from 'react';
import { People, Teaching, About } from './Practice';
function Github({size=18}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1-.1-1.5-.6-2 3.1-.4 6.6-1.5 6.6-7A5.4 5.4 0 0 0 19.5 6a5 5 0 0 0-.1-3.5S18.2 2 15.8 4a13 13 0 0 0-7.6 0C5.8 2 4.6 2.5 4.6 2.5A5 5 0 0 0 4.5 6 5.4 5.4 0 0 0 3 9.5c0 5.5 3.5 6.6 6.6 7-.5.5-.6 1-.6 2V22"/></svg>}
function Linkedin({size=18}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7m0-10v.2M11 17v-7m0 3c0-4 6-4 6 0v4"/></svg>}
const Ring=lazy(()=>import('./Ring'));
const linkedin='https://www.linkedin.com/in/ishant-agarwal-266b22364/';
const github='https://github.com/ISHANT-AG';
const email='agarwalishant690@gmail.com';

function ProjectArt({project,large=false}:{project:Project;large?:boolean}){
 return <div className={`project-art art-${project.id} ${large?'large':''}`} style={{background:project.color,color:project.ink}}>
  <span className="art-label">{project.label}</span>
  {project.id==='web'?<div className="site-capture"><div className="capture-bar"><i/><i/><i/><span>codeistaai.com</span></div><img src="/assets/codeista.png" alt="Actual Codeista AI website — Think. Code. Build." loading="lazy"/></div>:
   project.id==='ffcs'?<div className="ffcs-art"><div className="ffcs-top"><span>ffcs<span className="purple">easy.</span></span><span className="tiny-dot"/></div><h3>Your semester.<br/>Your way.</h3><div className="mini-timetable">{Array.from({length:25},(_,i)=><span key={i} className={`slot slot-${i%6}`}>{[1,4,7,11,14,17,20,23].includes(i)?['MAT','CSE','PHY'][i%3]:''}</span>)}</div><span className="ffcs-note">Built together. Used by students.</span></div>:
   project.id==='ai'?<div className="ai-art"><Workflow size={48} strokeWidth={1}/><h3>Less repetitive.<br/>More creative.</h3><div className="art-times">120 <ArrowRight size={36}/> 15<span>minutes</span></div></div>:
   <div className="artifact-image"><img src={project.image} loading="lazy" alt={project.id==='fit'?'FitHappns 15-minute workout guide, actual cover':project.id==='dubai'?'Team India Properties investor magazine, actual cover':'Headphone concept animation frame'}/></div>}
  <span className="art-index">{project.year} / {project.id==='sony'?'INDEPENDENT CONCEPT':'SELECTED WORK'}</span>
 </div>
}
function CaseStudy({project,onClose}:{project:Project|null;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 const scrollPosRef=useRef(0);
 useEffect(()=>{
   if(!project)return;
   scrollPosRef.current = window.scrollY;
   const d=dialog.current!;
   d.showModal();
   const prev=document.body.style.overflow;
   document.body.style.overflow='hidden';
   d.scrollTop=0;
   try {
     history.pushState({ caseStudy: project.id }, '', `#project-${project.id}`);
   } catch {}
   return()=>{
     d.close();
     document.body.style.overflow=prev;
     window.scrollTo(0, scrollPosRef.current);
   };
 },[project]);

 useEffect(()=>{
   if(!project) return;
   const onPopState = () => {
     onClose();
   };
   window.addEventListener('popstate', onPopState);
   return () => window.removeEventListener('popstate', onPopState);
 },[project, onClose]);

 if(!project)return null;
 return <dialog ref={dialog} className="case-dialog" data-lenis-prevent="true" aria-labelledby="case-title" onCancel={onClose} onClick={e=>{if(e.target===dialog.current)onClose()}}><article><div className="case-top"><span className="eyebrow">SELECTED WORK / {project.year}</span><button className="circle-button" onClick={onClose} aria-label="Close case study"><X size={22}/></button></div><div className="case-heading"><span className="eyebrow">{project.category}</span><h2 id="case-title">{project.title}</h2><p>{project.subtitle}</p></div><ProjectArt project={project} large/><div className="case-body"><div className="case-role"><span className="eyebrow">MY ROLE</span><p>{project.role}</p></div><p className="case-intro">{project.intro}</p>{project.points.map((p,i)=><section className="case-point" key={p.title}><span className="eyebrow">0{i+1}</span><div><h3>{p.title}</h3><p>{p.text}</p></div></section>)}{project.id==='fit'&&<div className="case-spreads"><figure><img src="/assets/fithappns-plan.webp" alt="Minimum-action plan with three action levels and if–then plans"/><figcaption>Make the next action specific.</figcaption></figure><figure><img src="/assets/fithappns-restart.webp" alt="Restart rule explaining how to continue after a missed day"/><figcaption>Make returning feel possible.</figcaption></figure></div>}{project.id==='dubai'&&<img className="case-spread" src="/assets/dubai-spread.webp" alt="Actual Team India Properties editorial page"/>}{project.links.length>0&&<div className="case-links">{project.links.map(l=><a className="pill-button" href={l.url} key={l.url} target="_blank" rel="noreferrer">{l.label}<ArrowUpRight size={16}/></a>)}</div>}{project.note&&<p className="evidence-note">{project.note}</p>}<button className="text-link" onClick={onClose}>Back to the portfolio <ArrowRight size={18}/></button></div></article></dialog>
}
function Keyboard(){
 const [active,setActive]=useState(3);const section=useRef<HTMLElement>(null);
 const detailRef=useRef<HTMLDivElement>(null);
 function selectTool(index: number, isDirectTap?: boolean){
   setActive(index);
   if (isDirectTap && typeof window !== 'undefined' && window.innerWidth <= 760 && detailRef.current) {
     const rect = detailRef.current.getBoundingClientRect();
     if (rect.bottom > window.innerHeight || rect.top < 60) {
       detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
     }
   }
 }
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.altKey||e.ctrlKey||e.metaKey||(e.target as HTMLElement)?.closest('input,textarea,dialog,[contenteditable=true]')||document.querySelector('dialog[open], [aria-modal=true]'))return;const b=section.current?.getBoundingClientRect();if(!b||b.top>innerHeight*.8||b.bottom<0)return;const n=tools.findIndex(t=>t.key===e.key.toLowerCase());if(n>=0){e.preventDefault();selectTool(n)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 const stageRef = useRef<HTMLDivElement>(null);
 useEffect(() => {
   const stage = stageRef.current;
   if (!stage) return;
   const observer = new IntersectionObserver(([entry]) => {
     if (!entry.isIntersecting) return;
     stage.classList.add('has-entered');
     observer.disconnect();
   }, { threshold: 0.08 });
   observer.observe(stage);
   return () => observer.disconnect();
 }, []);
 function tiltKeyboard(event: React.PointerEvent<HTMLDivElement>) {
   if (event.pointerType !== 'mouse') return;
   const stage = event.currentTarget;
   const rect = stage.getBoundingClientRect();
   stage.style.setProperty('--tilt-x', ((0.5 - (event.clientY - rect.top) / rect.height) * 8) + 'deg');
   stage.style.setProperty('--tilt-y', (((event.clientX - rect.left) / rect.width - 0.5) * 10) + 'deg');
 }
 return <section ref={section} className="stack-section" id="stack"><div className="section stack-inner"><header className="section-heading"><div><h2>Inside my <em>toolkit.</em></h2></div></header><div ref={stageRef} className="keyboard-stage" onPointerMove={tiltKeyboard} onPointerLeave={event => {
   event.currentTarget.style.removeProperty('--tilt-x');
   event.currentTarget.style.removeProperty('--tilt-y');
 }}><div className="keyboard" role="group" aria-label="Interactive tools keyboard">{tools.map((t,i)=><button key={t.name} aria-label={t.name} title={t.name} className={`tool-key ${active===i?'active':''}`} aria-pressed={active===i} onPointerEnter={event => { if (event.pointerType === "mouse") selectTool(i); }} onFocus={()=>selectTool(i)} onClick={()=>selectTool(i,true)} style={{'--key-color':t.color} as React.CSSProperties}><span className="key-number">{t.key.toUpperCase()}</span><img className="tool-logo" src={t.logo} alt=""/><span className="key-name">{t.name}</span></button>)}</div></div><div ref={detailRef} className="tool-detail" aria-live="polite"><span className="tool-detail-index">{tools[active].key.padStart(2,'0')} /</span><div><span className="eyebrow">{tools[active].group}</span><h3>{tools[active].name}</h3><p>{tools[active].description}</p></div></div><Contributions/></div></section>
}
function Contributions(){
 const activityUrl = github + '#js-contribution-activity';
 return <div className="contributions">
   <div className="contribution-heading"><h3>GitHub activity<span className="green">.</span></h3><a className="text-link" href={activityUrl} target="_blank" rel="noreferrer"><Github size={17}/> View on GitHub <ArrowUpRight size={16}/></a></div>
   <div style={{overflowX:'auto'}}><a href={activityUrl} target="_blank" rel="noreferrer"><img loading="lazy" src="/github-calendar.png" alt="Ishant Agarwal’s contribution calendar, captured from GitHub. Open GitHub for individual days." style={{display:'block',width:'100%',minWidth:650,height:'auto'}}/></a></div>
   <div className="repo-links"><a href={`${github}/FFCS-Easy`} target="_blank" rel="noreferrer">FFCS-Easy <ArrowUpRight size={15}/></a><a href={`${github}/AI-Blog-Image-Automation-Tool`} target="_blank" rel="noreferrer">AI Blog Image Tool <ArrowUpRight size={15}/></a><a href={`${github}/SONY-HEADPHONE`} target="_blank" rel="noreferrer">SONY-HEADPHONE <ArrowUpRight size={15}/></a></div></div>
}
const featuredClients = [
  ['LIC','lic.webp'], ['Clapingo','clapingo.webp'], ['Tecosys','tecosys.webp'],
  ['Team India Properties',''], ['FitHappns','fithappns-wordmark.png'], ['Travel Bug Goa','travelbug.webp'],
  ['ScribeAI','scribe-ai.webp'], ['Internshala','internshala.svg'],
];
const clientMarks = [
  ['Wealthymize','wealth-full.webp'],
  ['Zenovix Technologies','zenovix.webp'], ['Codeista AI','codeista.svg'], ['Adviora Consulting','adviora.webp'],
  ['Central Filings','central-light.webp'], ['Llarron','llarron.webp'], ['Ralsha','ralsha.webp'],
  ['JIB Solar','jib.webp'], ['Noble Care','noble.webp'], ['Dhrugo','dhrugo.webp'],
  ['Upskillbee','upskill.svg'], ['K2WFinance','k2.webp'],
  ['Krazlo','krazlo.webp'], ['S8 Analytics','s8.webp'], ['Lalima','lalima.webp'],
];

function ClientStrip({motion}:{motion:boolean}) {
  const [paused,setPaused]=useState(false);
  return <section id="clients" className="client-strip" aria-label="Selected clients and teams" data-motion={motion}>
    <header><span>Selected clients &amp; teams</span>{motion && <button type="button" aria-label={paused?'Resume logo animation':'Pause logo animation'} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}</header>
    <ul className="featured-clients" aria-label="Featured clients and teams">{featuredClients.map(([name,file])=><li key={name}>{file?<img src={'/client-logos/'+file} alt={name}/>:<strong>{name}</strong>}{name==='Tecosys'&&<span aria-hidden="true">Tecosys</span>}</li>)}</ul>
    <div className="client-window"><div className="client-track" data-paused={paused}>
      {[0,1].map(copy=><ul key={copy} aria-hidden={copy===1 || undefined}>{clientMarks.map(([name,file])=><li key={name}>
        {file?<img className={['Codeista AI','Wealthymize'].includes(name)?'on-ink':''} src={'/client-logos/'+file} alt={name} title={name}/>:<strong>{name}</strong>}
        {name==='Upskillbee'&&<span aria-hidden="true">{name}</span>}
      </li>)}</ul>)}
    </div></div>
  </section>
}

export default function App(){
 const [cardOpen, setCardOpen] = useState(false);
 const galleryPlaceholder = useRef<HTMLElement>(null);
 const [loadGallery, setLoadGallery] = useState(false);
 useEffect(() => {
   const section = galleryPlaceholder.current;
   if (!section) return;
   const observer = new IntersectionObserver(([entry]) => {
     if (entry.isIntersecting) {
       setLoadGallery(true);
       observer.disconnect();
     }
   }, { rootMargin: '0px 0px -24px 0px' });
   observer.observe(section);
   if (location.hash === '#gallery') section.scrollIntoView();
   return () => observer.disconnect();
 }, []);
 const galleryFallback = <section ref={galleryPlaceholder} id="gallery" className="ring-loading" aria-label="Work gallery" aria-busy="true" />;
 const [projectId,setProjectId]=useState<string|null>(null);const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);const [copied,setCopied]=useState(false);const [copyError,setCopyError]=useState(false);
 useEffect(() => {
   if (!motion || projectId) return;
   const scroll = new Lenis({
     autoRaf: true,
     lerp: 0.14,
     smoothWheel: true,
     wheelMultiplier: 1.0,
     virtualScroll: ({ event }) => !event.defaultPrevented,
     prevent: (node) =>
       !!node.closest('[aria-modal="true"], dialog[open], [data-lenis-prevent]'),
   });
   (window as any).__lenis = scroll;

   const handleAnchorClick = (e: MouseEvent) => {
     const target = (e.target as HTMLElement)?.closest('a');
     if (!target) return;
     const href = target.getAttribute('href');
     if (href && href.startsWith('#') && href.length > 1) {
       const dest = document.querySelector(href);
       if (dest) {
         e.preventDefault();
         if (projectId) setProjectId(null);
         (window as any).__returnToRing?.();
         scroll.scrollTo(dest as HTMLElement, {
           offset: href === '#gallery' ? 0 : -32,
           duration: 1.2,
         });
         history.pushState(null, '', href);
       }
     }
   };
   document.addEventListener('click', handleAnchorClick);

   return () => {
     document.removeEventListener('click', handleAnchorClick);
     scroll.destroy();
     delete (window as any).__lenis;
   };
 }, [motion, projectId]);
 useEffect(()=>{document.documentElement.dataset.motion=String(motion)},[motion]);
 useEffect(()=>{const q=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setMotion(!q.matches);q.addEventListener('change',update);return()=>q.removeEventListener('change',update)},[]);

 async function copyEmail(){try{await navigator.clipboard.writeText(email);setCopied(true);setCopyError(false);setTimeout(()=>setCopied(false),2200)}catch{setCopyError(true)}}
 return <>
  <a className="skip-link" href="#gallery">Skip to work gallery</a>
  <header className="site-header">
    <a href="#top" className="wordmark">Ishant Agarwal</a>
    <nav aria-label="Main navigation"><a href="#gallery">Work</a><a href="#about">About</a><a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={14}/></a></nav>
  </header>
  <main id="top">
    <section className="studio-hero" aria-labelledby="intro-title">
      <div className="studio-intro">
        <h1 id="intro-title">A designer’s eye.<br/><em>Developer’s hands.</em></h1>
        <p>I’m Ishant, Lead Creative Developer at <strong>Clapingo.</strong><br/>I design websites, build them, and automate the work behind them.</p>
      </div>
      <div className="hero-crowd">
        <div className="crowd-street" aria-hidden="true">
          {[3, 19, 46, 12, 67, 39, 81, 54, 25, 99, 72, 8, 58, 30, 89, 63, 50, 10, 75, 35, 6, 22, 42, 60, 84, 101, 14, 32, 57, 69, 88, 97].map((tile, index, crowd) => {
            const duration = 24;
            const walksLeft = index % 4 >= 2;
            const position = (index + 0.5) / crowd.length;
            return <div key={tile} className="crowd-walker" style={{
              '--duration': duration + 's',
              '--delay': -(walksLeft ? 1 - position : position) * duration + 's',
              '--direction': walksLeft ? 'reverse' : 'normal',
              '--facing': walksLeft ? -1 : 1,
              '--lane': (index % 3) * 9 + 'px',
              '--sprite-x': (tile % 15) / 14 * 100 + '%',
              '--sprite-y': Math.floor(tile / 15) / 6 * 100 + '%',
            } as CSSProperties}><span /></div>;
          })}
          <div className="crowd-avatar">
            <img src="/assets/ishant-crowd-avatar.webp" alt="" />
            <Mind motion={motion} />
          </div>
        </div>
      </div>
    </section>
    {loadGallery ? <Suspense fallback={galleryFallback}><Ring motion={motion} onOpen={setProjectId}/></Suspense> : galleryFallback}
    <ClientStrip motion={motion}/>
    <Keyboard/><People/><Teaching/><About/></main><footer id="contact"><div className="section footer-inner"><div className="contact-heading-row">
        <h2 className="contact-headline">Have a project<br/><em>in mind?</em></h2>
        <a className="contact-compose" href={`mailto:${email}`}>Email Ishant <ArrowUpRight size={18}/></a>
      </div>
      <div className="contact-invite">
        <svg className="contact-orbits" viewBox="-520 -260 1040 520" aria-hidden="true" focusable="false">
          {['Creative development · Design systems · AI training · ', 'Print design · Video editing · Web development · ', 'Automation · Visual storytelling · Interaction design · '].map((words, i) => {
            const radius = 166 + i * 82;
            return <g key={words}>
              <defs><path id={'contact-orbit-' + i} d={`M 0 -${radius} a ${radius} ${radius} 0 1 1 0 ${2 * radius} a ${radius} ${radius} 0 1 1 0 -${2 * radius}`}/></defs>
              <text textLength={2 * Math.PI * radius} lengthAdjust="spacingAndGlyphs">
                <textPath href={'#contact-orbit-' + i}>{words.repeat(i + 2)}</textPath>
              </text>
            </g>;
          })}
        </svg>
        <div className="contact-card" data-open={cardOpen}>
        <button type="button" className="contact-card-toggle" aria-expanded={cardOpen} aria-controls="contact-card-details" onClick={()=>setCardOpen(!cardOpen)}>
          <img src="/assets/ishant-crowd-avatar.webp" width="496" height="600" alt="" loading="lazy"/>
          <span>{cardOpen ? 'Close contact card' : 'My contact card'} <span aria-hidden="true">{cardOpen ? '−' : '+'}</span></span>
        </button>
        <div id="contact-card-details" hidden={!cardOpen}>
          <strong>Ishant Agarwal</strong>
          <p>Lead Creative Developer · Jaipur</p>
          <a href={`mailto:${email}`}>{email} ↗</a>
        </div>
      </div>
    </div><div className="contact-bottom"><div><a href={`mailto:${email}`}>{email}</a><button className="copy-button" onClick={copyEmail} aria-label="Copy email address">{copied?<Check size={16}/>:<Copy size={16}/>}</button><span className="copy-status" role="status">{copied?'Copied!':copyError?'Please select the email to copy.':''}</span></div><nav className="social-links" aria-label="Contact links">
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={22}/></a>
      <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={22}/></a>
      <a href={`mailto:${email}`} aria-label="Email Ishant" title="Email Ishant"><Mail size={22} aria-hidden="true"/></a>
    </nav></div><div className="footer-colophon"><span>© {new Date().getFullYear()} Ishant Agarwal</span></div></div></footer><CaseStudy project={projects.find(p=>p.id===projectId)||null} onClose={()=>setProjectId(null)}/></>
}
