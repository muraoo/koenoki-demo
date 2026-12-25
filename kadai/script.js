const V=["子どもと雨の日に行けるところ", "夜、ふらっと集まれる場所がほしい", "むかしの写真を見せあう会", "高校生が店を出せる日がほしい", "バスを待つ間に座れるベンチ", "となりの人の得意なことを知りたい"].map((t,i)=>({t,n:[14,12,9,21,15,5][i],on:false}));
let cur=1;
const $=q=>document.querySelectorAll(q),lv=n=>n>14?'sakura':n>9?'bud':'';
function draw(pop){
  const v=V[cur],n=v.n+v.on;
  $('[data-voice]').forEach(e=>e.textContent='「'+v.t+'」');
  $('[data-like]').forEach(e=>{e.textContent=(v.on?(pop==='sakura'||lv(n)==='sakura'?'花が咲いた！ ':'わかる！を届けた '):'わかる！ ')+n;e.setAttribute('aria-pressed',v.on)});
  $('[data-total]').forEach(e=>e.textContent=V.reduce((a,x)=>a+x.n+x.on,0));
  $('button.leaf').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.v===cur));
  $('.mark').forEach(e=>{const x=V[e.dataset.m],l=lv(x.n+x.on);if(e.dataset.l===l)return;e.dataset.l=l;e.className='mark '+l+(pop!==undefined?' pop':'');e.innerHTML=l?'<img src="assets/'+l+'.webp" alt="">':''});
}
document.addEventListener('click',e=>{
  const l=e.target.closest('.leaf'),b=e.target.closest('[data-like]');
  if(l){cur=+l.dataset.v;draw()}
  if(b){V[cur].on=!V[cur].on;draw(lv(V[cur].n+V[cur].on))}
});
draw();
