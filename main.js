document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.nums b').forEach(b=>{const end=b.textContent;let s;const f=t=>{s??=t;const k=Math.min((t-s)/1800,1);b.textContent=String(Math.round(end*k)).padStart(end.length,'0');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
