# Memproses zip aset: hapus latar hijau, pangkas, ganti nama.
import glob,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as ndi
SRC=sys.argv[1]; OUT=sys.argv[2]
M={0:'bg/bg_menu',2:'bg/bg_resume',3:'bg/bg_kantor_5',13:'bg/bg_kantor_2',16:'bg/bg_kantor_1',17:'bg/bg_riset',18:'bg/bg_berita',21:'bg/bg_kantor_3',50:'bg/bg_kantor_4',
15:'spr/foto_staf_2',53:'spr/foto_staf_1',54:'spr/foto_staf_3',
1:'spr/hp_kotak',46:'spr/hp_kotak_buka',4:'spr/sofa',7:'spr/mesin_kopi',8:'spr/hp_sidik_jari',12:'spr/karpet_bulat',20:'spr/kursi',22:'spr/printer',
23:'spr/staf_3',24:'spr/staf_1',25:'spr/staf_2',26:'spr/staf_4',29:'spr/hp_kamera_3',30:'spr/hp_kamera_4',31:'spr/hp_kamera_1',32:'spr/hp_kamera_2',
33:'spr/hp_notch_pil',34:'spr/hp_notch_poni',35:'spr/hp_notch_tetes',37:'spr/tanaman',38:'spr/rak_server',51:'spr/tv_dinding',52:'spr/papan_tulis',55:'spr/meja_kerja',
39:'spr/hp_x39',40:'spr/hp_x40',41:'spr/hp_x41',42:'spr/hp_x42',43:'spr/hp_x43',44:'spr/hp_x44',45:'spr/hp_x45',47:'spr/hp_x47',
5:'icon/ic_kontrak',6:'icon/ic_dokumen',9:'icon/ic_riset',10:'icon/ic_home',11:'icon/ic_statistik',14:'icon/ic_analitik',19:'icon/ic_gedung',27:'icon/ic_staf',28:'icon/ic_perangkat',36:'icon/ic_pie',48:'icon/ic_toko'}
fs=sorted(glob.glob(os.path.join(SRC,'*.jpg')))
for i,name in M.items():
    im=Image.open(fs[i]).convert('RGB'); sub,base=name.split('/')
    os.makedirs(os.path.join(OUT,sub),exist_ok=True)
    if sub=='bg':
        im.save(os.path.join(OUT,name+'.jpg'),quality=90); continue
    a=np.array(im).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]
    gd=g-np.maximum(r,b)                      # seberapa hijau
    al=np.clip((235-gd)/(235-90),0,1)          # 1 = objek
    # buang pulau terpisah kecil (noise)
    lab,n=ndi.label(al>0.5)
    if n>1:
        sz=ndi.sum(al>0.5,lab,range(1,n+1)); keep=[k+1 for k,s in enumerate(sz) if s>0.02*sz.max()]
        al=al*np.isin(lab,keep)
    # despill: turunkan hijau pada tepi
    spill=np.clip(g-np.maximum(r,b),0,None)
    a[...,1]=g-spill*(1-al)*0.9-spill*al*0.0
    a[...,1]=np.where((al<1)&(al>0),np.minimum(a[...,1],np.maximum(r,b)+8),a[...,1])
    rgba=np.dstack([a.clip(0,255),al*255]).astype(np.uint8)
    out=Image.fromarray(rgba,'RGBA'); bb=out.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    out=out.crop(bb)
    out.save(os.path.join(OUT,name+'.png'),optimize=True)
print('ok')
