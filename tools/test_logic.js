const path=require('path');const root=path.join(__dirname,'..','www','js');
require(path.join(root,'data.js'));const L=require(path.join(root,'logic.js'));const D=globalThis.DATA;
const ok=(c,m)=>{if(!c){console.error('GAGAL:',m);process.exit(1)}};
// 1. data konsisten
const rids=new Set(D.research.map(r=>r[0]));
for(const r of D.research){if(r[4])ok(rids.has(r[4]),'syarat riset hilang '+r[0])}
for(const st of D.steps)for(const g of st.groups)for(const o of g.opts)if(o[4])ok(rids.has(o[4]),'opsi '+o[0]+' pakai riset tak ada '+o[4]);
const ids=[];for(const st of D.steps)for(const g of st.groups)for(const o of g.opts)ids.push(o[0]);ok(new Set(ids).size===ids.length,'id opsi ganda');
// 2. desain default valid
let s=L.newGame('Uji');const des=L.defaultDesign();
for(const k in D.defaults)ok(L.findOpt(des[k]),'default hilang '+k);
for(const k in D.defaults){const f=L.findOpt(des[k]);ok(L.optOK(s,f.o),'default terkunci '+des[k])}
const c0=L.calc(des,s);ok(c0.overall>5&&c0.overall<40,'overall default '+c0.overall);
console.log('default overall',c0.overall.toFixed(1),'unit',c0.unit,'fair',c0.fair,'devCost',c0.devCost);
// 3. riset + desain lebih baik
s.rp=1000;for(const id of ['disp_amoled','cam2','cpu2','bat4','mp48'])ok(!L.research(s,id),'riset '+id);
const d2=L.defaultDesign();Object.assign(d2,{panel:'p_amo',lens:'l2',cpu:'u2',bat:'bt4',mp:'m48'});
const c2=L.calc(d2,s);ok(c2.overall>c0.overall+8,'upgrade naik');console.log('upgrade overall',c2.overall.toFixed(1),'stars',L.starsOf(c2.overall,0,0).toFixed(1));
// 4. staf
const cand=s.cands.find(c=>c.role==='designer');ok(!L.hire(s,cand.id),'hire');ok(s.staff.length===1,'staf 1');
for(let i=0;i<10;i++){const c=s.cands[0];if(!c)break;L.hire(s,c.id)}
ok(s.staff.length<=L.capacity(s),'kapasitas');
// 5. pengembangan penuh
ok(!L.startDev(s,'Uji Satu',d2),'startDev');ok(L.startDev(s,'X',d2)!==null,'dua proyek ditolak');
let guard=0;while(s.dev&&guard++<600)L.tick(s);ok(!s.dev,'rilis selesai');ok(s.devices.length===1,'ada 1 perangkat');
const dev=s.devices[0];console.log('rilis hari',dev.day,'bintang',dev.stars.toFixed(1),'bug',dev.bugs);
// 6. penjualan & bulanan 1 tahun
const m0=s.money;for(let i=0;i<360;i++)L.tick(s);
console.log('unit',Math.round(dev.units),'rev',L.fmt(dev.rev),'uang',L.fmt(s.money),'riset selesai',L.researchedCount(s),'fans',Math.round(s.fans));
ok(dev.units>1000,'terjual > 1000');ok(s.fin.hist.length>=10,'riwayat bulanan');ok(Number.isFinite(s.money),'uang finit');
ok(s.log.length>3,'log');
// 7. kontrak, kantor, toko, save/load
ok(s.contracts.length>0,'kontrak');s.money=1e8;ok(!L.upgradeOffice(s),'naik kantor');ok(s.office===2,'level 2');
ok(!L.buyItem(s,'mesin_kopi'),'beli');ok(L.buyItem(s,'mesin_kopi'),'beli ganda ditolak');
const s2=L.load(L.save(s));ok(s2&&s2.devices.length===1&&s2.office===2,'save/load');
// 8. simulasi 4 tahun tanpa kebiasaan: tidak ada NaN
s=L.newGame('Sim');s.money=5e7;for(let i=0;i<1460;i++)L.tick(s);ok(Number.isFinite(s.money)&&Number.isFinite(s.rp),'4 tahun finit');
console.log('SEMUA TES OK');
