// Data katalog game Device (semua nama fiktif/orisinal)
(function(G){
const D={};
// ---------- RISET: id, kategori, nama, biaya RP, syarat ----------
D.research=[
 // Layar
 ['disp_amoled','layar','Layar AMOLED',120],['disp_mini','layar','Layar MiniLED',420,'disp_amoled'],['disp_micro','layar','Layar MicroLED',1400,'disp_mini'],
 ['hz90','layar','Refresh 90 Hz',90],['hz120','layar','Refresh 120 Hz',300,'hz90'],['hz144','layar','Refresh 144 Hz',900,'hz120'],
 // Kamera
 ['cam2','kamera','Kamera ganda',70],['cam3','kamera','Kamera tiga',260,'cam2'],['cam4','kamera','Kamera empat',780,'cam3'],
 ['mp48','kamera','Sensor 48 MP',110],['mp64','kamera','Sensor 64 MP',240,'mp48'],['mp108','kamera','Sensor 108 MP',650,'mp64'],['mp200','kamera','Sensor 200 MP',1500,'mp108'],
 ['ois','kamera','Stabilisasi optik',200],['night','kamera','Mode malam',160],['v4k','kamera','Video 4K',230],
 // CPU & memori
 ['cpu2','cpu','Prosesor Seri 2',60],['cpu3','cpu','Prosesor Seri 3',200,'cpu2'],['cpu4','cpu','Prosesor Seri 4',520,'cpu3'],['cpu5','cpu','Prosesor Seri 5',1100,'cpu4'],['cpu6','cpu','Prosesor Seri 6',2300,'cpu5'],
 ['ram6','cpu','RAM 6 GB',80],['ram8','cpu','RAM 8 GB',220,'ram6'],['ram12','cpu','RAM 12 GB',620,'ram8'],['ram16','cpu','RAM 16 GB',1300,'ram12'],
 ['st128','cpu','Memori 128 GB',60],['st256','cpu','Memori 256 GB',240,'st128'],['st512','cpu','Memori 512 GB',700,'st256'],
 // Baterai
 ['bat4','baterai','Baterai 4000 mAh',50],['bat5','baterai','Baterai 5000 mAh',180,'bat4'],['bat6','baterai','Baterai 6000 mAh',520,'bat5'],['bat7','baterai','Baterai 7000 mAh',1200,'bat6'],
 ['fc33','baterai','Cas cepat 33 W',150],['fc65','baterai','Cas cepat 65 W',480,'fc33'],['fc120','baterai','Cas cepat 120 W',1300,'fc65'],['wls','baterai','Cas nirkabel',350],
 // Fungsi
 ['g5','fungsi','Jaringan 5G',320],['nfc','fungsi','NFC',90],['fp','fungsi','Sensor sidik jari',100],['sim2','fungsi','Dual SIM',60],['wtr','fungsi','Tahan air',280],['aod','fungsi','Layar selalu aktif',210,'disp_amoled'],['stylus','fungsi','Pena stylus',420],
 // Audio
 ['aud2','audio','Speaker stereo',90],['aud3','audio','Speaker tuning pro',400,'aud2'],['hires','audio','Audio Hi-Res',480,'aud2'],
 // Bentuk & kemasan
 ['body_alu','bentuk','Bodi aluminium',110],['body_glass','bentuk','Bodi kaca',330,'body_alu'],['body_cer','bentuk','Bodi keramik',900,'body_glass'],
 ['pack2','kemasan','Kemasan premium',100],['pack3','kemasan','Kemasan kolektor',380,'pack2'],
 // OS
 ['os2','os','Lumen OS',130],['os3','os','Nimbus OS',480,'os2']
];
// ---------- OPSI DESAIN ----------
// [id,label,poin,biayaUnit,syaratRiset]
D.steps=[
 {id:'bentuk',nama:'Bentuk',ikon:'ic_tab_bentuk',groups:[
  {id:'size',nama:'Ukuran layar',single:1,opts:[['s54','5,4 inci',[0,0,0],12,null,{dsg:4,bat:-6}],['s61','6,1 inci',[0,0,0],18,null,{dsg:8,bat:0}],['s67','6,7 inci',[0,0,0],26,null,{dsg:10,bat:6}],['s72','7,2 inci',[0,0,0],40,null,{dsg:8,bat:10}]]},
  {id:'body',nama:'Bahan bodi',single:1,opts:[['b_pl','Plastik',0,4,null,{dsg:2}],['b_alu','Aluminium',0,14,'body_alu',{dsg:12}],['b_gl','Kaca',0,22,'body_glass',{dsg:20}],['b_cer','Keramik',0,38,'body_cer',{dsg:30}]]}]},
 {id:'warna',nama:'Warna',ikon:'ic_tab_warna',groups:[
  {id:'color',nama:'Warna bodi',single:1,opts:[['c_hitam','Hitam',0,0,null,{dsg:3}],['c_emas','Emas',0,2,null,{dsg:5}],['c_merah','Merah',0,0,null,{dsg:4}],['c_ungu','Ungu',0,0,null,{dsg:4}],['c_biru','Biru malam',0,0,null,{dsg:4}],['c_abu','Abu grafit',0,0,null,{dsg:3}]]}]},
 {id:'layar',nama:'Layar',ikon:'ic_tab_layar',groups:[
  {id:'notch',nama:'Bentuk poni',single:1,opts:[['n_poni','Poni lebar',0,1,null,{dsg:-2,disp:-3}],['n_tetes','Tetes air',0,2,null,{dsg:2,disp:0}],['n_pil','Lubang pil',0,4,null,{dsg:6,disp:5}]]},
  {id:'panel',nama:'Teknologi layar',single:1,opts:[['p_tft','TFT',0,8,null,{disp:18}],['p_ips','IPS',0,16,null,{disp:34}],['p_amo','AMOLED',0,30,'disp_amoled',{disp:56}],['p_mini','MiniLED',0,48,'disp_mini',{disp:74}],['p_micro','MicroLED',0,80,'disp_micro',{disp:92}]]},
  {id:'hz',nama:'Refresh rate',single:1,opts:[['h60','60 Hz',0,0,null,{disp:0}],['h90','90 Hz',0,5,'hz90',{disp:5,bat:-2}],['h120','120 Hz',0,9,'hz120',{disp:9,bat:-4}],['h144','144 Hz',0,14,'hz144',{disp:13,bat:-6}]]}]},
 {id:'kamera',nama:'Kamera',ikon:'ic_tab_kamera',groups:[
  {id:'lens',nama:'Jumlah lensa',single:1,opts:[['l1','1 lensa',0,6,null,{cam:14}],['l2','2 lensa',0,13,'cam2',{cam:26}],['l3','3 lensa',0,22,'cam3',{cam:38}],['l4','4 lensa',0,34,'cam4',{cam:48}]]},
  {id:'mp',nama:'Sensor utama',single:1,opts:[['m12','12 MP',0,2,null,{cam:0}],['m48','48 MP',0,7,'mp48',{cam:8}],['m64','64 MP',0,11,'mp64',{cam:13}],['m108','108 MP',0,19,'mp108',{cam:19}],['m200','200 MP',0,30,'mp200',{cam:26}]]},
  {id:'camx',nama:'Fitur kamera',opts:[['x_ois','Stabilisasi optik',0,9,'ois',{cam:8}],['x_night','Mode malam',0,5,'night',{cam:6}],['x_4k','Video 4K',0,7,'v4k',{cam:7}]]}]},
 {id:'dekor',nama:'Dekorasi',ikon:'ic_tab_dekor',groups:[
  {id:'deco',nama:'Sentuhan akhir',opts:[['d_logo','Logo timbul',0,1,null,{dsg:3}],['d_strip','Garis aksen',0,1,null,{dsg:3}],['d_ltr','Tekstur kulit',0,5,'body_alu',{dsg:6}]]}]},
 {id:'cpu',nama:'CPU & memori',ikon:'ic_tab_cpu',groups:[
  {id:'cpu',nama:'Prosesor',single:1,opts:[['u1','Aero 1',0,10,null,{perf:18}],['u2','Aero 2',0,18,'cpu2',{perf:32}],['u3','Volt 3',0,30,'cpu3',{perf:46}],['u4','Volt 4',0,46,'cpu4',{perf:60}],['u5','Nova 5',0,70,'cpu5',{perf:76}],['u6','Nova 6',0,105,'cpu6',{perf:92}]]},
  {id:'ram',nama:'RAM',single:1,opts:[['r4','4 GB',0,6,null,{perf:0}],['r6','6 GB',0,10,'ram6',{perf:3}],['r8','8 GB',0,15,'ram8',{perf:6}],['r12','12 GB',0,24,'ram12',{perf:9}],['r16','16 GB',0,36,'ram16',{perf:12}]]},
  {id:'sto',nama:'Penyimpanan',single:1,opts:[['t64','64 GB',0,6,null,{perf:0}],['t128','128 GB',0,11,'st128',{perf:2}],['t256','256 GB',0,19,'st256',{perf:4}],['t512','512 GB',0,34,'st512',{perf:6}]]}]},
 {id:'fungsi',nama:'Fungsi',ikon:'ic_tab_fungsi',groups:[
  {id:'os',nama:'Sistem operasi',single:1,opts:[['o1','Aurora OS',0,0,null,{perf:0,dsg:0}],['o2','Lumen OS',0,4,'os2',{perf:4,dsg:5}],['o3','Nimbus OS',0,8,'os3',{perf:8,dsg:9}]]},
  {id:'feat',nama:'Fitur tambahan',opts:[['f_5g','Jaringan 5G',0,22,'g5',{perf:5,dsg:6}],['f_nfc','NFC',0,3,'nfc',{dsg:3}],['f_fp','Sidik jari',0,5,'fp',{dsg:4}],['f_sim','Dual SIM',0,2,'sim2',{dsg:2}],['f_wtr','Tahan air',0,12,'wtr',{dsg:6}],['f_aod','Layar selalu aktif',0,5,'aod',{disp:4}],['f_pen','Pena stylus',0,18,'stylus',{dsg:6}]]}]},
 {id:'audio',nama:'Audio',ikon:'ic_tab_audio',groups:[
  {id:'spk',nama:'Speaker',single:1,opts:[['a1','Mono',0,3,null,{aud:14}],['a2','Stereo',0,8,'aud2',{aud:36}],['a3','Stereo tuning pro',0,16,'aud3',{aud:58}]]},
  {id:'audx',nama:'Tambahan audio',opts:[['ax_jack','Colokan 3,5 mm',0,2,null,{aud:6}],['ax_hr','Hi-Res audio',0,10,'hires',{aud:14}]]}]},
 {id:'baterai',nama:'Baterai',ikon:'ic_tab_baterai',groups:[
  {id:'bat',nama:'Kapasitas',single:1,opts:[['bt3','3000 mAh',0,7,null,{bat:24}],['bt4','4000 mAh',0,11,'bat4',{bat:38}],['bt5','5000 mAh',0,16,'bat5',{bat:54}],['bt6','6000 mAh',0,23,'bat6',{bat:68}],['bt7','7000 mAh',0,32,'bat7',{bat:80}]]},
  {id:'chg',nama:'Pengisian',single:1,opts:[['ch10','10 W',0,1,null,{bat:0}],['ch33','33 W',0,5,'fc33',{bat:6}],['ch65','65 W',0,10,'fc65',{bat:11}],['ch120','120 W',0,17,'fc120',{bat:16}]]},
  {id:'chx',nama:'Tambahan',opts:[['cw','Cas nirkabel',0,9,'wls',{bat:5,dsg:4}]]}]},
 {id:'kemasan',nama:'Kemasan',ikon:'ic_tab_kemasan',groups:[
  {id:'box',nama:'Kotak',single:1,opts:[['k1','Standar',0,2,null,{dsg:2}],['k2','Premium',0,6,'pack2',{dsg:7}],['k3','Kolektor',0,12,'pack3',{dsg:13}]]},
  {id:'warr',nama:'Garansi',single:1,opts:[['w6','6 bulan',0,1,null,{dsg:0}],['w12','12 bulan',0,3,null,{dsg:3}],['w24','24 bulan',0,7,null,{dsg:6}]]}]}
];
D.defaults={size:'s61',body:'b_pl',color:'c_hitam',notch:'n_poni',panel:'p_ips',hz:'h60',lens:'l1',mp:'m12',cpu:'u1',ram:'r4',sto:'t64',os:'o1',spk:'a1',bat:'bt3',chg:'ch10',box:'k1',warr:'w6'};
D.colorSprite={c_hitam:'hp_x47',c_emas:'hp_x42',c_merah:'hp_x43',c_ungu:'hp_x45',c_biru:'hp_x44',c_abu:'hp_x41'};
D.notchSprite={n_poni:'hp_notch_poni',n_tetes:'hp_notch_tetes',n_pil:'hp_notch_pil'};
D.kamSprite={l1:'hp_kamera_1',l2:'hp_kamera_2',l3:'hp_kamera_3',l4:'hp_kamera_4'};
// ---------- Kantor ----------
D.office=[
 {lv:1,nama:'Kantor Rintisan',biaya:0,cap:4,sewa:6000,bonus:1.0},
 {lv:2,nama:'Studio Kecil',biaya:900000,cap:8,sewa:16000,bonus:1.12},
 {lv:3,nama:'Lantai Menengah',biaya:3500000,cap:14,sewa:42000,bonus:1.25},
 {lv:4,nama:'Gedung Dua Lantai',biaya:14000000,cap:22,sewa:110000,bonus:1.4},
 {lv:5,nama:'Menara Pusat',biaya:45000000,cap:32,sewa:300000,bonus:1.6}];
// ---------- Perabot toko ----------
D.shop=[
 {id:'mesin_kopi',nama:'Mesin kopi',harga:60000,efek:'+5% kecepatan kerja',bonus:.05},
 {id:'sofa',nama:'Sofa santai',harga:90000,efek:'+4% kecepatan kerja',bonus:.04},
 {id:'tanaman',nama:'Tanaman hias',harga:25000,efek:'+3% kecepatan kerja',bonus:.03},
 {id:'printer',nama:'Printer kantor',harga:70000,efek:'+4% kecepatan kerja',bonus:.04},
 {id:'papan_tulis',nama:'Papan tulis',harga:55000,efek:'+5% riset',bonusRp:.05},
 {id:'tv_dinding',nama:'TV dinding',harga:140000,efek:'+3% penjualan',bonusSale:.03},
 {id:'rak_server',nama:'Rak server',harga:380000,efek:'+8% riset',bonusRp:.08}];
// ---------- Nama staf ----------
D.nama=[['Sari Wulandari','Indonesia','🇮🇩'],['Brian Norman','Brasil','🇧🇷'],['Aylin Demir','Turki','🇹🇷'],['Kenji Arai','Jepang','🇯🇵'],['Lucía Torres','Spanyol','🇪🇸'],['Noah Becker','Jerman','🇩🇪'],['Priya Nair','India','🇮🇳'],['Hana Park','Korea','🇰🇷'],['Tomas Novak','Ceko','🇨🇿'],['Amara Okoye','Nigeria','🇳🇬'],['Rizky Pratama','Indonesia','🇮🇩'],['Elena Rossi','Italia','🇮🇹'],['Omar Haddad','Maroko','🇲🇦'],['Chloé Martin','Prancis','🇫🇷'],['Liam Walker','Kanada','🇨🇦'],['Mei Lin','Tiongkok','🇨🇳'],['Dewi Anjani','Indonesia','🇮🇩'],['Jonas Berg','Swedia','🇸🇪']];
D.rival=[['Nimbus',62],['Orbix',55],['Kairo',48]];
D.rivalPhones=['Nimbus Air','Orbix One','Kairo Pro','Nimbus Max','Orbix Lite','Kairo S'];
D.news=[
 ['Krisis chip global','Pasokan chip menipis, biaya produksi naik 12% selama 60 hari.',{costMul:1.12,days:60}],
 ['Influencer memuji produk','Seorang influencer teknologi menyebut perusahaanmu. Penggemar bertambah.',{fans:1800}],
 ['Pameran teknologi','Kamu diundang ke pameran teknologi. Poin riset bertambah.',{rp:90}],
 ['Diskon pajak','Pemerintah memberi keringanan pajak bulan ini.',{taxMul:.5,days:30}],
 ['Tren warna baru','Warna tertentu sedang digandrungi. Desain bernuansa itu lebih laris.',{trend:1}],
 ['Pesaing merilis ponsel','Pesaing merilis ponsel baru. Penjualan sedikit turun selama 45 hari.',{saleMul:.92,days:45}],
 ['Ulasan viral','Video ulasan produkmu viral! Penjualan naik selama 30 hari.',{saleMul:1.15,days:30}],
 ['Investor tertarik','Investor memberi suntikan dana kecil.',{money:300000}]];
D.ach=[
 ['first','Ponsel pertama','Rilis ponsel pertamamu.',80],['u1k','1.000 unit','Jual 1.000 unit.',100],['u100k','100 ribu unit','Jual 100.000 unit.',400],
 ['m10','Jutawan','Miliki $10 juta.',200],['m100','Miliarder muda','Miliki $100 juta.',800],['st5','Tim kecil','Pekerjakan 5 staf.',120],['st15','Tim besar','Pekerjakan 15 staf.',400],
 ['lv3','Naik kelas','Capai kantor level 3.',250],['lv5','Menara pusat','Capai kantor level 5.',1000],['star8','Ponsel andalan','Dapat 8 bintang atau lebih.',500],
 ['r20','Peneliti','Selesaikan 20 riset.',300],['fan50','Punya penggemar','Capai 50.000 penggemar.',300],['year2','Dua tahun','Bertahan 2 tahun.',300]];
G.DATA=D;
})(typeof window!=='undefined'?window:globalThis);
