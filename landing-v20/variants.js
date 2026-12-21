(()=>{
const host=$('#choice22'),all=$('#all22');
const sectors22=[
 ['Клининг',[2,19,27,28,29,12,52]],['Магазины',[16,18,1,4,3,20,33,52,12]],['Автодилеры',dealerIds],['Салоны',salonIds],['Ремонт',[25,26,21]],['Мебель',[24,20,22]],['Недвижимость',estateIds],['Туризм',[14,4,10]],['Онлайн-школы',schoolIds],['Фитнес',fitnessIds],['Доставка',[5,6,9]],['Опт',[23,10,5]]
];
const tabs=(rows,key)=>`<div class="pills22">${rows.map(([name],i)=>`<button data-${key}="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`;
host.innerHTML=`<div class="head"><h2>Виджеты для вашего бизнеса</h2><button class="full22">Все ${items.length} виджетов ↗</button></div>
<p class="lead">Выберите свою сферу и попробуйте виджеты на примере вашего бизнеса.</p>
${tabs(sectors22,'industry')}
<div id="items22" class="grid"></div>
<div class="help22"><div><strong>Какой виджет подойдёт вам?</strong><p>Пришлите ссылку на сайт. Подскажем, что добавить и где разместить.</p></div><a class="primary" href="#contact">Подобрать виджет ↗</a></div>`;
const area=$('#items22');
function industry(i){
 if(i===2){
  const extra=[52,12];
  area.innerHTML=dealerIds.map(id=>`<article><button data-demo="${id}">${dealerArt(id)}<span class="caption"><strong>${collection21[id].name}</strong><small>${benefits[id]}</small></span></button></article>`).join('')
  + extra.map(id=>`<article><button data-demo="${id}">${id===12?dealerRatingCover28():dealerMessengersCover28()}<span class="caption"><strong>${findItem(id).name}</strong><small>${benefits[id]}</small></span></button></article>`).join('')
  + '<article><a class="custom28" href="#contact"><span>↗</span><strong>Нужен другой виджет?</strong><small>Подберём решение для вашего автосалона</small></a></article>';
  area.querySelector('.custom28').onclick=()=>choose('Автодилеры · Индивидуальный виджет');
  return
 }
 if(i===1){area.innerHTML=sectors22[i][1].map(retailCard).join("");return}
 area.innerHTML=sectors22[i][1].map(id=>{
  if(i===0&&id===12) return `<article><button data-demo="${id}">${ratingCover23()}<span class="caption"><strong>${findItem(id).name}</strong><small>Клиент нажимает на рейтинг и читает отзывы прямо на сайте</small></span></button></article>`;
  if(i===0&&id===52) return `<article><button data-demo="${id}">${cleanMessengersCover23()}<span class="caption"><strong>${findItem(id).name}</strong><small>${benefits[id]}</small></span></button></article>`;
  return `<article><button data-demo="${id}">${art18(id)}<span class="caption"><strong>${store24[id]?.name||clean23[id]?.name||findItem(id).name}</strong><small>${benefits[id]}</small></span></button></article>`;
 }).join('');
}
function press(b){
 for(const el of b.parentElement.children)el.setAttribute('aria-pressed',el===b)
}
const initial=({shops:1,dealers:2,salons:3,estate:6,schools:8,fitness:9})[new URLSearchParams(location.search).get('industry')]||0;
industry(initial);
press(host.querySelector('[data-industry="'+initial+'"]'));
function showAll(show){
 host.hidden=show;all.hidden=!show;
 if(show){
 tab=0;onlySaved=false;search.value='';$('#goal').value=$('#sector').value=0;expanded=true;render()
 }
 $('#library').scrollIntoView()
}
$('.full22').onclick=()=>showAll(true);
$('.back22').onclick=()=>showAll(false);
host.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if('industry'in d){press(b);industry(+d.industry)}

});
if(location.hash==='#library')document.fonts.ready.then(()=>requestAnimationFrame(()=>$('#library').scrollIntoView()));
})();
const endShop25=end25();
function retailClock(){
 const label=document.querySelector('.shop4 b');
 if(label)label.textContent=time25(endShop25)
}
new MutationObserver(retailClock).observe(document.querySelector('#items22'),{childList:true});

retailClock();setInterval(retailClock,1000);
