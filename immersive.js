/* 走進課文：沉浸式場景。畫面用 Canvas 即時繪製，文字取自課文原文，引導語為自編。 */
const JOURNEYS=[
{id:"chengtian", title:"記承天寺夜遊", who:"你是蘇軾", place:"黃州・月夜", stops:[
 {o:"元豐六年十月十二日夜，解衣欲睡，",say:"夜深了，屋裡一片漆黑。你脫下外衣，正準備睡覺。",act:"看看門口"},
 {o:"月色入戶，欣然起行。",say:"月光照進門來了。這麼好的月色，你要怎麼做？",ch:["繼續睡覺","起來出門走走"],a:1,no:"蘇軾可捨不得睡。再選一次。"},
 {o:"念無與樂者，遂至承天寺尋張懷民。",say:"一個人賞月有點可惜。你想到一位也被貶到黃州的朋友。",act:"去承天寺找張懷民"},
 {o:"懷民亦未寢，相與步於中庭。",say:"他也還沒睡。兩個人走進庭院，地上好像積了一池水。",act:"低頭看地面"},
 {o:"庭下如積水空明，水中藻荇交橫，",say:"水裡還有水草縱橫交錯。可是庭院裡哪來的水草？",ch:["真的長了水草","是竹子和柏樹的影子"],a:1,no:"抬頭看看兩旁的樹，再想一想。"},
 {o:"蓋竹柏影也。",say:"原來「水」是月光，「水草」是竹柏的影子。「蓋」就是「原來是」。",act:"抬頭看月亮"},
 {o:"何夜無月？何處無竹柏？但少閑人如吾兩人耳。",say:"月亮每晚都有，竹柏到處都有，只是很少人像你們這樣，有閑情停下來看。"}]},
{id:"huxin", title:"湖心亭看雪", who:"你是張岱", place:"西湖・大雪第三天", stops:[
 {o:"大雪三日，湖中人鳥聲俱絕。",say:"雪下了三天。湖上沒有人聲，也沒有鳥叫，安靜得只剩下雪。",act:"聽一聽"},
 {o:"是日更定矣，余拏一小舟，擁毳衣爐火，",say:"已經是晚上八點多。這種天氣，你打算怎麼辦？",ch:["待在家裡烤火","穿上毛皮衣，划船去看雪"],a:1,no:"那就沒有這篇文章了。再選一次。"},
 {o:"獨往湖心亭看雪。",say:"你一個人出發。小船慢慢離開岸邊。",act:"往湖心划去"},
 {o:"霧凇沆碭，天與雲、與山、與水，上下一白。",say:"到處白茫茫一片，分不出哪裡是天、哪裡是水。",act:"看看湖上還剩什麼"},
 {o:"惟長堤一痕、湖心亭一點、與余舟一芥、舟中人兩三粒而已。",say:"量詞越來越小：痕、點、芥、粒。這樣寫是為了什麼？",ch:["表示東西很多","襯出天地很大、人很渺小"],a:1,no:"看看畫面，人和船有多小？"},
 {o:"到亭上，有兩人鋪氈對坐，一童子燒酒，爐正沸。",say:"亭子裡竟然已經有人了！他們看到你非常高興：「湖中焉得更有此人！」",act:"坐下來喝三杯"},
 {o:"舟子喃喃曰：「莫說相公痴，更有痴似相公者。」",say:"船夫覺得你們都很「痴」。這個痴，是對山水的痴情，也是不跟別人一樣的雅興。"}]},
{id:"ershi", title:"兒時記趣", who:"你是小時候的沈復", place:"蘇州・夏天的傍晚", stops:[
 {o:"余憶童稚時，能張目對日，明察秋毫。",say:"你是個眼力很好的小孩，再小的東西都看得一清二楚。",act:"看看四周"},
 {o:"夏蚊成雷，",say:"夏天的傍晚，一大群蚊子嗡嗡地飛，聲音大得像打雷。你會怎麼做？",ch:["拿拍子打蚊子","把牠們想像成別的東西"],a:1,no:"沈復沒有打蚊子，他用的是想像力。"},
 {o:"私擬作群鶴舞空。",say:"你在心裡偷偷把牠們想成一群白鶴。",act:"用力想像"},
 {o:"心之所向，則或千或百果然鶴也。昂首觀之，項為之強。",say:"真的變成鶴了！你抬頭看得太久，脖子都僵了。接下來還想怎麼玩？",act:"把蚊子留在蚊帳裡，噴一點煙"},
 {o:"徐噴以煙，使之沖煙飛鳴，作青雲白鶴觀，",say:"煙像雲，白鶴在雲裡飛。「徐噴以煙」的正常語序是哪一個？",ch:["徐以煙噴","煙以徐噴"],a:0,no:"意思是「慢慢用煙噴」。"},
 {o:"果如鶴唳雲端，怡然稱快。",say:"這就是「物外之趣」：東西還是那個東西，樂趣是你用觀察和想像找出來的。"}]}
];

const Scene={
 chengtian(c,w,h,t,s,p){
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#070b1c");g.addColorStop(1,s>=3?"#1b2a4a":"#0b1226");c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){const x=(i*97%w+p*8*(i%3))%w,y=i*53%(h*.55);c.fillStyle=`rgba(255,255,255,${.25+.35*Math.abs(Math.sin(t/900+i))})`;c.fillRect(x,y,1.6,1.6)}
  if(s<3){c.fillStyle="#04060d";c.fillRect(0,0,w*.3,h);c.fillRect(w*.7,0,w*.3,h);c.fillRect(0,0,w,h*.12);c.fillRect(0,h*.86,w,h*.14)}
  if(s>=1){const mx=w*.72+p*14,my=h*.2,r=h*.085;const hg=c.createRadialGradient(mx,my,r*.5,mx,my,r*4.5);hg.addColorStop(0,"rgba(255,244,200,.55)");hg.addColorStop(1,"rgba(255,244,200,0)");c.fillStyle=hg;c.fillRect(0,0,w,h);
   c.fillStyle="#fff6cf";c.beginPath();c.arc(mx,my,r,0,7);c.fill();
   if(s<3){c.fillStyle="rgba(255,244,200,.16)";c.beginPath();c.moveTo(w*.58,h*.12);c.lineTo(w*.7,h*.12);c.lineTo(w*.52,h*.86);c.lineTo(w*.3,h*.86);c.fill()}}
  if(s>=3){const gy=h*.62;const gg=c.createLinearGradient(0,gy,0,h);gg.addColorStop(0,"rgba(190,220,255,.30)");gg.addColorStop(1,"rgba(150,190,240,.55)");c.fillStyle=gg;c.fillRect(0,gy,w,h-gy);
   c.fillStyle="#0a1020";c.fillRect(0,gy-h*.16,w,h*.16);c.fillStyle="#141c33";for(let i=0;i<9;i++)c.fillRect(i*w/8-10,gy-h*.2,20,h*.2);
   if(s>=4){c.strokeStyle="rgba(10,20,40,.55)";c.lineWidth=3;for(let i=0;i<16;i++){const x=w*.08+i*w*.056,y=gy+20+(i%4)*h*.07;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+30+12*Math.sin(t/700+i),y+18,x+70,y+6+8*Math.sin(t/600+i));c.stroke();c.beginPath();c.moveTo(x+20,y-10);c.quadraticCurveTo(x+34,y+10,x+26+10*Math.sin(t/800+i),y+34);c.stroke()}}
   c.fillStyle="#05070f";[[.44,1],[.5,.94]].forEach(([fx,k])=>{const x=w*fx+p*6,y=gy+h*.12;c.beginPath();c.arc(x,y-58*k,9*k,0,7);c.fill();c.fillRect(x-8*k,y-50*k,16*k,50*k)})}
  if(s>=5){c.strokeStyle="#060a14";c.fillStyle="#0b1a16";[[.06,1],[.13,.8],[.9,1],[.96,.75]].forEach(([fx,k],j)=>{const x=w*fx-p*18,sw=10*Math.sin(t/1100+j);c.lineWidth=5*k;c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+sw*.4,h*.5,x+sw,h*.08);c.stroke();for(let i=0;i<7;i++){const y=h*.14+i*h*.1;c.beginPath();c.ellipse(x+sw*(1-i/9)+(i%2?26:-26)*k,y,30*k,6*k,(i%2?.5:-.5),0,7);c.fill()}})}
 },
 huxin(c,w,h,t,s,p){
  c.fillStyle=s>=3?"#e9eef2":"#cfd8df";c.fillRect(0,0,w,h);
  const hz=h*.5;if(s<3){c.fillStyle="#b9c5ce";c.beginPath();c.moveTo(0,hz);for(let x=0;x<=w;x+=40)c.lineTo(x,hz-30-22*Math.sin(x/130+1));c.lineTo(w,hz);c.fill()}
  c.fillStyle=s>=3?"#f4f7f9":"#dfe6eb";c.fillRect(0,hz,w,h-hz);
  if(s>=3){c.strokeStyle="rgba(60,70,80,.5)";c.lineWidth=2;c.beginPath();c.moveTo(w*.05,hz+6);c.quadraticCurveTo(w*.3,hz-4,w*.6,hz+4);c.stroke();c.fillStyle="rgba(50,60,70,.75)";c.beginPath();c.arc(w*.7+p*6,hz+h*.05,4,0,7);c.fill()}
  if(s>=5){const x=w*.7,y=hz+h*.02;c.fillStyle="#4a4f57";c.beginPath();c.moveTo(x-70,y);c.lineTo(x,y-46);c.lineTo(x+70,y);c.fill();c.fillRect(x-52,y,6,60);c.fillRect(x+46,y,6,60);c.fillRect(x-60,y+60,120,6);c.fillStyle="#2c3036";c.beginPath();c.arc(x-22,y+42,8,0,7);c.arc(x+22,y+42,8,0,7);c.fill();c.fillStyle="#d9652b";c.beginPath();c.arc(x,y+50,6+2*Math.sin(t/200),0,7);c.fill()}
  if(s>=2){const k=s>=5?1:s>=3?.55:.2;const bx=w*(.12+.5*k)+p*10,by=h*(.86-.24*k)+3*Math.sin(t/700),sc=s>=4&&s<5?.35:s>=5?.8:1-.5*k;c.fillStyle="#3b3f45";c.beginPath();c.ellipse(bx,by,46*sc,7*sc,0,0,7);c.fill();c.fillRect(bx-3*sc,by-22*sc,6*sc,20*sc);c.beginPath();c.arc(bx,by-26*sc,6*sc,0,7);c.fill()}
  if(s===4){c.fillStyle="#7a1f1f";c.font="bold "+Math.round(h*.045)+"px KaiU,serif";[["一痕",.3,hz-14],["一點",.7,hz+h*.05-16],["一芥",.44,h*.7]].forEach(([tx,fx,y])=>c.fillText(tx,w*fx,y))}
  for(let i=0;i<140;i++){const sp=.03+(i%5)*.012,x=(i*71+t*sp*.4+40*Math.sin(t/1500+i))%w,y=(i*37+t*sp)%h;c.fillStyle="rgba(255,255,255,.9)";c.beginPath();c.arc((x+w)%w,y,1.2+(i%3),0,7);c.fill()}
 },
 ershi(c,w,h,t,s,p){
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,s>=2?"#5d7fb5":"#3c2f55");g.addColorStop(1,s>=2?"#f3c98b":"#e08a4f");c.fillStyle=g;c.fillRect(0,0,w,h);
  if(s<2){c.fillStyle="#2a1e2c";c.fillRect(0,h*.78,w,h*.22);c.fillRect(w*.04,h*.2,w*.03,h*.6);c.fillRect(w*.93,h*.2,w*.03,h*.6);c.fillRect(w*.04,h*.2,w*.92,h*.03)}
  if(s>=4){for(let i=0;i<7;i++){const x=(i*w/5+t*.012*(1+i%3))%(w*1.3)-w*.15,y=h*(.25+.1*(i%4));c.fillStyle="rgba(255,255,255,.75)";c.beginPath();c.ellipse(x,y,110,34,0,0,7);c.ellipse(x+70,y+14,80,28,0,0,7);c.ellipse(x-60,y+12,70,24,0,0,7);c.fill()}}
  const n=s>=1?46:14;for(let i=0;i<n;i++){const a=t/(500+i*13)+i,x=w*.5+Math.cos(a*1.3+i)*w*(.12+.3*((i*37%100)/100))+p*12,y=h*.42+Math.sin(a*1.7)*h*(.1+.25*((i*53%100)/100));
   if(s>=2){const f=Math.sin(t/160+i)*10,k=.7+(i%4)*.18;c.strokeStyle="#fff";c.lineWidth=3*k;c.beginPath();c.moveTo(x-22*k,y-f*k);c.quadraticCurveTo(x-8*k,y-6*k,x,y);c.quadraticCurveTo(x+8*k,y-6*k,x+22*k,y-f*k);c.stroke();c.fillStyle="#fff";c.beginPath();c.ellipse(x,y+2*k,9*k,4*k,0,0,7);c.fill();c.fillStyle="#c33";c.fillRect(x+7*k,y-1,3*k,2)}
   else{c.fillStyle="rgba(20,12,20,.85)";c.beginPath();c.arc(x,y,2.2,0,7);c.fill()}}
  if(s>=1&&s<2){c.fillStyle="rgba(255,255,255,.5)";c.font=Math.round(h*.05)+"px KaiU,serif";c.fillText("嗡嗡嗡──",w*.12+6*Math.sin(t/90),h*.2);c.fillText("嗡──",w*.7,h*.3+5*Math.sin(t/70))}
 }
};

let jState=null;
function journeyCard(){return `<div class="card"><h2 style="color:var(--navy)">走進課文 <span class="tag o">沉浸式體驗</span></h2>
  <div>換你當作者。跟著原文一句一句走進場景，替古人做選擇，走完就讀懂了。</div>
  <div class="crowd">${JOURNEYS.map(j=>`<button type="button" class="person" onclick="location.hash='#i-${j.id}'"><span class="ava">${j.title[0]}</span><span>${j.title}<small>${j.who}</small></span></button>`).join("")}</div></div>`}
function journeyView(id){const j=JOURNEYS.find(x=>x.id===id);
  return `<div class="card"><div class="unit-head"><div><span class="tag">走進課文</span><span class="tag o">${j.place}</span></div><h1>${j.title}</h1><div class="sub">${j.who}。照著畫面下方的提示一步一步走。</div></div></div>
  <div class="stage"><canvas id="cv" width="1280" height="640" aria-label="${j.title} 場景動畫"></canvas>
   <div class="cap"><div class="prog" id="jprog"></div><p class="jo" id="jo"></p><p class="js" id="js"></p><div class="jact" id="jact"></div></div></div>
  <div class="actions"><button type="button" class="btn ghost" onclick="openUnit('${j.id}')">讀這篇課文的逐句對照</button><button type="button" class="btn ghost" onclick="goHome()">回到單元列表</button></div>`}
function mountJourney(id){const j=JOURNEYS.find(x=>x.id===id),cv=document.getElementById("cv"),c=cv.getContext("2d");let i=0,px=0;
  const my=jState={alive:true};
  cv.parentNode.onpointermove=e=>{const r=cv.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*2};
  const still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  const frame=ts=>{if(!my.alive||!cv.isConnected){my.alive=false;return}Scene[id](c,cv.width,cv.height,still?0:ts,i,px);if(!still)requestAnimationFrame(frame)};
  const show=()=>{const s=j.stops[i];document.getElementById("jprog").textContent="第 "+(i+1)+" / "+j.stops.length+" 幕";document.getElementById("jo").textContent=s.o;document.getElementById("js").textContent=s.say;
    const a=document.getElementById("jact");a.innerHTML="";
    const btn=(txt,fn,cls)=>{const b=document.createElement("button");b.type="button";b.className="btn "+(cls||"gold");b.textContent=txt;b.onclick=fn;a.append(b)};
    const next=()=>{i++;show()};
    if(s.ch)s.ch.forEach((t,k)=>btn(t,()=>{if(k===s.a)next();else toast(s.no)},"ghost"));
    else if(s.act)btn(s.act+" →",next);
    else{btn("再走一次",()=>{i=0;show()},"ghost");btn("做這一課的測驗 →",()=>{openUnit(id)})}
    if(still)requestAnimationFrame(frame)};
  show();requestAnimationFrame(frame)}
