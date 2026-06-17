
function openInvite(){document.getElementById('cover').style.display='none';}
const p=new URLSearchParams(location.search);
if(p.get('to')) document.getElementById('guest').innerText='Kepada Yth. '+p.get('to');
const target=new Date('2026-06-26T09:00:00').getTime();
setInterval(()=>{
const d=target-Date.now();
const e=document.getElementById('countdown');
if(d<0){e.innerHTML='Acara telah berlangsung';return;}
e.innerHTML=Math.floor(d/86400000)+' Hari';
},1000);
