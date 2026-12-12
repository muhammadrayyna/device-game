(function(G){
const L=G.LOGIC,D=G.DATA,UI=G.UI,$=UI.$,img=UI.img,esc=UI.esc,fmt=L.fmt;
const reg=(name,o)=>{UI.screens[name]=o};
const bind=(root,sel,fn)=>root.querySelectorAll(sel).forEach(e=>e.onclick=ev=>{UI.snd('click');fn(e,ev)});
const head=(t,extra)=>'<div class="head"><div class="back" data-back>‹</div><div class="title">'+t+'</div>'+(extra||'')+'</div>';
const starsStr=n=>{const f=Math.round(n*10)/10;return f.toFixed(1)};
const starRow=(n,max)=>{max=max||10;const fr=Math.max(.02,Math.min(1,n/max));const row='★'.repeat(max).split('').map(c=>'<span>'+c+'</span>').join('');return '<div class="st"><div class="base">'+row+'</div><div class="fill" style="width:'+fr*100+'%"><div class="in" style="width:'+100/fr+'%">'+row+'</div></div></div>'};
const colorCss={c_hitam:'#222',c_emas:'#e0b872',c_merah:'#e0455a',c_ungu:'#7b4fc0',c_biru:'#223a8a',c_abu:'#777'};
UI.starRow=starRow;


// ---------- grafik SVG ----------
const short=n=>{const a=Math.abs(n);return (n<0?'-':'')+(a>=1e9?(a/1e9).toFixed(1)+'M':a>=1e6?(a/1e6).toFixed(1)+'jt':a>=1e3?(a/1e3).toFixed(a>=1e4?0:1)+'rb':Math.round(a))};
UI.lineChart=function(vals,o){o=o||{};const w=600,h=230,pl=48,pr=12,pt=14,pb=28;
  if(!vals||vals.length<2)return '<div class="c mut" style="padding:2em">Data belum cukup. Biarkan waktu berjalan beberapa hari.</div>';
  const mx=Math.max(1,...vals)*1.12,n=vals.length;
  const X=i=>pl+i*(w-pl-pr)/(n-1),Y=v=>pt+(h-pt-pb)*(1-v/mx);
  let g='';for(let k=0;k<=4;k++){const v=mx*k/4,y=Y(v);g+='<line x1="'+pl+'" x2="'+(w-pr)+'" y1="'+y+'" y2="'+y+'" stroke="rgba(255,255,255,.15)"/><text x="'+(pl-6)+'" y="'+(y+4)+'" fill="#9fb4d8" font-size="11" text-anchor="end">'+(o.pre||'')+short(v)+'</text>'}
  const pts=vals.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
  const pk=vals.indexOf(Math.max(...vals));
  const x0=o.x0||'',x1=o.x1||'';
  return '<svg viewBox="0 0 '+w+' '+h+'"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fe0f2" stop-opacity=".55"/><stop offset="1" stop-color="#4fe0f2" stop-opacity="0"/></linearGradient></defs>'+g+
   '<polygon class="carea" points="'+X(0)+','+(h-pb)+' '+pts+' '+X(n-1)+','+(h-pb)+'" fill="url(#ga)"/><polyline class="cl" pathLength="1000" points="'+pts+'"/>'+
   '<circle cx="'+X(pk)+'" cy="'+Y(vals[pk])+'" r="5" fill="#ffc24a" stroke="#fff" stroke-width="2"/><text x="'+Math.min(w-pr-30,Math.max(pl+30,X(pk)))+'" y="'+(Y(vals[pk])-9)+'" fill="#ffc24a" font-size="12" font-weight="800" text-anchor="middle">'+(o.pre||'')+short(vals[pk])+'</text>'+
   '<text x="'+pl+'" y="'+(h-8)+'" fill="#9fb4d8" font-size="11">'+x0+'</text><text x="'+(w-pr)+'" y="'+(h-8)+'" fill="#9fb4d8" font-size="11" text-anchor="end">'+x1+'</text></svg>'};
UI.barChart=function(rows){ // rows:[{k,a,b}] a=pendapatan, b=bersih
  if(!rows.length)return '<div class="c mut" style="padding:2em">Belum ada data bulanan. Tunggu sampai awal bulan berikutnya.</div>';
  const w=600,h=230,pl=48,pr=10,pt=14,pb=28,n=rows.length;const mx=Math.max(1,...rows.map(r=>Math.max(r.a,r.b)))*1.12,mn=Math.min(0,...rows.map(r=>r.b));const span=mx-mn;
  const Y=v=>pt+(h-pt-pb)*(1-(v-mn)/span),bw=(w-pl-pr)/n;let g='';
  for(let k=0;k<=4;k++){const v=mn+span*k/4,y=Y(v);g+='<line x1="'+pl+'" x2="'+(w-pr)+'" y1="'+y+'" y2="'+y+'" stroke="rgba(255,255,255,.15)"/><text x="'+(pl-6)+'" y="'+(y+4)+'" fill="#9fb4d8" font-size="11" text-anchor="end">$'+short(v)+'</text>'}
  let b='';rows.forEach((r,i)=>{const x=pl+i*bw+bw*.12,w2=bw*.36;
    b+='<rect class="cbar" style="animation-delay:'+i*.05+'s" x="'+x+'" y="'+Math.min(Y(r.a),Y(0))+'" width="'+w2+'" height="'+Math.abs(Y(0)-Y(r.a))+'" rx="3" fill="#1fb5c9"/><rect class="cbar" style="animation-delay:'+(i*.05+.05)+'s" x="'+(x+w2+2)+'" y="'+Math.min(Y(r.b),Y(0))+'" width="'+w2+'" height="'+Math.abs(Y(0)-Y(r.b))+'" rx="3" fill="'+(r.b>=0?'#ffb347':'#ff6b7d')+'"/><text x="'+(pl+i*bw+bw/2)+'" y="'+(h-8)+'" fill="#9fb4d8" font-size="10" text-anchor="middle">'+r.k+'</text>'});
  return '<svg viewBox="0 0 '+w+' '+h+'">'+g+b+'</svg>'};

// ================= MENU =================
reg('menu',{bars:false,render(r){
  const has=UI.hasSave();
  r.innerHTML=img('bg/bg_menu.jpg','bgimg bgzoom')+'<div class="dim" style="background:linear-gradient(90deg,rgba(6,12,40,.5),rgba(6,12,40,.1) 50%,rgba(6,12,40,.55))"></div>'+
   '<div class="logo">'+img('ui/logo.png')+'<div class="t">DEVICE</div><div class="s">TYCOON GAWAI</div></div>'+
   '<div class="menu-btns">'+(has?'<div class="btn orange" id="cont">LANJUTKAN</div>':'')+'<div class="btn" id="new">PERMAINAN BARU</div><div class="btn" id="set">PENGATURAN</div><div class="btn red" id="exit">KELUAR</div></div>';
  bind(r,'#cont',()=>{const s=UI.loadSave();if(!s){UI.alert('Data simpanan rusak.');return}UI.S=s;UI.speed=1;UI.hist=[];UI.go('office')});
  bind(r,'#new',()=>{const doNew=()=>{
    const m=UI.modal('<div style="min-width:20em"><div class="title" style="margin-bottom:.4em">NAMA PERUSAHAAN</div><input class="txt" id="nm" maxlength="18" value="" placeholder="Contoh: Nusa Gadget"><div class="row" style="justify-content:flex-end;margin-top:.7em"><div class="btn red sm" id="c">BATAL</div><div class="btn sm" id="o">MULAI</div></div></div>');
    m.querySelector('#c').onclick=()=>UI.closeModal(m);
    m.querySelector('#o').onclick=()=>{const n=m.querySelector('#nm').value.trim()||'Perusahaanku';UI.closeModal(m);UI.wipe();UI.S=L.newGame(n);UI.speed=1;UI.hist=[];UI.go('office');UI.save();setTimeout(UI.tutorial,400)}};
    if(has)UI.confirm('Memulai permainan baru akan menghapus simpanan lama. Lanjut?','LANJUT','BATAL',doNew);else doNew()});
  bind(r,'#set',()=>UI.settings());
  bind(r,'#exit',()=>{try{G.Android&&G.Android.exit()}catch(e){}})
}});
UI.settings=function(){
  const m=UI.modal('<div style="min-width:20em"><div class="title" style="margin-bottom:.5em">PENGATURAN</div><div class="row" style="margin-bottom:.6em"><div class="grow">Suara</div><div class="btn sm" id="snd">'+(UI.muted?'MATI':'HIDUP')+'</div></div><div class="row" style="margin-bottom:.6em"><div class="grow">Versi</div><div>0.1 (tahap 1)</div></div><div class="row" style="justify-content:flex-end"><div class="btn red sm" id="rst">HAPUS DATA</div><div class="btn sm" id="ok">TUTUP</div></div></div>');
  m.querySelector('#snd').onclick=e=>{UI.muted=!UI.muted;e.target.textContent=UI.muted?'MATI':'HIDUP';UI.save()};
  m.querySelector('#ok').onclick=()=>UI.closeModal(m);
  m.querySelector('#rst').onclick=()=>UI.confirm('Hapus semua data permainan?','HAPUS','BATAL',()=>{UI.wipe();UI.S=null;UI.closeModal(m);UI.go('menu')})};
UI.tutorial=function(){
  UI.boss('Halo, Bos! Aku asistenmu. Mau tutorial singkat?',[['TIDAK',null,'red'],['YA',()=>{
    const steps=['Pertama, buka <b>Riset</b> untuk membuka komponen baru. Poin riset bertambah tiap hari, makin banyak staf makin cepat.',
     'Lalu <b>rekrut staf</b>: Desainer mengerjakan rancangan, Programmer membuang bug, Teknisi mempercepat produksi.',
     'Tekan <b>+ PONSEL BARU</b> untuk merancang. Bentuk, layar, kamera, CPU, baterai, audio, kemasan. Harga produksi muncul langsung.',
     'Setelah rilis kamu dapat ulasan dan penjualan. Awasi <b>Keuangan</b>: gaji, sewa, dan pajak dibayar tiap bulan. Selamat berbisnis!'];
    let i=0;const nx=()=>{if(i>=steps.length)return;const last=i===steps.length-1;UI.boss(steps[i++],[[last?'SIAP!':'LANJUT',nx]])};nx()}]])};

// ================= KANTOR =================
reg('office',{bars:true,runs:true,render(r){
  const s=UI.S;
  r.innerHTML=img('bg/bg_kantor_'+s.office+'.jpg','bgimg bgzoom')+'<div class="dim" style="background:linear-gradient(0deg,rgba(6,12,40,.35),rgba(0,0,0,0) 35%)"></div><div id="bubs"></div><div id="fabs"></div>';
  UI.screens.office.live();
},live(){
  const s=UI.S,r=UI.screens.office.root,b=$('#bubs',r),f=$('#fabs',r);if(!b)return;
  const d=s.dev;let h='';
  if(d){const p=d.phase==='desain'?d.pD:d.pP;h+='<div class="bub" id="bb" style="top:28%"><span>'+p.toFixed(1)+'%</span><small>'+(d.phase==='desain'?'DESAIN':'PENGEMBANGAN')+'</small></div>';
    if(d.phase==='dev')h+='<div class="bub red" id="bg" style="top:50%"><span>'+Math.round(d.bugs)+'</span><small>BUG</small></div>'}
  if(b._h!==h){b.innerHTML=h;b._h=h;bind(b,'.bub',()=>UI.devInfo())}
  const fh=d?'':'<div class="btn orange fab" id="newp">+ PONSEL BARU</div>';
  if(f._h!==fh){f.innerHTML=fh;f._h=fh;bind(f,'#newp',()=>UI.openDesigner())}
}});
UI.devInfo=function(){const d=UI.S.dev;if(!d)return;
  const m=UI.modal('<div style="min-width:20em"><div class="title">'+esc(d.name)+'</div><div class="mut" style="margin-bottom:.5em">Fase: '+(d.phase==='desain'?'Desain':'Pengembangan')+'</div><div class="sm">Desain</div><div class="bar"><i style="width:'+d.pD+'%"></i></div><div class="sm" style="margin-top:.4em">Pengembangan</div><div class="bar"><i style="width:'+d.pP+'%"></i></div><div style="margin:.6em 0">Bug tersisa: <b class="red">'+Math.round(d.bugs)+'</b> dari '+d.bugs0+'</div><div class="c"><div class="btn sm" id="ok">OK</div></div></div>');
  m.querySelector('#ok').onclick=()=>UI.closeModal(m)};

// ================= STAF =================
let stTab='new',stRole='designer',stIdx=0;
reg('staff',{bars:true,cls:'wb',render(r){
  const s=UI.S;const cap=L.roleCap(s);
  const list=s.cands.filter(c=>c.role===stRole);if(stIdx>=list.length)stIdx=Math.max(0,list.length-1);
  const roleTabs=L.ROLES.map(x=>'<div class="tab'+(stRole===x?' on':'')+'" data-role="'+x+'">'+L.ROLE_NAME[x]+' <span class="tag">'+L.count(s,x)+'/'+cap+'</span></div>').join('');
  let main='';
  if(stTab==='new'){
    const c=list[stIdx];
    if(!c)main='<div class="c grow" style="align-self:center;font-size:1.2em">Anda tidak memiliki karyawan baru.</div>';
    else{
      main='<div class="resume"><img class="ph" src="img/spr/foto_staf_'+(c.photo+1)+'.jpg">'+
       '<div class="f" style="left:18%;top:13.6%;width:36%;font-weight:900;color:#12204a;font-size:4.3cqw;white-space:nowrap;overflow:hidden">'+esc(c.name)+'</div>'+
       '<div class="f" style="left:18%;top:19.9%;color:#fff;font-size:3.5cqw;text-shadow:0 .1em .15em rgba(0,0,0,.35)">'+c.flag+' '+c.country+'</div>'+
       '<div class="f" style="left:18%;top:25.8%;color:#3a4766;font-size:3.1cqw">Umur '+c.age+' th</div><div class="f" style="left:18%;top:29.6%;color:#3a4766;font-size:3.1cqw">Pengalaman '+c.exp+' th</div>'+
       '<div class="f" style="left:35%;top:41.4%;font-size:3.5cqw;color:#12204a">Peringkat '+c.skill+' / 100</div>'+
       '<div class="f" style="left:18%;top:52.4%;font-size:3.1cqw;color:#fff;text-shadow:0 .1em .1em rgba(0,0,0,.3)">KEAHLIAN</div>'+
       '<div class="f" style="left:18%;top:58.2%;font-size:3cqw;color:#3a4766">Skill</div><div class="rbar" style="left:29%;top:59.2%;width:'+c.skill*.19+'%"></div>'+
       '<div class="f" style="left:18%;top:63.9%;font-size:3cqw;color:#3a4766">Pengalaman</div><div class="rbar" style="left:29%;top:65%;width:'+Math.min(19,c.exp*.63)+'%"></div>'+
       '<div class="f" style="left:18%;top:74.2%;font-size:4.3cqw;font-weight:900;color:#12204a">Gaji '+fmt(c.salary)+' / bln</div></div>'+
       '<div class="col" style="justify-content:center;gap:.8em;align-items:center"><div class="row"><div class="btn sm orange" data-nav="-1">‹</div><div class="b" style="font-size:1.3em;min-width:3em;text-align:center">'+(stIdx+1)+'/'+list.length+'</div><div class="btn sm orange" data-nav="1">›</div></div><div class="btn" id="hire">MEMPEKERJAKAN</div></div>';
    }
  }else{
    main='<div class="grow scroll" style="height:100%"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(14em,1fr))">'+(s.staff.length?s.staff.map(x=>'<div class="card"><div class="row"><img src="img/spr/foto_staf_'+(x.photo+1)+'.jpg" style="width:3.6em;height:3.6em;border-radius:.6em;object-fit:cover"><div class="grow"><div class="b">'+esc(x.name)+'</div><div class="sm mut">'+L.ROLE_NAME[x.role]+' · '+x.flag+'</div></div></div><div class="row sm" style="margin-top:.3em"><span class="teal">Skill '+x.skill+'</span><span class="grow"></span><span class="gold">'+fmt(x.salary)+'/bln</span></div><div class="btn red sm" style="margin-top:.3em;width:100%" data-fire="'+x.id+'">PECAT</div></div>').join(''):'<div class="mut">Belum ada staf. Rekrut dulu di tab Karyawan Baru.</div>')+'</div></div>';
  }
  r.innerHTML=img('bg/bg_resume.jpg','bgimg')+'<div class="dim" style="background:rgba(30,15,5,.25)"></div>'+head('KARYAWAN','<div class="tabs"><div class="tab'+(stTab==='new'?' on':'')+'" data-tab="new">KARYAWAN BARU</div><div class="tab'+(stTab==='my'?' on':'')+'" data-tab="my">STAF SAYA <span class="tag">'+s.staff.length+'/'+L.capacity(s)+'</span></div></div>')+
    '<div class="body row" style="align-items:stretch;gap:1em"><div class="col" style="justify-content:center;width:12em">'+roleTabs+'</div>'+main+'</div>';
  r.querySelectorAll('.head').forEach(x=>x.style.top='3.3em');
  bind(r,'[data-tab]',e=>{stTab=e.dataset.tab;UI.renderCur()});
  bind(r,'[data-role]',e=>{stRole=e.dataset.role;stIdx=0;UI.renderCur()});
  bind(r,'[data-nav]',e=>{const n=list.length;stIdx=(stIdx+ +e.dataset.nav+n)%n;UI.renderCur()});
  bind(r,'#hire',()=>{const c=list[stIdx];const er=L.hire(s,c.id);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('coin');UI.vib(30);UI.toast(c.name+' dipekerjakan','ic_staf');UI.updateTop();UI.updateBot();UI.renderCur()}});
  bind(r,'[data-fire]',e=>UI.confirm('Pecat karyawan ini?','PECAT','BATAL',()=>{L.fire(s,e.dataset.fire);UI.updateTop();UI.updateBot();UI.renderCur()}));
}});

// ================= RISET =================
let rCat='layar';
const CATS=[['layar','Layar','ic_tab_layar'],['kamera','Kamera','ic_tab_kamera'],['cpu','CPU & memori','ic_tab_cpu'],['baterai','Baterai','ic_tab_baterai'],['fungsi','Fungsi','ic_tab_fungsi'],['audio','Audio','ic_tab_audio'],['bentuk','Bentuk','ic_tab_bentuk'],['kemasan','Kemasan','ic_tab_kemasan'],['os','Sistem','ic_tab_dekor']];
reg('research',{bars:true,cls:'wb',render(r){
  const s=UI.S;const items=D.research.filter(x=>x[1]===rCat);
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('RISET','<div class="pill" style="margin-left:auto">'+img('icon/ic_poin.png')+'<span>'+L.fmtN(s.rp)+' RP</span></div>')+
   '<div class="body row" style="align-items:stretch;gap:.9em"><div class="col scroll" style="width:12.5em;gap:.35em">'+CATS.map(c=>'<div class="tab'+(rCat===c[0]?' on':'')+'" data-cat="'+c[0]+'">'+img('icon/'+c[2]+'.png')+c[1]+'</div>').join('')+'</div>'+
   '<div class="grow scroll"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(13em,1fr))">'+items.map(x=>{
     const done=s.researched[x[0]],err=L.canResearch(s,x[0]);const pre=x[4]&&!s.researched[x[4]];
     return '<div class="card'+(done?' sel':'')+(pre?' lock':'')+'"><div class="b">'+x[2]+'</div><div class="row sm" style="margin:.25em 0">'+img('icon/ic_poin.png')+'<span>'+L.fmtN(x[3])+' RP</span></div>'+
      (done?'<div class="green b sm">✔ SELESAI</div>':pre?'<div class="sm mut">Butuh: '+L.rInfo(x[4])[2]+'</div>':'<div class="btn sm'+(s.rp<x[3]?' off':'')+'" data-r="'+x[0]+'">RISET</div>')+'</div>'}).join('')+'</div></div></div>';
  bind(r,'[data-cat]',e=>{rCat=e.dataset.cat;UI.renderCur()});
  bind(r,'[data-r]',e=>{const er=L.research(s,e.dataset.r);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('ok');UI.confetti(1);UI.updateTop();UI.renderCur()}});
}});

// ================= PERANGKAT =================
let devSel=null,devTab='sum',devMode='u';
reg('devices',{bars:true,cls:'wb',render(r){
  const s=UI.S;const ds=s.devices.slice().reverse();if(!devSel||!ds.find(x=>x.id===devSel))devSel=ds[0]&&ds[0].id;
  const d=ds.find(x=>x.id===devSel);
  let det='<div class="grow c" style="align-self:center">Belum ada ponsel. Rancang yang pertama!</div>';
  if(d){
    const tabs='<div class="row" style="margin-bottom:.4em"><div class="chip'+(devTab==='sum'?' on':'')+'" data-dt="sum">RINGKASAN</div><div class="chip'+(devTab==='gr'?' on':'')+'" data-dt="gr">GRAFIK PENJUALAN</div></div>';
    let inner;
    if(devTab==='sum')inner='<div class="grow card row" style="align-items:center;gap:1em;min-height:0"><img src="img/spr/'+D.colorSprite[d.design.color]+'.png" style="height:92%;width:auto;max-width:30%;object-fit:contain"><div class="grow col"><div class="title">'+esc(d.name)+'</div><div class="bigstars" style="font-size:1.3em">★ '+starsStr(d.stars)+' <span class="sm mut">/ 10</span></div>'+
      '<div class="row sm"><span class="mut">Terjual</span><b>'+L.fmtN(d.units)+' unit</b></div><div class="row sm"><span class="mut">Pendapatan</span><b class="gold">'+fmt(d.rev)+'</b></div><div class="row sm"><span class="mut">Laba</span><b class="'+(d.profit>=0?'green':'red')+'">'+fmt(d.profit)+'</b></div>'+
      '<div class="row sm"><span class="mut">Harga</span><b>'+fmt(d.price)+'</b><span class="mut">wajar '+fmt(d.fair)+'</span></div><div class="row sm"><span class="mut">Status</span><b>'+(d.active?'Dijual ('+Math.round(d.dayUnits||0)+'/hari)':'Dihentikan')+'</b></div>'+
      (d.active?'<div class="row"><div class="btn sm red" data-p="-0.1">HARGA -10%</div><div class="btn sm" data-p="0.1">HARGA +10%</div></div>':'')+'<div class="row"><div class="btn sm orange" data-rv="'+d.id+'">ULASAN</div></div></div></div>';
    else{
      const hu=d.hist||[],hr=d.rhist||[];let vals,pre='',ttl;
      if(devMode==='u'){vals=hu;ttl='Unit terjual per hari'}else if(devMode==='r'){vals=hr;pre='$';ttl='Pendapatan per hari'}else{let a=0;vals=hu.map(v=>a+=v);ttl='Total unit terjual (kumulatif)'}
      const mode=(k,l)=>'<div class="chip'+(devMode===k?' on':'')+'" data-dm="'+k+'">'+l+'</div>';
      inner='<div class="grow card col" style="min-height:0"><div class="row"><b class="grow">'+esc(d.name)+' · '+ttl+'</b>'+mode('u','Unit/hari')+mode('r','Uang/hari')+mode('k','Kumulatif')+'</div><div class="chartbox grow">'+UI.lineChart(vals,{pre,x0:'Rilis '+L.dateStr(d.day),x1:L.dateStr(d.day+hu.length)})+'</div>'+
        '<div class="row sm"><span class="mut">Puncak</span><b>'+L.fmtN(Math.max(0,...hu))+'/hari</b><span class="mut">Total</span><b>'+L.fmtN(d.units)+'</b><span class="mut">Hari dijual</span><b>'+hu.length+'</b></div></div>';
    }
    det='<div class="grow col" style="min-width:0;min-height:0">'+tabs+inner+'</div>';
  }
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('PERANGKAT SAYA','<div class="btn sm orange" id="newp" style="margin-left:auto">+ PONSEL BARU</div>')+
   '<div class="body row" style="align-items:stretch;gap:.9em"><div class="col scroll" style="width:12em;flex:none">'+ds.map(x=>'<div class="card'+(x.id===devSel?' sel':'')+'" data-d="'+x.id+'"><div class="b">'+esc(x.name)+'</div><div class="sm gold">★ '+starsStr(x.stars)+'</div><div class="xs mut">'+L.fmtN(x.units)+' unit</div></div>').join('')+(s.dev?'<div class="card"><div class="b">'+esc(s.dev.name)+'</div><div class="xs teal">Dalam pengembangan</div></div>':'')+'</div>'+det+'</div>';
  bind(r,'[data-d]',e=>{devSel=e.dataset.d;UI.renderCur()});
  bind(r,'[data-dt]',e=>{devTab=e.dataset.dt;UI.renderCur()});
  bind(r,'[data-dm]',e=>{devMode=e.dataset.dm;UI.renderCur()});
  bind(r,'[data-p]',e=>{L.setPrice(s,d.id,d.price*(1+ +e.dataset.p));UI.renderCur()});
  bind(r,'[data-rv]',e=>UI.go('review',{id:e.dataset.rv,from:'devices'}));
  bind(r,'#newp',()=>UI.openDesigner());
}});

// ================= DESAINER =================
let des=null,desStep=0,desName='';
UI.openDesigner=function(){const s=UI.S;if(s.dev){UI.toast('Masih ada proyek berjalan');return}
  des=L.defaultDesign();desStep=0;desName='Device '+(s.devices.length+1);UI.go('designer')};
reg('designer',{bars:false,render(r){
  const s=UI.S,c=L.calc(des,s),st=D.steps[desStep];
  const names={perf:'Kinerja',cam:'Kamera',disp:'Layar',bat:'Baterai',aud:'Audio',dsg:'Desain'};
  const att=Object.keys(names).map(k=>'<div class="att"><span>'+names[k]+'</span><div class="bar"><i style="width:'+c.a[k]+'%"></i></div><span>'+Math.round(c.a[k])+'</span></div>').join('');
  const stars=L.starsOf(c.overall,s.day,0);
  const groups=st.groups.map(g=>'<div style="margin-bottom:.7em"><div class="sm mut b" style="margin-bottom:.3em">'+g.nama.toUpperCase()+(g.single?'':' (boleh banyak)')+'</div><div class="row" style="flex-wrap:wrap">'+g.opts.map(o=>{
     const on=g.single?des[g.id]===o[0]:des.multi[g.id].includes(o[0]);const ok=L.optOK(s,o);
     return '<div class="opt'+(on?' on':'')+(ok?'':' lock')+'" data-o="'+o[0]+'" data-g="'+g.id+'">'+(ok?'':'<span class="lockic">🔒</span>')+o[1]+' <span class="xs mut">+$'+o[3]+'</span></div>'}).join('')+'</div></div>').join('');
  const side=[];if(st.id==='layar')side.push(img('spr/'+D.notchSprite[des.notch]+'.png'));if(st.id==='kamera')side.push(img('spr/'+D.kamSprite[des.lens]+'.png'));
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+'<div class="dim" style="background:rgba(5,10,35,.35)"></div>'+
   '<div style="position:absolute;left:.9em;top:.7em;width:34%;bottom:4.6em" class="col"><input class="txt" id="dn" maxlength="20" value="'+esc(desName)+'"><div class="row sm"><span class="mut">Biaya unit</span><b class="gold" style="font-size:1.3em">'+fmt(c.unit)+'</b><span class="grow"></span><span class="gold b">★ '+starsStr(stars)+'</span></div>'+
   '<div class="grow row" style="justify-content:center;align-items:center;min-height:0;position:relative;overflow:hidden;padding:.6em 0"><img id="ph" src="img/spr/'+D.colorSprite[des.color]+'.png" style="max-height:100%;height:100%;width:auto;max-width:60%;object-fit:contain;filter:drop-shadow(0 .5em .8em rgba(0,0,0,.6));animation:bob 4s ease-in-out infinite">'+(side.length?'<div id="dsgside" style="width:34%;margin-left:.3em;flex:none">'+side.join('')+'</div>':'')+'</div><div class="col" style="gap:.2em">'+att+'</div></div>'+
   '<div class="card scroll" style="position:absolute;left:36.5%;right:.9em;top:.7em;bottom:4.6em"><div class="title" style="margin-bottom:.4em">'+st.nama.toUpperCase()+'</div>'+groups+'</div>'+
   '<div style="position:absolute;left:0;right:0;bottom:0;height:4.2em;background:linear-gradient(0deg,rgba(8,14,44,.95),rgba(8,14,44,.7));display:flex;align-items:center;gap:.3em;padding:0 .7em"><div class="btn red sm" id="x">✕</div><div class="row grow scroll" style="overflow-x:auto;gap:.3em;justify-content:center">'+D.steps.map((x,i)=>'<div class="tab'+(i===desStep?' on':'')+'" data-st="'+i+'">'+img('icon/'+x.ikon+'.png')+(i===desStep?x.nama:'')+'</div>').join('')+'</div><div class="btn sm" id="v">✓</div></div>';
  const dn=$('#dn',r);dn.oninput=()=>{desName=dn.value};
  bind(r,'[data-st]',e=>{desStep=+e.dataset.st;UI.renderCur()});
  bind(r,'[data-o]',e=>{
    const f=L.findOpt(e.dataset.o),o=f.o,g=f.g;
    if(!L.optOK(s,o)){const rr=L.rInfo(o[4]);const err=L.canResearch(s,o[4]);
      if(err){UI.toast(err+(rr?' ('+rr[2]+')':''));UI.snd('err')}
      else UI.confirm('Riset <b>'+rr[2]+'</b> seharga '+L.fmtN(rr[3])+' RP?','RISET','BATAL',()=>{L.research(s,o[4]);UI.snd('ok');UI.renderCur()});return}
    if(g.single)des[g.id]=o[0];else{const a=des.multi[g.id],i=a.indexOf(o[0]);if(i>=0)a.splice(i,1);else a.push(o[0])}
    UI.renderCur()});
  bind(r,'#x',()=>UI.confirm('Batalkan desain ini?','YA','LANJUT DESAIN',()=>{UI.go('office')}));
  bind(r,'#v',()=>UI.finishDesign());
}});
UI.finishDesign=function(){
  const s=UI.S,c=L.calc(des,s);let price=c.fair;
  const m=UI.modal('<div style="min-width:22em;max-width:30em"><div class="title" style="margin-bottom:.4em">HARGA JUAL</div><div class="row sm"><span class="mut">Biaya unit</span><b>'+fmt(c.unit)+'</b><span class="grow"></span><span class="mut">Harga wajar</span><b class="gold">'+fmt(c.fair)+'</b></div>'+
   '<div class="c b" style="font-size:2em;margin:.2em 0" id="pv"></div><input type="range" id="pr" min="'+Math.round(c.unit*1.05)+'" max="'+Math.round(c.fair*2.2)+'" step="5" value="'+c.fair+'"><div class="c sm mut" id="pn" style="margin:.2em 0 .5em"></div>'+
   '<div class="row sm"><span class="mut">Biaya riset &amp; prototipe</span><b class="red">'+fmt(c.devCost)+'</b></div><div class="row" style="justify-content:flex-end;margin-top:.7em"><div class="btn red sm" id="c">KEMBALI</div><div class="btn sm" id="go">MULAI</div></div></div>');
  const pr=m.querySelector('#pr'),upd=()=>{price=+pr.value;m.querySelector('#pv').textContent=fmt(price);const f=price/c.fair;m.querySelector('#pn').textContent=f<.85?'Murah: laris, laba tipis':f>1.2?'Mahal: penjualan turun':'Harga wajar'};
  pr.oninput=upd;upd();
  m.querySelector('#c').onclick=()=>UI.closeModal(m);
  m.querySelector('#go').onclick=()=>{const e=L.startDev(s,desName,des,price);if(e){UI.toast(e);UI.snd('err');return}UI.closeModal(m);UI.snd('ok');UI.updateTop();UI.go('office');UI.toast('Proyek dimulai. Staf mulai bekerja.','ic_tab_fungsi');UI.save()};
};

// ================= ULASAN =================
reg('review',{bars:false,render(r,p){
  const s=UI.S,d=s.devices.find(x=>x.id===p.id);if(!d){UI.go('office');return}
  const user=u=>u.charCodeAt(0)*7%360;
  r.innerHTML='<div class="rvbg" style="position:absolute;inset:0"></div><div style="position:absolute;left:1em;top:.6em;font-size:1.4em;font-weight:900;color:#fff;text-shadow:0 .1em .2em rgba(0,0,0,.4)">'+esc(d.name)+' · ulasan</div>'+
   '<div class="grid" style="position:absolute;left:4%;right:4%;top:3.2em;bottom:4.2em;grid-template-columns:1fr 1fr;gap:.5em .9em;align-content:center">'+d.reviews.map((v,i)=>'<div class="rv" style="animation-delay:'+i*.18+'s"><div class="av" style="background:hsl('+user(v.user)+',55%,52%)">'+esc(v.user[0])+'</div><div class="un">'+esc(v.user)+'</div><div class="lk">♥ '+L.fmtN(v.likes)+'</div><div class="tx">'+esc(v.txt)+'</div>'+starRow(v.stars)+'</div>').join('')+'</div>'+
   '<div style="position:absolute;left:0;right:0;bottom:0;padding:.6em 1.2em;display:flex;align-items:center;gap:1em;background:linear-gradient(0deg,rgba(10,30,80,.85),rgba(10,30,80,0))"><div><div class="bigstars">★ '+starsStr(d.stars)+'<span class="sm" style="color:#fff"> / 10</span></div><div class="sm">Bug tersisa: '+d.bugs+' · Biaya unit '+fmt(d.unit)+' · Harga '+fmt(d.price)+'</div></div><div class="grow"></div><div class="btn" id="nx">'+(p.from==='devices'?'KEMBALI':'LANJUT')+'</div></div>';
  bind(r,'#nx',()=>{p.from==='devices'?UI.go('devices'):UI.go('office')});
  if(!p.from){setTimeout(()=>{if(UI.cur!=='review')return;if(d.stars>=6){UI.confetti(4);UI.snd('fan');UI.coins(innerWidth*.5,innerHeight*.5,8)}else UI.snd('pop')},500)}
}});

// ================= KEUANGAN =================
let finTab='tbl';
reg('finance',{bars:true,cls:'wb',render(r){
  const s=UI.S,c=s.fin.cur;const hist=s.fin.hist.slice(-9).reverse();
  const net=f=>f.rev-f.cogs-f.sal-f.rent-f.tax-f.rd+f.other;
  const row=(k,f)=>'<tr><td>'+k+'</td><td>'+fmt(f.rev)+'</td><td class="red">'+fmt(-f.cogs)+'</td><td class="red">'+fmt(-(f.sal+f.rent))+'</td><td class="red">'+fmt(-f.tax)+'</td><td class="red">'+fmt(-f.rd)+'</td><td class="'+(net(f)>=0?'green':'red')+'">'+fmt(net(f))+'</td></tr>';
  let main;
  if(finTab==='tbl')main='<div class="card grow scroll"><table><tr><th>Bulan</th><th>Pendapatan</th><th>Produksi</th><th>Gaji+Sewa</th><th>Pajak</th><th>R&amp;D</th><th>Bersih</th></tr>'+row('Bulan ini',Object.assign({},c))+hist.map(h=>row(h.key,h)).join('')+'</table>'+
   '<div class="b" style="margin:.7em 0 .2em">Per perangkat</div><table><tr><th>Ponsel</th><th>Unit</th><th>Pendapatan</th><th>Laba</th></tr>'+s.devices.map(d=>'<tr><td>'+esc(d.name)+'</td><td>'+L.fmtN(d.units)+'</td><td>'+fmt(d.rev)+'</td><td class="'+(d.profit>=0?'green':'red')+'">'+fmt(d.profit)+'</td></tr>').join('')+'</table></div>';
  else{const rows=s.fin.hist.slice(-12).map(h=>({k:h.key.slice(5)+'/'+h.key.slice(2,4),a:h.rev,b:net(h)}));
    main='<div class="card grow col" style="min-height:0"><div class="row sm"><span style="color:#1fb5c9">■</span> Pendapatan <span class="gold">■</span> Bersih <span class="red">■</span> Rugi <span class="grow"></span><span class="mut">12 bulan terakhir</span></div><div class="chartbox grow">'+UI.barChart(rows)+'</div></div>'}
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('KEUANGAN','<div class="row" style="margin-left:auto"><div class="chip'+(finTab==='tbl'?' on':'')+'" data-ft="tbl">TABEL</div><div class="chip'+(finTab==='gr'?' on':'')+'" data-ft="gr">GRAFIK</div></div>')+'<div class="body col" style="gap:.6em">'+
   '<div class="row" style="flex-wrap:wrap"><div class="card grow"><div class="xs mut">GAJI BULANAN</div><b class="red">'+fmt(L.salaryTotal(s))+'</b></div><div class="card grow"><div class="xs mut">SEWA KANTOR</div><b class="red">'+fmt(D.office[s.office-1].sewa)+'</b></div><div class="card grow"><div class="xs mut">TOTAL TERJUAL</div><b>'+L.fmtN(s.sold)+' unit</b></div><div class="card grow"><div class="xs mut">UANG</div><b class="gold">'+fmt(s.money)+'</b></div></div>'+main+'</div>';
  bind(r,'[data-ft]',e=>{finTab=e.dataset.ft;UI.renderCur()});
}});

// ================= PASAR =================
reg('market',{bars:true,cls:'wb',render(r){
  const s=UI.S,m=L.market(s);
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('PASAR PONSEL','<div class="tag" style="margin-left:auto">Ekspektasi pasar: skor '+Math.round(L.expect(s.day))+'</div>')+'<div class="body"><div class="card scroll" style="height:100%"><table><tr><th>#</th><th>Ponsel</th><th>Skor</th><th>Unit / bulan</th></tr>'+
   m.map((x,i)=>'<tr style="'+(x.mine?'background:rgba(255,179,71,.22);font-weight:900':'')+'"><td>'+(i+1)+'</td><td>'+esc(x.name)+(x.mine?' ★':'')+'</td><td>'+x.score+'</td><td>'+L.fmtN(x.units)+'</td></tr>').join('')+'</table></div></div>';
}});

// ================= INFO (pangsa) =================
reg('info',{bars:true,cls:'wb',render(r){
  const s=UI.S,sh=L.share(s),deg=Math.round(sh*360);
  const avg=s.devices.length?s.devices.reduce((a,d)=>a+d.stars,0)/s.devices.length:0;
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('INFORMASI PERUSAHAAN')+'<div class="body row" style="align-items:center;gap:1.5em"><div class="col" style="align-items:center"><div class="pie" style="background:conic-gradient(#ffb347 0 '+deg+'deg,#1fb5c9 '+deg+'deg 360deg)"></div><div class="sm" style="margin-top:.4em"><span class="gold">■</span> Kamu '+(sh*100).toFixed(1)+'% &nbsp; <span class="teal">■</span> Pesaing</div></div>'+
   '<div class="card grow"><div class="row"><div class="grow">Penggemar</div><b>'+L.fmtN(s.fans)+'</b></div><div class="row"><div class="grow">Total terjual</div><b>'+L.fmtN(s.sold)+'</b></div><div class="row"><div class="grow">Ponsel dirilis</div><b>'+s.devices.length+'</b></div><div class="row"><div class="grow">Rata-rata bintang</div><b class="gold">'+starsStr(avg)+'</b></div><div class="row"><div class="grow">Riset selesai</div><b>'+L.researchedCount(s)+'/'+D.research.length+'</b></div><div class="row"><div class="grow">Hari berjalan</div><b>'+s.day+'</b></div><div class="row"><div class="grow">Tren warna</div><b style="color:'+colorCss[s.trend]+';text-shadow:0 0 .3em #fff">'+(s.trend.replace('c_',''))+'</b></div><div class="row" style="margin-top:.6em"><div class="btn sm" id="set">PENGATURAN</div><div class="btn sm red" id="sv">SIMPAN</div></div></div></div>';
  bind(r,'#set',()=>UI.settings());bind(r,'#sv',()=>{UI.save();UI.toast('Tersimpan')});
}});

// ================= KONTRAK =================
reg('contracts',{bars:true,cls:'wb',render(r){
  const s=UI.S;
  const card=(c,act)=>'<div class="card"><div class="b">'+esc(c.client)+'</div><div class="sm">Skor ponsel ≥ <b class="teal">'+c.minScore+'</b> · '+L.fmtN(c.qty)+' unit · '+fmt(c.pay)+'/unit</div><div class="sm mut">'+(act?'Tenggat hari ke-'+c.due+' (sisa '+Math.max(0,c.due-s.day)+' hari)':'Waktu '+c.days+' hari')+'</div>'+(act?'<div class="xs mut">Terkirim otomatis saat ponsel yang memenuhi syarat dirilis.</div>':'<div class="btn sm" style="margin-top:.3em" data-k="'+c.id+'">TERIMA</div>')+'</div>';
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('KONTRAK')+'<div class="body row" style="gap:1em;align-items:stretch"><div class="grow col scroll"><div class="b">KONTRAK BARU</div>'+s.contracts.map(c=>card(c,false)).join('')+'</div><div class="grow col scroll"><div class="b">KONTRAK SAYA ('+s.active.length+'/2)</div>'+(s.active.length?s.active.map(c=>card(c,true)).join(''):'<div class="mut">Belum ada kontrak aktif.</div>')+'</div></div>';
  bind(r,'[data-k]',e=>{const er=L.acceptContract(s,e.dataset.k);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('ok');UI.renderCur()}});
}});

// ================= BERITA =================
reg('news',{bars:true,cls:'wb',render(r){
  const s=UI.S;
  r.innerHTML=img('bg/bg_berita.jpg','bgimg')+'<div class="dim"></div>'+head('BERITA &amp; CATATAN')+'<div class="body"><div class="card scroll" style="height:100%">'+s.log.map(l=>'<div class="row" style="padding:.25em 0;border-bottom:.08em solid rgba(255,255,255,.1)"><span class="teal xs" style="min-width:5.5em">'+L.dateStr(l.d)+'</span><span>'+esc(l.t)+'</span></div>').join('')+'</div></div>';
}});

// ================= TOKO =================
reg('shop',{bars:true,cls:'wb',render(r){
  const s=UI.S;
  r.innerHTML=img('bg/bg_resume.jpg','bgimg')+'<div class="dim" style="background:rgba(30,15,5,.3)"></div>'+head('TOKO')+'<div class="body scroll"><div class="b" style="margin-bottom:.3em">PERABOT KANTOR</div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(11em,1fr))">'+
   D.shop.map(i=>'<div class="card c'+(s.items[i.id]?' sel':'')+'"><img src="img/spr/'+i.id+'.png" style="height:5em;object-fit:contain"><div class="b">'+i.nama+'</div><div class="xs mut">'+i.efek+'</div>'+(s.items[i.id]?'<div class="green b sm">✔ DIMILIKI</div>':'<div class="btn sm'+(s.money<i.harga?' off':'')+'" data-b="'+i.id+'">'+fmt(i.harga)+'</div>')+'</div>').join('')+'</div>'+
   '<div class="b" style="margin:.7em 0 .3em">POIN RISET</div><div class="row">'+[[100,25000],[500,110000],[2000,400000]].map(p=>'<div class="card c grow">'+img('icon/ic_poin.png').replace('<img','<img style="width:2.4em;height:2.4em"')+'<div class="b">'+L.fmtN(p[0])+' RP</div><div class="btn sm'+(s.money<p[1]?' off':'')+'" data-rp="'+p[0]+'|'+p[1]+'">'+fmt(p[1])+'</div></div>').join('')+'</div></div>';
  bind(r,'[data-b]',e=>{const er=L.buyItem(s,e.dataset.b);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('coin');UI.updateTop();UI.renderCur()}});
  bind(r,'[data-rp]',e=>{const [a,b]=e.dataset.rp.split('|').map(Number);const er=L.buyRp(s,a,b);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('coin');UI.updateTop();UI.renderCur()}});
}});

// ================= RENOVASI =================
reg('reno',{bars:true,cls:'wb',render(r){
  const s=UI.S,cur=D.office[s.office-1],nx=D.office[s.office];
  const box=(o,lv)=>'<div class="card grow col" style="align-items:center;min-height:0"><div class="b">'+o.nama+'</div><img src="img/bg/bg_kantor_'+lv+'.jpg" style="width:100%;flex:1;min-height:0;object-fit:cover;border-radius:.6em"><div class="sm">Kapasitas staf <b>'+o.cap+'</b> · Sewa '+fmt(o.sewa)+' · Kecepatan x'+o.bonus+'</div></div>';
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('PEMBARUAN KANTOR')+'<div class="body col"><div class="row grow" style="align-items:stretch;min-height:0">'+box(cur,s.office)+(nx?'<div class="b" style="align-self:center;font-size:2em">›</div>'+box(nx,s.office+1):'')+'</div>'+(nx?'<div class="c" style="margin-top:.5em"><div class="btn orange'+(s.money<nx.biaya?' off':'')+'" id="up">NAIK KE '+nx.nama.toUpperCase()+' · '+fmt(nx.biaya)+'</div></div>':'<div class="c gold b" style="margin-top:.5em">Kantor sudah level maksimum!</div>')+'</div>';
  bind(r,'#up',()=>{const er=L.upgradeOffice(s);if(er){UI.toast(er);UI.snd('err')}else{UI.snd('fan');UI.confetti(3);UI.updateTop();UI.renderCur()}});
}});

// ================= PRESTASI =================
reg('ach',{bars:true,cls:'wb',render(r){
  const s=UI.S;
  r.innerHTML=img('bg/bg_riset.jpg','bgimg')+head('PRESTASI')+'<div class="body scroll"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(14em,1fr))">'+D.ach.map(a=>{const d=s.ach[a[0]];return '<div class="card row'+(d?' sel':' lock')+'">'+img('icon/'+(d?'ic_piala':'ic_bintang')+'.png').replace('<img','<img style="width:2.6em;height:2.6em"')+'<div class="grow"><div class="b">'+a[1]+'</div><div class="xs mut">'+a[2]+'</div></div><div class="sm gold">+'+a[3]+'</div></div>'}).join('')+'</div></div>';
}});
})(window);
