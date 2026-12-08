// ■■■■■來賓頁：公開事務所 → QR 或六碼 → 活動網站■■■■■
let token=store.get('guest'), C=null, S={}, status=null, choice=0, voteContext=null, busyFlag=false, pending=null, navigation=0;
const request=(a,b={})=>api(a,b,token);
const message='<div id="message" role="status" aria-live="polite"></div>';
function authUI(active){document.querySelectorAll('[data-private]').forEach(x=>x.hidden=!active);$('#guestLogout').hidden=!active;$('#mode').textContent=active?'V0.3-A｜活動通行證已驗證':'V0.3-A｜公開入口';$('#eventDate').textContent=active?C?.date||'':'';}
function link(s,t,desc,k){return `<a href="#${s}" class="card link"><span class="mono pill">${esc(k)}</span><h3>${esc(t)}</h3><p class="muted">${esc(desc)}</p></a>`;}
function office(){const o=window.OFFICE_CONTENT;return `<div class="public-office">${heading('STUDIO',o.title,o.intro)}<section class="sec grid"><article class="card"><h3>${esc(o.philosophy)}</h3><p>${esc(o.intro)}</p></article>${o.projects.map(p=>`<article class="card">${p.image?`<img alt="${esc(p.title)}" src="${esc(p.image)}">`:''}<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></article>`).join('')}</section></div>${!token?`<form id="login" class="panel sec stack"><h3>活動通行證</h3><p>掃描自己的專屬 QR Code，或輸入六位數字備用碼。</p><label>個人代碼<input name="code" inputmode="numeric" autocomplete="off" pattern="[0-9]{6}" maxlength="6" required placeholder="000000"></label><button class="primary">驗證通行證</button>${message}</form>`:''}`;}
function home(){return `<section class="hero"><div class="hero-text"><div class="mono kicker">YEAR-END PARTY / 2027</div><h1 class="title">不按照<span>說明書使用</span></h1><p class="sub">${esc(C.subtitle)}</p><div class="row"><a href="#dress" class="btn primary">看裝扮示範</a><a href="#program" class="btn">看活動流程</a></div></div><div class="hero-art">${cover}</div></section><section class="sec grid">${link('office','認識事務所','理念、日常工作與精選實績。','STUDIO')}${link('entry','提交我的裝扮','填兩句你的改造故事。','SUBMIT')}${link('gallery','參賽作品牆','看每件道具原本是什麼、後來變成什麼。','GALLERY')}${link('vote','投票與改票','鎖票前可以修改。','BALLOT')}</section>`;}
function program(){return heading('RUN OF SHOW','活動流程')+`<section class="panel sec"><ul class="timeline">${C.program.map(x=>`<li><b>${esc(x.time)}</b><span>${esc(x.description)}</span></li>`).join('')}</ul></section>`;}
function art(i){return i.photo?`<button data-photo="${i.id}" aria-label="放大${esc(i.title)}"><img loading="lazy" alt="${esc(i.title)}" src="${esc(i.photo)}"></button>`:`<svg viewBox="0 0 125 107" aria-hidden="true" stroke="#202020" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round">${shape[(i.id-1)%4]}</svg>`;}
function cards(items,ballot=false){return `<div class="grid">${items.map(i=>`<article class="card candidate ${choice===i.id&&ballot?'selected':''}"><div class="visual">${art(i)}</div><div class="body"><span class="mono pill">${num(i.id)} / ${esc(i.kind||'範例')}</span><h3>${esc(i.title)}</h3><p class="muted">${esc(i.display)}</p><p>${esc(i.original)} → ${esc(i.made)}</p>${ballot?`<button type="button" data-choice="${i.id}" aria-pressed="${choice===i.id}" ${S.phase!=='open'?'disabled':''}>${choice===i.id?'已選擇':'選這件'}</button>`:''}</div></article>`).join('')}</div>`;}
function dress(){return heading('DRESS CODE','拿現有的東西，換一種用途',C.dress.description)+`<section class="sec">${cards(C.dress.examples.map((x,i)=>({...x,id:i+1})))}</section><p class="notice note sec">${esc(C.dress.note)}</p>`;}
function gallery(){return heading('GALLERY','作品牆','僅展示已核准作品；點擊照片可放大。')+`<section class="sec">${cards(S.items||[])}</section>`;}
function entry(){const d=status?.entry;return heading('SUBMIT','提交我的裝扮','團體由代表填寫；每人仍保有一票。')+`<section class="sec stack">${message}${d?.id?`<p class="note">作品編號 ${num(d.id)}，請報給攝影人員。</p>`:''}<form id="entryForm" class="panel stack"><label>顯示名稱<input name="display" required maxlength="24" value="${esc(d?.display)}"></label><label>裝扮名稱<input name="title" required maxlength="36" value="${esc(d?.title)}"></label><label>原本是什麼？<input name="original" required maxlength="60" value="${esc(d?.original)}"></label><label>我把它變成什麼？<textarea name="made" required maxlength="100" rows="3">${esc(d?.made)}</textarea></label><label>參加方式<select name="kind"><option>個人</option><option ${d?.kind==='團體'?'selected':''}>團體</option></select></label><label class="tick"><input name="consent" type="checkbox" required>我同意審核後向持有效活動通行證者展示作品與照片。</label><button class="primary" ${S.phase!=='prepare'?'disabled':''}>儲存裝扮說明</button></form></section>`;}
function vote(){return heading('BALLOT','選出今晚最會「錯用」的作品','通行證已驗證。每人一票，鎖票前可改票。')+`<div class="sec row between"><span class="badge">${esc(S.label)}｜輪次 ${esc(S.round)}</span><span>${status?.rev?'已有有效選票（版本 '+status.rev+'）':'尚未投票'}</span><button data-act="refresh">查票／更新狀態</button></div><div class="sec">${cards(S.items||[],true)}</div><section class="panel sec stack"><p id="selected">${choice?'準備投給：'+esc(S.items?.find(x=>x.id===choice)?.title):'請選擇作品'}</p><button class="primary" data-act="send" ${!choice||S.phase!=='open'||pending?'disabled':''}>${status?.rev?'確認改票':'確認送票'}</button>${message}${pending?'<p class="notice note">上一筆尚未確認，請先按查票／更新狀態。</p>':''}</section>`;}
function results(){return heading('RESULTS','投票結果',S.result?'依有效票數排名，同票並列。':'尚未揭曉。')+`<section class="stage sec stack"><p>有效投票 ${S.used??0} 人</p>${S.result?resultHTML(S.result):'<p>等待主辦揭曉。</p>'}</section><button data-act="refresh">更新結果</button>${message}`;}
const routes={office,home,program,dress,gallery,entry,vote,results};
function route(){const h=location.hash.slice(1);return token?(Object.hasOwn(routes,h)?h:'home'):'office';}
function setHash(hash){history.replaceState(null,'',location.pathname+location.search+'#'+hash);}
function clearLocal(){token='';store.set('guest','');C=null;S={};status=null;choice=0;voteContext=null;pending=null;authUI(false);}
async function verify(qr,code){const v=await api('login_guest',qr?{qr}:{code});token=v.token;store.set('guest',token);C=await request('content');status=null;choice=0;voteContext=null;pending=null;authUI(true);}
async function render(note='',tone='good',resetVote=false){
 const n=++navigation;const r=route();
 try{
  if(token){C=await request('content');if(n!==navigation)return;authUI(true);}
  if(token&&['gallery','entry','vote','results'].includes(r)){S=await request('state');if(!S.show)throw Object.assign(Error('通行證已失效'),{status:401});if(['vote','entry'].includes(r)){const st=await request('status');if(n!==navigation)return;if(st.round!==S.round||st.phase!==S.phase){await render('活動狀態已變更，已重新載入。','notice',true);return;}if(r==='vote'&&(resetVote||!voteContext||voteContext.round!==st.round)){choice=0;pending=null;voteContext={round:st.round,rev:st.rev};}status=st;}}
  if(n!==navigation)return;
  root.innerHTML=routes[r]();if(note)flash(note,tone);
 }catch(e){if(n!==navigation)return;if(e.status===401){clearLocal();setHash('office');root.innerHTML=office();flash('通行證已失效，請重新掃描或輸入代碼。','bad');}else{root.innerHTML=`<section class="panel sec stack"><p class="note bad">${esc(err(e))}</p><button data-act="refresh">重試</button>${token?'<button data-act="localLogout">清除登入</button>':''}</section>`;}}
}
root.addEventListener('submit',async e=>{
 e.preventDefault();if(busyFlag)return;const f=e.target;busyFlag=true;busy(f,true);
 try{
  if(f.id==='login'){await verify(null,new FormData(f).get('code'));setHash('home');await render();}
  if(f.id==='entryForm'){const v=Object.fromEntries(new FormData(f));v.consent=v.consent==='on';const r=await request('entry',{...v,round:status.round,version:status.entry?.version||0});await render('已儲存，作品編號 '+num(r.entry));}
 }catch(e){flash(err(e),'bad');}finally{busyFlag=false;busy(f,false);}
});
root.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||busyFlag)return;const {act,photo,choice:pick}=b.dataset;
 if(photo){const i=S.items?.find(x=>x.id===Number(photo));if(i?.photo)openPhoto(i.photo,i.title);return;}
 if(pick){choice=Number(pick);voteContext={round:status.round,rev:status.rev};root.querySelectorAll('[data-choice]').forEach(x=>{const yes=Number(x.dataset.choice)===choice;x.textContent=yes?'已選擇':'選這件';x.setAttribute('aria-pressed',String(yes));x.closest('.candidate').classList.toggle('selected',yes);});$('#selected').textContent='準備投給：'+S.items.find(x=>x.id===choice)?.title;const send=$('[data-act=send]');if(send)send.disabled=!!pending;return;}
 if(!act)return;busyFlag=true;b.disabled=true;
 try{
  if(act==='refresh'){await render('已更新狀態','good',true);}
  if(act==='localLogout'){await logout();}
  if(act==='send'){
   if(!choice||!voteContext||pending)throw Error('請重新選擇作品或先查票。');
   const originalChoice=choice, context={...voteContext},op=crypto.randomUUID();
   pending={op,...context,choice:originalChoice};
   try{const r=await request('submit',{id:originalChoice,round:context.round,rev:context.rev,op});pending=null;await render(context.rev?'改票成功，仍只計一票。':'投票成功！','good',true);}
   catch(e){flash(err(e)+' 請先查票，確認後再送。','bad');b.disabled=true;return;}
  }
 }catch(e){flash(err(e),'bad');}finally{busyFlag=false;if(act!=='send'||!pending)b.disabled=false;}
});
async function logout(){try{if(token)await request('logout');}catch{}clearLocal();setHash('office');await render();}
$('#guestLogout').addEventListener('click',logout);
window.addEventListener('hashchange',()=>{if(busyFlag)return;choice=0;voteContext=null;pending=null;window.scrollTo(0,0);render();});
(async()=>{
 const h=location.hash.slice(1),qr=h.startsWith('access=')?h.slice(7):null;
 if(qr){setHash('office');clearLocal();try{if(!/^[0-9a-f]{64}$/.test(qr))throw Error('QR Code 格式不符。');await verify(qr);setHash('home');}catch(e){clearLocal();root.innerHTML=office();flash(err(e),'bad');return;}}
 if(token){try{C=await request('content');authUI(true);}catch(e){if(e.status===401)clearLocal();else{await render();return;}}}
 else{authUI(false);setHash('office');}
 await render();
})();
