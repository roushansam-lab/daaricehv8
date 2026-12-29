'use client';
import {useEffect} from 'react';

export default function ScrollEffects({children}){
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets=document.querySelectorAll(
      '.section-head,.service-card,.industry-card,.work-feature-image,.work-feature-copy,'+
      '.process-strip > div,.process-list > div,.capability-section > div,.capability-grid > div,'+
      '.page-intro > *, .service-row,.service-row-image,.service-row-copy,.portfolio-grid article,'+
      '.case-grid > *, .case-details > *, .faq-list > *, .contact-layout > *, .office-address-card,'+
      '.engagement-home > *, .engagement article,.cta-band > *, .studio-statement > *,'+
      '.tools-band > *, .steps-mini > *, .detail-content > *, .tool-list > div'
    );
    targets.forEach((el,i)=>{
      el.classList.add('reveal-ready');
      const grid=el.parentElement?.classList;
      if(grid?.contains('service-grid')||grid?.contains('industry-grid')||grid?.contains('portfolio-grid')||
         grid?.contains('capability-grid')||grid?.contains('process-list')||grid?.contains('engagement'))
        el.style.setProperty('--reveal-delay',`${(i%6)*85}ms`);
    });
    if(reduce || !('IntersectionObserver' in window)){
      targets.forEach(el=>el.classList.add('is-visible'));
    } else {
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
      }),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
      targets.forEach(el=>observer.observe(el));
      window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
    }
    const progress=document.querySelector('.scroll-progress');
    let ticking=false;
    const update=()=>{
      if(ticking)return;
      ticking=true;
      window.requestAnimationFrame(()=>{
        const max=document.documentElement.scrollHeight-window.innerHeight;
        if(progress)progress.style.transform=`scaleX(${max>0?window.scrollY/max:0})`;
        ticking=false;
      });
    };
    update();window.addEventListener('scroll',update,{passive:true});
    return()=>window.removeEventListener('scroll',update);
  },[]);
  return <>{children}</>;
}
