(()=>{
 if(parent===window)return;
 const product=document.querySelector('.counter-product-image');
 if(product){
  product.style.background='url(assets/fvsport-tinder/top-rise-yellow.jpg) center 25% /cover';
  document.querySelector('.counter-product-copy').innerHTML='<b>НОВАЯ КОЛЛЕКЦИЯ</b><h1>Топ Rise</h1><p>Лимонный · 5 500 ₽</p><p style="background:black;color:white;padding:16px;text-align:center">В корзину</p>'
 }
 let previous='';
 function measure(){
  const el=document.documentElement;
  const w=Math.max(innerWidth,el.scrollWidth),h=Math.max(innerHeight,el.scrollHeight);
  if(previous===w+'x'+h)return;
  previous=w+'x'+h;
  parent.postMessage({type:'olly-size',w,h},'*')
 }
 new ResizeObserver(measure).observe(document.body);
 window.addEventListener('resize',measure);
 window.addEventListener('load',measure);
 window.addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='measure-olly'){previous='';measure()}});
 document.fonts.ready.then(measure);
 measure()
})();
const form18=document.querySelector('#cw-lead-form');
if(form18){
 const btn=document.createElement('button');
 btn.type='button';btn.className='step18';
 const toggle=value=>{
  document.body.classList.toggle('details18',value);
  btn.textContent=value?'← Изменить параметры':'Оставить заявку →'
 };
 toggle(false);
 btn.onclick=()=>toggle(!document.body.classList.contains('details18'));
 form18.before(btn);
 document.querySelector('#cw-reset-action').addEventListener('click',()=>toggle(false))
}
