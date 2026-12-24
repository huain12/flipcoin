let rot=0,flipping=false;
const $=id=>document.getElementById(id);
let stats=JSON.parse(localStorage.getItem('flipStats')||'{"h":0,"t":0}');
let hist=JSON.parse(localStorage.getItem('flipHist')||'[]');
function rand(){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%2}
function render(){let tot=stats.h+stats.t;let hp=tot?Math.round(stats.h/tot*100):50;
 if($('stats'))$('stats').textContent=`Heads: ${stats.h} (${hp}%) | Tails: ${stats.t} (${tot?100-hp:50}%) | Total: ${tot}`;
 if($('bar'))$('bar').style.width=hp+'%';
 if($('hist'))$('hist').innerHTML=hist.slice(-20).reverse().map(x=>`<li>${x}</li>`).join('');}
function beep(){if(localStorage.getItem('mute')==='1')return;try{let c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.15)}catch(e){}}
function flip(n=1){if(flipping)return;flipping=true;let results=[];
 for(let i=0;i<n;i++){let r=rand();results.push(r?'Tails':'Heads');r?stats.t++:stats.h++;}
 let last=results[results.length-1];
 rot+=1800+(last==='Tails'?180:0)- (rot%360===180?180:0);
 if(last==='Heads'&&rot%360!==0)rot+=180; if(last==='Tails'&&rot%360!==180)rot+=180;
 let coin=$('coin');if(coin)coin.style.transform=`rotateY(${rot}deg)`;
 beep();
 setTimeout(()=>{flipping=false;let label=$('yesno')?(last==='Heads'?'Yes':'No'):last;
  if($('result'))$('result').textContent=n>1?results.join(', '):label+'!';
  hist.push(new Date().toLocaleTimeString()+' - '+results.join(', '));
  localStorage.setItem('flipStats',JSON.stringify(stats));localStorage.setItem('flipHist',JSON.stringify(hist));render();},matchMedia('(prefers-reduced-motion: reduce)').matches?50:1650);}
document.addEventListener('DOMContentLoaded',()=>{render();
 if(localStorage.getItem('theme')==='light')document.body.classList.add('light');
 let ct=localStorage.getItem('coinTheme')||'gold';if($('coin'))$('coin').parentElement.className='coin-wrap '+ct;if($('themeSel'))$('themeSel').value=ct;
 $('flipBtn')?.addEventListener('click',()=>flip(parseInt($('count')?.value||1)));
 document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='SELECT'){e.preventDefault();flip(parseInt($('count')?.value||1))}});
 $('resetBtn')?.addEventListener('click',()=>{stats={h:0,t:0};hist=[];localStorage.removeItem('flipStats');localStorage.removeItem('flipHist');if($('result'))$('result').textContent='Ready';render()});
 $('copyBtn')?.addEventListener('click',()=>navigator.clipboard.writeText($('result').textContent));
 $('muteBtn')?.addEventListener('click',()=>{let m=localStorage.getItem('mute')==='1'?'0':'1';localStorage.setItem('mute',m);$('muteBtn').textContent=m==='1'?'Unmute':'Mute'});
 $('modeBtn')?.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('theme',document.body.classList.contains('light')?'light':'dark')});
 $('themeSel')?.addEventListener('change',e=>{localStorage.setItem('coinTheme',e.target.value);$('coin').parentElement.className='coin-wrap '+e.target.value});
 $('fullBtn')?.addEventListener('click',()=>document.documentElement.requestFullscreen?.());
});
