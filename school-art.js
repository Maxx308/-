'use strict';
// All new pictures are local, original atlas illustrations.
Object.assign(ART_DATA,{day2a:'assets/day2-world-a.webp',day2b:'assets/day2-world-b.webp',outfits:'assets/outfits.webp',animals:'assets/animals.webp',merfolk:'assets/merfolk.webp'});
for(const k of Object.keys(ART_DATA))if(!(k in artReady))artReady[k]=false;
const outfitRects=[[[192,9,176,496],[641,9,179,496]],[[153,527,260,495],[601,527,240,494]],[[151,1037,251,497],[600,1037,230,496]]];
const animalRects={Волк:[42,25,594,653],Дракон:[759,28,628,644],Кролик:[1549,107,590,561]};
const merfolkRects=[[166,9,356,701],[858,15,385,699],[1552,11,382,700]];
function drawNewSprite(c,key,rect,x,y,h,dir=1,t=0,walk=0,hover=0){
 if(!artReady[key]||!rect)return false;
 const a=art[key],w=h*rect[2]/rect[3];c.save();
 ellipse(c,x,y,Math.max(14,w*.36),5,'#251d3854');
 c.translate(x,y-hover-(walk?Math.abs(Math.sin(t*11))*4:Math.sin(t*2.7)*.7));c.scale(dir<0?-1:1,1);
 if(walk)c.rotate(Math.sin(t*10)*.018);
 c.drawImage(a,...rect,-w/2,-h,w,h);c.restore();return true
}
function drawWardrobePreview(c,key){
 c.clearRect(0,0,c.canvas.width,c.canvas.height);
 const w=c.canvas.width,h=c.canvas.height;c.fillStyle=grad(c,0,0,0,h,[[0,'#614682'],[1,'#291e46']]);c.fillRect(0,0,w,h);glow(c,w*.5,h*.4,w*.7,'#e5b4f35c');for(let i=0;i<8;i++)star(c,15+(i*41)%(w-30),15+(i*29)%(h-30),3,'#f9dfa2');
 if(WINTER_DRESSES.includes(key)&&drawWinterDressed(c,key,w/2,h-7,h-18,1,0,0,{noShadow:true}))return;
 if(key==='uniform'||!drawNewSprite(c,'outfits',outfitRects[selChar][key==='dress'?0:1],w/2,h-7,h-18,1,0))character(c,w/2,h-8,selChar,1.08,{noShadow:true});
}
function schoolPlayerHeight(){
 if(schoolDay>=2&&magicForm&&ability==='Перевёртыш')return ({Волк:122,Дракон:144,Кролик:105})[shape]*heightScale()+25;
 if(schoolDay>=2&&magicForm&&ability==='Русалка')return 255*heightScale();
 return ponyActive()?310*heightScale():238*heightScale()
}
function drawSchoolPlayer(c,t,opts){
 const s=1.06*heightScale(),h=199*s,pool=scene==='pool';
 if(drawPonyRider(c,t,opts))return;
 let y=P.y;
 if(playUntil>t&&scene==='playground'){const progress=1-(playUntil-t)/4;y-=playKind==='swing'?Math.abs(Math.sin(progress*TAU*2))*46:Math.max(0,95*(1-progress));}
 const opt={...opts,gaitKey:'player',airborne:P.y<floor-2};
 if(schoolDay>=2){
  if(magicForm&&ability==='Перевёртыш'){
   if(drawNewSprite(c,'animals',animalRects[shape],P.x,P.y,({Волк:122,Дракон:144,Кролик:105})[shape]*heightScale(),P.dir,t,P.walk,shape==='Дракон'?Math.sin(t*3)*6:0))return;
  }
  if(magicForm&&ability==='Русалка'){
   if(drawNewSprite(c,'merfolk',merfolkRects[selChar],P.x,P.y,h,P.dir,t,P.walk,7+Math.sin(t*3)*5))return;
  }
  const dressed=pool?'swim':outfit;
  if(dressed!=='uniform'){
   const rect=outfitRects[selChar][dressed==='dress'?0:1];
   const rendered=WINTER_DRESSES.includes(dressed)?drawWinterDressed(c,dressed,P.x,y,h,P.dir,t,P.walk,opt):artReady.outfits&&((typeof drawSmoothGait==='function'&&drawSmoothGait(c,art.outfits,rect,P.x,y,h,P.dir,t,P.walk,opt))||drawNewSprite(c,'outfits',rect,P.x,y,h,P.dir,t,P.walk));
   if(rendered){drawWinterAccessory(c,P.x,y,h*(opts.duck?.84:1),P.dir);return}
  }
 }
 character(c,P.x,y,selChar,s,opt);
 if(!opts.sit&&!opts.hat)drawWinterAccessory(c,P.x,y,h*(opts.duck?.84:1),P.dir);
}
function schoolPanelArt(c,key,row,w,h=610){
 if(!artReady[key])return false;let im=art[key];c.drawImage(im,0,row*512+1,1024,510,0,0,w,h);return true
}
function mermaidDorm(c,t){
 if(ability!=='Русалка')return false;
 if(!schoolPanelArt(c,'day2a',0,widths.bedroom))return false;
 if(phase==='roomFree'||phase==='roomRest')arrowSign(c,1050,200,t,'ТВОЯ КРОВАТЬ');
 for(let i=0;i<12;i++){let x=(i*127+32)%widths.bedroom,y=35+((i*73-t*20)%445+445)%445;ellipse(c,x,y,3+i%5,3+i%5,'#a4eaff19','#d3fffb80',1)}
 return true
}
function drawMermaidDoor(c,t,photo=false){
 let x=1900;if(!photo){arch(c,x-85,215,170,280,'#62558b','#e2c7ee',4);arch(c,x-68,230,136,265,grad(c,x,230,x,495,[[0,'#8bd6ef'],[.46,'#527da9'],[1,'#2b526f']]),'#e5d6ef',3);}else{c.save();arch(c,x-64,110,128,365,'#36aedb35',null);c.restore()}
 for(let i=0;i<10;i++){let px=x-51+(i*33)%100,py=333+(i*57)%130;ellipse(c,px,py,3+i%4,3+i%4,'#b3eaf01c','#c3f6f0aa',1)}
 ellipse(c,x,305,34,32,'#3e729c','#d5d9ef',2);for(let i=0;i<7;i++){let aa=(i-3)*.28;line(c,x,320,x+Math.sin(aa)*26,291+Math.abs(i-3)*2,'#d7f0ee',3)}
 rr(c,x-95,201,190,29,9,'#382943e8','#e1c4d2',1.8);c.fillStyle='#fff0ce';c.textAlign='center';c.font='bold 13px system-ui';c.fillText('Спальня русалок',x,220);
 if(ability==='Русалка'){glow(c,x,370,75,'#bdffec70');arrowSign(c,x,173,t,'ТВОЯ')}else{rr(c,x-11,396,22,18,4,'#35253ee0','#e3c28a',1.5);path(c,null,'#f3d9af',p=>{p.moveTo(x-6,396);p.lineTo(x-6,390);p.arc(x,390,6,Math.PI,0);p.lineTo(x+6,396)},2.3)}
}
function drawCorridorExtension(c,t){
 if(artReady.world){
  // The repeated architectural bay is recolored only at its door; the stonework,
  // floor reflections and flowers retain the same texture as the four existing bays.
  const im=art.world,sy=Math.round(im.height*.75)+2;
  c.drawImage(im,745,sy,235,im.height-sy,1700,0,400,610);
  drawMermaidDoor(c,t,true);return
 }
 c.fillStyle=grad(c,1700,0,2100,610,[[0,'#59466e'],[.5,'#82759a'],[1,'#4c4368']]);c.fillRect(1700,0,400,610);
 for(let y=72;y<490;y+=45)line(c,1700,y,2100,y,'#50426477',1.5);
 pillar(c,1713,85,412);pillar(c,2080,85,412);candle(c,1765,126,t,4);candle(c,2045,126,t,5);
 c.fillStyle=grad(c,1700,495,1700,610,[[0,'#b5a5bb'],[1,'#665676']]);c.fillRect(1700,495,400,115);
 for(let x=1700;x<2100;x+=80)line(c,x,495,x-30,610,'#756b8855',1.5);
 drawMermaidDoor(c,t)
}
function drawVendingMachine(c,x,y,t){
 const w=104,h=177;rr(c,x-w/2,y-h,w,h,14,'#5e3d83','#f1cb85',3);rr(c,x-42,y-h+16,84,108,8,'#27284c','#b4a1dd',2);
 for(let i=0;i<6;i++){const xx=x-26+i%2*52,yy=y-h+36+Math.floor(i/2)*33;rr(c,xx-12,yy-14,24,24,5,i%2?'#9ee3e4':'#e5b17c','#eee1d5',1.2);star(c,xx,yy-2,5,'#fff6b0',.4,5)}
 rr(c,x-36,y-42,72,23,6,'#312248','#e6c6a9',2);ellipse(c,x+39,y-64,7,7,'#fbd287');glow(c,x+39,y-64,18,'#ffecb45c');c.font='bold 12px system-ui';c.textAlign='center';c.fillStyle='#fff3c9';c.fillText('100 ✦',x,y-50);
}
function drawSchoolBackground(c,t){
 const m={cafeteria:['day2a',1],library:['day2a',2],clearing:['day2b',0],classroom:['day2b',1],pool:['day2b',2]};
 if(scene==='schoolHall'){if(!artPanel(c,'world',2,1800))drawInterior(c,t,true)}
 else if(m[scene]&&!schoolPanelArt(c,m[scene][0],m[scene][1],widths[scene])){
  // Local procedural fallback retains a legible route if an asset fails to decode.
  if(scene==='clearing'){c.fillStyle=grad(c,0,0,0,610,[[0,'#a0d4f1'],[.6,'#94bf91'],[1,'#456f59']]);c.fillRect(0,0,widths[scene],610);for(let i=0;i<12;i++)tree(c,i*145+25,455,1.0);for(let i=0;i<20;i++)flowers(c,i*80,508,3)}
  else{drawInterior(c,t,true);if(scene==='pool'){rr(c,130,390,widths[scene]-260,105,20,'#53b2c8','#f4e0c3',4)}}
 }
 const people={
  cafeteria:[[470,3,'Кира'],[640,5,'Алекс'],[800,6,'Мира'],[1170,1,'Соня'],[1350,0,'Рома']],
  library:[[310,6,'Мира'],[970,4,'Учительница']],
  clearing:[[280,5,'Алекс'],[760,3,'Кира'],[1160,6,'Мира']],
  classroom:[[340,5,'Алекс'],[520,6,'Мира'],[825,4,'Учительница'],[1000,3,'Кира'],[1220,1,'Соня']],
  pool:[[400,3,'Кира'],[1060,4,'Учительница']],
  schoolHall:[[430,3,'Кира'],[810,6,'Мира'],[1190,5,'Алекс']],
 };
 if(scene==='cafeteria'&&traysCleaned<traysTotal){for(let i=0;i<traysTotal-traysCleaned;i++){let x=720+i*78;ellipse(c,x,369,23,5,'#7b647b','#e0c4ba',1.5);ellipse(c,x,366,13,4,'#ffefdf')}}
 for(let i=0;i<(people[scene]||[]).length;i++){let [x,type,name]=people[scene][i];character(c,x,floor,type,type===4?.94:.87,{t:t+i*.7,dir:i%2?-1:1});nameTag(c,x,303,name)}
 if(scene==='schoolHall'){if(artReady.world&&schoolDay>=3){const im=art.world,sy=Math.round(im.height*.5)+2,sh=Math.round(im.height*.25)-4;c.drawImage(im,im.width*.72,sy,im.width*.28,sh,1800,0,1140,610)}drawVendingMachine(c,1000,458,t);}

 if(scene==='clearing')for(let i=0;i<12;i++){let x=220+(i*113)%1100,y=225+(i*37)%140+Math.sin(t+i)*10;glow(c,x,y,10,'#fff1c780');star(c,x,y,3,'#fff6c4')}
}
function drawSchoolPoints(c,t){
 if(schoolDay<2)return;
 for(const pt of schoolPoints()){
  if(pt.door||scene==='corridor'&&roomDoors.some(d=>d.x===pt.x))continue; // existing dormitory labels are enough
  const active=Math.abs(P.x-pt.x)<105;
  let y=scene==='bedroom'?195:scene==='corridor'?140:184;
  if(active){glow(c,pt.x,395,80,'#fbe8b638');arrowSign(c,pt.x,y,t,pt.label.toUpperCase())}
  else {rr(c,pt.x-71,y-13,142,26,10,'#382747d9','#e0c4d1',1.4);c.fillStyle='#f9eacf';c.textAlign='center';c.font='bold 13px system-ui';c.fillText(pt.label,pt.x,y+5,128)}
 }
}
function drawStudentMagic(c,t){
 if(schoolDay<2||t>magicGlowUntil)return;
 const x=P.x,y=P.y-95,r=33+magicStats.power*4;
 const color=({'Фей':'#c3ffc0','Вампир':'#ef9bac','Перевёртыш':'#cfb6ff','Волшебница':'#ffe6a4','Русалка':'#9af0ff','Любовь':'#ffb3da','Облака':'#d6f1ff'})[ability];
 glow(c,x,y,r*1.8,color+'55');c.save();c.globalAlpha=.9;
 if(ability==='Фей'){
  for(const d of [-1,1]){c.save();c.translate(x,y);c.scale(d,1);path(c,'#d5e5f477','#f8e6ff',p=>{p.moveTo(0,15);p.bezierCurveTo(8,-80,85,-68,55,-14);p.quadraticCurveTo(96,34,0,15);p.closePath()},2);c.restore()}
 }
 if(ability==='Вампир'){ellipse(c,x,y-65,25,25,color);ellipse(c,x+9,y-73,23,23,'#594267');}
 for(let i=0;i<10;i++){let a=t*2+i*TAU/10,xx=x+Math.cos(a)*r*1.4,yy=y+Math.sin(a)*r*1.6;if(ability==='Любовь')heartShape(c,xx,yy,7,color);else if(ability==='Облака')cloudShape(c,xx,yy,9,color);else if(ability==='Русалка')ellipse(c,xx,yy,4+i%3,4+i%3,'#b5f7ff33','#d8ffff',1.4);else star(c,xx,yy,4+(i%3),color,.36,5)}
 c.restore()
}
