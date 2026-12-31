/* Header scroll state, search accessibility and reveal effects. */
(()=>{
 const header=document.querySelector('.site-header');
 const onScroll=()=>{if(header)header.classList.toggle('xe-scrolled',window.scrollY>8)};
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 // Add a clear accessible label to the hero search input if one is not present.
 const search=document.querySelector('.hero-search-box input');
 if(search){search.setAttribute('aria-label','Search software and digital tools');search.setAttribute('autocomplete','off');}
 // Smoothly reveal the new platform pillars when they enter the viewport (reduced-motion safe).
 const cards=document.querySelectorAll('.xe-pillar-card');
 if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  cards.forEach(c=>c.classList.add('xe-reveal-pending'));
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('xe-revealed');io.unobserve(e.target)}}),{threshold:.12});
  cards.forEach(c=>io.observe(c));
 }
})();
