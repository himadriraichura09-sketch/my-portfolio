(()=>{const bar=document.getElementById('bar');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`},{passive:true});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.pic').forEach(p=>{p.onpointermove=e=>{const r=p.getBoundingClientRect();p.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');p.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*14+'deg')};p.onpointerleave=()=>{p.style.setProperty('--rx','0deg');p.style.setProperty('--ry','0deg')}});
const hero=document.querySelector('.hero'),c=document.createElement('canvas');c.id='stars';hero.insertBefore(c,hero.children[2]);
const x=c.getContext('2d'),P=Array.from({length:60},()=>[Math.random(),Math.random(),(Math.random()-.5)/2000,(Math.random()-.5)/2000]);
(function draw(){const w=c.width=c.clientWidth,h=c.height=c.clientHeight;x.fillStyle='#9fc4ff';
P.forEach((p,i)=>{p[0]=(p[0]+p[2]+1)%1;p[1]=(p[1]+p[3]+1)%1;const a=p[0]*w,b=p[1]*h;x.beginPath();x.arc(a,b,2,0,7);x.fill();
for(const q of P.slice(i+1)){const d=Math.hypot(a-q[0]*w,b-q[1]*h);if(d<110){x.strokeStyle=`rgba(143,180,255,${(1-d/110)*.4})`;x.beginPath();x.moveTo(a,b);x.lineTo(q[0]*w,q[1]*h);x.stroke()}}});
requestAnimationFrame(draw)})()})();

(()=>{const f=document.querySelector('.end');
if(!f||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
f.classList.add('wait');
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){f.classList.remove('wait');f.classList.add('on');o.disconnect()}},{threshold:.15}).observe(f)})();

(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('wait','see');o.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.page').forEach(p=>{p.classList.add('wait');o.observe(p)})})();
