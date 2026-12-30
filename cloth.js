const c=document.querySelector('canvas'),ctx=c.getContext('2d'),buttons=[...document.querySelectorAll('.swatches button')];
let mode=0;
const folds=document.querySelector('#folds');
for(let i=1;i<20;i++){
 const t=i/20, x=68+264*t;
 folds.insertAdjacentHTML('beforeend','<path d="M'+(153+94*t)+' 62L'+x+' '+(210+108*t*(1-t))+'" />')
}
const {sin,cos,exp,PI}=Math;
function render(){
 const w=c.width=Math.min(1500,Math.round(c.clientWidth*2)),h=c.height=Math.min(1700,Math.round(c.clientHeight*2));
 if(!w||!h)return;
 const img=ctx.createImageData(w,h),a=img.data,scale=960/w;
 const rgb=[[102,110,79],[72,84,93],[215,76,27]][mode];
 let seed=7141;
 for(let y=0;y<h;y++){
 const Y=(y-h*.5)*scale;
 for(let x=0;x<w;x++){
 const X=x*scale-480;
 let u=X*.84+Y*.543, v=Y*.84-X*.543;
 u+=22*sin(v*.006)+9*sin(.012*v+.003*u);
 const r=u+18*sin(.012*v+u*.007)+7*sin(.013*v-.014*u);
 let light=.87+.26*sin(r*.016+.8)+.15*sin(.034*r+.004*v)+.08*cos(.067*r+.003*v)+.13*sin(.019*v+.009*u)-.00032*Y-.00021*X;
 light*=1-.59*exp(-((u-105)**2)/700)-.28*exp(-((u+108)**2)/260);
 if(Math.abs(u)<100)light=(.94+.18*cos(.023*u)+.13*sin(.011*v)-u*.0016+.075*sin(.038*v+.008*u))*(.72+.42*exp(-((u+93)**2)/40)+.23*exp(-((u-88)**2)/48));
 const band=Math.abs(u)<98;
 let U=u+.65*sin(v*.017)+.45*sin(.03*u),V=v+3*sin(u*.04)+.5*sin(.021*v);
 const p=band?6:4.3, m=PI/p;
 const weave=sin(U*m)*sin(V*m);
 let tex=mode===1?cos((U+V)*m):weave;
 light*=.95+.14*tex+.105*cos(2*U*m)+.093*cos(2*V*m)+.06*sin(U*3*m);
 if(!mode&&!band)light*=1+.14*exp(-35*sin(U*m/11)**2)+.16*exp(-32*sin(V*m/11)**2);
 let color=rgb;
 const d=Math.abs(Math.abs(u)-74+1.2*sin(.017*v));
 light*=1-.53*exp(-d*d/21);
 if(d<3.1&&Math.abs(sin(v*.155))>.15){
 color=mode===2?[48,43,34]:[255,118,47];light=.77+.3*cos(d*.8)+.13*sin(v*3+u);
 }
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 const n=(seed/4294967296-.5)*25;
 let i=(y*w+x)*4;
 for(let k=0;k<3;k++)a[i++]=color[k]*light+n;
 a[i]=255;
 }}
 ctx.putImageData(img,0,0);
 ctx.save();ctx.translate(w*.5,h*.49);ctx.scale(1/scale,1/scale);ctx.rotate(.574);
 ctx.shadowColor='#0009';ctx.shadowBlur=12;ctx.shadowOffsetY=6;ctx.fillStyle='#171a16';ctx.fillRect(-104,-58,208,116);ctx.shadowColor='transparent';
 for(let j=-56;j<58;j+=2){ctx.fillStyle='#ffffff0b';ctx.fillRect(-104,j,208,1)}
 ctx.strokeStyle='#737465';ctx.setLineDash([5,4]);ctx.strokeRect(-96,-50,192,100);
 ctx.fillStyle='#f3f0da';ctx.font='bold 53px Arial';ctx.fillText('M33',-76,10);ctx.fillStyle='#ff6425';ctx.fillRect(51,-28,21,38);ctx.font='bold 14px monospace';ctx.fillStyle='#dadbca';ctx.fillText('MARIO RUIZ  /  CA',-75,34);ctx.restore();
}
buttons.forEach((b,i)=>b.onclick=()=>{
 mode=i;buttons.forEach(el=>el.setAttribute('aria-pressed',el===b));
 document.querySelector('#name').textContent=['Ripstop','Twill','Plain weave'][i];
 document.querySelector('.caption small').textContent='0'+(i+1)+' / 03';render()
});
let timer;new IntersectionObserver(([entry],observer)=>{if(entry.isIntersecting){observer.disconnect();new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(render,70)}).observe(c.parentNode)}},{rootMargin:"250px"}).observe(c);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 c.onpointermove=e=>c.style.filter='brightness('+(1.15-.25*e.offsetY/c.clientHeight)+')';
 c.onpointerleave=()=>c.style.filter='';
}
document.querySelector('#puzzle').addEventListener('toggle',function start(){
 if(this.open){this.removeEventListener('toggle',start);const script=document.createElement('script');script.src='nest.js';document.body.append(script)}
});
