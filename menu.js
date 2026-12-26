(() => {
 const WHATSAPP='249115194075',CURRENCY='ج.س';
 const drinks=[
 {name:'قهوة سودانية (جبنة)',en:'Sudanese Jebena Coffee',desc:'بالزنجبيل أو الهيل',enDesc:'With ginger or cardamom',price:1500,type:'hot',icon:'☕'},
 {name:'قهوة تركية',en:'Turkish Coffee',desc:'مغلية على نار هادئة',enDesc:'Slow brewed',price:2000,type:'hot',icon:'☕'},
 {name:'قهوة عربية',en:'Arabic Coffee',desc:'بالهيل',enDesc:'With cardamom',price:2000,type:'hot',icon:'♨'},
 {name:'إسبريسو',en:'Espresso',desc:'جرعة مركزة',enDesc:'A concentrated shot',price:2000,type:'hot',icon:'◉'},
 {name:'دبل إسبريسو',en:'Double Espresso',desc:'جرعتان',enDesc:'A double shot',price:3000,type:'hot',icon:'◉'},
 {name:'أمريكانو',en:'Americano',desc:'إسبريسو مع ماء ساخن',enDesc:'Espresso with hot water',price:2500,type:'hot',icon:'☕'},
 {name:'ماكياتو',en:'Macchiato',desc:'إسبريسو مع لمسة رغوة',enDesc:'Espresso with a touch of foam',price:2500,type:'hot',icon:'☕'},
 {name:'كورتادو',en:'Cortado',desc:'إسبريسو وحليب بالتساوي',enDesc:'Equal espresso and milk',price:3000,type:'hot',icon:'☕'},
 {name:'كابتشينو',en:'Cappuccino',desc:'حليب ورغوة كثيفة',enDesc:'Milk with rich foam',price:3500,type:'hot',icon:'☕'},
 {name:'لاتيه',en:'Latte',desc:'حليب كثير وطعم ناعم',enDesc:'Smooth and milky',price:3500,type:'hot',icon:'🥛'},
 {name:'فلات وايت',en:'Flat White',desc:'قهوة أقوى مع حليب ناعم',enDesc:'Bold coffee with silky milk',price:3500,type:'hot',icon:'☕'},
 {name:'موكا',en:'Mocha',desc:'قهوة وشوكولاتة وحليب',enDesc:'Coffee, chocolate and milk',price:4000,type:'hot',icon:'🍫'},
 {name:'قهوة مقطرة (V60)',en:'V60 Pour Over',desc:'ترشيح يدوي',enDesc:'Hand-poured filter coffee',price:3500,type:'hot',icon:'♨'},
 {name:'قهوة فرنش برس',en:'French Press',desc:'نقع وضغط',enDesc:'Immersion brewed',price:3000,type:'hot',icon:'☕'},
 {name:'آيس أمريكانو',en:'Iced Americano',desc:'منعشة بالثلج',enDesc:'Refreshing over ice',price:3000,type:'cold',icon:'🧊'},
 {name:'آيس لاتيه',en:'Iced Latte',desc:'حليب بارد وثلج',enDesc:'Cold milk and ice',price:4000,type:'cold',icon:'🥛'},
 {name:'سبانيش لاتيه مثلج',en:'Iced Spanish Latte',desc:'بالحليب المكثف',enDesc:'With condensed milk',price:4500,type:'cold',icon:'🧋'},
 {name:'كولد برو',en:'Cold Brew',desc:'منقوعة على البارد',enDesc:'Slow steeped cold coffee',price:4000,type:'cold',icon:'🧊'},
 {name:'فرابتشينو',en:'Frappuccino',desc:'قهوة مخفوقة بالثلج',enDesc:'Blended coffee over ice',price:4500,type:'cold',icon:'🧋'},
 {name:'أفوغاتو',en:'Affogato',desc:'آيسكريم مع إسبريسو',enDesc:'Ice cream with espresso',price:4500,type:'cold',icon:'🍨'}
 ];
 const list=document.getElementById('menu-list');if(!list)return;
 let active='all',query='',lang=document.documentElement.lang||'ar';
 const format=n=>new Intl.NumberFormat(lang==='ar'?'en-US':'en-US').format(n);
 function render(){lang=document.documentElement.lang||'ar';const filtered=drinks.filter(d=>(active==='all'||d.type===active)&&((lang==='ar'?d.name+' '+d.desc:d.en+' '+d.enDesc).toLowerCase().includes(query.toLowerCase())));list.innerHTML='';if(!filtered.length){const empty=document.createElement('div');empty.className='empty-state';empty.textContent=lang==='ar'?'لم نعثر على مشروب بهذا الاسم.':'No drinks found. Try another search.';list.append(empty);return}
 filtered.forEach(d=>{const name=lang==='ar'?d.name:d.en,desc=lang==='ar'?d.desc:d.enDesc;const li=document.createElement('article');li.className='menu-item';const info=document.createElement('div');info.className='menu-item-info';const icon=document.createElement('span');icon.className='drink-icon';icon.textContent=d.icon;const text=document.createElement('div');const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.textContent=desc;text.append(h,p);info.append(icon,text);const side=document.createElement('div');side.className='menu-item-side';const price=document.createElement('div');price.className='price';price.textContent=format(d.price)+' ';const currency=document.createElement('small');currency.textContent=CURRENCY;price.append(currency);const order=document.createElement('a');order.className='order-link';order.target='_blank';order.rel='noopener';order.textContent=lang==='ar'?'اطلب الآن ↗':'Order now ↗';const message=lang==='ar'?`السلام عليكم، أود طلب ${name} بسعر ${format(d.price)} ${CURRENCY} من كافيه الركن الهادي.`:`Hello, I would like to order ${name} for ${format(d.price)} ${CURRENCY} from Rukn Alhadi Café.`;order.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;side.append(price,order);li.append(info,side);list.append(li)})}
 document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');b.classList.add('active');active=b.dataset.type;render()}));
 document.getElementById('menu-search')?.addEventListener('input',e=>{query=e.target.value;render()});
 document.addEventListener('rukn:language',e=>{lang=e.detail.lang;render()});render();
})();