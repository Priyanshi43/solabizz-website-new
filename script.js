const nav=document.querySelector('nav'),burger=document.querySelector('.burger'),drop=document.querySelector('.drop');
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
drop.querySelector('button').onclick=e=>e.currentTarget.setAttribute('aria-expanded',drop.classList.toggle('open'));
const s=[...document.querySelectorAll('.slide')],d=document.querySelector('.dots');
if(s.length){let i=0,t;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=n=>{i=n;s.forEach((x,k)=>x.classList.toggle('on',k===n));[...d.children].forEach((x,k)=>x.classList.toggle('on',k===n));clearTimeout(t);if(!still)t=setTimeout(()=>show((n+1)%s.length),5000)};
s.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(k+1));b.onclick=()=>show(k);d.appendChild(b)});show(0)}
const f=document.getElementById('f');
if(f)f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
location.href='https://wa.me/918516900022?text='+encodeURIComponent(`Name: ${v.n}\nMobile: ${v.m}\nService: ${v.s}\n${v.t}`)};
// reveal on scroll
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;io.unobserve(x);x.classList.add('in');setTimeout(()=>x.classList.remove('reveal','in'),900)}),{threshold:.1});
document.querySelectorAll('main section h2,main .card,main .acc details').forEach(x=>{x.classList.add('reveal');io.observe(x)})}
// one open step at a time (older browsers)
document.querySelectorAll('.acc details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)d.parentElement.querySelectorAll('details').forEach(o=>{if(o!==d)o.open=false})}));
