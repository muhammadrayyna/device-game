(function(G){
const UI=G.UI;const app=document.getElementById('app');
app.innerHTML='<div id="top"></div><div id="bot"></div>';
for(const n in UI.screens){const d=document.createElement('div');d.className='screen'+(UI.screens[n].cls?' '+UI.screens[n].cls:'');d.id='s-'+n;app.insertBefore(d,app.firstChild);UI.screens[n].root=d}
try{UI.muted=localStorage.getItem('device_muted')==='1'}catch(e){}
// preload gambar penting
['ui/panel_kaca.png','ui/tombol_teal.png','ui/tombol_merah.png','ui/tombol_oranye.png','ui/kartu_ulasan.png','ui/kartu_resume.png'].forEach(p=>{const i=new Image();i.src='img/'+p});
G.setSafe=function(l,t,r,bm){const st=document.documentElement.style;st.setProperty('--sl',l+'px');st.setProperty('--st',t+'px');st.setProperty('--sr',r+'px');st.setProperty('--sb',bm+'px')};
UI.go('menu');
G.UI=UI;
})(window);
