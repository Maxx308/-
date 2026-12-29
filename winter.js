'use strict';
// Winter chapters, activities and the additional magic families.
const WINTER_DRESSES=['winter1','winter2','winter3','winter4','winter5'];
const WINTER_HATS=['hat1','hat2','hat3'];
const ORNAMENTS=12;
Object.assign(ITEMS,{
 chips:{name:'Чипсы',icon:'🥔',price:20,kind:'food'},
 winter1:{name:'Ледяная звезда',icon:'👗',price:200,kind:'clothes'},
 winter2:{name:'Розовый рассвет',icon:'👗',price:200,kind:'clothes'},
 winter3:{name:'Золотое сияние',icon:'👗',price:200,kind:'clothes'},
 winter4:{name:'Изумрудная сказка',icon:'👗',price:200,kind:'clothes'},
 winter5:{name:'Новогодний бал',icon:'👗',price:200,kind:'clothes'},
 hat1:{name:'Красная праздничная шляпа',icon:'🎅',price:40,kind:'accessory'},
 hat2:{name:'Ледяная шляпа',icon:'🎩',price:40,kind:'accessory'},
 hat3:{name:'Звёздная шляпа',icon:'✨',price:40,kind:'accessory'}
});
Object.assign(SCHOOL_NAMES,{winterHall:'Новогодний зал',snowyard:'Школьный двор',playground:'Детская площадка',park:'Зимний парк'});
Object.assign(SCHOOL_ICONS,{winterHall:'🎄',snowyard:'❄️',playground:'🛝',park:'🐴'});
for(const l of Object.keys(SCHOOL_NAMES))SCHOOL_SCENES.add(l);
const PETS={
 'Вампир':['Летучая мышка','🦇','Ночка'],
 'Перевёртыш':['Лисёнок','🦊','Искорка'],
 'Волшебница':['Сова','🦉','Звёздочка'],
 'Фей':['Бабочка','🦋','Лепесток'],
 'Русалка':['Морской конёк','🐠','Капелька'],
 'Любовь':['Котёнок','🐱','Сердечко'],
 'Облака':['Живое облачко','☁️','Пушинка']
};
let ornaments=[],winterHat='',snowSeen=false,petVisits=0,ponyUntil=0,feedUntil=0,feedKind='',playUntil=0,playKind='';
function resetWinter(){ornaments=Array(ORNAMENTS).fill(false);winterHat='';snowSeen=false;petVisits=0;leaveWinterRide();feedUntil=0;feedKind='';playUntil=0;playKind=''}
function winterSave(){return {ornaments,winterHat,snowSeen,petVisits}}
function restoreWinter(s){ornaments=Array.from({length:ORNAMENTS},(_,i)=>!!s.ornaments?.[i]);winterHat=WINTER_HATS.includes(s.winterHat)&&ownedOutfits[s.winterHat]?s.winterHat:'';snowSeen=!!s.snowSeen;petVisits=Math.max(0,Number(s.petVisits)||0)}
function winterAvailable(loc){return loc==='winterHall'?schoolDay>=4:['snowyard','park','playground'].includes(loc)?schoolDay>=3:true}
function winterWords(loc){return ({winterHall:'Ёлка ждёт твоих игрушек. За каждую новую игрушку — 10 галеонов!',snowyard:'Посмотри, как красиво выпал первый снег! Отсюда можно пройти в парк и на площадку.',playground:'Покачайся на качелях или прокатись с горки.',park:'Здесь можно покататься на пони за 100 галеонов и покормить птиц или уточек.'})[loc]||'Исследуй школу!'}
function winterArrival(loc){
 if(loc==='snowyard'&&schoolDay===3&&!snowSeen){snowSeen=true;showBanner('ПЕРВЫЙ СНЕГ!');dialogue('Кира','Смотри, первый снег! Давай погуляем. Завтра принесут ёлку!',3);safeSave()}
 if(loc==='bedroom'&&dayComplete)winterBedtime();
}
function winterBedtime(){
 const txt=schoolDay===2?'Ты справился с новым школьным днём. Завтра ждёт сюрприз!':schoolDay===3?'Первый снег укрыл школу. Завтра все будут наряжать ёлку!':schoolDay===4?'Ёлка сияет, завтра Новый год!':'С Новым годом! Теперь можно свободно гулять по академии.';
 dialogue('Твоя история',txt,'star',schoolDay<5?advanceWinterDay:null);
 if(schoolDay<5)$('#next').textContent='Проснуться ☀️';
 showBanner('ДЕНЬ '+schoolDay+' ЗАВЕРШЁН!');
}
function winterReady(){return schoolDay===2?dayComplete:schoolDay===3?snowSeen:schoolDay===4?ornaments.every(Boolean):false}
function advanceWinterDay(){
 if(!winterReady()){if(schoolDay===3)enterSchool('snowyard');else if(schoolDay===4)enterSchool('winterHall');toast(schoolDay===3?'Сначала посмотри на первый снег!':'Сначала наряди ёлку!');return}
 if(schoolDay>=5)return;
 schoolDay++;dayComplete=false;breakfastDone=false;traysTotal=3+Math.floor(Math.random()*3);traysCleaned=0;trayHeld=false;lessonIndex=0;lessonResults=[];trained=false;need='';lessonRun=null;magicForm=false;
 enterSchool(schoolDay===3?'snowyard':schoolDay===4?'winterHall':'schoolHall');
 if(schoolDay===3){showBanner('ДЕНЬ 3 · ПЕРВЫЙ СНЕГ');dialogue('Кира','Первый снег! В школе появились десять новых учеников. Давай погуляем!',3)}
 if(schoolDay===4){showBanner('ДЕНЬ 4 · НАРЯЖАЕМ ЁЛКУ');dialogue('Учительница','Ребята, завтра Новый год. За каждую игрушку на ёлке вы получите 10 галеонов!',4,openTree);$('#next').textContent='Нарядить ёлку 🎄'}
 if(schoolDay===5){showBanner('С НОВЫМ ГОДОМ!');dialogue('Кира','С Новым годом! Школа сияет огнями. Пусть в новом году будет много волшебства!',3)}
 schoolChanged()
}
function appendWinterSchedule(root){
 const title=schoolDay===3?'Первый снег':schoolDay===4?'Подготовка к Новому году':'Новогодние каникулы';
 schoolText(root,title,'school-success');
 const row=schoolRow(root);
 if(schoolDay===3)row.append(schoolButton('Погулять во дворе ❄️',()=>enterSchool('snowyard')));
 if(schoolDay===4)row.append(schoolButton('Нарядить ёлку '+ornaments.filter(Boolean).length+'/'+ORNAMENTS,()=>enterSchool('winterHall')));
 if(schoolDay<5)row.append(schoolButton(winterReady()?'Завершить день 🌙':'Следующий день 🔒',()=>{if(winterReady()){dayComplete=true;enterSchool('bedroom');winterBedtime();safeSave()}},'school-btn primary-school',!winterReady()));
}
function appendHatWardrobe(root){
 root.append(schoolElement('h3','','Шляпы'));
 const grid=schoolGrid(root);
 for(const key of WINTER_HATS){
  const card=schoolElement('article','item-card wardrobe-card'),cv=document.createElement('canvas');cv.width=180;cv.height=132;cv.setAttribute('aria-label',ITEMS[key].name);
  card.append(cv);drawHatPreview(cv.getContext('2d'),key);card.append(schoolElement('strong','item-name',ITEMS[key].name));
  if(ownedOutfits[key])card.append(schoolButton(winterHat===key?'Надето ✓':'Надеть',()=>{winterHat=key;schoolChanged();openWardrobe()},'school-btn',winterHat===key));
  else card.append(schoolElement('small','item-cost','✦ 40 галеонов'),schoolButton('Купить',()=>buyItem(key,40,openWardrobe)));
  grid.append(card);
 }
 root.append(schoolButton('Снять шляпу',()=>{winterHat='';schoolChanged();openWardrobe()},'school-btn secondary-school',!winterHat));
}
function schoolPoints(){
 const door=(x,label,dest)=>({x,label,door:true,action:()=>enterSchool(dest)});
 const act=(x,label,action)=>({x,label,action});
 if(schoolDay<2)return [];
 if(scene==='winterHall')return [door(110,'Общий зал','schoolHall'),act(900,'Нарядить ёлку',openTree),door(1670,'Двор','snowyard')];
 if(scene==='snowyard')return [door(150,'Школа','schoolHall'),door(650,'Площадка','playground'),door(1250,'Парк','park'),...(schoolDay>=4?[door(1680,'Ёлка','winterHall')]:[])];
 if(scene==='playground')return [door(150,'Двор','snowyard'),act(550,'Качели',()=>playgroundActivity('swing')),act(1080,'Горка',()=>playgroundActivity('slide')),door(1460,'Парк','park')];
 if(scene==='park')return [door(150,'Двор','snowyard'),act(1280,'Пони · 100',openPony),act(950,'Покормить птиц',()=>feedPark('bird')),act(520,'Покормить уточек',()=>feedPark('duck')),door(1660,'Площадка','playground')];
 let pts=baseSchoolPoints();
 // Existing navigation points receive real visible doors.
 for(const p of pts)if(['Столовая','Библиотека','Поляна','Учебный класс','Общий зал','Выйти'].includes(p.label)||scene==='corridor')p.door=true;
 if(scene==='schoolHall'&&schoolDay>=3){pts.push(door(2080,'Школьный двор','snowyard'));if(schoolDay>=4)pts.push(door(2440,'Новогодний зал','winterHall'));pts.unshift(door(125,'Спальни','corridor'));pts.push(door(2800,'Бассейн','pool'))}
 if(scene==='bedroom'){pts.push(act(720,'Питомец',openPet));if(schoolDay<5&&winterReady())pts.push(act(1050,'Отдохнуть',()=>{dayComplete=true;winterBedtime();safeSave()}))}
 return pts;
}
function openTree(){
 if(!openSchoolPanel('Украшаем новогоднюю ёлку','tree'))return;
 const root=schoolContent();schoolText(root,'Выбирай свободные веточки. Каждая первая игрушка приносит 10 галеонов.');
 const cv=document.createElement('canvas');cv.width=500;cv.height=330;cv.className='tree-preview';root.append(cv);drawTreePreview(cv.getContext('2d'));
 const n=ornaments.filter(Boolean).length;
 root.append(schoolElement('div','school-progress','Украшения: '+n+' / '+ORNAMENTS+' · заработано '+(n*10)+' ✦'));
 const grid=schoolGrid(root,'ornament-grid');
 const colors=['🔴','🔵','🟡','🟣','🟢','⭐'];
 ornaments.forEach((done,i)=>grid.append(schoolButton(done?'✓ Игрушка '+(i+1):colors[i%colors.length]+' Игрушка '+(i+1),()=>decorateTree(i),'school-btn'+(done?' secondary-school':''),done)));
 if(n===ORNAMENTS){schoolText(root,'Ёлка готова! Завтра Новый год.','school-success');if(schoolDay===4)root.append(schoolButton('Завершить день 🌙',()=>{dayComplete=true;enterSchool('bedroom');winterBedtime();safeSave()},'school-btn primary-school wide'))}
}
function decorateTree(i){if(schoolDay<4||!Number.isInteger(i)||i<0||i>=ORNAMENTS||ornaments[i])return;ornaments[i]=true;galleons+=10;schoolChanged();openTree();schoolNotice('Игрушка повешена! +10 галеонов');fx('announce')}
function openPet(){
 const pet=PETS[ability];if(!openSchoolPanel(pet[2]+' · '+pet[0],'pet'))return;
 const root=schoolContent(),cv=document.createElement('canvas');cv.width=250;cv.height=175;root.append(cv);drawPetPreview(cv.getContext('2d'),ability);
 schoolText(root,'Твой маленький друг живёт в спальне и всегда рад тебя видеть.');
 root.append(schoolButton('Поиграть с питомцем 💗',()=>{petVisits++;schoolChanged();schoolNotice(pet[2]+' очень радуется!');fx('announce')},'school-btn primary-school wide'));
}
function openPony(){
 if(!openSchoolPanel('Прогулка на пони','pony'))return;
 const root=schoolContent();schoolText(root,'Пони прокатит тебя по парку. Стоимость одной прогулки — 100 галеонов.');
 const cv=document.createElement('canvas');cv.width=280;cv.height=180;root.append(cv);drawPonyPreview(cv.getContext('2d'));
 root.append(schoolButton('Покататься · 100 ✦',()=>{if(galleons<100){schoolNotice('Не хватает галеонов. Можно заработать, наряжая ёлку или убирая подносы.');return}if(scene!=='park'||ponyUntil>performance.now()/1000)return;galleons-=100;closeSchoolPanel(true);P.x=1280;ponyUntil=performance.now()/1000+12;schoolChanged();toast('Пони ждёт! Управляй прогулкой джойстиком.');},'school-btn primary-school wide'));
}
function leaveWinterRide(){ponyUntil=0;playUntil=0;feedUntil=0}
function ponyActive(t=performance.now()/1000){return scene==='park'&&ponyUntil>t}
function feedPark(kind){feedKind=kind;feedUntil=performance.now()/1000+4;toast(kind==='bird'?'Птички клюют зёрнышки!':'Уточки угощаются горошком!');fx('announce')}
function playgroundActivity(kind){playKind=kind;playUntil=performance.now()/1000+4;toast(kind==='swing'?'Качаемся!':'Ура, с горки!');fx('announce')}
function updateWinter(dt,now){if(ponyUntil&&now>=ponyUntil){ponyUntil=0;toast('Прогулка закончилась. Пони отдыхает!')}if(playUntil>now&&P.walk>0)playUntil=0}
