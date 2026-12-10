/* 三級題庫、整冊複習、題目卷預覽與 PDF。
   每一級固定 10 題。第一級：字詞、翻譯、作者、主旨；第二級：各課理解題加上原文填空、讀音與綜合判斷題；
   第三級：另外撰寫的挑戰題（hard*.js）加上跨課配對與多敘述判斷題。 */
const LVN=[null,"簡單到標準","標準到挑戰","挑戰"];
const HARD={},MID={},EASY={};
const tup=a=>a.map(x=>({q:x[0],o:x[1],a:x[2],ex:x[3]}));
function rng(seed){let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}let a=h>>>0;
  return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuf(arr,r){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function mkq(q,correct,wrongs,ex,r){const w=[];for(const x of wrongs){if(x!==correct&&!w.includes(x))w.push(x);if(w.length===3)break}
  if(w.length<3)return null;const o=shuf([correct,...w],r);return{q,o,a:o.indexOf(correct),ex}}
let POOL=null;
function pool(){if(POOL)return POOL;const M=[],W=[],A=[],K=[],Z=[];
  UNITS.forEach(u=>{if(u.level!=="read")return;const d=u.data;
    (u.kind==="text"?d.kws:d.words||[]).forEach(k=>{M.push(k[1]);W.push(k[0]);if(u.kind==="text"){K.push(k[0]);if(k[2]&&!/\s/.test(k[2]))Z.push(k[2])}});
    if(d.author&&!/[、《]/.test(d.author)&&!A.includes(d.author))A.push(d.author)});
  return POOL={M,W,A,K,Z:[...new Set(Z)]}}
const wordsOf=u=>u.kind==="text"?u.data.kws.map(k=>[k[0],k[1],k[2]]):(u.data.words||[]).map(k=>[k[0],k[1]]);
function autoBasic(u){const r=rng(u.id+"-1"),P=pool(),ws=shuf(wordsOf(u),r),out=[],d=u.data;
  const own=ws.map(w=>w[1]);
  ws.slice(0,3).forEach(w=>{const q=mkq(`「${w[0]}」在本課的意思是哪一個？`,w[1],[...shuf(own,r),...shuf(P.M,r)],`「${w[0]}」：${w[1]}`,r);q&&out.push(q)});
  if(u.kind==="text"){const ls=shuf(d.lines.filter(l=>l[1]),r),ts=d.lines.filter(l=>l[1]).map(l=>l[1]);
    ls.slice(0,2).forEach(l=>{const q=mkq(`「${l[0].replace(/[，；、]$/,"")}」這一句的白話意思是哪一個？`,l[1],shuf(ts,r),l[1],r);q&&out.push(q)})}
  if(d.author&&P.A.includes(d.author)){const q=mkq(`〈${u.title}〉的作者是誰？`,d.author,shuf(P.A,r),d.about||`本課作者是${d.author}。`,r);q&&out.push(q)}
  return out}
function autoMid(u){const r=rng(u.id+"-2"),P=pool(),out=[],d=u.data,ws=shuf(wordsOf(u),r);
  const first=m=>m.split("。")[0];const rev=ws.filter(w=>!first(w[1]).includes(w[0])&&!/[「（]/.test(first(w[1]))&&w[0].length>=2&&![...w[0]].some(c=>first(w[1]).includes(c)&&w[0].length<=2)).slice(0,u.kind==="text"?1:2);
  rev.forEach(w=>{const q=mkq(`下列哪一個詞語的意思是「${first(w[1])}」？`,w[0],[...shuf(ws.map(x=>x[0]),r),...shuf(P.W,r)],`「${w[0]}」：${w[1]}`,r);q&&out.push(q)});
  if(u.kind==="text"){
    const short=ws.filter(w=>w[0].length<=3);let n=0;
    for(const w of short){if(n>=2)break;const l=d.lines.find(l=>l[1]&&l[0].includes(w[0])&&l[0].length>w[0].length+3);if(!l)continue;
      const same=x=>x.length===w[0].length;const q=mkq(`依照課文原文，「${l[0].replace(/[，；、]$/,"").replace(w[0],"（　　）")}」括號裡應該填入哪一個？`,w[0],[...shuf(ws.map(x=>x[0]).filter(same),r),...shuf(P.K.filter(same),r)],`原文是「${l[0]}」。「${w[0]}」：${w[1]}`,r);if(q){out.push(q);n++}}
    const z=ws.find(w=>w[2]&&!/\s/.test(w[2])&&w[0].length<=2);
    if(z){const q=mkq(`「${z[0]}」在本課的讀音是哪一個？`,z[2],shuf(P.Z,r),`「${z[0]}」讀作 ${z[2]}，意思是：${z[1]}`,r);q&&out.push(q)}}
  return out}
const LQ={};
/* ---------- 每一級補足 10 題：綜合判斷題 ---------- */
const QN=10,fst=m=>m.split("。")[0],oneAu=a=>a&&!/[、《]/.test(a);
const ABo=["甲、乙都正確","甲正確，乙錯誤","甲錯誤，乙正確","甲、乙都錯誤"],ABCo=["甲、乙","甲、丙","乙、丙","甲、乙、丙"];
let XP=null;
function xpool(){if(XP)return XP;const tags=[],themes=[],au=[],kn=[];
  UNITS.forEach(u=>{if(u.level!=="read")return;const d=u.data;
    if(u.kind==="know"){d.sections.forEach(s=>s[1].forEach(x=>kn.push([u.id,x])));return}
    if(d.tag)tags.push([u.id,d.tag]);if(d.theme)themes.push([u.id,d.theme,u.title]);
    if(oneAu(d.author))au.push([u.title,d.author])});
  return XP={tags,themes,au,kn}}
function rel(u,id){if(u.id===id)return true;const v=UNITS.find(x=>x.id===id);if(!v)return false;const a=(u.data.author||"").split("、").filter(Boolean),b=(v.data.author||"").split("、").filter(Boolean);
  if(a.some(x=>b.some(y=>x.includes(y)||y.includes(x))))return true;const t1=u.title,t2=v.title;
  for(let i=0;i+3<=t1.length;i++){const seg=t1.substr(i,3);if(!/[：、，\s]/.test(seg)&&t2.includes(seg))return true}return false}
function kpairs(u){const out=[];u.data.sections.forEach(s=>s[1].forEach(x=>{const m=x.match(/^([^：]{1,14})：(.+)$/);if(m)out.push([m[1],m[2]])}));return out}
function facts(u,r){const d=u.data,T=[],F=[];
  if(u.kind==="know"){const ps=kpairs(u);d.sections.forEach(s=>s[1].forEach((x,i)=>T.push({s:x,k:x})));
    ps.forEach((p,i)=>{if(ps.length<2)return;const j=(i+1+Math.floor(r()*(ps.length-1)))%ps.length;F.push({s:p[0]+"："+ps[j][1],fix:"正確的說法是「"+p[0]+"："+p[1]+"」",k:p[0]+"："+p[1]})});
    return{T,F}}
  const P=pool(),ws=wordsOf(u),own=ws.map(w=>fst(w[1]));
  (d.points||[]).forEach((p,i)=>T.push({s:p,k:"p"+i}));
  ws.forEach(w=>{const m=fst(w[1]);T.push({s:`「${w[0]}」的意思是：${m}。`,k:"w"+w[0]});
    const sim=x=>{const A=new Set(x.replace(/[，、；。的了是]/g,"")),B=new Set(m.replace(/[，、；。的了是]/g,""));let c=0;A.forEach(ch=>{if(B.has(ch))c++});return c/Math.max(1,Math.min(A.size,B.size))>=.4};
    const alts=[...shuf(own.filter(x=>x!==m),r),...shuf(P.M,r).map(fst).filter(x=>!own.includes(x)&&x.length>1&&!x.includes(w[0]))].filter(x=>!sim(x)).slice(0,3);
    alts.forEach(alt=>F.push({s:`「${w[0]}」的意思是：${alt}。`,fix:`「${w[0]}」的意思應該是：${m}。`,k:"w"+w[0]}))});
  if(u.kind==="text"){const ls=d.lines.filter(l=>l[1]&&l[1].length>3);ls.forEach((l,i)=>{const o=l[0].replace(/[，；、]$/,"");
    const cl=x=>x.replace(/[，；、]$/,"");T.push({s:`「${o}」的意思是「${cl(l[1])}」`,k:"l"+i});
    if(ls.length>2){const j=(i+1+Math.floor(r()*(ls.length-1)))%ls.length;if(ls[j][1]!==l[1])F.push({s:`「${o}」的意思是「${cl(ls[j][1])}」`,fix:`「${o}」的意思應該是「${cl(l[1])}」。`,k:"l"+i})}})}
  if(d.author&&!d.author.includes("《")){const no=shuf(P.A,r).find(x=>!d.author.includes(x));
    if(oneAu(d.author))T.push({s:`本課的作者是${d.author}。`,k:"au"});
    if(no)F.push({s:`本課的作者是${no}。`,fix:`本課的作者是${d.author}。`,k:"au"})}
  return{T,F}}
const USED=new Map(),use=x=>{USED.set(x.s,(USED.get(x.s)||0)+1);return x},fresh=(l,r)=>shuf(l,r).sort((a,b)=>(USED.get(a.s)||0)-(USED.get(b.s)||0));
function dist(list,n){const out=[],ks=new Set(),ss=new Set();for(const x of list){if(ks.has(x.k)||ss.has(x.s))continue;ks.add(x.k);ss.add(x.s);out.push(x);if(out.length===n)break}return out.length===n?out:null}
function gWrong(nm,fx,r){if(!fx.F.length)return null;const f=fresh(fx.F,r)[0],p=dist([f,...fresh(fx.T,r)],4);if(!p)return null;p.forEach(use);const o=shuf(p.map(x=>x.s),r);
  return{q:`關於${nm}，下列敘述何者「錯誤」？`,o,a:o.indexOf(f.s),ex:f.fix}}
function gRight(nm,fx,r){if(!fx.T.length)return null;const t=fresh(fx.T,r)[0],p=dist([t,...fresh(fx.F,r)],4);if(!p)return null;p.forEach(use);const o=shuf(p.map(x=>x.s),r);
  return{q:`關於${nm}，下列敘述何者「正確」？`,o,a:o.indexOf(t.s),ex:"其他三項有誤。"+[...new Set(p.slice(1).map(x=>x.fix))].join("")}}
const pickS=(fx,ok,r)=>fresh(ok?fx.T:fx.F,r);
function gAB(nm,fx,r){const pa=r()<.5,pb=r()<.5,A=pickS(fx,pa,r)[0];if(!A)return null;const B=pickS(fx,pb,r).find(x=>x.k!==A.k&&x.s!==A.s);if(!B)return null;
  use(A);use(B);const say=(n,ok,x)=>n+(ok?"正確":"錯誤，"+x.fix.replace(/。$/,""));
  return{q:`關於${nm}，有甲、乙兩個敘述。甲：${A.s}　乙：${B.s}　下列判斷何者正確？`,o:ABo,a:pa?(pb?0:1):(pb?2:3),ex:say("甲",pa,A)+"；"+say("乙",pb,B)+"。",fixed:1}}
function gABC(nm,fx,r){const bad=Math.floor(r()*4)-1,ts=fresh(fx.T,r),fs=fresh(fx.F,r),st=[];
  for(let i=0;i<3;i++){const src=i===bad?fs:ts,x=src.find(y=>!st.some(z=>z.k===y.k||z.s===y.s));if(!x)return null;st.push(x)}
  st.forEach(use);return{q:`關於${nm}，有甲、乙、丙三個敘述。甲：${st[0].s}　乙：${st[1].s}　丙：${st[2].s}　敘述正確的是哪些？`,o:ABCo,a:bad<0?3:2-bad,
    ex:bad<0?"三個敘述都正確。":"甲乙丙"[bad]+"錯誤，"+st[bad].fix,fixed:1}}
function qTag(u,r){const d=u.data;return d.tag?mkq(`〈${u.title}〉這一課主要在寫什麼？`,d.tag,shuf(xpool().tags.filter(t=>!rel(u,t[0])).map(t=>t[1]),r),d.theme||d.tag,r):null}
function qTheme(u,r){const d=u.data;return d.theme?mkq(`下列哪一項最接近〈${u.title}〉的主旨？`,d.theme,shuf(xpool().themes.filter(t=>!rel(u,t[0])&&!t[1].includes("〈")).map(t=>t[1]),r),d.theme,r):null}
function qWhich(u,r){const d=u.data;if(!d.theme||d.theme.includes("〈")||d.theme.includes(u.title))return null;
  return mkq(`「${d.theme}」最可能是下列哪一課的主旨？`,u.title,shuf(xpool().themes.filter(t=>!rel(u,t[0])).map(t=>t[2]),r),`這是〈${u.title}〉的主旨。`,r)}
function qTagWhich(u,r){const d=u.data;if(!d.tag||d.tag.includes(u.title))return null;
  return mkq(`「${d.tag}」這段介紹說的是下列哪一課？`,u.title,shuf(xpool().themes.filter(t=>!rel(u,t[0])).map(t=>t[2]),r),`這是〈${u.title}〉的內容。`,r)}
function qPair(u,r){const d=u.data,X=xpool();if(!oneAu(d.author))return null;const ok=`〈${u.title}〉──${d.author}`,bad=[];
  for(const t of shuf(X.au,r)){if(t[0]===u.title||t[1]===d.author)continue;const w=shuf(X.au,r).find(x=>x[1]!==t[1]);if(w)bad.push(`〈${t[0]}〉──${w[1]}`);if(bad.length===3)break}
  return mkq("下列課文與作者的配對，何者正確？",ok,bad,`〈${u.title}〉的作者是${d.author}。`,r)}
const simTo=(x,m)=>{const A=new Set(x.replace(/[，、；。的了是]/g,"")),B=new Set(m.replace(/[，、；。的了是]/g,""));let c=0;A.forEach(ch=>{if(B.has(ch))c++});return c/Math.max(1,Math.min(A.size,B.size))>=.4};
function wordQs(u,r,n){const P=pool(),ws=shuf(wordsOf(u),r),own=ws.map(w=>fst(w[1]));
  return ws.slice(0,n).map(w=>mkq(`「${w[0]}」在本課的意思是哪一個？`,fst(w[1]),[...shuf(own,r),...shuf(P.M,r).map(fst)].filter(x=>x===fst(w[1])||!simTo(x,fst(w[1]))),`「${w[0]}」：${w[1]}`,r))}
function transQs(u,r,n){const d=u.data;if(u.kind!=="text")return[];const ls=shuf(d.lines.filter(l=>l[1]),r),ts=d.lines.filter(l=>l[1]).map(l=>l[1]);
  return ls.slice(0,n).map(l=>mkq(`「${l[0].replace(/[，；、]$/,"")}」這一句的白話意思是哪一個？`,l[1],shuf(ts,r),l[1],r))}
function authorQ(u,r){const d=u.data,P=pool();return d.author&&P.A.includes(d.author)?mkq(`〈${u.title}〉的作者是誰？`,d.author,shuf(P.A,r),d.about||`本課作者是${d.author}。`,r):null}
function kTerm(u,r,n){const ps=kpairs(u);if(ps.length<4)return[];return shuf(ps,r).slice(0,n).map(p=>mkq(`在「${u.title}」這個單元裡，下列哪一項是「${p[0]}」的說明？`,p[1],shuf(ps.map(x=>x[1]),r),p[0]+"："+p[1],r))}
function kOwn(u,r){const X=xpool(),mine=shuf(X.kn.filter(k=>k[0]===u.id),r)[0];const q=mine?mkq(`下列哪一項是「${u.title}」這個單元提到的內容？`,mine[1],shuf(X.kn.filter(k=>k[0]!==u.id).map(k=>k[1]),r),"這是本單元的內容，其他三項屬於別的單元。",r):null;if(q)q.rep=1;return q}
function kNot(u,r){const X=xpool(),oth=shuf(X.kn.filter(k=>k[0]!==u.id),r)[0],mine=shuf(X.kn.filter(k=>k[0]===u.id),r).slice(0,3).map(k=>k[1]);
  if(!oth||mine.length<3)return null;const o=shuf([oth[1],...mine],r);return{q:`下列哪一項「不是」「${u.title}」這個單元的內容？`,o,a:o.indexOf(oth[1]),ex:"這一項屬於別的單元。",rep:1}}
function compose(u,lv,base,gens){const r=rng(u.id+"-c"+lv),out=[],seen=new Set();
  const add=q=>{if(!q||out.length>=QN)return;const k=q.q+"|"+q.o.join("|");if(seen.has(k)||(!q.fixed&&!q.rep&&out.some(x=>x.q===q.q&&!/^關於/.test(q.q))))return;seen.add(k);out.push(q)};
  base.forEach(add);for(let i=0;i<120&&out.length<QN&&gens.length;i++)add(gens[i%gens.length](r));return out}
function levelQs(u,lv){if(u.kind==="review")return u.quiz;const key=u.id+"|"+lv;if(LQ[key])return LQ[key];let qs;USED.clear();
  if(u.level!=="read")qs=u.quiz||[];
  else{const r=rng(u.id+"-b"+lv),fx=facts(u,rng(u.id+"-f"+lv));
    if(u.kind==="know"){const nm=`「${u.title}」`,W=x=>gWrong(nm,fx,x),R=x=>gRight(nm,fx,x),A=x=>gAB(nm,fx,x),C=x=>gABC(nm,fx,x);
      qs=lv===1?compose(u,1,[...u.quiz,...tup(EASY[u.id]||[]),...kTerm(u,r,4)],[x=>kOwn(u,x),R])
        :lv===2?compose(u,2,tup(MID[u.id]||[]),[W,A,x=>kNot(u,x)])
        :compose(u,3,tup(HARD[u.id]||[]),[C,W,A])}
    else{const nm=`〈${u.title}〉`,W=x=>gWrong(nm,fx,x),R=x=>gRight(nm,fx,x),A=x=>gAB(nm,fx,x),C=x=>gABC(nm,fx,x),tx=u.kind==="text";
      qs=lv===1?compose(u,1,[qTag(u,r),...wordQs(u,r,tx?4:5),...transQs(u,r,3),authorQ(u,r),qTheme(u,r),...(tx?[]:autoMid(u))],[R,A])
        :lv===2?compose(u,2,[...u.quiz,...(tx?autoMid(u):[])],[W,A,R])
        :compose(u,3,[...tup(HARD[u.id]||[]),qPair(u,r),qWhich(u,r),...(tx?[]:[qTagWhich(u,r)])],[C,W,C,A])}}
  return LQ[key]=qs}
function reviewUnit(vi,bi,lv){const ver=VERS[vi];if(!ver||!MAP[ver][bi]||!LVN[lv])return null;
  const ids=[];MAP[ver][bi].forEach(e=>{const id=parse(e).id;if(id&&!ids.includes(id))ids.push(id)});
  const r=rng("rev"+vi+bi+lv),per=ids.map(id=>{const u=UNITS.find(x=>x.id===id);return shuf(levelQs(u,lv).map(q=>({...q,from:u.title})),r)}),qs=[];
  for(let k=0;k<3&&qs.length<24;k++)per.forEach(p=>{if(p[k]&&qs.length<24)qs.push(p[k])});
  return{id:`r-${vi}-${bi}-${lv}`,kind:"review",level:"review",title:`${ver}版 ${BOOKS[bi]} 整冊複習`,sub:`${LVN[lv]}・共 ${qs.length} 題`,quiz:qs,lv,vi,bi}}

/* ---------- 線上作答 ---------- */
function setLv(n){const u=curUnit();if(u.kind==="review"){location.hash=`#r-${u.vi}-${u.bi}-${n}`;return}view.lv=n;view.answers={};view.graded=null;render()}
function quizView(u){const multi=u.level==="read",lv=u.kind==="review"?u.lv:(view.lv||1),qs=levelQs(u,lv),g=view.graded;
  let html=`<div class="card"><h2 style="color:var(--navy)">測驗 <span class="muted" style="font-weight:400">${qs.length?`共 ${qs.length} 題，選好後按「交卷」看解析`:""}</span></h2>`;
  if(multi||u.kind==="review"){const rec=(state.units[u.id]||{}).lv||{};
    html+=`<div class="lvtabs">${[1,2,3].map(n=>`<button type="button" class="${lv===n?"on":""}" onclick="setLv(${n})"><b>第 ${n} 級</b>${LVN[n]}${rec[n]?`<small>最佳 ${rec[n].best}/${rec[n].total}</small>`:""}</button>`).join("")}</div>`}
  if(!qs.length)return html+`<div class="gbox">這一級暫時沒有題目，先練習其他兩級。</div><div class="actions">${backBtn}</div></div>`;
  const H=(state.hist||{})[u.id+"|"+lv];
  if(!g&&H&&H.n===qs.length&&H.a&&H.a.length===qs.length){const d=new Date(H.t),p=n=>String(n).padStart(2,"0");
    html+=`<div class="lastrec">上次作答：${d.getFullYear()}/${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}，答對 <b>${H.c} / ${H.n}</b><button type="button" onclick="showLast()">查看上次作答</button></div>`}
  if(g) html+=`<div class="result"><div class="big">${g.correct} / ${qs.length}</div><div class="msg">${g.correct===qs.length?"全部答對，這一級過關了！":g.correct*2>=qs.length?"不錯，看一下解析就更穩了。":"回頭再看一次，下次會更好。"}</div></div>`;
  qs.forEach((q,i)=>{const sel=view.answers[i],ok=g?sel===q.a:null;
    html+=`<div class="q ${g?"graded":""}"><div class="qt"><span class="n">${i+1}</span>${q.from?`<span class="tag">${esc(q.from)}</span>`:""}${esc(q.q)}${g?`<span class="mark ${ok?"ok":"ng"}">${ok?"✓ 答對":"✗ 答錯"}</span>`:""}</div>
      ${q.o.map((o,k)=>{let cls="";if(g){if(k===q.a)cls="correct";else if(k===sel)cls="wrong"}
        return `<label class="opt ${cls}${sel===k?" on":""}"><input type="radio" name="q${i}" id="q${i}o${k}" ${sel===k?"checked":""} ${g?"disabled":""} onchange="pick(${i},${k})"><span class="ab">(${ABC[k]})</span><span>${esc(o)}</span></label>`}).join("")}
      ${g?`<div class="exp"><b>解析：</b>${esc(q.ex)}</div>`:""}</div>`});
  const back=(u.kind==="text"||u.kind==="guide")?2:1;
  const paper=(multi||u.kind==="review")?`<button type="button" class="btn ghost" onclick="location.hash='#p-${u.kind==="review"?u.id:u.id+"-"+lv}'">預覽／列印題目卷</button>`:"";
  const more=lv<3&&(multi||u.kind==="review")?`<button type="button" class="btn" onclick="setLv(${lv+1})">挑戰第 ${lv+1} 級 →</button>`:(u.kind==="text"?`<button type="button" class="btn" onclick="setStep(4)">看白話全文 →</button>`:u.kind==="review"?"":nextBtn(u));
  html+=g?`<div class="actions">${more}<button type="button" class="btn ghost" onclick="retry()">再練習一次</button>${paper}${backBtn}</div>`
         :`<div class="actions">${u.kind==="review"?backBtn:`<button type="button" class="btn ghost" onclick="setStep(${back})">← 回上一步</button>`}${paper}<button type="button" class="btn gold" onclick="submitQuiz()">交卷</button></div>`;
  return html+"</div>"}
function pick(i,k){view.answers[i]=k;document.querySelectorAll(`input[name="q${i}"]`).forEach(x=>x.closest(".opt").classList.toggle("on",x.checked))}
function submitQuiz(){const u=curUnit(),lv=u.kind==="review"?u.lv:(view.lv||1),qs=levelQs(u,lv);
  if(qs.some((q,i)=>view.answers[i]==null)){toast("還有題目沒作答喔！");return}
  const correct=qs.filter((q,i)=>view.answers[i]===q.a).length;
  if(u.kind!=="review"){const r=state.units[u.id]||{},L=r.lv||{},o=L[lv]||{best:0};L[lv]={best:Math.max(o.best,correct),total:qs.length};
    const all=u.level==="read"?[1,2,3].every(n=>L[n]&&L[n].best===L[n].total):correct===qs.length;
    state.units[u.id]={best:all?1:Math.min(r.best||0,0),total:1,lv:L};save()}
  const ans=qs.map((q,i)=>view.answers[i]);
  state.hist=state.hist||{};state.hist[u.id+"|"+lv]={t:Date.now(),a:ans,c:correct,n:qs.length};save();
  const detail=qs.map((q,i)=>(i+1)+"("+ABC[ans[i]]+")"+(ans[i]===q.a?"✓":"✗正解"+ABC[q.a])).join(" ");
  if(typeof recordResult==="function")recordResult(u,lv,correct,qs.length,detail);
  view.graded={correct};render();window.scrollTo(0,0)}
function showLast(){const u=curUnit(),lv=u.kind==="review"?u.lv:(view.lv||1),H=(state.hist||{})[u.id+"|"+lv];if(!H)return;
  view.answers={};H.a.forEach((k,i)=>view.answers[i]=k);view.graded={correct:H.c,old:true};render();window.scrollTo(0,0)}
function retry(){view.answers={};view.graded=null;render();window.scrollTo(0,0)}

/* ---------- 題目卷預覽、列印、PDF ---------- */
function paperTarget(h){const m=h.match(/^p-r-(\d)-(\d)-(\d)(-a)?$/);if(m){const u=reviewUnit(+m[1],+m[2],+m[3]);return u&&{u,lv:+m[3],ans:!!m[4]}}
  const n=h.match(/^p-(.+)-(\d)(-a)?$/);if(!n)return null;const u=UNITS.find(x=>x.id===n[1]);return u&&LVN[+n[2]]?{u,lv:+n[2],ans:!!n[3]}:null}
function paperView(){const {u,lv,ans}=view.paper,base=`#p-${u.kind==="review"?u.id:u.id+"-"+lv}`;
  return `<div class="card noprint"><div class="unit-head"><div><span class="tag">題目卷</span><span class="tag o">第 ${lv} 級　${LVN[lv]}</span></div><h1>${esc(u.title)}</h1>
     <div class="sub">下面是 A4 題目卷的預覽。可以下載成 PDF，或直接列印。</div></div>
     <div class="actions" style="justify-content:flex-start">
       <button type="button" class="btn gold" id="pdfBtn" onclick="savePdf()">下載 PDF</button>
       <button type="button" class="btn" onclick="doPrint()">列印</button>
       <button type="button" class="btn ghost" onclick="location.hash='${base}${ans?"":"-a"}'">${ans?"不要附解答":"加上解答與解析"}</button>
       <button type="button" class="btn ghost" onclick="location.hash='#${u.kind==="review"?u.id:"u-"+u.id}'">回到線上作答</button></div>
     <div class="muted" id="paperNote">共 <span id="pgN">…</span> 頁。</div></div>
   <div class="sheets" id="sheets"></div>`}
function mountPaper(){const {u,lv,ans}=view.paper,qs=levelQs(u,lv),box=document.getElementById("sheets");let page=0,body=null;
  const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
  const newSheet=()=>{page++;const s=el("div","sheet");s.append(el("div","sh-head",`<span>皇家大衛補習班</span><span>${esc(u.title)}　第 ${lv} 級 ${LVN[lv]}</span>`));
    const wm=new Image();wm.src="logo.png";wm.className="sh-wm";wm.alt="";s.append(wm);body=el("div","sh-body");s.append(body,el("div","sh-foot",String(page)));box.append(s);return s};
  const put=node=>{body.append(node);if(body.scrollHeight>body.clientHeight+1&&body.children.length>1){node.remove();newSheet();body.append(node)}};
  newSheet();
  put(el("div","sh-title",`<h2>${esc(u.title)}</h2><div>第 ${lv} 級　${LVN[lv]}　共 ${qs.length} 題</div>`));
  put(el("div","sh-name","班級：＿＿＿＿＿　座號：＿＿＿　姓名："+(me?me+"　":"＿＿＿＿＿＿＿＿")+"　得分：＿＿＿＿"));
  qs.forEach((q,i)=>{const mx=Math.max(...q.o.map(o=>o.length)),cols=mx<=6?4:mx<=15?2:1;
    put(el("div","sh-q",`<div class="sh-qt"><span>${i+1}.</span><span>（　　）${esc(q.q)}</span></div><div class="sh-opts c${cols}">${q.o.map((o,k)=>`<div>(${ABC[k]}) ${esc(o)}</div>`).join("")}</div>`))});
  if(ans){newSheet();put(el("div","sh-title",`<h2>解答與解析</h2><div>${esc(u.title)}　第 ${lv} 級　${LVN[lv]}</div>`));
    put(el("div","sh-key",qs.map((q,i)=>`${i+1}. ${ABC[q.a]}`).join("　")));
    qs.forEach((q,i)=>put(el("div","sh-ex",`<b>${i+1}. (${ABC[q.a]})</b>　${esc(q.ex)}`)))}
  document.getElementById("pgN").textContent=page}
function doPrint(){try{window.print()}catch(e){}
  document.getElementById("paperNote").innerHTML=`共 ${document.querySelectorAll(".sheet").length} 頁。如果沒有跳出列印視窗，表示目前的預覽環境不允許直接列印，請改按「下載 PDF」後再列印。`}
const loadJs=src=>new Promise((ok,no)=>{if(document.querySelector(`script[data-v="${src}"]`))return ok();const s=document.createElement("script");s.src=src;s.dataset.v=src;s.onload=ok;s.onerror=no;document.head.append(s)});
const dlP=(window.claude&&typeof claude.use==="function")?claude.use("downloads").catch(()=>null):Promise.resolve(null);
async function savePdf(){const btn=document.getElementById("pdfBtn"),{u,lv,ans}=view.paper;if(btn.disabled)return;btn.disabled=true;const old=btn.textContent;
  try{btn.textContent="製作中…";await loadJs("html2canvas.min.js");await loadJs("jspdf.umd.min.js");
    if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    const pdf=new jspdf.jsPDF({unit:"mm",format:"a4",compress:true}),sheets=[...document.querySelectorAll(".sheet")];
    for(let i=0;i<sheets.length;i++){btn.textContent=`製作中 ${i+1}/${sheets.length}`;const c=await html2canvas(sheets[i],{scale:2,backgroundColor:"#ffffff",logging:false});
      if(i)pdf.addPage();pdf.addImage(c.toDataURL("image/jpeg",.9),"JPEG",0,0,210,297)}
    const name=`${u.title}_第${lv}級${LVN[lv]}${ans?"_含解答":""}.pdf`.replace(/[\\/:*?"<>|\s]+/g,"_");
    const dl=await Promise.race([dlP,new Promise(r=>setTimeout(()=>r(null),2500))]);
    if(dl){await dl.save({filename:name,data:pdf.output("blob")});toast("PDF 已儲存")}else{pdf.save(name);toast("已開始下載 PDF")}
  }catch(e){toast(e&&e.code==="declined"?"已取消下載":"PDF 製作失敗，請再試一次")}
  btn.disabled=false;btn.textContent=old}
