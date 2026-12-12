import React,{useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useGSAP} from '@gsap/react';
import {ArrowDown,ArrowUpRight} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger,useGSAP);

export function Opening({snow}){
 const [intro,setIntro]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useGSAP(()=>{
  if(!intro)return;
  const tl=gsap.timeline({onComplete:()=>setIntro(false)});
  tl.from('.arrival-word span',{yPercent:110,opacity:0,stagger:.075,duration:.72,ease:'power3.out'})
   .fromTo('.arrival-screen p',{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.65,ease:'power2.out'},.62)
   .fromTo('.arrival-line',{scaleX:0},{scaleX:1,duration:2.5,ease:'none'},.25)
   .to({}, {duration:.85})
   .to('.arrival-screen',{yPercent:-100,duration:1.25,ease:'power3.inOut'});
 },{dependencies:[intro],revertOnUpdate:true});
 return <>{intro&&<div className="arrival-screen"><div className="arrival-word" aria-label="Manila">{'MANILA.'.split('').map((char,i)=><span key={`${char}-${i}`}>{char}</span>)}</div><p>CHRISTMAS WITH THE FAMILY</p><div className="arrival-line"/><button onClick={()=>setIntro(false)}>Skip intro <ArrowUpRight size={14}/></button></div>}
 <section className="opening" aria-labelledby="opening-title">
  <div className="opening-caption"><span>OUR CHRISTMAS AWAY</span><span>26 DEC 2026 — 03 JAN 2027</span></div>
  <div className="kinetic-title"><h1 id="opening-title" className="sr-only">Manila, all lit up.</h1>
   <svg className="holiday-thread" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true"><path d="M340 560 C420 520 630 420 575 320 C510 220 280 210 260 340 C220 570 690 530 1030 420 C1290 340 1260 130 1080 -20"/></svg>
   {['MANILA,','ALL LIT','UP.'].map((word,i)=><div className={`kinetic-row row-${i}`} key={word} aria-hidden="true"><div className="kinetic-track">{[0,1,2,3,4].map(n=><span className={n===2?'solid-word':''} key={n}>{word}</span>)}</div></div>)}
   <span className="opening-handwritten" aria-hidden="true">Pasko sa Maynila</span>
  </div>
  <div className="opening-foot"><p>A few days around Manila with the family.<br/>Good food. Time together. No rush.</p><a href="#week">Make room for a little holiday <ArrowDown size={18}/></a></div>
 </section>
 <section className="hero cinema-hero" aria-label="Christmas by Manila Bay"><div className="hero-image" role="img" aria-label="Festive Manila Bay at blue hour"/><div className="hero-shade"/><div className="hero-content"><span className="section-label">PASAY · TAGUIG · PARAÑAQUE</span><h2><span>Stay close.</span><br/><em>Make a week of it.</em></h2><p>Find somewhere to eat, choose an activity, and check the budget before heading out.</p><div className="hero-actions"><a className="button primary" href="#week">Explore the week <ArrowDown size={17}/></a><a className="button text" href="#explore">Browse every stop <ArrowUpRight size={17}/></a></div></div><span className="hero-edition">THE FAMILY HOLIDAY EDITION / 2026</span>{snow&&<div className="particles" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{'--i':i,'--d':`${(i*1.7)%8}s`}}/>)}</div>}</section></>;
}

export function DestinationReel({items,photoFor}){
 const picks=['okada','venice','newport'].map(id=>items.find(x=>x.id===id));
 return <section className="destination-reel" aria-labelledby="reel-title"><div className="reel-heading"><div><span className="section-label">A FEW PLACES TO PICTURE</span><h2 id="reel-title">Out for the evening.</h2></div><p>Leave some space between the plans.<br/>Pick one place and enjoy being there.</p></div><div className="reel-stage">{picks.map((x,i)=><article className="reel-panel" key={x.id}><img src={photoFor(x.id)} alt={x.name} loading={i===0?'eager':'lazy'} decoding="async"/><div className="reel-shade"/><span className="reel-index">0{i+1} <span>/ 03</span></span><div className="reel-caption"><div><span>{x.area} · {x.tag}</span><h3>{x.name}</h3></div><a href={x.source} target="_blank" rel="noopener noreferrer">Take a look <ArrowUpRight size={17}/><span className="sr-only"> at {x.name}</span></a></div></article>)}<div className="reel-progress" aria-hidden="true"><span/></div></div></section>;
}

export function useHolidayMotion(root,enabled,tab,query,day){
 useGSAP(()=>{
  const mm=gsap.matchMedia();
  mm.add({all:'(min-width: 0px)',desktop:'(min-width: 801px)',reduce:'(prefers-reduced-motion: reduce)'},context=>{
   if(context.conditions.reduce||!enabled)return;
   const desktop=context.conditions.desktop;
   gsap.from('.header',{opacity:0,y:-18,duration:1,delay:.3,ease:'power2.out'});
   gsap.from('.opening-caption,.opening-foot',{opacity:0,y:22,stagger:.2,duration:1.2,delay:.4,ease:'power2.out'});
   const tracks=gsap.utils.toArray('.kinetic-track',root.current);
   const thread=root.current?.querySelector('.holiday-thread path');
   const openingMotion=gsap.timeline({scrollTrigger:{trigger:'.opening',start:'top top',end:()=>`+=${Math.round(window.innerHeight*(desktop?1.45:1.2))}`,pin:true,scrub:.45,anticipatePin:1,invalidateOnRefresh:true}});
   tracks.forEach((track,i)=>openingMotion.fromTo(track,{x:()=>window.innerWidth*(i===1?.04:-.04)},{x:()=>window.innerWidth*(i===1?-.14:.14),duration:1,ease:'none'},0));
   if(thread){const length=thread.getTotalLength();openingMotion.fromTo(thread,{strokeDasharray:`${length} ${length}`,strokeDashoffset:length},{strokeDashoffset:0,duration:1,ease:'none'},0)}
   gsap.fromTo('.cinema-hero',{clipPath:desktop?'inset(9% 12% 9% 12% round 180px)':'inset(4% 5% 4% 5% round 65px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'.cinema-hero',start:'top 95%',end:'top 15%',scrub:.65}});
   gsap.fromTo('.cinema-hero .hero-image',{scale:1.2,yPercent:-5},{scale:1,yPercent:8,ease:'none',scrollTrigger:{trigger:'.cinema-hero',start:'top bottom',end:'bottom top',scrub:.65}});
   gsap.utils.toArray('.section-heading h2,.reel-heading h2,.holiday h2').forEach(el=>{
    gsap.from(el,{y:38,opacity:0,clipPath:'inset(0 0 100% 0)',duration:.95,delay:.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}});
   });
   const panels=gsap.utils.toArray('.reel-panel');
   if(desktop){
    gsap.set(panels.slice(1),{clipPath:'inset(100% 0 0 0)'});
    const tl=gsap.timeline({scrollTrigger:{trigger:'.reel-stage',start:'top top',end:()=>'+='+Math.round(window.innerHeight*3.6),pin:true,scrub:.65,anticipatePin:1,invalidateOnRefresh:true}});
    panels.forEach((panel,i)=>{if(i){const at=(i-1)*1.35;tl.to(panel,{clipPath:'inset(0% 0 0 0)',duration:1.05,ease:'none'},at).fromTo(panel.querySelector('img'),{scale:1.16},{scale:1,duration:1.55,ease:'none'},at).from(panel.querySelector('.reel-caption'),{y:42,opacity:0,duration:.7},at+.35)}});
    tl.to('.reel-progress span',{scaleX:1,duration:tl.duration(),ease:'none'},0);
    const updateAccess=()=>{const active=Math.min(panels.length-1,Math.max(0,Math.floor(tl.time()+.2)));panels.forEach((panel,i)=>{panel.inert=i!==active;panel.setAttribute('aria-hidden',String(i!==active))})};
    tl.eventCallback('onUpdate',updateAccess);updateAccess();
   }else{
   panels.forEach(panel=>{
    gsap.fromTo(panel,{autoAlpha:0,y:44},{autoAlpha:1,y:0,ease:'none',scrollTrigger:{trigger:panel,start:'top 88%',end:'top 48%',scrub:true,invalidateOnRefresh:true}});
    gsap.fromTo(panel.querySelector('img'),{scale:1.1},{scale:1,ease:'none',scrollTrigger:{trigger:panel,start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
    gsap.fromTo(panel.querySelector('.reel-caption'),{y:22,autoAlpha:0},{y:0,autoAlpha:1,ease:'none',scrollTrigger:{trigger:panel,start:'top 72%',end:'top 48%',scrub:true,invalidateOnRefresh:true}});
   });
   }
   document.fonts.ready.then(()=>{if(root.current)ScrollTrigger.refresh()});
   return()=>{panels.forEach(panel=>{panel.inert=false;panel.removeAttribute('aria-hidden')})};
  });
  return()=>mm.revert();
 },{scope:root,dependencies:[enabled],revertOnUpdate:true});
 useGSAP(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!enabled||reduced)return;
  const reveal=(selector,extra={})=>gsap.utils.toArray(selector,root.current).forEach((el,i)=>gsap.from(el,{y:32,opacity:0,duration:1.05,delay:.16+(i%3)*.12,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},...extra}));
  reveal('.intro > *');
  reveal('.section-heading .section-label,.holiday > div:first-child .section-label,.reel-heading .section-label',{y:16,duration:.9});
  reveal('.section-heading > p,.reel-heading > p');
  reveal('.quote-band > *',{y:26,duration:1.1,stagger:.16});
  reveal('.holiday-list > *',{y:30,duration:1.05,stagger:.14});
  reveal('.budget-grid > *',{y:38,duration:1.15,stagger:.18});
  reveal('footer > *',{y:25,duration:1.05,stagger:.16});
 },{scope:root,dependencies:[enabled],revertOnUpdate:true});
 useGSAP(()=>{
  if(!enabled||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.from(gsap.utils.toArray('.day-button',root.current),{y:20,autoAlpha:0,duration:.85,delay:.12,stagger:.09,ease:'power2.out',scrollTrigger:{trigger:'.day-rail',start:'top 88%',once:true}});
 },{scope:root,dependencies:[enabled],revertOnUpdate:true});
 useGSAP(()=>{
  if(!enabled||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cards=gsap.utils.toArray('.place-card',root.current);
  gsap.from(cards,{y:36,autoAlpha:0,duration:.78,delay:.1,stagger:.055,ease:'power2.out',scrollTrigger:{trigger:'.cards',start:'top 88%',once:true}});
  const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
  return()=>cancelAnimationFrame(frame);
 },{scope:root,dependencies:[enabled,tab,query],revertOnUpdate:true});
 useGSAP(()=>{
  if(!enabled||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.from('.day-detail > *',{y:22,autoAlpha:0,duration:.9,delay:.16,stagger:.13,ease:'power2.out'});
 },{scope:root,dependencies:[enabled,day],revertOnUpdate:true});
}
