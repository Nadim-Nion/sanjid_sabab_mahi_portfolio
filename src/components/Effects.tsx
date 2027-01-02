import { useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);
export const ScrollProgress = () => {const {scrollYProgress}=useScroll();return <motion.div className="scroll-progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>;};
export const Effects = () => {
 const cursor=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll();
 useEffect(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.utils.toArray<HTMLElement>('[data-reveal], main .timeline, main .row, main .card').forEach(el=>{gsap.from(el,{y:22,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});});});mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{const el=cursor.current;if(!el)return;const x=gsap.quickTo(el,'x',{duration:.22}),y=gsap.quickTo(el,'y',{duration:.22});const move=(e:PointerEvent)=>{x(e.clientX);y(e.clientY);el.style.opacity='1';el.classList.toggle('expanded',e.target instanceof Element && !!e.target.closest('a,button,input'));};const hide=()=>{el.style.opacity='0';};window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',hide);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',hide);hide();};});return()=>mm.revert();},[]);
 return <><div ref={cursor} className="cursor-highlight" aria-hidden="true"/><a className="floating-top" href="#Home" aria-label="Back to top"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="var(--line)" strokeWidth="2"/><motion.circle cx="24" cy="24" r="21" fill="none" stroke="var(--accent)" strokeWidth="2" style={{pathLength:scrollYProgress}} transform="rotate(-90 24 24)"/></svg><ArrowUp size={19}/></a></>;
};
