'use strict';
// Sprite walking rig: preserve the original head, costume and textures while
// posing each leg independently. Feet plant during the stance phase and advance
// on a low arc during the swing phase. No swapping between unrelated atlas poses.
const gaitRigs=new WeakMap(),gaitStates=new Map();
// Hip/hem seam, ankle line, left/right shoe anchors and a hand-traced dividing
// seam (x, y) following each pair of legs in the original idle artwork.
const gaitProfiles={
 '134,12,105,340': [225,312,29,63,[55,48,46,46,49,60,61],[225,250,275,299,316,331,340]],
 '104,373,145,342': [253,314,64,100,[89,87,84,83,85,90],[253,267,287,312,324,342]],
 '103,735,140,344': [255,316,65,99,[87,84,83,83,86,92],[255,268,292,312,326,344]],
 '104,16,188,480': [345,445,96,121,[111,110,110,107,110,135,139],[345,382,407,436,451,466,480]],
 '192,9,176,496': [333,457,57,116,[97,94,91,88,91,102,107],[333,362,396,425,459,476,496]],
 '641,9,179,496': [333,455,65,115,[102,98,94,91,97,113,116],[333,362,397,428,456,475,496]],
 '153,527,260,495': [404,459,120,165,[144,143,141,144,167],[404,425,450,461,495]],
 '601,527,240,494': [331,454,119,170,[156,154,148,146,153,167,171],[331,362,397,428,455,473,494]],
 '151,1037,251,497': [406,461,121,165,[146,145,144,147,168],[406,426,449,464,497]],
 '600,1037,230,496': [331,456,115,165,[151,149,144,142,148,165,170],[331,362,399,429,457,476,496]]
};
function gaitCanvas(w,h){if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
function gaitClamp(a,lo=0,hi=1){return Math.max(lo,Math.min(hi,a))}
function gaitSmooth(x){x=gaitClamp(x);return x*x*(3-2*x)}
function gaitRow(data,w,h,y,alpha=90){let runs=[],start=-1;y=gaitClamp(Math.round(y),0,h-1);for(let x=0;x<=w;x++){let visible=x<w&&data[(y*w+x)*4+3]>alpha;if(visible&&start<0)start=x;if(!visible&&start>=0){if(x-start>2)runs.push([start,x-1]);start=-1}}return runs}
// Generic fallback for new full-body outfits. The separation of the two feet
// is found from the transparent pixels; the hem is kept on the body layer.
function inferGaitProfile(source,w,h){
 let d;try{d=source.getContext('2d').getImageData(0,0,w,h).data}catch(e){return null}
 let pairs=[];for(let y=Math.round(h*.80);y<h*.946;y+=Math.max(1,Math.round(h*.014))){let a=gaitRow(d,w,h,y);if(a.length===2)pairs.push({y,a})}
 if(pairs.length<2)return null;let sample=pairs[Math.floor(pairs.length*.55)],pair=sample.a,mid=(pair[0][1]+pair[1][0])/2,anchors=pair.map(a=>(a[0]+a[1])/2);
 let cut=Math.round(h*.67),best=0;
 const span=y=>{let a=gaitRow(d,w,h,y);return a.length?a[a.length-1][1]-a[0][0]+1:0};
 for(let y=Math.round(h*.69);y<=h*.84;y++){let before=span(y-Math.round(h*.024)),after=span(y+Math.round(h*.018)),drop=before-after;if(drop>best&&drop>w*.12&&before>after*1.35){best=drop;cut=y+Math.round(h*.014)}}
 let ank=Math.round(h*.924),ys=[cut],xs=[mid];for(let q of pairs)if(q.y>cut&&q.y<ank){ys.push(q.y);xs.push((q.a[0][1]+q.a[1][0])/2)}ys.push(ank,h);xs.push(mid,mid+w*.095);
 return [cut,ank,anchors[0],anchors[1],xs,ys]
}
function buildGaitRig(img,r){
 let map=gaitRigs.get(img);if(!map){map=new Map();gaitRigs.set(img,map)}const key=r.join(',');if(map.has(key))return map.get(key);
 let [sx,sy,w,h]=r,src=gaitCanvas(w,h),sc=src.getContext('2d');sc.drawImage(img,sx,sy,w,h,0,0,w,h);
 let p=gaitProfiles[key]||inferGaitProfile(src,w,h);if(!p){map.set(key,null);return null}let [cut,ank,left,right,xs,ys]=p;
 let legs=[0,1].map(side=>{let cv=gaitCanvas(w,h),q=cv.getContext('2d'),edge=side?w:0;q.beginPath();q.moveTo(edge,cut-3);q.lineTo(xs[0],cut-3);for(let i=0;i<xs.length;i++)q.lineTo(xs[i]+(side?-1:1),ys[i]);q.lineTo(edge,h);q.closePath();q.clip();q.drawImage(src,0,0);
 // Feet in the A-pose have slightly different apparent depths; find each sole.
 let pix=q.getImageData(0,Math.round(h*.91),w,h-Math.round(h*.91)).data,sole=h;outer:for(let y=h-Math.round(h*.91)-1;y>=0;y--){for(let x=0;x<w;x++){if(pix[(y*w+x)*4+3]>90){sole=Math.round(h*.91)+y+1;break outer}}}
 return {cv,ankle:side?right:left,sole}
 });
 let rig={src,w,h,cut,ank,legs};map.set(key,rig);return rig
}
// Cache phase between draw calls so a release settles gently into the standing
// pose. The cycle advances with actual ground distance, not elapsed animation time.
function gaitState(key,x,t,walk,dir,h,opts){
 if(!key){return {distance:Number.isFinite(opts.distance)?opts.distance:(t||0)*165,weight:Number.isFinite(opts.weight)?opts.weight:gaitClamp(walk||0)}}
 let s=gaitStates.get(key),dt=s?gaitClamp(t-s.t,0,.1):0,dx=s?Math.abs(x-s.x):0;
 if(!s||t<s.t||t-s.t>.25||dx>h*.55){s={x,t,dir,distance:Number.isFinite(opts.distance)?opts.distance:0,weight:0};gaitStates.set(key,s);dt=0;dx=0}
 if(s.dir!==dir)s.weight=Math.min(s.weight,.25);
 s.distance=Number.isFinite(opts.distance)?opts.distance:s.distance+(walk&&!opts.airborne?dx:0);
 let target=opts.airborne?0:Number.isFinite(opts.weight)?opts.weight:gaitClamp(walk||0);
 s.weight+=(target-s.weight)*(1-Math.exp(-dt*(target>s.weight?12:16)));
 if(s.weight<.004)s.weight=0;
 s.x=x;s.t=t;s.dir=dir;return s
}
function gaitPose(q,H,cycle){
 q=((q%1)+1)%1;
 const stance=.58,A=cycle*stance*.5;
 if(q<stance)return {x:A-cycle*q,lift:0,knee:0,tilt:0};
 let u=(q-stance)/(1-stance),arc=Math.sin(Math.PI*u);
 return {x:-A+2*A*gaitSmooth(u),lift:H*.043*arc*arc,knee:H*.033*arc,tilt:.16*Math.sin(u*2*Math.PI)*arc}
}
function gaitLeg(c,rig,leg,pose,weight,bodyX,bodyY){
 const {w,h,cut,ank}=rig,soleOffset=h-leg.sole;
 // Displacement is continuous from the hidden hip/hem seam to the ankle;
 // a gently bending knee leads the foot during swing. Piecewise affine strips
 // retain the exact sprite texture without seams or whole-sprite stretching.
 const footX=pose.x*weight,footDy=(soleOffset-pose.lift)*weight;
 // A skirt/long jacket hides the moving hip. Let the emerging knee travel
 // slightly underneath that hem; this keeps the visible shin from stretching.
 const underHem=rig.cut/rig.h>.73?footX*.24:0;
 const rootX=bodyX+underHem;
 const tipY=ank+footDy,knee=pose.knee*weight;
 const xAt=y=>{let u=gaitClamp((y-cut)/(ank-cut));return rootX+(footX-rootX)*u+knee*Math.sin(Math.PI*u)};
 const yAt=y=>{let u=gaitClamp((y-cut)/(ank-cut));return y+bodyY+(footDy-bodyY)*u};
 let from=cut-3,steps=Math.max(8,Math.ceil((ank-cut)/8));
 for(let j=0;j<steps;j++){
   let a=from+(ank-from)*j/steps,b=from+(ank-from)*(j+1)/steps,ya=yAt(a),yb=yAt(b),xa=xAt(a),xb=xAt(b),v=(yb-ya)/(b-a),s=(xb-xa)/(b-a);
   c.save();c.transform(1,0,s,v,xa-s*a,ya-v*a);
   let aa=Math.max(cut-3,a-.65),bb=Math.min(ank,b+.65);
   c.drawImage(leg.cv,0,aa,w,bb-aa,0,aa,w,bb-aa);c.restore();
 }
 c.save();c.translate(leg.ankle+footX,tipY);c.rotate(pose.tilt*weight);c.translate(-leg.ankle,-ank);c.drawImage(leg.cv,0,ank-1.6,w,h-ank+1.6,0,ank-1.6,w,h-ank+1.6);c.restore()
}
// Call for grounded human sprites (including single-frame outfits). Returns false
// only if no suitable two-legged silhouette is available, so legacy art can render.
function drawSmoothGait(c,img,r,x,y,h,dir=1,t=0,walk=0,opts={}){
 if(!img||!r||!h)return false;let ratio=h/r[3],w=r[2]*ratio,orientation=dir<0?-1:1;
 let st=gaitState(opts.gaitKey,x,t,walk,orientation,h,opts),weight=gaitClamp(st.weight);
 const rig=weight>=.006?buildGaitRig(img,r):null;if(weight>=.006&&!rig)return false;
 c.save();c.translate(x,y);
 if(!opts.noShadow){let shadow=Math.max(15,w*.34+h*.045*weight);c.fillStyle='#20192965';c.beginPath();c.ellipse(0,0,shadow,5,0,0,Math.PI*2);c.fill();c.fillStyle='#1c15264a';c.beginPath();c.ellipse(0,0,shadow*.65,2.4,0,0,Math.PI*2);c.fill()}
 c.scale(orientation,opts.duck?.84:1);
 if(weight<.006){let bob=opts.noShadow?0:Math.sin(t*2.7)*.55;c.drawImage(img,...r,-w/2,-h-bob,w,h);c.restore();return true}
 // A complete gait cycle is just under half the character's height.
 // This keeps strides compact and all stance feet move at world velocity.
 const cycle=rig.h*(rig.cut/rig.h>.73?.43:.47),phase=st.distance/(cycle*ratio),tw=phase*Math.PI*2;
 const front=gaitPose(phase,rig.h,cycle),back=gaitPose(phase+.5,rig.h,cycle);
 const bodyX=Math.sin(tw)*rig.h*.0035*weight;
 const bodyY=(.38+.62*Math.cos(tw*2))*rig.h*.013*weight;
 c.translate(-w/2,-h);c.scale(ratio,ratio);
 // Far leg first, then the closer leg and the torso (which masks moving hems).
 gaitLeg(c,rig,rig.legs[1],back,weight,bodyX,bodyY);
 gaitLeg(c,rig,rig.legs[0],front,weight,bodyX,bodyY);
 c.drawImage(rig.src,0,0,rig.w,rig.cut+1,bodyX,bodyY,rig.w,rig.cut+1);
 c.restore();return true
}
