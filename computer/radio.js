/* Somewhereica Radio: live lofi, synthesized in the browser. No samples, no files. */
(function(){
"use strict";

/* ---------- music data ---------- */
var CHORDS={maj7:[0,4,7,11],maj9:[0,4,7,11,14],m7:[0,3,7,10],m9:[0,3,7,10,14],"7":[0,4,7,10],"9":[0,4,7,10,14],"13":[0,4,10,14,21],m7b5:[0,3,6,10]};
var DEG=[0,0,2,4,5,7,9,11];
var STATIONS=[
 {name:"Study Hall",label:"#e0b25a",ink:"#1b1f3b",cut:4200,echo:.18,rain:0,swing:.2,songs:[
  {title:"Pencil Shavings",key:53,bpm:82,prog:[[2,"m9"],[5,"13"],[1,"maj9"],[6,"m9"]]},
  {title:"Library Hush",key:58,bpm:80,prog:[[4,"maj9"],[3,"m7"],[2,"m9"],[1,"maj9"]]},
  {title:"Margin Notes",key:50,bpm:84,prog:[[1,"maj7"],[6,"m9"],[2,"m9"],[5,"13"]]},
  {title:"Last Bell",key:51,bpm:78,prog:[[6,"m9"],[4,"maj9"],[1,"maj9"],[5,"9"]]}]},
 {name:"Rainy Window",label:"#7fd1c7",ink:"#1b1f3b",cut:3400,echo:.24,rain:.05,swing:.24,songs:[
  {title:"Gutter Song",key:48,bpm:74,prog:[[6,"m9"],[4,"maj9"],[2,"m9"],[3,"7"]]},
  {title:"Fogged Glass",key:53,bpm:72,prog:[[6,"m9"],[5,"13"],[4,"maj9"],[3,"m7"]]},
  {title:"Puddle Math",key:55,bpm:76,prog:[[2,"m9"],[3,"m7"],[6,"m9"],[4,"maj9"]]},
  {title:"Umbrella Stand",key:51,bpm:70,prog:[[6,"m9"],[2,"m7"],[5,"9"],[1,"maj9"]]}]},
 {name:"Night Owl",label:"#3a4a8a",ink:"#ffffff",cut:2700,echo:.32,rain:0,swing:.26,songs:[
  {title:"Streetlight",key:49,bpm:66,prog:[[2,"m9"],[5,"13"],[1,"maj9"],[1,"maj9"]]},
  {title:"3 AM Toast",key:56,bpm:64,prog:[[6,"m9"],[4,"maj9"],[6,"m9"],[5,"9"]]},
  {title:"Porch Moths",key:47,bpm:68,prog:[[4,"maj9"],[3,"m7"],[2,"m9"],[1,"maj9"]]},
  {title:"Dial Tone",key:52,bpm:66,prog:[[1,"maj9"],[4,"maj9"],[3,"m7"],[6,"m9"]]}]}
];
function songBars(song){return Math.max(40,Math.round(song.bpm*3/4));}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hz(m){return 440*Math.pow(2,(m-69)/12);}

/* ---------- engine: works with a live AudioContext or an OfflineAudioContext ---------- */
function Engine(ctx,out){
  this.ctx=ctx;
  var noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=noise.getChannelData(0);
  for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  this.noise=noise;
  this.comp=ctx.createDynamicsCompressor();this.comp.threshold.value=-20;this.comp.ratio.value=3;this.comp.attack.value=.01;this.comp.release.value=.25;
  this.tone=ctx.createBiquadFilter();this.tone.type="lowpass";this.tone.Q.value=.5;
  this.songGain=ctx.createGain();
  this.songGain.connect(this.tone);this.tone.connect(this.comp);this.comp.connect(out);
  this.echoIn=ctx.createGain();var dl=ctx.createDelay(2),fb=ctx.createGain(),ef=ctx.createBiquadFilter();
  ef.type="lowpass";ef.frequency.value=1800;fb.gain.value=.35;
  this.echoIn.connect(dl);dl.connect(ef);ef.connect(fb);fb.connect(dl);ef.connect(this.songGain);this.delay=dl;
  this.wob=ctx.createOscillator();this.wob.frequency.value=.55;this.wobAmt=ctx.createGain();this.wobAmt.gain.value=7;this.wob.connect(this.wobAmt);this.wob.start();
  this.trem=ctx.createOscillator();this.trem.frequency.value=4.6;this.tremAmt=ctx.createGain();this.tremAmt.gain.value=.12;this.trem.connect(this.tremAmt);this.trem.start();
  this.ep=ctx.createGain();this.ep.gain.value=.8;this.tremAmt.connect(this.ep.gain);
  this.epLp=ctx.createBiquadFilter();this.epLp.type="lowpass";this.epLp.frequency.value=2400;
  this.ep.connect(this.epLp);this.epLp.connect(this.songGain);
  this.epSend=ctx.createGain();this.epLp.connect(this.epSend);this.epSend.connect(this.echoIn);
  this.drums=ctx.createGain();this.drums.gain.value=.9;this.drums.connect(this.songGain);
  this.bass=ctx.createGain();this.bass.gain.value=.55;this.bass.connect(this.songGain);
  this.mel=ctx.createGain();this.mel.gain.value=.22;this.mel.connect(this.songGain);this.melSend=ctx.createGain();this.mel.connect(this.melSend);this.melSend.connect(this.echoIn);
  this.bed=ctx.createGain();this.bed.connect(this.comp);
  this.bedSources=[];
}
Engine.prototype.setStation=function(st,t){
  this.tone.frequency.setValueAtTime(st.cut,t);
  this.epSend.gain.setValueAtTime(st.echo,t);this.melSend.gain.setValueAtTime(st.echo*1.6,t);
  this.station=st;
};
Engine.prototype.startBed=function(st,t){
  this.stopBed(t);var ctx=this.ctx,self=this;
  var len=ctx.sampleRate*3,b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0),r=rng(7);
  for(var i=0;i<len;i++){d[i]=(r()*2-1)*.012;if(r()<.00022){var a=(r()*.16+.05)*(r()<.5?-1:1);for(var j=0;j<40&&i+j<len;j++)d[i+j]+=a*Math.exp(-j/6);}}
  var src=ctx.createBufferSource();src.buffer=b;src.loop=true;var hp=ctx.createBiquadFilter();hp.type="highpass";hp.frequency.value=900;
  var g=ctx.createGain();g.gain.value=.5;src.connect(hp);hp.connect(g);g.connect(this.bed);src.start(t);this.bedSources.push(src);
  if(st.rain>0){
    var rs=ctx.createBufferSource();rs.buffer=this.noise;rs.loop=true;var bp=ctx.createBiquadFilter();bp.type="bandpass";bp.frequency.value=2600;bp.Q.value=.4;
    var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=5200;var rg=ctx.createGain();rg.gain.value=st.rain;
    rs.connect(bp);bp.connect(lp);lp.connect(rg);rg.connect(this.bed);rs.start(t);this.bedSources.push(rs);
  }
};
Engine.prototype.stopBed=function(t){this.bedSources.forEach(function(s){try{s.stop(t);}catch(e){}});this.bedSources=[];};
Engine.prototype.env=function(g,t,a,peak,dec){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec);};
Engine.prototype.osc=function(type,f,t,dur,dest,peak,a,dec,wobble){
  var ctx=this.ctx,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  if(wobble)this.wobAmt.connect(o.detune);
  this.env(g,t,a,peak,dec);o.connect(g);g.connect(dest);o.start(t);o.stop(t+a+dec+.05);
  var self=this;o.onended=function(){try{if(wobble)self.wobAmt.disconnect(o.detune);}catch(e){}o.disconnect();g.disconnect();};
};
Engine.prototype.epNote=function(m,t,dur,vel){
  var f=hz(m);
  this.osc("sine",f,t,dur,this.ep,.16*vel,.006,Math.max(.4,dur*1.4),true);
  this.osc("triangle",f*2,t,dur,this.ep,.035*vel,.004,.35,true);
  this.osc("sine",f*3.01,t,dur,this.ep,.012*vel,.002,.18,true);
};
Engine.prototype.bassNote=function(m,t,dur){
  this.osc("sine",hz(m),t,dur,this.bass,.55,.01,Math.max(.25,dur*.95),true);
  this.osc("triangle",hz(m),t,dur,this.bass,.1,.01,Math.max(.2,dur*.6),true);
};
Engine.prototype.kick=function(t,v){
  var ctx=this.ctx,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);
  this.env(g,t,.003,.9*v,.38);o.connect(g);g.connect(this.drums);o.start(t);o.stop(t+.45);o.onended=function(){o.disconnect();g.disconnect();};
};
Engine.prototype.noiseHit=function(t,type,f,q,peak,dec){
  var ctx=this.ctx,s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=this.noise;
  fl.type=type;fl.frequency.value=f;fl.Q.value=q;this.env(g,t,.002,peak,dec);s.connect(fl);fl.connect(g);g.connect(this.drums);
  s.start(t,Math.random()*1.5);s.stop(t+dec+.05);s.onended=function(){s.disconnect();fl.disconnect();g.disconnect();};
};
Engine.prototype.snare=function(t,v){this.noiseHit(t,"bandpass",1700,.7,.42*v,.17);this.osc("sine",190,t,.1,this.drums,.18*v,.002,.09,false);};
Engine.prototype.hat=function(t,v){this.noiseHit(t,"highpass",7200,.5,.11*v,.035+(v>.8?.03:0));};

/* chord voicing with simple voice leading */
function voicing(key,deg,q,prev){
  var root=key+DEG[deg],tones=CHORDS[q].slice(1).map(function(iv){return root+iv;});
  var best=null;
  for(var shift=-2;shift<=2;shift++){
    var v=tones.map(function(n){var x=n+shift*12;while(x<55)x+=12;while(x>76)x-=12;return x;}).sort(function(a,b){return a-b;});
    var center=v.reduce(function(a,b){return a+b;},0)/v.length,target=prev?prev:64,cost=Math.abs(center-target);
    if(!best||cost<best.cost)best={v:v,cost:cost,center:center};
  }
  return best;
}
var EP_PATTERNS=[[[0,16]],[[0,6],[6,10]],[[0,3],[3,5],[10,6]],[[0,10],[14,2]],[[2,8],[10,6]]];
var PENTA=[0,2,4,7,9,12,14,16];

/* schedule one bar of a song at absolute time t; returns bar length in seconds */
Engine.prototype.bar=function(song,stIdx,songIdx,b,t){
  var st=this.station,stepDur=60/song.bpm/4,L=songBars(song),r=rng((stIdx+1)*1000+(songIdx+1)*100+b*7+3);
  var chord=song.prog[b%song.prog.length],deg=chord[0],q=chord[1];
  var intro=b<4,outro=b>=L-4,breakdown=b>=Math.floor(L*.55)&&b<Math.floor(L*.55)+4,phrase=b%16;
  var drums=!intro&&!outro&&!breakdown,hatsOnly=breakdown,melody=!intro&&!outro&&b>=12&&phrase>=8;
  function at(step){var sw=(step%2===1)?stepDur*st.swing:0;return Math.max(0,t+step*stepDur+sw+(r()-.5)*.012);}
  var vc=voicing(song.key,deg,q,this.lastCenter);this.lastCenter=vc.center;
  var pat=EP_PATTERNS[intro||outro?0:Math.floor(r()*EP_PATTERNS.length)];
  var self=this,fade=outro?Math.max(.15,(L-b)/5):1;
  pat.forEach(function(h){var tt=at(h[0]);vc.v.forEach(function(n,i){self.epNote(n,tt+i*.012,h[1]*stepDur,(.75+r()*.25)*fade);});});
  var root=song.key+DEG[deg];while(root>43)root-=12;while(root<31)root+=12;
  if(!intro){
    this.bassNote(root,at(0),stepDur*6);
    if(r()<.7)this.bassNote(r()<.5?root+7:root,at(r()<.5?8:10),stepDur*4);
    if(r()<.35){var next=song.prog[(b+1)%song.prog.length],nr=song.key+DEG[next[0]];while(nr>43)nr-=12;while(nr<31)nr+=12;this.bassNote(nr-1,at(14),stepDur*2);}
  }
  if(drums){
    this.kick(at(0),1);if(r()<.6)this.kick(at(10),.85);if(r()<.25)this.kick(at(7),.6);
    this.snare(at(4),1);this.snare(at(12),1);if(r()<.3)this.snare(at(15),.25);
    if(phrase===15){this.snare(at(13),.45);this.snare(at(14),.6);}
  }
  if(drums||hatsOnly){for(var s=0;s<16;s+=2){this.hat(at(s),s%4===0?.85:.55+r()*.25);}if(r()<.4)this.hat(at(7),.4);}
  if(melody){
    var mr=rng((stIdx+1)*77+(songIdx+1)*13+Math.floor(phrase/2)%2),n=2+Math.floor(mr()*3),used={};
    for(var k=0;k<n;k++){var pos=[0,3,6,8,10,12,14][Math.floor(mr()*7)];if(used[pos])continue;used[pos]=1;
      var note=song.key+24+PENTA[Math.floor(mr()*PENTA.length)];while(note>86)note-=12;
      this.osc("triangle",hz(note),at(pos),stepDur*3,this.mel,.5,.02,stepDur*4,true);}
  }
  return stepDur*16;
};

/* ---------- live player ---------- */
var P={ac:null,eng:null,out:null,playing:false,st:0,song:0,b:0,nextT:0,timer:null,volume:.7,muted:false,songStart:0,listeners:[]};
function emit(){P.listeners.forEach(function(f){f();});}
function ensure(){
  if(P.ac)return;var C=window.AudioContext||window.webkitAudioContext;P.ac=new C();
  P.out=P.ac.createGain();P.out.gain.value=0;P.out.connect(P.ac.destination);P.eng=new Engine(P.ac,P.out);
}
function level(){return P.muted?0:P.volume*.9;}
function tick(){
  var ac=P.ac,st=STATIONS[P.st],song=st.songs[P.song];
  while(P.nextT<ac.currentTime+.35){
    if(P.b>=songBars(song)){
      P.song=(P.song+1)%4;P.b=0;song=st.songs[P.song];P.nextT+=1.6;P.eng.lastCenter=null;P.songStart=P.nextT;emit();save();
    }
    P.nextT+=P.eng.bar(song,P.st,P.song,P.b,P.nextT);P.b++;
  }
}
function play(){
  ensure();if(P.ac.state==="suspended")P.ac.resume();if(P.playing)return;
  var t=P.ac.currentTime+.08;P.eng.setStation(STATIONS[P.st],t);P.eng.startBed(STATIONS[P.st],t);
  P.eng.songGain.gain.cancelScheduledValues(t);P.eng.songGain.gain.setValueAtTime(1,t);
  P.out.gain.cancelScheduledValues(t);P.out.gain.setValueAtTime(P.out.gain.value,t);P.out.gain.linearRampToValueAtTime(level(),t+.4);
  P.nextT=t;P.songStart=t-P.b*60/STATIONS[P.st].songs[P.song].bpm*4;P.playing=true;tick();P.timer=setInterval(tick,40);emit();
}
function pause(){
  if(!P.playing)return;var t=P.ac.currentTime;clearInterval(P.timer);P.playing=false;
  P.out.gain.cancelScheduledValues(t);P.out.gain.setValueAtTime(P.out.gain.value,t);P.out.gain.linearRampToValueAtTime(0,t+.25);
  P.eng.stopBed(t+.3);emit();
}
function jumpSong(d){var was=P.playing;pause();P.song=(P.song+d+4)%4;P.b=0;P.eng&&(P.eng.lastCenter=null);save();emit();if(was)setTimeout(play,320);}
function setStation(i){var was=P.playing;pause();P.st=i;P.song=0;P.b=0;save();emit();if(was)setTimeout(play,320);}
function setVolume(v){P.volume=v;if(P.ac&&P.playing){var t=P.ac.currentTime;P.out.gain.cancelScheduledValues(t);P.out.gain.setTargetAtTime(level(),t,.05);}save();}
function setMuted(m){P.muted=m;if(P.ac&&P.playing){var t=P.ac.currentTime;P.out.gain.cancelScheduledValues(t);P.out.gain.setTargetAtTime(level(),t,.05);}}
function elapsed(){if(!P.ac||!P.playing)return P.b*60/STATIONS[P.st].songs[P.song].bpm*4;return Math.max(0,P.ac.currentTime-P.songStart);}
var saver=null;function save(){if(P.onSave)P.onSave({st:P.st,song:P.song,volume:P.volume});}

/* ---------- offline render for checks: returns a WAV ArrayBuffer ---------- */
function renderWav(stIdx,songIdx,seconds){
  var sr=44100,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,oc=new OC(2,sr*seconds,sr);
  var out=oc.createGain();out.gain.value=.9*.7;out.connect(oc.destination);
  var e=new Engine(oc,out),st=STATIONS[stIdx],song=st.songs[songIdx];e.setStation(st,0);e.startBed(st,0);
  var t=0,b=0;while(t<seconds&&b<songBars(song)){t+=e.bar(song,stIdx,songIdx,b,t);b++;}
  return oc.startRendering().then(function(buf){
    var n=buf.length,data=new DataView(new ArrayBuffer(44+n*4)),L=buf.getChannelData(0),R=buf.getChannelData(1),peak=0;
    function w(o,s){for(var i=0;i<s.length;i++)data.setUint8(o+i,s.charCodeAt(i));}
    w(0,"RIFF");data.setUint32(4,36+n*4,true);w(8,"WAVEfmt ");data.setUint32(16,16,true);data.setUint16(20,1,true);data.setUint16(22,2,true);
    data.setUint32(24,sr,true);data.setUint32(28,sr*4,true);data.setUint16(32,4,true);data.setUint16(34,16,true);w(36,"data");data.setUint32(40,n*4,true);
    for(var i=0;i<n;i++){var l=Math.max(-1,Math.min(1,L[i])),r=Math.max(-1,Math.min(1,R[i]));peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));data.setInt16(44+i*4,l*32767,true);data.setInt16(46+i*4,r*32767,true);}
    return {wav:data.buffer,peak:peak};
  });
}

/* ---------- cassette deck UI ---------- */
function reel(cx){return '<g class="reel" style="transform-origin:'+cx+'px 62px"><circle cx="'+cx+'" cy="62" r="17" fill="#fff" stroke="#000" stroke-width="2.4"/><circle cx="'+cx+'" cy="62" r="6" fill="#000"/>'+[0,60,120,180,240,300].map(function(a){return '<rect x="'+(cx-1.6)+'" y="47" width="3.2" height="7" fill="#000" transform="rotate('+a+' '+cx+' 62)"/>';}).join("")+'</g>';}
function cassette(st){
  return '<svg viewBox="0 0 300 150" width="100%" class="cass" aria-hidden="true"><rect x="4" y="4" width="292" height="142" rx="10" fill="#fff" stroke="#000" stroke-width="3"/>'+
   '<rect x="20" y="16" width="260" height="38" rx="3" fill="'+st.label+'" stroke="#000" stroke-width="2"/>'+
   '<text x="150" y="41" text-anchor="middle" font-family="Plex,sans-serif" font-size="17" font-weight="700" fill="'+st.ink+'" letter-spacing="1">'+st.name.toUpperCase()+'</text>'+
   '<rect x="70" y="40" width="160" height="44" rx="22" fill="#fff" stroke="#000" stroke-width="2" style="transform:translateY(4px)"/>'+
   reel(98)+reel(202)+'<rect x="128" y="52" width="44" height="20" fill="#1b1f3b" opacity=".85"/>'+
   '<path d="M60 146l14-30h152l14 30" fill="none" stroke="#000" stroke-width="2.4"/><circle cx="104" cy="132" r="4" fill="#000"/><circle cx="196" cy="132" r="4" fill="#000"/></svg>';
}
var BTN={
 prev:'<path d="M22 14v20L8 24zM38 14v20L24 24z" fill="#000"/>',
 play:'<path d="M15 11v26l22-13z" fill="#000"/>',
 pause:'<rect x="13" y="11" width="8" height="26" fill="#000"/><rect x="27" y="11" width="8" height="26" fill="#000"/>',
 next:'<path d="M10 14v20l14-10zM26 14v20l14-10z" fill="#000"/>',
 eject:'<path d="M24 10l14 16H10z" fill="#000"/><rect x="10" y="31" width="28" height="6" fill="#000"/>'
};
function svgBtn(k){return '<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true">'+BTN[k]+'</svg>';}
var CSS='.deck{display:flex;flex-direction:column;gap:14px}.deck .cass .reel{transition:none}.deck.on .cass .reel{animation:spin 2.4s linear infinite}@keyframes spin{to{transform:rotate(-360deg)}}'+
 '.deck .meta{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}.deck .meta b{font-size:16px}.deck .count{font-family:ui-monospace,Menlo,monospace;border:2px solid #000;padding:1px 8px;background:#1b1f3b;color:#ffff55;letter-spacing:2px}'+
 '.deck .keys{display:flex;gap:8px;align-items:center}.deck .keys button{width:52px;height:44px;border:2px solid #000;background:#fff;box-shadow:2px 2px 0 #000;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'+
 '.deck .keys button:active,.deck .keys button.down{transform:translate(2px,2px);box-shadow:none;background:#d9d4c7}.deck .vol{flex:1;display:flex;align-items:center;gap:8px;font-size:12px;margin-left:6px}.deck input[type=range]{flex:1;accent-color:#000}'+
 '.shelf{display:flex;flex-direction:column;gap:10px}.shelf button{display:flex;align-items:center;gap:12px;border:2px solid #000;background:#fff;padding:6px;cursor:pointer;text-align:left;box-shadow:2px 2px 0 #000;font-size:15px}.shelf button.cur{outline:3px solid #ffff55;outline-offset:-6px}.shelf .sw{width:64px;height:34px;border:2px solid #000;flex:none}'+
 '.tracks{font-size:13px;color:#555;line-height:1.6}.tracks .cur{color:#000;font-weight:700}';
function mount(body){
  if(!document.getElementById("radio-css")){var s=document.createElement("style");s.id="radio-css";s.textContent=CSS;document.head.appendChild(s);}
  var ejected=false;
  function draw(){
    var st=STATIONS[P.st],song=st.songs[P.song];
    if(ejected){
      body.innerHTML='<div class="shelf">'+STATIONS.map(function(s,i){return '<button data-i="'+i+'" class="'+(i===P.st?"cur":"")+'"><span class="sw" style="background:'+s.label+'"></span><span><b>'+s.name+'</b><br><small>'+s.songs.map(function(x){return x.title;}).join(" / ")+'</small></span></button>';}).join("")+'</div>';
      body.querySelectorAll(".shelf button").forEach(function(b){b.addEventListener("click",function(){ejected=false;setStation(+b.dataset.i);draw();});});
      return;
    }
    body.innerHTML='<div class="deck'+(P.playing?" on":"")+'">'+cassette(st)+
     '<div class="meta"><span>Song '+(P.song+1)+' of 4 &nbsp;<b>'+song.title+'</b></span><span class="count">000</span></div>'+
     '<div class="keys"><button data-k="prev" aria-label="Previous song">'+svgBtn("prev")+'</button><button data-k="play" aria-label="'+(P.playing?"Pause":"Play")+'" class="'+(P.playing?"down":"")+'">'+svgBtn(P.playing?"pause":"play")+'</button><button data-k="next" aria-label="Next song">'+svgBtn("next")+'</button><button data-k="eject" aria-label="Change cassette">'+svgBtn("eject")+'</button>'+
     '<label class="vol">VOL<input type="range" min="0" max="1" step="0.01" value="'+P.volume+'" aria-label="Volume"></label></div>'+
     '<div class="tracks">'+st.songs.map(function(x,i){return '<div class="'+(i===P.song?"cur":"")+'">'+(i+1)+'. '+x.title+'</div>';}).join("")+'</div></div>';
    body.querySelectorAll(".keys button").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.k;
      if(k==="play"){P.playing?pause():play();}else if(k==="prev")jumpSong(-1);else if(k==="next")jumpSong(1);else if(k==="eject"){ejected=true;draw();}});});
    body.querySelector("input[type=range]").addEventListener("input",function(e){setVolume(+e.target.value);});
  }
  function counter(){var c=body.querySelector(".count");if(c){var s=Math.floor(elapsed());c.textContent=(Math.floor(s/60)+":"+("0"+s%60).slice(-2));}}
  draw();P.listeners.push(draw);var iv=setInterval(function(){if(!body.isConnected){clearInterval(iv);P.listeners.splice(P.listeners.indexOf(draw),1);return;}counter();},500);
}

window.SomewhereicaRadio={STATIONS:STATIONS,state:P,play:play,pause:pause,next:function(){jumpSong(1);},prev:function(){jumpSong(-1);},setStation:setStation,setVolume:setVolume,setMuted:setMuted,mount:mount,renderWav:renderWav,
 restore:function(s){if(!s)return;P.st=s.st||0;P.song=s.song||0;if(typeof s.volume==="number")P.volume=s.volume;},
 onChange:function(f){P.listeners.push(f);}};
})();
