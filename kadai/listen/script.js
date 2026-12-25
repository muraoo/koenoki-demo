const $=q=>document.querySelector(q),ear=$('#ear'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=['夜、集まれる場所がほしい','やめてもいい仕事がある','バス停に、いすを','本当は手伝いたい','会議じゃ言えない','雨の日、行き場がない','だれに言えばいいの','ここが好きです','もっと早く聞いてほしかった','むかしの写真を見せたい','若い人と話したい','高校生も店を出したい','この道、暗い','名前を出さなければ言える','あの空き家、使えないかな','子どもの声を怒らないで','となりの人を知らない','提案書は書けないけど','一度も聞かれたことがない','引っ越してきたばかり','まだ間に合うかな','やってみたいことがある'];
let sd=5;const R=()=>(sd=sd*16807%2147483647)/2147483647;
$('#vs').innerHTML=V.map((t,i)=>{const z=[22,30,40,58,84][i%5]*Math.max(.62,Math.min(1.5,innerWidth/900)),y=4+i*4.25;return `<span style="left:${12+R()*76}%;top:${y}%;--z:${z}px;--m:${(3.2/z).toFixed(3)}" data-d="${(R()*.55).toFixed(2)}">${t}</span>`}).join('');
const S=[...document.querySelectorAll('#vs span')];let p=0,down=false,done=false,last=0,run=false;
const set=()=>{ear.style.setProperty('--p',p);S.forEach(s=>{const d=+s.dataset.d,q=Math.min(1,Math.max(0,(p-d)/.45));s.style.setProperty('--q',q*q*(3-2*q))})};
function tick(t){const dt=Math.min(50,t-last);last=t;p+=down?dt/2300:-dt/900;p=Math.min(1,Math.max(0,p));if(down&&!calm)S.forEach((s,i)=>s.style.translate=`${Math.sin(t/60+i)*p*4}px ${Math.cos(t/47+i*2)*p*4}px`);set();
  if(p>=1&&!done)return fin();if(down||p>0)requestAnimationFrame(tick);else run=false}
function fin(){done=true;down=false;run=false;p=1;set();ear.classList.add('on');$('#h').innerHTML='ずっと、<br>話していた。';$('#hold span').textContent='つづきを聞く';navigator.vibrate?.(40)}
const start=e=>{if(done||down)return;down=true;if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}},stop=()=>down=false;
const h=$('#hold');h.addEventListener('pointerdown',e=>{h.setPointerCapture(e.pointerId);start()});['pointerup','pointercancel'].forEach(k=>h.addEventListener(k,stop));h.addEventListener('contextmenu',e=>e.preventDefault());
let was=false;h.addEventListener('pointerdown',()=>was=done);h.addEventListener('click',e=>{if(done&&(was||e.detail===0))$('#a').scrollIntoView();else if(e.detail===0)fin()});
document.querySelectorAll('#wh button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true'));
if(!calm){const W=['#w1','#w2'].map($),f=()=>W.forEach(e=>{const r=e.getBoundingClientRect(),v=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.85)));e.style.setProperty('--v',v)});addEventListener('scroll',f,{passive:true});f();
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const t0=performance.now();(function g(t){const k=Math.min(1,Math.max(0,(t-t0)/1300));$('.n span').textContent=(61.4*(1-(1-k)**3)).toFixed(1);if(k<1)requestAnimationFrame(g)})(t0)},{threshold:.4}).observe($('#num'))}
