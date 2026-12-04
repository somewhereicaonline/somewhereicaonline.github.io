(function(){
"use strict";
var EGG='<path d="M10 30A14 14 0 0 0 38 30A28 28 0 0 0 29.8 10.2A8.2 8.2 0 0 0 29.08 9.56A6.5 6.5 0 0 1 18.92 9.56A8.2 8.2 0 0 0 18.2 10.2A28 28 0 0 0 10 30Z" fill="#fff" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M10 30A14 14 0 0 0 38 30Z" fill="#000"/>';
var RACCOON='<g transform="translate(8.2 -3.4) scale(.66)"><path d="M10.5 17.5L8 6.5c3.5.3 7 3 8.5 6.5z" fill="#c0c0c0" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/><path d="M10.6 15.2L9.7 9.6c1.8.6 3.3 1.8 4.3 3.4z" fill="#555"/><path d="M37.5 17.5L40 6.5c-1.5.1-3 .7-4.2 1.5l1 2.2-2.5.2c-1.3 1.1-2.3 2-2.8 2.6z" fill="#c0c0c0" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/><path d="M19.5 12.5l1.6-4.6 2 3.4 2-4.3 1.6 4.2 2.2-2.6-.4 4.2" fill="#c0c0c0" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M14 14c4-3.5 16-3.5 20 0l4 3c3 3 4 7 3.5 10l2.5 2-3.5 1.5 2 2.5-4 .5c-3.5 4-9 6.5-14.5 6.5S13 37.5 9.5 33.5l-4-.5 2-2.5L4 29l2.5-2c-.5-3 .5-7 3.5-10z" fill="#c0c0c0" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 12.5l-2 6.5h4z" fill="#555"/><path d="M7.5 23c3.5-3.5 9.5-4 13.5-1.5l3 1.5 3-1.5c4-2.5 10-2 13.5 1.5-2 4.5-7 5.5-11 4l-5.5-1.5-5.5 1.5c-4 1.5-9 .5-11-4z" fill="#000"/><path d="M12.3 23.3h6.6a3.3 2.6 0 0 1-6.6 0z" fill="#fff"/><path d="M29.1 23.3h6.6a3.3 2.6 0 0 1-6.6 0z" fill="#fff"/><circle cx="15.8" cy="24.4" r="1.25" fill="#000"/><circle cx="32.2" cy="24.4" r="1.25" fill="#000"/><path d="M11.8 23.1h7.6M28.6 23.1h7.6" stroke="#c0c0c0" stroke-width="1.3" stroke-linecap="round"/><path d="M12.8 26.6q2.8 1.3 5.6 0M29.6 26.6q2.8 1.3 5.6 0" fill="none" stroke="#c0c0c0" stroke-width="1.1" stroke-linecap="round"/><path d="M17 29.5c2-2.5 12-2.5 14 0 1.5 3.5-2 8-7 8s-8.5-4.5-7-8z" fill="#fff" stroke="#000" stroke-width="2"/><ellipse cx="24" cy="30.4" rx="2.6" ry="1.8" fill="#000"/><path d="M24 32.2v1.3M20.8 34.8q3.2-1.3 6.4 0" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round"/><circle cx="20" cy="32.4" r=".5" fill="#555"/><circle cx="28" cy="32.4" r=".5" fill="#555"/><circle cx="19.4" cy="34.1" r=".5" fill="#555"/><circle cx="28.6" cy="34.1" r=".5" fill="#555"/></g><path d="M9.5 24h29l-2.8 19a2 2 0 0 1-2 1.7H14.3a2 2 0 0 1-2-1.7z" fill="#fff" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 28.5v12M24 28.5v12M29 28.5v12" stroke="#000" stroke-width="1.9" stroke-linecap="round"/><rect x="7" y="21.5" width="34" height="3.6" rx="1.5" fill="#fff" stroke="#000" stroke-width="2.2"/><path d="M14 23.2c0-2.2 1.4-3.3 3-3.3s3 1.1 3 3.3z" fill="#c0c0c0" stroke="#000" stroke-width="1.8"/><path d="M15.6 21.3v1.6M17 21v1.9M18.4 21.3v1.6" stroke="#000" stroke-width=".9"/><path d="M28 23.2c0-2.2 1.4-3.3 3-3.3s3 1.1 3 3.3z" fill="#c0c0c0" stroke="#000" stroke-width="1.8"/><path d="M29.6 21.3v1.6M31 21v1.9M32.4 21.3v1.6" stroke="#000" stroke-width=".9"/><path d="M33.5 25c1.4-.3 2.8 0 3.6.8.4 2.4-.3 5 .8 7.4-2-.9-2.8-3.4-3-5.2-.7 2-1.3 4.6-3.4 6.4.6-3 1.6-5.6 2-9.4z" fill="#ffff55" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>';
var VERSION="2026.12";
var NS="http://www.w3.org/2000/svg";

/* ---------- the mark ---------- */
function bandPoints(n,lobes,amp,r0,c){
  var pts=[],N=360;
  for(var i=0;i<=N;i++){var t=i/N*2*Math.PI,r=r0+amp*Math.sin(lobes*t+c*2*Math.PI/n);pts.push((24+r*Math.cos(t)).toFixed(2)+","+(26.5+r*Math.sin(t)*0.97).toFixed(2));}
  return pts.join(" ");
}
function band(n,lobes,amp,sw){
  var s="";for(var c=0;c<n;c++)s+='<polyline class="band" points="'+bandPoints(n,lobes,amp,27,c)+'" fill="none" stroke="#000" stroke-width="'+sw+'" stroke-linejoin="round"/>';
  return s;
}
var MARK_LARGE=band(6,9,2.6,.55)+EGG, MARK_SMALL=band(2,6,3.2,2.2)+EGG;
function markSVG(inner,size){return '<svg xmlns="'+NS+'" viewBox="-8 -5.5 64 64" width="'+size+'" height="'+size+'" aria-hidden="true">'+inner+'</svg>';}

/* ---------- icons ---------- */
var S='fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
var ICONS={
 list:'<rect x="10" y="7" width="28" height="36" rx="2" fill="#fff" stroke="#000" stroke-width="2.4"/><rect x="18" y="4" width="12" height="6" rx="1.5" fill="#fff" stroke="#000" stroke-width="2.2"/><rect x="14.5" y="15.5" width="5" height="5" fill="#fff" stroke="#000" stroke-width="1.8"/><path d="M15.4 18l1.4 1.5 2.6-3" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 18h11" stroke="#000" stroke-width="2" stroke-linecap="round"/><rect x="14.5" y="24.5" width="5" height="5" fill="#fff" stroke="#000" stroke-width="1.8"/><path d="M15.4 27l1.4 1.5 2.6-3" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 27h11" stroke="#000" stroke-width="2" stroke-linecap="round"/><rect x="14.5" y="33.5" width="5" height="5" fill="#fff" stroke="#000" stroke-width="1.8"/><path d="M23 36h8" stroke="#000" stroke-width="2" stroke-linecap="round"/>',
 notebook:'<rect x="11" y="5" width="29" height="38" rx="2" fill="#fff" stroke="#000" stroke-width="2.4"/><path d="M18 5v38" stroke="#000" stroke-width="1.6"/><path d="M22 12h14M22 17h14M22 22h14M22 27h14M22 32h14M22 37h14M26 8v32M31 8v32M36 8v32" stroke="#000" stroke-width=".7" opacity=".7"/><path d="M8 11h6M8 17h6M8 23h6M8 29h6M8 35h6" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>',
 fridge:'<rect x="11" y="3" width="26" height="42" rx="3" fill="#fff" stroke="#000" stroke-width="2.4"/><path d="M11 17h26" stroke="#000" stroke-width="2.2"/><path d="M15 8v5M15 21v8" stroke="#000" stroke-width="2.4" stroke-linecap="round"/><rect x="21" y="23" width="11" height="13" fill="#fff" stroke="#000" stroke-width="1.6" transform="rotate(-6 26.5 29.5)"/><path d="M23.5 27.5h6M23.5 30.5h6M23.5 33.5h4" stroke="#000" stroke-width="1.1" transform="rotate(-6 26.5 29.5)"/><circle cx="26.3" cy="22.6" r="2.2" fill="#ffff55" stroke="#000" stroke-width="1.5"/><circle cx="27" cy="9.5" r="2.4" fill="#000"/>',
 studio:'<rect x="5" y="7" width="30" height="30" fill="#fff" stroke="#000" stroke-width="2.4"/><path d="M11 17h4v-4h4v4h2v-4h4v4h4v4h-2v4h-2v2h-2v2h-4v-2h-2v-2h-2v-4h-2z" fill="#000"/><g transform="rotate(40 34 30)"><rect x="31" y="12" width="6" height="26" fill="#ffff55" stroke="#000" stroke-width="2.2"/><path d="M31 38l3 6 3-6z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/><rect x="31" y="9" width="6" height="4" fill="#fff" stroke="#000" stroke-width="2"/></g>',
 trash:RACCOON,
 radio:'<rect x="4" y="11" width="40" height="27" rx="3" fill="#fff" stroke="#000" stroke-width="2.4"/><rect x="9" y="15" width="30" height="8" fill="#7fd1c7" stroke="#000" stroke-width="1.6"/><circle cx="16" cy="27" r="4" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="32" cy="27" r="4" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="16" cy="27" r="1.4" fill="#000"/><circle cx="32" cy="27" r="1.4" fill="#000"/><path d="M20 27h8" stroke="#000" stroke-width="1.6"/><path d="M12 38l3-5h18l3 5" fill="none" stroke="#000" stroke-width="2"/>',
 speaker:'<path d="M6 18h7l9-8v28l-9-8H6z" fill="#000"/><path d="M28 17q5 7 0 14M33 12q9 12 0 24" '+S+' stroke="#000" stroke-width="3"/>',
 muted:'<path d="M6 18h7l9-8v28l-9-8H6z" fill="#000"/><path d="M29 18l12 12M41 18L29 30" '+S+' stroke="#000" stroke-width="3"/>'
};
function iconSVG(k,size){return '<svg xmlns="'+NS+'" viewBox="0 0 48 48" width="'+size+'" height="'+size+'" aria-hidden="true">'+ICONS[k]+'</svg>';}

var APPS=[
 {id:"list",name:"List maker",step:3},
 {id:"notebook",name:"Notebook",step:4},
 {id:"fridge",name:"The Fridge",step:5},
 {id:"studio",name:"Sticker Studio",step:6},
 {id:"radio",name:"Radio",step:0},
 {id:"trash",name:"Trash Pal",step:2}
];

/* ---------- storage (IndexedDB, everything on this device) ---------- */
var DB=null;
function openDB(){return new Promise(function(res,rej){var r=indexedDB.open("somewhereica",1);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains("objects"))d.createObjectStore("objects",{keyPath:"id"});if(!d.objectStoreNames.contains("settings"))d.createObjectStore("settings");};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function tx(store,mode,fn){return new Promise(function(res,rej){var t=DB.transaction(store,mode),s=t.objectStore(store),out=fn(s);t.oncomplete=function(){res(out instanceof IDBRequest?out.result:out);};t.onerror=function(){rej(t.error);};});}
function getSetting(k){return tx("settings","readonly",function(s){return s.get(k);});}
function setSetting(k,v){return tx("settings","readwrite",function(s){s.put(v,k);});}
function allOf(store){return new Promise(function(res,rej){var t=DB.transaction(store,"readonly"),s=t.objectStore(store),items=[];var c=s.openCursor();c.onsuccess=function(){var cur=c.result;if(cur){items.push({k:cur.key,v:cur.value});cur.continue();}};t.oncomplete=function(){res(items);};t.onerror=function(){rej(t.error);};});}

/* ---------- sound (synthesized, no files) ---------- */
var AC=null,muted=false;
function audio(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C();}if(AC&&AC.state==="suspended")AC.resume();return AC;}
function tone(freq,start,dur,gain,type){var a=audio();if(!a||muted)return;var o=a.createOscillator(),g=a.createGain();o.type=type||"sine";o.frequency.value=freq;g.gain.setValueAtTime(0,a.currentTime+start);g.gain.linearRampToValueAtTime(gain,a.currentTime+start+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+start+dur);o.connect(g);g.connect(a.destination);o.start(a.currentTime+start);o.stop(a.currentTime+start+dur+.05);}
function chime(){[523.25,659.25,783.99,1046.5].forEach(function(f,i){tone(f,i*.11,1.6-i*.15,.09,"sine");tone(f*2,i*.11,.6,.015,"triangle");});}
function click(){tone(1400,0,.04,.05,"square");}

/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s);}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;}
function greeting(first){var h=new Date().getHours();var g=h<5?"Good evening.":h<12?"Good morning.":h<17?"Good afternoon.":"Good evening.";return g+(first?" Welcome to Somewhereica.":" Welcome back.");}

/* ---------- startup ---------- */
function startup(first){
  return new Promise(function(done){
    var boot=el("div",null);boot.id="boot";
    boot.innerHTML=markSVG(MARK_LARGE,220).replace("<svg","<svg class=\"mark\"")+'<div class="greet">'+greeting(first)+'</div><div class="skip">click or press any key to skip</div>';
    document.body.appendChild(boot);
    var egg=boot.querySelectorAll("svg > path"),bands=boot.querySelectorAll(".band");
    egg.forEach(function(p){p.style.opacity=0;p.style.transition="opacity .5s";});
    bands.forEach(function(b){var L=b.getTotalLength();b.style.strokeDasharray=L;b.style.strokeDashoffset=L;});
    var finished=false,timers=[];
    function finish(){if(finished)return;finished=true;timers.forEach(clearTimeout);boot.classList.add("out");setTimeout(function(){boot.remove();done();},460);window.removeEventListener("keydown",finish);}
    boot.addEventListener("click",finish);window.addEventListener("keydown",finish);
    timers.push(setTimeout(function(){egg.forEach(function(p){p.style.opacity=1;});},80));
    timers.push(setTimeout(function(){chime();bands.forEach(function(b,i){b.style.transition="stroke-dashoffset 1.3s cubic-bezier(.5,0,.2,1) "+(i*.06)+"s";b.style.strokeDashoffset=0;});},500));
    timers.push(setTimeout(function(){$(".greet",boot).classList.add("on");},1700));
    timers.push(setTimeout(finish,3300));
  });
}
function powerOn(){
  return new Promise(function(done){
    var p=el("div",null);p.id="power";
    p.innerHTML='<button type="button" aria-label="Switch on"><svg viewBox="0 0 48 48" width="40" height="40"><path d="M24 6v16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M14.5 12.5a15 15 0 1 0 19 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button><p>SWITCH ON</p>';
    document.body.appendChild(p);
    var b=$("button",p);b.focus();
    function go(){window.removeEventListener("keydown",go);audio();p.remove();done();}
    b.addEventListener("click",go);window.addEventListener("keydown",go);
  });
}

/* ---------- windows ---------- */
var z=10,wins={};
function front(w){w.style.zIndex=++z;Object.keys(wins).forEach(function(k){wins[k].classList.toggle("back",wins[k]!==w);});}
function makeWindow(id,title,bodyHTML,pos,cls){
  if(wins[id]){if(wins[id].dataset.room!=="*")wins[id].dataset.room=curRoom;wins[id].style.display="flex";front(wins[id]);return wins[id];}
  var w=el("section","win"+(cls?" "+cls:""));w.dataset.id=id;w.dataset.room=(cls==="dlg"||id==="trash"||id==="about")?"*":curRoom;
  w.innerHTML='<div class="title"><i title="Close"></i><span class="st"></span><b></b><span class="st"></span><span class="sp"></span></div><div class="body"></div>';
  $("b",w).textContent=title;$(".body",w).innerHTML=bodyHTML;
  var p=pos||{x:Math.max(20,innerWidth/2-220+Object.keys(wins).length*26),y:70+Object.keys(wins).length*26,w:440};
  w.style.left=p.x+"px";w.style.top=p.y+"px";w.style.width=(p.w||440)+"px";
  document.body.appendChild(w);wins[id]=w;front(w);
  w.addEventListener("pointerdown",function(){front(w);});
  $(".title i",w).addEventListener("click",function(e){e.stopPropagation();closeWindow(id);});
  var t=$(".title",w),sx,sy,ox,oy,drag=false;
  t.addEventListener("pointerdown",function(e){if(e.target.tagName==="I"||innerWidth<=700)return;drag=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;t.setPointerCapture(e.pointerId);t.style.cursor="grabbing";});
  t.addEventListener("pointermove",function(e){if(!drag)return;w.style.left=Math.min(innerWidth-60,Math.max(-200,ox+e.clientX-sx))+"px";w.style.top=Math.min(innerHeight-40,Math.max(32,oy+e.clientY-sy))+"px";if(PAPERS[id])Drops.hover(e.clientX,e.clientY);});
  t.addEventListener("pointerup",function(e){if(!drag)return;drag=false;t.style.cursor="";var dt=PAPERS[id]?Drops.hover(e.clientX,e.clientY):null;if(dt){Drops.hover(-1,-1);if(dt==="cabinet"){Cabinet.file(id);return;}if(dt==="fridge"){Fridge.pinFrom(id);w.style.transition="left .25s,top .25s";w.style.left=ox+"px";w.style.top=oy+"px";setTimeout(function(){w.style.transition="";},300);}}saveLayout();});
  saveLayout();
  return w;
}
function closeWindow(id){var w=wins[id];if(!w)return;w.remove();delete wins[id];saveLayout();}

/* ---------- rooms: literal in structure, abstract in drawing ---------- */
var FURN={
 cabinet:{vb:"0 0 64 98",w:84,h:128,svg:'<rect x="6" y="2" width="52" height="92" rx="2" fill="#fff" stroke="#000" stroke-width="3"/><rect x="11" y="7" width="42" height="25" fill="#fff" stroke="#000" stroke-width="2"/><rect x="24" y="12" width="16" height="7" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M27 25h10" stroke="#000" stroke-width="2.5" stroke-linecap="round"/><rect x="11" y="36" width="42" height="25" fill="#fff" stroke="#000" stroke-width="2"/><rect x="24" y="41" width="16" height="7" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M27 54h10" stroke="#000" stroke-width="2.5" stroke-linecap="round"/><rect x="11" y="65" width="42" height="25" fill="#fff" stroke="#000" stroke-width="2"/><rect x="24" y="70" width="16" height="7" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M27 83h10" stroke="#000" stroke-width="2.5" stroke-linecap="round"/><rect x="10" y="94" width="8" height="3" fill="#000"/><rect x="46" y="94" width="8" height="3" fill="#000"/>'},
 fridge:{vb:"0 0 64 98",w:90,h:138,svg:'<rect x="12" y="2" width="40" height="92" rx="5" fill="#fff" stroke="#000" stroke-width="3"/><path d="M12 32h40" stroke="#000" stroke-width="3"/><path d="M18 10v16M18 40v26" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><rect x="28" y="44" width="16" height="20" fill="#fff" stroke="#000" stroke-width="1.6" transform="rotate(-5 36 54)"/><path d="M31 50h10M31 54h10M31 58h7" stroke="#000" stroke-width="1.2" transform="rotate(-5 36 54)"/><circle cx="36" cy="44" r="2.6" fill="#ffff55" stroke="#000" stroke-width="1.4"/><circle cx="40" cy="16" r="2.6" fill="#000"/><rect x="16" y="94" width="8" height="3" fill="#000"/><rect x="40" y="94" width="8" height="3" fill="#000"/>'},
 door:{vb:"0 0 64 108",w:80,h:136,svg:'<rect x="6" y="2" width="52" height="104" fill="#fff" stroke="#000" stroke-width="3"/><rect x="13" y="10" width="38" height="36" fill="none" stroke="#000" stroke-width="2"/><rect x="13" y="54" width="38" height="44" fill="none" stroke="#000" stroke-width="2"/><circle cx="48" cy="52" r="3.2" fill="#ffff55" stroke="#000" stroke-width="1.6"/>'},
 frame:{vb:"0 0 80 60",w:104,h:78,svg:'<rect x="6" y="6" width="68" height="52" fill="#fff" stroke="#000" stroke-width="3"/><rect x="13" y="13" width="54" height="38" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M40 1l-14 5M40 1l14 5" stroke="#000" stroke-width="1.5"/>'},
 clock:{vb:"0 0 60 60",w:70,h:70,svg:'<circle cx="30" cy="30" r="26" fill="#fff" stroke="#000" stroke-width="3"/><g class="ticks"></g><path class="hh" d="M30 30V17" stroke="#000" stroke-width="3.4" stroke-linecap="round"/><path class="mm" d="M30 30V10" stroke="#000" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="30" r="2.4" fill="#000"/>'},
 window:{vb:"0 0 100 80",w:150,h:120,svg:'<rect x="4" y="4" width="92" height="72" fill="#9fd3e6" stroke="#000" stroke-width="3"/><circle cx="78" cy="20" r="7" fill="#ffff55" stroke="#000" stroke-width="1.5"/><path d="M8 58h84" stroke="#000" stroke-width="1.5"/><path d="M12 58v-9l2-3 2 3v9M24 58v-9l2-3 2 3v9M36 58v-9l2-3 2 3v9M60 58v-9l2-3 2 3v9M72 58v-9l2-3 2 3v9M84 58v-9l2-3 2 3v9" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="6" y="58" width="88" height="16" fill="#8a5a2b"/><path d="M20 58c0-6 4-9 6-9M48 58v-10M48 50c-4-2-6-1-7 1M48 52c4-2 6-1 7 1" fill="none" stroke="#2f6b2f" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="46" r="3" fill="#d98fa6" stroke="#000" stroke-width="1"/><path d="M50 4v72M4 40h92" stroke="#fff" stroke-width="4"/>'},
 counter:{vb:"0 0 200 96",w:260,h:125,svg:'<rect x="2" y="20" width="196" height="8" fill="#fff" stroke="#000" stroke-width="3"/><rect x="8" y="28" width="184" height="66" fill="#fff" stroke="#000" stroke-width="3"/><path d="M69 28v66M131 28v66" stroke="#000" stroke-width="2"/><path d="M30 46h18M92 46h18M154 46h18" stroke="#000" stroke-width="3" stroke-linecap="round"/><rect x="140" y="4" width="34" height="16" rx="3" fill="#fff" stroke="#000" stroke-width="2.5"/><path d="M146 4c2-4 6-4 8 0M158 4c2-4 6-4 8 0" fill="none" stroke="#000" stroke-width="1.5"/>'}
};
FURN.clock.svg=FURN.clock.svg.replace('<g class="ticks"></g>',(function(){var s="";for(var a=0;a<360;a+=30)s+='<rect x="29" y="7" width="2" height="5" fill="#000" transform="rotate('+a+' 30 30)"/>';return s;})());
var ROOMS={
 study:{name:"Study",items:[
  {id:"frame",kind:"frame",label:"Wall frame",zone:"wall",pos:"left:9%;top:14%"},
  {id:"clock",kind:"clock",label:"Clock",zone:"wall",pos:"left:40%;top:12%"},
  {id:"cabinet",kind:"cabinet",label:"Filing cabinet",zone:"floor",pos:"left:7%"},
  {id:"desk",kind:"desk",label:"Desk",zone:"floor"},
  {id:"door-kitchen",kind:"door",label:"To the Kitchen",zone:"floor",pos:"right:4%",to:"kitchen"}]},
 kitchen:{name:"Kitchen",items:[
  {id:"window",kind:"window",label:"Window",zone:"wall",pos:"left:42%;top:12%"},
  {id:"door-study",kind:"door",label:"To the Study",zone:"floor",pos:"left:4%",to:"study"},
  {id:"fridge",kind:"fridge",label:"The Fridge",zone:"floor",pos:"left:22%"},
  {id:"counter",kind:"counter",label:"Counter",zone:"floor",pos:"left:calc(50% - 130px)"},
  {id:"door-garden",kind:"door",label:"To the Garden",zone:"floor",pos:"right:4%",to:"garden"}]},
 garden:{name:"Garden",items:[
  {id:"door-back",kind:"door",label:"To the Kitchen",zone:"floor",pos:"left:4%",to:"kitchen"}]}
};
var ACCESSORIES=[["list","List maker"],["notebook","Notebook"],["studio","Sticker Studio"],["radio","Radio"]];
var curRoom="study",prevRoom=null;
function doorSound(){tone(196,0,.09,.05,"triangle");tone(147,.08,.12,.05,"triangle");}
function bindOpen(node,fn,single){
  node.tabIndex=0;node.setAttribute("role","button");
  node.addEventListener("pointerup",function(e){
    document.querySelectorAll(".sel").forEach(function(x){if(x!==node)x.classList.remove("sel");});node.classList.add("sel");
    if(single||e.pointerType!=="mouse"||(node.dataset.last&&Date.now()-node.dataset.last<450)){node.dataset.last=0;fn();}else node.dataset.last=Date.now();
  });
  node.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fn();}});
}
function furnOpen(it){
  if(it.kind==="door")return goRoom(it.to);
  if(it.kind==="desk")return openDesk();
  if(it.kind==="cabinet")return Cabinet.open();
  if(it.kind==="fridge")return Fridge.open();
  if(it.kind==="clock")return DeskClock.open();
  if(it.kind==="window")return lookOut();
  if(it.kind==="counter"){click();return RecipeBox.open();}
  if(it.kind==="frame"){click();Studio.open();var ws=Studio.body&&$(".st-where",Studio.body);if(ws)ws.value="frame";return;}
  var msg={frame:["Wall frame","Stickers go here once the Sticker Studio arrives.","frame"],counter:["Counter","Recipes and household things come later.","counter"]}[it.kind];
  if(!msg)return;click();var f=FURN[msg[2]];
  makeWindow("f-"+it.id,msg[0],'<div class="placeholder"><svg viewBox="'+f.vb+'" width="'+Math.round(f.w*.8)+'" height="'+Math.round(f.h*.8)+'" aria-hidden="true">'+f.svg+'</svg><div>'+msg[1]+'</div></div>',{x:Math.max(12,innerWidth/2-200),y:90,w:400});
}
function openDesk(){var first=$(".acc");if(first)first.focus();}
function furnEl(it){
  if(it.kind==="desk"){
    var d=el("div","deskf");d.dataset.id="desk";
    d.innerHTML='<div class="accs"></div><div class="slab"></div><div class="under"><span class="leg"></span><span class="drawers"><i></i><i></i></span></div><div class="lbl"><span>Desk</span></div>';
    ACCESSORIES.forEach(function(a){var ac=el("div","acc");ac.dataset.id=a[0];ac.setAttribute("aria-label","Open "+a[1]);ac.innerHTML=iconSVG(a[0],52)+'<span></span>';$("span",ac).textContent=a[1];bindOpen(ac,function(){openApp(a[0]);});$(".accs",d).appendChild(ac);});
    return d;
  }
  var f=FURN[it.kind],n=el("div","icon furn z-"+it.zone);n.dataset.id=it.id;n.setAttribute("aria-label",(it.kind==="door"?"Walk ":"Open ")+it.label);n.setAttribute("style",it.pos);
  n.innerHTML='<div class="pic"><svg viewBox="'+f.vb+'" width="'+f.w+'" height="'+f.h+'" aria-hidden="true">'+f.svg+'</svg></div><span></span>';$("span",n).textContent=it.label;
  bindOpen(n,function(){furnOpen(it);},it.kind==="door");
  return n;
}
function drawRoom(){
  var r=$("#room");r.innerHTML='<div class="base"></div><div class="floor"></div><div class="stickers"></div>';
  document.body.classList.remove("r-study","r-kitchen","r-garden");document.body.classList.add("r-"+curRoom);
  ROOMS[curRoom].items.forEach(function(it){r.appendChild(furnEl(it));});
  var t=el("div","icon furn z-floor");t.dataset.id="trash";t.setAttribute("aria-label","Open Trash Pal");
  t.innerHTML='<div class="pic">'+iconSVG("trash",84)+'</div><span>Trash Pal</span>';bindOpen(t,function(){openApp("trash");});r.appendChild(t);
  var rn=$("#roomName");if(rn)rn.textContent=ROOMS[curRoom].name;
  tickClock();TrashPal.refresh();Stickers.redraw();
}
function tickClock(){var c=$('.furn[data-id="clock"]');if(!c)return;var d=new Date(),h=d.getHours()%12,m=d.getMinutes();
  $(".hh",c).setAttribute("transform","rotate("+(h*30+m/2)+" 30 30)");$(".mm",c).setAttribute("transform","rotate("+(m*6)+" 30 30)");}
setInterval(tickClock,30000);
function showRoomWindows(){Object.keys(wins).forEach(function(k){var w=wins[k],r=w.dataset.room;w.style.display=(r==="*"||r===curRoom)?"flex":"none";});}
function goRoom(id){
  if(!ROOMS[id]||id===curRoom)return;prevRoom=curRoom;curRoom=id;doorSound();
  drawRoom();showRoomWindows();setSetting("room",curRoom);
}
function roomMenuItems(){
  var h='<button data-room="study">Study<kbd>Option 1</kbd></button><button data-room="kitchen">Kitchen<kbd>Option 2</kbd></button><button data-room="garden">Garden<kbd>Option 3</kbd></button><button data-back="1"'+(prevRoom?"":" disabled")+'>Back<kbd>Option [</kbd></button><hr>';
  ROOMS[curRoom].items.forEach(function(it){if(it.kind==="door")return;if(it.kind==="desk"){ACCESSORIES.forEach(function(a){h+='<button data-app="'+a[0]+'">'+a[1]+'</button>';});}else{h+='<button data-furn="'+it.id+'">'+it.label+'</button>';if(it.kind==="cabinet")DRAWERS.forEach(function(d){h+='<button class="sub" data-drawer="'+d.id+'">'+d.name+'</button>';});if(it.kind==="fridge")h+='<button class="sub" data-note="1">New note on the Fridge</button>';}});
  return h+'<button data-app="trash">Trash Pal</button>';
}
addEventListener("keydown",function(e){
  if(!e.altKey||e.metaKey||e.ctrlKey)return;var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;
  if(e.code==="Digit1"){e.preventDefault();goRoom("study");}else if(e.code==="Digit2"){e.preventDefault();goRoom("kitchen");}else if(e.code==="Digit3"){e.preventDefault();goRoom("garden");}else if(e.code==="BracketLeft"&&prevRoom){e.preventDefault();goRoom(prevRoom);}
});

function openApp(id){
  var a=APPS.filter(function(x){return x.id===id;})[0];if(!a)return;click();
  if(id==="radio"){var had=!!wins.radio,w=makeWindow("radio","Radio","",wins.radio?null:{x:Math.max(12,innerWidth/2-200),y:80,w:400});if(!had&&window.SomewhereicaRadio)SomewhereicaRadio.mount($(".body",w));return;}
  if(id==="list"){ListMaker.open();return;}
  if(id==="notebook"){Notebook.open();return;}
  if(id==="studio"){Studio.open();return;}
  if(id==="trash"){var hadT=!!wins.trash,tw=makeWindow("trash","Trash Pal","",wins.trash?null:{x:Math.max(12,innerWidth-560),y:Math.max(60,innerHeight-520),w:420});if(!hadT)TrashPal.render($(".body",tw));rummage();return;}
  var art=iconSVG(a.id,88);
  var line="This app arrives at build step "+a.step+".";
  makeWindow(a.id,a.name,'<div class="placeholder">'+art+'<div>'+line+'</div></div>');
}

/* ---------- objects: every list, page, note, sticker and photo is one of these ---------- */
var objListeners=[];
function objEmit(){objListeners.forEach(function(f){try{f();}catch(e){}});}
var Objects={
  onChange:function(f){objListeners.push(f);},
  create:function(type,fields){var now=Date.now(),o={id:type+"-"+now.toString(36)+Math.random().toString(36).slice(2,7),type:type,title:"",data:{},created:now,updated:now,trashed:false};
    Object.keys(fields||{}).forEach(function(k){o[k]=fields[k];});return Objects.put(o).then(function(){return o;});},
  put:function(o){o.updated=Date.now();return tx("objects","readwrite",function(s){s.put(o);}).then(function(){objEmit();return o;});},
  get:function(id){return tx("objects","readonly",function(s){return s.get(id);});},
  all:function(){return allOf("objects").then(function(r){return r.map(function(x){return x.v;});});},
  live:function(type){return Objects.all().then(function(l){return l.filter(function(o){return !o.trashed&&(!type||o.type===type);});});},
  trash:function(id){return Objects.get(id).then(function(o){if(!o||o.trashed)return;o.trashed=true;o.trashedAt=Date.now();return Objects.put(o).then(function(){TrashPal.thrown();});});},
  restore:function(id){return Objects.get(id).then(function(o){if(!o)return;o.trashed=false;delete o.trashedAt;return Objects.put(o).then(function(){TrashPal.say("Knew you'd come back for it.");rummage();});});},
  empty:function(){return Objects.all().then(function(l){var gone=l.filter(function(o){return o.trashed;});return tx("objects","readwrite",function(s){gone.forEach(function(o){s.delete(o.id);});}).then(function(){objEmit();return gone.length;});});}
};
window.Somewhereica={objects:Objects};

/* ---------- Trash Pal ---------- */
var TYPE_NAMES={list:"List",page:"Notebook page",note:"Note",sticker:"Sticker",photo:"Photo",recipe:"Recipe",letter:"Letter"};
function ago(t){var s=Math.round((Date.now()-t)/1000);if(s<60)return "just now";var m=Math.round(s/60);if(m<60)return m+" min ago";var h=Math.round(m/60);if(h<24)return h+(h===1?" hour ago":" hours ago");var d=Math.round(h/24);return d+(d===1?" day ago":" days ago");}
function crumple(){var a=audio();if(!a||muted)return;for(var i=0;i<6;i++){var t=a.currentTime+i*.035+Math.random()*.02,b=a.createBuffer(1,a.sampleRate*.05,a.sampleRate),d=b.getChannelData(0);for(var j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.exp(-j/(a.sampleRate*.008));var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=2500+Math.random()*2500;g.gain.value=.12;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);}}
function rummage(){var a=audio();if(!a||muted)return;for(var i=0;i<9;i++){tone(180+Math.random()*260,i*.06+Math.random()*.03,.05,.03,"square");}crumple();}
function emptySound(){var a=audio();if(!a||muted)return;var s=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*.7,a.sampleRate),d=b.getChannelData(0);for(var j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.sin(Math.PI*j/d.length);var f=a.createBiquadFilter(),g=a.createGain();f.type="bandpass";f.frequency.setValueAtTime(400,a.currentTime);f.frequency.exponentialRampToValueAtTime(3000,a.currentTime+.6);g.gain.value=.14;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start();[0,.08,.15].forEach(function(t){tone(900+Math.random()*500,.62+t,.08,.04,"triangle");});}
var TrashPal={
  count:0,
  say:function(text){
    var ic=document.querySelector('.icon[data-id="trash"]');if(!ic)return;
    var old=document.getElementById("pal-bubble");if(old)old.remove();
    var b=el("div","bubble");b.id="pal-bubble";b.textContent=text;document.body.appendChild(b);
    var r=ic.getBoundingClientRect(),w=b.offsetWidth;
    b.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w+40))+"px";b.style.top=Math.max(40,r.top-b.offsetHeight-14)+"px";
    clearTimeout(TrashPal.bt);TrashPal.bt=setTimeout(function(){b.classList.add("out");setTimeout(function(){b.remove();},400);},3600);
  },
  thrown:function(){crumple();TrashPal.refresh().then(function(n){TrashPal.say(n>=12?"Running out of room for all these gems.":"Ooh. You sure? This one's nice.");});},
  refresh:function(){return Objects.all().then(function(l){var n=l.filter(function(o){return o.trashed;}).length;TrashPal.count=n;
    var ic=document.querySelector('.icon[data-id="trash"]');if(ic){var bd=ic.querySelector(".badge");if(!bd){bd=el("i","badge");ic.querySelector(".pic").appendChild(bd);}bd.textContent=n;bd.hidden=n===0;}
    return n;});},
  render:function(body){
    Objects.all().then(function(l){
      var items=l.filter(function(o){return o.trashed;}).sort(function(a,b){return b.trashedAt-a.trashedAt;});
      body.innerHTML='<div class="pal"><div class="pal-head">'+iconSVG("trash",72)+'<div><b></b><div class="pal-sub"></div></div></div><div class="pal-list"></div><div class="btns"><button class="btn" data-act="empty">Empty Trash...</button></div></div>';
      body.querySelector(".pal-head b").textContent=items.length?(items.length+(items.length===1?" thing":" things")+" in here"):"Empty can";
      body.querySelector(".pal-sub").textContent=items.length?"Recover puts it back where it was.":"Nothing to rummage through. Yet.";
      var list=body.querySelector(".pal-list");
      items.forEach(function(o){
        var row=el("div","pal-row");row.innerHTML='<span class="t"></span><span class="k"></span><button class="btn small">Recover</button>';
        row.querySelector(".t").textContent=o.title||"Untitled";row.querySelector(".k").textContent=(TYPE_NAMES[o.type]||o.type)+", thrown out "+ago(o.trashedAt);
        row.querySelector("button").addEventListener("click",function(){Objects.restore(o.id);});list.appendChild(row);
      });
      var eb=body.querySelector('[data-act="empty"]');eb.disabled=!items.length;
      eb.addEventListener("click",function(){
        dialog("Empty the trash? "+items.length+(items.length===1?" thing":" things")+" will be deleted for good. This can't be undone.",[["Cancel",null],["Empty Trash",function(){Objects.empty().then(function(){emptySound();TrashPal.say("...I kept the good stuff.");});},true]]);
      });
    });
  }
};
Objects.onChange(function(){TrashPal.refresh();if(wins.trash)TrashPal.render($(".body",wins.trash));});

/* ---------- List maker ---------- */
function tick2(on){if(on){tone(1320,0,.06,.05,"triangle");tone(1980,.05,.09,.04,"sine");}else tone(700,0,.05,.03,"triangle");}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
var ListMaker={
  cur:null,lists:[],body:null,saveT:null,hold:0,
  open:function(){
    var had=!!wins.list,w=makeWindow("list","List maker","",wins.list?null:{x:Math.max(12,innerWidth/2-330),y:70,w:620});
    if(had)return;ListMaker.body=$(".body",w);ListMaker.body.classList.add("lm-body");
    ListMaker.body.innerHTML='<div class="lm"><aside class="lm-side"><button class="btn small lm-new">+ New list</button><div class="lm-lists"></div><select class="lm-pick" aria-label="Choose a list"></select></aside><section class="lm-main"></section></div>';
    $(".lm-new",ListMaker.body).addEventListener("click",ListMaker.newList);
    $(".lm-pick",ListMaker.body).addEventListener("change",function(e){ListMaker.select(e.target.value);});
    ListMaker.load(true);
  },
  load:function(first){
    return Objects.live("list").then(function(l){
      ListMaker.lists=l.sort(function(a,b){return b.created-a.created;});
      if(!ListMaker.lists.length&&first){return ListMaker.newList();}
      if(!ListMaker.cur||!ListMaker.lists.some(function(x){return x.id===ListMaker.cur;}))ListMaker.cur=ListMaker.lists[0]&&ListMaker.lists[0].id;
      ListMaker.side();if(first||!$(".lm-main .lm-title",ListMaker.body))ListMaker.main();
    });
  },
  newList:function(){
    ListMaker.flush();ListMaker.hold++;
    return Objects.create("list",{title:"New list",data:{items:[{id:uid(),text:"",done:false}],pinned:false}}).then(function(o){ListMaker.cur=o.id;return ListMaker.load(false).then(function(){ListMaker.main();var t=$(".lm-title",ListMaker.body);if(t){t.focus();t.select();}});}).then(function(){ListMaker.hold--;},function(){ListMaker.hold--;});
  },
  select:function(id){ListMaker.flush();ListMaker.cur=id;ListMaker.side();ListMaker.main();},
  curObj:function(){return ListMaker.lists.filter(function(x){return x.id===ListMaker.cur;})[0];},
  side:function(){
    var box=$(".lm-lists",ListMaker.body),pick=$(".lm-pick",ListMaker.body);if(!box)return;box.innerHTML="";pick.innerHTML="";
    ListMaker.lists.forEach(function(o){
      var items=(o.data.items||[]).filter(function(i){return i.text.trim();}),done=items.filter(function(i){return i.done;}).length;
      var b=el("button","lm-li"+(o.id===ListMaker.cur?" cur":""));b.innerHTML='<span class="n"></span><span class="c"></span>';
      $(".n",b).textContent=o.title||"Untitled";$(".c",b).textContent=items.length?done+"/"+items.length:"";
      b.addEventListener("click",function(){ListMaker.select(o.id);});box.appendChild(b);
      var op=el("option");op.value=o.id;op.textContent=o.title||"Untitled";if(o.id===ListMaker.cur)op.selected=true;pick.appendChild(op);
    });
  },
  main:function(){
    var m=$(".lm-main",ListMaker.body),o=ListMaker.curObj();if(!m)return;m.innerHTML="";
    if(!o){m.innerHTML='<div class="placeholder">'+iconSVG("list",72)+'<div>No lists yet.</div></div>';return;}
    m.innerHTML='<input class="lm-title" maxlength="80" aria-label="List title"><div class="lm-items"></div><button class="lm-add">+ Add item</button><div class="lm-foot"><span class="lm-done"></span><span class="sp"></span><button class="btn small" data-a="clear">Clear done</button><button class="btn small" data-a="pin"></button><button class="btn small" data-a="trash">Throw out</button></div>';
    var title=$(".lm-title",m);title.value=o.title;title.addEventListener("input",function(){o.title=title.value;ListMaker.save(true);});
    title.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();var f=m.querySelector(".lm-item input[type=text]");if(f)f.focus();}});
    (o.data.items||[]).forEach(function(it){ListMaker.row(o,it);});
    $(".lm-add",m).addEventListener("click",function(){ListMaker.addItem(o,null);});
    m.querySelectorAll(".lm-foot [data-a]").forEach(function(b){b.addEventListener("click",function(){ListMaker.action(b.dataset.a);});});
    ListMaker.foot();
  },
  row:function(o,it,after){
    var items=$(".lm-items",ListMaker.body),r=el("div","lm-item"+(it.done?" done":""));r.dataset.id=it.id;
    r.innerHTML='<button class="lm-check" role="checkbox"></button><input type="text" maxlength="200" aria-label="List item" placeholder="Something to do"><button class="lm-x" aria-label="Remove item">&times;</button>';
    var cb=$(".lm-check",r),tx=$("input",r);tx.value=it.text;cb.setAttribute("aria-checked",it.done?"true":"false");
    cb.addEventListener("click",function(){it.done=!it.done;r.classList.toggle("done",it.done);cb.setAttribute("aria-checked",it.done?"true":"false");tick2(it.done);ListMaker.save();ListMaker.foot();ListMaker.cheer(o);});
    tx.addEventListener("input",function(){it.text=tx.value;ListMaker.save(true);});
    tx.addEventListener("keydown",function(e){
      if(e.key==="Enter"){e.preventDefault();ListMaker.addItem(o,it);}
      else if(e.key==="Backspace"&&tx.value===""&&o.data.items.length>1){e.preventDefault();var prev=r.previousElementSibling;ListMaker.removeItem(o,it,r);if(prev){var p=$("input",prev);p.focus();p.setSelectionRange(p.value.length,p.value.length);}}
      else if(e.key==="ArrowUp"&&r.previousElementSibling){e.preventDefault();$("input",r.previousElementSibling).focus();}
      else if(e.key==="ArrowDown"&&r.nextElementSibling){e.preventDefault();$("input",r.nextElementSibling).focus();}
    });
    $(".lm-x",r).addEventListener("click",function(){ListMaker.removeItem(o,it,r);});
    if(after){var ar=items.querySelector('[data-id="'+after.id+'"]');ar.after(r);}else items.appendChild(r);
    return r;
  },
  addItem:function(o,after){var it={id:uid(),text:"",done:false},i=after?o.data.items.indexOf(after)+1:o.data.items.length;o.data.items.splice(i,0,it);var r=ListMaker.row(o,it,after);$("input",r).focus();ListMaker.save();ListMaker.foot();},
  removeItem:function(o,it,r){o.data.items.splice(o.data.items.indexOf(it),1);r.remove();ListMaker.save();ListMaker.foot();},
  foot:function(){var o=ListMaker.curObj();if(!o)return;var items=o.data.items.filter(function(i){return i.text.trim();}),done=items.filter(function(i){return i.done;}).length;
    var d=$(".lm-done",ListMaker.body);if(d)d.textContent=items.length?done+" of "+items.length+" done":"";
    var p=$('.lm-foot [data-a="pin"]',ListMaker.body);if(p)p.textContent=o.data.pinned?"On the Fridge":"Pin to Fridge";},
  cheer:function(o){var items=o.data.items.filter(function(i){return i.text.trim();});if(items.length>1&&items.every(function(i){return i.done;})){[0,.09,.18,.3].forEach(function(t,i){tone([784,988,1175,1568][i],t,.25,.05,"triangle");});
    var f=$(".lm-done",ListMaker.body);if(f){f.textContent="All done. Nice.";f.classList.add("yay");setTimeout(function(){f.classList.remove("yay");ListMaker.foot();},2200);}}},
  action:function(a){var o=ListMaker.curObj();if(!o)return;
    if(a==="clear"){var before=o.data.items.length;o.data.items=o.data.items.filter(function(i){return !i.done;});if(!o.data.items.length)o.data.items.push({id:uid(),text:"",done:false});if(o.data.items.length!==before){ListMaker.save();ListMaker.main();}}
    else if(a==="pin"){o.data.pinned=!o.data.pinned;click();ListMaker.save();ListMaker.foot();}
    else if(a==="trash"){ListMaker.flush();ListMaker.hold++;Objects.trash(o.id).then(function(){ListMaker.cur=null;return ListMaker.load(false);}).then(function(){ListMaker.main();ListMaker.hold--;},function(){ListMaker.hold--;});}
  },
  save:function(soft){var o=ListMaker.curObj();if(!o)return;clearTimeout(ListMaker.saveT);ListMaker.pending=o;ListMaker.saveT=setTimeout(ListMaker.flush,soft?400:0);if(!soft)ListMaker.side();},
  flush:function(){clearTimeout(ListMaker.saveT);var o=ListMaker.pending;ListMaker.pending=null;if(!o)return;ListMaker.hold++;Objects.put(o).then(function(){ListMaker.hold--;ListMaker.side();},function(){ListMaker.hold--;});}
};
Objects.onChange(function(){if(wins.list&&ListMaker.body&&!ListMaker.hold&&!ListMaker.pending){Objects.live("list").then(function(l){var had=ListMaker.lists.map(function(x){return x.id;}).join();var now=l.map(function(x){return x.id;}).sort().join();if(had.split(",").sort().join()!==now)ListMaker.load(false).then(function(){ListMaker.main();});});}});
addEventListener("pagehide",function(){ListMaker.flush();});

/* ---------- Notebook (grid paper) ---------- */
var Notebook={
  cur:null,pages:[],body:null,saveT:null,pending:null,hold:0,
  open:function(){
    var had=!!wins.notebook,w=makeWindow("notebook","Notebook","",wins.notebook?null:{x:Math.max(12,innerWidth/2-300),y:90,w:640});
    if(had)return;Notebook.body=$(".body",w);Notebook.body.classList.add("lm-body");
    Notebook.body.innerHTML='<div class="lm nb"><aside class="lm-side"><button class="btn small nb-new">+ New page</button><div class="lm-lists"></div><select class="lm-pick" aria-label="Choose a page"></select></aside><section class="nb-main"></section></div>';
    $(".nb-new",Notebook.body).addEventListener("click",Notebook.newPage);
    $(".lm-pick",Notebook.body).addEventListener("change",function(e){Notebook.select(e.target.value);});
    Notebook.load(true);
  },
  load:function(first){
    return Objects.live("page").then(function(l){
      Notebook.pages=l.sort(function(a,b){return b.created-a.created;});
      if(!Notebook.pages.length&&first)return Notebook.newPage();
      if(!Notebook.cur||!Notebook.pages.some(function(x){return x.id===Notebook.cur;}))Notebook.cur=Notebook.pages[0]&&Notebook.pages[0].id;
      Notebook.side();if(first||!$(".nb-title",Notebook.body))Notebook.main();
    });
  },
  newPage:function(){
    Notebook.flush();Notebook.hold++;
    return Objects.create("page",{title:"",data:{text:"",pinned:false}}).then(function(o){Notebook.cur=o.id;return Notebook.load(false).then(function(){Notebook.main();var t=$(".nb-title",Notebook.body);if(t)t.focus();});}).then(function(){Notebook.hold--;},function(){Notebook.hold--;});
  },
  select:function(id){Notebook.flush();Notebook.cur=id;Notebook.side();Notebook.main();},
  curObj:function(){return Notebook.pages.filter(function(x){return x.id===Notebook.cur;})[0];},
  dateOf:function(t){var d=new Date(t);return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]+", "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getDate()+", "+d.getFullYear();},
  side:function(){
    var box=$(".lm-lists",Notebook.body),pick=$(".lm-pick",Notebook.body);if(!box)return;box.innerHTML="";pick.innerHTML="";
    Notebook.pages.forEach(function(o){
      var b=el("button","lm-li"+(o.id===Notebook.cur?" cur":""));b.innerHTML='<span class="n"></span><span class="c"></span>';
      var d=new Date(o.created);$(".n",b).textContent=o.title||"Untitled page";$(".c",b).textContent=(d.getMonth()+1)+"/"+d.getDate();
      b.addEventListener("click",function(){Notebook.select(o.id);});box.appendChild(b);
      var op=el("option");op.value=o.id;op.textContent=o.title||"Untitled page";if(o.id===Notebook.cur)op.selected=true;pick.appendChild(op);
    });
  },
  main:function(){
    var m=$(".nb-main",Notebook.body),o=Notebook.curObj();if(!m)return;m.innerHTML="";
    if(!o){m.innerHTML='<div class="placeholder">'+iconSVG("notebook",72)+'<div>No pages yet.</div></div>';return;}
    m.innerHTML='<div class="nb-paper"><div class="nb-date"></div><input class="nb-title" maxlength="80" placeholder="Title" aria-label="Page title"><textarea class="nb-text" aria-label="Page" placeholder="Start writing..."></textarea></div><div class="lm-foot"><span class="lm-done nb-count"></span><span class="sp"></span><button class="btn small" data-a="pin"></button><button class="btn small" data-a="trash">Throw out</button></div>';
    $(".nb-date",m).textContent=Notebook.dateOf(o.created);
    var title=$(".nb-title",m),text=$(".nb-text",m);title.value=o.title;text.value=o.data.text||"";
    title.addEventListener("input",function(){o.title=title.value;Notebook.save(true);Notebook.sideSoon();});
    title.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();text.focus();}});
    text.addEventListener("input",function(){o.data.text=text.value;Notebook.save(true);Notebook.count();});
    m.querySelectorAll(".lm-foot [data-a]").forEach(function(b){b.addEventListener("click",function(){Notebook.action(b.dataset.a);});});
    Notebook.count();
  },
  sideSoon:function(){clearTimeout(Notebook.sideT);Notebook.sideT=setTimeout(Notebook.side,300);},
  count:function(){var o=Notebook.curObj();if(!o)return;var w=(o.data.text||"").trim().split(/\s+/).filter(Boolean).length;var c=$(".nb-count",Notebook.body);if(c)c.textContent=w+(w===1?" word":" words");
    var p=$('.lm-foot [data-a="pin"]',Notebook.body);if(p)p.textContent=o.data.pinned?"On the Fridge":"Pin to Fridge";},
  action:function(a){var o=Notebook.curObj();if(!o)return;
    if(a==="pin"){o.data.pinned=!o.data.pinned;click();Notebook.save();Notebook.count();}
    else if(a==="trash"){Notebook.flush();Notebook.hold++;Objects.trash(o.id).then(function(){Notebook.cur=null;return Notebook.load(false);}).then(function(){Notebook.main();Notebook.hold--;},function(){Notebook.hold--;});}
  },
  save:function(soft){var o=Notebook.curObj();if(!o)return;clearTimeout(Notebook.saveT);Notebook.pending=o;Notebook.saveT=setTimeout(Notebook.flush,soft?400:0);},
  flush:function(){clearTimeout(Notebook.saveT);var o=Notebook.pending;Notebook.pending=null;if(!o)return;Notebook.hold++;Objects.put(o).then(function(){Notebook.hold--;},function(){Notebook.hold--;});}
};
Objects.onChange(function(){if(wins.notebook&&Notebook.body&&!Notebook.hold&&!Notebook.pending){Objects.live("page").then(function(l){var had=Notebook.pages.map(function(x){return x.id;}).sort().join(),now=l.map(function(x){return x.id;}).sort().join();if(had!==now)Notebook.load(false).then(function(){Notebook.main();});});}});
addEventListener("pagehide",function(){Notebook.flush();});

/* ---------- filing cabinet: drawers of papers, open on the desk, drag a paper in to file it ---------- */
var DRAWERS=[
 {id:"list",name:"Lists",empty:"No lists filed yet."},
 {id:"page",name:"Notebook pages",short:"Pages",empty:"No notebook pages filed yet."},
 {id:"sticker",name:"Stickers",empty:"No stickers yet. The Sticker Studio makes them."},
 {id:"photo",name:"Photos",empty:"No photos filed yet."},
 {id:"recipe",name:"Recipes",empty:"No recipes yet. The recipe box on the Kitchen counter keeps them."},
 {id:"letter",name:"Letters",empty:"No letters yet. Take one inside from the postbox outside."}
];
var PAPERS={list:function(){ListMaker.flush();},notebook:function(){Notebook.flush();}};
function drawerSound(){var a=audio();if(!a||muted)return;var b=a.createBuffer(1,a.sampleRate*.22,a.sampleRate),d=b.getChannelData(0);for(var j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.sin(Math.PI*j/d.length)*.6;var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="lowpass";f.frequency.value=900;g.gain.value=.16;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start();tone(110,.2,.12,.07,"triangle");}
var Cabinet={
  drawer:"list",
  open:function(drawer){
    if(curRoom!=="study")goRoom("study");
    if(drawer)Cabinet.drawer=drawer;drawerSound();
    var had=!!wins["f-cabinet"],w=makeWindow("f-cabinet","Filing cabinet","",had?null:{x:Math.max(12,Math.min(innerWidth-572,innerWidth*.06)),y:70,w:560});
    if(!had){$(".body",w).classList.add("lm-body");$(".body",w).innerHTML='<div class="cab"><div class="cab-drawers" role="tablist" aria-label="Drawers"></div><div class="cab-main"><div class="cab-head"><b></b><span></span></div><div class="cab-list" role="list"></div><div class="cab-hint">Double-click a paper to open it on the desk. Drag a list or page window onto the cabinet to file it.</div></div></div>';}
    Cabinet.render();
  },
  render:function(){
    var w=wins["f-cabinet"];if(!w)return;
    Objects.live().then(function(all){
      var box=$(".cab-drawers",w);box.innerHTML="";
      DRAWERS.forEach(function(d){
        var n=all.filter(function(o){return o.type===d.id;}).length,b=el("button","cab-drawer"+(d.id===Cabinet.drawer?" out":""));
        b.setAttribute("role","tab");b.setAttribute("aria-selected",d.id===Cabinet.drawer?"true":"false");b.dataset.drawer=d.id;
        b.innerHTML='<span class="plate"></span><span class="handle"></span><span class="cnt"></span>';$(".plate",b).innerHTML='<span class="full"></span><span class="short"></span>';$(".plate .full",b).textContent=d.name;$(".plate .short",b).textContent=d.short||d.name;$(".cnt",b).textContent=n;
        b.addEventListener("click",function(){if(Cabinet.drawer===d.id)return;Cabinet.drawer=d.id;drawerSound();Cabinet.render();});box.appendChild(b);
      });
      var d=DRAWERS.filter(function(x){return x.id===Cabinet.drawer;})[0],items=all.filter(function(o){return o.type===d.id;}).sort(function(a,b){return b.updated-a.updated;});
      $(".cab-head b",w).textContent=d.name;$(".cab-head span",w).textContent=items.length?items.length+(items.length===1?" paper":" papers"):"";
      var list=$(".cab-list",w);list.innerHTML="";
      if(!items.length){list.innerHTML='<div class="cab-empty"></div>';$(".cab-empty",list).textContent=d.empty;return;}
      items.forEach(function(o){
        var r=el("div","cab-row");r.setAttribute("role","listitem");r.dataset.id=o.id;r.innerHTML='<span class="t"></span><span class="k"></span>';
        $(".t",r).textContent=o.title||(o.type==="page"?"Untitled page":"Untitled");
        var bits=[];if(o.type==="list"){var it=(o.data.items||[]).filter(function(i){return i.text.trim();});bits.push(it.filter(function(i){return i.done;}).length+" of "+it.length+" done");}
        if(o.type==="page"){var wc=(o.data.text||"").trim().split(/\s+/).filter(Boolean).length;bits.push(wc+(wc===1?" word":" words"));}
        if(o.type==="sticker"){var sc=Stickers.count(o.id);bits.push(sc?"stuck in "+sc+(sc===1?" place":" places"):"in the album");var im=el("img","cab-thumb");im.alt="";im.src=stickerURL(o.data.px);r.insertBefore(im,r.firstChild);r.classList.add("has-thumb");}
        if(o.type==="recipe"){var ln=(o.data.text||"").split("\n").filter(function(x){return x.trim();}).length;bits.push(ln+(ln===1?" line":" lines"));}
        if(o.type==="letter"){bits.push("from "+((o.data&&o.data.from)||"Somewhereica")+(o.data&&o.data.date?", "+o.data.date:""));}
        else bits.push("edited "+ago(o.updated));if(o.data&&o.data.pinned)bits.push("on the Fridge");
        $(".k",r).textContent=bits.join(", ");
        bindOpen(r,function(){Cabinet.take(o);});list.appendChild(r);
      });
    });
  },
  take:function(o){
    var room=o.type==="recipe"?"kitchen":"study";if(curRoom!==room)goRoom(room);openPaper(o);
  },
  file:function(id){
    if(PAPERS[id])PAPERS[id]();closeWindow(id);drawerSound();
    var c=$('.furn[data-id="cabinet"]');if(c){c.classList.add("filed");setTimeout(function(){c.classList.remove("filed");},500);}
    Cabinet.render();
  }
};
Objects.onChange(function(){if(wins["f-cabinet"])Cabinet.render();});

/* ---------- the Fridge: a glance board, pinned papers and notes held on with magnets ---------- */
var MAGNETS=["#c2603d","#2a7f86","#ffff55","#3a4a8a","#b7c96a","#d98fa6"];
function hashN(s,n){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%n;}
function magnetSound(){tone(1900,0,.025,.07,"square");tone(420,.012,.09,.06,"triangle");}
function fridgeDoorSound(){tone(220,0,.12,.05,"sine");tone(165,.05,.18,.04,"sine");}
function openPaper(o){
  click();
  if(o.type==="list"){if(wins.list){openApp("list");ListMaker.select(o.id);}else{ListMaker.cur=o.id;openApp("list");}}
  else if(o.type==="page"){if(wins.notebook){openApp("notebook");Notebook.select(o.id);}else{Notebook.cur=o.id;openApp("notebook");}}
  else if(o.type==="sticker")Studio.open(o.id);
  else if(o.type==="recipe")RecipeBox.open(o.id);
  else if(o.type==="letter")openLetter(o);
}
var Drops={
  hover:function(x,y){var hit=null;["cabinet","fridge"].forEach(function(k){var c=$('.furn[data-id="'+k+'"]');if(!c)return;var r=c.getBoundingClientRect(),on=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;c.classList.toggle("drop",on);if(on)hit=k;});return hit;}
};
var Fridge={
  pos:{},hold:0,loaded:false,
  open:function(){
    if(curRoom!=="kitchen")goRoom("kitchen");
    var had=!!wins["f-fridge"],w=makeWindow("f-fridge","The Fridge","",had?null:{x:Math.max(12,innerWidth/2-290),y:50,w:580});
    if(!had){fridgeDoorSound();var b=$(".body",w);b.classList.add("fr-body");b.innerHTML='<div class="fdoor"><div class="fhandle"></div><div class="fcards"></div><div class="fempty"></div><button class="btn small fnew">+ Note</button></div>';$(".fnew",w).addEventListener("click",function(){Fridge.newNote();});}
    var p=Fridge.loaded?Promise.resolve(Fridge.pos):getSetting("fridge");
    return p.then(function(v){Fridge.pos=v||{};Fridge.loaded=true;return Fridge.render();});
  },
  items:function(){return Objects.live().then(function(l){return l.filter(function(o){return o.type==="note"||((o.type==="list"||o.type==="page")&&o.data&&o.data.pinned);});});},
  maxZ:function(){var m=1;Object.keys(Fridge.pos).forEach(function(k){m=Math.max(m,Fridge.pos[k].z||1);});return m;},
  freeSpot:function(n){var x=4+(n%3)*32,y=6+Math.floor(n/3)%3*31;return {x:x,y:y,z:Fridge.maxZ()+1};},
  render:function(){
    var w=wins["f-fridge"];if(!w)return Promise.resolve();var box=$(".fcards",w);
    return Fridge.items().then(function(items){
      var keep={};items.forEach(function(o){keep[o.id]=1;});
      box.querySelectorAll(".fcard").forEach(function(c){if(!keep[c.dataset.id])c.remove();});
      items.sort(function(a,b){return a.created-b.created;}).forEach(function(o,i){
        var c=box.querySelector('.fcard[data-id="'+o.id+'"]');if(!c){c=Fridge.card(o);box.appendChild(c);}
        Fridge.fill(c,o);
        if(!Fridge.pos[o.id]){Fridge.pos[o.id]=Fridge.freeSpot(i);setSetting("fridge",Fridge.pos);}
        var p=Fridge.pos[o.id];c.style.left=p.x+"%";c.style.top=p.y+"%";c.style.zIndex=p.z||1;
      });
      Stickers.drawInto(box,"fridge");
      $(".fempty",w).textContent=(items.length||Stickers.places.some(function(p){return p.where==="fridge"&&Stickers.objs[p.sid];}))?"":"Nothing on the fridge yet. Pin a list or a page, add a note, or stick a sticker.";
    });
  },
  card:function(o){
    var c=el("div","fcard t-"+o.type);c.dataset.id=o.id;c.style.setProperty("--rot",(hashN(o.id,7)-3)+"deg");
    c.innerHTML='<i class="mag"></i><button class="fx"></button><div class="fc"></div>';$(".mag",c).style.background=MAGNETS[hashN(o.id+"m",MAGNETS.length)];
    var fx=$(".fx",c);fx.innerHTML="&times;";
    if(o.type==="note"){
      fx.setAttribute("aria-label","Throw out this note");fx.addEventListener("click",function(){Objects.trash(o.id);});
      $(".fc",c).innerHTML='<textarea class="fnote" maxlength="400" aria-label="Note" placeholder="Write a note..."></textarea>';
      var ta=$("textarea",c),st=null;ta.value=o.data.text||"";
      ta.addEventListener("input",function(){o.data.text=ta.value;o.title=(ta.value.trim().split("\n")[0]||"Note").slice(0,40);clearTimeout(st);st=setTimeout(function(){Fridge.hold++;Objects.put(o).then(function(){Fridge.hold--;},function(){Fridge.hold--;});},400);});
    }else{
      fx.setAttribute("aria-label","Take it off the fridge");fx.addEventListener("click",function(){magnetSound();Fridge.setPinned(o.id,o.type,false);});
      c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label","Open "+(o.title||"paper"));
      c.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();openPaper(o);}});
    }
    Fridge.drag(c,o);
    return c;
  },
  fill:function(c,o){
    if(o.type==="note"){var ta=$("textarea",c);if(document.activeElement!==ta&&ta.value!==(o.data.text||""))ta.value=o.data.text||"";return;}
    var fc=$(".fc",c);fc.innerHTML="<b></b>";$("b",fc).textContent=o.title||(o.type==="page"?"Untitled page":"Untitled");
    if(o.type==="list"){var items=(o.data.items||[]).filter(function(i){return i.text.trim();}),ul=el("ul");
      items.slice(0,6).forEach(function(i){var li=el("li",i.done?"done":"");li.textContent=i.text;ul.appendChild(li);});
      fc.appendChild(ul);if(items.length>6){var m=el("div","more");m.textContent="+ "+(items.length-6)+" more";fc.appendChild(m);}
      if(!items.length){var e=el("div","more");e.textContent="Empty list";fc.appendChild(e);}}
    else{var p=el("p");var t=(o.data.text||"").trim();p.textContent=t.length>170?t.slice(0,170)+"...":(t||"Blank page");fc.appendChild(p);}
  },
  drag:function(c,o){
    var sx,sy,ox,oy,down=false,moved=false,last=0;
    c.addEventListener("pointerdown",function(e){var tg=e.target.tagName;if(tg==="TEXTAREA"||tg==="BUTTON")return;down=true;moved=false;sx=e.clientX;sy=e.clientY;ox=c.offsetLeft;oy=c.offsetTop;c.setPointerCapture(e.pointerId);
      var z=Fridge.maxZ()+1;Fridge.pos[o.id]=Fridge.pos[o.id]||{x:0,y:0};Fridge.pos[o.id].z=z;c.style.zIndex=z;});
    c.addEventListener("pointermove",function(e){if(!down)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.abs(dx)+Math.abs(dy)<5)return;
      if(!moved){moved=true;c.classList.add("dragging");}
      var box=c.parentNode,bw=box.clientWidth,bh=box.clientHeight;
      var x=Math.min(bw-c.offsetWidth,Math.max(0,ox+dx)),y=Math.min(bh-c.offsetHeight*.6,Math.max(0,oy+dy));
      c.style.left=(x/bw*100)+"%";c.style.top=(y/bh*100)+"%";});
    c.addEventListener("pointerup",function(e){if(!down)return;down=false;c.classList.remove("dragging");
      if(moved){var p=Fridge.pos[o.id];p.x=parseFloat(c.style.left);p.y=parseFloat(c.style.top);setSetting("fridge",Fridge.pos);magnetSound();return;}
      setSetting("fridge",Fridge.pos);
      if(o.type==="note"){var ta=$("textarea",c);if(ta)ta.focus();return;}
      if(e.pointerType!=="mouse"||Date.now()-last<450){last=0;openPaper(o);}else last=Date.now();});
  },
  setPinned:function(id,type,val){
    var mod=type==="list"?ListMaker:Notebook,open=wins[type==="list"?"list":"notebook"],m=open?(type==="list"?ListMaker.lists:Notebook.pages).filter(function(x){return x.id===id;})[0]:null;
    if(m){mod.flush();m.data.pinned=val;return Objects.put(m).then(function(){if(mod.cur===id){if(type==="list")ListMaker.foot();else Notebook.count();}});}
    return Objects.get(id).then(function(o){if(!o)return;o.data.pinned=val;return Objects.put(o);});
  },
  pinFrom:function(winId){
    var o=winId==="list"?ListMaker.curObj():Notebook.curObj();if(!o)return;magnetSound();
    var f=$('.furn[data-id="fridge"]');if(f){f.classList.add("filed");setTimeout(function(){f.classList.remove("filed");},500);}
    if(!o.data.pinned)Fridge.setPinned(o.id,o.type,true);
  },
  newNote:function(){
    var go=wins["f-fridge"]&&curRoom==="kitchen"?Promise.resolve():Fridge.open();
    return go.then(function(){Fridge.hold++;return Objects.create("note",{title:"Note",data:{text:""}});}).then(function(o){
      Fridge.pos[o.id]=Fridge.freeSpot(Object.keys(Fridge.pos).length);setSetting("fridge",Fridge.pos);Fridge.hold--;magnetSound();
      return Fridge.render().then(function(){var ta=document.querySelector('.fcard[data-id="'+o.id+'"] textarea');if(ta)ta.focus();});
    },function(){Fridge.hold--;});
  }
};
Objects.onChange(function(){if(wins["f-fridge"]&&!Fridge.hold)Fridge.render();});

/* ---------- Sticker Studio and stickers: 24x24 pixel art, stuck on walls, the frame and the fridge ---------- */
var PALETTE=["#000000","#ffffff","#ffff55","#1b1f3b","#3a4a8a","#6f8fd6","#2a7f86","#7fd1c7","#3f6e3a","#b7c96a","#e0b25a","#c2603d","#7a2f4a","#d98fa6","#8a8478","#d9d4c7"];
var SN=24,BLANK=new Array(SN*SN+1).join(".");
var urlCache={};
function stickerURL(px){
  if(urlCache[px])return urlCache[px];
  var c=document.createElement("canvas");c.width=SN;c.height=SN;var g=c.getContext("2d");
  for(var i=0;i<px.length;i++){var ch=px[i];if(ch===".")continue;g.fillStyle=PALETTE[parseInt(ch,16)];g.fillRect(i%SN,Math.floor(i/SN),1,1);}
  var u=c.toDataURL("image/png");urlCache[px]=u;return u;
}
function peelSound(){var a=audio();if(!a||muted)return;var b=a.createBuffer(1,a.sampleRate*.12,a.sampleRate),d=b.getChannelData(0);for(var j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length);var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="highpass";f.frequency.value=3000;g.gain.value=.08;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start();tone(600,.1,.06,.05,"triangle");}
var WHERE_NAMES={"wall-study":"Study wall","wall-kitchen":"Kitchen wall","wall-garden":"Garden fence",frame:"Wall frame",fridge:"Fridge door"};
var Stickers={
  places:[],objs:{},
  load:function(){return getSetting("stickers").then(function(v){Stickers.places=(v&&v.list)||[];return Stickers.refresh();});},
  save:function(){setSetting("stickers",{list:Stickers.places});},
  refresh:function(){return Objects.all().then(function(l){var all={};Stickers.objs={};l.forEach(function(o){if(o.type!=="sticker")return;all[o.id]=1;if(!o.trashed)Stickers.objs[o.id]=o;});
    var n=Stickers.places.length;Stickers.places=Stickers.places.filter(function(p){return all[p.sid];});if(Stickers.places.length!==n)Stickers.save();Stickers.redraw();});},
  redraw:function(){Stickers.drawInto($("#room .stickers"),"wall-"+curRoom);Stickers.drawFrame();if(wins["f-fridge"]){var b=$(".fcards",wins["f-fridge"]);if(b)Stickers.drawInto(b,"fridge");}},
  count:function(sid){return Stickers.places.filter(function(p){return p.sid===sid;}).length;},
  place:function(sid,where,x,y){
    if(where==="frame")Stickers.places=Stickers.places.filter(function(p){return p.where!=="frame";});
    if(x===undefined){x=10+Math.random()*70;y=where==="fridge"?55+Math.random()*25:12+Math.random()*50;}
    Stickers.places.push({pid:uid(),sid:sid,where:where,x:x,y:y});Stickers.save();peelSound();Stickers.redraw();
    if(Studio.body)Studio.foot();
  },
  peel:function(pid){Stickers.places=Stickers.places.filter(function(p){return p.pid!==pid;});Stickers.save();peelSound();Stickers.redraw();if(Studio.body)Studio.foot();},
  drawFrame:function(){var f=$('.furn[data-id="frame"] .pic');if(!f)return;var old=$(".framestk",f);if(old)old.remove();
    var p=Stickers.places.filter(function(x){return x.where==="frame"&&Stickers.objs[x.sid];})[0];if(!p)return;
    var im=el("img","framestk");im.alt=Stickers.objs[p.sid].title||"Sticker";im.src=stickerURL(Stickers.objs[p.sid].data.px);f.appendChild(im);},
  drawInto:function(box,where){
    if(!box)return;var items=Stickers.places.filter(function(p){return p.where===where&&Stickers.objs[p.sid];}),keep={};
    items.forEach(function(p){keep[p.pid]=1;});
    box.querySelectorAll(":scope > .stk").forEach(function(e){if(!keep[e.dataset.pid])e.remove();});
    items.forEach(function(p){
      var e=box.querySelector(':scope > .stk[data-pid="'+p.pid+'"]');
      if(!e){e=el("div","stk");e.dataset.pid=p.pid;e.innerHTML='<img alt=""><button class="fx" aria-label="Peel off this sticker">&times;</button>';
        $(".fx",e).addEventListener("click",function(ev){ev.stopPropagation();Stickers.peel(p.pid);});Stickers.drag(e,p);box.appendChild(e);}
      var o=Stickers.objs[p.sid],im=$("img",e);im.src=stickerURL(o.data.px);im.alt=o.title||"Sticker";e.title=o.title||"Sticker";
      e.style.left=p.x+"%";e.style.top=p.y+"%";e.style.setProperty("--rot",(hashN(p.pid,9)-4)+"deg");
    });
  },
  drag:function(e,p){
    var sx,sy,ox,oy,down=false,moved=false,last=0;
    e.addEventListener("pointerdown",function(ev){if(ev.target.tagName==="BUTTON")return;ev.stopPropagation();down=true;moved=false;sx=ev.clientX;sy=ev.clientY;ox=e.offsetLeft;oy=e.offsetTop;e.setPointerCapture(ev.pointerId);
      document.querySelectorAll(".stk.on").forEach(function(x){if(x!==e)x.classList.remove("on");});e.classList.add("on");e.parentNode.appendChild(e);});
    e.addEventListener("pointermove",function(ev){if(!down)return;var dx=ev.clientX-sx,dy=ev.clientY-sy;if(!moved&&Math.abs(dx)+Math.abs(dy)<5)return;moved=true;e.classList.add("dragging");
      var b=e.parentNode,bw=b.clientWidth,bh=b.clientHeight,x=Math.min(bw-e.offsetWidth,Math.max(0,ox+dx)),y=Math.min(bh-e.offsetHeight,Math.max(0,oy+dy));
      e.style.left=(x/bw*100)+"%";e.style.top=(y/bh*100)+"%";});
    e.addEventListener("pointerup",function(ev){if(!down)return;down=false;e.classList.remove("dragging");
      if(moved){p.x=parseFloat(e.style.left);p.y=parseFloat(e.style.top);Stickers.places=Stickers.places.filter(function(q){return q.pid!==p.pid;});Stickers.places.push(p);Stickers.save();peelSound();return;}
      if(ev.pointerType==="mouse"&&Date.now()-last<450){last=0;Studio.open(p.sid);}else last=Date.now();});
  }
};
document.addEventListener("pointerdown",function(e){if(!e.target.closest(".stk"))document.querySelectorAll(".stk.on").forEach(function(x){x.classList.remove("on");});});
Objects.onChange(function(){Stickers.refresh();});

var Studio={
  cur:null,list:[],body:null,tool:"pencil",color:0,undo:[],saveT:null,pending:null,hold:0,
  open:function(id){
    var had=!!wins.studio,w=makeWindow("studio","Sticker Studio","",had?null:{x:Math.max(12,innerWidth/2-360),y:56,w:720});
    if(id)Studio.cur=id;
    if(had){if(id){Studio.flush();Studio.side();Studio.main();}return;}
    Studio.body=$(".body",w);Studio.body.classList.add("lm-body");
    Studio.body.innerHTML='<div class="lm stu"><aside class="lm-side"><button class="btn small st-new">+ New sticker</button><div class="lm-lists st-album"></div><select class="lm-pick" aria-label="Choose a sticker"></select></aside><section class="st-main"></section></div>';
    $(".st-new",Studio.body).addEventListener("click",Studio.newSticker);
    $(".lm-pick",Studio.body).addEventListener("change",function(e){Studio.select(e.target.value);});
    Studio.load(true);
  },
  load:function(first){
    return Objects.live("sticker").then(function(l){
      Studio.list=l.sort(function(a,b){return b.created-a.created;});
      if(!Studio.list.length&&first)return Studio.newSticker();
      if(!Studio.cur||!Studio.list.some(function(x){return x.id===Studio.cur;}))Studio.cur=Studio.list[0]&&Studio.list[0].id;
      Studio.side();if(first||!$(".st-canvas",Studio.body))Studio.main();
    });
  },
  newSticker:function(){
    Studio.flush();Studio.hold++;
    return Objects.create("sticker",{title:"New sticker",data:{w:SN,h:SN,px:BLANK}}).then(function(o){Studio.cur=o.id;return Studio.load(false).then(function(){Studio.main();var t=$(".st-name",Studio.body);if(t){t.focus();t.select();}});}).then(function(){Studio.hold--;},function(){Studio.hold--;});
  },
  curObj:function(){return Studio.list.filter(function(x){return x.id===Studio.cur;})[0];},
  select:function(id){Studio.flush();Studio.cur=id;Studio.undo=[];Studio.side();Studio.main();},
  side:function(){
    var box=$(".st-album",Studio.body),pick=$(".lm-pick",Studio.body);if(!box)return;box.innerHTML="";pick.innerHTML="";
    Studio.list.forEach(function(o){
      var b=el("button","lm-li st-li"+(o.id===Studio.cur?" cur":""));b.innerHTML='<img alt=""><span class="n"></span>';$("img",b).src=stickerURL(o.data.px);$(".n",b).textContent=o.title||"Untitled";
      b.addEventListener("click",function(){Studio.select(o.id);});box.appendChild(b);
      var op=el("option");op.value=o.id;op.textContent=o.title||"Untitled";if(o.id===Studio.cur)op.selected=true;pick.appendChild(op);
    });
  },
  main:function(){
    var m=$(".st-main",Studio.body),o=Studio.curObj();if(!m)return;m.innerHTML="";
    if(!o){m.innerHTML='<div class="placeholder">'+iconSVG("studio",72)+'<div>No stickers yet.</div></div>';return;}
    m.innerHTML='<input class="lm-title st-name" maxlength="40" aria-label="Sticker name"><div class="st-work"><div class="st-board"><canvas class="st-canvas" width="'+SN+'" height="'+SN+'" aria-label="Drawing grid"></canvas><div class="st-grid"></div></div><div class="st-tools"><div class="st-toolrow" role="toolbar" aria-label="Tools"></div><div class="st-pal" role="radiogroup" aria-label="Colors"></div><div class="st-toolrow"><button class="btn small" data-act="undo">Undo</button><button class="btn small" data-act="clear">Clear</button></div></div></div>'+
      '<div class="lm-foot st-foot"><div class="st-peelme" title="Drag onto a wall, the frame or the Fridge"><img alt="Your sticker"></div><span class="st-hint"></span><span class="sp"></span><select class="st-where" aria-label="Where to stick it"></select><button class="btn small" data-act="stick">Stick it</button><button class="btn small" data-act="trash">Throw out</button></div>';
    var name=$(".st-name",m);name.value=o.title;name.addEventListener("input",function(){o.title=name.value;Studio.save(true);clearTimeout(Studio.sideT);Studio.sideT=setTimeout(Studio.side,300);});
    var tr=$(".st-toolrow",m);[["pencil","Pencil"],["eraser","Eraser"],["fill","Fill"]].forEach(function(t){var b=el("button","btn small st-tool");b.dataset.tool=t[0];b.textContent=t[1];b.setAttribute("aria-pressed",Studio.tool===t[0]?"true":"false");b.addEventListener("click",function(){Studio.tool=t[0];click();m.querySelectorAll(".st-tool").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.tool===t[0]?"true":"false");});});tr.appendChild(b);});
    var pal=$(".st-pal",m);PALETTE.forEach(function(c,i){var s=el("button","st-sw");s.style.background=c;s.setAttribute("role","radio");s.setAttribute("aria-label","Color "+(i+1));s.setAttribute("aria-checked",i===Studio.color?"true":"false");
      s.addEventListener("click",function(){Studio.color=i;if(Studio.tool==="eraser")Studio.tool="pencil";pal.querySelectorAll(".st-sw").forEach(function(x,j){x.setAttribute("aria-checked",j===i?"true":"false");});m.querySelectorAll(".st-tool").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.tool===Studio.tool?"true":"false");});});pal.appendChild(s);});
    m.querySelectorAll("[data-act]").forEach(function(b){b.addEventListener("click",function(){Studio.action(b.dataset.act);});});
    var ws=$(".st-where",m);Object.keys(WHERE_NAMES).forEach(function(k){var op=el("option");op.value=k;op.textContent=WHERE_NAMES[k];ws.appendChild(op);});ws.value="wall-"+curRoom;
    Studio.canvas($(".st-canvas",m),o);Studio.peelDrag($(".st-peelme",m));Studio.paint();Studio.foot();
  },
  paint:function(){var o=Studio.curObj(),c=$(".st-canvas",Studio.body);if(!o||!c)return;var g=c.getContext("2d");g.clearRect(0,0,SN,SN);var px=o.data.px;
    for(var i=0;i<px.length;i++){if(px[i]===".")continue;g.fillStyle=PALETTE[parseInt(px[i],16)];g.fillRect(i%SN,Math.floor(i/SN),1,1);}
    var pi=$(".st-peelme img",Studio.body);if(pi)pi.src=stickerURL(px);},
  setPx:function(o,i,ch){if(i<0||i>=SN*SN||o.data.px[i]===ch)return false;o.data.px=o.data.px.slice(0,i)+ch+o.data.px.slice(i+1);return true;},
  fill:function(o,i){var px=o.data.px.split(""),from=px[i],to=Studio.tool==="eraser"?".":Studio.color.toString(16);if(from===to)return;var st=[i];
    while(st.length){var k=st.pop();if(px[k]!==from)continue;px[k]=to;var x=k%SN,y=Math.floor(k/SN);if(x>0)st.push(k-1);if(x<SN-1)st.push(k+1);if(y>0)st.push(k-SN);if(y<SN-1)st.push(k+SN);}
    o.data.px=px.join("");},
  canvas:function(c,o){
    var down=false,lx=-1,ly=-1;
    function cell(e){var r=c.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*SN),Math.floor((e.clientY-r.top)/r.height*SN)];}
    function dot(x,y){if(x<0||y<0||x>=SN||y>=SN)return;Studio.setPx(o,y*SN+x,Studio.tool==="eraser"?".":Studio.color.toString(16));}
    c.addEventListener("pointerdown",function(e){e.preventDefault();c.setPointerCapture(e.pointerId);var p=cell(e);Studio.undo.push(o.data.px);if(Studio.undo.length>60)Studio.undo.shift();
      if(Studio.tool==="fill"){Studio.fill(o,p[1]*SN+p[0]);tone(880,0,.05,.03,"triangle");Studio.paint();Studio.save();return;}
      down=true;lx=p[0];ly=p[1];dot(lx,ly);tone(Studio.tool==="eraser"?500:1500,0,.02,.02,"square");Studio.paint();});
    c.addEventListener("pointermove",function(e){if(!down)return;var p=cell(e),n=Math.max(Math.abs(p[0]-lx),Math.abs(p[1]-ly));
      for(var s=1;s<=n;s++)dot(Math.round(lx+(p[0]-lx)*s/n),Math.round(ly+(p[1]-ly)*s/n));if(n){lx=p[0];ly=p[1];Studio.paint();}});
    c.addEventListener("pointerup",function(){if(!down)return;down=false;Studio.save();});
  },
  peelDrag:function(tile){
    var ghost=null,target=null;
    function hit(x,y){
      var r=function(s){var e=$(s);if(!e)return false;var b=e.getBoundingClientRect();return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom;};
      if(r('.furn[data-id="frame"]'))return "frame";if(r('.furn[data-id="fridge"]'))return "fridge";
      var fw=wins["f-fridge"];if(fw&&fw.style.display!=="none"&&r('.win[data-id="f-fridge"] .fcards'))return "fridge-door";
      var onWin=[].some.call(document.querySelectorAll(".win"),function(w){if(w.style.display==="none")return false;var b=w.getBoundingClientRect();return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom;});
      if(!onWin&&r("#room .stickers"))return "wall";return null;}
    tile.addEventListener("pointerdown",function(e){var o=Studio.curObj();if(!o)return;e.preventDefault();tile.setPointerCapture(e.pointerId);
      ghost=el("img","stk-ghost");ghost.src=stickerURL(o.data.px);document.body.appendChild(ghost);ghost.style.left=(e.clientX-36)+"px";ghost.style.top=(e.clientY-36)+"px";});
    tile.addEventListener("pointermove",function(e){if(!ghost)return;ghost.style.left=(e.clientX-36)+"px";ghost.style.top=(e.clientY-36)+"px";target=hit(e.clientX,e.clientY);ghost.classList.toggle("ok",!!target);
      ["frame","fridge"].forEach(function(k){var f=$('.furn[data-id="'+k+'"]');if(f)f.classList.toggle("drop",target===k);});});
    tile.addEventListener("pointerup",function(e){if(!ghost)return;ghost.remove();ghost=null;document.querySelectorAll(".furn.drop").forEach(function(f){f.classList.remove("drop");});
      var t=hit(e.clientX,e.clientY),o=Studio.curObj();if(!t||!o)return;Studio.flush();
      if(t==="frame")Stickers.place(o.id,"frame");else if(t==="fridge")Stickers.place(o.id,"fridge");
      else{var box=t==="wall"?$("#room .stickers"):$('.win[data-id="f-fridge"] .fcards'),b=box.getBoundingClientRect(),z=innerWidth<=700?48:72;
        Stickers.place(o.id,t==="wall"?"wall-"+curRoom:"fridge",Math.max(0,(e.clientX-b.left-z/2)/b.width*100),Math.max(0,(e.clientY-b.top-z/2)/b.height*100));}});
  },
  foot:function(){var o=Studio.curObj(),h=$(".st-hint",Studio.body);if(!o||!h)return;var n=Stickers.count(o.id);h.textContent=n?"Stuck in "+n+(n===1?" place":" places"):"Drag it out, or pick a spot";},
  action:function(a){var o=Studio.curObj();if(!o)return;
    if(a==="undo"){var p=Studio.undo.pop();if(p===undefined)return;o.data.px=p;Studio.paint();Studio.save();click();}
    else if(a==="clear"){if(o.data.px===BLANK)return;Studio.undo.push(o.data.px);o.data.px=BLANK;Studio.paint();Studio.save();crumple();}
    else if(a==="stick"){Studio.flush();Stickers.place(o.id,$(".st-where",Studio.body).value);}
    else if(a==="trash"){Studio.flush();Studio.hold++;Objects.trash(o.id).then(function(){Studio.cur=null;return Studio.load(false);}).then(function(){Studio.main();Studio.hold--;},function(){Studio.hold--;});}
  },
  save:function(soft){var o=Studio.curObj();if(!o)return;clearTimeout(Studio.saveT);Studio.pending=o;Studio.saveT=setTimeout(Studio.flush,soft?400:150);},
  flush:function(){clearTimeout(Studio.saveT);var o=Studio.pending;Studio.pending=null;if(!o)return;Studio.hold++;Objects.put(o).then(function(){Studio.hold--;Studio.side();},function(){Studio.hold--;});}
};
Objects.onChange(function(){if(wins.studio&&Studio.body&&!Studio.hold&&!Studio.pending){Objects.live("sticker").then(function(l){var had=Studio.list.map(function(x){return x.id;}).sort().join(),now=l.map(function(x){return x.id;}).sort().join();if(had!==now)Studio.load(false).then(function(){Studio.main();});});}});
addEventListener("pagehide",function(){Studio.flush();});
addEventListener("keydown",function(e){if(!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=="z"||!wins.studio||wins.studio.classList.contains("back")||wins.studio.style.display==="none")return;var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;e.preventDefault();Studio.action("undo");});

/* ---------- G1: the desk clock with a kitchen timer ---------- */
function bellSound(){[0,.35,.7].forEach(function(t){tone(1318.5,t,.5,.07,"sine");tone(1760,t+.02,.35,.03,"triangle");});}
var DeskClock={
  end:0,iv:null,
  open:function(){
    click();var had=!!wins["f-clock"],w=makeWindow("f-clock","Clock","",had?null:{x:Math.max(12,innerWidth/2-170),y:84,w:340});
    if(!had){$(".body",w).innerHTML='<div class="dclock"><div class="dc-time" aria-live="off"></div><div class="dc-date"></div><div class="dc-timer"><div class="dc-head">Kitchen timer</div><div class="dc-left" aria-live="polite"></div><div class="dc-presets"></div><div class="dc-row"><label>Minutes <input class="dc-min" type="number" min="1" max="600" value="5"></label><button class="btn small dc-go">Start</button></div></div></div>';
      var pr=$(".dc-presets",w);[1,3,5,10,25,60].forEach(function(m){var b=el("button","btn small");b.textContent=m+" min";b.addEventListener("click",function(){DeskClock.start(m);});pr.appendChild(b);});
      $(".dc-go",w).addEventListener("click",function(){if(DeskClock.end)DeskClock.stop();else DeskClock.start(+$(".dc-min",w).value||5);});
      $(".dc-min",w).addEventListener("keydown",function(e){if(e.key==="Enter")DeskClock.start(+e.target.value||5);});}
    DeskClock.paint();
  },
  start:function(min){min=Math.max(1,Math.min(600,Math.round(min)));DeskClock.end=Date.now()+min*60000;setSetting("timer",{end:DeskClock.end});click();DeskClock.run();DeskClock.paint();},
  stop:function(){DeskClock.end=0;setSetting("timer",{end:0});clearInterval(DeskClock.iv);DeskClock.iv=null;DeskClock.paint();},
  run:function(){clearInterval(DeskClock.iv);DeskClock.iv=setInterval(function(){if(DeskClock.end&&Date.now()>=DeskClock.end)DeskClock.ring();else DeskClock.paint();},1000);},
  ring:function(){DeskClock.end=0;setSetting("timer",{end:0});clearInterval(DeskClock.iv);DeskClock.iv=null;bellSound();
    var c=$('.furn[data-id="clock"]');if(c){c.classList.remove("ring");void c.offsetWidth;c.classList.add("ring");setTimeout(function(){c.classList.remove("ring");},900);}
    DeskClock.paint("Time's up.");},
  load:function(){return getSetting("timer").then(function(t){if(t&&t.end>Date.now()){DeskClock.end=t.end;DeskClock.run();}else if(t&&t.end)setSetting("timer",{end:0});});},
  paint:function(msg){
    var w=wins["f-clock"];if(!w)return;var d=new Date(),h=d.getHours(),ap=h<12?"AM":"PM";h=h%12||12;
    $(".dc-time",w).textContent=h+":"+("0"+d.getMinutes()).slice(-2)+" "+ap;
    $(".dc-date",w).textContent=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()]+", "+["January","February","March","April","May","June","July","August","September","October","November","December"][d.getMonth()]+" "+d.getDate()+", "+d.getFullYear();
    var left=$(".dc-left",w),go=$(".dc-go",w);
    if(DeskClock.end){var s=Math.max(0,Math.ceil((DeskClock.end-Date.now())/1000)),hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60;left.textContent=(hh?hh+":"+("0"+mm).slice(-2):mm)+":"+("0"+ss).slice(-2)+" left";go.textContent="Stop";w.classList.add("timing");}
    else{left.textContent=msg||"Not running.";go.textContent="Start";w.classList.remove("timing");}
  }
};
setInterval(function(){if(wins["f-clock"]&&!DeskClock.end)DeskClock.paint();},30000);

/* ---------- G1: the recipe box on the counter ---------- */
var RecipeBox={
  cur:null,cards:[],body:null,saveT:null,pending:null,hold:0,
  open:function(id){
    if(id)RecipeBox.cur=id;
    var had=!!wins.recipes,w=makeWindow("recipes","Recipe box","",had?null:{x:Math.max(12,innerWidth/2-310),y:86,w:620});
    if(had){if(id){RecipeBox.side();RecipeBox.main();}return;}
    RecipeBox.body=$(".body",w);RecipeBox.body.classList.add("lm-body");
    RecipeBox.body.innerHTML='<div class="lm nb rb"><aside class="lm-side"><button class="btn small rb-new">+ New card</button><div class="lm-lists"></div><select class="lm-pick" aria-label="Choose a recipe"></select></aside><section class="nb-main"></section></div>';
    $(".rb-new",RecipeBox.body).addEventListener("click",RecipeBox.newCard);
    $(".lm-pick",RecipeBox.body).addEventListener("change",function(e){RecipeBox.select(e.target.value);});
    RecipeBox.load(true);
  },
  load:function(first){
    return Objects.live("recipe").then(function(l){
      RecipeBox.cards=l.sort(function(a,b){return (a.title||"").localeCompare(b.title||"")||a.created-b.created;});
      if(!RecipeBox.cur||!RecipeBox.cards.some(function(x){return x.id===RecipeBox.cur;}))RecipeBox.cur=RecipeBox.cards[0]&&RecipeBox.cards[0].id;
      RecipeBox.side();if(first||!$(".nb-title",RecipeBox.body))RecipeBox.main();
    });
  },
  newCard:function(){
    RecipeBox.flush();RecipeBox.hold++;click();
    return Objects.create("recipe",{title:"",data:{text:""}}).then(function(o){RecipeBox.cur=o.id;return RecipeBox.load(false).then(function(){RecipeBox.main();var t=$(".nb-title",RecipeBox.body);if(t)t.focus();});}).then(function(){RecipeBox.hold--;},function(){RecipeBox.hold--;});
  },
  select:function(id){RecipeBox.flush();RecipeBox.cur=id;RecipeBox.side();RecipeBox.main();},
  curObj:function(){return RecipeBox.cards.filter(function(x){return x.id===RecipeBox.cur;})[0];},
  side:function(){
    var box=$(".lm-lists",RecipeBox.body),pick=$(".lm-pick",RecipeBox.body);if(!box)return;box.innerHTML="";pick.innerHTML="";
    RecipeBox.cards.forEach(function(o){
      var b=el("button","lm-li"+(o.id===RecipeBox.cur?" cur":""));b.innerHTML='<span class="n"></span><span class="c"></span>';$(".n",b).textContent=o.title||"Untitled recipe";
      b.addEventListener("click",function(){RecipeBox.select(o.id);});box.appendChild(b);
      var op=el("option");op.value=o.id;op.textContent=o.title||"Untitled recipe";if(o.id===RecipeBox.cur)op.selected=true;pick.appendChild(op);
    });
  },
  main:function(){
    var m=$(".nb-main",RecipeBox.body),o=RecipeBox.curObj();if(!m)return;m.innerHTML="";
    if(!o){m.innerHTML='<div class="placeholder"><svg viewBox="'+FURN.counter.vb+'" width="160" height="77" aria-hidden="true">'+FURN.counter.svg+'</svg><div>The box is empty. Press + New card to write down a recipe.</div></div>';return;}
    m.innerHTML='<div class="nb-paper rb-card"><input class="nb-title" maxlength="80" placeholder="Recipe name" aria-label="Recipe name"><textarea class="nb-text" aria-label="Recipe" placeholder="What goes in, then how to make it..."></textarea></div><div class="lm-foot"><span class="nb-count"></span><span class="sp"></span><button class="btn small" data-a="trash">Throw out</button></div>';
    var title=$(".nb-title",m),text=$(".nb-text",m);title.value=o.title;text.value=o.data.text||"";
    title.addEventListener("input",function(){o.title=title.value;RecipeBox.save(true);RecipeBox.sideSoon();});
    title.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();text.focus();}});
    text.addEventListener("input",function(){o.data.text=text.value;RecipeBox.save(true);RecipeBox.count();});
    $('[data-a="trash"]',m).addEventListener("click",function(){RecipeBox.flush();RecipeBox.hold++;Objects.trash(o.id).then(function(){RecipeBox.cur=null;return RecipeBox.load(false);}).then(function(){RecipeBox.main();RecipeBox.hold--;},function(){RecipeBox.hold--;});});
    RecipeBox.count();
  },
  sideSoon:function(){clearTimeout(RecipeBox.sideT);RecipeBox.sideT=setTimeout(RecipeBox.side,300);},
  count:function(){var o=RecipeBox.curObj();if(!o)return;var n=(o.data.text||"").split("\n").filter(function(x){return x.trim();}).length,c=$(".nb-count",RecipeBox.body);if(c)c.textContent=n+(n===1?" line":" lines");},
  save:function(soft){var o=RecipeBox.curObj();if(!o)return;clearTimeout(RecipeBox.saveT);RecipeBox.pending=o;RecipeBox.saveT=setTimeout(RecipeBox.flush,soft?400:0);},
  flush:function(){clearTimeout(RecipeBox.saveT);var o=RecipeBox.pending;RecipeBox.pending=null;if(!o)return;RecipeBox.hold++;Objects.put(o).then(function(){RecipeBox.hold--;},function(){RecipeBox.hold--;});}
};
Objects.onChange(function(){if(wins.recipes&&RecipeBox.body&&!RecipeBox.hold&&!RecipeBox.pending){Objects.live("recipe").then(function(l){var had=RecipeBox.cards.map(function(x){return x.id;}).sort().join(),now=l.map(function(x){return x.id;}).sort().join();if(had!==now)RecipeBox.load(false).then(function(){RecipeBox.main();});});}});
addEventListener("pagehide",function(){RecipeBox.flush();});

/* ---------- G1: letters carried in from the postbox ---------- */
function openLetter(o){
  var id="letter-view",had=!!wins[id],w=makeWindow(id,"Letter","",had?null:{x:Math.max(12,innerWidth/2-250),y:96,w:500});
  var b=$(".body",w);b.innerHTML='<div class="letter"><div class="lt-hd"><b></b><span></span></div><div class="lt-tx"></div></div>';
  $(".lt-hd b",b).textContent=o.title||"Letter";$(".lt-hd span",b).textContent="From "+((o.data&&o.data.from)||"Somewhereica")+(o.data&&o.data.date?", "+o.data.date:"");
  $(".lt-tx",b).textContent=(o.data&&o.data.text)||"";
}

/* ---------- G2: look out the Kitchen window, step into the Garden ---------- */
function birdSound(){[0,.13,.34].forEach(function(t,i){var a=audio();if(!a||muted)return;var o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type="sine";o.frequency.setValueAtTime(2600+i*300,s);o.frequency.exponentialRampToValueAtTime(3600+i*200,s+.07);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.035,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+.1);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+.12);});}
var looking=false;
function lookOut(){
  if(looking)return;var win=$('.furn[data-id="window"] .pic');
  if(!win||matchMedia("(prefers-reduced-motion: reduce)").matches){birdSound();goRoom("garden");return;}
  looking=true;birdSound();var r=win.getBoundingClientRect(),f=FURN.window;
  var o=el("div","lookout");o.setAttribute("aria-hidden","true");o.innerHTML='<svg viewBox="8 8 84 64" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">'+f.svg.replace(/<path d="M50 4v72M4 40h92"[^>]*\/>/,"")+'</svg>';
  o.style.left=r.left+"px";o.style.top=r.top+"px";o.style.width=r.width+"px";o.style.height=r.height+"px";document.body.appendChild(o);
  void o.offsetWidth;o.classList.add("grow");o.style.left="0px";o.style.top="32px";o.style.width=innerWidth+"px";o.style.height=(innerHeight-32)+"px";
  setTimeout(function(){goRoom("garden");o.classList.add("out");setTimeout(function(){o.remove();looking=false;},420);},650);
}

/* ---------- layout persistence ---------- */
var saveTimer=null;
function saveLayout(){clearTimeout(saveTimer);saveTimer=setTimeout(function(){
  var open={};Object.keys(wins).forEach(function(k){var w=wins[k];if(APPS.some(function(a){return a.id===k;}))open[k]={x:w.offsetLeft,y:w.offsetTop,w:w.offsetWidth,room:w.dataset.room};});
  setSetting("layout",{open:open,v:2});
},250);}

/* ---------- menus ---------- */
function menus(){
  var dd=$("#dd-egg"),m=$("#m-egg");
  function close(){dd.classList.remove("on");m.classList.remove("open");}
  m.addEventListener("click",function(e){e.stopPropagation();var on=!dd.classList.contains("on");close();if(on){var r=m.getBoundingClientRect();dd.style.left=r.left+"px";dd.classList.add("on");m.classList.add("open");}});
  document.addEventListener("click",close);
  dd.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;close();({about:about,save:saveCopy,open:openCopy,restart:function(){startup(false);}})[b.dataset.act]();});
  var dr=$("#dd-room"),mr=$("#m-room");
  function closeR(){dr.classList.remove("on");mr.classList.remove("open");}
  mr.addEventListener("click",function(e){e.stopPropagation();var on=!dr.classList.contains("on");close();closeR();if(on){dr.innerHTML=roomMenuItems();var r=mr.getBoundingClientRect();dr.style.left=r.left+"px";dr.classList.add("on");mr.classList.add("open");}});
  document.addEventListener("click",closeR);
  dr.addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;closeR();
    if(b.dataset.room)goRoom(b.dataset.room);else if(b.dataset.back&&prevRoom)goRoom(prevRoom);else if(b.dataset.app)openApp(b.dataset.app);else if(b.dataset.drawer)Cabinet.open(b.dataset.drawer);else if(b.dataset.note)Fridge.newNote();else if(b.dataset.furn){ROOMS[curRoom].items.forEach(function(it){if(it.id===b.dataset.furn)furnOpen(it);});}});
  $("#roomName").addEventListener("click",function(){var k=Object.keys(ROOMS);goRoom(k[(k.indexOf(curRoom)+1)%k.length]);});
  $("#snd").addEventListener("click",function(){muted=!muted;setSetting("muted",muted);drawSound();if(window.SomewhereicaRadio)SomewhereicaRadio.setMuted(muted);if(!muted)click();});
  $("#radioMini").addEventListener("click",function(){if(window.SomewhereicaRadio)SomewhereicaRadio.pause();});
}
function drawSound(){$("#snd").innerHTML=iconSVG(muted?"muted":"speaker",20);$("#snd").setAttribute("aria-label",muted?"Sound off. Turn sound on":"Sound on. Turn sound off");}
function about(){
  makeWindow("about","About Somewhereica",'<div class="about">'+markSVG(MARK_LARGE,120)+'<h2>Somewhereica Online</h2><table><tr><td>My Computer</td><td>Version '+VERSION+'</td></tr><tr><td>Founded</td><td>December 3, 2026</td></tr><tr><td>Your things</td><td>Kept on this device</td></tr></table></div>',{x:Math.max(20,innerWidth/2-170),y:90,w:340});
}

/* ---------- backup file ---------- */
function saveCopy(){
  Promise.all([allOf("objects"),allOf("settings")]).then(function(r){
    var data={format:"somewhereica-backup",version:1,saved:new Date().toISOString(),objects:r[0].map(function(x){return x.v;}),settings:r[1]};
    var blob=new Blob([JSON.stringify(data,null,1)],{type:"application/json"}),a=el("a");
    a.href=URL.createObjectURL(blob);var n=new Date();a.download="somewhereica-backup-"+n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2)+".json";document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
    setSetting("lastBackup",data.saved);
  });
}
function openCopy(){
  var inp=el("input");inp.type="file";inp.accept=".json,application/json";
  inp.addEventListener("change",function(){var f=inp.files[0];if(!f)return;f.text().then(function(txt){
    var d;try{d=JSON.parse(txt);}catch(e){d=null;}
    if(!d||d.format!=="somewhereica-backup"){dialog("That file isn't a Somewhereica copy.",[["OK",null,true]]);return;}
    dialog("Replace everything on this computer with the copy saved "+new Date(d.saved).toLocaleString()+"?",[["Cancel",null],["Replace",function(){
      tx("objects","readwrite",function(s){s.clear();d.objects.forEach(function(o){s.put(o);});}).then(function(){return tx("settings","readwrite",function(s){s.clear();d.settings.forEach(function(x){s.put(x.v,x.k);});});}).then(function(){location.reload();});
    },true]]);
  });});
  inp.click();
}
function dialog(msg,buttons){
  var id="dlg"+Date.now(),w=makeWindow(id,"Somewhereica","<p></p><div class='btns'></div>",{x:Math.max(12,innerWidth/2-190),y:120,w:380},"dlg");
  $("p",w).textContent=msg;var bx=$(".btns",w);
  buttons.forEach(function(b){var e=el("button","btn"+(b[2]?" default":""));e.textContent=b[0];e.addEventListener("click",function(){closeWindow(id);if(b[1])b[1]();});bx.appendChild(e);});
}

/* ---------- menu bar ---------- */
function menubar(){
  var mb=el("div","menubar");
  mb.innerHTML='<button class="m brand" id="m-egg" aria-haspopup="true">'+markSVG(MARK_SMALL,24)+'Somewhereica</button><button class="m" id="m-room" aria-haspopup="true">Room</button><span class="m hide-sm">Edit</span><span class="m hide-sm">View</span>'+
   '<span class="right"><button class="snd" id="radioMini" hidden aria-label="Radio playing. Stop the radio"><svg viewBox="0 0 48 48" width="22" height="22" class="mini-cass">'+ICONS.radio+'</svg></button><span class="net" id="net"></span><button class="roomname" id="roomName" aria-label="Walk to the next room"></button><button class="snd" id="snd"></button><span id="clock"></span></span>';
  document.body.appendChild(mb);
  var dd=el("div","dropdown");dd.id="dd-egg";
  dd.innerHTML='<button data-act="about">About Somewhereica...</button><hr><button data-act="save">Save a copy...</button><button data-act="open">Open a copy...</button><hr><button data-act="restart">Restart</button>';
  document.body.appendChild(dd);
  var dr=el("div","dropdown");dr.id="dd-room";document.body.appendChild(dr);
  function tick(){var d=new Date(),days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],mon=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],h=d.getHours(),ap=h<12?"AM":"PM";h=h%12||12;var c=$("#clock");c.innerHTML="<span class=\"d\"></span><span class=\"t\"></span>";c.firstChild.textContent=days[d.getDay()]+" "+mon[d.getMonth()]+" "+d.getDate()+" ";c.lastChild.textContent=h+":"+("0"+d.getMinutes()).slice(-2)+" "+ap;}
  tick();setInterval(tick,10000);
  function net(){$("#net").textContent=navigator.onLine?"":"Working offline";}
  net();addEventListener("online",net);addEventListener("offline",net);
}

/* ---------- boot sequence ---------- */
function main(){
  openDB().then(function(d){DB=d;return Promise.all([getSetting("layout"),getSetting("muted"),getSetting("visits")]);}).then(function(r){
    var layout=r[0]||{},visits=r[2]||0;muted=!!r[1];
    if(window.SomewhereicaRadio){getSetting("radio").then(function(rs){SomewhereicaRadio.restore(rs);});SomewhereicaRadio.setMuted(muted);SomewhereicaRadio.state.onSave=function(st){setSetting("radio",st);};SomewhereicaRadio.onChange(function(){var m=$("#radioMini");if(m)m.hidden=!SomewhereicaRadio.state.playing;});}
    menubar();drawSound();menus();
    var room=el("div");room.id="room";document.body.appendChild(room);curRoom="study";drawRoom();Stickers.load();DeskClock.load();
    setSetting("visits",visits+1);
    var gate=muted?Promise.resolve():powerOn();
    gate.then(function(){return startup(visits===0);}).then(function(){
      Object.keys(layout.open||{}).forEach(function(k){if(APPS.some(function(a){return a.id===k;})){openApp(k);var w=wins[k],p=layout.open[k];if(w&&p){w.style.left=p.x+"px";w.style.top=p.y+"px";if(p.room&&w.dataset.room!=="*")w.dataset.room=p.room;}}});showRoomWindows();
    });
  }).catch(function(e){document.body.innerHTML='<p style="padding:40px;color:#fff">My Computer could not open its storage: '+(e&&e.message||e)+'</p>';});
  addEventListener("resize",function(){drawRoom();});
  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))navigator.serviceWorker.register("sw.js").catch(function(){});
}
main();
})();
