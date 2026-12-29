'use strict';
function path(c,fill,stroke,fn,lw=2){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke()}}
function ellipse(c,x,y,rx,ry,fill,stroke=null,lw=2){path(c,fill,stroke,p=>p.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,TAU),lw)}
function rr(c,x,y,w,h,r,fill,stroke=null,lw=2){path(c,fill,stroke,p=>p.roundRect(x,y,w,h,Math.min(r,w/2,h/2)),lw)}
function line(c,a,b,x,y,color,width=2){path(c,null,color,p=>{p.moveTo(a,b);p.lineTo(x,y)},width)}
function star(c,x,y,r,color='#fff0ad',inner=.36,points=4){path(c,color,null,p=>{for(let i=0;i<points*2;i++){let a=-Math.PI/2+i*Math.PI/points,rad=i%2?r*inner:r;let px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?p.lineTo(px,py):p.moveTo(px,py)}p.closePath()})}
function grad(c,x,y,x2,y2,stops){let g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([a,b])=>g.addColorStop(a,b));return g}
function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function arch(c,x,y,w,h,fill,stroke,lw=3){path(c,fill,stroke,p=>{p.moveTo(x,y+h);p.lineTo(x,y+w*.5);p.arc(x+w*.5,y+w*.5,w*.5,Math.PI,0);p.lineTo(x+w,y+h);p.closePath()},lw)}
const styles=[
{hair:'#ce6032',shade:'#803024',light:'#ffb16b',eye:'#8b593a',tie:'#3e70af',bottom:'#344c7c',shoe:'#f4f4f4',male:true},
{hair:'#f0f3ff',shade:'#b6b9db',light:'#ffffff',eye:'#479fe5',tie:'#90d1ea',bottom:'#344d83',shoe:'#4b84b7',pony:true},
{hair:'#302c46',shade:'#161a31',light:'#537bce',eye:'#6574be',tie:'#4568a6',bottom:'#4d71ac',shoe:'#253b70',long:true},
{hair:'#242031',shade:'#151322',light:'#766991',eye:'#79618f',tie:'#c3a0cf',bottom:'#777583',shoe:'#58546a',long:true},
{hair:'#8b5a48',shade:'#66433a',light:'#c38b65',eye:'#856044',tie:'#e1b46c',bottom:'#64566f',shoe:'#644b53',teacher:true,long:true},
{hair:'#d8a959',shade:'#a77545',light:'#ffe3a2',eye:'#77a483',tie:'#68a38b',bottom:'#7586a9',shoe:'#514c76',male:true},
{hair:'#9f719b',shade:'#724b7b',light:'#d7add5',eye:'#ab738f',tie:'#d7a563',bottom:'#667caa',shoe:'#52466c',pony:true}
];
// Original animated-series character art. Each character has its own face and hair silhouette.
// Local WebP art atlas renderer. Paths are relative to the game.
// The older vector figures remain a fallback if a browser cannot decode an asset.
const artReady={players:false,npcs:false,world:false,rooms:false},art={};
const spriteRects={
 players:[
 [[134,12,105,340],[468,11,171,342],[839,12,163,339],[1200,30,160,301]],
 [[104,373,145,342],[466,373,177,342],[827,373,183,340],[1172,393,187,300]],
 [[103,735,140,344],[461,735,184,343],[828,735,185,343],[1175,751,184,306]]
 ],
 npcs:[
 [[104,16,188,480],[455,16,248,478],[832,18,270,479],[1211,56,269,437]],
 [[97,513,196,503]],[[496,514,163,501]],[[842,523,210,492]],[[1166,622,356,299]]
 ]
};
function getSprite(type,frame=0){let isPlayer=type<=2,atlas=isPlayer?'players':'npcs',row=isPlayer?type:Math.max(0,type-3);let sprites=spriteRects[atlas][row];if(!sprites)return null;if(!artReady[atlas])return null;return {img:art[atlas],rect:sprites[Math.min(frame,sprites.length-1)],idle:sprites[0]}}
function drawAtlasCharacter(c,x,y,type,scale,opts){
 if(!opts.sit&&!opts.hat&&!opts.nervous){const stand=getSprite(type,0);if(stand&&typeof drawSmoothGait==='function'&&drawSmoothGait(c,stand.img,stand.rect,x,y,(type===4?207:199)*scale,opts.dir||1,opts.t||0,opts.walk||0,{...opts,gaitKey:opts.gaitKey||(opts.walk?'npc-'+type:undefined)}))return true}
 let frame=opts.sit?3:0;
 let sprite=getSprite(type,frame);if(!sprite)return false;
 let r=sprite.rect,img=sprite.img,baseHeight=type===4?207:199,ratio=baseHeight*scale/sprite.idle[3],w=r[2]*ratio,h=r[3]*ratio;
 let t=opts.t||0,bob=opts.noShadow?0:(opts.walk?Math.abs(Math.sin(t*11))*2:Math.sin(t*2.7)*.7);
 c.save();c.translate(x,y);
 if(!opts.noShadow){let shadow=opts.sit?22:Math.max(16,w*.36);ellipse(c,0,0,shadow,5,'#20192965');ellipse(c,0,0,shadow*.65,2.4,'#1c15264a')}
 c.translate(0,-bob);c.scale((opts.dir||1)<0?-1:1,opts.duck&&!opts.sit?.84:1);
 if(opts.nervous){c.translate(Math.sin(t*9)*1.5,0);c.rotate(Math.sin(t*7)*.018)}
 // Atlas pose crops tightly follow the alpha silhouette, so sprites share one ground baseline.
 const pad=2, sx=Math.max(0,r[0]-pad),sy=Math.max(0,r[1]-pad),sw=Math.min(img.width-sx,r[2]+2*pad),sh=Math.min(img.height-sy,r[3]+2*pad);
 c.drawImage(img,sx,sy,sw,sh,-w/2-(r[0]-sx)*ratio,-h-(r[1]-sy)*ratio,sw*ratio,sh*ratio);
 if(opts.hat){let headX=opts.sit?-w*.16:0;hat(c,headX,-h+13*scale,.67*scale,t,opts.talking)}
 c.restore();return true
}
function drawAtlasHat(c,x,y,s,t,talk){let sprite=getSprite(7);if(!sprite)return false;let r=sprite.rect,im=sprite.img,ht=78*s,w=ht*r[2]/r[3];c.save();c.translate(x,y);c.rotate(talk?Math.sin(t*11)*.055:0);c.drawImage(im,r[0],r[1],r[2],r[3],-w/2,-ht,w,ht);c.restore();return true}
function drawArtPortrait(c,type){
 let obj=getSprite(type,0);if(!obj)return false;let r=obj.rect,img=obj.img,w=c.canvas.width,h=c.canvas.height;let headH=r[3]*.37,headW=headH*w/h;let hx=r[0]+r[2]*.54,sy=r[1],sx=hx-headW/2;
 let ox=Math.max(r[0],sx),oy=sy,ox2=Math.min(r[0]+r[2],sx+headW),oy2=Math.min(r[1]+r[3],sy+headH);
 c.clearRect(0,0,w,h);let g=grad(c,0,0,w,h,[[0,'#7f5ea2'],[1,'#38294c']]);c.fillStyle=g;c.fillRect(0,0,w,h);glow(c,w*.4,h*.3,h*.75,'#dfb5f369');
 c.drawImage(img,ox,oy,ox2-ox,oy2-oy,(ox-sx)*w/headW,0,(ox2-ox)*w/headW,(oy2-oy)*h/headH);return true
}
function artPanel(c,atlas,index,width,height=610){if(!artReady[atlas])return false;let im=art[atlas],row=im.height/4;let sy=Math.round(index*row)+(index?2:0),ey=Math.round((index+1)*row)-(index<3?2:0);c.drawImage(im,0,sy,im.width,ey-sy,0,0,width,height);return true;}
function doorwayIndicator(c,x,y,t,text,open){if(open){glow(c,x,y+100,104,'#ffeeb450');arrowSign(c,x,y,t,text)}else{rr(c,x-64,y-12,128,26,10,'#322747d9','#d9bdc7',1.5);c.textAlign='center';c.font='bold 12px system-ui';c.fillStyle='#ffedd0';c.fillText(text,x,y+5,118)}}
function drawArtCorridor(c,t){if(!artPanel(c,'world',3,1700))return false;
 drawCorridorExtension(c,t);for(let d of roomDoors.slice(0,4)){let info=roomInfo[d.key],x=d.x,open=d.key===ability;rr(c,x-94,201,188,29,10,'#382943e8','#e1c4d2',1.5);c.textAlign='center';c.font='bold 13px system-ui';c.fillStyle='#fff0ce';c.fillText(info.name,x,220,174);
 if(open){glow(c,x,370,75,'#ffec9b36');arrowSign(c,x,173,t,'ТВОЯ');star(c,x,413,12,'#fff5b9')}
 else{rr(c,x-11,396,22,18,4,'#35253ee0','#e3c28a',1.5);path(c,null,'#f3d9af',p=>{p.moveTo(x-6,396);p.lineTo(x-6,390);p.arc(x,390,6,Math.PI,0);p.lineTo(x+6,396)},2.3);ellipse(c,x,403,1.9,3,'#e7c78e')}
 }return true
}
function drawArtBedroom(c,t){let idx={'Вампир':0,'Перевёртыш':1,'Волшебница':2,'Фей':3}[ability];if(idx===undefined||!artPanel(c,'rooms',idx,widths.bedroom))return false;
 let info=roomInfo[ability],p=info.colors;let pos=1050;glow(c,pos,370,95,'#ffe0a324');if(schoolDay===1&&phase!=='roomRested')arrowSign(c,pos,245,t,'ТВОЯ КРОВАТЬ');else if(phase==='roomRested')for(let j=0;j<7;j++)star(c,pos+Math.sin(j*3+t)*65,255+j*18,3+j%2,'#fff2c4');
 return true
}
function artLoaded(asset){artReady[asset]=true;renderSetup();if(lastPortrait!==null){refreshDialoguePortrait(lastPortrait)}if(chessActive){drawArtPortrait($('#chessPlayer').getContext('2d'),selChar);drawArtPortrait($('#chessKira').getContext('2d'),3)}}
function initArt(){if(typeof Image==='undefined')return;for(let key of Object.keys(ART_DATA)){const im=new Image();art[key]=im;im.onload=()=>artLoaded(key);im.onerror=()=>{console.warn('Asset decode failed',key)};im.src=ART_DATA[key]}}
let lastPortrait=null;

function character(c,x,y,type,scale=1,opts={}){
 if(drawAtlasCharacter(c,x,y,type,scale,opts))return;
 const s=styles[type]||styles[0],t=opts.t||0,walk=opts.walk||0,sit=!!opts.sit,dir=opts.dir||1,duck=!!opts.duck,blink=!!opts.blink;
 const B='#29253e',L='#45435d',skin=['#f1bc94','#f5d1b5','#eec3ab','#e9b99d','#e3b18d','#eab98d','#efc5bb'][type],skinLit=['#ffdfb8','#ffe8d6','#ffe0c8','#fbd8b8','#f6d2b2','#ffddb5','#ffe2d8'][type],skinShade=['#bf796e','#d0949f','#bb8797','#ba7e80','#ad746e','#b98268','#c18c9f'][type];
 const male=!!s.male,teacher=!!s.teacher,pants=male||teacher,ink=(color,fn,n=1.6)=>path(c,color,B,fn,n),sh=(color,fn)=>path(c,color,null,fn),stroke=(color,fn,n=1.15)=>path(c,null,color,fn,n);
 const hairGrad=()=>grad(c,-24,-166,25,-105,[[0,s.light],[.22,s.hair],[1,s.shade]]);
 const sway=walk?Math.sin(t*12)*.42*walk:0,bob=walk?Math.abs(Math.sin(t*12))*2.8:Math.sin(t*2.7)*.8;
 c.save();c.translate(x,y);c.scale(scale,scale*1.04);c.scale(dir,1);
 if(!opts.noShadow){ellipse(c,0,1,29,6,'#16132644');ellipse(c,1,1,20,3,'#17132335')}
 c.translate(0,-bob+(sit?29:0)+(duck?13:0));if(opts.nervous){c.translate(Math.sin(t*9)*1.3,0);c.rotate(Math.sin(t*7)*.024)}
 // Layered hair behind head and shoulders.
 if(s.long){
 ink(hairGrad(),p=>{p.moveTo(-14,-168);p.bezierCurveTo(-31,-161,-25,-130,-29,-111);p.bezierCurveTo(-32,-95,-24,-88,-17,-83);p.lineTo(-16,-94);p.quadraticCurveTo(-8,-86,4,-94);p.quadraticCurveTo(13,-84,26,-88);p.bezierCurveTo(22,-104,32,-125,26,-151);p.quadraticCurveTo(18,-176,-14,-168);p.closePath()});
 sh(s.shade,p=>{p.moveTo(-23,-139);p.bezierCurveTo(-30,-113,-27,-100,-20,-93);p.quadraticCurveTo(-16,-108,-16,-139);p.closePath()});
 stroke(type===2?'#538ede':s.light,p=>{p.moveTo(-20,-151);p.bezierCurveTo(-28,-128,-20,-113,-24,-100);p.moveTo(20,-149);p.bezierCurveTo(27,-124,17,-110,23,-98)},type===2?3:1.9);
 }
 if(s.pony){c.save();c.translate(-19,-151);c.rotate(sway*.16+Math.sin(t*2.2)*.025);
 ink(hairGrad(),p=>{p.moveTo(0,-5);p.bezierCurveTo(-26,-15,-40,4,-30,29);p.bezierCurveTo(-24,43,-35,54,-34,61);p.quadraticCurveTo(-7,60,-10,34);p.bezierCurveTo(-17,11,1,8,7,3);p.closePath()});
 sh(s.shade,p=>{p.moveTo(-26,12);p.quadraticCurveTo(-27,26,-15,39);p.quadraticCurveTo(-14,50,-23,54);p.quadraticCurveTo(-8,34,-18,14);p.closePath()});
 stroke('#ffffffaa',p=>{p.moveTo(-9,-5);p.bezierCurveTo(-28,-2,-27,11,-22,19)},2.5);
 rr(c,-3,-5,9,10,3,type===1?'#99b7e5':'#e9b7cb',B,1.3);c.restore()}
 // Legs: independent articulated poses, cel-shaded clothing and footwear.
 function leg(side,forward){
  c.save();c.translate(side*(pants?9.5:9)+(sit?4:0),pants?-78:-67);
  let a=sit?-side*.09:forward; c.rotate(a);
  const thigh=pants?(sit?19:37):(sit?15:30),shin=sit?25:37,legShade=pants?(teacher?'#493f5b':'#23345a'):skinShade;
  let knee=thigh,ankle=thigh+shin;
  if(sit)ankle-=4;
  ink(pants?s.bottom:skin,p=>{p.moveTo(-8,-4);p.quadraticCurveTo(0,-7,8,-4);p.lineTo(7,knee);p.lineTo(5.5,ankle-7);p.quadraticCurveTo(0,ankle-3,-6,ankle-7);p.lineTo(-8,knee);p.closePath()});
  sh(legShade,p=>{p.moveTo(4,-3);p.lineTo(8,-4);p.lineTo(7,knee);p.lineTo(5.5,ankle-8);p.lineTo(1,ankle-8);p.lineTo(1,knee+3);p.closePath()});
  if(pants){stroke('#9ba8d14d',p=>{p.moveTo(-4,1);p.lineTo(-4,knee-7);p.moveTo(-2,knee+4);p.lineTo(-2,ankle-12)},1.35);stroke(B,p=>{p.moveTo(-7,ankle-12);p.lineTo(5,ankle-12)},.9)}
  else{ink('#f9f4f4',p=>{p.moveTo(-6,ankle-22);p.lineTo(6,ankle-22);p.lineTo(5.5,ankle-6);p.lineTo(-6,ankle-6);p.closePath()},1);stroke('#c9c4df',p=>{p.moveTo(-5,ankle-19);p.lineTo(5,ankle-19)},1.1)}
  c.translate(0,ankle-7);c.rotate(sit?-a:forward*.15);
  if(male){ink(s.shoe,p=>{p.moveTo(-7,-3);p.quadraticCurveTo(-1,-6,5,-4);p.lineTo(8,0);p.quadraticCurveTo(17,-2,18,4);p.lineTo(17,7);p.lineTo(-8,7);p.closePath()});rr(c,-8,5,26,4,2,'#d9dce8',B,1);sh('#9bb4d3',p=>{p.moveTo(-6,-2);p.lineTo(-1,-3);p.lineTo(2,5);p.lineTo(-6,5);p.closePath()});for(let i=0;i<3;i++)line(c,3+i*2.7,i*.8,8+i*2.7,1.1+i*.8,'#3466ba',1.45)}
  else{ink(s.shoe,p=>{p.moveTo(-7,-4);p.quadraticCurveTo(1,-5,6,-3);p.lineTo(9,1);p.quadraticCurveTo(16,0,17,5);p.quadraticCurveTo(15,9,-7,8);p.closePath()});sh('#283453',p=>{p.moveTo(-7,5);p.lineTo(17,4);p.lineTo(16,8);p.lineTo(-7,8);p.closePath()});stroke('#b7c8e5',p=>{p.moveTo(2,-2);p.lineTo(9,1.5)},1.25)}
  c.restore();
 }
 leg(-1,-sway);leg(1,sway);
 if(!pants){
  const skirtGrad=grad(c,-22,-84,23,-60,[[0,s.bottom],[.62,s.bottom],[1,type===3?'#5c526f':'#283d68']]);
  ink(skirtGrad,p=>{p.moveTo(-14,-91);p.lineTo(14,-91);p.quadraticCurveTo(18,-77,23,-62);p.quadraticCurveTo(1,-55,-22,-62);p.quadraticCurveTo(-18,-76,-14,-91);p.closePath()});
  for(let i=-1;i<=1;i++){stroke(type===3?'#524d63':'#192e55',p=>{p.moveTo(i*7,-88);p.lineTo(i*10+1,-62)},1.25)}
  sh('#ffffff22',p=>{p.moveTo(-12,-88);p.lineTo(-7,-88);p.lineTo(-10,-61);p.lineTo(-17,-62);p.closePath()});
  if(type===1){for(let j of [0,4])stroke('#ecf3fc',p=>{p.moveTo(-20,-65-j);p.quadraticCurveTo(1,-58-j,21,-65-j)},1.7)}
 }
 // Articulated arms behind the torso.
 const shirt=teacher?'#639378':'#f9f5ee',shirtShade=teacher?'#355c52':'#c3c4d6',shirtLight=teacher?'#a0c9a7':'#ffffff';
 function arm(side,m){
  c.save();c.translate(side*(male||teacher?20:17),-126);c.rotate((sit?side*.10:-side*.12)+m*.65);
  ink(shirt,p=>{p.moveTo(-7,-3);p.quadraticCurveTo(0,-8,6,-2);p.lineTo(8,18);p.lineTo(6,24);p.lineTo(-7,24);p.quadraticCurveTo(-9,18,-7,-3);p.closePath()});
  sh(shirtShade,p=>{p.moveTo(4,-3);p.lineTo(6,-2);p.lineTo(8,18);p.lineTo(6,24);p.lineTo(1,24);p.closePath()});
  ink(teacher?shirt:skin,p=>{p.moveTo(-6,23);p.lineTo(5,23);p.lineTo(4,43);p.quadraticCurveTo(1,48,-4,44);p.closePath()});
  if(teacher){rr(c,-5,39,9,5,2,'#a7c7a2',B,.9);sh(skin,p=>{p.moveTo(-4,44);p.lineTo(4,44);p.lineTo(4,49);p.quadraticCurveTo(-6,53,-5,47);p.closePath()})}
  else {rr(c,-7,20,14,5,1.5,shirtLight,B,1);sh(skinShade,p=>{p.moveTo(2,26);p.lineTo(5,25);p.lineTo(4,42);p.lineTo(1,45);p.closePath()});ink(skin,p=>{p.moveTo(-5,40);p.lineTo(4,40);p.quadraticCurveTo(6,43,4,47);p.lineTo(2,50);p.quadraticCurveTo(-3,52,-5,47);p.quadraticCurveTo(-8,45,-5,43);p.closePath()},1);stroke(skinShade,p=>{p.moveTo(-1,46);p.lineTo(-1,49);p.moveTo(2,45);p.lineTo(2,48)},.7)}
  c.restore()
 }
 arm(-1,sway);arm(1,-sway);
 // Open collar, tailored shirt, fabric folds.
 ink(shirt,p=>{p.moveTo(-8,-132);p.quadraticCurveTo(-16,-131,-21,-126);p.lineTo(-17,-111);p.quadraticCurveTo(-16,-100,-15,-90);p.quadraticCurveTo(0,-87,15,-91);p.quadraticCurveTo(15,-102,19,-115);p.lineTo(20,-126);p.quadraticCurveTo(16,-131,9,-132);p.closePath()});
 sh(shirtShade,p=>{p.moveTo(12,-128);p.lineTo(20,-126);p.lineTo(19,-115);p.quadraticCurveTo(15,-102,15,-91);p.lineTo(8,-90);p.quadraticCurveTo(11,-102,9,-111);p.closePath()});
 sh(shirtLight,p=>{p.moveTo(-17,-126);p.lineTo(-10,-128);p.lineTo(-8,-105);p.lineTo(-13,-96);p.closePath()});
 stroke(shirtShade,p=>{p.moveTo(-13,-111);p.lineTo(-10,-106);p.moveTo(-12,-95);p.quadraticCurveTo(-7,-98,-5,-97);p.moveTo(5,-97);p.lineTo(11,-94)},1);
 if(pants){rr(c,-15,-91,30,7,2,teacher?'#51465d':'#34486b',B,1.1);rr(c,-3,-91,7,5,1,teacher?'#c2af91':'#acb8d5',B,.7)}
 // neck, collar and tie
 ink(skin,p=>{p.moveTo(-7,-141);p.lineTo(-8,-130);p.quadraticCurveTo(0,-124,8,-131);p.lineTo(7,-141);p.closePath()},1.4);
 sh(skinShade,p=>{p.moveTo(-6,-139);p.lineTo(7,-140);p.lineTo(7,-131);p.quadraticCurveTo(1,-135,-6,-137);p.closePath()});
 if(teacher){stroke('#dce5d2',p=>{p.moveTo(-10,-131);p.lineTo(0,-121);p.lineTo(10,-131)},2);stroke('#386153',p=>{p.moveTo(0,-120);p.lineTo(0,-91)},2);for(let i=0;i<4;i++)ellipse(c,1,-117+i*6,1.5,1.5,'#e1c98d');}
 else{
  ink('#fff9f3',p=>{p.moveTo(-8,-132);p.lineTo(0,-125);p.lineTo(-7,-119);p.lineTo(-13,-129);p.closePath()},1.15);
  ink('#fff9f3',p=>{p.moveTo(9,-132);p.lineTo(0,-125);p.lineTo(7,-119);p.lineTo(13,-129);p.closePath()},1.15);
  ink(s.tie,p=>{p.moveTo(-4,-125);p.lineTo(4,-125);p.lineTo(3,-120);p.lineTo(5,-101);p.lineTo(0,-96);p.lineTo(-5,-101);p.lineTo(-3,-120);p.closePath()},1.15);
  sh('#26385d48',p=>{p.moveTo(2,-120);p.lineTo(4,-105);p.lineTo(0,-97);p.lineTo(0,-120);p.closePath()});
  if(type===0)for(let y of [-116,-109,-102])stroke('#a6d9fc',p=>{p.moveTo(-4,y);p.lineTo(4,y+3)},1.8);
  rr(c,8,-116,6,8,1,s.tie,B,.75);star(c,11,-112,2.4,'#f9d68f',.36,4)
 }
 // Face with tapered chin and a slight three-quarter angle.
 ellipse(c,-19,-151,4.7,7.3,skin,B,1.1);ellipse(c,19,-151,3.8,6.6,skin,B,1.1);
 stroke(skinShade,p=>{p.moveTo(-20,-153);p.quadraticCurveTo(-16,-153,-18,-148)},1);
 const face=grad(c,-18,-165,20,-136,[[0,skinLit],[.62,skin],[1,skinShade]]);
 ink(face,p=>{p.moveTo(-17,-166);p.bezierCurveTo(-11,-177,11,-177,20,-164);p.quadraticCurveTo(24,-151,19,-144);p.quadraticCurveTo(14,-135,6,-132);p.quadraticCurveTo(-1,-130,-9,-136);p.quadraticCurveTo(-18,-142,-20,-153);p.quadraticCurveTo(-20,-160,-17,-166);p.closePath()},1.7);
 sh(skinLit,p=>{p.moveTo(-13,-164);p.quadraticCurveTo(0,-174,11,-164);p.lineTo(7,-145);p.quadraticCurveTo(2,-140,-3,-141);p.quadraticCurveTo(-13,-145,-13,-164);p.closePath()});
 // Almond eyes and expressive eyebrows.
 for(let side of [-1,1]){
  let xx=side===-1?-8.8:10,ey=side===-1?-153.2:-152.9,ww=side===-1?7.2:6.4,hh=male||teacher?4.7:5.7;
  stroke(s.shade,p=>{p.moveTo(xx-ww,ey-7);p.quadraticCurveTo(xx-1,ey-10,xx+ww-1,ey-7)},male?2:1.8);
  if(blink){stroke(B,p=>{p.moveTo(xx-ww,ey);p.quadraticCurveTo(xx,ey+2,xx+ww,ey)},1.6)}
  else{
   c.save();c.translate(xx,ey);let eyePath=p=>{p.moveTo(-ww,1);p.quadraticCurveTo(-2,-hh-2,ww,-hh*.15);p.quadraticCurveTo(2,hh+3,-ww,1);p.closePath()};
   path(c,'#fff9f3',B,eyePath,1.15);c.save();c.beginPath();eyePath(c);c.clip();ellipse(c,1.0,.4,3.65,5.2,s.eye);ellipse(c,1.3,.15,2.1,3.65,'#282337');ellipse(c,-.2,-2.0,1.55,1.65,'#fff');ellipse(c,2.6,3,.8,.8,'#eaf6ff');c.restore();
   stroke(B,p=>{p.moveTo(-ww,1);p.quadraticCurveTo(-2,-hh-2,ww,-hh*.15);if(!male&&!teacher){p.lineTo(ww+2,-hh*.15-2.7)}},male?1.6:2);
   c.restore()
  }
 }
 ellipse(c,-12.5,-144.3,3.8,1.7,'#eb899b42');ellipse(c,15,-143.8,3.5,1.55,'#e8879644');
 stroke(skinShade,p=>{p.moveTo(2.4,-153);p.quadraticCurveTo(1.0,-147,4.5,-146);p.lineTo(6,-147)},.9);
 stroke('#a85f6e',p=>{p.moveTo(-1,-139.7);p.quadraticCurveTo(4,-137.7,8,-140.4)},1.35);
 if(!male&&!teacher)stroke('#fff1dfb8',p=>{p.moveTo(2,-137.4);p.lineTo(5,-137.4)},.8)
 // Strong, distinct hairstyle silhouettes and cel highlights.
 if(male){
  ink(hairGrad(),p=>{p.moveTo(-20,-151);p.quadraticCurveTo(-25,-166,-19,-172);p.lineTo(-24,-175);p.quadraticCurveTo(-15,-179,-7,-177);p.lineTo(-6,-184);p.quadraticCurveTo(5,-179,13,-180);p.lineTo(12,-184);p.quadraticCurveTo(27,-177,25,-163);p.lineTo(22,-154);p.quadraticCurveTo(21,-167,15,-167);p.quadraticCurveTo(5,-173,-4,-163);p.lineTo(0,-170);p.quadraticCurveTo(-9,-163,-13,-160);p.lineTo(-11,-168);p.quadraticCurveTo(-19,-163,-20,-151);p.closePath()});
  sh(s.light,p=>{p.moveTo(-18,-173);p.quadraticCurveTo(-3,-180,13,-176);p.quadraticCurveTo(4,-175,-4,-169);p.lineTo(-2,-174);p.quadraticCurveTo(-11,-172,-16,-168);p.closePath()});
  stroke(s.shade,p=>{p.moveTo(13,-175);p.quadraticCurveTo(22,-170,22,-161);p.moveTo(-16,-173);p.lineTo(-19,-161)},1.2)
 }else if(type===1||s.pony){
  ink(hairGrad(),p=>{p.moveTo(-19,-150);p.quadraticCurveTo(-28,-165,-17,-175);p.quadraticCurveTo(0,-185,17,-176);p.quadraticCurveTo(27,-169,23,-152);p.lineTo(18,-159);p.quadraticCurveTo(16,-170,8,-173);p.quadraticCurveTo(0,-160,-16,-156);p.lineTo(-12,-165);p.quadraticCurveTo(-20,-159,-19,-150);p.closePath()});
  sh(type===1?'#ffffff':s.light,p=>{p.moveTo(-18,-170);p.quadraticCurveTo(-5,-180,9,-177);p.quadraticCurveTo(0,-166,-11,-163);p.lineTo(-9,-169);p.quadraticCurveTo(-15,-168,-18,-164);p.closePath()});
  stroke(s.shade,p=>{p.moveTo(11,-175);p.quadraticCurveTo(22,-167,21,-158);p.moveTo(-13,-173);p.quadraticCurveTo(-9,-174,2,-176)},1.15)
 }else{
  ink(hairGrad(),p=>{p.moveTo(-20,-143);p.bezierCurveTo(-28,-151,-30,-173,-12,-180);p.bezierCurveTo(2,-185,20,-180,26,-168);p.quadraticCurveTo(31,-155,23,-144);p.lineTo(20,-152);p.quadraticCurveTo(18,-166,7,-173);p.quadraticCurveTo(0,-166,-10,-161);p.quadraticCurveTo(-19,-153,-20,-143);p.closePath()});
  sh(type===2?'#3c69bb':s.light,p=>{p.moveTo(-19,-172);p.quadraticCurveTo(-8,-180,5,-177);p.quadraticCurveTo(-8,-168,-16,-160);p.quadraticCurveTo(-15,-165,-19,-172);p.closePath()});
  sh(type===2?'#5896e0':s.light,p=>{p.moveTo(12,-176);p.quadraticCurveTo(25,-169,25,-156);p.quadraticCurveTo(22,-165,12,-176);p.closePath()});
  stroke(s.shade,p=>{p.moveTo(-23,-168);p.quadraticCurveTo(-24,-157,-21,-151);p.moveTo(8,-175);p.quadraticCurveTo(13,-172,18,-166)},1.15)
 }
 // Teacher's brown glasses, plus subtle rim of cool light.
 if(teacher){rr(c,-17,-159,15.5,12,4,null,'#80533f',1.9);rr(c,2,-158.5,15,12,4,null,'#80533f',1.9);line(c,-1.5,-154,2,-154,'#80533f',1.7);line(c,-17,-155,-22,-154,'#80533f',1.4);stroke('#fff9e6a8',p=>{p.moveTo(-13,-156);p.lineTo(-9,-158);p.moveTo(5,-156);p.lineTo(9,-158)},1.1)}
 if(opts.hat)hat(c,0,-179,.67,t,opts.talking);
 c.restore();
}
function hat(c,x,y,s=1,t=0,talk=false){if(drawAtlasHat(c,x,y,s,t,talk))return;c.save();c.translate(x,y);c.scale(s,s);let sway=talk?Math.sin(t*12)*2:0;c.rotate(sway*.02);
 path(c,'#72518f','#4b345e',p=>{p.moveTo(-33,0);p.quadraticCurveTo(-16,-19,-14,-42);p.quadraticCurveTo(-3,-74,26,-70);p.quadraticCurveTo(7,-58,17,-44);p.quadraticCurveTo(33,-20,32,1);p.closePath()},3);
 path(c,'#9b77bb',null,p=>{p.moveTo(-18,-29);p.quadraticCurveTo(-6,-59,17,-65);p.quadraticCurveTo(3,-48,10,-32);p.closePath()});
 ellipse(c,0,4,48,13,'#6f4a8d','#49325a',3);ellipse(c,0,1,35,7,'#a47bc2');path(c,'#edc16e','#553b70',p=>{p.moveTo(-31,-9);p.quadraticCurveTo(0,1,31,-9);p.lineTo(32,1);p.quadraticCurveTo(0,11,-32,1);p.closePath()},2);
 rr(c,-8,-4,16,12,3,'#fce2a0','#9c6e4a',2);rr(c,-4,-1,8,6,1,'#78548f');
 // expressive folds and mouth
 path(c,null,'#49345f',p=>{p.moveTo(-19,-20);p.quadraticCurveTo(-11,-25,-4,-19);p.moveTo(4,-19);p.quadraticCurveTo(11,-25,19,-20)},3);
 if(talk)ellipse(c,0,-12,7,3+Math.abs(Math.sin(t*14))*4,'#392b4a');else path(c,null,'#49345f',p=>{p.moveTo(-6,-12);p.quadraticCurveTo(0,-9,6,-12)},2);
 star(c,-2,-48,5,'#ffecaa');star(c,13,-38,3,'#ecd3fd');c.restore()}
function icon(c,key,w=c.canvas.width,h=c.canvas.height){c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(Math.min(w,h)/90,Math.min(w,h)/90);const ink='#664f83';
 if(key==='fairy'){for(let side of [-1,1]){c.save();c.scale(side,1);path(c,'#d7c9ff',ink,p=>{p.moveTo(0,9);p.bezierCurveTo(12,-29,41,-40,35,-12);p.quadraticCurveTo(32,7,10,11);p.quadraticCurveTo(37,13,22,29);p.quadraticCurveTo(5,32,0,9);p.closePath()},2.5);path(c,null,'#fff',p=>{p.moveTo(4,8);p.quadraticCurveTo(17,-7,28,-19);p.moveTo(9,13);p.lineTo(19,22)},2);c.restore()}star(c,0,0,15,'#ffdd83',.43,5);star(c,-30,-24,7,'#e1a0d4');star(c,30,31,6,'#de9dd4')}
 else if(key==='wand'){c.rotate(.55);rr(c,-4,-13,8,49,4,'#8156b2',ink);star(c,0,-21,23,'#f8cb63',.48,5);star(c,0,-24,14,'#fff0bb',.5,5);star(c,-26,5,6,'#bd90ee');star(c,25,-13,8,'#f6b6d3')}
 else if(key==='vampire'){path(c,'#674575',ink,p=>{p.moveTo(0,-6);p.quadraticCurveTo(-15,-32,-37,-26);p.quadraticCurveTo(-25,-10,-35,7);p.quadraticCurveTo(-15,-1,-10,21);p.quadraticCurveTo(0,30,10,21);p.quadraticCurveTo(15,-1,35,7);p.quadraticCurveTo(25,-10,37,-26);p.quadraticCurveTo(15,-32,0,-6);p.closePath()},2.7);ellipse(c,0,0,13,17,'#9672b2',ink);ellipse(c,-5,-2,3,4,'#ffdc8d');ellipse(c,5,-2,3,4,'#ffdc8d');path(c,'#fff',null,p=>{p.moveTo(-7,7);p.lineTo(-2,7);p.lineTo(-5,14);p.closePath();p.moveTo(2,7);p.lineTo(7,7);p.lineTo(5,14);p.closePath()})}
 else if(key==='paw'){ellipse(c,0,14,20,16,'#9c7bc8',ink);for(let i=0;i<4;i++){let x=-24+i*16;ellipse(c,x,-12-(i===1||i===2?9:0),7,10,'#c9acef',ink)}star(c,29,24,8,'#efc477')}
 else if(key==='mermaid'){path(c,grad(c,-25,-30,29,30,[[0,'#bdeeff'],[1,'#7096d5']]),ink,p=>{p.moveTo(-14,-31);p.quadraticCurveTo(32,-14,10,14);p.quadraticCurveTo(0,25,-24,18);p.quadraticCurveTo(-40,41,-37,8);p.quadraticCurveTo(-16,1,-17,-8);p.quadraticCurveTo(-8,-18,-14,-31);p.closePath()},2.5);for(let i=0;i<5;i++){ellipse(c,8-i*5,-15+i*7,4,2,'#d9fbff')}star(c,24,-19,8,'#fff0c8',.45,5);ellipse(c,-25,-20,4,4,'#b1e6f4',ink)}
 else if(key==='heart'){heartShape(c,0,1,28,'#ee91bc');star(c,22,-24,8,'#ffe9ae')}
 else if(key==='cloud'){cloudShape(c,0,1,29,'#c1e9ff');star(c,24,-24,9,'#fff0c4')}
 else if(key==='rabbit'){ellipse(c,-12,-23,8,24,'#fcf6ff',ink);ellipse(c,12,-23,8,24,'#fcf6ff',ink);ellipse(c,-12,-25,3,16,'#e9b5d7');ellipse(c,12,-25,3,16,'#e9b5d7');ellipse(c,0,10,27,23,'#fdf5ff',ink);ellipse(c,-12,6,4,5,ink);ellipse(c,12,6,4,5,ink);ellipse(c,0,15,4,3,'#d69abd');path(c,null,ink,p=>{p.moveTo(-6,20);p.quadraticCurveTo(0,24,6,20)},2)}
 else if(key==='wolf'||key==='dragon'){const dr=key==='dragon', base=dr?'#8ac7b4':'#aeabc5';path(c,base,ink,p=>{p.moveTo(-26,-8);p.lineTo(-27,-36);p.lineTo(-8,-20);p.quadraticCurveTo(0,-23,8,-20);p.lineTo(27,-36);p.lineTo(26,-8);p.quadraticCurveTo(38,23,0,33);p.quadraticCurveTo(-38,23,-26,-8);p.closePath()},2.5);ellipse(c,0,17,17,11,dr?'#c5efd1':'#f6f1f8');ellipse(c,-11,0,5,7,'#55476d');ellipse(c,11,0,5,7,'#55476d');ellipse(c,0,14,5,3,'#55476d');if(dr){star(c,0,-23,8,'#ffcb78');path(c,'#b4d8c9',ink,p=>{p.moveTo(-30,4);p.lineTo(-43,-3);p.lineTo(-38,20);p.lineTo(-29,17);p.closePath();p.moveTo(30,4);p.lineTo(43,-3);p.lineTo(38,20);p.lineTo(29,17);p.closePath()},2)}}
 c.restore()}
function renderSetup(){for(let i=0;i<3;i++){let c=$('#char'+i).getContext('2d');c.clearRect(0,0,220,280);const hues=[['#6a426d','#ec9e78'],['#4d6298','#83d5e0'],['#43335f','#9f86ee']][i];arch(c,16,5,188,262,grad(c,25,10,195,261,[[0,hues[0]],[1,'#282640']]),'#c7b8e3',1.5);glow(c,110,80,95,hues[1]+'55');ellipse(c,110,254,73,11,'#18182a66');for(let j of [[41,40],[182,58],[27,168],[187,198],[143,38],[42,220]])star(c,...j,4+((j[0]%3)), '#fff0bd');ellipse(c,157,49,21,21,'#eee4c6');ellipse(c,164,43,18,18,hues[0]);character(c,110,259,i,1.12*(i===selChar?heightScale():1),{noShadow:true});}}
const ART_DATA = {
  "players": "assets/players.webp",
  "npcs": "assets/npcs.webp",
  "world": "assets/world.webp",
  "rooms": "assets/rooms.webp"
};
