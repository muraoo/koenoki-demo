const $=q=>document.querySelector(q),cv=$('#c'),X=cv.getContext('2d');
const T=16,MW=30,MH=32,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const INK='#2a2238';

/* 人物 */
const FR=['.....KKKKKK.....','....KHHHHHHK....','...KHHHHHHHHK...','...KHHHHHHHHK...','...KHSHHHHSHK...','...KSSESSESSK...','...KSSESSESSK...','....KSSSSSSK....','...KKCCCCCCKK...','..KSKCCCCCCKSK..','..KSKCCCCCCKSK..','...KKDDDDDDKK...','....KPPKKPPK....','....KPPKKPPK....','....KKK..KKK....'];
const BK=FR.map((r,i)=>i>3&&i<7?'...KHHHHHHHHK...':i===7?'....KHHHHHHK....':r);
const SD=['.....KKKKKK.....','....KHHHHHHK....','...KHHHHHHHHK...','...KHHHHHHHHK...','...KHHHHHSSK....','...KHHHSSESK....','...KHHSSSESK....','....KSSSSSK.....','....KCCCCCK.....','...KCCSSCCK.....','...KCCSSCCK.....','....KDDDDDK.....','....KPPPPK......','....KPPPPK......','....KKKKK.......'];
function sheet(p,o={}){
  const pal={K:INK,E:INK,S:'#f3c49a',H:'#5b3423',C:'#d8452e',D:'#a83222',P:'#3a4a7c',...p};
  const f=[];
  for(const src of [FR,BK,SD])for(let k=0;k<3;k++){
    const[c,g]=mk(16,17);
    let rows=src;if(o.kid)rows=src.filter((_,i)=>![3,10,12].includes(i));
    const off=17-rows.length;
    rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='.')return;let yy=y+off-(k&&y<rows.length-3?1:0);
      if(k&&y>=rows.length-3&&(k===1?x<8:x>7))yy--; g.fillStyle=pal[ch];g.fillRect(x,yy,1,1)}));
    if(o.beard&&src===FR){g.fillStyle='#e9e5dc';g.fillRect(5,9,6,3);g.fillRect(6,12,4,1)}
    if(o.apron&&src===FR){g.fillStyle='#fff3da';g.fillRect(6,11,4,4)}
    if(o.long){g.fillStyle=pal.H;if(src!==SD){g.fillRect(3,8,2,4);g.fillRect(11,8,2,4)}else g.fillRect(3,8,2,4)}
    if(o.tie&&src===FR){g.fillStyle='#fff';g.fillRect(7,10,2,1);g.fillStyle='#ffd45e';g.fillRect(7,11,2,3)}
    if(o.cup&&src===FR){g.fillStyle='#fff';g.fillRect(11,11,4,3);g.fillStyle='#5b3423';g.fillRect(12,11,2,1)}
    f.push(c);
  }
  return f;
}
const hero={x:14.5*T,y:21*T,d:0,f:0,sp:sheet({H:'#3b2417',C:'#ffd45e',D:'#d9a42f',P:'#4a3a2c'},{cup:1}),path:[]};

const talk=(no,yes,voice)=>({no,yes,voice});
const N=[
 {id:'店主',x:9,y:14,sp:sheet({H:'#2a2238',C:'#1d6b52',D:'#14503c'},{apron:1}),...talk('会議？ 夕方は店があるからねえ。','お、いいね。じゃあひとこと。','夜、ふらっと集まれる場所がほしいな'),c:'#d8452e'},
 {id:'会社員',x:22,y:14,sp:sheet({H:'#3a3350',C:'#4b5a8c',D:'#374470',P:'#2c3557'},{tie:1}),...talk('また会議ですか……。発言しづらくて。','匿名なら言えます。実は……','会社のここ、こうしたら良くなるのに'),c:'#f0b83a'},
 {id:'高校生',x:23,y:20,sp:sheet({H:'#7a3b22',C:'#f4f1ea',D:'#cfd4e6',P:'#2f3d73'},{long:1}),...talk('会議って、大人だけのやつでしょ。','ガチャも回せるの？ やるやる。','バスを待つあいだ、座れる場所がほしい'),c:'#2f9c8c'},
 {id:'おじいさん',x:9,y:21,sp:sheet({H:'#e9e5dc',C:'#8a5a3a',D:'#6b4329',P:'#4d4a45'},{beard:1}),...talk('会議のお知らせ、来とったかのう？','コーヒー一杯なら、付き合おうかの。','むかしの写真を見せあう会、やりたいんじゃ'),c:'#5fae4a'},
 {id:'子ども連れ',x:19,y:26,sp:sheet({H:'#5b3423',C:'#e58aa0',D:'#c26a82',P:'#6a5a8c'},{long:1}),kid:sheet({H:'#5b3423',C:'#58b3e0',D:'#3a8dba',P:'#7c5a3a'},{kid:1}),...talk('この子がいると、会議はちょっと……。','お店の席でいいなら、ぜひ。','雨の日に、子どもと行けるところ'),c:'#e58aa0'}];
N.forEach(n=>n.got=false);

/* 地図 */
const solid=new Set(),key=(x,y)=>x+','+y,blk=(x,y,w=1,h=1)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)solid.add(key(x+i,y+j))};
const[ground,G]=mk(MW*T,MH*T);
const px=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const path=new Set();const road=(x,y,w,h)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)path.add(key(x+i,y+j))};
road(14,8,2,22);road(3,17,24,2);road(11,14,8,8);road(5,13,6,1);road(6,14,1,3);road(21,13,4,1);road(22,14,1,4);road(22,19,2,3);road(8,19,1,3);road(16,26,4,1);
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){
  const X0=x*T,Y0=y*T;
  if(path.has(key(x,y))){px(G,'#ecd3a0',X0,Y0,T,T);for(let i=0;i<5;i++)px(G,R()<.5?'#dfc08a':'#f6e3bb',X0+R()*15|0,Y0+R()*15|0,2,1);
    if(!path.has(key(x,y-1)))px(G,'#c9a468',X0,Y0,T,2);if(!path.has(key(x-1,y)))px(G,'#d8b67c',X0,Y0,2,T);if(!path.has(key(x+1,y)))px(G,'#d8b67c',X0+14,Y0,2,T);if(!path.has(key(x,y+1)))px(G,'#d8b67c',X0,Y0+14,T,2)}
  else{px(G,(x+y)%2?'#7cc462':'#76bd5d',X0,Y0,T,T);for(let i=0;i<3;i++){const a=R()*13|0,b=R()*12|0;px(G,'#5fa64c',X0+a,Y0+b+1,1,2);px(G,'#8fd672',X0+a+1,Y0+b,1,2)}
    if(R()<.12){const a=3+R()*8|0,b=3+R()*8|0,c=['#fff','#ffd45e','#ff9db0'][R()*3|0];px(G,c,X0+a,Y0+b,3,1);px(G,c,X0+a+1,Y0+b-1,1,3);px(G,'#d8762e',X0+a+1,Y0+b,1,1)}}
}
// 池
const pond=[4,23,6,4];for(let y=0;y<pond[3];y++)for(let x=0;x<pond[2];x++){const a=(pond[0]+x)*T,b=(pond[1]+y)*T;px(G,'#4aa9d8',a,b,T,T)}
{const a=pond[0]*T,b=pond[1]*T,w=pond[2]*T,h=pond[3]*T;px(G,'#e7dcc0',a-3,b-3,w+6,3);px(G,'#b9a57c',a-3,b,3,h);px(G,'#b9a57c',a+w,b,3,h);px(G,'#cdbb92',a-3,b+h,w+6,3);px(G,'#2f7fae',a,b,w,4)}blk(...pond);
let fontOK=false;
function text(g,s,x,y,c,sz=16){const[t,q]=mk(s.length*sz+4,sz+6);q.font=sz+'px DotGothic16';const kana=/^[ァ-ヶ]+$/.test(s);q.textBaseline=kana?'top':'alphabetic';q.fillStyle='#000';q.fillText(s,1,kana?2:16);const d=q.getImageData(0,0,t.width,t.height);const n=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));for(let i=0;i<d.data.length;i+=4){const on=d.data[i+3]>(kana?110:130);d.data[i]=n[0];d.data[i+1]=n[1];d.data[i+2]=n[2];d.data[i+3]=on?255:0}q.putImageData(d,0,0);const w=q.measureText(s).width;g.drawImage(t,Math.round(x-w/2),y)}
function house(w,h,o){const W=w*T,H=h*T,[c,g]=mk(W+8,H+16),rh=o.flat?14:H*.46|0;
  px(g,INK,4,10,W,H+4);px(g,o.wall,6,12+rh-6,W-4,H-rh+6);px(g,o.wd,6,12+rh,W-4,4);
  for(let y=rh+22;y<H+10;y+=6)for(let x=8+(y%12?0:6);x<W;x+=14)px(g,o.wd,x,y,5,1);
  if(!o.flat){for(let y=0;y<rh;y++){const i=Math.max(0,8-y>>1);px(g,INK,i,10+y,W+8-i*2,1);px(g,y%6<1?o.rd:o.roof,i+2,10+y,W+4-i*2,1)}px(g,o.rl,6,12,W-4,2);px(g,INK,0,10+rh,W+8,2)}
  else{px(g,o.roof,4,10,W,12);px(g,INK,4,22,W,2)}
  const dx=(W+8)/2-9|0;px(g,INK,dx,H-10,18,24);px(g,o.door,dx+2,H-8,14,22);px(g,'#ffd45e',dx+12,H+3,2,2);
  const win=(x,y)=>{px(g,INK,x,y,16,14);px(g,'#ffe9a3',x+2,y+2,12,10);px(g,'#fff7d8',x+2,y+2,5,4);px(g,INK,x+7,y+2,1,10)};
  if(o.flat){for(let y=28;y<H-20;y+=20)for(let x=12;x<W-10;x+=22)win(x,y)}else{win(12,H-8);win(W-20,H-8)}
  if(o.awn)for(let x=0;x<W-4;x++){const s=(x>>3)%2;px(g,s?'#fff':'#d8452e',6+x,rh+10,1,8);if(x%8>1&&x%8<6)px(g,s?'#fff':'#d8452e',6+x,rh+18,1,2)}
  if(o.sign){const sw=o.sign.length*16+8,sx=(W+8-sw)/2|0,sy=o.flat?1:rh-10;px(g,INK,sx-2,sy-2,sw+4,22);px(g,'#fff3da',sx,sy,sw,18);text(g,o.sign,(W+8)/2,sy-1,'#3b2417')}
  return c}
function bush(kind){const[c,g]=mk(24,34);px(g,'#00000022',4,29,16,4);px(g,INK,9,22,6,9);px(g,'#7a4a2a',10,22,4,8);const cl=[['#2f7d4a','#46a05c','#74c871'],['#b4552a','#dc7a35','#f5ab4e']][kind];
  for(let y=0;y<26;y++)for(let x=0;x<24;x++){const d=Math.hypot((x-11.5)/11.5,(y-12.5)/12.5);if(d<1)px(g,d>.9?INK:(x+y*1.4<17&&R()<.75?cl[2]:x+y>31&&R()<.8?cl[0]:cl[1]),x,y)}return c}
const objs=[];let houses;
function build(){
  objs.length=0;
  const add=(c,x,y,b)=>objs.push({c,x,y,b});
  const H=(o,x,y,w,h)=>add(house(w,h,o),x*T-4,y*T-16,(y+h)*T);
  H({wall:'#fbe8c8',wd:'#e8cd9e',roof:'#d8452e',rd:'#a83222',rl:'#ee7a5e',door:'#6b4329',sign:'カフェ',awn:1},4,8,6,5);
  H({flat:1,wall:'#c9d6ea',wd:'#a9badb',roof:'#5b6da3',door:'#374470',sign:'会社'},20,6,6,7);
  H({wall:'#fff3da',wd:'#e6d3a8',roof:'#1d6b52',rd:'#14503c',rl:'#3f9c7c',door:'#8a5a3a',sign:'相談所'},12,3,6,5);
  // 看板
  {const[c,g]=mk(44,34);px(g,INK,7,18,5,15);px(g,INK,32,18,5,15);px(g,'#7a4a2a',8,18,3,14);px(g,'#7a4a2a',33,18,3,14);px(g,INK,0,0,44,22);px(g,'#fff3da',2,2,40,18);text(g,'実績',22,1,'#3b2417');add(c,17*T-6,21*T-18,21*T+15)}
  // バス停
  {const[c,g]=mk(54,44);px(g,INK,0,0,54,8);px(g,'#2f9c8c',2,2,50,4);for(const x of[3,47]){px(g,INK,x,8,4,34);px(g,'#cfd4e6',x+1,8,2,33)}px(g,'#ffffff55',8,10,38,20);px(g,INK,10,30,34,5);px(g,'#b9793f',11,31,32,3);px(g,INK,14,35,3,7);px(g,INK,38,35,3,7);text(g,'バス',27,11,'#2a2238');add(c,24*T,19*T-14,20*T+13)}
  // すべり台
  {const[c,g]=mk(52,40);px(g,INK,6,4,5,34);px(g,'#ffd45e',7,5,3,32);px(g,INK,16,4,5,34);px(g,'#ffd45e',17,5,3,32);for(let y=10;y<36;y+=6)px(g,INK,9,y,9,2);for(let i=0;i<30;i++){px(g,INK,20+i,6+i,2,8);px(g,'#ff7d6b',20+i,8+i,2,4)}add(c,21*T,25*T-6,27*T)}
  sd=99;
  for(const[x,y,k]of[[1,2],[3,4,1],[9,3],[2,7],[1,11],[11,10,1],[1,15],[27,3],[24,3,1],[28,7],[27,11],[28,15,1],[1,20],[2,24],[11,24,1],[12,28],[3,28],[7,29,1],[10,29],[26,23],[28,20],[25,29,1],[28,27],[21,29],[17,29],[1,30],[27,31],[18,10],[10,1],[19,1,1],[14,0],[6,1],[22,1],[28,24,1]]){add(bush(k?1:0),x*T-4,y*T-18,(y+1)*T);blk(x,y)}
  blk(4,8,6,5);blk(20,6,6,7);blk(12,3,6,5);blk(17,21,2,1);blk(24,19,3,2);blk(21,25,3,2);blk(14,15,2,1);
}
N.forEach(n=>{blk(n.x,n.y);if(n.kid)blk(n.x+1,n.y)});

/* 声の木 */
const CL=[[36,58,19,16],[84,54,20,17],[52,32,20,17],[74,28,19,16],[60,52,20,15]];
const COL=[['#b63a26','#df5a3a','#f58a62'],['#c98a1e','#f0b83a','#ffdf80'],['#1d6e66','#2f9c8c','#6fd0bb'],['#3c7f3a','#5fae4a','#9bdb77'],['#c25f77','#e58aa0','#ffc3cf']];
const treeC=[];
function mkTree(n,bloom){sd=31;const[c,g]=mk(120,118);
  const br=(x0,y0,x1,y1,w)=>{const L=Math.hypot(x1-x0,y1-y0)|0;for(let p=0;p<2;p++)for(let i=0;i<=L;i++){const t=i/L,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*3)*3,k=Math.max(1,w*(1-t*.7));if(!p)px(g,INK,x-k/2-1|0,y-1|0,k+2|0,3);else{px(g,'#7a4a2a',x-k/2|0,y|0,Math.ceil(k),2);px(g,'#a86d3c',x-k/2|0,y|0,1,2)}}};
  br(60,108,60,64,14);br(60,74,34,52,8);br(60,74,86,50,8);br(60,66,52,28,7);br(60,66,76,26,7);br(58,108,44,113,7);br(62,108,78,113,7);
  const leaf=(x,y,C,z)=>{const q=C[z];if(R()<.5){px(g,q,x,y,4,2);px(g,q,x+1,y-1,2,4)}else{px(g,q,x,y,2,4);px(g,q,x-1,y+1,4,2)}};
  CL.slice(0,n).forEach(([cx,cy,rx,ry],i)=>{for(let z=0;z<3;z++)for(let k=0;k<[110,95,42][z];k++){const a=R()*6.3,r=Math.sqrt(R())*[1.06,.95,.7][z];leaf(cx+Math.cos(a)*rx*r-(z===2?4:0)|0,cy+Math.sin(a)*ry*r-(z===2?4:0)|0,COL[i],z)}});
  if(bloom)for(let k=0;k<34;k++){const q=CL[k%5],a=R()*6.3,r=Math.sqrt(R()),x=q[0]+Math.cos(a)*q[2]*r|0,y=q[1]+Math.sin(a)*q[3]*r|0;px(g,'#ffe3ea',x-2,y,5,1);px(g,'#ffe3ea',x,y-2,1,5);px(g,'#ffb3c4',x-1,y-1,3,3);px(g,'#ffd45e',x,y)}
  return c}
for(let i=0;i<6;i++)treeC.push(mkTree(i,false));treeC.push(mkTree(5,true));
let count=0,done=false,fx=[],shake=0,focus=0;

/* 画面 */
let S=3,VW,VH;
function size(){const d=devicePixelRatio||1,w=innerWidth,h=innerHeight;S=Math.max(2,Math.min(w/9.6/T,h/14/T));S=Math.min(S,5);S=Math.max(1,Math.round(S*d))/d;VW=Math.ceil(w/S);VH=Math.ceil(h/S);cv.width=VW;cv.height=VH;cv.style.width=VW*S+'px';cv.style.height=VH*S+'px';X.imageSmoothingEnabled=false}
addEventListener('resize',size);size();
let mode='title',cam={x:0,y:0},tick=0,keys={},goal=null;
const tx=o=>Math.round(o.x/T),ty=o=>Math.round(o.y/T);
const free=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&!solid.has(key(x,y));
function route(ax,ay,bx,by){const q=[[ax,ay]],pv={[key(ax,ay)]:null};let best=[ax,ay],bd=1e9;
  while(q.length){const[x,y]=q.shift(),d=Math.abs(x-bx)+Math.abs(y-by);if(d<bd){bd=d;best=[x,y]}if(!d)break;for(const[i,j]of[[0,1],[0,-1],[1,0],[-1,0]]){const a=x+i,b=y+j,k=key(a,b);if(free(a,b)&&!(k in pv)){pv[k]=[x,y];q.push([a,b])}}}
  const p=[];let c=best;while(c&&pv[key(...c)]!==undefined&&!(c[0]===ax&&c[1]===ay)){p.unshift(c);c=pv[key(...c)]}return p}
const SPOT=[{x:14.5,y:15,r:2.3,f:()=>say('声の木',done?['満開です。ひとりのひとことが、まちの景色になりました。']:count?[`${count}人ぶんの声が、葉になっています。`,'一か所に置いて、集まった声が目の前で育つ。それが「声の木」です。']:['まだ葉がありません。','まちの人に声をかけて、葉を集めてこよう。'])},
 {x:17.5,y:21,r:1.7,f:()=>say('かんばん',['広島県三次市のカフェで答えた人のうち、61.4%は、過去3年間に地域活動へ参加していなかった人。','東広島市では、体験会など5回で115件の声が集まりました。'],[['くわしく見る',()=>menu(3)],['もどる',end]])},
 {x:6.5,y:12,r:2.2,f:()=>say('カフェ',['席のQRを読んで、まちの課題に約3分で答えると、ガチャが回せる。','いろいろなお店に広げて続けるのが「かだいコーヒー」です。'],[['くわしく見る',()=>menu(0)],['もどる',end]])},
 {x:14.5,y:7,r:2,f:()=>done?finale():say('相談所',['集めた声で、何をするか。相談に乗ります。',`あと${5-count}人の声を集めると、いいことがあるかも。`],[['いますぐ相談する',()=>menu(4)],['声を集めに行く',end]])},
 {x:22.5,y:12,r:2,f:()=>say('会社',['社員の困りごとや改善のアイデアを、匿名のひとことで。','提案書を書かなくても、声の木なら残せます。'])}];

/* 音 */
let ac=null,snd=false;const beep=(f,t=.06,v=.03,at=0)=>{if(!snd)return;const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime+at);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+at+t);o.connect(g).connect(ac.destination);o.start(ac.currentTime+at);o.stop(ac.currentTime+at+t)};
const jingle=a=>a.forEach((f,i)=>beep(f,.16,.04,i*.09));
$('#snd').onclick=e=>{snd=!snd;ac??=new AudioContext();ac.resume();e.target.textContent=snd?'音 あり':'音 なし';e.target.setAttribute('aria-pressed',snd);jingle([523,659])};

/* 会話 */
let q=[],typing=null,full='',ops=null;
function say(n,lines,o){mode='talk';hero.path=[];goal=null;q=[...lines];ops=o;$('#nm').textContent=n;$('#dlg').hidden=false;next()}
function next(){
  if(typing){clearInterval(typing);typing=null;$('#tx').textContent=full;opts();return}
  if(!q.length){if(!ops)end();return}
  full=q.shift();$('#op').replaceChildren();let i=0;$('#tx').textContent='';
  if(calm){$('#tx').textContent=full;opts();return}
  typing=setInterval(()=>{$('#tx').textContent=full.slice(0,++i);if(i%3===0)beep(330,.03,.015);if(i>=full.length){clearInterval(typing);typing=null;opts()}},28)}
function opts(){const L=q.length?[['つぎへ ▼',next]]:ops||[['とじる',end]];$('#op').replaceChildren(...L.map(([t,f])=>{const b=document.createElement(typeof f==='string'?'a':'button');b.textContent=t;if(typeof f==='string')b.href=f;else{b.type='button';b.onclick=e=>{e.stopPropagation();beep(660);f()}}return b}));$('#op').firstChild.focus({preventScroll:true})}
function end(){mode='play';if(focus>200)focus=30;$('#dlg').hidden=true;ops=null;q=[]}
$('#dlg').onclick=e=>{if(typing)next()};
function meet(n){
  if(n.got)return say(n.id,['「'+n.voice+'」って話、だれかに届くといいな。']);
  const ask=()=>say(n.id,[n.first?'こんどは何？':'こんにちは。何か用？'],[['会議に来てください',()=>{n.first=true;beep(160,.2);say(n.id,[n.no],[['言い方を変える',ask]])}],['コーヒーでも飲みながら、聞かせてください',()=>say(n.id,[n.yes,'「'+n.voice+'」'],[['声を受け取った！',()=>gain(n)]])]]);
  ask()}
function gain(n){n.got=true;end();focus=150;jingle([523,659,784,1046]);fx.push({k:'leaf',x:n.x*T+8,y:n.y*T,sx:n.x*T+8,sy:n.y*T,t:0,c:n.c});}
function land(){count++;shake=14;pips();const p=CL[count-1];for(let i=0;i<18;i++)fx.push({k:'bit',x:15*T-60+p[0],y:16*T-114+p[1],vx:(Math.random()-.5)*3,vy:-Math.random()*2.4,t:0,c:COL[count-1][i%3]});
  if(count===5)setTimeout(()=>{done=true;focus=1e4;shake=24;jingle([523,659,784,1046,1318,1568]);for(let i=0;i<90;i++)fx.push({k:'petal',x:15*T-90+Math.random()*180,y:9*T-Math.random()*150,vx:Math.random()-.3,vy:.5+Math.random()*.6,t:0,c:i%3?'#ffc3cf':'#fff'});setTimeout(finale,2300)},900)}
function finale(){focus=1e4;say('クエスト達成！',['会議に来なかった5人の声で、木が満開になりました。','さて、この声をどうする？'],[['【しらべる】データで受け取る',()=>fin(0)],['【よみとく】分析と改善策まで',()=>fin(1)],['【うごかす】関わる人と企画する',()=>fin(2)]])}
const FI=[['しらべる',['集まった声を、集計と自由記述で整理してお返しします。まずはここから、で大丈夫。']],['よみとく',['大学院での質的・量的研究とAIで深く読み解き、具体的な改善策まで提案します。','力を貸してくれそうな人も、本人の了承を得てご紹介します。']],['うごかす',['声を寄せた人たちとワークショップを開き、企画づくりから運営まで一緒に進めます。']]];
const MAIL=s=>'mailto:muraoo.0713@gmail.com?subject='+encodeURIComponent('声を集める相談')+'&body='+encodeURIComponent(s);
function fin(i){say(FI[i][0],FI[i][1],[['この技で相談する（メール）',MAIL('かだいクエストで「'+FI[i][0]+'」を選びました。\n\n')],['ほかの技も見る',finale],['まちにもどる',end]])}
const pips=()=>$('#pips').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<count?'on':''}"></i>`).join('');pips();

/* メニュー */
const P=[['集め方','<h2>声の集め方は、2つ</h2><h3>かだいコーヒー（広げて、続ける）</h3><ul><li>まちのいろいろなお店の席で、QRを読む</li><li>まちの課題に約3分で答える。会員登録もアプリの追加もなし</li><li>ガチャを回すと、次に使える50円から500円の割引券</li><li>声は、課題を出した人へ届く。お店の費用負担はなし</li></ul><h3>声の木（一か所で、深める）</h3><ul><li>施設、イベント会場、社内などに置く。1日だけでも</li><li>匿名のひとことが葉になり、「わかる！」で花が咲く</li><li>声はテーマ別に、共感の数つきでまとめる</li></ul>'],
['その後','<h2>集めて終わりにしない</h2><ul><li>【しらべる】集計と自由記述を整理してお返しします</li><li>【よみとく】質的・量的研究とAIを使った分析、具体的な改善策、力を貸してくれそうな人の紹介（本人の了承を得て）</li><li>【うごかす】ワークショップ、企画づくりと運営、次の問いへ</li></ul><p>どこまで進むかは、声を見てから選べます。</p>'],
['使う人','<h2>こんな問いを置けます</h2><ul><li>行政・自治体「このまちに、あと10年住むなら何がほしい？」</li><li>地域の企業「この通りに、あったら通いたくなるお店は？」</li><li>施設・大学「ここで、どんなことができたらうれしい？」</li><li>会社の中「ここをこうしたら良くなる、と思うことは？」</li></ul><p><small>問いは例です。</small></p>'],
['実績','<h2>地域活動に縁のなかった人が、答えてくれました</h2><p class="n">61.4%</p><p>三次市のカフェで回答した人のうち、過去3年間に地域活動への参加がなかった人（2026年1月）</p><ul><li>8割以上がイベント案内を希望（三次市）</li><li>115件の声（東広島市、体験会など5回、2026年10月から11月）</li><li>島根県浜田市、広島県三次市、東広島市、京都市伏見区で実践</li><li>報道：中国新聞、山陰中央新報、石見ケーブルビジョン、三次ケーブルビジョン</li><li>採択：東広島市共創型起業プログラム「円陣」、伏見区区民活動支援事業</li><li>研究：市民の行動変容を扱った論文が査読を通過（2026年）</li></ul>'],
['相談','<h2>どんな声を、聞いてみたいですか。</h2><p>「まだ何も決まっていない」段階で大丈夫です。費用は、場所、期間、どこまで進むかに合わせてお見積もりします。</p><a class="cta" href="'+MAIL('')+'">メールで相談する</a><p>担当：村尾 直哉（同志社大学大学院 博士後期課程）<br>muraoo.0713@gmail.com</p><p><small>東広島市での取り組みは、東広島市共創型起業プログラム「円陣」に採択された事業の一環として実施しています。</small></p>']];
let from='title';
function menu(i){if(mode!=='menu')from=mode==='title'?'title':'play';mode='menu';$('#dlg').hidden=true;$('#title').hidden=true;$('#menu').hidden=false;$('#tabs').replaceChildren(...P.map((p,j)=>{const b=document.createElement('button');b.type='button';b.textContent=p[0];b.setAttribute('aria-pressed',i===j);b.onclick=()=>menu(j);return b}));$('#pg').innerHTML=P[i][1];$('#pg').scrollTop=0;$('#pg').focus()}
$('#mx').onclick=()=>{$('#menu').hidden=true;mode=from;if(from==='title')$('#title').hidden=false};
$('#mb').onclick=()=>menu(0);$('#rd').onclick=()=>menu(0);
$('#go').onclick=()=>{$('#title').hidden=true;$('#hud').hidden=false;mode='play';for(let i=0;i<70;i++)fx.push({k:'petal',x:15*T-55+Math.random()*110,y:10*T+Math.random()*60,vx:Math.random()*1.6-.4,vy:.3+Math.random(),t:200,c:COL[i%5][1]});cv.focus();say('あなた',['会議を開いても、来るのはいつも同じ人。','でも、来ない人にも声はあるはず。','まちの人に話しかけて、5つの声を集めよう！'])};

/* 操作 */
const D={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='menu')return $('#mx').click();if(mode!=='play')return;if(D[e.key]){keys[e.key]=1;e.preventDefault()}if(['Enter',' ','z'].includes(e.key)&&e.target===document.body){e.preventDefault();act()}});
addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>keys={});
function near(x,y,r=1.6){let b=null,m=r;for(const n of N){const d=Math.hypot(n.x+(n.kid?.5:0)-x,n.y-y);if(d<m){m=d;b=n}}return b}
function act(){const x=hero.x/T,y=hero.y/T,n=near(x,y,1.9);if(n)return meet(n);const s=SPOT.find(s=>Math.hypot(s.x-x,s.y-y)<s.r+.4);if(s)s.f()}
cv.addEventListener('pointerdown',e=>{if(mode!=='play')return;const wx=(e.clientX/S+cam.x)/T-.5,wy=(e.clientY/S+cam.y)/T-.5;
  const n=near(wx,wy,1.3),s=!n&&SPOT.find(s=>Math.abs(s.x-wx)<2.6&&wy<s.y+.8&&wy>s.y-(s.x===17.5?1.6:s.r+2.6)&&(s.x!==17.5||Math.abs(s.x-wx)<1.4));
  const t=n||s||{x:Math.round(wx),y:Math.round(wy)};hero.path=route(tx(hero),ty(hero),Math.round(t.x),Math.round(t.y)+(s?1:0));goal=n?()=>meet(n):s?s.f:null;fx.push({k:'mark',x:t.x*T+8,y:t.y*T+12,t:0})});

/* 毎フレーム */
function step(){
  tick++;if(focus)focus--;
  if(mode==='play'){
    let vx=0,vy=0;const sp=1.35;for(const k in keys){vx+=D[k][0];vy+=D[k][1]}
    if(vx||vy){hero.path=[];goal=null;const m=Math.hypot(vx,vy);vx*=sp/m;vy*=sp/m;const hit=(x,y)=>[[4,10],[11,10],[4,15],[11,15]].some(([a,b])=>!free((x+a)/T|0,(y+b)/T|0)||x<0||y<0);if(!hit(hero.x+vx,hero.y))hero.x+=vx;else vx=0;if(!hit(hero.x,hero.y+vy))hero.y+=vy;else vy=0}
    else if(hero.path.length){const[a,b]=hero.path[0],dx=a*T-hero.x,dy=b*T-hero.y,m=Math.hypot(dx,dy);if(m<=1.7){hero.x=a*T;hero.y=b*T;hero.path.shift();if(!hero.path.length&&goal){const g=goal;goal=null;g()}}else{vx=dx/m*1.7;vy=dy/m*1.7;hero.x+=vx;hero.y+=vy}}
    else if(goal){const g=goal;goal=null;g()}
    if(vx||vy){hero.d=Math.abs(vx)>Math.abs(vy)?(vx<0?3:2):vy<0?1:0;hero.f++}else hero.f=0;
  }else hero.f=0;
  for(const f of fx){f.t++;if(f.k==='leaf'){const p=Math.min(1,f.t/70),e=p*p*(3-2*p);f.x=f.sx+(15*T-f.sx)*e;f.y=f.sy+(12*T-f.sy)*e-Math.sin(p*3.14)*46;if(p>=1){f.dead=1;land()}}
    else if(f.k==='bit'){f.x+=f.vx;f.y+=f.vy;f.vy+=.1;if(f.t>45)f.dead=1}else if(f.k==='petal'){f.x+=f.vx+Math.sin((f.t+f.y)/14)*.5;f.y+=f.vy;if(f.t>420)f.dead=1}else if(f.t>22)f.dead=1}
  fx=fx.filter(f=>!f.dead);if(shake)shake--;
  if(done&&!calm&&tick%22===0)fx.push({k:'petal',x:15*T-60+Math.random()*120,y:11*T,vx:.2,vy:.4,t:0,c:'#ffc3cf'});
}
function draw(){
  let gx=hero.x+8-VW/2,gy=hero.y+8-VH/2;if(mode==='talk'&&innerHeight>innerWidth)gy+=VH*.14;
  if(focus){gx=15*T-VW/2;gy=12*T-VH*(mode==='talk'?.3:.5)}
  if(mode==='title'||mode==='menu'&&from==='title'){gx=15*T-VW/2;gy=13*T-VH*(innerWidth>innerHeight?.62:.5)}
  const lim=(v,m,V)=>V>m?(m-V)/2:Math.max(0,Math.min(m-V,v));gx=lim(gx,MW*T,VW);gy=lim(gy,MH*T,VH);
  const k=draw.i?(focus?.06:.12):1;draw.i=1;cam.x+=(gx-cam.x)*k;cam.y+=(gy-cam.y)*k;
  const cx=Math.round(cam.x),cy=Math.round(cam.y)+(shake&&!calm?[1,-1][shake>>1&1]:0);
  X.fillStyle='#4f9a48';X.fillRect(0,0,VW,VH);X.save();X.translate(-cx,-cy);X.drawImage(ground,0,0);
  for(let i=0;i<14;i++){const a=(pond[0]*T+(i*37+((tick>>4)+i)%8)%(pond[2]*T-10)),b=pond[1]*T+8+i*17%(pond[3]*T-12);px(X,i%3?'#7fcdf0':'#c8ecfb',a,b,7,1)}
  const L=[...objs.map(o=>({b:o.b,f:()=>X.drawImage(o.c,o.x,o.y)}))];
  const t=treeC[done||mode==='title'?6:count];L.push({b:16*T,f:()=>{X.fillStyle='#00000026';X.beginPath();X.ellipse(15*T,16*T-2,34,8,0,0,7);X.fill();X.drawImage(t,15*T-60,16*T-114)}});
  const man=(s,x,y,d,f)=>{const i=(d===1?3:d>1?6:0)+(f?[1,0,2,0][(f>>3)%4]:0);px(X,'#00000033',x+3|0,y+14|0,10,3);if(d===3){X.save();X.translate(Math.round(x)+16,Math.round(y)-2);X.scale(-1,1);X.drawImage(s[i],0,0);X.restore()}else X.drawImage(s[i],Math.round(x),Math.round(y)-2)};
  for(const n of N)L.push({b:n.y*T+15,f:()=>{const by=(tick>>5)+n.x&1;man(n.sp,n.x*T,n.y*T,0,0);if(n.kid)man(n.kid,n.x*T+13,n.y*T+(by?-1:0),0,0);
    const bx=n.x*T+8,b=n.y*T-20-(tick>>4&1);if(!n.got){px(X,INK,bx-8,b-1,16,15);px(X,'#fff',bx-7,b,14,13);px(X,'#fff',bx-1,b+13,3,3);px(X,'#d8452e',bx-1,b+2,3,6);px(X,'#d8452e',bx-1,b+10,3,2)}else{px(X,'#ff7d92',bx-4,b+6,3,3);px(X,'#ff7d92',bx,b+6,3,3);px(X,'#ff7d92',bx-3,b+8,5,2);px(X,'#ff7d92',bx-2,b+10,3,1);px(X,'#ff7d92',bx-1,b+11,1,1)}}});
  L.push({b:hero.y+15,f:()=>man(hero.sp,hero.x,hero.y,hero.d,hero.f)});
  L.sort((a,b)=>a.b-b.b).forEach(o=>o.f());
  for(const f of fx){if(f.k==='leaf'){px(X,INK,f.x-6,f.y-4,12,8);px(X,f.c,f.x-5,f.y-3,10,6);px(X,'#fff8',f.x-3,f.y-1,6,1);if(tick%3===0)fx.push({k:'bit',x:f.x,y:f.y,vx:0,vy:0,t:25,c:'#fff3b0'})}else if(f.k==='mark'){const r=3+f.t/3|0;X.strokeStyle='#fff';X.strokeRect((f.x-r|0)+.5,(f.y-r/2|0)+.5,r*2,r)}else px(X,f.c,f.x|0,f.y|0,f.k==='petal'?3:2,2)}
  X.restore();
}
let lt=0,acc=0;function loop(t){acc+=Math.min(60,t-lt);lt=t;while(acc>=16.6){step();acc-=16.6}draw();requestAnimationFrame(loop)}
build();document.fonts.load('16px DotGothic16','カフェ会社相談所実績バス').then(build);requestAnimationFrame(loop);
window.__g={hero,N,state:()=>({mode,count,done}),to:(x,y)=>{const n=near(x,y,1);hero.path=route(tx(hero),ty(hero),x,y);goal=n&&(()=>meet(n))}};
