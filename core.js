'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const C={ink:'#544362',gold:'#ffd58a',lilac:'#bca5ed'};
let playerHeight=155,galleons=300,chessRewarded=false;
function heightScale(){return playerHeight/155}
function syncWallet(){$('#walletValue').textContent=String(galleons);$('#chessWalletValue').textContent=String(galleons);const schoolWallet=$('#schoolWallet');if(schoolWallet)schoolWallet.textContent=String(galleons)}
let selChar=0, ability='Фей', shape='Волк', playerName='', hatResult='', sound=true, audioCtx, master, melodyTimer, noteIndex=0;
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
