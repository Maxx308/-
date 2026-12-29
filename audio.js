'use strict';
// Original music and gentle chimes: generated oscillators only.
function initAudio(){if(!sound)return;try{if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();master=audioCtx.createGain();master.gain.value=.35;master.connect(audioCtx.destination)}if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});if(!melodyTimer){musicTick();melodyTimer=setInterval(musicTick,420)}}catch(e){}}
function tone(hz,when,dur,vol,type='sine'){if(!audioCtx||!sound)return;let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=hz;o.connect(g);g.connect(master);g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),when+.035);g.gain.exponentialRampToValueAtTime(.0001,when+dur);o.start(when);o.stop(when+dur+.03)}
const hz=n=>440*Math.pow(2,(n-69)/12);
const music=[76,79,81,79,74,76,71,null,72,76,79,83,81,79,76,null,74,77,81,84,83,81,77,null,76,79,83,79,74,72,71,null];
const chords=[[48,55,64],[45,52,60],[50,57,65],[43,55,62]];
function musicTick(){if(!audioCtx||!sound||audioCtx.state!=='running')return;let i=noteIndex++%music.length,now=audioCtx.currentTime+.03;if(music[i]!==null){tone(hz(music[i]),now,1.7,.065);tone(hz(music[i]+12),now,1.1,.012)}if(i%8===0)chords[Math.floor(i/8)].forEach((n,j)=>tone(hz(n),now+j*.08,3.2,.045,'triangle'))}
function fx(kind='tap'){initAudio();if(!audioCtx||!sound)return;let n=audioCtx.currentTime; if(kind==='announce')[67,72,76,79,84].forEach((m,i)=>tone(hz(m),n+i*.12,.9,.13,'triangle'));else if(kind==='door')[72,79,84].forEach((m,i)=>tone(hz(m),n+i*.10,.6,.1));else tone(680,n,.12,.08,'sine')}
function syncAudio(){$$('[data-audio]').forEach(b=>{b.setAttribute('aria-pressed',String(sound));b.textContent=sound?'♫ Звук вкл.':'♪ Звук выкл.'})}
$$('[data-audio]').forEach(b=>b.onclick=()=>{sound=!sound;syncAudio();if(sound){initAudio();fx()}else{clearInterval(melodyTimer);melodyTimer=null;if(master)master.gain.setTargetAtTime(.0001,audioCtx.currentTime,.03)}if(sound&&master)master.gain.setTargetAtTime(.35,audioCtx.currentTime,.03)});
