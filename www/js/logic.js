// Logika game Device (murni, tanpa DOM, bisa dites di Node)
(function(G){
const D=G.DATA, L={};
const rnd=()=>Math.random(), ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)), pick=a=>a[Math.floor(rnd()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
L.START=Date.UTC(2016,0,10);
L.dateOf=d=>new Date(L.START+d*864e5);
L.dateStr=d=>{const x=L.dateOf(d);return String(x.getUTCDate()).padStart(2,'0')+'.'+String(x.getUTCMonth()+1).padStart(2,'0')+'.'+x.getUTCFullYear()};
L.year=d=>L.dateOf(d).getUTCFullYear();
L.fmt=n=>{n=Math.round(n);const s=Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');return (n<0?'-':'')+'$'+s};
L.fmtN=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');

// ---------- state ----------
L.newGame=function(company){
  const s={v:1,company:company||'Perusahaanku',day:0,money:3000000,rp:400,fans:500,office:1,
    staff:[],cands:[],researched:{},devices:[],dev:null,contracts:[],active:[],items:{},ach:{},
    log:[],fx:[],fin:{cur:{rev:0,cogs:0,sal:0,tax:0,rent:0,rd:0,other:0},hist:[]},mods:[],trend:'c_hitam',
    nextNews:20,seq:1,units:0,lowMonths:0,over:false,sold:0,tutorial:false};
  for(const r of D.research)s.researched[r[0]]=false;
  L.refreshCands(s);L.refreshContracts(s);
  L.addLog(s,'Selamat datang di '+s.company+'. Riset, rekrut, lalu rancang ponsel pertamamu.');
  return s;
};
L.addLog=(s,t)=>{s.log.unshift({d:s.day,t});if(s.log.length>60)s.log.length=60};
L.fx=(s,type,v,extra)=>{s.fx.push(Object.assign({type,v},extra||{}));if(s.fx.length>40)s.fx.shift()};

// ---------- staf ----------
const FEM=new Set(['Sari Wulandari','Aylin Demir','Lucía Torres','Priya Nair','Hana Park','Amara Okoye','Elena Rossi','Chloé Martin','Mei Lin','Dewi Anjani']);
const ROLES=['designer','programmer','engineer'];
L.ROLES=ROLES;L.ROLE_NAME={designer:'Desainer',programmer:'Programmer',engineer:'Teknisi'};
L.capacity=s=>D.office[s.office-1].cap;
L.roleCap=s=>Math.ceil(L.capacity(s)/3);
L.count=(s,r)=>s.staff.filter(x=>x.role===r).length;
L.makeCand=function(s,role){
  const n=pick(D.nama),age=ri(21,48),exp=Math.max(0,Math.min(age-20,ri(0,age-20)));
  const lvl=Math.min(95,Math.round(24+exp*2.3+ri(0,26)+s.office*3));
  return {id:'c'+(s.seq++),name:n[0],country:n[1],flag:n[2],age,exp,skill:lvl,role,salary:Math.round(lvl*lvl*1.9/10)*10+400,photo:FEM.has(n[0])?pick([0,2,5]):pick([1,3,4])};
};
L.refreshCands=function(s){s.cands=[];for(const r of ROLES)for(let i=0;i<3;i++)s.cands.push(L.makeCand(s,r))};
L.hire=function(s,id){
  const i=s.cands.findIndex(c=>c.id===id);if(i<0)return 'Kandidat tidak ada';
  const c=s.cands[i];
  if(s.staff.length>=L.capacity(s))return 'Kantor penuh. Renovasi dulu.';
  if(L.count(s,c.role)>=L.roleCap(s))return 'Slot '+L.ROLE_NAME[c.role]+' penuh.';
  s.staff.push(c);s.cands.splice(i,1);L.addLog(s,c.name+' bergabung sebagai '+L.ROLE_NAME[c.role]+'.');L.checkAch(s);return null;
};
L.fire=function(s,id){const i=s.staff.findIndex(c=>c.id===id);if(i<0)return;L.addLog(s,s.staff[i].name+' keluar dari perusahaan.');s.staff.splice(i,1)};
L.shopBonus=(s,k)=>D.shop.reduce((a,it)=>a+(s.items[it.id]?(it[k]||0):0),0);
L.speedMul=s=>D.office[s.office-1].bonus*(1+L.shopBonus(s,'bonus'));
const FOUNDER={designer:30,programmer:30,engineer:25};
L.power=(s,role)=>(FOUNDER[role]+s.staff.filter(x=>x.role===role).reduce((a,x)=>a+x.skill,0))/50*L.speedMul(s);
L.salaryTotal=s=>s.staff.reduce((a,x)=>a+x.salary,0);

// ---------- riset ----------
L.rInfo=id=>D.research.find(r=>r[0]===id);
L.canResearch=function(s,id){const r=L.rInfo(id);if(!r||s.researched[id])return 'Sudah diriset';if(r[4]&&!s.researched[r[4]])return 'Butuh: '+L.rInfo(r[4])[2];if(s.rp<r[3])return 'Poin riset kurang';return null};
L.research=function(s,id){const e=L.canResearch(s,id);if(e)return e;const r=L.rInfo(id);s.rp-=r[3];s.researched[id]=true;L.addLog(s,'Riset selesai: '+r[2]);L.checkAch(s);return null};
L.researchedCount=s=>Object.values(s.researched).filter(Boolean).length;
L.optOK=(s,o)=>!o[4]||s.researched[o[4]];

// ---------- desain ----------
L.findOpt=id=>{for(const st of D.steps)for(const g of st.groups)for(const o of g.opts)if(o[0]===id)return {o,g,st};return null};
L.defaultDesign=()=>{const d={};for(const k in D.defaults)d[k]=D.defaults[k];d.multi={camx:[],deco:[],feat:[],audx:[],chx:[]};d.defaults=undefined;delete d.defaults;return d};
L.selOpts=function(des){const out=[];for(const st of D.steps)for(const g of st.groups){if(g.single){const o=g.opts.find(x=>x[0]===des[g.id]);if(o)out.push(o)}else for(const id of (des.multi[g.id]||[])){const o=g.opts.find(x=>x[0]===id);if(o)out.push(o)}}return out};
L.calc=function(des,s){
  const a={perf:0,cam:0,disp:0,bat:0,aud:0,dsg:0};let cost=0;
  for(const o of L.selOpts(des)){cost+=o[3];for(const k in o[5])a[k]=(a[k]||0)+o[5][k]}
  for(const k in a)a[k]=clamp(a[k],0,100);
  if(s&&des.color===s.trend)a.dsg=clamp(a.dsg+5,0,100);
  const overall=.22*a.perf+.2*a.cam+.16*a.disp+.14*a.bat+.1*a.aud+.18*a.dsg;
  const mul=s?L.costMul(s):1;
  const unit=Math.round(cost*mul);
  return {a,overall,unit,complexity:Math.max(8,Math.round(cost/4)),fair:Math.round(unit*1.35+overall*4.5),
    devCost:Math.round(120000+unit*1400)};
};
L.expect=d=>38+(d/365)*9;
L.starsOf=(overall,day,bugs)=>clamp(5+(overall-L.expect(day))/8.5-Math.min(2.5,(bugs||0)/150),.5,10);
L.costMul=s=>s.mods.filter(m=>m.costMul&&m.until>s.day).reduce((a,m)=>a*m.costMul,1);
L.saleMul=s=>s.mods.filter(m=>m.saleMul&&m.until>s.day).reduce((a,m)=>a*m.saleMul,1)*(1+L.shopBonus(s,'bonusSale'));
L.taxMul=s=>s.mods.filter(m=>m.taxMul&&m.until>s.day).reduce((a,m)=>a*m.taxMul,1);

// ---------- pengembangan ----------
L.startDev=function(s,name,des,price){
  if(s.dev)return 'Masih ada proyek berjalan.';
  if(!name||!name.trim())return 'Beri nama ponselnya.';
  const c=L.calc(des,s);
  if(s.money<c.devCost)return 'Dana kurang untuk memulai ('+L.fmt(c.devCost)+').';
  s.money-=c.devCost;s.fin.cur.rd+=c.devCost;
  s.dev={name:name.trim(),design:JSON.parse(JSON.stringify(des)),price:price||c.fair,phase:'desain',pD:0,pP:0,bugs0:20+c.complexity*3,bugs:20+c.complexity*3,wD:30+c.complexity*.5,wP:40+c.complexity*.8,start:s.day};
  L.addLog(s,'Mulai mengembangkan '+s.dev.name+'.');return null;
};
L.devStep=function(s){
  const d=s.dev;if(!d)return;
  if(d.phase==='desain'){
    d.pD=Math.min(100,d.pD+L.power(s,'designer')/d.wD*100);
    if(d.pD>=100){d.phase='dev';L.addLog(s,'Desain '+d.name+' selesai. Masuk pengembangan.');L.fx(s,'phase',1)}
  }else{
    const pw=L.power(s,'programmer'),en=L.power(s,'engineer');
    d.pP=Math.min(100,d.pP+(pw*.6+en*.9)/d.wP*100);
    d.bugs=Math.max(0,d.bugs-pw*2.4*(1+rnd()*.3)+(rnd()<.35?ri(0,3):0));
    if(d.bugs>d.bugs0)d.bugs=d.bugs0;
    if(d.pP>=100)L.release(s);
  }
};
L.release=function(s){
  const d=s.dev,des=d.design,c=L.calc(des,s);
  const stars=L.starsOf(c.overall,s.day,Math.round(d.bugs));
  const dev={id:'d'+(s.seq++),name:d.name,design:des,attr:c.a,overall:c.overall,stars,unit:c.unit,fair:c.fair,price:d.price,day:s.day,units:0,rev:0,profit:0,active:true,bugs:Math.round(d.bugs),reviews:L.makeReviews(c.a,stars)};
  s.devices.push(dev);s.dev=null;
  L.fx(s,'release',dev.id);L.addLog(s,d.name+' dirilis dengan '+stars.toFixed(1)+' bintang.');
  const hype=Math.round(stars*stars*14);s.fans+=hype;
  L.deliverContract(s,dev);L.checkAch(s);return dev;
};
L.REV={
 perf:['Prosesornya lambat, aplikasi sering tersendat.','Kecepatan prosesor kurang untuk harganya.'],
 cam:['Kualitas kamera mengecewakan di tempat gelap.','Kamera terlalu biasa untuk era ini.'],
 disp:['Layarnya kusam dan kurang tajam.','Layar terlihat ketinggalan zaman.'],
 bat:['Baterai cepat habis sebelum sore.','Pengisian daya terlalu lama.'],
 aud:['Suara speaker kecil dan pecah.','Audio terdengar tipis.'],
 dsg:['Desainnya biasa saja, tidak menarik.','Bodinya terasa murahan.']};
L.GOOD={
 perf:['Performa kencang, game berjalan mulus.','Prosesornya responsif sekali.'],
 cam:['Hasil foto tajam dan warnanya natural.','Kamera malamnya juara.'],
 disp:['Layarnya cerah dan sangat tajam.','Warna layar memanjakan mata.'],
 bat:['Baterai awet seharian penuh.','Cas cepatnya sangat membantu.'],
 aud:['Suaranya jernih dan lantang.','Audio stereo terasa lega.'],
 dsg:['Desainnya elegan dan nyaman digenggam.','Bodinya terasa premium.']};
L.makeReviews=function(a,stars){
  const keys=Object.keys(a).sort((x,y)=>a[x]-a[y]);const out=[];
  const users=['Dimas','Alya','Reza','Putri','Kevin','Nadia','Bagas','Citra'];
  for(let i=0;i<4;i++){
    const good=i>=2||stars>=7?rnd()<stars/10:rnd()<stars/14;
    const k=good?keys[5-i%3]:keys[i%3];
    const txt=pick((good?L.GOOD:L.REV)[k]);
    out.push({user:pick(users)+(ri(1,99)),stars:clamp(Math.round(stars+(good?1:-1)*rnd()*2+rnd()-.5),1,10),txt,likes:ri(40,2400)});
  }return out;
};

// ---------- penjualan ----------
L.fanFactor=s=>1+s.fans/20000;
L.demand=function(s,dev){
  const t=s.day-dev.day;if(t>320)return 0;
  const market=900*(1+(s.day/365)*.25);
  const q=Math.pow(dev.stars/10,2.2)*1.6;
  const pf=clamp(Math.pow(dev.fair/Math.max(1,dev.price),1.4),.05,2.5);
  const life=Math.min(1,(t+1)/20)*Math.exp(-t/120);
  const tr=dev.design.color===s.trend?1.06:1;
  return market*q*pf*L.fanFactor(s)*life*L.saleMul(s)*tr;
};
L.daySales=function(s){
  for(const dev of s.devices){
    if(!dev.active)continue;
    if(s.day-dev.day>320){dev.active=false;continue}
    const u=Math.max(0,L.demand(s,dev)*(.92+rnd()*.16));
    const rev=u*dev.price,cogs=u*dev.unit*L.costMulBase(s,dev);
    dev.units+=u;dev.rev+=rev;dev.profit+=rev-cogs;s.units+=u;s.sold+=u;
    s.money+=rev-cogs;s.fin.cur.rev+=rev;s.fin.cur.cogs+=cogs;
    s.fans+=u*(dev.stars>=5?.03:-.01)*(dev.stars/10);
    dev.dayUnits=u;dev.dayRev=rev;
    if(!dev.hist){dev.hist=[];dev.rhist=[]}
    dev.hist.push(Math.round(u));dev.rhist.push(Math.round(rev));if(dev.hist.length>330){dev.hist.shift();dev.rhist.shift()}
  }
  if(s.fans<0)s.fans=0;
};
L.costMulBase=()=>1; // biaya unit sudah termasuk pengali saat desain dibuat
L.setPrice=function(s,id,p){const d=s.devices.find(x=>x.id===id);if(d)d.price=Math.max(10,Math.round(p))};

// ---------- bulanan ----------
L.isMonthStart=d=>L.dateOf(d).getUTCDate()===1;
L.monthly=function(s){
  const o=D.office[s.office-1],sal=L.salaryTotal(s),rent=o.sewa;
  const f=s.fin.cur,profit=f.rev-f.cogs;
  const tax=Math.round(Math.max(0,profit)*.12*L.taxMul(s));
  s.money-=sal+rent+tax;f.sal=sal;f.rent=rent;f.tax=tax;
  const x=L.dateOf(s.day-1);f.key=x.getUTCFullYear()+'-'+String(x.getUTCMonth()+1).padStart(2,'0');f.y=x.getUTCFullYear();
  s.fin.hist.push(f);if(s.fin.hist.length>60)s.fin.hist.shift();
  s.fin.cur={rev:0,cogs:0,sal:0,tax:0,rent:0,rd:0,other:0};
  L.fx(s,'bill',-(sal+rent+tax),{sal,rent,tax});
  L.addLog(s,'Pajak dan gaji bulan ini: '+L.fmt(sal+rent+tax)+'.');
  L.refreshCands(s);
  if(s.money<-300000){s.lowMonths++;if(s.lowMonths>=2)s.over=true}else s.lowMonths=0;
  for(const c of s.contracts)c.left=Math.max(0,(c.left||0));
};
// ---------- kontrak ----------
const CLIENTS=['Mitra Telko','Bank Nusa','Toko Kita','Grup Sinar','Operator Garuda','Retail Jaya','Kampus Digital','Armada Logistik'];
L.refreshContracts=function(s){
  s.contracts=[];
  for(let i=0;i<3;i++){const minScore=clamp(Math.round(L.expect(s.day)+ri(-6,16)),20,90);
    s.contracts.push({id:'k'+(s.seq++),client:pick(CLIENTS),minScore,qty:ri(4,30)*100,pay:Math.round(minScore*3.6+60),days:ri(90,200),taken:false})}
};
L.acceptContract=function(s,id){
  const c=s.contracts.find(x=>x.id===id);if(!c)return 'Tidak ada';
  if(s.active.length>=2)return 'Maksimal 2 kontrak aktif.';
  s.contracts.splice(s.contracts.indexOf(c),1);c.due=s.day+c.days;s.active.push(c);L.addLog(s,'Kontrak diterima: '+c.client+'.');return null;
};
L.deliverContract=function(s,dev){
  for(const c of s.active.slice()){
    if(dev.overall>=c.minScore&&dev.unit<=c.pay*.85){
      const net=c.qty*(c.pay-dev.unit);s.money+=net;s.fin.cur.other+=net;s.active.splice(s.active.indexOf(c),1);
      L.fx(s,'contract',net);L.addLog(s,'Kontrak '+c.client+' selesai. Untung '+L.fmt(net)+'.');break;
    }
  }
};
// ---------- kantor & toko ----------
L.upgradeOffice=function(s){
  if(s.office>=5)return 'Sudah level maksimum.';const n=D.office[s.office];
  if(s.money<n.biaya)return 'Dana kurang.';s.money-=n.biaya;s.office++;s.fin.cur.other-=n.biaya;L.addLog(s,'Kantor naik ke '+n.nama+'.');L.checkAch(s);return null;
};
L.buyItem=function(s,id){const it=D.shop.find(x=>x.id===id);if(!it)return 'Tidak ada';if(s.items[id])return 'Sudah dimiliki';if(s.money<it.harga)return 'Dana kurang.';s.money-=it.harga;s.items[id]=true;return null};
L.buyRp=function(s,rp,price){if(s.money<price)return 'Dana kurang.';s.money-=price;s.rp+=rp;return null};
L.rpMul=s=>(1+L.shopBonus(s,'bonusRp'))*L.speedMul(s);
// ---------- pasar ----------
L.market=function(s){
  const y=s.day/365,list=[];
  D.rivalPhones.forEach((n,i)=>{const sc=L.expect(s.day)+[8,2,-3,10,-8,0][i];list.push({name:n,score:Math.round(sc),units:Math.round(9000*(1+y*.2)*[1.3,1.1,.9,.8,.7,.6][i]),mine:false})});
  for(const d of s.devices)if(d.active)list.push({name:d.name,score:Math.round(d.overall),units:Math.round((d.dayUnits||0)*30),mine:true});
  list.sort((a,b)=>b.units-a.units);return list;
};
L.share=function(s){const m=L.market(s);const me=m.filter(x=>x.mine).reduce((a,x)=>a+x.units,0),oth=m.filter(x=>!x.mine).reduce((a,x)=>a+x.units,0);return me/Math.max(1,me+oth*1.6)};
// ---------- berita ----------
L.news=function(s){
  const n=pick(D.news),e=n[2];
  if(e.days)s.mods.push({costMul:e.costMul,saleMul:e.saleMul,taxMul:e.taxMul,until:s.day+e.days});
  if(e.fans)s.fans+=e.fans;if(e.rp)s.rp+=e.rp;if(e.money)s.money+=e.money;
  if(e.trend)s.trend=pick(Object.keys(D.colorSprite));
  s.mods=s.mods.filter(m=>m.until>s.day);
  L.fx(s,'news',0,{title:n[0],text:n[1]});L.addLog(s,n[0]+'.');
};
// ---------- prestasi ----------
L.achDone=(s,id)=>{
  switch(id){case'first':return s.devices.length>0;case'u1k':return s.sold>=1000;case'u100k':return s.sold>=1e5;case'm10':return s.money>=1e7;case'm100':return s.money>=1e8;
  case'st5':return s.staff.length>=5;case'st15':return s.staff.length>=15;case'lv3':return s.office>=3;case'lv5':return s.office>=5;
  case'star8':return s.devices.some(d=>d.stars>=8);case'r20':return L.researchedCount(s)>=20;case'fan50':return s.fans>=5e4;case'year2':return s.day>=730}
  return false};
L.checkAch=function(s){for(const a of D.ach)if(!s.ach[a[0]]&&L.achDone(s,a[0])){s.ach[a[0]]=true;s.rp+=a[3];L.fx(s,'ach',a[3],{name:a[1]});L.addLog(s,'Prestasi: '+a[1]+' (+'+a[3]+' RP).')}};
// ---------- tick harian ----------
L.tick=function(s){
  if(s.over)return;
  s.day++;
  const rpGain=(.4+s.staff.reduce((a,x)=>a+x.skill,0)/60)*L.rpMul(s);
  s.rpAcc=(s.rpAcc||0)+rpGain;const whole=Math.floor(s.rpAcc);
  if(whole>0){s.rp+=whole;s.rpAcc-=whole;L.fx(s,'rp',whole)}
  L.devStep(s);L.daySales(s);
  if(L.isMonthStart(s.day)){L.monthly(s);if(s.day%90<31)L.refreshContracts(s)}
  if(s.day>=s.nextNews){L.news(s);s.nextNews=s.day+ri(25,45)}
  for(const c of s.active.slice())if(s.day>c.due){s.active.splice(s.active.indexOf(c),1);L.addLog(s,'Kontrak '+c.client+' kedaluwarsa.')}
  if(s.day%15===0)L.checkAch(s);
  if(s.over)L.fx(s,'over',0);
};
L.save=s=>JSON.stringify(s);
L.load=str=>{try{const s=JSON.parse(str);if(!s||s.v!==1)return null;s.fx=[];return s}catch(e){return null}};
G.LOGIC=L;if(typeof module!=='undefined')module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
