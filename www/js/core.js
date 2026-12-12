// Inti UI: helper, audio, loop waktu, navigasi, modal
(function(G){
const L=G.LOGIC,D=G.DATA;
const UI={S:null,cur:null,speed:1,screens:{},modals:0,muted:false,params:{},hist:[]};G.UI=UI;
const $=(s,r)=>(r||document).querySelector(s);UI.$=$;
UI.el=(html,cls)=>{const d=document.createElement('div');if(cls)d.className=cls;d.innerHTML=html||'';return d};
UI.img=(p,c)=>'<img src="img/'+p+'"'+(c?' class="'+c+'"':'')+'>';
UI.fmt=L.fmt;UI.fmtN=L.fmtN;
// ---------- audio sintetis ----------
let ac=null;
function tone(f,t,d,type,v,when){try{ac=ac||new (G.AudioContext||G.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;
 const t0=ac.currentTime+(when||0);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.08,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
UI.snd=function(k){if(UI.muted)return;
 if(k==='click')tone(660,0,.07,'triangle',.06);
 else if(k==='coin'){tone(988,0,.08,'square',.04);tone(1319,0,.18,'square',.04,.07)}
 else if(k==='ok'){[523,659,784,1047].forEach((f,i)=>tone(f,0,.2,'triangle',.07,i*.08))}
 else if(k==='err'){tone(180,0,.2,'sawtooth',.06)}
 else if(k==='pop'){tone(440,0,.06,'sine',.06);tone(880,0,.1,'sine',.05,.05)}
 else if(k==='fan'){[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,0,.35,'triangle',.07,i*.09))}};
UI.vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
// ---------- simpan ----------
const KEY='device_save_v1';
UI.hasSave=()=>{try{return !!localStorage.getItem(KEY)}catch(e){return false}};
UI.save=()=>{if(!UI.S)return;try{localStorage.setItem(KEY,L.save(UI.S));localStorage.setItem('device_muted',UI.muted?'1':'0')}catch(e){}};
UI.loadSave=()=>{try{return L.load(localStorage.getItem(KEY))}catch(e){return null}};
UI.wipe=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
// ---------- navigasi ----------
const NAV=[['office','ic_home','Kantor'],['research','ic_riset','Riset'],['staff','ic_staf','Staf'],['market','ic_analitik','Pasar'],['devices','ic_perangkat','Perangkat'],['finance','ic_statistik','Keuangan'],['info','ic_pie','Info'],['contracts','ic_kontrak','Kontrak'],['news','ic_dokumen','Berita'],['shop','ic_toko','Toko'],['reno','ic_gedung','Renovasi'],['ach','ic_piala','Prestasi']];
UI.NAV=NAV;
UI.go=function(name,params,noHist){
  const sc=UI.screens[name];if(!sc)return;
  if(UI.cur&&!noHist&&UI.cur!==name)UI.hist.push(UI.cur);
  UI.params=params||{};
  for(const n in UI.screens)UI.screens[n].root.classList.toggle('on',n===name);
  UI.cur=name;UI.renderCur();
  $('#top').style.display=sc.bars?'flex':'none';$('#bot').style.display=sc.bars?'flex':'none';
  UI.updateBot();UI.updateTop();
};
UI.renderCur=function(){const sc=UI.screens[UI.cur];if(sc&&sc.render)sc.render(sc.root,UI.params)};
UI.back=function(){const p=UI.hist.pop();UI.go(p||'office',null,true)};
UI.updateBot=function(){const b=$('#bot');if(!b)return;
  b.innerHTML=NAV.map(n=>'<div class="nb'+(UI.cur===n[0]?' on':'')+'" data-go="'+n[0]+'">'+UI.img('icon/'+n[1]+'.png')+'<span class="tip">'+n[2]+'</span>'+(n[0]==='staff'&&UI.S&&UI.S.staff.length===0?'<span class="dot">!</span>':'')+'</div>').join('')};
UI.updateTop=function(){const s=UI.S,t=$('#top');if(!s||!t)return;
  const cap=L.capacity(s);
  const html='<div class="pill" id="p-money">'+UI.img('icon/ic_uang.png')+'<span>'+L.fmt(s.money)+'</span></div>'+
   '<div class="pill" id="p-rp">'+UI.img('icon/ic_poin.png')+'<span>'+L.fmtN(s.rp)+'</span></div>'+
   '<div class="pill">'+UI.img('icon/ic_orang.png')+'<span>'+s.staff.length+'/'+cap+'</span></div>'+
   '<div class="pill">'+UI.img('icon/ic_kalender.png')+'<span>'+L.dateStr(s.day)+'</span></div>'+
   '<div class="spd">'+[0,1,2,3].map(v=>'<div data-spd="'+v+'" class="'+(UI.speed===v?'on':'')+'">'+['❚❚','▶','▶▶','▶▶▶'][v]+'</div>').join('')+'</div>'+
   '<div class="pill co">'+UI.img('icon/ic_perusahaan.png')+'<span>'+UI.esc(s.company)+'</span></div>';
  if(t._h!==html){t.innerHTML=html;t._h=html}};
UI.esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---------- modal ----------
UI.modal=function(html,opt){opt=opt||{};
  const m=UI.el('<div class="panel">'+html+'</div>','modal');if(opt.cls)m.firstChild.classList.add(opt.cls);
  if(opt.dismiss)m.addEventListener('click',e=>{if(e.target===m)UI.closeModal(m)});
  $('#app').appendChild(m);UI.modals++;m._onclose=opt.onclose;return m};
UI.closeModal=function(m){if(!m||!m.parentNode)return;m.remove();UI.modals=Math.max(0,UI.modals-1);if(m._onclose)m._onclose()};
UI.closeAll=function(){document.querySelectorAll('.modal,.dlg').forEach(x=>x.remove());UI.modals=0};
UI.alert=function(txt,cb,btn){const m=UI.modal('<div class="c" style="min-width:16em"><div style="margin-bottom:.8em;line-height:1.3">'+txt+'</div><div class="btn" id="ok">'+(btn||'OK')+'</div></div>');
  m.querySelector('#ok').onclick=()=>{UI.snd('click');UI.closeModal(m);cb&&cb()};return m};
UI.confirm=function(txt,yes,no,cb,cb2){const m=UI.modal('<div class="c" style="min-width:16em"><div style="margin-bottom:.8em;line-height:1.3">'+txt+'</div><div class="row" style="justify-content:center"><div class="btn red" id="n">'+(no||'TIDAK')+'</div><div class="btn" id="y">'+(yes||'YA')+'</div></div></div>');
  m.querySelector('#y').onclick=()=>{UI.snd('click');UI.closeModal(m);cb&&cb()};m.querySelector('#n').onclick=()=>{UI.snd('click');UI.closeModal(m);cb2&&cb2()};return m};
UI.toast=function(txt,icon){const t=UI.el((icon?UI.img('icon/'+icon+'.png'):'')+'<span>'+txt+'</span>','toast');
  t.style.cssText='position:absolute;top:4em;left:50%;transform:translateX(-50%);z-index:90;display:flex;gap:.5em;align-items:center;padding:.4em 1.1em;border-radius:2em;background:rgba(20,34,84,.92);border:.12em solid #ffb347;font-weight:800;animation:billin 3s ease forwards;white-space:nowrap';
  t.querySelector('img')&&(t.querySelector('img').style.cssText='width:1.6em;height:1.6em');$('#app').appendChild(t);setTimeout(()=>t.remove(),3000)};
UI.float=function(html,x,y,cls){const f=UI.el(html,'float '+(cls||''));f.style.left=x+'px';f.style.top=y+'px';$('#app').appendChild(f);setTimeout(()=>f.remove(),1500)};
UI.confetti=function(n){const a=$('#app'),w=a.clientWidth,h=a.clientHeight;
  for(let i=0;i<(n||3);i++){const c=UI.el(UI.img('ui/confetti_'+(i%6)+'.png'),'conf');c.style.cssText+='left:'+(w*(.15+Math.random()*.5))+'px;top:'+(h*(.15+Math.random()*.4))+'px;width:'+(w*.35)+'px;animation-delay:'+(i*.18)+'s';c.querySelector('img').style.width='100%';a.appendChild(c);setTimeout(()=>c.remove(),2200)}};
UI.coins=function(x,y,n){for(let i=0;i<(n||6);i++){const c=UI.el(UI.img('ui/koin_'+(i%5)+'.png'),'float');c.style.cssText='left:'+(x+(Math.random()-.5)*80)+'px;top:'+(y+(Math.random()-.5)*30)+'px;animation-delay:'+(i*.07)+'s;opacity:0';c.querySelector('img').style.cssText='width:1.6em;height:1.6em';$('#app').appendChild(c);setTimeout(()=>c.remove(),1900)}};
// ---------- dialog bos ----------
UI.boss=function(txt,btns,img){const d=UI.el(UI.img('spr/'+(img||'char_bos_wanita')+'.png','ch')+'<div class="panel"><div style="font-size:1.1em;line-height:1.35;margin-bottom:.7em">'+txt+'</div><div class="row" style="justify-content:flex-end">'+btns.map((b,i)=>'<div class="btn '+(b[2]||'')+'" data-i="'+i+'">'+b[0]+'</div>').join('')+'</div></div>','dlg');
  d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{UI.snd('click');d.remove();UI.modals=Math.max(0,UI.modals-1);const f=btns[+b.dataset.i][1];f&&f()});
  $('#app').appendChild(d);UI.modals++;return d};
// ---------- loop waktu ----------
let acc=0,last=0;
UI.paused=()=>UI.modals>0||!UI.S||UI.speed===0||!UI.screens[UI.cur]||!UI.screens[UI.cur].runs||document.hidden;
function frame(t){requestAnimationFrame(frame);if(!last)last=t;const dt=Math.min(500,t-last);last=t;
  if(UI.paused()){return}
  acc+=dt*UI.speed;
  while(acc>=900&&!UI.paused()){acc-=900;step()}
}
function step(){const s=UI.S;const m0=s.money;L.tick(s);handleFx(s);UI.updateTop();
  if(s.day%10===0)UI.save();
  if(UI.cur==='office')UI.screens.office.live&&UI.screens.office.live()}
UI.step=step;
function handleFx(s){const fx=s.fx.splice(0);let rel=null;
  const topR=()=>{const e=$('#p-rp');if(!e)return{x:100,y:30};const r=e.getBoundingClientRect();return{x:r.left+r.width*.4,y:r.bottom}};
  for(const f of fx){
    if(f.type==='rp'){const p=topR();UI.float('+'+f.v+' '+UI.img('icon/ic_poin.png'),p.x,p.y+4,'teal');const e=$('#p-rp');e&&(e.classList.remove('bump'),void e.offsetWidth,e.classList.add('bump'))}
    else if(f.type==='bill'){const b=UI.el('<div>PAJAK &amp; GAJI</div><div class="red" style="font-size:1.2em">'+L.fmt(f.v)+'</div>','bill');$('#app').appendChild(b);setTimeout(()=>b.remove(),4000);UI.snd('err')}
    else if(f.type==='news'){setTimeout(()=>UI.newsModal(f.title,f.text),50)}
    else if(f.type==='ach'){UI.toast('Prestasi: '+f.name+' +'+f.v+' RP','ic_piala');UI.snd('ok')}
    else if(f.type==='contract'){UI.toast('Kontrak selesai! +'+L.fmt(f.v),'ic_kontrak');UI.snd('coin')}
    else if(f.type==='phase'){UI.toast('Desain selesai, masuk pengembangan','ic_tab_fungsi');UI.snd('pop')}
    else if(f.type==='release')rel=f.v;
    else if(f.type==='over'){UI.save();UI.alert('Perusahaan bangkrut. Uang habis terlalu lama.',()=>UI.go('menu'),'KE MENU')}
  }
  if(rel){UI.save();setTimeout(()=>UI.releaseFlow(rel),200)}
}
UI.newsModal=function(title,text){const m=UI.modal('<div style="min-width:20em;max-width:28em"><div class="row" style="margin-bottom:.4em">'+UI.img('icon/ic_dokumen.png','')+'<div class="title red" style="color:#ff6b7d">BERITA</div></div><div class="b" style="font-size:1.15em;margin-bottom:.3em">'+UI.esc(title)+'</div><div style="line-height:1.35;margin-bottom:.8em">'+UI.esc(text)+'</div><div class="c"><div class="btn" id="ok">OK</div></div></div>');
  m.querySelector('img').style.cssText='width:2em;height:2em';m.querySelector('#ok').onclick=()=>{UI.snd('click');UI.closeModal(m)};UI.snd('pop')};
UI.releaseFlow=function(id){
  UI.boss('Pengembangan selesai! Terdapat ulasan dari pembeli pertama.',[['LIHAT',()=>UI.go('review',{id})]]);UI.snd('ok')};
// tombol & ketuk global
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){UI.snd('click');UI.hist=[];UI.go(g.dataset.go,null,true);return}
  const sp=e.target.closest('[data-spd]');if(sp){UI.speed=+sp.dataset.spd;UI.snd('click');UI.updateTop();return}
  const bk=e.target.closest('[data-back]');if(bk){UI.snd('click');UI.back()}
},true);
G.onBack=function(){
  const m=document.querySelectorAll('.modal,.dlg');if(m.length){UI.closeModal(m[m.length-1]);if(m[m.length-1].parentNode){m[m.length-1].remove();UI.modals=Math.max(0,UI.modals-1)}return true}
  if(UI.cur==='menu')return false;
  if(UI.cur==='office'){UI.save();UI.go('menu');return true}
  UI.back();return true};
G.onAppPause=()=>UI.save();
requestAnimationFrame(frame);
})(window);
