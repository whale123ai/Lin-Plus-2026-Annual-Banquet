// ■■■■■共用 API、轉義、瀏覽器登入憑證與照片工具■■■■■
const $=s=>document.querySelector(s), root=$('#view');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const API=String(window.PARTY_API||'').trim();
const num=id=>String(id).padStart(2,'0');
const phaseLabel={prepare:'準備中',open:'投票中',locked:'已鎖票',revealed:'已揭曉'};
const nextPhase={prepare:'open',open:'locked',locked:'revealed'};
const roles={root:'總管理員',photo:'攝影人員',review:'作品審核',passes:'票券管理',stage:'投影監看',manager:'活動管理員'};
const storageKey='party-v03a:'+location.pathname.replace(/[^/]*$/,'')+':'+API;
const store={get(type){try{return (type==='guest'?localStorage:sessionStorage).getItem(storageKey+':'+type)||'';}catch{return '';}},set(type,value){try{const s=type==='guest'?localStorage:sessionStorage;if(value)s.setItem(storageKey+':'+type,value);else s.removeItem(storageKey+':'+type);}catch{}}};
async function api(action,data={},token=''){
 if(!/^https:\/\//.test(API)&&!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(API))throw Error('尚未設定 API 網址，請先編輯 config.js。');
 const headers={'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 try{
  const res=await fetch(API,{method:'POST',headers,body:JSON.stringify({action,...data}),signal:controller.signal,cache:'no-store',referrerPolicy:'no-referrer'});
  const v=await res.json();if(!res.ok){const e=Error(v.error||'請求未成功');e.status=res.status;throw e;}return v;
 }finally{clearTimeout(timer);}
}
function heading(k,t,d=''){return `<section class="sec"><p class="mono kicker">${esc(k)}</p><h2>${esc(t)}</h2><p class="desc">${esc(d)}</p></section>`;}
function flash(t,tone='good'){const el=$('#message');if(el){el.className='note '+tone;el.textContent=t;}}
function err(e){return e?.name==='AbortError'?'連線逾時；若為送票，請先查票再重送。':e?.message||'操作未確認。';}
function busy(form,yes){form.querySelectorAll('button').forEach(b=>b.disabled=yes);}
function rankings(rows){let prev=-1,r=0;return [...rows].sort((a,b)=>b.votes-a.votes||a.id-b.id).map((x,i)=>{if(x.votes!==prev){prev=x.votes;r=i+1;}return {...x,rank:r};});}
function resultHTML(rows){const list=rankings(rows),max=list[0]?.votes||1;return list.map(x=>`<div class="bar"><span>${x.rank}. ${esc(x.title)}</span><span class="track" aria-hidden="true"><i style="width:${Math.round(x.votes/max*100)}%"></i></span><b>${x.votes} 票</b></div>`).join('')||'<p>尚無作品。</p>';}
function download(name,data,type='text/csv;charset=utf-8'){const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function csvCell(s){s=String(s??'');if(/^[\s=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function downloadResults(rows){download('尾牙彩排_合計票數.csv','\ufeff作品編號,裝扮名稱,票數\r\n'+rankings(rows).map(x=>[num(x.id),csvCell(x.title),x.votes].join(',')).join('\r\n'));}
function openPhoto(src,alt=''){const d=$('#lightbox');if(!d)return;d.querySelector('img').src=src;d.querySelector('img').alt=alt;d.showModal();}
const light=$('#lightbox');if(light){light.addEventListener('click',e=>{if(e.target!==light.querySelector('img'))light.close();});light.addEventListener('close',()=>light.querySelector('img').removeAttribute('src'));}
async function readPhoto(file){
 if(!file)return null;if(file.size>15*1024*1024)throw Error('照片請小於 15 MB。');const url=URL.createObjectURL(file);
 try{const i=await new Promise((resolve,reject)=>{const x=new Image();x.onload=()=>resolve(x);x.onerror=()=>reject(Error('無法讀取照片，請改用 JPG 或 PNG。'));x.src=url;});
  const c=document.createElement('canvas'),scale=Math.min(1,680/Math.max(i.naturalWidth,i.naturalHeight));c.width=Math.max(1,Math.round(i.naturalWidth*scale));c.height=Math.max(1,Math.round(i.naturalHeight*scale));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);
  for(const q of [.78,.61,.47,.33]){const jpg=c.toDataURL('image/jpeg',q);if(jpg.length<=145000)return jpg;}throw Error('照片壓縮後仍太大。');
 }finally{URL.revokeObjectURL(url);}
}
