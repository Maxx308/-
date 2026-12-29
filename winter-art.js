'use strict';
Object.assign(ART_DATA,{winterA:'assets/winter-world-a.webp',winterB:'assets/winter-world-b.webp'});
for(const k of Object.keys(ART_DATA))if(!(k in artReady))artReady[k]=false;
function heartShape(c,x,y,r,color){path(c,color,null,p=>{p.moveTo(x,y+r*.8);p.bezierCurveTo(x-r*2,y-r*.4,x-r*.8,y-r*1.6,x,y-r*.5);p.bezierCurveTo(x+r*.8,y-r*1.6,x+r*2,y-r*.4,x,y+r*.8);p.closePath()})}
function cloudShape(c,x,y,r,color){ellipse(c,x-r*.62,y,r*.58,r*.42,color);ellipse(c,x,y-r*.24,r*.72,r*.62,color);ellipse(c,x+r*.65,y,r*.6,r*.44,color);rr(c,x-r,y,r*2,r*.46,r*.2,color)}
function winterBedroom(c,t){
 const row=ability==='Любовь'?0:ability==='Облака'?1:-1;if(row<0)return false;
 if(!schoolPanelArt(c,'winterA',row,widths.bedroom))return false;
 if(ability==='Облака')for(let i=0;i<5;i++){let x=160+i*280,y=115+Math.sin(t*.6+i)*8; c.save();c.globalAlpha=.16;cloudShape(c,x,y,45,'#ffffff');c.restore()}
 else for(let i=0;i<7;i++){c.save();c.globalAlpha=.42;heartShape(c,180+i*175,150+Math.sin(t*1.1+i)*12,5,'#fff0f8');c.restore()}
 if(schoolDay===1&&phase!=='roomRested')arrowSign(c,1050,230,t,'ТВОЯ КРОВАТЬ');
 return true;
}
function winterDoor(c,x,y,label,color='#806da3',open=true,t=0){
 const h=244,w=116;
 c.save();
 arch(c,x-w/2-9,y-h-10,w+18,h+10,'#655273','#d9c8b7',4);
 arch(c,x-w/2,y-h,w,h,grad(c,x,y-h,x,y,[[0,color],[1,'#302b4d']]),'#ead2a9',3);
 line(c,x,y-h+43,x,y-4,'#c7afcb88',1.8);
 for(const d of [-1,1]){rr(c,x+d*26-17,y-h+85,34,64,7,'#ffffff15','#d7bfd080',1.7);rr(c,x+d*26-17,y-h+161,34,53,7,'#ffffff13','#d7bfd080',1.5)}
 ellipse(c,x+12,y-75,4,4,'#fff1bc');ellipse(c,x-12,y-75,4,4,'#fff1bc');
 if(open){glow(c,x,y-114,65,'#ffe5a633');star(c,x,y-h+36,11,'#ffd991',.45,5)}else{rr(c,x-11,y-104,22,18,4,'#392c51','#e3c28a',1.5);path(c,null,'#f3d9af',p=>{p.moveTo(x-6,y-104);p.lineTo(x-6,y-109);p.arc(x,y-109,6,Math.PI,0);p.lineTo(x+6,y-104)},2)}
 rr(c,x-81,y-h-28,162,28,8,'#382943eb','#e1c4d2',1.5);c.textAlign='center';c.font='bold 14px system-ui';c.fillStyle='#fff0ce';c.fillText(label,x,y-h-9,152);
 c.restore();
}
function winterCorridor(c,t){
 for(const [x,key] of [[2280,'Любовь'],[2660,'Облака']]){
  if(artReady.world){const im=art.world,sy=Math.round(im.height*.75)+2;c.drawImage(im,745,sy,235,im.height-sy,x-180,0,410,610)}
  else{c.fillStyle=grad(c,x-200,0,x+200,610,[[0,'#725985'],[1,'#4e406b']]);c.fillRect(x-180,0,410,610)}
  const info=roomInfo[key],open=ability===key;
  winterDoor(c,x,495,info.name,info.colors[2],open,t);
  if(key==='Любовь')heartShape(c,x,324,20,'#ffc4e3');else cloudShape(c,x,324,21,'#e5f8ff');
  if(open)arrowSign(c,x,186,t,'ТВОЯ');
 }
}
const ORN_COLORS=['#f25e85','#619cfb','#fbc352','#bd81f7','#6cddd2','#ff7b5b'];
const ORN_POS=[[.50,.17],[.465,.25],[.54,.29],[.43,.34],[.50,.36],[.57,.39],[.405,.46],[.48,.46],[.56,.48],[.60,.53],[.44,.55],[.52,.57]];
function drawOrnament(c,x,y,i,r=8){line(c,x,y-r-5,x,y-r,'#edc978',1.6);ellipse(c,x,y,r,r,ORN_COLORS[i%6],'#fff4c4',1.5);ellipse(c,x-r*.3,y-r*.3,r*.25,r*.25,'#ffffffab');glow(c,x,y,r*2,ORN_COLORS[i%6]+'55')}
function decoratedTree(c,w,h,t){ornaments.forEach((v,i)=>{if(v)drawOrnament(c,ORN_POS[i][0]*w,ORN_POS[i][1]*h,i,7+2*Math.sin(i))});if(ornaments.every(Boolean)){star(c,w*.5,h*.075,20,'#ffe9a4',.43,5);glow(c,w*.5,h*.075,45,'#fff0b990')}}
function drawTreePreview(c){const w=c.canvas.width,h=c.canvas.height;c.clearRect(0,0,w,h);if(!schoolPanelArt(c,'winterA',2,w,h)){c.fillStyle='#343058';c.fillRect(0,0,w,h);drawSimpleTree(c,w/2,h*.75,h*.7)}decoratedTree(c,w,h,0)}
function drawSimpleTree(c,x,y,h){rr(c,x-12,y-22,24,30,4,'#865b48');for(let i=0;i<3;i++){let cy=y-i*h*.23;path(c,['#256952','#318264','#429c70'][i],'#6aa78d',p=>{p.moveTo(x,cy-h*.42);p.lineTo(x-h*(.33-i*.07),cy);p.lineTo(x+h*(.33-i*.07),cy);p.closePath()},2)}}
function winterSnow(c,t){for(let i=0;i<85;i++){let x=((i*141+Math.sin(t*.5+i)*24+t*9)%widths[scene]+widths[scene])%widths[scene];let y=(i*93+t*(20+i%5*7))%510;ellipse(c,x,y,1.3+i%3,1.3+i%3,'#f3fbffd9')}}
function festiveGarland(c,t){for(let start=70;start<widths[scene];start+=300){path(c,null,'#36745c',p=>{p.moveTo(start,62);p.quadraticCurveTo(start+150,133,start+300,62)},5);for(let i=0;i<10;i++){let x=start+i*30,y=62+140*(i/10)*(1-i/10);glow(c,x,y,11,ORN_COLORS[i%6]+'77');ellipse(c,x,y,3.8,5.4,ORN_COLORS[(i+Math.floor(t))%6])}}}
const NEW_PUPILS=[
 ['Луна',1],['Марк',0],['Ника',6],['Тим',5],['Алиса',2],['Даниэль',0],['Эмма',1],['Саша',5],['Лея',6],['Мила',2]
];
function newStudents(c,t){if(schoolDay<3)return;let group=({snowyard:[0,1,2],playground:[3,4],park:[5,6],winterHall:[7,8,9],schoolHall:[7,8,9]})[scene]||[];group.forEach((n,j)=>{let [name,type]=NEW_PUPILS[n],x=(scene==='schoolHall'?480:scene==='winterHall'?320:scene==='park'?670:scene==='playground'?350:380)+j*(scene==='winterHall'?570:370);character(c,x,floor,type,.76,{t:t+j,dir:j%2?-1:1});nameTag(c,x,323,name)})}
function drawWinterScene(c,t){
 if(scene==='corridor'){winterCorridor(c,t)}
 const bg={winterHall:['winterA',2],snowyard:['winterB',0],playground:['winterB',1],park:['winterB',2]}[scene];
 if(bg&&!schoolPanelArt(c,bg[0],bg[1],widths[scene])){
  c.fillStyle=grad(c,0,0,0,610,[[0,'#9bbee5'],[1,'#f2e7fa']]);c.fillRect(0,0,widths[scene],610);
  for(let i=0;i<10;i++)tree(c,i*190+60,480,1);if(scene==='winterHall')drawSimpleTree(c,widths[scene]/2,455,350)
 }
 if(scene==='winterHall'){decoratedTree(c,widths[scene],610,t);festiveGarland(c,t)}
 if(schoolDay>=4&&['schoolHall','cafeteria','classroom','library','corridor'].includes(scene))festiveGarland(c,t);
 if(scene==='bedroom')drawRoomPet(c,t);
 if(schoolDay>=2)for(const p of schoolPoints()){
  if(!p.door||scene==='corridor'&&roomDoors.some(d=>d.x===p.x))continue;
  winterDoor(c,p.x,498,p.label,scene==='snowyard'||scene==='park'||scene==='playground'?'#7197ae':'#8173a3',true,t)
 }
 newStudents(c,t);
 if(scene==='park'){drawParkAnimals(c,t)}
 if(scene==='playground'&&playUntil>t){let x=playKind==='swing'?550:1080;for(let i=0;i<6;i++)star(c,x+Math.cos(t*3+i)*52,365+Math.sin(t*3+i)*35,5,'#fff1b1')}
 if(['snowyard','park','playground'].includes(scene))winterSnow(c,t);
}
// Accessory rendering is kept separate so hats remain equipped with any dress.
function drawWinterHat(c,key,x,y,w,dir=1){
 if(!WINTER_HATS.includes(key))return;c.save();c.translate(x,y);c.scale(w/100,w/100);
 const colors={hat1:['#b83262','#f7edf3'],hat2:['#5c9ad0','#bde8fc'],hat3:['#64429c','#ffd48b']}[key];
 if(key==='hat1'){path(c,colors[0],'#8a3459',p=>{p.moveTo(-44,2);p.quadraticCurveTo(-23,-55,16,-53);p.quadraticCurveTo(39,-45,42,-20);p.lineTo(22,-30);p.lineTo(33,2);p.closePath()},2);ellipse(c,43,-21,10,10,colors[1]);rr(c,-46,-6,86,17,8,colors[1])}
 else{ellipse(c,0,6,52,10,colors[0],'#49396f',2);rr(c,-32,-52,64,57,9,grad(c,-32,-52,32,8,[[0,colors[0]],[1,'#3b396f']]),'#594d82',2);rr(c,-33,-8,66,13,4,colors[1]);star(c,0,-12,10,key==='hat2'?'#fff':'#fff0af',.45,5)}
 c.restore()
}
function drawHatPreview(c,key){const w=c.canvas.width,h=c.canvas.height;c.fillStyle=grad(c,0,0,0,h,[[0,'#795a99'],[1,'#3c2b5b']]);c.fillRect(0,0,w,h);glow(c,w/2,h/2,80,'#fcdaf44f');drawWinterHat(c,key,w/2,h*.67,112)}
function drawWinterAccessory(c,x,y,h,dir){if(winterHat)drawWinterHat(c,winterHat,x,y-h*.92,h*.43,dir)}
Object.assign(ART_DATA,{winterOutfits:'assets/winter-outfits.webp',winterPets:'assets/winter-pets.webp'});
artReady.winterOutfits=false;artReady.winterPets=false;
const WINTER_RECTS=[[[131,2,128,336],[432,3,131,335],[721,1,129,337],[1008,2,130,336],[1293,3,132,335]],[[101,347,187,338],[392,347,193,338],[680,347,189,338],[968,347,191,338],[1258,347,188,338]],[[100,690,187,334],[389,690,186,334],[677,690,186,334],[965,689,187,335],[1253,690,189,334]]];
const PET_RECTS=[[16,25,387,348],[409,25,432,330],[855,11,387,353],[37,400,364,394],[497,397,284,392],[841,406,409,381],[19,882,386,268],[433,810,370,417],[893,823,303,391]];
const PET_TYPES=['Фей','Вампир','Перевёртыш','Волшебница','Русалка','Любовь','Облака'];
function drawPet(c,i,x,y,h,t=0,dir=1,walk=0){if(drawNewSprite(c,'winterPets',PET_RECTS[i],x,y,h,dir,t,walk))return;c.font=h+'px system-ui';c.textAlign='center';c.fillText(i===7?'🐴':i===8?'🦆':PETS[PET_TYPES[i]]?.[1]||'🐦',x,y)}
function drawRoomPet(c,t){let i=PET_TYPES.indexOf(ability);if(i<0)return;drawPet(c,i,720,floor,71,t,1);nameTag(c,720,405,PETS[ability][2])}
function drawPetPreview(c,key){const w=c.canvas.width,h=c.canvas.height;c.fillStyle=grad(c,0,0,0,h,[[0,'#805e9a'],[1,'#46345e']]);c.fillRect(0,0,w,h);glow(c,w/2,h*.45,90,'#f8dbff70');drawPet(c,PET_TYPES.indexOf(key),w/2,h-12,h*.8,0)}
function drawPonyPreview(c){const w=c.canvas.width,h=c.canvas.height;c.fillStyle='#8674a4';c.fillRect(0,0,w,h);glow(c,w/2,h/2,80,'#f6dcbf80');drawPet(c,7,w/2,h-9,h*.9)}
function drawBird(c,x,y,dir,t){c.save();c.translate(x,y);c.scale(dir,1);c.rotate(Math.sin(t*5)*.045);ellipse(c,-4,-10,12,9,'#8277a4','#4c476f',1.2);ellipse(c,8,-17,7,7,'#c7c2d7','#5c537e',1);ellipse(c,9,-19,1.8,1.8,'#2d2946');path(c,'#f3c07d',null,p=>{p.moveTo(14,-18);p.lineTo(22,-15);p.lineTo(14,-13);p.closePath()});ellipse(c,-7,-10,8,4,'#aea5c1');line(c,-2,-3,-1,1,'#c49b71',1.5);line(c,3,-3,4,1,'#c49b71',1.5);c.restore()}
function drawParkAnimals(c,t){
 if(!ponyActive(t))drawPet(c,7,1280,floor,150,t,1);
 for(let i=0;i<3;i++){let feeding=feedKind==='duck'&&feedUntil>t,x=460+i*49+(feeding?Math.sin(t*2+i)*10:0);drawPet(c,8,x,493+i%2*4,42-i*2,t+i,i%2?-1:1,feeding?.3:0)}
 for(let i=0;i<4;i++){let feeding=feedKind==='bird'&&feedUntil>t;drawBird(c,895+i*28+(feeding?Math.sin(t*3+i)*8:0),floor-7,i%2?-1:1,t+i)}
 if(feedUntil>t){let x=feedKind==='duck'?530:950;for(let i=0;i<14;i++)ellipse(c,x+Math.sin(i*8)*42,492+i%4*3,2,2,feedKind==='duck'?'#9ecd78':'#c6a066')}
}
function drawWinterDressed(c,key,x,y,h,dir,t,walk,opts={}){let i=WINTER_DRESSES.indexOf(key);if(i<0||!artReady.winterOutfits)return false;const r=WINTER_RECTS[selChar][i];if(typeof drawSmoothGait==='function'&&drawSmoothGait(c,art.winterOutfits,r,x,y,h,dir,t,walk,opts))return true;return drawNewSprite(c,'winterOutfits',r,x,y,h,dir,t,walk)}
function drawPonyRider(c,t,opts){
 if(!ponyActive(t))return false;
 drawPet(c,7,P.x,P.y,164,t,P.dir,P.walk);
 const h=156*heightScale(),y=P.y-98-Math.sin(t*6)*1.5,scale=h/199;
 character(c,P.x-12*P.dir,y,selChar,scale,{t,dir:P.dir,noShadow:true,sit:true});drawWinterAccessory(c,P.x-12*P.dir,y,h,P.dir);return true
}
