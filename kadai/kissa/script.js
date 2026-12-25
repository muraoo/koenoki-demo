const $=q=>document.querySelector(q);
$('#rain').innerHTML=Array.from({length:34},(_,i)=>`<path d="M${340+i*17} ${90-i*53%130}l-3 42" style="animation-delay:${-(i*37%80)/100}s"/>`).join('');
const A={},room=$('#room'),fit=()=>{const w=room.clientWidth>room.clientHeight*1.5,s=$('#scene');s.setAttribute('viewBox',w?'0 60 1200 700':'0 0 1200 800');s.setAttribute('preserveAspectRatio',w?'xMidYMax meet':'xMidYMax slice')};addEventListener('resize',fit);fit();
const WHO={gov:'行政・自治体',biz:'会社',fac:'施設・大学',shop:'お店'};
function line(t,L){const s=$('#say');s.classList.remove('in');void s.offsetWidth;s.textContent=t;s.classList.add('in');$('#ans').replaceChildren(...L.map(([n,f],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.style.animationDelay=.25+i*.09+'s';b.onclick=f;return b}))}
let cups=0;function pour(){cups++;room.classList.remove('po','nod');void room.offsetWidth;room.classList.add('po','nod');setTimeout(()=>{const c=$('#cof');c.style.opacity=1;c.setAttribute('cy',616-cups*4);c.setAttribute('rx',62+cups*9);$('#steam').style.opacity=cups/3},500);setTimeout(()=>room.classList.remove('nod'),700)}
function s0(){cups=0;$('#cof').style.opacity=0;$('#steam').style.opacity=0;line('いらっしゃい。\n会議の帰り？ いつもの顔ぶれだったでしょう。',[['そうなんです',s1],['どうしてわかるんですか',()=>line('来ない人の声は、なかなか会議室まで届かないからね。\nまあ、一杯どうぞ。',[['いただきます',s1]])]])}
function s1(){line('質問を3つだけ。\nどちらから、いらっしゃいました？',Object.entries(WHO).map(([k,n])=>[n,()=>{A.who=k;pour();k==='shop'?shop():s2()}]))}
function s2(){const m={gov:'まちの計画は、住む人の声が豆ですからね。',biz:'お客さんの本音も、社員の本音も、苦いけど効きますよ。',fac:'場所は、使う人の声で味が変わります。'}[A.who];
  line(m+'\nいちばん聞こえにくいのは、だれの声？',[['地域に住む人',()=>{A.t='area';pour();s3()}],['ここに来る人',()=>{A.t='place';pour();s3()}],[A.who==='biz'?'社員':'職場や学校の仲間',()=>{A.t='in';pour();s3()}]])}
function s3(){line((A.t==='area'?'三次市のカフェで聞いたら、答えた人の61.4%が、3年間、地域活動に縁のなかった人でした。':'名前を書かなくていい、ひとことでいい。それだけで、話せる人がいます。')+'\n聞いたあとは、どうしたい？',[['まず知りたい',()=>fin(0)],['理由と打ち手まで',()=>fin(1)],['一緒に動かしたい',()=>fin(2)]])}
function shop(){line('おや、同業さん。特典を使えるお店になるのに、費用はかかりません。\n割引分も、こちらで補います。',[['くわしい提案をください',()=>fin(-1)],['ほかの質問に答える',s1]])}
const EX=[['データのお返し','集計と、自由記述の整理'],['分析と改善策','質的・量的研究とAIで読み解き、力を貸してくれそうな人も紹介（本人の了承を得て）'],['ワークショップと企画運営','声を寄せた人と、解決まで一緒に']];
const Q={gov:{area:'このまちに、あと10年住むなら何がほしい？',place:'この窓口や施設で、困ったことは？',in:'ここをこうしたら良くなる、と思うことは？'},biz:{area:'この通りに、あったら通いたくなるお店は？',place:'ここに、あと一つあったらうれしいものは？',in:'続けているけど、やめてもよさそうな仕事は？'},fac:{area:'ここを使ったことがないのは、なぜ？',place:'ここで、どんなことができたらうれしい？',in:'一緒に何かやるなら、どんな人と出会いたい？'}};
function fin(n){
  if(n>=0)pour();const sh=n<0,area=A.t==='area';
  const name=sh?'かだいコーヒー':area?'かだいコーヒー':'声の木',why=sh?'席にQRを置くだけ。お客さんは、まちの課題に答えて、ガチャで割引券をもらえます。':area?'まちのお店の席で、約3分。答えるとガチャが回せて、次に使える割引券が当たります。':'大きな画面に、匿名のひとことを。声が葉になり、「わかる！」で花が咲きます。';
  const q=sh?'お店を選んだ、いちばんの理由は？':Q[A.who][A.t],ex=sh?['お客さんのきっかけづくり','ほかのお店で当たった券で、来てもらえることも']:EX[n];
  line('はい、おまたせ。\n今日の会話を、まとめておきました。',[['レシートを受け取る',()=>{
    const d=new Date(),body=`喫茶かだいのレシートから相談します。\n\nお客様：${WHO[A.who]}\nおすすめ：${name}\n最初の問い：${q}\n聞いたあと：${ex[0]}\n\n（ひとこと）\n`;
    $('#rec').innerHTML=`<h2>喫茶 かだい</h2><p class="c">${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} ご提案レシート</p><hr><dl><dt>お客様</dt><dd>${WHO[A.who]} さま</dd><dt>本日のおすすめ</dt><dd class="b">${name}<small>${why}</small></dd><dt>最初の問い（例）</dt><dd>「${q}」</dd><dt>${sh?'お店にとって':'聞いたあと'}</dt><dd>${ex[0]}<small>${ex[1]}</small></dd></dl><hr><dl><dt>お代</dt><dd>${sh?'0円<small>特典を使えるお店になる場合</small>':'お見積もり<small>場所、期間、どこまで進むかに合わせて</small>'}</dd></dl><hr><p class="c">島根、広島、京都で実践中<br>担当：村尾 直哉</p><a class="ord" href="mailto:muraoo.0713@gmail.com?subject=${encodeURIComponent('声を集める相談')}&body=${encodeURIComponent(body)}">この内容でメール相談</a><button type="button" class="ord" id="ag">もう一杯（最初から）</button>`;
    $('#rc').hidden=false;$('#rc').scrollTop=0;$('#ag').onclick=()=>{$('#rc').hidden=true;s0()}}]])}
$('#rc').onclick=e=>{if(e.target===$('#rc'))$('#rc').hidden=true};
$('#lm').onclick=()=>$('#mn').showModal();$('#mx').onclick=()=>$('#mn').close();s0();
