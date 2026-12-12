import glob,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as ndi
SRC=sys.argv[1]; OUT=sys.argv[2]
M={0:'spr/char_bos_wanita',48:'spr/char_bos_wanita2',1:'spr/char_investor',2:'spr/foto_staf_4',3:'spr/foto_staf_5',4:'spr/foto_staf_6',
5:'icon/ic_piala',6:'icon/ic_uang',7:'icon/ic_poin',8:'icon/ic_orang',9:'icon/ic_kalender',10:'icon/ic_perusahaan',11:'icon/ic_plus',12:'icon/ic_bintang',13:'icon/ic_hati',14:'icon/ic_bug',
15:'icon/ic_tab_bentuk',16:'icon/ic_tab_warna',17:'icon/ic_tab_layar',18:'icon/ic_tab_kamera',19:'icon/ic_tab_dekor',20:'icon/ic_tab_cpu',21:'icon/ic_tab_fungsi',22:'icon/ic_tab_audio',23:'icon/ic_tab_kemasan',24:'icon/ic_tab_baterai',
25:'ui/panel_kaca',26:'ui/tombol_teal',27:'ui/tombol_merah',28:'ui/tombol_oranye',29:'ui/kartu_resume',30:'ui/stempel',31:'ui/bubble_biru',32:'ui/bubble_merah',33:'ui/kartu_ulasan',34:'ui/slider_knob',
35:'ui/koin_0',36:'ui/koin_1',37:'ui/koin_2',38:'ui/koin_3',39:'ui/koin_4',40:'ui/confetti_0',41:'ui/confetti_1',42:'ui/confetti_2',43:'ui/confetti_3',44:'ui/confetti_4',45:'ui/confetti_5',46:'ui/fx_poin',47:'ui/logo'}
PHOTO={'spr/foto_staf_4','spr/foto_staf_5','spr/foto_staf_6'}
fs=sorted(glob.glob(SRC+'/*.jpg'))+sorted(glob.glob(SRC+'/*.png'))
for i,name in M.items():
    im=Image.open(fs[i]).convert('RGB'); sub,base=name.split('/'); os.makedirs(os.path.join(OUT,sub),exist_ok=True)
    if name in PHOTO:
        w,h=im.size; im=im.crop((int(w*.2),0,int(w*.8),h)).resize((512,int(512*h/(w*.6)))); im.save(os.path.join(OUT,name+'.jpg'),quality=90); continue
    a=np.array(im).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]
    gd=g-np.maximum(r,b); al=np.clip((235-gd)/(235-90),0,1)
    lab,n=ndi.label(al>0.5)
    if n>1:
        sz=ndi.sum(al>0.5,lab,range(1,n+1)); big=sz.max(); keep=[k+1 for k,s in enumerate(sz) if s>(0.0005 if 'confetti' in name else 0.02)*big]
        al=al*np.isin(lab,keep)
    m=np.maximum(r,b); edge=al<0.98
    a[...,1]=np.where(edge,np.minimum(g,m+6),g)
    rgba=np.dstack([a.clip(0,255),al*255]).astype(np.uint8); out=Image.fromarray(rgba,'RGBA')
    bb=out.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox(); out=out.crop(bb)
    mx={'spr':1100 if 'char' in name else 600,'icon':384,'ui':640}[sub]
    if 'confetti' in name: mx=900
    s=mx/max(out.size)
    if s<1: out=out.resize((int(out.width*s),int(out.height*s)),Image.LANCZOS)
    out.save(os.path.join(OUT,name+'.png'),optimize=True)
print('ok')
