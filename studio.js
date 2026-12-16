'use strict';
const $=s=>document.querySelector(s), stage=$('main'), modal=$('dialog');
const tg='https://t.me/AuraCastProject', mail='auracast2511@gmail.com', privacy='https://auracast2511-alt.github.io/auracast-landing/privacy.html';
const glyphs={
 windows:'M2 4l9-1v8H2zm11-1.3L22 1.5V11h-9zM2 13h9v8l-9-1zm11 0h9v9.5l-9-1.2z',
 telegram:'M21.9 4.3c.4-1.7-1-2-2.2-1.5L2.4 9.5c-1.8.7-1.8 1.6-.4 2l4.5 1.4 10.3-6.5c.5-.3 1-.2.5.3L9 14.2l-.3 4.6c.5 0 .7-.2 1-.5l2.2-2.1 4.7 3.5c.9.5 1.6.2 1.9-.9z',
 play:'M7 4.8v14.4q0 1.4 1.3.6l11.2-7.1q1-.7 0-1.4L8.3 4.2Q7 3.4 7 4.8',
 globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0 M2.5 12h19M12 2.5c5.2 4 5.2 15 0 19-5.2-4-5.2-15 0-19Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cross:'M5 5l14 14M19 5 5 19', back:'M14 6l-6 6 6 6', next:'M10 6l6 6-6 6',
 screen:'M2 4h20v13H2zm6 17h8m-4-4v4',layers:'M2 7l10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5',
 window:'M3 4h18v16H3zM3 9h18M6 6.5h.3m2.5 0h.3',camera:'M2 6h13v12H2zm13 4 7-4v12l-7-4',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 1 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3',
 share:'M8 12H3m18-7h-5l-6 7 6 7h5M3 9v6m15-13v6m0 8v6',
 chat:'M20 3H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3v3l5-3h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM7 9h10M7 13h6',
 audio:'M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4',film:'M2 5h20v14H2zm5 0v14M17 5v14M2 10h5m-5 4h5m10-4h5m-5 4h5',
 bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0M12 3V2',
 theme:'M13 21a9 9 0 1 1 8-11c1 6-7 1-7 6 0 2 3 4-1 5ZM7 10v.4m3-4v.4m5 0v.4',
 chip:'M5 5h14v14H5zm4 4h6v6H9zM8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3M19 8h3m-3 8h3',
 gpu:'M2 5h20v13H2zm5 13v2h9v-2M12 11.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 10h3m-3 3h3',
 cloud:'M6 19a5 5 0 0 1-.5-10 7 7 0 0 1 13.4 1.6A4.2 4.2 0 0 1 18 19Z',
 person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 book:'M12 6q-5-3-10-2v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
 bag:'M3 7h18v13H3zm5 0V4h8v3M3 12q9 4 18 0m-9 1v3',
 users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a8 7 0 0 1 16 0m-1-17q6 4 0 8m2 3q3 1 3 6',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6', check:'M4 12l5 5 11-11',pause:'M8 5v14M16 5v14',copy:'M8 8h12v13H8zM4 16V3h12'
};
const icons='windows layers share screen chat audio camera film bell theme chip gpu cloud person book bag users windows'.split(' ');
const icon=k=>k?'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" '+(['telegram','windows','play'].includes(k)?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"')+'><path d="'+glyphs[k]+'"/></svg>':'';
const colors=['a78bff','79b8ff','c594ff','9cabff','ffab7b','e9b880','74baff','ffad7d','79afff','ff9cb5','f1ba8c','b9ca89','89baff','abbcff','e7b369','ffb590','c2aaff','91beff'];
const pad=i=>String(i+1).padStart(2,'0');
const indexFromURL=()=>Math.max(0,art.findIndex(x=>x[0]===location.hash.slice(1)));
let i=indexFromURL(),lang='ru',state={},frozen=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{if(localStorage.getItem('aura-language')==='en')lang='en'}catch{}
const tr=(a,b)=>lang==='ru'?a:b, name=n=>copy[lang][n][0];
const btn=(action,text,key='',cls='',attrs='')=>'<button type="button" class="'+cls+'" data-act="'+action+'" '+attrs+'>'+icon(key)+text+'</button>';
const link=(url,text,key='',cls='')=>'<a class="'+cls+'" href="'+url+'" '+(url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':'')+'>'+icon(key)+text+'</a>';
const contact=(topic,text,cls='primary')=>link('mailto:'+mail+'?subject='+encodeURIComponent('AuraCast — '+topic),text,'mail',cls);
const goLink=(n,text,cls='',key='')=>'<a href="#'+art[n][0]+'" data-act="go'+n+'" class="'+cls+'">'+icon(key)+text+'</a>';
const press=v=>'aria-pressed="'+Boolean(v)+'"';
const ctl=(act,text,key,on)=>btn(act,text,key,'option',press(on));
const label=t=>'aria-label="'+t+'" title="'+t+'"';
function background(){
 let lines='';
 for(let k=0;k<23;k++){
  const path='M-50 '+(600+k*6)+' C330 '+(930-k*9)+' 560 '+(790-k*7)+' 910 '+(480+k*5)+' S1320 '+(195+k*17)+' 1510 '+(325+k*9);
  lines+='<path d="'+path+'" stroke-width="'+(k===4?1.8:.7)+'" opacity="'+(k===4?.62:.26-k*.008)+'"/>';
 }
 $('#wave').innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 1440 900"><defs><linearGradient id="tint"><stop stop-color="currentColor" stop-opacity=".35"/><stop offset=".23" stop-color="currentColor" stop-opacity=".08"/><stop offset=".56" stop-color="currentColor"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs><g stroke="url(#tint)" fill="none">'+lines+'</g></svg>';
 let dots='';for(let j=0;j<90;j++)dots+='<i style="left:'+(j*37.42%100)+'%;top:'+(j*j*2.731%100)+'%;--size:'+(1+j%4*.5)+'px;animation-delay:-'+j*.83+'s;animation-duration:'+(5+j%8)+'s"></i>';
 $('#dust').innerHTML=dots;
}
function chrome(){
 const sections=[[0,0],[1,9],[10,12],[14,14],[15,15]];
 const labels=tr(['Студия','Возможности','Технологии','О проекте','Инвесторам'],['Studio','Features','Technology','About','Investors']);
 $('header').innerHTML=goLink(0,'<img alt="" src="logo.png">AuraCast','brand')+
 '<nav>'+sections.map(([a,b],n)=>goLink(a,labels[n],(i>=a&&i<=b||n===3&&[13,16,17].includes(i))?'selected':'')).join('')+'</nav><div class="tools">'+
 btn('lang',tr('EN','RU'),'globe','language',label(tr('Switch to English','Переключить на русский')))+link(tg,'Telegram','telegram','tg')+btn('menu','','grid','mobileMenu',label(tr('Все разделы','All sections')))+'</div>';
 const to=(i+1)%18;
 $('footer').innerHTML=btn('menu',tr('Все разделы','All sections'),'grid','all')+
 '<div class="counter"><b>'+pad(i)+'</b><span>/</span>18</div><nav class="rail" aria-label="'+tr('Экраны','Pages')+'">'+art.map((a,n)=>'<button data-act="go'+n+'" class="'+(n===i?'current':n<i?'past':'')+'" '+label(pad(n)+' · '+name(n))+(n===i?' aria-current="step"':'')+'></button>').join('')+'</nav>'+
 '<div class="step">'+goLink(to,'<small>'+tr('Далее','Next')+'</small>'+name(to),'coming')+btn('prev','','back','round',label(tr('Назад','Previous')))+btn('next','','next','round',label(tr('Далее','Next')) )+'</div>';
}
function output(){
 const platforms=['Twitch','YouTube','Kick'];
 const total=state.channels.reduce((sum,n)=>sum+[6.16,9.16,8.16][n],0);
 return '<div class="options">'+platforms.map((p,n)=>ctl('net'+n,p,state.channels.includes(n)?'check':'',state.channels.includes(n))).join('')+'</div><div class="result" aria-live="polite">1080p60 · '+total.toFixed(2).replace('.',tr(',','.'))+tr(' Мбит/с на отправку',' Mbps upload')+'</div><small>'+tr('Включая звук 160 кбит/с на канал. Добавьте запас на служебный трафик.','Includes 160 kbps audio per channel. Allow headroom for overhead.')+'</small>';
}
const themes=['Obsidian','Aura Bloom','Kagemusha','Voron FM'];
function controls(){
 const more=(ref,ru,en,k='book')=>btn(ref,tr(ru,en),k,'secondary');
 const toggle=(a,b,k)=>btn('toggle',state.on?b:a,k,'secondary',press(state.on));
 const telegram=link(tg,tr('Открыть Telegram','Open Telegram'),'telegram','primary');
 switch(i){
 case 0:return goLink(17,tr('Получить бету','Get beta access'),'primary','windows')+goLink(1,tr('Изучить студию','Explore studio'),'secondary','layers');
 case 1:return '<div class="options">'+tr(['Экран','Окно','Камера'],['Display','Window','Camera']).map((v,n)=>ctl('source'+n,v,['screen','window','camera'][n],state.source===n)).join('')+'</div><small>'+tr(['В кадр попадёт весь выбранный монитор.','Зрители увидят только выбранное окно приложения.','Изображение веб-камеры можно наложить на игру.'],['The full selected display is captured.','Only the selected app window is captured.','Place your webcam feed over the game.'])[state.source]+'</small>';
 case 2:return output();
 case 3:return toggle(tr('Развернуть пульт','Expand panel'),tr('Свернуть пульт','Collapse panel'),'screen');
 case 4:return btn('message',tr('Добавить сообщение','Add message'),'chat','secondary')+'<small>'+tr('Пример чата в студии','Example studio chat')+'</small>';
 case 5:return ['game','voice'].map((k,n)=>'<label class="volume">'+icon(n?'mic':'audio')+tr(['Игра','Голос'],['Game','Voice'])[n]+'<input type="range" min="0" max="100" data-mix="'+k+'" value="'+state[k]+'"><output>'+state[k]+'%</output></label>').join('')+'<small>'+tr('Пример настройки без воспроизведения звука','Silent mixer demo')+'</small>';
 case 6:return toggle(tr('Показать поверх игры','Show over game'),tr('Скрыть пример','Hide example'),'camera');
 case 7:return toggle(tr('Показать обрезку','Preview a trim'),tr('Скрыть пример','Hide example'),'film');
 case 8:return toggle(tr('Показать уведомление','Show alert'),tr('Скрыть уведомление','Hide alert'),'bell');
 case 9:return '<div class="options themes">'+themes.map((v,n)=>ctl('theme'+n,v,'',state.theme===n)).join('')+'</div><small>'+tr('Пример палитры','Palette preview')+' · '+tr(['Графит и холодное серебро','Пудровые и розовые оттенки','Японская тушь и красный лак','Ночной синий и янтарный'],['Graphite and silver','Soft pinks and blush','Japanese ink and red lacquer','Midnight blue and amber'])[state.theme]+'</small>';
 case 10:return more('core','Как устроена студия','Explore architecture','chip');
 case 11:return more('encode','Характеристики','Video and audio specs','gpu');
 case 12:return more('cloud','Как передаётся сигнал','Trace the signal','cloud')+goLink(2,tr('Расчёт трафика','Upload estimate'),'plain');
 case 13:return telegram+contact(tr('Бета-доступ','Beta access'),tr('Поддержка','Support'),'secondary');
 case 14:return more('vision','Результаты и планы','Tests and plans')+goLink(15,tr('Инвесторам','Investors'),'plain');
 case 15:return btn('partners',tr('Бизнес-модель','Business model'),'bag','primary')+more('pilot','План пилота','Pilot plan')+contact(tr('Демонстрация и партнёрство','Demo and partnership'),tr('Связаться с основателем','Contact the founder'),'plain');
 case 16:return telegram+link('https://www.threads.com/@auracast.project','Threads','','secondary')+contact(tr('Отзыв о бете','Beta feedback'),tr('Сообщить об ошибке','Report an issue'),'plain');
 case 17:return telegram+link(privacy,tr('Конфиденциальность','Privacy policy'),'','plain');
 }
}

// The chat artwork is 1180 × 819. Keep the platform badge anchored to its avatar.
const kickBadge = `<svg class="kick-badge" viewBox="0 0 1180 819" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="kick-green" x2="0" y2="1">
   <stop stop-color="#98ff65"/><stop offset=".34" stop-color="#53fc18"/><stop offset="1" stop-color="#39c311"/>
  </linearGradient>
 </defs>
 <g transform="translate(381.5 484.5) rotate(-3)">
  <ellipse rx="39" ry="37.5" fill="#152518"/>
  <ellipse rx="37.5" ry="36" fill="url(#kick-green)" stroke="#d4ffbd" stroke-opacity=".48" stroke-width="1.5"/>
  <path fill="#101214" transform="translate(-20 -21) scale(4.8 4.65)" d="M0 0H3V2H4V1H5V0H8V3H7V4H6V5H7V6H8V9H5V8H4V7H3V9H0Z"/>
 </g>
</svg>`;
// Match the perspective of the top and left edges of the display in 09-overlays.
const liveBadge = `<svg class="live" viewBox="0 0 1180 915" preserveAspectRatio="none" role="img" aria-label="LIVE">
 <g transform="matrix(1 .080 .081 1 170 94)">
  <rect width="124" height="50" rx="9" fill="#ed233b"/>
  <circle cx="20" cy="25" r="8" fill="white"/>
  <path fill="white" d="M39 12h6v21h12v5H39z M61 12h6v26h-6z M70 12h6.5l6.5 19 6.5-19H96l-10 26h-6z M99 12h17v5h-11v5h10v5h-10v6h11v5H99z" transform="translate(-3 0)"/>
 </g>
</svg>`;
function extra(){
 switch(i){
 case 1:return '<div class="focus f'+state.source+'">'+icon(['screen','window','camera'][state.source])+'</div>';
 case 3:return state.on?'<div class="deck"><b>LIVE</b> 00:42:18 '+icon('mic')+icon('camera')+icon('chat')+'</div>':'';
 case 4:return kickBadge+'<div class="bubble" aria-live="polite"><b>'+['Twitch · Max','Kick · Leo','YouTube · Lina'][state.chat]+'</b>'+tr(['Привет! Во что играем?','Звук отличный!','Будет запись?'],['Hi! What are we playing?','Sounds great!','Will there be a replay?'])[state.chat]+'</div>';
 case 5:return '<div class="meters">'+['game','voice'].map(k=>'<div><i id="'+k+'" style="width:'+state[k]+'%"></i></div>').join('')+'</div>';
 case 6:return state.on?'<div class="pip"><div></div></div>':'';
 case 7:return state.on?'<div class="trim"><label>'+tr('Начало','Start')+'<input type="range" min="0" max="59" data-cut="start" value="'+state.start+'"></label><label>'+tr('Конец','End')+'<input type="range" min="1" max="60" data-cut="end" value="'+state.end+'"></label><output>'+duration()+'</output></div>':'';
 case 8:return liveBadge+(state.on?'<div class="alert">'+icon('bell')+tr('Новая подписка','New subscriber')+'</div>':'');
 case 9:return '<div class="swatches">'+[['#18191f','#5b6270','#bec4cb'],['#c76b95','#edb2cc','#ffe2ed'],['#252326','#b51a24','#f1e2c9'],['#1a2636','#466893','#efac5d']][state.theme].map(v=>'<i style="background:'+v+'"></i>').join('')+'</div>';
 default:return '';
 }
}
function duration(){return (state.end-state.start)+tr(' сек.',' sec');}
function color(){
 const c=i===9?['a7b3d3','ef97bb','fa847f','efae75'][state.theme]:colors[i];
 document.body.style.setProperty('--tone','#'+c);
}
function facts(){
 if(i!==15)return '';
 const words=tr(['недели','авторов','эфиров'],['weeks','creators','streams']);
 return '<div class="facts" aria-label="'+tr('План пилота','Proposed pilot')+'">'+[4,10,20].map((number,n)=>'<div><b>'+number+'</b> '+words[n]+'</div>').join('')+'</div>';
}
function display(direction=0){
 const [id,file,ru,en,w,h]=art[i], [menu,title,description]=copy[lang][i];
 document.documentElement.lang=lang;
 document.title=menu+' — AuraCast Studio';
 document.body.dataset.id=id;document.body.classList.toggle('frozen',frozen);
 color();chrome();
 const eyebrow=i===15?tr('План пилотного проекта','Pilot proposal'):i===0?'AuraCast Studio':i===17?'Windows 10 / 11 · x64':menu;
 const tag=i?'h2':'h1';
 stage.innerHTML='<section id="'+id+'" aria-labelledby="headline" style="--dir:'+direction+'"><div class="copy"><div class="eyebrow">'+(i===0?'<i></i>':icon(icons[i]))+eyebrow+'</div><'+tag+' id="headline">'+title.replace('|','<br><em>')+'</em></'+tag+'><p>'+description+'</p>'+facts()+'<div class="actions">'+controls()+'</div>'+(i===0?'<div class="meta">Windows 10 / 11 · x64<span></span>'+tr('Закрытая бета','Closed beta')+'</div>':'')+'</div>'+
 '<div class="visual"><figure style="--ratio:'+w/h+'"><img class="sticker" alt="'+tr(ru,en)+'" src="'+file+'" width="'+w+'" height="'+h+'" draggable="false"><div id="overlay">'+extra()+'</div></figure></div></section>';
 if(direction)stage.firstChild.classList.add('arrive');
 stage.scrollTop=0;$('#announce').textContent=pad(i)+' / 18 · '+menu;
 const next=new Image();next.src=art[(i+1)%18][1];
}
function move(n,push=true){
 if(modal.open)modal.close();
 n=(n+18)%18;
 const dir=n===i?0:n===(i+1)%18?1:n===(i+17)%18?-1:Math.sign(n-i);
 const focus=document.activeElement?.dataset?.act;
 i=n;state={on:false,source:0,channels:[0,1],chat:0,game:35,voice:78,theme:0,start:10,end:36};
 if(push&&location.hash!=='#'+art[i][0]){try{history.pushState(null,'','#'+art[i][0])}catch{location.hash=art[i][0]}}
 display(dir);
 if(focus&&['next','prev','lang'].includes(focus))$('[data-act="'+focus+'"]').focus({preventScroll:true});
 else if(focus)stage.focus({preventScroll:true});
}
function panel(key){
 let body='', heading='',menu=key==='menu';
 if(menu){
  heading=tr('Все разделы','All sections');
  const groups=[[0,4],[5,9],[10,13],[14,17]];
  body='<div class="groups">'+groups.map(([a,b],n)=>'<div><h3>'+tr(['Студия и эфир','Звук и видео','Технологии и доступ','Проект'],['Studio','Audio and video','Technology and access','Project'])[n]+'</h3>'+art.map((v,j)=>j<a||j>b?'':goLink(j,name(j),j===i?'chosen':'',icons[j])).join('')+'</div>').join('')+'</div>'+
  '<div class="contacts">'+link(tg,'Telegram','telegram')+link('https://www.threads.com/@auracast.project','Threads')+link('mailto:'+mail,mail,'mail')+link(privacy,tr('Конфиденциальность','Privacy policy'))+btn('motion',tr(frozen?'Включить анимацию':'Отключить анимацию',frozen?'Enable motion':'Pause motion'),frozen?'play':'pause','motion')+'</div>';
 }else{
  const [title,...rows]=info[key];heading=tr(...title);
  body='<div class="details">'+rows.map(([a,b,c,d])=>'<article><h3>'+tr(a,b)+'</h3><p>'+tr(c,d)+'</p></article>').join('')+'</div>';
  if(['partners','pilot'].includes(key)){
   body+='<div class="actions">'+contact(tr('Демонстрация для партнёров','Partner demo'),tr('Запросить показ','Request demo'))+btn(key==='partners'?'pilot':'partners',key==='partners'?tr('План пилота','Pilot plan'):tr('Инвесторам','Investor brief'),'','secondary')+'</div><div class="address">'+mail+btn('copy',tr('Скопировать','Copy'),'copy')+'</div>';
  }else{
   const target={core:11,encode:2,cloud:10,vision:15}[key];
   body+=goLink(target,name(target),'secondary',icons[target]);
  }
 }
 modal.className=menu?'menu':'sheet';
 modal.innerHTML='<div class="panel"><div class="cap"><h2 id="modalName">'+heading+'</h2>'+btn('close','','cross','round',label(tr('Закрыть','Close')))+'</div>'+body+'</div>';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('.cap button').focus({preventScroll:true});
}
function update(a){
 color();
 const hadFocus=document.activeElement.closest('.actions');
 $('.actions').innerHTML=controls();$('#overlay').innerHTML=extra();
 if(hadFocus)document.querySelector('[data-act="'+a+'"]')?.focus({preventScroll:true});
}
document.addEventListener('click',async e=>{
 if(e.target===modal){modal.close();return}
 const el=e.target.closest('[data-act]');if(!el||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const a=el.dataset.act; e.preventDefault();
 if(a.startsWith('go'))return move(+a.slice(2));
 if(a==='prev'||a==='next')return move(i+(a==='next'?1:-1));
 if(a==='close')return modal.close();
 if(a==='menu'||info[a])return panel(a);
 if(a==='motion'){frozen=!frozen;document.body.classList.toggle('frozen',frozen);el.innerHTML=icon(frozen?'play':'pause')+tr(frozen?'Включить анимацию':'Отключить анимацию',frozen?'Enable motion':'Pause motion');return}
 if(a==='lang'){
  lang=tr('en','ru');try{localStorage.setItem('aura-language',lang)}catch{}
  display();$('[data-act="lang"]').focus({preventScroll:true});return
 }
 if(a==='copy'){
  try{await navigator.clipboard.writeText(mail);el.textContent=tr('Скопировано','Copied')}
  catch{const range=document.createRange();range.selectNodeContents(el.parentNode.firstChild);getSelection().removeAllRanges();getSelection().addRange(range);el.textContent=tr('Адрес выделен','Address selected')}
  return
 }
 const j=Number(a.slice(-1));
 if(a.startsWith('net'))state.channels=state.channels.includes(j)?state.channels.filter(x=>x!==j):[...state.channels,j];
 if(a.startsWith('source'))state.source=j;
 if(a.startsWith('theme'))state.theme=j;
 if(a==='message')state.chat=(state.chat+1)%3;
 if(a==='toggle')state.on=!state.on;
 update(a)
});
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.mix,d=el.dataset.cut;
 if(k){state[k]=+el.value;el.nextElementSibling.textContent=el.value+'%';$('#'+k).style.width=el.value+'%'}
 if(d){el.value=d==='start'?Math.min(+el.value,state.end-1):Math.max(+el.value,state.start+1);state[d]=+el.value;$('.trim output').textContent=duration()}
});
window.addEventListener('hashchange',()=>move(indexFromURL(),false));
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input'))return;
 const dest={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:17,PageUp:i-1,PageDown:i+1}[e.key];
 if(dest!==undefined){e.preventDefault();move(dest)}
});
let touch,wheelTime=0,wall=0,sum=0;
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1&&!e.target.closest('input,button,a')?e.touches[0]:null},{passive:true});
stage.addEventListener('touchend',e=>{
 if(!touch||modal.open)return;
 const x=touch.clientX-e.changedTouches[0].clientX,y=touch.clientY-e.changedTouches[0].clientY;
 if(Math.abs(x)>46&&Math.abs(x)>1.45*Math.abs(y))move(i+Math.sign(x));
 touch=null;
},{passive:true});
stage.addEventListener('touchcancel',()=>touch=null);
stage.addEventListener('wheel',e=>{
 if(modal.open||e.ctrlKey||e.target.closest('input'))return;
 const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
 if(!horizontal&&stage.scrollHeight>stage.clientHeight+1)return;
 e.preventDefault();
 const now=performance.now(),delta=(horizontal?e.deltaX:e.deltaY)*(e.deltaMode?20:1);
 if(now-wheelTime>160)sum=0;wheelTime=now;
 if(now<wall)return;
 sum+=delta;
 if(Math.abs(sum)>38){const n=i+Math.sign(sum);if(n>=0&&n<18)move(n);sum=0;wall=now+620;}
},{passive:false});
background();move(i,false);
