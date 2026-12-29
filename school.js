'use strict';
// Day two: school life, a local wallet, inventory, lessons and a persistent checkpoint.
const SAVE_KEY='magic-in-secret:school-save-v2';
const schoolOwn=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
const ITEMS={
 cake:{name:'Шоколадный торт',icon:'🍰',price:10,kind:'food'},
 fries:{name:'Картофель фри',icon:'🍟',price:20,kind:'food'},
 waffle:{name:'Гонконгская вафля',icon:'🧇',price:10,kind:'food'},
 tea:{name:'Бабл-ти',icon:'🧋',price:100,kind:'drink'},
 water:{name:'Вода',icon:'💧',kind:'drink'},
 snack:{name:'Волшебный перекус',icon:'🥐',kind:'food'},
 dress:{name:'Праздничный наряд',icon:'👗',price:100,kind:'clothes'},
 swim:{name:'Купальный костюм',icon:'🏊',price:10,kind:'clothes'},
 book:{name:'Книга магии',icon:'📚',price:80,kind:'book'},
};
const LESSONS=[
 {title:'Химия',icon:'⚗️',location:'classroom',detail:'Смешивай волшебные растворы.'},
 {title:'История',icon:'📜',location:'classroom',detail:'Узнай тайны школы.'},
 {title:'Физкультура',icon:'🌟',location:'clearing',detail:'Поймай магические звёзды.'},
 {title:'Перемена',icon:'🍀',location:'schoolHall',detail:'Отдохни, сходи в библиотеку или к автомату.'},
 {title:'ИЗО',icon:'🎨',location:'classroom',detail:'Восстанови узор на витраже.'},
 {title:'Бассейн',icon:'🏊',location:'pool',detail:'Собери жемчужинки в воде.'},
];
const SCHOOL_NAMES={schoolHall:'Общий зал',cafeteria:'Столовая',library:'Библиотека',clearing:'Волшебная поляна',classroom:'Учебный класс',pool:'Бассейн',corridor:'Коридор спален',bedroom:'Твоя спальня'};
const SCHOOL_ICONS={schoolHall:'🏰',cafeteria:'🍽️',library:'📚',clearing:'🌿',classroom:'🪄',pool:'💧',corridor:'🚪',bedroom:'🛏️'};
const SCHOOL_SCENES=new Set(Object.keys(SCHOOL_NAMES));
let schoolDay=1,schoolModal=false,schoolPanel='',bag=[],ownedOutfits={uniform:true,dress:false,swim:false},outfit='uniform',need='',
 breakfastDone=false,traysTotal=5,traysCleaned=0,trayHeld=false,lessonIndex=0,lessonResults=[],magicStats={power:1,control:1,energy:1},
 trained=false,magicForm=false,magicGlowUntil=0,dayComplete=false,schoolNearby=null,lessonRun=null,schoolMsg='',saveAvailable=false;
function resetSchool(){
 schoolDay=1;schoolModal=false;schoolPanel='';bag=Array(8).fill(null);ownedOutfits={uniform:true,dress:false,swim:false};outfit='uniform';need='';
 breakfastDone=false;traysTotal=5;traysCleaned=0;trayHeld=false;lessonIndex=0;lessonResults=[];magicStats={power:1,control:1,energy:1};trained=false;
 magicForm=false;magicGlowUntil=0;dayComplete=false;schoolNearby=null;lessonRun=null;schoolMsg='';$('#schoolCover').hidden=true;resetWinter();syncSchoolUI();
}
function safeSave(){
 if(!started||!playerName)return;
 const data={version:2,playerName,playerHeight,selChar,ability,shape,hatResult,galleons,chessRewarded,
  schoolDay,scene,phase,x:P.x,bag,ownedOutfits,outfit,need,breakfastDone,traysTotal,traysCleaned,
  lessonIndex,lessonResults,magicStats,trained,dayComplete,...winterSave()};
 try{if(typeof localStorage!=='undefined'){localStorage.setItem(SAVE_KEY,JSON.stringify(data));saveAvailable=true;$('#continueGame').hidden=false}}catch(e){}
}
function readSave(){
 try{const x=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');
  return x&&x.version===2&&typeof x.playerName==='string'&&schoolOwn(roomInfo,x.ability)&&Number.isFinite(x.galleons)?x:null;
 }catch{return null}
}
function clearSave(){try{localStorage.removeItem(SAVE_KEY)}catch{}saveAvailable=false;$('#continueGame').hidden=true}
function restoreSchool(){
 const s=readSave();if(!s){toast('Сохранение не найдено');return}
 resetSchool();playerName=s.playerName.slice(0,24);selChar=clamp(Math.round(Number(s.selChar)||0),0,2);playerHeight=clamp(Number(s.playerHeight)||155,135,175);
 ability=s.ability;shape=['Волк','Дракон','Кролик'].includes(s.shape)?s.shape:'Волк';hatResult=['Волшебница','Фея'].includes(s.hatResult)?s.hatResult:'';
 galleons=Math.max(0,Math.floor(s.galleons));chessRewarded=!!s.chessRewarded;
 bag=Array.from({length:8},(_,i)=>schoolOwn(ITEMS,s.bag?.[i])?s.bag[i]:null);
 ownedOutfits={uniform:true};for(const key of Object.keys(ITEMS))if(['clothes','accessory'].includes(ITEMS[key].kind))ownedOutfits[key]=!!s.ownedOutfits?.[key];outfit=ownedOutfits[s.outfit]&&(s.outfit==='uniform'||ITEMS[s.outfit]?.kind==='clothes')?s.outfit:'uniform';restoreWinter(s);
 need=['food','drink'].includes(s.need)?s.need:'';breakfastDone=!!s.breakfastDone;traysTotal=clamp(Number(s.traysTotal)||5,3,5);traysCleaned=clamp(Number(s.traysCleaned)||0,0,traysTotal);
 lessonIndex=clamp(Number(s.lessonIndex)||0,0,LESSONS.length);lessonResults=Array.isArray(s.lessonResults)?s.lessonResults.slice(0,LESSONS.length).map(x=>['done','skipped'].includes(x)?x:null):[];
 for(const k of Object.keys(magicStats))magicStats[k]=clamp(Number(s.magicStats?.[k])||1,1,9);
 trained=!!s.trained;dayComplete=!!s.dayComplete;schoolDay=clamp(Math.round(Number(s.schoolDay)||1),1,5);
 $('#name').value=playerName;$('#heightRange').value=playerHeight;$('#heightValue').textContent=playerHeight+' см';renderSetup();syncWallet();started=true;
 $('#setup').hidden=true;$('#game').hidden=false;$('#choiceCover').hidden=true;stopChess();window.scrollTo(0,0);initAudio();
 if(schoolDay>=2){enterSchool(s.phase==='morning'?'cafeteria':SCHOOL_SCENES.has(s.scene)?s.scene:'cafeteria');P.x=clamp(Number(s.x)||170,60,widths[scene]-60);schoolNearby=null;syncSchoolUI()}
 else{const sc=['outside','sorting','common','corridor','bedroom'].includes(s.scene)?s.scene:'outside';enterScene(sc);
  if(sc==='bedroom'&&s.phase==='roomRested')showMorningPrompt();
 }
 last=performance.now();requestAnimationFrame(frame);toast('Продолжаем твою историю!');safeSave();
}
function syncSchoolUI(){
 $('#schoolTools').hidden=!started;$('#day2Tools').hidden=schoolDay<2;
 $('#bagCount').textContent=bag.filter(Boolean).length+'/8';
 $('#needBadge').hidden=!need;$('#needBadge').textContent=need==='food'?'🍽️ Хочется есть':'💧 Хочется пить';
 $('#schoolWallet').textContent=String(galleons);
 $('#schoolAction').hidden=!schoolNearby||schoolDay<2||schoolModal;
 if(schoolNearby)$('#schoolAction').textContent=schoolNearby.label+' · E';
 $('#magicButton').hidden=schoolDay<2||!['clearing','pool','bedroom'].includes(scene);
 $('#magicButton').textContent=magicForm?'Вернуть облик ✨':'Магия ✨';
 if(schoolDay>=2)$('#step').textContent='День '+schoolDay;
}
function schoolElement(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e}
function schoolButton(label,action,cls='school-btn',disabled=false){
 const b=schoolElement('button',cls,label);b.type='button';b.disabled=disabled;b.onclick=()=>{if(b.disabled)return;fx();action()};return b
}
function schoolContent(){return $('#schoolContent')}
function schoolText(parent,text,cls='school-description'){parent.append(schoolElement('p',cls,text))}
function schoolRow(parent){const d=schoolElement('div','school-row');parent.append(d);return d}
function schoolGrid(parent,cls='school-grid'){const d=schoolElement('div',cls);parent.append(d);return d}
function schoolNotice(txt){schoolMsg=txt;$('#schoolNotice').textContent=txt;$('#schoolNotice').hidden=!txt;syncSchoolUI()}
function openSchoolPanel(title,panel=''){
 if(chessActive||timerActive||!started)return false;
 resetKeys();schoolModal=true;schoolPanel=panel;$('#schoolCover').hidden=false;$('#schoolTitle').textContent=title;
 $('#schoolContent').replaceChildren();schoolNotice('');syncSchoolUI();return true
}
function closeSchoolPanel(force=false){
 if(!force&&lessonRun&&schoolPanel==='lessonPlay'){schoolNotice('Закончи задание или нажми «Пропустить урок».');return}
 schoolModal=false;schoolPanel='';$('#schoolCover').hidden=true;resetKeys();syncSchoolUI();
}
function schoolChanged(){syncWallet();syncSchoolUI();safeSave()}
function emptySlot(){return bag.indexOf(null)}
function addItem(key){const i=emptySlot();if(i<0||!schoolOwn(ITEMS,key))return false;bag[i]=key;return true}
function buyItem(key,price=ITEMS[key]?.price,rerender=null){
 if(!schoolOwn(ITEMS,key)||!Number.isFinite(price)||price<0)return false;
 if(galleons<price){schoolNotice('Не хватает галеонов. Можно заработать, убирая подносы.');return false}
 if(emptySlot()<0){schoolNotice('Рюкзак полон! Освободи одну из восьми ячеек.');return false}
 if(['clothes','accessory'].includes(ITEMS[key].kind)&&ownedOutfits[key]){schoolNotice('Этот наряд уже у тебя.');return false}
 galleons-=price;addItem(key);if(['clothes','accessory'].includes(ITEMS[key].kind))ownedOutfits[key]=true;
 schoolChanged();if(rerender)rerender();schoolNotice(ITEMS[key].name+' теперь в рюкзаке! −'+price+' галеонов.');return true
}
function itemCard(parent,key,action,actionLabel,disabled=false){
 const i=ITEMS[key],card=schoolElement('article','item-card');
 card.append(schoolElement('span','item-icon',i.icon),schoolElement('strong','item-name',i.name));
 if(i.price!==undefined)card.append(schoolElement('small','item-cost','✦ '+i.price+' галеонов'));
 card.append(schoolButton(actionLabel,action,'school-btn',disabled));parent.append(card);return card
}
function openBag(){
 if(!openSchoolPanel('Рюкзак · '+bag.filter(Boolean).length+' / 8','bag'))return;
 const root=schoolContent();schoolText(root,'Здесь можно хранить восемь предметов. Выбери вещь, чтобы использовать её.');
 const grid=schoolGrid(root,'bag-grid');
 bag.forEach((key,i)=>{
  const div=schoolElement('div','bag-slot'+(key?' filled':''));
  if(!key){div.append(schoolElement('span','slot-empty','✧'),schoolElement('small','','Ячейка '+(i+1)))}
  else{const item=ITEMS[key];div.append(schoolElement('span','item-icon',item.icon),schoolElement('strong','',item.name));
   const label=item.kind==='food'?'Съесть':item.kind==='drink'?'Выпить':['clothes','accessory'].includes(item.kind)?'Надеть':'Читать';
   div.append(schoolButton(label,()=>useBag(i),'school-btn compact'));
   div.append(schoolButton(['clothes','accessory'].includes(item.kind)?'В гардероб':'Убрать',()=>{bag[i]=null;schoolChanged();openBag();schoolNotice(['clothes','accessory'].includes(item.kind)?'Наряд сохранён в гардеробе.':'Ячейка свободна.');},'school-btn subtle compact'));
  }grid.append(div);
 });
}
function useBag(i){
 const key=bag[i],item=ITEMS[key];if(!item)return;
 if(item.kind==='accessory'){winterHat=key;schoolChanged();openBag();schoolNotice('Новая шляпа надета!');return}
 if(item.kind==='clothes'){outfit=key;magicForm=false;schoolChanged();openBag();schoolNotice('Ты переоделся в новый наряд!');return}
 if(item.kind==='book'){openBook(i);return}
 bag[i]=null;if(need===item.kind)need='';schoolChanged();openBag();schoolNotice(item.kind==='food'?'Вкусно! Ты перекусил(а).':'Освежает! Ты попил(а).');
}
function openWardrobe(){
 if(!openSchoolPanel('Гардероб','wardrobe'))return;
 const root=schoolContent();schoolText(root,'Выбирай одежду для прогулок, праздников и бассейна. Купленные наряды остаются у тебя.');
 const grid=schoolGrid(root);
 for(const key of ['uniform','dress','swim',...WINTER_DRESSES]){
  const card=schoolElement('article','item-card wardrobe-card'),label=key==='uniform'?'Школьная форма':ITEMS[key].name;
  const cv=document.createElement('canvas');cv.width=180;cv.height=245;cv.setAttribute('aria-label',label);card.append(cv);drawWardrobePreview(cv.getContext('2d'),key);
  card.append(schoolElement('strong','item-name',label));
  if(ownedOutfits[key])card.append(schoolButton(outfit===key?'Надето ✓':'Надеть',()=>{outfit=key;magicForm=false;schoolChanged();openWardrobe()},'school-btn',outfit===key));
  else{card.append(schoolElement('small','item-cost','✦ '+ITEMS[key].price+' галеонов'));card.append(schoolButton('Купить',()=>buyItem(key,ITEMS[key].price,openWardrobe)))}
  grid.append(card);
 }
 appendHatWardrobe(root);
}
function openBreakfast(){
 if(!openSchoolPanel('Столовая · буфет','breakfast'))return;
 const root=schoolContent();schoolText(root,'Не трать все монеты на завтрак! Впереди ещё много интересного.','school-warning');
 const grid=schoolGrid(root);
 for(const key of ['cake','fries','waffle','tea','chips'])itemCard(grid,key,()=>buyItem(key,ITEMS[key].price,openBreakfast),'Купить');
 schoolText(root,'Покупки попадают в рюкзак. Еду и напитки можно использовать когда захочешь.');
 const row=schoolRow(root);row.append(schoolButton('Открыть рюкзак',openBag,'school-btn secondary-school'));
 row.append(schoolButton(breakfastDone?'Убирать подносы →':'Закончить завтрак →',()=>{
  breakfastDone=true;schoolChanged();closeSchoolPanel(true);mission('Помоги убрать подносы или отправляйся на уроки');dialogue('Кира','После завтрака можно помочь убрать подносы — за каждый дают 100 галеонов!',3);openTrays();
 },'school-btn primary-school'));
}
function openTrays(){
 if(!breakfastDone){openBreakfast();return}
 if(!openSchoolPanel('Помощь в столовой','trays'))return;
 const root=schoolContent();schoolText(root,'Возьми поднос со стола, затем поставь его на стойку. За каждый чистый стол — 100 галеонов.');
 const progress=schoolElement('div','school-progress','Подносы: '+traysCleaned+' / '+traysTotal+' · заработано '+(traysCleaned*100)+' ✦');root.append(progress);
 const grid=schoolGrid(root,'tray-grid');
 for(let i=0;i<traysTotal;i++){const done=i<traysCleaned,held=trayHeld&&i===traysCleaned;
  const b=schoolButton(done?'✓ Убрано':held?'Поднос в руках':'🍽️ Поднос '+(i+1),()=>{
    if(trayHeld||i<traysCleaned)return;trayHeld=true;openTrays();schoolNotice('Отлично! Отнеси поднос на стойку.');
  },'tray-tile'+(done?' done':held?' held':''),done||trayHeld);
  // Only the next remaining tray is collected, so a table cannot be reused.
  if(i!==traysCleaned)b.disabled=true;grid.append(b);
 }
 root.append(schoolButton(traysCleaned>=traysTotal?'Столовая чистая!':'Поставить поднос на стойку 🪄',()=>{
  if(!trayHeld||traysCleaned>=traysTotal)return;
  trayHeld=false;traysCleaned++;galleons+=100;schoolChanged();openTrays();schoolNotice('Молодец! +100 галеонов.');
 },'school-btn primary-school wide',!trayHeld||traysCleaned>=traysTotal));
 if(traysCleaned>=traysTotal)schoolText(root,'Спасибо за помощь! Все столы убраны. Можно идти на уроки.','school-success');
 root.append(schoolButton('Расписание уроков →',openSchedule,'school-btn secondary-school wide'));
}
function openVending(){
 if(!openSchoolPanel('Волшебный автомат','vending'))return;
 const root=schoolContent();schoolText(root,'За 100 галеонов автомат случайно выдаст еду или воду. Сюрприз попадёт в рюкзак.');
 const visual=schoolElement('div','vending-illustration','🍎  🥐  💧');root.append(visual);
 root.append(schoolButton('Купить сюрприз · 100 ✦',()=>{
  if(galleons<100){schoolNotice('Нужно ещё '+(100-galleons)+' галеонов.');return}
  if(emptySlot()<0){schoolNotice('В рюкзаке нет свободных ячеек.');return}
  const key=Math.random()<.5?'snack':'water';buyItem(key,100,openVending);schoolNotice('Автомат выдал: '+ITEMS[key].name+'! Открой рюкзак.');
 },'school-btn primary-school wide'));
 root.append(schoolButton('Рюкзак',openBag,'school-btn secondary-school wide'));
}
const STAT_NAMES={power:['Сила','Яркость и сила твоей магии.','✨'],control:['Контроль','Точность волшебных действий.','🎯'],energy:['Выносливость','Больше энергии для магических упражнений.','⚡']};
function openLibrary(){
 if(!openSchoolPanel('Волшебная библиотека','library'))return;
 const root=schoolContent();schoolText(root,'Читай книги, чтобы развивать свою стихию. Одна книга стоит 80 галеонов и позволяет выбрать одно улучшение.');
 const row=schoolRow(root);for(const k of Object.keys(STAT_NAMES))row.append(schoolElement('div','stat-chip',STAT_NAMES[k][2]+' '+STAT_NAMES[k][0]+': '+magicStats[k]));
 const grid=schoolGrid(root);itemCard(grid,'book',()=>buyItem('book',80,openLibrary),'Купить книгу');
 const b=grid.lastElementChild;if(b)b.append(schoolButton('Читать купленную книгу',()=>{const i=bag.indexOf('book');if(i<0){schoolNotice('Сначала купи книгу.');return}openBook(i)},'school-btn secondary-school'));
 schoolText(root,'Одна книга — одно улучшение. Навыки сохраняются.');
}
function openBook(i){
 if(bag[i]!=='book'||!openSchoolPanel('Открытая книга магии','book'))return;
 const root=schoolContent();schoolText(root,'На страницах вспыхивают древние руны. Какую магию хочешь усилить?');
 const grid=schoolGrid(root);
 for(const [k,[name,desc,ico]] of Object.entries(STAT_NAMES)){
  const card=schoolElement('article','item-card');
  card.append(schoolElement('span','item-icon',ico),schoolElement('strong','item-name',name+' · '+magicStats[k]),schoolElement('p','school-description',desc));
  card.append(schoolButton(magicStats[k]>=9?'Максимум':'Изучить +1',()=>{
   if(bag[i]!=='book'||magicStats[k]>=9)return;bag[i]=null;magicStats[k]++;schoolChanged();openBag();schoolNotice(name+' улучшен(а)! Теперь уровень '+magicStats[k]+'.');fx('announce');
  },'school-btn',magicStats[k]>=9));grid.append(card)
 }
}
function openSchoolMap(){
 if(!openSchoolPanel('Карта школы','map'))return;
 const root=schoolContent();schoolText(root,'Выбери место. В каждой локации можно ходить и взаимодействовать с учениками.');
 const grid=schoolGrid(root);
 for(const [loc,name] of Object.entries(SCHOOL_NAMES)){
  if(loc==='corridor'||loc==='bedroom'||!winterAvailable(loc))continue;
  const card=schoolElement('article','item-card');
  card.append(schoolElement('span','item-icon',SCHOOL_ICONS[loc]),schoolElement('strong','item-name',name));
  card.append(schoolButton(scene===loc?'Ты здесь':'Пойти',()=>{closeSchoolPanel(true);enterSchool(loc)},'school-btn',scene===loc));grid.append(card)
 }
 const card=schoolElement('article','item-card');card.append(schoolElement('span','item-icon','🛏️'),schoolElement('strong','item-name','Спальни'));
 card.append(schoolButton(scene==='corridor'?'Ты здесь':'Пойти',()=>{closeSchoolPanel(true);enterSchool('corridor')},'school-btn',scene==='corridor'));grid.append(card);
}
function baseSchoolPoints(){
 if(schoolDay<2)return [];
 if(scene==='schoolHall')return [{x:300,label:'Столовая',action:()=>enterSchool('cafeteria')},{x:650,label:'Библиотека',action:()=>enterSchool('library')},{x:1000,label:'Автомат',action:openVending},{x:1370,label:'Поляна',action:()=>enterSchool('clearing')},{x:1690,label:'Учебный класс',action:()=>enterSchool('classroom')}];
 if(scene==='cafeteria')return [{x:340,label:'Буфет',action:openBreakfast},{x:940,label:'Подносы',action:openTrays},{x:1540,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 if(scene==='library')return [{x:1300,label:'Читать книги',action:openLibrary},{x:170,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 if(scene==='clearing')return [{x:470,label:'Тренировка магии',action:openTraining},{x:1030,label:'Физкультура',action:()=>openLessonAtLocation('clearing')},{x:1510,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 if(scene==='classroom')return [{x:680,label:'Начать урок',action:()=>openLessonAtLocation('classroom')},{x:1360,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 if(scene==='pool')return [{x:700,label:'Занятие в бассейне',action:()=>openLessonAtLocation('pool')},{x:1450,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 if(scene==='bedroom')return [{x:ability==='Русалка'?530:180,label:'Гардероб',action:openWardrobe},{x:1320,label:'Выйти',action:()=>enterSchool('corridor')}];
 if(scene==='corridor')return [...roomDoors.map(d=>({x:d.x,label:roomInfo[d.key].short,action:()=>{if(d.key===ability)enterSchool('bedroom');else toast('🔒 Это чужая спальня!')}})),{x:2840,label:'Общий зал',action:()=>enterSchool('schoolHall')}];
 return [];
}
function updateSchoolProximity(){
 if(schoolDay<2){if(schoolNearby){schoolNearby=null;syncSchoolUI()}return}
 const p=schoolPoints().filter(x=>Math.abs(x.x-P.x)<105&&P.y>floor-65).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0]||null;
 if(p?.label!==schoolNearby?.label){schoolNearby=p;syncSchoolUI()}
}
function activateSchoolPoint(){if(!schoolNearby||schoolModal||chessActive||timerActive)return;resetKeys();fx();schoolNearby.action()}
function enterSchool(loc){
 if(!SCHOOL_SCENES.has(loc)||!winterAvailable(loc))return;
 closeSchoolPanel(true);resetKeys();schoolDay=Math.max(schoolDay,2);widths.schoolHall=schoolDay>=3?2940:1800;leaveWinterRide();schoolNearby=null;magicForm=false;camera=0;P.x=170;P.y=floor;P.vy=0;P.walk=0;P.dir=1;lastDoor=-1;scene=loc;
 $('#placeName').textContent=loc==='bedroom'?roomInfo[ability].name:SCHOOL_NAMES[loc];$('#profile').hidden=true;
 setPhase('schoolFree');
 const words={
 cafeteria:breakfastDone?'Здесь можно перекусить и помочь со столами.':'Не трать все галеоны на завтрак! Подойди к буфету.',
 schoolHall:'Ты можешь ходить на уроки, отдыхать и посещать библиотеку.',
 library:'Книги помогают совершенствовать твою магию. Подойди к столу с книгами.',
 clearing:'Здесь можно безопасно тренировать свою стихию. Попробуй нажать «Магия»!',
 classroom:'Учительница ждёт ученика у учебного стола.',
 pool:'Добро пожаловать в бассейн! Здесь тебя ждут водные упражнения.',
 corridor:'Входить можно только в спальню своей стихии.',
 bedroom:'Твоя спальня. У гардероба можно выбрать другой наряд.'
 };
 mission(loc==='cafeteria'&&!breakfastDone?'Подойди к буфету →':loc==='corridor'?'Найди свою спальню или иди в общий зал':'Исследуй школу · '+(LESSONS[lessonIndex]?.title||'Свободное время'));
 dialogue(loc==='cafeteria'?'Кира':'Учительница',words[loc]||winterWords(loc),loc==='cafeteria'?3:4);resize();syncSchoolUI();updateSchoolProximity();safeSave();fx('door');winterArrival(loc);
}
function showMorningPrompt(){
 setPhase('roomRested');mission('Первый день завершён!');dialogue('Твоя история','Спокойной ночи, '+playerName+'! Завтра ждут новые приключения.','star',wakeSchoolDay);
 $('#next').textContent='Проснуться ☀️';showBanner('ПЕРВЫЙ ДЕНЬ ЗАВЕРШЁН!');safeSave();
}
function wakeSchoolDay(){
 schoolDay=2;magicForm=false;setPhase('morning');mission('Новый день!');dialogue('Учительница','Доброе утро, ребята! Все идём в столовую на завтрак.',4,()=>enterSchool('cafeteria'));$('#next').textContent='В столовую →';
 showBanner('ДЕНЬ 2 · ДОБРОЕ УТРО!');syncSchoolUI();safeSave();
}
function schoolMagic(){
 if(schoolDay<2||schoolModal||!['clearing','pool','bedroom'].includes(scene))return;
 if(ability==='Перевёртыш'||ability==='Русалка')magicForm=!magicForm;
 magicGlowUntil=performance.now()/1000+3+magicStats.energy*.3;fx('announce');
 const msgs={'Фей':'Вокруг тебя вспыхнула пыльца фей!','Вампир':'Лунная магия наполнила тебя силой!','Волшебница':'Сияющее заклинание получилось!','Перевёртыш':magicForm?'Ты превратился в '+shape.toLowerCase()+'!':'Ты снова в школьном облике!','Русалка':magicForm?'У тебя появился волшебный хвост!':'Ты снова в школьном облике!','Любовь':'Тёплые сердца наполнили школу добротой!','Облака':'Вокруг тебя закружились мягкие облака!'};
 toast(msgs[ability]);syncSchoolUI();
}
function openTraining(){
 if(!openSchoolPanel('Тренировка на поляне','training'))return;
 const root=schoolContent();schoolText(root,'Нажми на магические искры, чтобы потренировать свою силу. Твоя стихия: '+ability+'.');
 if(trained){schoolText(root,'Сегодня ты уже получил(а) +1 к контролю. Можно ещё гулять и применять магию.','school-success');root.append(schoolButton('Попробовать магию',()=>{closeSchoolPanel(true);schoolMagic()},'school-btn primary-school'));return}
 let hit=0;const progress=schoolElement('div','school-progress','Искры: 0 / 3');root.append(progress);
 const grid=schoolGrid(root,'spark-grid');for(let i=0;i<5;i++){const b=schoolButton(i%2===0?'✦':'✧',()=>{if(b.disabled)return;b.disabled=true;if(i%2!==0){schoolNotice('Это обычная искра. Ищи золотые звёзды!');return}hit++;progress.textContent='Искры: '+hit+' / 3';if(hit===3&&!trained){trained=true;magicStats.control=Math.min(9,magicStats.control+1);schoolChanged();openTraining();schoolNotice('Тренировка пройдена: +1 к контролю!');fx('announce')}},'spark-tile');grid.append(b)}
}
function openSchedule(){
 if(!openSchoolPanel('Расписание · день '+schoolDay,'schedule'))return;
 const root=schoolContent();
 if(schoolDay>=3)appendWinterSchedule(root);
 if(!breakfastDone){schoolText(root,'Сначала завтрак. После него начнутся уроки.');root.append(schoolButton('В столовую',()=>{closeSchoolPanel(true);enterSchool('cafeteria')},'school-btn primary-school'));return}
 const list=schoolElement('div','lesson-list');root.append(list);
 LESSONS.forEach((l,i)=>{const entry=schoolElement('div','lesson-row'+(i===lessonIndex?' active':''));
  entry.append(schoolElement('span','lesson-icon',l.icon),schoolElement('div','lesson-info',String(i+1)+'. '+l.title));
  if(i<lessonIndex)entry.append(schoolElement('span','lesson-status',lessonResults[i]==='done'?'✓ Пройдено':'Пропуск'));
  else if(i===lessonIndex){const actions=schoolElement('div','lesson-actions');
    actions.append(schoolButton(i===3?'На перемену':'Посетить',()=>goToLesson(i),'school-btn compact'),schoolButton(i===3?'Закончить':'Прогулять',()=>skipLesson(i),'school-btn secondary-school compact'));entry.append(actions);
  }else entry.append(schoolElement('span','lesson-status','Позже'));list.append(entry)
 });
 if(lessonIndex>=LESSONS.length){schoolText(root,'Все занятия закончились. Можно свободно гулять по школе!','school-success');root.append(schoolButton(schoolDay===2?'Завершить второй день 🌙':'Отдохнуть в спальне 🌙',finishSchoolDay,'school-btn primary-school wide'))}
 else schoolText(root,'Пропуск занятия разрешён. Можно продолжить учиться на следующем уроке.');
}
function goToLesson(i){
 if(i!==lessonIndex||!breakfastDone)return;
 const l=LESSONS[i];closeSchoolPanel(true);if(scene!==l.location)enterSchool(l.location);
 if(i===3){openSchoolPanel('Большая перемена','break');const r=schoolContent();schoolText(r,'У тебя есть время заглянуть в библиотеку, прогуляться или перекусить. Когда будешь готов(а), закончи перемену в расписании.');r.append(schoolButton('Погулять',()=>closeSchoolPanel(true),'school-btn primary-school wide'),schoolButton('Закончить перемену',()=>completeLesson(i,true),'school-btn secondary-school wide'));return}
 mission('Подойди к месту урока и нажми «Начать урок».');dialogue('Учительница','Сегодня у нас '+l.title.toLowerCase()+'. '+l.detail,4,()=>beginLesson(i));$('#next').textContent='Начать урок';
}
function openLessonAtLocation(loc){
 if(!breakfastDone){openSchedule();return}
 if(LESSONS[lessonIndex]?.location===loc&&lessonIndex!==3)beginLesson(lessonIndex);else openSchedule()
}
function skipLesson(i){
 if(i!==lessonIndex)return;
 completeLesson(i,i===3);
}
const QUIZZES={
 0:[
  ['Как получить фиолетовое зелье?',['🔴 Красное + 🔵 синее','🟡 Жёлтое + 🔵 синее','🔴 Красное + 🟡 жёлтое'],0],
  ['Как получить зелёное зелье?',['🔴 Красное + 🟡 жёлтое','🟡 Жёлтое + 🔵 синее','🔴 Красное + 🔵 синее'],1],
  ['Как получить оранжевое зелье?',['🟡 Жёлтое + 🔵 синее','🔴 Красное + 🔵 синее','🔴 Красное + 🟡 жёлтое'],2]
 ],
 1:[
  ['Где распределяют новых учеников?',['В библиотеке','В зале со шляпой','В бассейне'],1],
  ['Что помогает ученикам развивать магию?',['Волшебные книги','Чужие спальни','Только шахматы'],0],
  ['Какое главное правило тайной школы?',['Разговаривать на уроке','Бросать книги','Беречь тайну магии'],2]
 ],
 4:[
  ['Продолжи узор: 🌙 ✦ 🌙 ✦ …',['🌙','🌸','💧'],0],
  ['Продолжи ряд: 🔵 🟡 🔵 🟡 …',['🟣','🔵','🟢'],1],
  ['Какая фигура завершит витраж: ◆ ● ▲ ◆ ● …',['◆','●','▲'],2]
 ]
};
function beginLesson(i){
 if(i!==lessonIndex||i===3||!breakfastDone)return;
 if(!openSchoolPanel(LESSONS[i].icon+' '+LESSONS[i].title,'lessonPlay'))return;
 lessonRun={i,step:0,hits:0,picked:new Set()};renderLesson();
}
function renderLesson(){
 if(!lessonRun||lessonRun.i!==lessonIndex)return;
 const {i,step,hits}=lessonRun,l=LESSONS[i];const root=schoolContent();root.replaceChildren();
 schoolText(root,l.detail);const total=QUIZZES[i]?.length||3;
 root.append(schoolElement('div','school-progress','Задание: '+Math.min(total,QUIZZES[i]?step+1:hits)+' / '+total));
 if(QUIZZES[i]){
  const [prompt,options,correct]=QUIZZES[i][step];root.append(schoolElement('h3','question',prompt));
  const grid=schoolGrid(root,'answer-grid');
  options.forEach((answer,k)=>grid.append(schoolButton(answer,()=>{
   if(k!==correct){schoolNotice('Не совсем. Попробуй ещё раз!');return}
   schoolNotice('Правильно!');lessonRun.step++;fx('announce');if(lessonRun.step>=total){completeLesson(i,true);return}renderLesson();
  },'school-btn answer-btn')));
 }else{
  const gems=i===2?['✦','☁️','✦','🍃','✦','☁️']:['🐚','🫧','🐚','🐟','🐚','🫧'];
  schoolText(root,i===2?'Найди три золотые звезды среди облаков и листьев.':'Найди три жемчужные раковины среди пузырьков.');
  if(i===5&&!ownedOutfits.swim)schoolText(root,'Школа выдала временную спортивную форму для урока. Свой купальный костюм можно купить в гардеробе за 10 галеонов.');
  const grid=schoolGrid(root,'spark-grid');if(magicStats.control>=3)schoolText(root,'Твой контроль магии подсвечивает нужные цели.');gems.forEach((gem,k)=>grid.append(schoolButton(lessonRun.picked.has(k)?'✓':gem,()=>{
   if(lessonRun.picked.has(k))return;
   if(k%2){schoolNotice('Ищи '+(i===2?'золотые звёзды':'раковины')+'!');return}
   lessonRun.picked.add(k);lessonRun.hits++;if(lessonRun.hits>=3){completeLesson(i,true);return}renderLesson();schoolNotice('Отлично!');
  },'spark-tile'+(magicStats.control>=3&&k%2===0?' guided':''),lessonRun.picked.has(k))))
 }
 root.append(schoolButton('Прогулять урок',()=>completeLesson(i,false),'school-btn secondary-school wide'));
}
function completeLesson(i,attended){
 if(i!==lessonIndex||i>=LESSONS.length)return;
 lessonRun=null;lessonResults[i]=attended?'done':'skipped';lessonIndex++;
 if(attended&&i!==3){need=Math.random()<.5?'food':'drink';magicGlowUntil=performance.now()/1000+2}
 schoolChanged();closeSchoolPanel(true);
 if(attended&&i!==3){
  showBanner('УРОК ЗАВЕРШЁН!');mission(need==='food'?'После урока захотелось есть':'После урока захотелось пить');
  dialogue('Учительница','Молодец! Урок окончен. Можешь перекусить, попить или продолжить учёбу.',4);
  if(openSchoolPanel('Урок завершён!','afterLesson')){
   const root=schoolContent();schoolText(root,need==='food'?'Тебе захотелось есть. Можно съесть что-нибудь из рюкзака или купить сюрприз в автомате.':'Тебе захотелось пить. Можно выпить напиток из рюкзака или купить сюрприз в автомате.','school-warning');
   const row=schoolRow(root);row.append(schoolButton('Рюкзак',openBag),schoolButton('Автомат · 100 ✦',openVending));root.append(schoolButton('Продолжить →',openSchedule,'school-btn primary-school wide'));
  }
 }else{mission(i===3?'Перемена закончилась':'Урок пропущен');openSchedule()}
}
function finishSchoolDay(){
 if(lessonIndex<LESSONS.length)return;
 dayComplete=true;closeSchoolPanel(true);enterSchool('bedroom');mission('День '+schoolDay+' завершён!');winterBedtime();safeSave();
}
function setupSchool(){
 resetSchool();saveAvailable=!!readSave();$('#continueGame').hidden=!saveAvailable;$('#continueGame').onclick=restoreSchool;
 $('#schoolClose').onclick=()=>closeSchoolPanel();$('#bagButton').onclick=openBag;$('#mapButton').onclick=openSchoolMap;
 $('#wardrobeButton').onclick=openWardrobe;$('#scheduleButton').onclick=openSchedule;$('#magicButton').onclick=schoolMagic;$('#schoolAction').onclick=activateSchoolPoint;
 window.addEventListener('keydown',e=>{if(e.code==='Escape'&&schoolModal){closeSchoolPanel();return}if(e.code==='KeyE'&&started&&schoolDay>=2&&!schoolModal&&!chessActive&&!timerActive){e.preventDefault();activateSchoolPoint()}});
 window.addEventListener('pagehide',safeSave);
}
