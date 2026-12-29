'use strict';
// Standalone chess engine, no libraries. White is the player; black is Kira.
const chessNames={p:'Пешка',n:'Конь',b:'Слон',r:'Ладья',q:'Ферзь',k:'Король'};
const chessVals={p:100,n:320,b:330,r:500,q:900,k:0};
const chessGlyph={P:'♙',N:'♘',B:'♗',R:'♖',Q:'♕',K:'♔',p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'};
const chessColor=p=>p&&p===p.toUpperCase()?'w':p?'b':null;
const chessOpp=t=>t==='w'?'b':'w';
const chessAt=(r,c)=>r>=0&&r<8&&c>=0&&c<8?r*8+c:-1;
let chessGame=null,chessSelected=-1,chessLegal=[],chessLast=null,chessEnded=false,chessThinking=false,chessAIHandle=null,promotionPending=null,chessHistory=new Map();
function newChess(){return {b:'rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR'.split('').map(p=>p==='.'?null:p),turn:'w',rights:'KQkq',ep:-1,half:0}}
function isAttacked(st,i,by){if(i<0)return false;let r=i>>3,c=i%8,b=st.b;let d=by==='w'?-1:1;
 for(let dc of [-1,1]){let j=chessAt(r-d,c+dc);if(j>=0&&b[j]===(by==='w'?'P':'p'))return true}
 for(let [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){let j=chessAt(r+dr,c+dc);if(j>=0&&b[j]===(by==='w'?'N':'n'))return true}
 for(let [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){let diag=dr!==0&&dc!==0;for(let n=1;n<8;n++){let j=chessAt(r+dr*n,c+dc*n);if(j<0)break;let p=b[j];if(p){if(chessColor(p)===by){let l=p.toLowerCase();if(l==='q'||l===(diag?'b':'r')||(n===1&&l==='k'))return true}break}}}return false}
function inCheck(st,color){return isAttacked(st,st.b.indexOf(color==='w'?'K':'k'),chessOpp(color))}
function pseudoMoves(st,from){let b=st.b,p=b[from],color=chessColor(p);if(!p)return [];let kind=p.toLowerCase(),r=from>>3,c=from%8,moves=[];
 const add=(to,extra={})=>{if(to<0||chessColor(b[to])===color||b[to]?.toLowerCase()==='k')return false;if(kind==='p'&&(to<8||to>=56)){for(let pr of ['q','r','b','n'])moves.push({from,to,promote:pr,...extra})}else moves.push({from,to,...extra});return !b[to]};
 if(kind==='p'){let d=color==='w'?-1:1,one=chessAt(r+d,c);if(one>=0&&!b[one]){add(one);let two=chessAt(r+d*2,c);if(r===(color==='w'?6:1)&&!b[two])add(two,{double:true})}for(let dc of [-1,1]){let i=chessAt(r+d,c+dc);if(i>=0&&b[i]&&chessColor(b[i])!==color)add(i);if(i>=0&&i===st.ep&&b[chessAt(r,c+dc)]===(color==='w'?'p':'P'))add(i,{ep:true})}}
 if(kind==='n')for(let [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])add(chessAt(r+dr,c+dc));
 if('brqk'.includes(kind)){let dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];for(let [dr,dc] of dirs){let diag=dr!==0&&dc!==0;if(kind==='b'&&!diag||kind==='r'&&diag)continue;for(let n=1;n<=(kind==='k'?1:7);n++){let j=chessAt(r+dr*n,c+dc*n);if(!add(j))break}}}
 if(kind==='k'&&!inCheck(st,color)){let base=color==='w'?56:0,k=color==='w'?'K':'k',q=color==='w'?'Q':'q',rook=color==='w'?'R':'r',enemy=chessOpp(color);if(from===base+4){
   if(st.rights.includes(k)&&b[base+7]===rook&&!b[base+5]&&!b[base+6]&&!isAttacked(st,base+5,enemy)&&!isAttacked(st,base+6,enemy))moves.push({from,to:base+6,castle:'K'});
   if(st.rights.includes(q)&&b[base]===rook&&!b[base+1]&&!b[base+2]&&!b[base+3]&&!isAttacked(st,base+3,enemy)&&!isAttacked(st,base+2,enemy))moves.push({from,to:base+2,castle:'Q'});
 }}return moves}
function applyChess(st,m){let b=st.b.slice(),p=b[m.from],captured=b[m.to],kind=p.toLowerCase(),color=chessColor(p),rights=st.rights,ep=-1;
 b[m.from]=null;b[m.to]=m.promote?(color==='w'?m.promote.toUpperCase():m.promote):p;
 if(m.ep){let pos=m.to+(color==='w'?8:-8);captured=b[pos];b[pos]=null}
 if(m.double)ep=(m.to+m.from)/2;
 if(m.castle){let base=color==='w'?56:0;if(m.castle==='K'){b[base+5]=b[base+7];b[base+7]=null}else{b[base+3]=b[base];b[base]=null}}
 if(kind==='k')rights=rights.replace(color==='w'?/[KQ]/g:/[kq]/g,'');
 for(let [i,ch] of [[0,'q'],[7,'k'],[56,'Q'],[63,'K']])if(m.from===i||m.to===i)rights=rights.replace(ch,'');
 return {b,turn:chessOpp(color),rights,ep,half:kind==='p'||captured?0:st.half+1}}
function legalMoves(st,from=null){let moves=[];for(let i=0;i<64;i++){if((from!==null&&i!==from)||chessColor(st.b[i])!==st.turn)continue;for(let m of pseudoMoves(st,i))if(!inCheck(applyChess(st,m),st.turn))moves.push(m)}return moves}
function chessKey(st){let ep=st.ep;if(ep>=0&&!legalMoves(st).some(m=>m.ep))ep=-1;return st.b.map(p=>p||'.').join('')+' '+st.turn+' '+st.rights+' '+ep}
function insufficient(st){let rest=st.b.map((p,i)=>({p:p?.toLowerCase(),i})).filter(o=>o.p&&o.p!=='k');if(rest.length===0)return true;if(rest.length===1&&['b','n'].includes(rest[0].p))return true;if(rest.length>0&&rest.every(o=>o.p==='b'))return rest.every(o=>((o.i>>3)+o.i%8)%2===((rest[0].i>>3)+rest[0].i%8)%2);return false}
function endChess(msg,won=false){if(chessEnded)return;if(won&&!chessRewarded){chessRewarded=true;galleons+=100;syncWallet();safeSave();msg+=' +100 галеонов!';}chessEnded=true;chessThinking=false;chessSelected=-1;chessLegal=[];$('#chessStatus').textContent=msg;$('#chessFinish').hidden=false;$('#chessQuit').textContent='Продолжить';fx('announce');renderChess()}
function recordChess(){let k=chessKey(chessGame);chessHistory.set(k,(chessHistory.get(k)||0)+1)}
function terminalChess(){let all=legalMoves(chessGame);if(!all.length){if(inCheck(chessGame,chessGame.turn))endChess(chessGame.turn==='b'?'Мат! Ты победил(а) Киру! ✨':'Мат! Кира победила. Отличная партия!',chessGame.turn==='b');else endChess('Пат — ничья!');return true}
 if(chessGame.half>=100||insufficient(chessGame)||(chessHistory.get(chessKey(chessGame))||0)>=3){endChess('Ничья! Отличная партия.');return true}return false}
function chessSquareName(i){return 'abcdefgh'[i%8]+(8-(i>>3))}
function chessPieceSVG(p){let k=p.toLowerCase(),white=chessColor(p)==='w',fill=white?'#fff5df':'#56406e',stroke=white?'#5c4775':'#39254c',light=white?'#e6c6d6':'#ad90cd';
 const shapes={
 p:'<circle cx="24" cy="12" r="7"/><path d="M20 20h8l2 10H18z"/><path d="M15 31q9-4 18 0l3 5H12z"/>',
 r:'<path d="M11 7h7v7h5V7h5v7h5V7h6v15l-7 4 2 10H14l2-10-5-4z"/><path d="M9 35h30v6H9z"/>',
 n:'<path d="M13 34c1-10 5-15 12-19l-9 4-6-4L23 3l2 8c14 2 14 14 11 24z"/><circle cx="24" cy="14" r="2" fill="'+light+'"/><path d="M10 35h29v6H10z"/>',
 b:'<path d="M24 3c-7 8-13 13-9 20l5 4-5 9h18l-5-9 5-5c3-7-2-12-9-19z"/><path d="M24 8l-5 9" fill="none" stroke="'+light+'" stroke-width="2.7"/><path d="M10 35h28v6H10z"/>',
 q:'<path d="M8 13l9 9 7-14 7 14 9-9-5 18H13z"/><circle cx="8" cy="10" r="3"/><circle cx="24" cy="5" r="3"/><circle cx="40" cy="10" r="3"/><path d="M14 30h20l3 7H11z"/><path d="M9 37h30v5H9z"/>',
 k:'<path d="M24 4v13m-7-7h14" fill="none" stroke="'+stroke+'" stroke-width="5"/><path d="M24 17c-8-10-19-3-15 6l8 9h14l8-9c4-9-7-16-15-6z"/><path d="M15 31h18l4 7H11z"/><path d="M9 37h30v5H9z"/>'
 };
 return '<svg viewBox="0 0 48 48" width="87%" height="87%" aria-hidden="true"><g fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+shapes[k]+'</g><path d="M13 40H35" stroke="'+light+'" stroke-width="1.3" stroke-linecap="round"/></svg>'}
function renderChess(){if(!chessGame)return;let board=$('#chessBoard');board.replaceChildren();let checked=inCheck(chessGame,chessGame.turn)?chessGame.b.indexOf(chessGame.turn==='w'?'K':'k'):-1;
 for(let i=0;i<64;i++){let p=chessGame.b[i],button=document.createElement('button');button.type='button';button.className='chess-square '+(((i>>3)+i%8)%2?'dark':'light');if(chessLast&&(chessLast.from===i||chessLast.to===i))button.classList.add('last');if(i===chessSelected)button.classList.add('selected');if(chessLegal.some(m=>m.to===i))button.classList.add('legal',p?'capture':'empty');if(i===checked)button.classList.add('check');if(p){button.innerHTML=chessPieceSVG(p);button.classList.add(chessColor(p)==='w'?'whitepiece':'blackpiece')}let lab=chessSquareName(i)+(p?' '+chessNames[p.toLowerCase()]+' '+(chessColor(p)==='w'?'белых':'чёрных'):' пусто');button.setAttribute('aria-label',lab);button.setAttribute('aria-pressed',String(i===chessSelected));if(i>=56){let small=document.createElement('small');small.textContent='abcdefgh'[i%8];button.append(small)}button.onclick=()=>chessClick(i);board.append(button)}
 if(!chessEnded&&!promotionPending)$('#chessStatus').textContent=chessThinking?'Кира думает…':(chessGame.turn==='w'?(inCheck(chessGame,'w')?'Шах! Защити короля.':'Твой ход!'):'Ход Киры.');
}
function chessClick(i){if(!chessActive||chessEnded||chessThinking||chessGame.turn!=='w'||promotionPending)return;let targets=chessLegal.filter(m=>m.to===i);if(chessSelected>=0&&targets.length){if(targets.length>1&&targets[0].promote){promotionPending=targets;let box=$('#promote');box.hidden=false;box.replaceChildren();$('#chessStatus').textContent='Во что превратить пешку?';for(let m of targets){let b=document.createElement('button');b.innerHTML=chessPieceSVG(m.promote.toUpperCase());b.style.width='44px';b.style.height='44px';b.setAttribute('aria-label',chessNames[m.promote]);b.onclick=()=>{promotionPending=null;box.hidden=true;playChess(m)};box.append(b)}return}playChess(targets[0]);return}
 if(chessColor(chessGame.b[i])==='w'){chessSelected=i===chessSelected?-1:i;chessLegal=chessSelected<0?[]:legalMoves(chessGame,chessSelected)}else{chessSelected=-1;chessLegal=[]}fx();renderChess()}
function playChess(m){if(chessEnded||!chessActive)return;chessLast=m;chessGame=applyChess(chessGame,m);chessSelected=-1;chessLegal=[];recordChess();fx();if(terminalChess())return;if(chessGame.turn==='b'){chessThinking=true;renderChess();chessAIHandle=setTimeout(kiraMove,520)}else{chessThinking=false;renderChess()}}
function kiraMove(){chessAIHandle=null;if(!chessActive||chessEnded||chessGame.turn!=='b')return;let moves=legalMoves(chessGame);if(!moves.length){terminalChess();return}
 // A deliberately friendly opponent: likes captures and central squares, but sometimes misses tactics.
 let best=moves.map(m=>{let captured=chessGame.b[m.to],p=chessGame.b[m.from].toLowerCase(),st=applyChess(chessGame,m),center=7-Math.abs(3.5-m.to%8)-Math.abs(3.5-(m.to>>3));
 let score=(captured?chessVals[captured.toLowerCase()]:m.ep?100:0)*.82+(m.promote?chessVals[m.promote]-100:0)+center*12+(m.castle?65:0)+(inCheck(st,'w')?37:0);
 if(isAttacked(st,m.to,'w'))score-=chessVals[p]*.44;score+=Math.random()*180;return {m,score}}).sort((a,b)=>b.score-a.score)[0].m;playChess(best)}
function stopChess(){if(chessAIHandle!==null)clearTimeout(chessAIHandle);chessAIHandle=null;chessActive=false;chessThinking=false;promotionPending=null;$('#chessCover').hidden=true;$('#promote').hidden=true}
function startChess(){stopChess();setPhase('chessPlay');resetKeys();chessActive=true;chessEnded=false;chessGame=newChess();chessHistory=new Map();recordChess();chessSelected=-1;chessLegal=[];chessLast=null;$('#chessCover').hidden=false;$('#chessName').textContent=playerName;$('#chessQuit').textContent='Закончить игру';$('#chessFinish').hidden=true;
 for(let [id,type] of [['#chessPlayer',selChar],['#chessKira',3]]){let c=$(id).getContext('2d');c.clearRect(0,0,100,100);if(!drawArtPortrait(c,type))character(c,50,250,type,1.3,{noShadow:true})}renderChess();fx('door')}
function leaveChess(){if(!chessActive)return;let finished=chessEnded;stopChess();dialogue('Кира',chessRewarded?'Поздравляю! Ты выиграл(а) 100 галеонов!':finished?'Спасибо за игру! Было здорово.':'Спасибо! Продолжим партию в другой раз.',3,bedtime);mission('Вечер в школе')}
$('#chessQuit').onclick=leaveChess;$('#chessFinish').onclick=leaveChess;
