const $=s=>document.querySelector(s);
const canvas=$('canvas'),ctx=canvas.getContext('2d'),lights=$('.lights'),form=$('form'),phone=$('[type=tel]');
let w,h,frame;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const flakes=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()**3,phase:Math.random()*6}));
function draw(t){
 ctx.clearRect(0,0,w,h);

 const width=w,height=h;
 ctx.save();ctx.beginPath();ctx.rect(0,0,width,height);ctx.clip();
 for(const f of flakes.slice(0,Math.floor(width*height/3200))){
  const x=f.x*width+14*Math.sin(t*.00065+f.phase);
  const y=(f.y*height+t*(.012+.033*f.r))%height;
  ctx.globalAlpha=.38*(.45+.55*f.r);
  ctx.fillStyle='white';ctx.beginPath();
  const r=.7+f.r*2.2;
  if(f.r>.82){
   const g=ctx.createRadialGradient(x,y,0,x,y,r*2);g.addColorStop(0,'white');g.addColorStop(1,'#fff0');ctx.fillStyle=g;
  }
  ctx.arc(x,y,f.r>.82?r*2:r,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
 if(!reduced.matches)frame=requestAnimationFrame(draw);
}
function decorate(){
 cancelAnimationFrame(frame);
 w=canvas.clientWidth;h=canvas.clientHeight;
 const scale=Math.min(devicePixelRatio,2);
 canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale);
 const loops=w>600?3:2,n=loops*7;
 lights.innerHTML='<svg viewBox="0 0 '+loops*100+' 52" preserveAspectRatio="none"><path fill="none" stroke="#26231d" stroke-width="1.6" vector-effect="non-scaling-stroke" d="M0 -3'+' q50 44 100 0'.repeat(loops)+'"/></svg>';
 for(let k=0;k<n;k++){
  const i=document.createElement('i'),x=(k+.5)/n,u=x*loops%1;
  i.style.cssText='left:calc('+100*x+'% - 4px);top:'+(1+88*u*(1-u))+'px;--angle:'+(u-.5)*46+'deg;animation-delay:-'+k*1.73+'s;color:'+'#ffbd50';
  lights.append(i);
 }
 draw(performance.now());
}
new ResizeObserver(decorate).observe($('article'));
reduced.addEventListener('change',decorate);
const deadline=new Date(new Date().getFullYear()+1,0,1);
function tick(){
 const t=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 document.querySelectorAll('.clock b').forEach((el,i)=>el.textContent=String(Math.floor(t/[86400,3600,60,1][i])%[1000,24,60,60][i]).padStart(2,'0'));
 if(!t){$('.submit').disabled=true;$('.submit').textContent='Акция завершена'}
 return t;
}
tick();setInterval(tick,1000);
phone.oninput=()=>phone.setCustomValidity(/^\d{7,15}$/.test(phone.value.replace(/\D/g,''))?'':'Проверьте номер телефона');
form.onsubmit=e=>{e.preventDefault();if(!tick())return;form.hidden=true;$('#done').hidden=false};
$('#done button').onclick=()=>{form.reset();form.hidden=false;$('#done').hidden=true};
