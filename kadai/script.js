const V=["子どもと雨の日に行けるところ", "夜、ふらっと集まれる場所", "むかしの写真を見せあう会", "高校生がお店を出せる日", "バスを待つ間に座れるベンチ", "となりの人の得意を知る機会"].map((t,i)=>({t,n:[14,12,9,21,15,5][i],on:false}));
const G=[["行政・自治体", "k", "このまちに、あと10年住むなら何がほしい？", "説明会に来ない人の声も、計画づくりの材料に。"], ["行政・自治体", "k", "休日に市外へ出かけるのは、どんなとき？", "にぎわいづくりのヒントに。"], ["行政・自治体", "k", "防災で、正直まだやっていないことは？", "伝わる呼びかけ方を考える材料に。"], ["地域の企業", "k", "この通りに、あったら通いたくなるお店は？", "出店やエリアマーケティングに。"], ["地域の企業", "k", "仕事帰りに、つい寄りたくなる場所は？", "営業時間やサービスの見直しに。"], ["地域の企業", "k", "地元のもので、人に贈りたいものは？", "商品づくりのヒントに。"], ["施設・大学", "t", "ここで、どんなことができたらうれしい？", "公民館やインキュベーション施設の新しい使い方に。"], ["施設・大学", "t", "一緒に何かやるなら、どんな人と出会いたい？", "利用者どうしをつなぐきっかけに。"], ["施設・大学", "t", "ここを使ったことがないのは、なぜ？", "これから来る人を増やす手がかりに。"], ["会社の中", "t", "ここをこうしたら良くなる、と思うことは？", "提案書を書かなくても、ひとことで改善案が出せます。"], ["会社の中", "t", "最近、だれかに助けられたことは？", "ふだん見えない支え合いを見えるように。"], ["会社の中", "t", "続けているけど、やめてもよさそうな仕事は？", "業務の見直しの入口に。"]];
const $=q=>[...document.querySelectorAll(q)],one=q=>document.querySelector(q);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lv=n=>n>14?'sakura':n>9?'bud':'';
let cur=1,touched=false;
const play=one('#play');

function draw(pop){
  const v=V[cur],n=v.n+v.on;
  $('[data-voice]').forEach(e=>e.textContent='「'+v.t+'」');
  $('[data-like]').forEach(e=>{e.textContent=(v.on?(lv(n)==='sakura'?'花が咲いた！ ':'届けた！ '):'わかる！ ')+n;e.setAttribute('aria-pressed',v.on)});
  $('[data-total]').forEach(e=>e.textContent=V.reduce((a,x)=>a+x.n+x.on,0));
  $('[data-count]').forEach(e=>e.textContent=V.length);
  $('button.leaf').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.v===cur));
  $('.mark').forEach(e=>{const x=V[e.dataset.m],l=lv(x.n+x.on);if(e.dataset.l===l)return;e.dataset.l=l;e.className='mark '+l+(pop?' pop':'');e.innerHTML=l?'<img src="assets/'+l+'.webp" alt="">':''});
  const l=play.querySelector('.leaf[data-v="'+cur+'"]');
  play.style.setProperty('--x',Math.min(68,Math.max(32,+l.dataset.x))+'%');
  play.style.setProperty('--y',(+l.dataset.y*.915+8)+'%');
}
function petals(x,y,n,img){
  if(calm)return;
  for(let i=0;i<n;i++){
    const p=new Image();p.src='assets/'+(img||(i%3?'sakura':'leaf-1'+i%8))+'.webp';p.onerror=()=>p.remove();p.className='pt';p.style.left=x-12+'px';p.style.top=y-12+'px';p.alt='';document.body.append(p);
    const a=Math.random()*6.3,r=60+Math.random()*130;
    p.animate([{transform:'scale(.3)'},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-70}px) rotate(${r*2}deg)`,opacity:1,offset:.45},{transform:`translate(${Math.cos(a)*r*1.3}px,${Math.sin(a)*r+190}px) rotate(${r*5}deg)`,opacity:0}],{duration:1500+Math.random()*900,easing:'cubic-bezier(.2,.7,.5,1)'}).onfinish=()=>p.remove();
  }
}
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
document.addEventListener('click',e=>{
  const l=e.target.closest('button.leaf'),b=e.target.closest('[data-like]');
  if(l){touched=true;cur=+l.dataset.v;draw()}
  if(b){touched=true;const v=V[cur];v.on=!v.on;draw(true);if(v.on)petals(...mid(b),lv(v.n+1)==='sakura'?16:5,'sakura')}
});
one('.cupb').onclick=e=>{play.classList.remove('grow','shake');void play.offsetWidth;play.classList.add('shake');const[x,y]=mid(play);petals(x,y-60,22)};

// 自分の声を葉にする
const S=[[40,31],[70,33],[28,44]];let mine=0;
one('#say').onsubmit=e=>{
  e.preventDefault();const i=one('#v'),t=i.value.trim();if(!t){i.focus();return}
  touched=true;play.classList.remove('grow');
  const v=V.length,[x,y]=S[mine++%S.length];V.push({t,n:0,on:false});
  $('.tree').forEach(T=>{const b=document.createElement('button');b.type='button';b.className='leaf vo mine';b.dataset.v=v;b.dataset.x=x;b.dataset.y=y;b.setAttribute('aria-label','あなたの声を読む：'+t);b.style.cssText=`left:${x}%;top:${y}%;transform:translate(-50%,-50%)`;b.innerHTML='<img src="assets/leaf-a.webp" alt="">';T.append(b)});
  cur=v;draw();const[ix,iy]=mid(i);i.value='';i.blur();
  one('.nt').textContent='葉になりました。会議で手を挙げなくても、声は残せます。';
  one('#mail').href='mailto:muraoo.0713@gmail.com?subject='+encodeURIComponent('声を集める相談')+'&body='+encodeURIComponent('ページで書いたひとこと：'+t+'\n\n');
  const r=play.getBoundingClientRect();if(r.top<0)play.scrollIntoView({block:'center'});
  const lf=play.querySelector('.leaf[data-v="'+v+'"]');
  if(!calm)requestAnimationFrame(()=>{const[lx,ly]=mid(lf);lf.animate([{translate:`${ix-lx}px ${iy-ly}px`,scale:.3,rotate:'-320deg'},{translate:`${(ix-lx)*.3}px ${(iy-ly)*.5-60}px`,scale:1.7,offset:.65},{translate:'0 0',scale:1,rotate:'0deg'}],{duration:1100,easing:'ease-in-out'}).onfinish=()=>petals(...mid(lf),14)});
};

// 入口の切り替え
$('[data-way]').forEach(b=>b.onclick=()=>$('[data-way]').forEach(x=>{const on=x===b;x.setAttribute('aria-expanded',on);one('#p-'+x.dataset.way).hidden=!on}));

// ガチャ
let who='',last=0,busy=false;
function card(i){last=i;const g=G[i],c=k=>one('[data-c='+k+']');c('who').textContent=g[0];c('way').textContent=g[1]==='k'?'かだいコーヒーで':'声の木で';c('way').className=g[1];c('q').textContent='「'+g[2]+'」';c('u').textContent=g[3]}
function spin(){
  if(busy)return;busy=true;const m=one('#spin'),k=one('.card'),L=G.map((g,i)=>i).filter(i=>i!==last&&(!who||G[i][0]===who)),i=L[Math.random()*L.length|0];
  k.classList.remove('open');k.classList.add('wait');m.classList.remove('go');void m.offsetWidth;m.classList.add('go');
  setTimeout(()=>{card(i);k.classList.remove('wait');void k.offsetWidth;k.classList.add('open');busy=false},calm?0:1250);
}
one('#spin').onclick=spin;
$('.chips button').forEach(b=>b.onclick=()=>{if(busy)return;who=b.dataset.w;$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));spin()});
card(0);

// 出口の階段
$('[data-s]').forEach(b=>b.onclick=()=>{const n=+b.dataset.s;$('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.sd').forEach((x,i)=>x.hidden=i!==n);const c=one('.climb');c.style.left=`calc(${16.66+33.33*n}% - 22px)`;c.style.bottom=76+38*n+'px'});

// 動きのきっかけ
draw();
if(!calm){
  play.classList.add('grow');setTimeout(()=>play.classList.remove('grow'),3400);
  setInterval(()=>{if(!touched&&!document.hidden&&scrollY<500){cur=(cur+1)%6;draw()}},4200);
  const rs=one('.rs'),nm=one('[data-num]');rs.classList.add('wait');
  new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();rs.classList.replace('wait','lit');const t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/1100));nm.textContent=(61.4*(1-(1-p)**3)).toFixed(1);if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.4}).observe(rs);
}
let ct=false;const bar=one('.bar'),sb=()=>bar.classList.toggle('on',scrollY>700&&!ct);
new IntersectionObserver(e=>{ct=e[0].isIntersecting;sb()}).observe(one('#contact'));addEventListener('scroll',sb,{passive:true});
