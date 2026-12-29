'use strict';
function choose(selector,b){$$(selector).forEach(el=>{el.classList.toggle('sel',el===b);el.setAttribute('aria-pressed',String(el===b))});fx()}
$$('[data-character]').forEach(b=>b.onclick=()=>{selChar=+b.dataset.character;choose('[data-character]',b);renderSetup()});
$$('[data-ability]').forEach(b=>b.onclick=()=>{ability=b.dataset.ability;choose('[data-ability]',b);$('#shapeSection').hidden=ability!=='Перевёртыш'});
$$('[data-shape]').forEach(b=>b.onclick=()=>{shape=b.dataset.shape;choose('[data-shape]',b)});
// The three hand-painted, scrolling worlds.
const floor=505, widths={outside:1480,sorting:1500,common:1800,corridor:2920,bedroom:1450,schoolHall:2940,cafeteria:1700,library:1500,clearing:1650,classroom:1500,pool:1600,winterHall:1800,snowyard:1800,playground:1600,park:1800};
function cloud(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);path(c,'#bab5e429',null,p=>{p.moveTo(-92,11);p.quadraticCurveTo(-52,-3,-35,-16);p.quadraticCurveTo(-27,-27,-7,-13);p.quadraticCurveTo(16,-38,37,-12);p.quadraticCurveTo(66,-23,99,10);p.quadraticCurveTo(43,18,-92,11);p.closePath()});path(c,null,'#f8badc45',p=>{p.moveTo(-72,11);p.quadraticCurveTo(-17,5,55,12)},2);c.restore()}
function tree(c,x,y,s,shade='#456e78'){
 c.save();c.translate(x,y);c.scale(s,s);
 path(c,grad(c,-13,-110,16,0,[[0,'#645569'],[1,'#4c435b']]),'#333549',p=>{p.moveTo(-13,0);p.quadraticCurveTo(-7,-57,-8,-101);p.lineTo(-34,-132);p.lineTo(-23,-135);p.lineTo(1,-113);p.lineTo(19,-154);p.lineTo(24,-149);p.lineTo(13,-104);p.quadraticCurveTo(5,-48,19,0);p.closePath()},2);
 const crown=[[-28,-103,48,38],[27,-111,48,42],[-12,-151,45,46],[28,-151,36,35]];
 for(let i=0;i<crown.length;i++){let [a,b,rx,ry]=crown[i];path(c,grad(c,a-rx,b-ry,a+rx,b+ry,[[0,shade],[.45,shade],[1,'#284854']]),'#344958',p=>{p.moveTo(a-rx,b+6);p.quadraticCurveTo(a-rx-6,b-18,a-rx*.65,b-ry*.59);p.quadraticCurveTo(a-rx*.55,b-ry-5,a-3,b-ry);p.quadraticCurveTo(a+rx*.55,b-ry-9,a+rx*.72,b-ry*.5);p.quadraticCurveTo(a+rx+10,b-ry*.35,a+rx,b+6);p.quadraticCurveTo(a+rx*.7,b+ry+2,a+7,b+ry*.75);p.quadraticCurveTo(a-rx*.53,b+ry+4,a-rx,b+6);p.closePath()},1.6)}
 for(let i=0;i<14;i++){let a=Math.sin(i*9.2)*47,b=-134+Math.cos(i*5.7)*25;path(c,'#85bea23a',null,p=>{p.moveTo(a-10,b);p.quadraticCurveTo(a,b-8,a+12,b);p.quadraticCurveTo(a+1,b+3,a-10,b);p.closePath()})}c.restore()
}
function flowers(c,x,y,n){for(let i=0;i<n;i++){let px=x+i*15+(i%3)*3,py=y-Math.sin(i*1.7)*7;line(c,px,py,px-2,py-11,'#3b6270',1.8);path(c,'#78a69b',null,p=>{p.moveTo(px,py-5);p.quadraticCurveTo(px-9,py-11,px-10,py-6);p.closePath()});for(let a=0;a<5;a++)ellipse(c,px-2+Math.cos(a*TAU/5)*2.5,py-12+Math.sin(a*TAU/5)*2.5,2.4,2.4,['#ef9bb7','#f2ca87','#b699ee'][i%3]);ellipse(c,px-2,py-12,1.7,1.7,'#fff1c1')}}
function castleWindow(c,x,y,w,h){arch(c,x-6,y-6,w+12,h+12,'#666586','#48486d',2);arch(c,x,y,w,h,grad(c,x,y,x,y+h,[[0,'#606397'],[.46,'#9073ad'],[1,'#e6bb86']]),'#e3d1c9',2);glow(c,x+w/2,y+h*.68,w*.7,'#ffdea05e');
 line(c,x+w/2,y+5,x+w/2,y+h,'#d9b8cb',1.8);line(c,x+2,y+h*.55,x+w-2,y+h*.55,'#d9b8cb',1.8);
 path(c,null,'#d3b2cc',p=>{p.moveTo(x+2,y+h*.39);p.quadraticCurveTo(x+w*.5,y+h*.31,x+w*.5,y+7);p.quadraticCurveTo(x+w*.5,y+h*.31,x+w-2,y+h*.39)},1.4);
 star(c,x+w*.28,y+h*.44,2.8,'#fff1c4');rr(c,x-7,y+h-1,w+14,6,2,'#b3a5bb','#68617f',1.3)}
function tower(c,x,y,w,h){
 rr(c,x,y,w,h,3,grad(c,x,y,x+w,y,[[0,'#676986'],[.35,'#b8b8cd'],[.7,'#9698b6'],[1,'#6c6d91']]),'#4f526f',2.4);
 for(let j=y+34;j<y+h-10;j+=43){line(c,x+4,j,x+w-4,j,'#50547342',1.3);line(c,x+w*((Math.round(j/43)%2)? .30:.66),j-20,x+w*((Math.round(j/43)%2)? .30:.66),j,'#50547342',1.4)}
 path(c,grad(c,x-12,y-100,x+w+10,y+5,[[0,'#7778b2'],[.55,'#494c82'],[1,'#302f58']]),'#343454',p=>{p.moveTo(x-16,y+5);p.bezierCurveTo(x+w*.1,y-36,x+w*.42,y-80,x+w*.5,y-120);p.bezierCurveTo(x+w*.58,y-80,x+w*.9,y-36,x+w+16,y+5);p.closePath()},2.6);
 for(let j=0;j<4;j++)path(c,null,'#a8a2cc58',p=>{p.moveTo(x+(j+1)*w/6,y-5);p.quadraticCurveTo(x+w*.5+(j-1.5)*3,y-65,x+w*.5,y-111)},1.5);
 rr(c,x-14,y-2,w+28,9,3,'#a9a2c2','#56546f',1.5);line(c,x+w/2,y-120,x+w/2,y-143,'#c7ab8b',3);star(c,x+w/2,y-146,6,'#f8d7a1',.40,4);
 path(c,'#c8779d','#59486e',p=>{p.moveTo(x+w/2,y-141);p.quadraticCurveTo(x+w/2+21,y-151,x+w/2+42,y-135);p.quadraticCurveTo(x+w/2+22,y-128,x+w/2,y-132);p.closePath()},1.3);castleWindow(c,x+w*.32,y+35,w*.36,67);if(h>180)castleWindow(c,x+w*.32,y+149,w*.36,63)
}
function streetLamp(c,x,y,t){
 glow(c,x,y-83,70,'#ffe0a04e');line(c,x,y,x,y-72,'#3b3e60',5);rr(c,x-16,y-8,32,8,3,'#4e4c69','#33364f',2);path(c,'#ffd9a3','#5b526e',p=>{p.moveTo(x-11,y-101);p.lineTo(x+11,y-101);p.lineTo(x+8,y-76);p.lineTo(x-8,y-76);p.closePath()},2.4);path(c,'#494966','#313650',p=>{p.moveTo(x-16,y-101);p.lineTo(x,y-114);p.lineTo(x+16,y-101);p.closePath()},1.8);line(c,x,y-100,x,y-77,'#8e6e75',1.2);glow(c,x,y-88,28,'#ffe3b46e');star(c,x,y-88,5,'#fff4d8');}
function drawOutside(c,t){
 c.fillStyle=grad(c,0,0,0,610,[[0,'#28264e'],[.30,'#60598d'],[.62,'#dec1c8'],[.79,'#a8b8b8'],[1,'#7c829b']]);c.fillRect(0,0,1480,610);
 glow(c,282,113,200,'#d9d2fa78');ellipse(c,278,98,50,50,'#fff2d5');path(c,'#555581',null,p=>{p.moveTo(299,47);p.arc(299,81,39,-Math.PI/2,Math.PI*.78);p.quadraticCurveTo(269,63,299,47);p.closePath()});
 for(let i=0;i<68;i++){let x=(i*173+42)%1480,y=(i*91+22)%265;if(i%5===0)glow(c,x,y,10,'#fff3c848');star(c,x,y,i%7===0?4:1.55,i%4?'#ede5fd':'#f9d99d',.29)}
 for(let i=0;i<6;i++)cloud(c,130+i*262+(Math.sin(t*.1+i)*12),115+i%3*50,1.3);
 path(c,'#65658d',null,p=>{p.moveTo(0,375);p.quadraticCurveTo(200,192,420,360);p.quadraticCurveTo(660,200,920,360);p.quadraticCurveTo(1240,185,1480,345);p.lineTo(1480,520);p.lineTo(0,520);p.closePath()});
 path(c,'#55727e',null,p=>{p.moveTo(0,400);p.quadraticCurveTo(240,299,495,415);p.quadraticCurveTo(760,310,1050,405);p.quadraticCurveTo(1300,290,1480,400);p.lineTo(1480,525);p.lineTo(0,525);p.closePath()});
 for(let i=0;i<26;i++){let x=i*58+10,h=34+(i*19%77),y=440;path(c,i%2?'#465e70':'#4c6579',null,p=>{p.moveTo(x-19,y);p.lineTo(x-11,y-h*.42);p.lineTo(x-16,y-h*.39);p.lineTo(x,y-h);p.lineTo(x+18,y-h*.39);p.lineTo(x+11,y-h*.42);p.lineTo(x+22,y);p.closePath()})}
 // Central Gothic academy and lit rose window.
 rr(c,820,178,560,317,10,grad(c,820,178,1380,178,[[0,'#8885ae'],[.5,'#c5c0d0'],[1,'#75789f']]),'#555879',3);
 for(let y=200;y<489;y+=35){line(c,820,y,1380,y,'#675d7d3a',1);for(let x=835+(y%3)*20;x<1380;x+=68)line(c,x,y,x,y+34,'#675d7d29',1)}
 path(c,grad(c,820,80,1380,180,[[0,'#62679d'],[.7,'#484a7e'],[1,'#35375e']]),'#363953',p=>{p.moveTo(790,180);p.lineTo(1100,75);p.lineTo(1410,180);p.closePath()},3);path(c,null,'#b1acd2',p=>{p.moveTo(823,173);p.lineTo(1100,87);p.lineTo(1374,173)},3.5);
 for(let i=0;i<7;i++)line(c,850+i*72,165,873+i*47,133,'#9792c45b',2);
 ellipse(c,1100,145,27,27,'#f5cb92','#494d73',4);ellipse(c,1100,145,21,21,'#8c7fb2','#e1b8c5',2);for(let i=0;i<8;i++){let a=i*TAU/8;line(c,1100,145,1100+Math.cos(a)*20,145+Math.sin(a)*20,'#f4d0b5',1.7)}star(c,1100,145,13,'#fff0b5');
 tower(c,766,187,115,306);tower(c,1295,161,124,332);
 for(let i=0;i<3;i++){castleWindow(c,919+i*135,216,54,96)}
 rr(c,923,342,350,18,8,'#b7b2c7','#686484',2);
 arch(c,1050,292,146,209,'#8f85a9','#5c567b',4);arch(c,1063,304,120,196,phase==='outsideWalk'?'#f9c8a4':'#4e466d','#dac6d2',3);
 if(phase==='outsideWalk'){glow(c,1123,422,105,'#ffeeafaa');arch(c,1082,327,82,172,'#f6dfb4','#fff0d6',2);star(c,1122,370,15,'#fff9e2');}else{line(c,1123,312,1123,500,'#302f4b',3);for(let i=0;i<2;i++)rr(c,1075+i*53,368,36,72,5,'#655980','#a5a0bc',2);ellipse(c,1116,418,4,4,'#f7d189');ellipse(c,1130,418,4,4,'#f7d189')}
 rr(c,1018,271,210,35,7,'#4c456f','#d3acb9',2);c.textAlign='center';c.font='bold 14px system-ui';c.fillStyle='#ffedc5';c.fillText('✦  ШКОЛА МАГИИ  ✦',1123,293);
 for(let i=0;i<3;i++)rr(c,1036-i*12,483+i*7,174+i*24,9,3,'#a9a2b9','#676381',1);
 // Garden in front of the school; foreground is unobstructed.
 for(let i=0;i<6;i++){ellipse(c,120+i*114,482,55,26,'#4c7777','#385861',1.5);ellipse(c,105+i*114,474,37,18,'#699a8c');flowers(c,87+i*114,490,5)}
 for(let i=0;i<6;i++)tree(c,i*130+28,475,.67+(i%3)*.10,i%2?'#5d8b8a':'#6d9d92');
 tree(c,60,510,1.38,'#557a80');tree(c,1450,510,1.47,'#5e8a82');streetLamp(c,226,501,t);streetLamp(c,744,501,t);streetLamp(c,1010,498,t);streetLamp(c,1231,498,t);
 c.fillStyle=grad(c,0,496,0,610,[[0,'#a1b2ac'],[.10,'#bab6c5'],[.3,'#a7a5b8'],[1,'#696b8e']]);c.fillRect(0,500,1480,110);
 for(let i=0;i<21;i++){let x=i*75;line(c,x,505,x-80+((i%3)*20),610,'#575b7d70',1.5)}for(let i=0;i<4;i++){line(c,0,525+i*26,1480,525+i*26,'#5555786a',2);line(c,0,527+i*26,1480,527+i*26,'#d8c6d24a',1)}
 for(let i=0;i<22;i++){let x=i*72;ellipse(c,x,506,15,4,'#729998');if(i%2===0)flowers(c,x+5,506,3)}
 if(phase==='outsideWalk')arrowSign(c,1123,248,t,'ВХОД');
}
function pillar(c,x,y,h){
 rr(c,x-17,y,34,h,4,grad(c,x-17,y,x+17,y,[[0,'#56516f'],[.27,'#aaa2bc'],[.5,'#c9b8cf'],[1,'#5b557b']]),'#534b70',2);
 rr(c,x-25,y-5,50,15,5,'#a89ab6','#615475',2);rr(c,x-25,y+8,50,7,3,'#6e607e','#504361',1.3);rr(c,x-25,y+h-14,50,17,5,'#8e7c9e','#504361',2);line(c,x-7,y+16,x-7,y+h-20,'#ead2e45f',2.3);line(c,x+7,y+16,x+7,y+h-20,'#4f456926',2)
}
function stained(c,x,y,w,h,t){
 arch(c,x-10,y-10,w+20,h+20,'#555171','#342f54',3);
 arch(c,x,y,w,h,grad(c,x,y,x,y+h,[[0,'#353c73'],[.5,'#6589b4'],[1,'#d8aecb']]),'#f0cfce',2.8);
 glow(c,x+w/2,y+61,w*.58,'#bfc4ff77');ellipse(c,x+w/2-5,y+44,21,21,'#ffedbd');ellipse(c,x+w/2+5,y+35,18,18,'#5f659e');
 for(let i=0;i<12;i++)star(c,x+12+(i*31)%(w-24),y+17+(i*41)%(h-35),2+(i%3),'#fae3c1');
 path(c,null,'#e4c3dd',p=>{p.moveTo(x+w/2,y+3);p.lineTo(x+w/2,y+h);p.moveTo(x+2,y+h*.52);p.lineTo(x+w-2,y+h*.52);p.moveTo(x+2,y+h*.78);p.lineTo(x+w/2,y+h*.52);p.lineTo(x+w-2,y+h*.78);p.moveTo(x+2,y+h*.40);p.quadraticCurveTo(x+w/2,y+h*.29,x+w/2,y+6);p.quadraticCurveTo(x+w/2,y+h*.29,x+w-2,y+h*.40)},2);
 path(c,'#e7d4ee18',null,p=>{p.moveTo(x+3,y+h*.55);p.lineTo(x+w*.5,y+h*.31);p.lineTo(x+w*.5,y+h*.75);p.closePath()});
 rr(c,x-7,y+h-4,w+14,12,4,'#b9a2c0','#6c597e',2);
}
function candle(c,x,y,t,i){let b=Math.sin(t*1.7+i)*5;c.save();c.translate(x,y+b);glow(c,0,-13,49,'#ffd78055');rr(c,-5,0,10,28,5,'#fff0cf','#a99bac',1.4);rr(c,1,1,3,23,1.5,'#d7c6cf');ellipse(c,0,0,5,2,'#ffe4b2');path(c,'#ffd28c','#e1b572',p=>{p.moveTo(0,-21-Math.sin(t*4+i)*1.5);p.quadraticCurveTo(11,-8,0,-4);p.quadraticCurveTo(-9,-8,0,-21);p.closePath()},1.1);ellipse(c,0,-9,2,5,'#fff7d7');c.restore()}
function bannerFlag(c,x,y,color){line(c,x-29,y,x+29,y,'#c8afc3',5);ellipse(c,x-30,y,4,4,'#f1cc97');ellipse(c,x+30,y,4,4,'#f1cc97');path(c,grad(c,x-23,y,x+23,y+91,[[0,color],[1,'#4c486d']]),'#c5aabd',p=>{p.moveTo(x-23,y+4);p.lineTo(x+23,y+4);p.lineTo(x+23,y+94);p.lineTo(x,y+76);p.lineTo(x-23,y+94);p.closePath()},2);path(c,null,'#ddbeab9f',p=>{p.moveTo(x-18,y+9);p.lineTo(x-18,y+84);p.lineTo(x,y+71);p.lineTo(x+18,y+84);p.lineTo(x+18,y+9)},1);star(c,x,y+34,16,'#f1d594',.38,4);star(c,x,y+59,4,'#f6dfb1')}
function drawInterior(c,t,isCommon){let width=isCommon?1800:1500;
 c.fillStyle=grad(c,0,0,0,610,[[0,'#2d294b'],[.27,'#5d567c'],[.68,'#8e81a2'],[.83,'#b9a4b8'],[1,'#59516e']]);c.fillRect(0,0,width,610);
 for(let x=0;x<width;x+=300){path(c,grad(c,x,0,x+200,115,[[0,'#3a3559'],[1,'#625478']]),'#443959',p=>{p.moveTo(x-20,0);p.quadraticCurveTo(x+150,40,x+150,101);p.quadraticCurveTo(x+150,40,x+320,0);p.lineTo(x+320,-20);p.lineTo(x-20,-20);p.closePath()},3);
 path(c,null,'#b49bc050',p=>{p.moveTo(x-4,9);p.quadraticCurveTo(x+125,39,x+150,108);p.quadraticCurveTo(x+175,39,x+304,9)},3.8);
 for(let y=126;y<467;y+=44){line(c,x,y,x+300,y,'#45395847',1.2);let k=y%3*37;line(c,x+k+85,y-44,x+k+85,y,'#45395847',1.2);line(c,x,y+1.5,x+300,y+1.5,'#c0abca2a',1)}
 }
 for(let x=120,i=0;x<width;x+=300,i++){glow(c,x+53,300,120,i%2?'#dcaecb2f':'#a7c7ff38');stained(c,x,158,105,215,t);bannerFlag(c,x+155,181,i%2?'#916591':'#586d99');pillar(c,x-52,103,371)}
 rr(c,0,459,width,35,4,'#8d7c9f','#5f557a',2);line(c,0,464,width,464,'#e3c5d89a',2);
 c.fillStyle=grad(c,0,495,0,610,[[0,'#b6a7bb'],[.17,'#91889e'],[1,'#5c526e']]);c.fillRect(0,495,width,115);
 for(let i=0;i<width/80+2;i++){line(c,i*80,495,i*80-48,610,'#55496880',1.5);line(c,i*80+2,495,i*80-46,610,'#dec4dc41',1)}for(let i=0;i<4;i++)line(c,0,515+i*30,width,515+i*30,'#5c506b65',1.8);
 for(let i=0;i<width/300;i++){let x=i*300+180;path(c,'#c6c2f31a',null,p=>{p.moveTo(x-33,374);p.lineTo(x+33,374);p.lineTo(x+100,506);p.lineTo(x-63,506);p.closePath()});ellipse(c,x,516,76,15,'#f7dbf81b')}
 if(!isCommon){path(c,'#785591','#ead2c8',p=>{p.moveTo(555,493);p.lineTo(947,493);p.lineTo(1050,610);p.lineTo(452,610);p.closePath()},3);path(c,null,'#d7b4c6',p=>{p.moveTo(580,498);p.lineTo(480,610);p.moveTo(922,498);p.lineTo(1022,610)},2);star(c,750,548,30,'#dcb8d3',.28,4)}
 else{path(c,'#785783','#e9c5d2',p=>{p.moveTo(0,548);p.lineTo(width,548);p.lineTo(width,610);p.lineTo(0,610);p.closePath()},3);for(let x=80;x<width;x+=130)star(c,x,581,12,'#d5a7cf')}
 for(let i=0;i<width/130;i++){candle(c,65+i*135,95+Math.sin(i*2.7)*25,t,i)}
}
function door(c,x,y,open,t,label){arch(c,x-9,y-9,131,238,'#827097','#f0cce2',2);arch(c,x,y,113,229,open?grad(c,x,y,x+113,y+229,[[0,'#d7bef0'],[1,'#f9d99d']]):'#655075','#bda2ca',3);if(open){glow(c,x+57,y+100,104,'#ffe8b66c');star(c,x+57,y+68,18,'#fff5cb')}else{line(c,x+56,y+10,x+56,y+225,'#423957',3);for(let j=0;j<2;j++){rr(c,x+13+j*56,y+83,32,93,4,'#8c719c','#aa90b8',2);ellipse(c,x+48+j*16,y+134,4,4,'#edc486')}}rr(c,x-13,y-35,139,29,8,'#69547d','#e3c2d7',2);c.textAlign='center';c.fillStyle='#ffebba';c.font='bold 13px system-ui';c.fillText(label,x+56,y-16);if(open)arrowSign(c,x+56,y-57,t,'ПРОХОД')}
function arrowSign(c,x,y,t,label){c.save();c.translate(x,y+Math.sin(t*3)*6);glow(c,0,12,48,'#fff0a85e');c.font='900 11px system-ui';let width=Math.min(228,Math.max(94,c.measureText(label).width+24));rr(c,-width/2,-15,width,27,13,'#fff4d5','#c6a3bd',2);c.textAlign='center';c.fillStyle='#754d9e';c.fillText(label,0,3,width-14);path(c,'#fce29b','#a678a9',p=>{p.moveTo(-9,18);p.lineTo(9,18);p.lineTo(0,30);p.closePath()},1.5);c.restore()}
function stool(c,x,y){ellipse(c,x,y+1,36,7,'#20182c50');for(let side of [-1,1]){path(c,grad(c,x-28,y-46,x+28,y,[[0,'#aa7b70'],[.46,'#69423f'],[1,'#352631']]),'#382839',p=>{p.moveTo(x+side*17,y-47);p.lineTo(x+side*27,y);p.lineTo(x+side*17,y);p.lineTo(x+side*9,y-47);p.closePath()},1.6);line(c,x+side*13,y-44,x+side*21,y-3,'#cda28c80',1.3)}line(c,x-20,y-15,x+20,y-15,'#65464f',5);ellipse(c,x,y-46,41,12,grad(c,x-42,y-55,x+42,y-38,[[0,'#b08192'],[.4,'#70505e'],[1,'#4c3a50']]),'#382839',1.8);ellipse(c,x,y-51,40,10,grad(c,x-40,y-55,x+40,y-42,[[0,'#e0b3b0'],[.47,'#b9828d'],[1,'#8a647c']]),'#8a6379',1.6);path(c,null,'#f8d3c4a0',p=>{p.moveTo(x-30,y-53);p.quadraticCurveTo(x,y-59,x+27,y-53)},1.4)}
function table(c,x,y,w,t){for(let i=0;i<2;i++)rr(c,x+22+i*(w-65),y+24,15,62,6,'#755f86','#584564',2);rr(c,x-6,y+5,w+12,27,8,'#96769b','#654d7a',3);rr(c,x-10,y,w+20,14,7,'#d2aeaf','#94768f',2);rr(c,x+w*.33,y+2,w*.34,25,4,'#9e7ab4','#c3a1c9',1);for(let i=0;i<4;i++){let xx=x+24+i*(w-48)/3;ellipse(c,xx,y,18,5,'#f8e4d7','#d6b3c5',1);ellipse(c,xx,y-2,10,3,'#d8b7b6');rr(c,xx+21,y-12,8,11,3,'#d6b6d6','#9a7da4',1)}candle(c,x+w/2,y-30,t,4)}
let scene='outside',phase='outsideIntro',P={x:173,y:floor,vy:0,dir:1,walk:0},kiraX=400,camera=0,viewW=1000,viewH=610,scale=1,keys={left:false,right:false,jump:false,duck:false},stageTime=0,last=0,phaseStart=0,nextCallback=null,deadline=0,started=false,timerActive=false,choiceMade=false,bannerUntil=0,toastUntil=0;
const world=$('#world'), ctx=world.getContext('2d');
const stage=$('#stage');
function resize(){if(!started)return;let r=stage.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);world.width=Math.max(1,Math.round(r.width*dpr));world.height=Math.max(1,Math.round(r.height*dpr));viewW=r.width/r.height*610;viewH=610;scale=world.height/610;camera=clamp(camera,0,Math.max(0,widths[scene]-viewW))}
window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe(stage);
function floatingMagic(c,x,y,t){const colors={'Фей':'#bdeac5','Вампир':'#ffb1ba','Перевёртыш':'#cad4ff','Волшебница':'#ffe6a4','Русалка':'#aaf4ff'},color=colors[ability]||'#fff2b4';for(let j=0;j<5;j++){let a=t*.6+j*TAU/5,xx=x+Math.cos(a)*42,yy=y-92+Math.sin(a)*39;glow(c,xx,yy,13,color+'45');star(c,xx,yy,3+Math.sin(t+j),color)}}
function nameTag(c,x,y,txt){c.font='bold 13px system-ui';let w=Math.min(175,c.measureText(txt).width+18);rr(c,x-w/2,y,w,23,11,'#392d52e8','#c4abc9',1.1);c.textAlign='center';c.fillStyle='#fff0d9';c.fillText(txt,x,y+15,w-10)}
function drawGame(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,world.width,world.height);ctx.fillStyle=scene==='bedroom'?roomInfo[ability].colors[0]:'#817398';ctx.fillRect(0,0,world.width,world.height);ctx.setTransform(scale,0,0,scale,0,0);if(viewW>widths[scene])ctx.translate((viewW-widths[scene])/2,0);ctx.translate(-clamp(camera,0,Math.max(0,widths[scene]-viewW)),0);let c=ctx;
 if(scene==='outside'){if(!artPanel(c,'world',0,widths.outside))drawOutside(c,t);else doorwayIndicator(c,1207,235,t,'ВХОД',phase==='outsideWalk');character(c,375,floor,5,.9,{t:t+1,dir:-1});character(c,480,floor,3,1,{t:t+.3});character(c,590,floor,6,.94,{t:t+.8,dir:-1});character(c,710,floor,4,1.06,{t,dir:-1});nameTag(c,480,285,'Кира');nameTag(c,710,275,'Учительница')}
 if(scene==='sorting'){let open=phase==='sortingExit';if(!artPanel(c,'world',1,widths.sorting)){drawInterior(c,t,false);door(c,1310,272,open,t,'ОБЩИЙ ЗАЛ')}else doorwayIndicator(c,1366,238,t,'ОБЩИЙ ЗАЛ',open);character(c,315,floor,5,.88,{t});character(c,385,floor,6,.92,{t:t+2});character(c,950,floor,4,1.06,{t,dir:-1});nameTag(c,950,275,'Учительница');stool(c,750,floor);
 let kiraSeated=['kiraSit','kiraAnnouncement'].includes(phase),pSeated=['selection','result'].includes(phase);
 if(!kiraSeated&&!pSeated)hat(c,750,floor-62,1,t,false);
 character(c,kiraX,floor,3,1,{t,gaitKey:'kira',walk:phase==='kiraWalk'||phase==='kiraBack'?1:0,sit:kiraSeated,hat:kiraSeated,nervous:phase==='kiraNervous',talking:phase==='kiraAnnouncement',dir:phase==='kiraBack'?-1:1});
 if(phase==='kiraNervous'){let n=Math.sin(t*7);rr(c,kiraX+27,306+n*3,40,32,13,'#fff4d9','#c9a1cd',2);c.fillStyle='#9b6cb9';c.font='bold 23px system-ui';c.textAlign='center';c.fillText('!',kiraX+47,329+n*3);star(c,kiraX-38,354,5,'#fff1c1')}
 if(phase==='playerWalk')arrowSign(c,750,280,t,'СЮДА');
 if(kiraSeated||pSeated)floatingMagic(c,750,355,t);
 }
 if(scene==='common'){let open=phase==='commonExit',newArt=artPanel(c,'world',2,widths.common);if(!newArt){drawInterior(c,t,true);door(c,1607,272,open,t,'СПАЛЬНИ');for(let i=0;i<4;i++){let x=160+i*410;character(c,x+50,458,5+i%2,.78,{t:t+i,dir:-1});character(c,x+160,458,i%2?3:2,.77,{t:t+i+1});table(c,x,422,i===3?170:280,t+i)}drawChessTable(c,1215,441,t)}else{doorwayIndicator(c,1664,235,t,'СПАЛЬНИ',open);character(c,570,488,5,.82,{t,dir:1});character(c,880,488,6,.83,{t,dir:-1});character(c,1450,488,5,.83,{t,dir:-1});}character(c,365,floor,4,1.06,{t,dir:-1});nameTag(c,365,275,'Учительница');character(c,1140,floor,3,1,{t,dir:-1});nameTag(c,1140,285,'Кира');if(phase==='meetKira')arrowSign(c,1140,231,t,'КИРА')}

 if(scene==='corridor'&&!drawArtCorridor(c,t))drawCorridor(c,t);if(scene==='bedroom'&&!winterBedroom(c,t)&&!mermaidDorm(c,t)&&!drawArtBedroom(c,t))drawBedroom(c,t);if(['schoolHall','cafeteria','library','clearing','classroom','pool'].includes(scene))drawSchoolBackground(c,t);drawWinterScene(c,t);drawSchoolPoints(c,t);
 let pSeated=scene==='sorting'&&['selection','result'].includes(phase);drawSchoolPlayer(c,t,{dir:P.dir,t,walk:P.walk,sit:pSeated,hat:pSeated,talking:phase==='result',duck:keys.duck&&!pSeated,blink:Math.sin(t*1.15+.7)>.995});drawStudentMagic(c,t);
 if(!pSeated){nameTag(c,P.x,P.y-schoolPlayerHeight()-(winterHat?35:0),playerName);if(['common','bedroom'].includes(scene))floatingMagic(c,P.x,P.y,t)}
 // soft foreground motes
 for(let i=0;i<24;i++){let x=(i*173+Math.sin(t*.45+i)*19)%widths[scene],y=100+(i*137)%360+Math.sin(t*.8+i)*10;c.globalAlpha=.5+.3*Math.sin(t+i);star(c,x,y,2+(i%3)*.7,'#fff1bc');c.globalAlpha=1}
}
const portrait=$('#portrait');
function refreshDialoguePortrait(pic){let c=portrait.getContext('2d');c.clearRect(0,0,130,130);if(pic==='hat'){hat(c,65,112,1.24,0,true);star(c,20,22,7,'#fff0ba')}else if(pic==='star'){glow(c,65,65,63,'#c598e65c');star(c,65,65,46,'#e5c27b',.42,5);star(c,65,62,29,'#fff3c9',.44,5)}else if(!drawArtPortrait(c,pic)){character(c,65,328,pic,1.7,{noShadow:true});}}
function dialogue(who,words,pic,callback=null){$('#alt').hidden=true;$('#alt').onclick=null;$('#next').textContent='Дальше →';$('#speaker').textContent=who;$('#line').textContent=words;nextCallback=callback;$('#next').hidden=!callback;lastPortrait=pic;refreshDialoguePortrait(pic);}

$('#next').onclick=()=>{if(nextCallback){let cb=nextCallback;nextCallback=null;$('#next').hidden=true;fx();cb()}};
function mission(txt){$('#mission').textContent=txt;$('#mission').hidden=!txt}
function setPhase(p){phase=p;phaseStart=performance.now()/1000;P.walk=0;keys.jump=false}
function showBanner(txt){$('#banner').textContent=txt;$('#banner').classList.add('show');bannerUntil=performance.now()/1000+2.6}
function toast(txt){$('#toast').textContent=txt;$('#toast').hidden=false;toastUntil=performance.now()/1000+2.4}
function enterScene(s){if(schoolDay>=2&&SCHOOL_SCENES.has(s)){enterSchool(s);return}resetKeys();scene=s;camera=0;P.x=s==='outside'?173:170;lastDoor=-1;P.y=floor;P.vy=0;P.dir=1;P.walk=0;$('#step').textContent=({outside:'1',sorting:'2',common:'3',corridor:'4',bedroom:'5'})[s]+' / 5';$('#placeName').textContent=({outside:'У входа в школу',sorting:'Зал распределения',common:'Общий зал',corridor:'Коридор спален',bedroom:roomInfo[ability].name})[s];$('#profile').hidden=!['common','corridor','bedroom'].includes(s);resize();fx('door');
 if(s==='outside'){setPhase('outsideIntro');mission('Послушай учительницу');dialogue('Учительница','Ребята, проходим в зал!',4,()=>{setPhase('outsideWalk');mission('Иди вправо к дверям школы →');dialogue('Задание','Вход открыт! Дойди до сияющих дверей.', 'star')})}
 else if(s==='sorting'){kiraX=490;setPhase('sortingIntro');mission('Смотри распределение Киры');dialogue('Учительница','Кира, подходи!',4,()=>{setPhase('kiraWalk');dialogue('Кира','Ой, немного страшно…',3)})}
 else if(s==='common'){setPhase('commonWelcome');mission('');profileUpdate();dialogue('Учительница',playerName+', поздравляю с началом обучения! Добро пожаловать в тайную школу магии!',4,()=>{setPhase('meetKira');mission('Найди Киру в Общем зале →');dialogue('Задание','Кира ждёт тебя рядом с шахматным столиком.', 'star')});showBanner('Добро пожаловать!')}
 else if(s==='corridor'){setPhase('findRoom');profileUpdate();mission('Найди свою спальню: '+roomInfo[ability].short);dialogue('Правила школы','Никому нельзя заходить в чужую спальню! Твоя дверь отмечена сияющей звездой.', 'star');}
 else if(s==='bedroom'){setPhase('roomFree');profileUpdate();mission('Осмотрись и подойди к своей кровати');dialogue('Твоя спальня','Уютная спальня для '+roomInfo[ability].people+'. Здесь можно отдохнуть.','star');showBanner('ТВОЯ СПАЛЬНЯ');}
 syncSchoolUI();safeSave();
}
function profileUpdate(){let el=$('#profile');el.replaceChildren();let name=document.createElement('strong');name.textContent=playerName;el.append(name);for(let [k,v] of [['Стихия',ability],...(ability==='Перевёртыш'?[['Облик',shape]]:[]),['Выбор шляпы',hatResult],['Рост',playerHeight+' см'],['Спальня',roomInfo[ability].short]]){let div=document.createElement('div'),b=document.createElement('b');b.textContent=k+': ';div.append(b,document.createTextNode(v));el.append(div)}}
$('#begin').onclick=()=>{const n=$('#name').value.trim();if(!n){$('#status').textContent='Сначала напиши своё имя!';$('#status').style.color='#b65889';$('#name').focus();return}if(readSave()&&!confirm('Начать новую историю? Старое сохранение будет заменено.'))return;clearSave();resetSchool();playerName=n;hatResult='';galleons=300;chessRewarded=false;syncWallet();started=true;bannerUntil=0;toastUntil=0;choiceMade=false;timerActive=false;$('#choiceCover').hidden=true;stopChess();$('#setup').hidden=true;$('#game').hidden=false;window.scrollTo(0,0);initAudio();enterScene('outside');last=performance.now();requestAnimationFrame(frame)};
$('#name').addEventListener('keydown',e=>{if(e.key==='Enter')$('#begin').click()});
$('#restart').onclick=()=>{if(!confirm('Начать историю заново и выбрать нового героя?'))return;fx();started=false;clearSave();resetSchool();timerActive=false;choiceMade=false;stopChess();$('#choiceCover').hidden=true;$('#banner').classList.remove('show');$('#toast').hidden=true;$('#game').hidden=true;$('#setup').hidden=false;$('#status').textContent='На старте тебе выдадут 300 галеонов.';$('#status').style.color='';resetKeys();window.scrollTo(0,0)};
function startChoice(){P.x=750;P.y=floor;P.vy=0;P.dir=1;setPhase('selection');choiceMade=false;timerActive=true;deadline=performance.now()+15000;$('#choiceCover').hidden=false;$('#timer').textContent='15 сек';$('#timerFill').style.width='100%';mission('Выбери за 15 секунд');dialogue('Волшебная шляпа','Хм-м… Какой путь тебе ближе?', 'hat');fx('announce');}
function finishChoice(value,automatic=false){if(!timerActive||choiceMade)return;choiceMade=true;timerActive=false;hatResult=value;$('#choiceCover').hidden=true;setPhase('result');mission('Распределение завершено!');dialogue('Волшебная шляпа',value+'!', 'hat',()=>{setPhase('sortingExit');P.x=750;mission('Иди вправо в Общий зал →');dialogue('Учительница','Поздравляю! Теперь отправляйся в Общий зал.',4)});showBanner(value.toUpperCase()+'!');fx('announce');if(automatic)toast('Шляпа выбрала за тебя')}
$$('[data-result]').forEach(b=>b.onclick=()=>finishChoice(b.dataset.result));
function update(dt,now){let elapsed=now-phaseStart;
 if(phase==='kiraWalk'){kiraX=Math.min(750,kiraX+115*dt);if(kiraX>=750){setPhase('kiraNervous');dialogue('Кира','Надеюсь, всё получится!',3)}}
 else if(phase==='kiraNervous'&&elapsed>1.3){setPhase('kiraSit');dialogue('Волшебная шляпа','Посмотрим, какая магия скрывается в тебе…','hat')}
 else if(phase==='kiraSit'&&elapsed>1.4){setPhase('kiraAnnouncement');dialogue('Волшебная шляпа','Волшебница!','hat');showBanner('ВОЛШЕБНИЦА!');fx('announce')}
 else if(phase==='kiraAnnouncement'&&elapsed>2.6){setPhase('kiraBack');dialogue('Кира','Ура! Я волшебница!',3)}
 else if(phase==='kiraBack'){kiraX=Math.max(490,kiraX-130*dt);if(kiraX<=490){setPhase('playerCall');mission('Твоя очередь!');dialogue('Учительница',playerName+', теперь твоя очередь!',4,()=>{setPhase('playerWalk');mission('ПОДОЙДИ, НАДЕНЬ И СЯДЬ');dialogue('Задание','Подойди к табурету со шляпой.','star')})}}
 let movable=!schoolModal&&['outsideWalk','playerWalk','sortingExit','commonWelcome','meetKira','commonExit','findRoom','roomFree','roomRested','schoolFree'].includes(phase);
 if(movable){let v=clamp((keys.right?1:0)-(keys.left?1:0)+joyAxis,-1,1);P.walk=Math.abs(v);if(v)P.dir=v;P.x=clamp(P.x+v*(schoolDay>=2&&magicForm&&ability==='Перевёртыш'?245+magicStats.energy*5:ponyActive()?155:150)*dt,60,widths[scene]-60);if((keys.jump||joyJump)&&P.y>=floor-.1&&P.vy===0){P.vy=-395;keys.jump=false;joyJump=false;fx()}P.vy+=960*dt;P.y+=P.vy*dt;if(P.y>=floor){P.y=floor;P.vy=0}
 if(phase==='outsideWalk'&&Math.abs(P.x-(artReady.world?1207:1123))<51&&P.y>floor-36){enterScene('sorting');return}
 if(phase==='playerWalk'&&Math.abs(P.x-750)<37&&P.y>floor-32){startChoice()}
 if(phase==='sortingExit'&&Math.abs(P.x-1366)<50&&P.y>floor-36){enterScene('common');return}
 if(phase==='meetKira'&&Math.abs(P.x-1110)<80&&P.y>floor-36){offerChess();return}
 if(phase==='commonExit'&&Math.abs(P.x-1664)<55&&P.y>floor-36){enterScene('corridor');return}
 if(phase==='findRoom'&&P.y>floor-40){let idx=roomDoors.findIndex(d=>Math.abs(P.x-d.x)<50);if(idx<0)lastDoor=-1;else if(idx!==lastDoor){lastDoor=idx;let d=roomDoors[idx];if(d.key===ability){enterScene('bedroom');return}else{fx();toast('🔒 Это чужая спальня!');dialogue('Магическая дверь','Сюда нельзя. Поищи спальню своей стихии.','star')}}}
 if(schoolDay===1&&phase==='roomFree'&&Math.abs(P.x-1050)<95&&P.y>floor-40){setPhase('roomRest');resetKeys();mission('Твоя кровать');dialogue('Твоя история','День был полон волшебства. Пора отдохнуть?', 'star',showMorningPrompt);$('#next').textContent='Спать 🌙';$('#alt').hidden=false;$('#alt').textContent='Ещё погулять';$('#alt').onclick=()=>{setPhase('roomFree');P.x=930;dialogue('Твоя спальня','Можно ещё немного осмотреться.','star')}}
 }else{P.walk=0;P.vy=0;P.y=floor}
 if(schoolDay>=2){updateSchoolProximity();updateWinter(dt,now)}
 if(timerActive){let remaining=Math.max(0,deadline-performance.now());$('#timer').textContent=Math.ceil(remaining/1000)+' сек';$('#timerFill').style.width=(remaining/15000*100)+'%';if(remaining===0)finishChoice(Math.random()<.5?'Фея':'Волшебница',true)}
 if(now>bannerUntil)$('#banner').classList.remove('show');if(now>toastUntil)$('#toast').hidden=true;
 let focus=P.x;if(['kiraWalk','kiraNervous','kiraSit','kiraAnnouncement','kiraBack'].includes(phase))focus=kiraX;if(phase==='sortingIntro')focus=545;if(phase==='outsideIntro')focus=440;if(phase==='playerCall')focus=P.x;
 let target=clamp(focus-viewW*.46,0,Math.max(0,widths[scene]-viewW));camera+=(target-camera)*Math.min(1,dt*5.5);
}
function frame(ms){if(!started)return;let dt=Math.min(.05,Math.max(0,(ms-last)/1000));last=ms;let now=ms/1000;update(dt,now);drawGame(now);requestAnimationFrame(frame)}
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump',ArrowDown:'duck',KeyS:'duck'};
function resetKeys(){resetJoy();for(let k in keys)keys[k]=false;$$('.control').forEach(b=>b.classList.remove('pressed'))}
window.addEventListener('keydown',e=>{if(!started||chessActive||schoolModal)return;if(e.code==='Enter'&&nextCallback){e.preventDefault();$('#next').click();return}let k=keyMap[e.code];if(k&&!(e.target.tagName==='BUTTON'&&(e.code==='Space'||e.code==='Enter'))){e.preventDefault();if(!timerActive){keys[k]=true;let b=$('[data-key="'+k+'"]');if(b)b.classList.add('pressed')}}});
window.addEventListener('keyup',e=>{let k=keyMap[e.code];if(k){keys[k]=false;let b=$('[data-key="'+k+'"]');if(b)b.classList.remove('pressed')}});
window.addEventListener('blur',resetKeys);
$$('.control').forEach(b=>{let k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();if(timerActive||chessActive||schoolModal)return;b.setPointerCapture(e.pointerId);keys[k]=true;b.classList.add('pressed');initAudio()});let end=e=>{keys[k]=false;b.classList.remove('pressed')};b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);b.addEventListener('contextmenu',e=>e.preventDefault())});
// The bedrooms are assigned only by the original magic choice.
const roomInfo={
 'Вампир':{name:'Спальня вампиров',short:'Вампиры',people:'вампиров',colors:['#35243d','#6d293f','#a84c64','#211c31','#c55a72','#ebadad'],symbol:'moon',icon:'vampire'},
 'Перевёртыш':{name:'Спальня перевёртышей',short:'Перевёртыши',people:'перевёртышей',colors:['#e8e4f6','#b7dcee','#e8a9cd','#fbf7fb','#d79bb9','#fff5ac'],symbol:'paw',icon:'paw'},
 'Волшебница':{name:'Спальня волшебниц',short:'Волшебницы',people:'волшебниц',colors:['#e6d7ab','#a8a9bc','#d5aa60','#f9f4e3','#bd9b51','#fff0b0'],symbol:'star',icon:'wand'},
 'Фей':{name:'Спальня феев',short:'Феи',people:'феев',colors:['#477869','#8bb7a0','#8dc183','#d4e4bc','#5b9871','#f5e8a9'],symbol:'leaf',icon:'fairy'},
 'Русалка':{name:'Спальня русалок под водой',short:'Русалки',people:'русалок',colors:['#265b87','#9ed8e2','#8b8fc9','#e8f7ff','#548cac','#e4ffe9'],symbol:'shell',icon:'mermaid'},
 'Любовь':{name:'Розовая спальня любви',short:'Любовь',people:'хранителей любви',colors:['#efb5cd','#ffdfeb','#ce729d','#fff3f9','#cf88ae','#fff1d2'],symbol:'heart',icon:'heart'},
 'Облака':{name:'Летающая спальня облаков',short:'Облака',people:'хранителей облаков',colors:['#97c6eb','#e2f5ff','#b0c9ef','#f9fcff','#95aed7','#fff6cf'],symbol:'cloud',icon:'cloud'}
};
const roomDoors=[{key:'Вампир',x:280},{key:'Перевёртыш',x:660},{key:'Волшебница',x:1040},{key:'Фей',x:1420},{key:'Русалка',x:1900},{key:'Любовь',x:2280},{key:'Облака',x:2660}];
let lastDoor=-1,chessActive=false;
let joyAxis=0,joyJump=false,joyPointer=null,joyUp=false;
const joy=$('#joystick'),knob=$('#joyKnob');
function resetJoy(){joyAxis=0;joyJump=false;joyUp=false;joyPointer=null;knob.style.transform='translate(0,0)'}
function joyMove(e){let r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,lim=r.width*.31;let n=Math.hypot(dx,dy);if(n>lim){dx*=lim/n;dy*=lim/n}knob.style.transform='translate('+dx+'px,'+dy+'px)';joyAxis=Math.abs(dx)<lim*.18?0:clamp(dx/lim,-1,1);if(dy<-lim*.57&&!joyUp){joyJump=true;joyUp=true}if(dy>-lim*.35)joyUp=false}
joy.addEventListener('pointerdown',e=>{e.preventDefault();if(!started||timerActive||chessActive||schoolModal||joyPointer!==null)return;joyPointer=e.pointerId;joy.setPointerCapture(e.pointerId);joyMove(e);initAudio()});
joy.addEventListener('pointermove',e=>{if(joyPointer===e.pointerId)joyMove(e)});
for(const type of ['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(type,e=>{if(joyPointer===e.pointerId)resetJoy()});
joy.addEventListener('contextmenu',e=>e.preventDefault());
function offerChess(){setPhase('chessOffer');resetKeys();mission('Шахматы с Кирой');dialogue('Кира','Привет, '+playerName+'! Хочешь сыграть со мной в шахматы?',3,()=>startChess());$('#next').textContent='Сыграть ♟';$('#alt').hidden=false;$('#alt').textContent='Отказаться';$('#alt').onclick=()=>{fx();dialogue('Кира','Ничего страшного, сыграем в другой раз!',3,bedtime)}}
function bedtime(){stopChess();setPhase('bedtime');mission('Послушай учительницу');dialogue('Учительница','Уже поздно, пора идти в спальни.',4,()=>{setPhase('commonExit');mission('Иди вправо, в коридор спален →');dialogue('Учительница','Каждый ученик может входить только в спальню своей стихии.',4)});}
function roomTrace(c,x,y,k,col,r=23){c.save();c.translate(x,y);c.scale(r/23,r/23);
 if(k==='moon'){ellipse(c,0,0,17,17,col);ellipse(c,8,-7,15,15,'#403044');star(c,15,12,4,col)}
 else if(k==='paw'){ellipse(c,0,8,11,8,col);for(let i=0;i<4;i++)ellipse(c,-13+i*8.6,-7-(i===1||i===2?5:0),4,5.5,col)}
 else if(k==='leaf'){path(c,col,null,p=>{p.moveTo(-2,16);p.bezierCurveTo(-26,-6,-5,-24,20,-21);p.bezierCurveTo(22,4,10,16,-2,16);p.closePath()});path(c,null,'#496e60',p=>{p.moveTo(-14,21);p.lineTo(13,-13);p.moveTo(-4,7);p.lineTo(-9,-7);p.moveTo(3,-1);p.lineTo(15,-3)},2)}
 else if(k==='shell'){path(c,col,'#6582a8',p=>{p.moveTo(0,19);p.bezierCurveTo(-28,0,-20,-22,0,-21);p.bezierCurveTo(20,-22,28,0,0,19);p.closePath()},1.4);for(let i=-2;i<=2;i++)line(c,0,16,i*7,-14,'#6582a8',1.5)}else star(c,0,0,22,col,.39,5);c.restore()}
function drawChessTable(c,x,y,t){
 ellipse(c,x,y+58,62,7,'#3b2b4a33');for(let i of [-1,1]){rr(c,x+i*34-6,y+5,12,55,5,'#76577c','#58415f',2)}rr(c,x-62,y-5,124,20,7,'#ab83a6','#745883',2);rr(c,x-65,y-10,130,12,5,'#e1b5b6','#87688b',2);
 c.save();c.translate(x-45,y-12);c.transform(1,0,.4,.5,0,0);for(let a=0;a<8;a++)for(let b=0;b<8;b++){c.fillStyle=(a+b)%2?'#8f75ac':'#f6dfc4';c.fillRect(b*10,a*10-80,10,10)}c.restore();for(let i=0;i<8;i++){let xx=x-47+i*12;ellipse(c,xx,y-19,4,2,'#674d87');rr(c,xx-2,y-29,4,9,2,'#eee0f2','#68517c',1);ellipse(c,xx,y-30,3,3,'#fbebd9','#68517c',1)}}
function drawCorridor(c,t){
 c.fillStyle=grad(c,0,0,0,610,[[0,'#38334f'],[.3,'#6c6289'],[.72,'#b3a5bf'],[1,'#635b7d']]);c.fillRect(0,0,1700,610);
 for(let x=0;x<1700;x+=210){path(c,null,'#514668',p=>{p.moveTo(x,88);p.quadraticCurveTo(x+105,-30,x+210,88)},9)}
 for(let y=120;y<510;y+=48){line(c,0,y,1700,y,'#675d823b',1.5);for(let x=(y%3)*51;x<1700;x+=140)line(c,x,y-48,x,y,'#675d823b',1.5)}
 for(let x=90;x<1700;x+=380){pillar(c,x,100,390);candle(c,x+48,145,t,x);candle(c,x+330,145,t,x+1)}
 rr(c,0,470,1700,26,4,'#88779b','#695d85',2);
 c.fillStyle=grad(c,0,495,0,610,[[0,'#a69cac'],[1,'#77708d']]);c.fillRect(0,495,1700,115);
 for(let x=0;x<1700;x+=80)line(c,x,495,x-30,610,'#756b8855',1.5);rr(c,0,552,1700,39,4,'#8268a5','#c1a4c9',2);
 drawCorridorExtension(c,t);for(let d of roomDoors.slice(0,4)){let x=d.x,info=roomInfo[d.key],p=info.colors,open=d.key===ability;
   arch(c,x-79,218,158,279,'#6b5c82','#d2bad3',4);arch(c,x-65,231,130,267,grad(c,x-65,240,x+65,495,[[0,p[0]],[1,p[2]]]),'#e4cdce',3);
   arch(c,x-53,241,106,237,open?grad(c,x,230,x,490,[[0,p[3]],[1,p[1]]]):p[0],p[2],2);
   if(open){glow(c,x,365,86,'#fff2b070');arrowSign(c,x,165,t,'ТВОЯ');}else{line(c,x,243,x,480,p[3],2);rr(c,x-14,400,28,21,5,'#f3d9af','#997157',2);path(c,null,'#f3d9af',z=>{z.moveTo(x-7,400);z.lineTo(x-7,392);z.arc(x,392,7,Math.PI,0);z.lineTo(x+7,400)},4);ellipse(c,x,410,2,4,'#8e6e62')}
   ellipse(c,x,306,30,30,p[0],p[5],2);roomTrace(c,x,306,info.symbol,p[5],20);
   rr(c,x-111,195,222,31,9,'#f8ebdf','#b49ac7',2);c.textAlign='center';c.font='bold 14px system-ui';c.fillStyle='#59416e';c.fillText(info.name,x,215,207);
   if(open)star(c,x+49,425,8,'#fff7c5');
 }}
function bedroomWindow(c,x,y,p,t){arch(c,x-6,y-6,146,197,p[2],p[4],2);arch(c,x,y,134,185,grad(c,x,y,x,y+185,[[0,'#3a416e'],[1,'#77729c']]),'#f2e3dc',3);ellipse(c,x+86,y+49,25,25,'#fff4d5');ellipse(c,x+97,y+40,19,19,'#55567e');for(let i=0;i<9;i++)star(c,x+14+(i*29)%109,y+15+(i*41)%132,2.4,'#fff0c9');line(c,x+67,y+5,x+67,y+185,'#dfc9d8',2);line(c,x+3,y+99,x+131,y+99,'#dfc9d8',2);
 path(c,p[2],p[4],z=>{z.moveTo(x-18,y-3);z.lineTo(x+23,y-3);z.quadraticCurveTo(x+12,y+82,x+24,y+105);z.lineTo(x+18,y+192);z.lineTo(x-19,y+192);z.closePath()},2);
 path(c,p[2],p[4],z=>{z.moveTo(x+111,y-3);z.lineTo(x+152,y-3);z.lineTo(x+153,y+192);z.lineTo(x+116,y+192);z.lineTo(x+110,y+105);z.quadraticCurveTo(x+123,y+82,x+111,y-3);z.closePath()},2);line(c,x-24,y-6,x+158,y-6,p[4],5);line(c,x-20,y+103,x+21,y+103,p[5],4);line(c,x+113,y+103,x+154,y+103,p[5],4);rr(c,x-12,y+182,158,11,4,p[3],p[4],2)}
function bed(c,x,y,p,symbol,own=false,t=0){let outline=p[4];ellipse(c,x+98,y+112,111,12,'#42334d38');
 rr(c,x-13,y-23,42,128,15,p[0],outline,3);rr(c,x-5,y-16,26,68,13,p[2],p[5],2);roomTrace(c,x+8,y+12,symbol,p[5],13);
 // canopy, mattress and a soft quilt.
 line(c,x-5,y-40,x-5,y-164,outline,5);line(c,x+212,y-12,x+212,y-164,outline,5);path(c,p[2],outline,z=>{z.moveTo(x-22,y-157);z.quadraticCurveTo(x+104,y-210,x+228,y-157);z.lineTo(x+215,y-139);z.quadraticCurveTo(x+155,y-113,x+104,y-143);z.quadraticCurveTo(x+54,y-113,x-7,y-139);z.closePath()},3);line(c,x-8,y-142,x+216,y-142,p[5],3);
 path(c,p[2],outline,z=>{z.moveTo(x-8,y-144);z.quadraticCurveTo(x+8,y-102,x-6,y-56);z.lineTo(x-22,y-24);z.lineTo(x+3,y-24);z.quadraticCurveTo(x+21,y-89,x+19,y-142);z.closePath()},2);
 path(c,p[2],outline,z=>{z.moveTo(x+216,y-144);z.quadraticCurveTo(x+199,y-102,x+213,y-56);z.lineTo(x+229,y-24);z.lineTo(x+204,y-24);z.quadraticCurveTo(x+187,y-89,x+190,y-142);z.closePath()},2);
 rr(c,x,y+64,216,36,9,p[0],outline,3);rr(c,x,y+28,216,43,11,p[3],outline,2);
 rr(c,x+7,y+24,57,38,12,'#fff7f2',outline,2);ellipse(c,x+30,y+39,19,9,'#ffffff8e');rr(c,x+66,y+27,142,45,11,p[2],outline,2);rr(c,x+66,y+54,149,20,5,p[1],outline,2);
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)roomTrace(c,x+82+i*33,y+36+j*12,symbol,p[5],4.7);
 rr(c,x+188,y+5,37,100,13,p[0],outline,3);rr(c,x+197,y+14,19,50,8,p[2],outline,2);roomTrace(c,x+206,y+31,symbol,p[5],9);
 for(let i=0;i<2;i++)rr(c,x+8+i*194,y+95,16,16,5,outline);
 if(own){rr(c,x+28,y-105,151,27,12,'#fff8e4',p[4],2);c.textAlign='center';c.fillStyle='#675178';c.font='bold 13px system-ui';c.fillText(playerName,x+104,y-87,140);arrowSign(c,x+104,y-204,t,'ТВОЯ КРОВАТЬ')}
}
function drawBedroom(c,t){let info=roomInfo[ability],p=info.colors,w=1450,dark=ability==='Вампир';
 c.fillStyle=grad(c,0,0,0,610,[[0,p[0]],[.58,p[1]],[1,p[3]]]);c.fillRect(0,0,w,610);for(let q of [213,710,1205])glow(c,q,214,220,ability==='Вампир'?'#d4709d38':'#e0def83c');
 for(let x=40;x<w;x+=105){line(c,x,0,x,480,p[4]+'35',2);for(let y=48;y<470;y+=92)roomTrace(c,x+48,y+((x/105|0)%2)*20,info.symbol,p[5]+'44',10)}
 rr(c,0,0,w,24,3,p[2],p[4],2);rr(c,0,465,w,31,4,p[0],p[4],2);c.fillStyle=grad(c,0,495,0,610,[[0,p[3]],[1,p[4]]]);c.fillRect(0,495,w,115);
 for(let i=0;i<25;i++)line(c,i*70,495,i*70-30,610,p[4]+'75',1.6);
 for(let x of [140,643,1138])bedroomWindow(c,x,91,p,t);
 rr(c,342,59,766,39,14,p[0],p[5],2);c.textAlign='center';c.font='bold 20px system-ui';c.fillStyle=dark?'#fce5d2':'#fff9e8';if(!dark&&ability==='Перевёртыш')c.fillStyle='#725c92';if(ability==='Волшебница')c.fillStyle='#826446';c.fillText(info.name,725,85);
 ellipse(c,725,552,475,48,p[2],p[4],2);ellipse(c,725,552,434,37,p[1],p[5],2);for(let i=0;i<7;i++)roomTrace(c,480+i*82,552,info.symbol,p[5],14);
 // Wardrobe & magical details for each dormitory.
 rr(c,53,291,123,202,15,p[0],p[4],3);rr(c,61,305,48,175,8,p[2],p[4],2);rr(c,118,305,48,175,8,p[2],p[4],2);ellipse(c,100,395,4,4,p[5]);ellipse(c,126,395,4,4,p[5]);roomTrace(c,113,320,info.symbol,p[5],15);
 bed(c,325,387,p,info.symbol,false,t);bed(c,945,387,p,info.symbol,true,t);
 rr(c,615,401,127,18,6,p[2],p[4],2);for(let k of [0,1])rr(c,627+k*88,417,12,75,4,p[0],p[4],2);
 if(ability==='Вампир'){for(let i=0;i<4;i++){let x=380+i*180;path(c,'#472638',p[2],q=>{q.moveTo(x,142);q.quadraticCurveTo(x-12,124,x-30,137);q.quadraticCurveTo(x-18,141,x-20,155);q.quadraticCurveTo(x-7,149,x,161);q.quadraticCurveTo(x+7,149,x+20,155);q.quadraticCurveTo(x+18,141,x+30,137);q.quadraticCurveTo(x+12,124,x,142);q.closePath()},1.6)}candle(c,677,370,t,1);roomTrace(c,680,338,'moon',p[5],22)}
 else if(ability==='Перевёртыш'){for(let i=0;i<3;i++){let x=633+i*38;ellipse(c,x,385,15,14,['#f5c5df','#d4edff','#fff8f4'][i],p[4],2);ellipse(c,x-8,373,6,9,['#f5c5df','#d4edff','#fff8f4'][i]);ellipse(c,x+8,373,6,9,['#f5c5df','#d4edff','#fff8f4'][i]);ellipse(c,x-5,385,2,3,'#77608c');ellipse(c,x+5,385,2,3,'#77608c')}} 
 else if(ability==='Волшебница'){for(let i=0;i<4;i++)rr(c,626+i*22,363+(i%2)*6,18,38-(i%2)*6,4,i%2?p[1]:p[2],p[4],1.6);glow(c,713,356,42,'#fff4c288');star(c,713,356,17,'#ffe9a8',.45,5);line(c,713,374,694,401,p[4],4)}
 else {for(let i=0;i<4;i++){let x=636+i*27;line(c,x,395,x,352-i%2*13,'#416c55',3);ellipse(c,x-8,366-i%2*13,9,5,'#a6d599','#588f64',1.2);ellipse(c,x+7,356-i%2*13,9,5,'#8fc88e','#588f64',1.2);star(c,x,346-i%2*13,9,'#ffeab1',.5,5)}rr(c,625,385,113,16,5,p[0],p[4],2);for(let x of [245,812,1320]){path(c,null,'#4e8d70',z=>{z.moveTo(x,26);z.quadraticCurveTo(x-30,85,x+10,165);z.quadraticCurveTo(x+28,212,x,255)},4);for(let i=0;i<7;i++)ellipse(c,x+Math.sin(i*1.1)*12,60+i*26,13,7,'#a5cb8e','#5b9669',1)}} 
 if(phase==='roomRested'){for(let i=0;i<16;i++)star(c,945+Math.sin(t*.8+i)*90,182+i*10,3+i%3,'#fff2b7')}
}

