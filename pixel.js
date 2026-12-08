/* Pixel sprites + effects (Canvas 2D, no dependencies). Colors come from btad-design-dna.json */
(()=>{
const C={n:'#172554',b:'#2563EB',c:'#22D3EE',v:'#8B5CF6',r:'#FB7185',y:'#FDE68A',w:'#FFFFFF',g:'#DFE1F4'};
const S={
laptop:['.nnnnnnnnnn.','.nbbbbbbbbn.','.nbwwwbbbbn.','.nbbbbyyybn.','.nbwwwwbbbn.','.nbbbbbvvbn.','.nnnnnnnnnn.','nggggggggggn','nggnnnnnnggn','.nnnnnnnnnn.'],
rocket:['.....nn.....','....nwwn....','...nwwwwn...','...nwcnwn...','...nwcnwn...','...nwwwwn...','..nnwwwwnn..','.nrnwwwwnrn.','.nrnnnnnnrn.','...nyyyyn...','....nyyn....','.....nn.....'],
palette:['...nnnnnn...','..nggggggn..','.ngrrggccgn.','.ngrrggccgn.','ngggggggggnn','nggyygggggn.','ngyyyggvvgn.','.nggggggvvn.','..nngggggn..','....nnnn....'],
code:['.nnnnnnnnnn.','nbbbbbbbbbbn','nbbbbbbbbbbn','nbbcbbbwbcbn','nbcbbbwbbbcn','nbbcbbwbbcbn','nbbbbbbbbbbn','.nnnnnnnnnn.'],
chart:['............','.........cc.','.....vv..cc.','.....vv..cc.','.rr..vv..cc.','.rr..vv..cc.','.rr..vv..cc.','.rr..vv..cc.','nnnnnnnnnnnn'],
sparkle:['....y....','....y....','...yyy...','yyyywyyyy','...yyy...','....y....','....y....'],
cloud:['.....gggg.....','..ggwwwwwgg...','.gwwwwwwwwwgg.','gwwwwwwwwwwwwg','.gggggggggggg.']};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sprite(el){
 const m=S[el.dataset.px];if(!m)return;
 const cv=document.createElement('canvas');cv.width=m[0].length;cv.height=m.length;
 const x=cv.getContext('2d');
 m.forEach((row,j)=>[...row].forEach((ch,i)=>{if(C[ch]){x.fillStyle=C[ch];x.fillRect(i,j,1,1)}}));
 const s=+el.dataset.s||4;cv.style.width=cv.width*s+'px';cv.style.height=cv.height*s+'px';
 cv.className='px';cv.setAttribute('aria-hidden','true');el.appendChild(cv);el.dataset.d=1;
}
let io;
function mount(){
 document.querySelectorAll('[data-px]:not([data-d])').forEach(sprite);
 if(RM)return;
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('main .lift:not(.rv)').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
}
function burst(x,y){
 const cols=Object.values(C).slice(1,7);
 for(let i=0;i<24;i++){
  const d=document.createElement('i'),s=4+4*(i%3),a=Math.random()*6.28,r=40+Math.random()*90;
  d.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${cols[i%cols.length]};pointer-events:none;z-index:60`;
  document.body.appendChild(d);
  d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px)`,opacity:0}],{duration:700,easing:'steps(7)'}).onfinish=()=>d.remove();
 }
}
if(!RM){
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"].bg-p,a.bg-p,button.bg-p'))burst(e.clientX,e.clientY)});
 if(matchMedia('(pointer:fine)').matches){let t=0;const cols=[C.b,C.c,C.v,C.r];
  document.addEventListener('pointermove',e=>{const n=performance.now();if(n-t<45)return;t=n;
   const d=document.createElement('i');
   d.style.cssText=`position:fixed;left:${e.clientX-3}px;top:${e.clientY-3}px;width:6px;height:6px;background:${cols[(n/45|0)%4]};pointer-events:none;z-index:60`;
   document.body.appendChild(d);d.animate([{opacity:.9},{opacity:0,transform:'translateY(10px)'}],{duration:500,easing:'steps(5)'}).onfinish=()=>d.remove()});}
}
window.PX={mount};
})();
