const colors20=[
 ['Лимонный','top-rise-yellow',34,'#f4db62'],
 ['Голубой','top-impuls-goluboy',21,'#9cc9df'],
 ['Зелёный','top-spotlight-green',16,'#7db9a0']
];
function proof20(id,demo=false){
 const action=(text,cls)=>demo?'<button class="'+cls+'">'+text+'</button>':'<span class="'+cls+'">'+text+'</span>';
 if(id===12)return `<span class="frame20 geo20">
 <svg class="pin20" viewBox="0 0 52 66" aria-hidden="true"><path fill="#fc4539" d="M26 65Q23 54 12 46A25 25 0 1 1 40 46Q29 54 26 65Z"/><circle cx="26" cy="25" r="10" fill="white"/></svg>
 <span class="rating20">
 <span class="brand20"><span>Яндекс</span> Карты</span>
 <span class="score20">4,8 <span><span class="stars20" aria-label="4,8 из 5">★★★★★</span>128 отзывов</span></span>
 ${action('Посмотреть отзывы ↗','read20')}</span></span>`;
 return `<span class="frame20 shop20"><span class="product20">
 <img class="model20" src="../demo/widgets/assets/fvsport-tinder/top-rise-yellow.jpg" alt="${demo?'Топ Rise, лимонный':''}">
 <span class="copy20"><span class="tag20">Топ Rise</span><span class="price20">5 500 ₽</span>
 <span class="variant20">Лимонный</span>
 <span class="swatches20">${colors20.map(([color,,,hex],i)=>demo?`<button aria-label="${color}" aria-pressed="${!i}" style="--spot:${hex}"></button>`:`<i style="--spot:${hex}"></i>`).join('')}</span>
 ${action('В корзину','cart20')}</span>
 <span class="count20" aria-live="polite"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 1 1 8 0v3M9 15l2 2 4-5"/></svg><span>За неделю <span class="number20">34 покупки</span></span></span>
 </span></span>`
}
