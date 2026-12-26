(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[0,2,4,5,7,9,11],t=[0,2,4,7,9],n=[{name:`Lullaby`,bpm:76,beats:4,key:60,scale:t,chords:[[0,4,7],[-3,0,4],[-7,-3,0],[-5,-1,2]],lead:{inst:`musicbox`,base:60,gain:.075,echo:.45},rhythms:[[[0,2],[2,2],[4,2],[6,2]],[[0,2],[2,1],[3,1],[4,4]],[[0,3],[3,1],[4,2],[6,2]],[[0,4],[4,2],[6,2]]],bass:[0,null,null,null,7,null,null,null],bassInst:`bass`,comp:[`pad`,null,null,null,null,null,null,null],compInst:`pad`,vol:1},{name:`Sunny Stroll`,bpm:108,beats:4,key:67,scale:t,chords:[[0,4,7],[5,9,12],[0,4,7],[7,11,14]],lead:{inst:`marimba`,base:67,gain:.11,echo:.15},rhythms:[[[0,1],[1,1],[2,2],[4,1],[5,1],[6,2]],[[0,2],[2,2],[4,4]],[[0,1],[2,1],[3,1],[4,2],[6,1],[7,1]],[[0,3],[3,3],[6,2]]],bass:[0,null,null,7,12,null,7,null],bassInst:`pluckbass`,comp:[null,`stab`,null,`stab`,null,`stab`,null,`stab`],compInst:`pluck`,perc:[0,1,0,1,0,1,0,1],vol:1.7},{name:`Bubble Waltz`,bpm:132,beats:3,key:65,scale:e,chords:[[0,4,7],[-3,0,4],[2,5,9],[7,11,14]],lead:{inst:`flute`,base:65,gain:.07,echo:.3},rhythms:[[[0,2],[2,2],[4,2]],[[0,4],[4,2]],[[0,2],[2,1],[3,1],[4,2]],[[0,6]]],bass:[0,null,null,null,null,null],bassInst:`bass`,comp:[null,null,`stab`,null,`stab`,null],compInst:`musicbox`,vol:1},{name:`Toy Parade`,bpm:116,beats:4,key:60,scale:e,chords:[[0,4,7],[7,11,14],[5,9,12],[7,11,14]],lead:{inst:`glock`,base:72,gain:.07,echo:.2},rhythms:[[[0,1],[1,1],[2,2],[4,2],[6,2]],[[0,2],[2,2],[4,2],[6,2]],[[0,3],[3,1],[4,2],[6,2]],[[0,2],[2,2],[4,4]]],bass:[0,null,7,null,0,null,7,null],bassInst:`pluckbass`,comp:[null,null,`stab`,null,null,null,`stab`,null],compInst:`organ`,perc:[3,0,2,0,3,0,2,0],vol:1.22},{name:`Starry Drift`,bpm:62,beats:4,key:60,scale:t,chords:[[0,4,7,11],[5,9,12,16],[-3,0,4,7],[-5,-1,2,4]],lead:{inst:`musicbox`,base:72,gain:.065,echo:.6},rhythms:[[[0,4],[6,2]],[[0,8]],[[2,2],[4,4]],[[0,2],[4,4]]],bass:[0,null,null,null,null,null,null,null],bassInst:`bass`,comp:[`pad`,null,null,null,null,null,null,null],compInst:`pad`,vol:.93},{name:`Island Hop`,bpm:100,beats:4,key:62,scale:e,chords:[[0,4,7],[5,9,12],[7,11,14],[5,9,12]],lead:{inst:`steel`,base:62,gain:.1,echo:.2},rhythms:[[[0,1],[1,2],[3,1],[4,2],[6,2]],[[0,3],[3,3],[6,2]],[[0,1],[1,1],[2,1],[3,2],[5,1],[6,2]],[[0,2],[2,1],[3,3],[6,2]]],bass:[0,null,null,7,12,null,7,null],bassInst:`pluckbass`,comp:[null,null,`stab`,null,null,null,`stab`,`stab`],compInst:`pluck`,perc:[3,1,1,2,3,1,1,1],swing:.12,vol:1.65}],r=e=>440*2**((e-69)/12),i=(e,t)=>(e%t+t)%t,a=e=>e[Math.floor(Math.random()*e.length)],o=class{ctx;out;echo;noiseBuf=null;bus=null;track=n[0];trackNo=0;bag=[];beat=0;next=0;endsAt=1/0;phraseA=[];phraseB=[];lastIdx=7;auto=!0;constructor(e,t){this.ctx=e,this.out=t,this.echo=e.createDelay(1),this.echo.delayTime.value=.36;let n=e.createGain();n.gain.value=.3;let r=e.createGain();r.gain.value=.35;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=2400,this.echo.connect(i).connect(n).connect(this.echo),i.connect(r).connect(t)}static get names(){return n.map(e=>e.name)}get name(){return this.track.name}change(e){let t=this.ctx,r=Math.max(this.next,t.currentTime);if(this.bus){let e=this.bus;e.gain.setTargetAtTime(0,r,.45),setTimeout(()=>e.disconnect(),(r-t.currentTime+4)*1e3)}if(e===void 0){if(this.bag.length===0){this.bag=n.map((e,t)=>t).filter(e=>e!==this.trackNo||!this.bus);for(let e=this.bag.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.bag[e],this.bag[t]]=[this.bag[t],this.bag[e]]}}e=this.bag.pop()}this.trackNo=i(e,n.length),this.track=n[this.trackNo];let a=this.bus?1.4:.1,o=this.ctx.createGain();o.gain.setValueAtTime(0,r),o.gain.setTargetAtTime(this.track.vol,r+a*.5,.35),o.connect(this.out),this.bus=o,this.beat=0,this.next=r+a,this.endsAt=this.next+70+Math.random()*50;let s=this.track.scale.length;this.lastIdx=s+2,this.phraseA=this.makePhrase(!0),this.phraseB=this.makePhrase(!1)}schedule(e){for(this.bus||this.change(),this.next<this.ctx.currentTime-.05&&(this.next=this.ctx.currentTime+.05);this.next<e;){let e=this.track,t=e.beats*2,n=Math.floor(this.beat/t),r=this.beat%t;if(this.auto&&r===0&&n>0&&n%16==0&&this.next>=this.endsAt){this.change();continue}r===0&&n>0&&n%16==0&&(this.phraseA=this.makePhrase(!0),this.phraseB=this.makePhrase(!1));let i=60/e.bpm/2,a=this.next+(r%2?(e.swing??0)*i:0);this.playSlot(e,n,r,a,i),this.beat++,this.next+=i}}playSlot(e,t,n,r,i){let a=e.beats*2,o=e.chords[t%4],s=this.bus,c=e.comp[n];if(c){let t=c===`pad`?(a-n)*i*1.05:i*1.4;for(let n of o)this.play(e.compInst,e.key+n,r,t,c===`pad`?.045:.05,s,0)}let l=e.bass[n];if(l!=null){let t=e.key-24+o[0]+l;for(;t>52;)t-=12;for(;t<36;)t+=12;let c=e.bass.slice(n+1).findIndex(e=>e!==null);this.play(e.bassInst,t,r,(c<0?a-n:c+1)*i,.1,s,0)}let u=e.perc?.[n]??0;u&&this.drum(u,r,s);let d=Math.floor(t/4)%4==2?this.phraseB:this.phraseA;for(let a of d[t%4]){if(a.slot!==n)continue;let t=this.leadMidi(e,a.idx);this.play(e.lead.inst,t,r,a.len*i,e.lead.gain,s,e.lead.echo)}}leadMidi(e,t){let n=e.scale.length;return e.lead.base+e.scale[i(t,n)]+12*Math.floor(t/n)}makePhrase(e){let t=this.track,n=t.scale.length,r=n*2+2,o=t.beats*2,s=t.beats===3?6:4,c=this.lastIdx,l=[];for(let u=0;u<4;u++){let d=t.chords[u].map(e=>i(e,12)),f=(u===3?a(t.rhythms.filter(e=>e.length<=3))??t.rhythms[0]:a(t.rhythms)).map(([e,t])=>(c=e%s===0?this.nearestChordTone(c,d):Math.max(1,Math.min(r,c+a([-2,-1,-1,1,1,2]))),{slot:e,len:t,idx:c}));if(u===3){let t=f[f.length-1];t.idx=e?Math.round(t.idx/n)*n||n:this.nearestChordTone(t.idx,d),t.len=o-t.slot}l.push(f)}return this.lastIdx=c,l}nearestChordTone(e,t){let n=this.track;for(let r=0;r<=4;r++)for(let a of r?[e-r,e+r]:[e])if(!(a<1||a>n.scale.length*2+2)&&t.includes(i(n.scale[i(a,n.scale.length)],12)))return a;return e}voice(e,t,n,r,i,a={}){let o=this.ctx,s=o.createOscillator();s.type=a.type??`sine`,s.frequency.setValueAtTime(e,t),a.to&&s.frequency.exponentialRampToValueAtTime(a.to,t+n);let c=o.createGain(),l=a.attack??.005;c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+l),a.hold&&c.gain.setValueAtTime(r,t+Math.max(l,n*.66)),c.gain.exponentialRampToValueAtTime(1e-4,t+n);let u=s;if(a.cutoff){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a.cutoff,u.connect(e),u=e}if(a.vibrato){let e=o.createOscillator();e.frequency.value=5;let r=o.createGain();r.gain.value=a.vibrato,e.connect(r).connect(s.frequency),e.start(t),e.stop(t+n+.05)}if(u.connect(c).connect(i),a.echo){let e=o.createGain();e.gain.value=a.echo,c.connect(e).connect(this.echo)}s.start(t),s.stop(t+n+.05)}play(e,t,n,i,a,o,s){let c=r(t);switch(e){case`musicbox`:this.voice(c,n,Math.max(.9,i),a,o,{echo:s}),this.voice(c*2.01,n,.45,a*.25,o);break;case`glock`:this.voice(c,n,Math.min(1.2,Math.max(.6,i)),a,o,{echo:s}),this.voice(c*2.76,n,.2,a*.2,o);break;case`marimba`:this.voice(c,n,Math.min(.55,i+.15),a,o,{echo:s}),this.voice(c*3.9,n,.06,a*.15,o);break;case`flute`:this.voice(c,n,i*.95,a,o,{type:`triangle`,attack:.06,hold:!0,cutoff:2200,vibrato:c*.006,echo:s});break;case`pluck`:this.voice(c,n,Math.min(.35,i),a,o,{type:`triangle`,cutoff:2e3});break;case`steel`:this.voice(c,n,Math.min(.6,i+.2),a,o,{echo:s}),this.voice(c*2,n,.3,a*.35,o),this.voice(c*3,n,.15,a*.12,o);break;case`pad`:this.voice(c*2,n,i,a,o,{type:`triangle`,attack:Math.min(.6,i*.3),hold:!0,cutoff:1600});break;case`organ`:this.voice(c*2,n,i,a*1.2,o,{attack:.02,hold:!0}),this.voice(c*4,n,i,a*.3,o,{attack:.02,hold:!0});break;case`bass`:this.voice(c,n,i,a*.95,o,{attack:.03,hold:!0});break;case`pluckbass`:this.voice(c,n,Math.min(.5,i),a*1.1,o,{type:`triangle`,cutoff:700,attack:.008})}}drum(e,t,n){let r=this.ctx;if(e===1){if(!this.noiseBuf){let e=Math.ceil(r.sampleRate*.2);this.noiseBuf=r.createBuffer(1,e,r.sampleRate);let t=this.noiseBuf.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}let e=r.createBufferSource();e.buffer=this.noiseBuf;let i=r.createBiquadFilter();i.type=`highpass`,i.frequency.value=6e3;let a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.035,t+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+.07),e.connect(i).connect(a).connect(n),e.start(t),e.stop(t+.1)}else e===2?this.voice(1050,t,.06,.05,n,{type:`triangle`}):this.voice(120,t,.16,.13,n,{to:48})}},s=[0,2,4,7,9],c=e=>440*2**((e-69)/12),l=(e,t=72)=>t+s[(e%5+5)%5]+12*Math.floor(e/5),u=(e,t,n,r,i,a,o,s,c=.01,l,u=!1)=>{e.hornTone(n,t,i,{type:a,gain:o,cutoff:s,attack:c,to:l,hold:u}),e.hornTone(n*r,t,i,{type:a,gain:o*.65,cutoff:s,attack:c,to:l?l*r:void 0,hold:u})},d={beep:[(e,t)=>[0,.2].forEach(n=>u(e,t+n,523,1.25,.16,`square`,.13,1800)),(e,t)=>u(e,t,587,1.25,.24,`square`,.13,2e3,.01,740,!0),(e,t)=>[[0,523,.13],[.17,587,.13],[.34,659,.36]].forEach(([n,r,i])=>u(e,t+n,r,1.25,i,`square`,.12,1900)),(e,t)=>[0,.11,.22,.33].forEach((n,r)=>u(e,t+n,r%2?784:659,1.2,.08,`square`,.11,2200))],jingle:[(e,t)=>[76,79,81,79,84].forEach((n,r)=>e.hornBell(c(n),t+r*.13,.5,.18)),(e,t)=>[84,81,79,76,79,72].forEach((n,r)=>e.hornBell(c(n),t+r*.12,.5,.17)),(e,t)=>{[72,76,79,84,88].forEach((n,r)=>e.hornBell(c(n),t+r*.07,.45,.15)),[72,76,79].forEach(n=>e.hornBell(c(n+12),t+.4,.9,.09))},(e,t)=>[79,79,81,79,84,83].forEach((n,r)=>e.hornBell(c(n),t+r*(r===3?.22:.15),.5,.17))],toot:[(e,t)=>[0,.28].forEach(n=>u(e,t+n,196,1.26,.24,`sawtooth`,.14,900,.03)),(e,t)=>u(e,t,196,1.26,.8,`sawtooth`,.13,850,.04,185,!0),(e,t)=>[[0,196,.14],[.18,196,.12],[.34,262,.34]].forEach(([n,r,i])=>u(e,t+n,r,1.26,i,`sawtooth`,.13,900,.025)),(e,t)=>{[0,.16].forEach(n=>e.hornTone(95,t+n,.13,{gain:.3,to:55,attack:.005})),u(e,t+.36,220,1.26,.3,`sawtooth`,.13,900,.03)}],siren:[(e,t)=>[0,.3,.6,.9].forEach((n,r)=>e.hornTone(r%2?587:784,t+n,.28,{type:`triangle`,gain:.16,attack:.02,vibrato:6,vibratoRate:7})),(e,t)=>{e.hornTone(520,t,.55,{type:`triangle`,gain:.16,attack:.04,to:900,hold:!0}),e.hornTone(900,t+.55,.55,{type:`triangle`,gain:.15,attack:.01,to:520,hold:!0})},(e,t)=>[0,.32].forEach(n=>e.hornTone(330,t+n,.26,{type:`triangle`,gain:.17,attack:.02,to:880})),(e,t)=>[0,.12,.24,.36].forEach(n=>e.hornBell(1175,t+n,.35,.14))],bus:[(e,t)=>[0,.32].forEach(n=>u(e,t+n,330,1.26,.26,`sawtooth`,.09,1300,.02)),(e,t)=>[0,.2,.4].forEach(n=>u(e,t+n,262,1.26,.15,`sawtooth`,.09,1200,.015)),(e,t)=>{[0,.22].forEach(n=>e.hornBell(988,t+n,.5,.15)),e.hornNoise(t+.55,.45,.1,3e3,`highpass`)},(e,t)=>[0,.14,.28].forEach((n,r)=>e.hornTone(300+r*90,t+n,.14,{gain:.2,attack:.005,to:900+r*150}))],roar:[(e,t)=>{e.hornTone(70,t,.55,{type:`sawtooth`,to:150,gain:.16,cutoff:600,attack:.05,vibrato:10,vibratoRate:14}),u(e,t+.5,196,1.26,.35,`square`,.1,1e3,.02)},(e,t)=>[0,.42].forEach(n=>e.hornTone(55,t+n,.38,{type:`sawtooth`,to:170,gain:.17,cutoff:700,attack:.03,vibrato:6,vibratoRate:18,hold:!0})),(e,t)=>u(e,t,110,1.335,.7,`square`,.12,800,.03,void 0,!0),(e,t)=>{e.hornTone(180,t,.3,{gain:.2,to:520,vibrato:30,vibratoRate:16,attack:.01}),u(e,t+.32,147,1.26,.3,`square`,.1,900,.02)}]},f=class{ctx=null;master;sfx;musicBus;engineOsc=null;engineGain=null;engineFilter=null;musicTimer=0;music=null;musicOn=localStorage.getItem(`beep-music`)!==`off`;unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(n).connect(t.destination),this.sfx=t.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=this.musicOn?.32:0,this.musicBus.connect(this.master),this.startEngine(),this.music=new o(t,this.musicBus),this.music.change(),this.musicTimer=window.setInterval(()=>{this.musicOn&&t.state===`running`&&this.music?.schedule(t.currentTime+.4)},100),document.addEventListener(`visibilitychange`,()=>{document.hidden?t.suspend():t.resume()})}this.ctx.state===`suspended`&&this.ctx.resume()}get ready(){return!!this.ctx&&this.ctx.state===`running`}setMusic(e){this.musicOn=e,localStorage.setItem(`beep-music`,e?`on`:`off`),this.ctx&&this.musicBus.gain.setTargetAtTime(e?.32:0,this.ctx.currentTime,.3)}tone(e,t,n,r={}){let i=this.ctx,a=i.createOscillator();a.type=r.type??`sine`,a.frequency.setValueAtTime(e,t),r.to&&a.frequency.exponentialRampToValueAtTime(r.to,t+n);let o=i.createGain(),s=r.gain??.3,c=r.attack??.01;o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(s,t+c),r.hold&&o.gain.setValueAtTime(s,t+Math.max(c,n*.7)),o.gain.exponentialRampToValueAtTime(1e-4,t+n);let l=a;if(r.cutoff){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=r.cutoff,l.connect(e),l=e}if(r.vibrato){let e=i.createOscillator();e.frequency.value=r.vibratoRate??6;let o=i.createGain();o.gain.value=r.vibrato,e.connect(o).connect(a.frequency),e.start(t),e.stop(t+n+.05)}l.connect(o).connect(r.dest??this.sfx),a.start(t),a.stop(t+n+.05)}bell(e,t,n,r,i){this.tone(e,t,n,{gain:r,attack:.005,dest:i}),this.tone(e*2.01,t,n*.5,{gain:r*.25,attack:.005,dest:i}),this.tone(e*3.98,t,n*.25,{gain:r*.08,attack:.005,dest:i})}noise(e,t,n,r,i=`lowpass`){let a=this.ctx,o=Math.ceil(a.sampleRate*t),s=a.createBuffer(1,o,a.sampleRate),c=s.getChannelData(0);for(let e=0;e<o;e++)c[e]=Math.random()*2-1;let l=a.createBufferSource();l.buffer=s;let u=a.createBiquadFilter();u.type=i,u.frequency.value=r;let d=a.createGain();d.gain.setValueAtTime(n,e),d.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u).connect(d).connect(this.sfx),l.start(e)}collect(e){if(!this.ready)return;let t=this.ctx.currentTime,n=e;[0,2,4].forEach((e,r)=>this.bell(c(l(n+e)),t+r*.07,.9,.22))}honks={};honk(e){if(!this.ready)return;let t=this.ctx.currentTime,n=this.honks[e]??0;this.honks[e]=n+1,d[e][n%d[e].length](this,t)}hornTone(e,t,n,r={}){this.tone(e,t,n,r)}hornBell(e,t,n,r){this.bell(e,t,n,r)}hornNoise(e,t,n,r,i=`lowpass`){this.noise(e,t,n,r,i)}bump(){if(!this.ready)return;let e=this.ctx.currentTime;this.tone(260,e,.35,{to:110,gain:.3,vibrato:18,vibratoRate:22})}boing(e=1){if(!this.ready)return;let t=this.ctx.currentTime;this.tone(330*e,t,.3,{to:520*e,gain:.18,vibrato:25,vibratoRate:18})}splash(){if(!this.ready)return;let e=this.ctx.currentTime;this.noise(e,.4,.18,1200,`bandpass`),this.tone(700,e,.15,{to:1400,gain:.05})}animal(e){if(!this.ready)return;let t=this.ctx.currentTime;switch(e){case`moo`:this.tone(150,t,.9,{type:`sawtooth`,to:118,gain:.16,attack:.12,cutoff:650,vibrato:3,vibratoRate:5});break;case`baa`:this.tone(420,t,.55,{type:`square`,to:380,gain:.07,attack:.04,cutoff:1600,vibrato:30,vibratoRate:11});break;case`squeak`:this.tone(900,t,.12,{to:1300,gain:.1,type:`triangle`}),this.tone(1e3,t+.13,.12,{to:1500,gain:.1,type:`triangle`});break;case`honk`:this.tone(330,t,.18,{type:`sawtooth`,gain:.08,cutoff:1100}),this.tone(330,t+.2,.18,{type:`sawtooth`,gain:.08,cutoff:1100});break;case`click`:for(let e=0;e<4;e++)this.noise(t+e*.06,.03,.15,3500,`highpass`);break;case`oink`:for(let e of[0,.22])this.tone(260,t+e,.16,{type:`sawtooth`,to:200,gain:.1,cutoff:900,vibrato:40,vibratoRate:30}),this.noise(t+e,.12,.05,700,`bandpass`);break;case`cluck`:for(let e of[0,.1,.2,.42])this.tone(e>.4?700:560,t+e,e>.4?.18:.07,{type:`square`,to:e>.4?420:480,gain:.06,cutoff:2200});break;case`eek`:this.tone(1400,t,.25,{to:2200,gain:.08,vibrato:60,vibratoRate:25});break;case`giggle`:[0,.1,.2,.3].forEach((e,n)=>this.tone(1100+n*90,t+e,.08,{to:1350+n*90,gain:.07,type:`triangle`}));break;case`wobble`:this.tone(260,t,.45,{to:340,gain:.14,vibrato:45,vibratoRate:12});break;case`blip`:for(let e of[0,.14,.28])this.tone(600+e*2e3,t+e,.1,{to:1600+e*2e3,gain:.08});break;case`grunt`:this.tone(110,t,.45,{type:`sawtooth`,to:78,gain:.16,cutoff:480,attack:.04}),this.noise(t,.3,.06,400,`bandpass`);break;case`ooh`:[0,.22,.46].forEach((e,n)=>this.tone(n<2?520:640,t+e,n<2?.17:.3,{to:n<2?720:980,gain:.08,type:`triangle`,vibrato:12,vibratoRate:9}));break;case`squawk`:this.tone(1300,t,.18,{type:`square`,to:850,gain:.05,cutoff:2600,vibrato:80,vibratoRate:35}),this.tone(1250,t+.22,.15,{type:`square`,to:900,gain:.05,cutoff:2600,vibrato:80,vibratoRate:35});break;case`trumpet`:this.tone(300,t,.7,{type:`sawtooth`,to:540,gain:.12,cutoff:1600,attack:.06,vibrato:14,vibratoRate:7})}}squelch(){if(!this.ready)return;let e=this.ctx.currentTime;this.noise(e,.25,.22,420,`bandpass`),this.tone(180,e,.2,{to:90,gain:.12})}clean(){if(!this.ready)return;let e=this.ctx.currentTime;[0,2,4,5,7].forEach((t,n)=>this.bell(c(l(t+5)),e+n*.06,.6,.12))}crumble(){if(!this.ready)return;let e=this.ctx.currentTime;this.noise(e,.5,.25,900),this.tone(400,e,.35,{to:160,gain:.1,type:`triangle`})}poof(){if(!this.ready)return;let e=this.ctx.currentTime;this.noise(e,.45,.2,2200),this.tone(600,e,.25,{to:300,gain:.08})}chime(e){if(!this.ready)return;let t=this.ctx.currentTime;this.bell(c(l((e%10+10)%10,72)),t,1.4,.18)}sparkle(){if(!this.ready)return;let e=this.ctx.currentTime;[0,2,4,7,9].forEach((t,n)=>this.bell(c(l(t+3)),e+n*.05,.5,.1))}countdown(e){if(!this.ready)return;let t=this.ctx.currentTime;this.tone(e>0?880:1320,t,e>0?.14:.5,{type:`triangle`,gain:.14})}whoosh(e=1.4){if(!this.ready)return;let t=this.ctx.currentTime;this.noise(t,e,.22,700,`bandpass`),this.tone(90,t,e,{to:45,gain:.12,type:`triangle`})}pop(){if(!this.ready)return;let e=this.ctx.currentTime;this.tone(500,e,.12,{to:900,gain:.18})}win(){if(!this.ready)return;let e=this.ctx.currentTime,t=[72,76,79,84,79,84,88];t.forEach((t,n)=>this.bell(c(t),e+n*.14,.8,.2)),[60,64,67,72].forEach(n=>this.tone(c(n),e+t.length*.14,1.6,{type:`triangle`,gain:.07,attack:.05}))}startEngine(){let e=this.ctx;this.engineOsc=e.createOscillator(),this.engineOsc.type=`triangle`,this.engineOsc.frequency.value=60,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type=`lowpass`,this.engineFilter.frequency.value=300,this.engineGain=e.createGain(),this.engineGain.gain.value=0;let t=e.createGain();t.gain.value=.75;let n=e.createOscillator();n.frequency.value=9;let r=e.createGain();r.gain.value=.25,n.connect(r).connect(t.gain),n.start(),this.engineOsc.connect(this.engineFilter).connect(this.engineGain).connect(t).connect(this.sfx),this.engineOsc.start()}engine(e,t,n=1){if(!this.ctx||!this.engineOsc||!this.engineGain||!this.engineFilter)return;let r=this.ctx.currentTime,i=Math.max(0,Math.min(1,e));this.engineOsc.frequency.setTargetAtTime((55+i*55)*n,r,.15),this.engineFilter.frequency.setTargetAtTime(220+i*380,r,.15),this.engineGain.gain.setTargetAtTime(t?.025+i*.035:0,r,.2)}newTune(e){this.music?.change(e)}get tune(){return this.music?.name??``}dispose(){window.clearInterval(this.musicTimer),this.ctx?.close()}},p=1e3,m=1001,h=1002,g=1003,_=1004,v=1005,y=1006,b=1007,x=1008,S=1009,C=1010,w=1011,T=1012,E=1013,D=1014,O=1015,k=1016,A=1017,ee=1018,te=1020,j=35902,ne=35899,M=1021,re=1022,ie=1023,ae=1026,oe=1027,se=1028,ce=1029,le=1030,ue=1031,de=1033,fe=33776,pe=33777,me=33778,he=33779,ge=35840,_e=35841,ve=35842,ye=35843,be=36196,xe=37492,Se=37496,Ce=37488,we=37489,Te=37490,Ee=37491,De=37808,Oe=37809,ke=37810,Ae=37811,je=37812,Me=37813,Ne=37814,Pe=37815,Fe=37816,Ie=37817,N=37818,Le=37819,Re=37820,ze=37821,P=36492,Be=36494,F=36495,Ve=36283,He=36284,Ue=36285,We=36286,Ge=2300,Ke=2301,qe=2302,Je=2303,Ye=2400,Xe=2401,Ze=2402,Qe=3200,$e=`srgb`,et=`srgb-linear`,tt=`linear`,nt=`srgb`,rt=7680,it=35044,at=35048,ot=2e3;function st(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ut(){let e=lt(`canvas`);return e.style.display=`block`,e}var dt={};function ft(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mt(...e){let t=e.join(` `);t in dt||(dt[t]=!0,I(...e))}function ht(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yt=1234567,bt=Math.PI/180,xt=180/Math.PI;function St(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(vt[e&255]+vt[e>>8&255]+vt[e>>16&255]+vt[e>>24&255]+`-`+vt[t&255]+vt[t>>8&255]+`-`+vt[t>>16&15|64]+vt[t>>24&255]+`-`+vt[n&63|128]+vt[n>>8&255]+`-`+vt[n>>16&255]+vt[n>>24&255]+vt[r&255]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function Ct(e,t){return(e%t+t)%t}function wt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Tt(e,t,n){return e===t?0:(n-e)/(t-e)}function Et(e,t,n){return(1-n)*e+n*t}function Dt(e,t,n,r){return Et(e,t,1-Math.exp(-n*r))}function Ot(e,t=1){return t-Math.abs(Ct(e,t*2)-t)}function kt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function At(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function jt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Mt(e,t){return e+Math.random()*(t-e)}function Nt(e){return e*(.5-Math.random())}function Pt(e){e!==void 0&&(yt=e);let t=yt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ft(e){return e*bt}function It(e){return e*xt}function Lt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Rt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function zt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Bt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Vt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ht(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ut(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Wt={DEG2RAD:bt,RAD2DEG:xt,generateUUID:St,clamp:R,euclideanModulo:Ct,mapLinear:wt,inverseLerp:Tt,lerp:Et,damp:Dt,pingpong:Ot,smoothstep:kt,smootherstep:At,randInt:jt,randFloat:Mt,randFloatSpread:Nt,seededRandom:Pt,degToRad:Ft,radToDeg:It,isPowerOfTwo:Lt,ceilPowerOfTwo:Rt,floorPowerOfTwo:zt,setQuaternionFromProperEuler:Bt,normalize:Ut,denormalize:Ht},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kt.copy(this).projectOnVector(e),this.sub(Kt)}reflect(e){return this.sub(Kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kt=new B,qt=new Gt,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Jt.makeScale(e,t)),this}rotate(e){return mt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Jt.makeRotation(-e)),this}translate(e,t){return mt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jt=new V,Yt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zt(){let e={enabled:!0,workingColorSpace:et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=$t(e.r),e.g=$t(e.g),e.b=$t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=en(e.r),e.g=en(e.g),e.b=en(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[et]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:Yt,fromXYZ:Xt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Yt,fromXYZ:Xt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),e}var Qt=Zt();function $t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function en(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tn,nn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tn===void 0&&(tn=lt(`canvas`)),tn.width=e.width,tn.height=e.height;let t=tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=$t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor($t(t[e]/255)*255):t[e]=$t(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rn=0,an=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(on(r[t].image)):e.push(on(r[t]))}else e=on(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function on(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var sn=0,cn=new B,ln=class e extends _t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=m,i=m,a=y,o=x,s=ie,c=S,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=St(),this.name=``,this.source=new an(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cn).x}get height(){return this.source.getSize(cn).y}get depth(){return this.source.getSize(cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case p:e.x-=Math.floor(e.x);break;case m:e.x=e.x<0?0:1;break;case h:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case p:e.y-=Math.floor(e.y);break;case m:e.y=e.y<0?0:1;break;case h:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null,ln.DEFAULT_MAPPING=300,ln.DEFAULT_ANISOTROPY=1;var un=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dn=class extends _t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:y,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new un(0,0,e,t),this.scissorTest=!1,this.viewport=new un(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ln({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:y,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new an(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fn=class extends dn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pn=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=g,this.minFilter=g,this.wrapR=m,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mn=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=g,this.minFilter=g,this.wrapR=m,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hn.setFromMatrixColumn(e,0).length(),i=1/hn.setFromMatrixColumn(e,1).length(),a=1/hn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_n,e,vn)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yn.crossVectors(n,xn),yn.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yn.crossVectors(n,xn)),yn.normalize(),bn.crossVectors(xn,yn),r[0]=yn.x,r[4]=bn.x,r[8]=xn.x,r[1]=yn.y,r[5]=bn.y,r[9]=xn.y,r[2]=yn.z,r[6]=bn.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*M,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*M,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*M,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*M,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hn.set(r[0],r[1],r[2]).length(),o=hn.set(r[4],r[5],r[6]).length(),s=hn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gn.copy(this);let c=1/a,l=1/o,u=1/s;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=l,gn.elements[5]*=l,gn.elements[6]*=l,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ot,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ot,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hn=new B,gn=new H,_n=new B(0,0,0),vn=new B(1,1,1),yn=new B,bn=new B,xn=new B,Sn=new H,Cn=new Gt,wn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cn.setFromEuler(this),this.setFromQuaternion(Cn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER=`XYZ`;var Tn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},En=0,Dn=new B,On=new Gt,kn=new H,An=new B,jn=new B,Mn=new B,Nn=new Gt,Pn=new B(1,0,0),Fn=new B(0,1,0),In=new B(0,0,1),Ln={type:`added`},Rn={type:`removed`},zn={type:`childadded`,child:null},Bn={type:`childremoved`,child:null},Vn=class e extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=St(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new wn,r=new Gt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis(Pn,e)}rotateY(e){return this.rotateOnAxis(Fn,e)}rotateZ(e){return this.rotateOnAxis(In,e)}translateOnAxis(e,t){return Dn.copy(e).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pn,e)}translateY(e){return this.translateOnAxis(Fn,e)}translateZ(e){return this.translateOnAxis(In,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?An.copy(e):An.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(jn,An,this.up):kn.lookAt(An,jn,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),On.setFromRotationMatrix(kn),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,e,Mn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Vn.DEFAULT_UP=new B(0,1,0),Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends Vn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Hn={type:`move`},Un=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qt.workingColorSpace){if(e=Ct(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=qn(i,r,e+1/3),this.g=qn(i,r,e),this.b=qn(i,r,e-1/3)}return Qt.colorSpaceToWorking(this,r),this}setStyle(e,t=$e){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Wn[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}copyLinearToSRGB(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return Qt.workingToColorSpace(Jn.copy(this),e),Math.round(R(Jn.r*255,0,255))*65536+Math.round(R(Jn.g*255,0,255))*256+Math.round(R(Jn.b*255,0,255))}getHexString(e=$e){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.workingToColorSpace(Jn.copy(this),t);let n=Jn.r,r=Jn.g,i=Jn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Qt.workingColorSpace){return Qt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=$e){Qt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,n=Jn.g,r=Jn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Kn);let n=Et(Gn.h,Kn.h,t),r=Et(Gn.s,Kn.s,t),i=Et(Gn.l,Kn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new W;W.NAMES=Wn;var Yn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xn=class extends Vn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new B,Qn=new B,$n=new B,er=new B,tr=new B,nr=new B,rr=new B,ir=new B,ar=new B,or=new B,sr=new un,cr=new un,lr=new un,ur=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zn.subVectors(e,t),r.cross(Zn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Zn.subVectors(r,t),Qn.subVectors(n,t),$n.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Qn),s=Zn.dot($n),c=Qn.dot(Qn),l=Qn.dot($n),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,er)!==null&&er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,er)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,er.x),s.addScaledVector(a,er.y),s.addScaledVector(o,er.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sr.setScalar(0),cr.setScalar(0),lr.setScalar(0),sr.fromBufferAttribute(e,t),cr.fromBufferAttribute(e,n),lr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sr,i.x),a.addScaledVector(cr,i.y),a.addScaledVector(lr,i.z),a}static isFrontFacing(e,t,n,r){return Zn.subVectors(n,t),Qn.subVectors(e,t),Zn.cross(Qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Zn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tr.subVectors(r,n),nr.subVectors(i,n),ir.subVectors(e,n);let s=tr.dot(ir),c=nr.dot(ir);if(s<=0&&c<=0)return t.copy(n);ar.subVectors(e,r);let l=tr.dot(ar),u=nr.dot(ar);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tr,a);or.subVectors(e,i);let f=tr.dot(or),p=nr.dot(or);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pr):pr.fromBufferAttribute(r,t),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Sr.subVectors(this.max,xr),hr.subVectors(e.a,xr),gr.subVectors(e.b,xr),_r.subVectors(e.c,xr),vr.subVectors(gr,hr),yr.subVectors(_r,gr),br.subVectors(hr,_r);let t=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-br.z,br.y,vr.z,0,-vr.x,yr.z,0,-yr.x,br.z,0,-br.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-br.y,br.x,0];return!Tr(t,hr,gr,_r,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Tr(t,hr,gr,_r,Sr))?!1:(Cr.crossVectors(vr,yr),t=[Cr.x,Cr.y,Cr.z],Tr(t,hr,gr,_r,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new B,new B,new B,new B,new B,new B,new B,new B],pr=new B,mr=new dr,hr=new B,gr=new B,_r=new B,vr=new B,yr=new B,br=new B,xr=new B,Sr=new B,Cr=new B,wr=new B;function Tr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wr.fromArray(e,a);let o=i.x*Math.abs(wr.x)+i.y*Math.abs(wr.y)+i.z*Math.abs(wr.z),s=t.dot(wr),c=n.dot(wr),l=r.dot(wr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Er=new B,Dr=new z,Or=0,kr=class extends _t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=it,this.updateRanges=[],this.gpuType=O,this.version=0,this._normalizationScale=e===void 0?void 0:Vt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.array):Math.round(e*t)}},Ar=class extends kr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends kr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mr=class extends kr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nr=new dr,Pr=new B,Fr=new B,Ir=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Pr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Fr)),this.expandByPoint(Pr.copy(e.center).sub(Fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lr=0,Rr=new H,zr=new Vn,Br=new B,Vr=new dr,Hr=new dr,Ur=new B,Wr=class e extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lr++}),this.uuid=St(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(st(e)?jr:Ar)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rr.makeRotationFromQuaternion(e),this.applyMatrix4(Rr),this}rotateX(e){return Rr.makeRotationX(e),this.applyMatrix4(Rr),this}rotateY(e){return Rr.makeRotationY(e),this.applyMatrix4(Rr),this}rotateZ(e){return Rr.makeRotationZ(e),this.applyMatrix4(Rr),this}translate(e,t,n){return Rr.makeTranslation(e,t,n),this.applyMatrix4(Rr),this}scale(e,t,n){return Rr.makeScale(e,t,n),this.applyMatrix4(Rr),this}lookAt(e){return zr.lookAt(e),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Mr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,Vr.min),this.boundingBox.expandByPoint(Ur),Ur.addVectors(this.boundingBox.max,Vr.max),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(Vr.min),this.boundingBox.expandByPoint(Vr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(Vr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Hr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(Vr.min,Hr.min),Vr.expandByPoint(Ur),Ur.addVectors(Vr.max,Hr.max),Vr.expandByPoint(Ur)):(Vr.expandByPoint(Hr.min),Vr.expandByPoint(Hr.max))}Vr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ur.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ur));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ur.fromBufferAttribute(a,t),o&&(Br.fromBufferAttribute(e,t),Ur.add(Br)),r=Math.max(r,n.distanceToSquared(Ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new kr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new kr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ur.fromBufferAttribute(e,t),Ur.normalize(),e.setXYZ(t,Ur.x,Ur.y,Ur.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new kr(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=it,this.updateRanges=[],this.version=0,this.uuid=St()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=St()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var qr=new B,Jr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Vt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix4(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyNormalMatrix(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.transformDirection(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ft(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new kr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ft(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.data.array):Math.round(e*t)}},Yr=new B,Xr=new B,Zr=new V,Qr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yr.subVectors(n,t).cross(Xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Yr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zr.getNormalMatrix(e),r=this.coplanarPoint(Yr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$r=0,ei=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$r++}),this.uuid=St(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rt,this.stencilZFail=rt,this.stencilZPass=rt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Qr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ni,ri=new B,ii=new B,ai=new B,oi=new z,si=new z,ci=new H,li=new B,ui=new B,di=new B,fi=new z,pi=new z,mi=new z,hi=class extends Vn{constructor(e=new ti){if(super(),this.isSprite=!0,this.type=`Sprite`,ni===void 0){ni=new Wr;let e=new Gr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ni.setIndex([0,1,2,0,2,3]),ni.setAttribute(`position`,new Jr(e,3,0,!1)),ni.setAttribute(`uv`,new Jr(e,2,3,!1))}this.geometry=ni,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ii.setFromMatrixScale(this.matrixWorld),ci.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ai.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ii.multiplyScalar(-ai.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gi(li.set(-.5,-.5,0),ai,a,ii,r,i),gi(ui.set(.5,-.5,0),ai,a,ii,r,i),gi(di.set(.5,.5,0),ai,a,ii,r,i),fi.set(0,0),pi.set(1,0),mi.set(1,1);let o=e.ray.intersectTriangle(li,ui,di,!1,ri);if(o===null&&(gi(ui.set(-.5,.5,0),ai,a,ii,r,i),pi.set(0,1),o=e.ray.intersectTriangle(li,di,ui,!1,ri),o===null))return;let s=e.ray.origin.distanceTo(ri);s<e.near||s>e.far||t.push({distance:s,point:ri.clone(),uv:ur.getInterpolation(ri,li,ui,di,fi,pi,mi,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gi(e,t,n,r,i,a){oi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?si.copy(oi):(si.x=a*oi.x-i*oi.y,si.y=i*oi.x+a*oi.y),e.copy(t),e.x+=si.x,e.y+=si.y,e.applyMatrix4(ci)}var _i=new B,vi=new B,yi=class extends Vn{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){_i.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(_i);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){_i.setFromMatrixPosition(e.matrixWorld),vi.setFromMatrixPosition(this.matrixWorld);let n=_i.distanceTo(vi)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},bi=new B,xi=new B,Si=new B,Ci=new B,wi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xi.copy(e).add(t).multiplyScalar(.5),Si.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(xi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Si),o=Ci.dot(this.direction),s=-Ci.dot(Si),c=Ci.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xi).addScaledVector(Si,d),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let ne=S/w,M=C/w,re=1/w,ie=T-ne*D,ae=E-M*D,oe=O-ne*A,se=k-M*A,ce=ee-ne*j,le=te-M*j,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*j);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ei=new H,Di=new wi,Oi=new Ir,ki=new B,Ai=new B,ji=new B,Mi=new B,Ni=new B,Pi=new B,Fi=new B,Ii=new B,G=class extends Vn{constructor(e=new Wr,t=new Ti){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Pi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ni.fromBufferAttribute(s,e),a?Pi.addScaledVector(Ni,r):Pi.addScaledVector(Ni.sub(t),r))}t.add(Pi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(i),Di.copy(e.ray).recast(e.near),Oi.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Oi,ki)===null||Di.origin.distanceToSquared(ki)>(e.far-e.near)**2)||(Ei.copy(i).invert(),Di.copy(e.ray).applyMatrix4(Ei),(n.boundingBox===null||Di.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Li(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ii.copy(s),Ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ii);return l<n.near||l>n.far?null:{distance:l,point:Ii.clone(),object:e}}function Ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ai),e.getVertexPosition(c,ji),e.getVertexPosition(l,Mi);let u=Li(e,t,n,r,Ai,ji,Mi,Fi);if(u){let e=new B;ur.getBarycoord(Fi,Ai,ji,Mi,e),i&&(u.uv=ur.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=ur.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=ur.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};ur.getNormal(Ai,ji,Mi,t.normal),u.face=t,u.barycoord=e}return u}var zi=class extends ln{constructor(e=null,t=1,n=1,r,i,a,o,s,c=g,l=g,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bi=class extends kr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new H,Hi=new H,Ui=[],Wi=new dr,Gi=new H,Ki=new G,qi=new Ir,Ji=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Gi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Wi.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),qi.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),e.ray.intersectsSphere(qi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Vi),Hi.multiplyMatrices(n,Vi),Ki.matrixWorld=Hi,Ki.raycast(e,Ui);for(let e=0,n=Ui.length;e<n;e++){let n=Ui[e];n.instanceId=i,n.object=this,t.push(n)}Ui.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(r*this.count),r,this.count,se,O));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new Ir,Xi=new z(.5,.5),Zi=new B,Qi=class{constructor(e=new Qr,t=new Qr,n=new Qr,r=new Qr,i=new Qr,a=new Qr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ot,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476+Xi.distanceTo(e.center),Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zi.x=r.normal.x>0?e.max.x:e.min.x,Zi.y=r.normal.y>0?e.max.y:e.min.y,Zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$i=new H,ea=class e{constructor(){this.coordinateSystem=ot,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];$i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Qi),n[e].setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function ta(e,t){return e-t}function na(e,t){return e.z-t.z}function ra(e,t){return t.z-e.z}var ia=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},aa=new H,oa=new W(1,1,1),sa=new Qi,ca=new ea,la=new dr,ua=new Ir,da=new B,fa=new B,pa=new B,ma=new B,ha=new ia,ga=new G,_a=[];function va(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function ya(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var ba=class extends G{constructor(e,t,n=t*2,r){super(new Wr,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new zi(new Float32Array(e*e*4),e,e,ie,O);this._matricesTexture=t}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new zi(new Uint32Array(e*e),e,e,ce,D);this._indirectTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new zi(new Float32Array(e*e*4).fill(1),e,e,ie,O);t.colorSpace=Qt.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new kr(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new kr(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,aa),this.getBoundingBoxAt(r,la).applyMatrix4(aa),e.union(la)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,aa),this.getBoundingSphereAt(r,ua).applyMatrix4(aa),e.union(ua)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ta),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;aa.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(oa.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex();if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ta),o=this._availableGeometryIds.shift(),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);va(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new dr,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(da.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new Ir;this.getBoundingBoxAt(e,la),la.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),da.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(da))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(ta);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);ya(this._multiDrawCounts,r),ya(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);ya(this._mergedDrawCounts,a),ya(this._mergedDrawStarts,o),ya(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),ya(c.image.data,this._indirectTexture.image.data),l.dispose(),this._initMatricesTexture(),ya(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ya(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Wr,this._initializeGeometry(r));let i=this.geometry;r.index&&ya(r.index.array,i.index.array);for(let e in r.attributes)ya(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;ga.material=this.material,ga.geometry.index=a.index,ga.geometry.attributes=a.attributes,ga.geometry.boundingBox===null&&(ga.geometry.boundingBox=new dr),ga.geometry.boundingSphere===null&&(ga.geometry.boundingSphere=new Ir);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];ga.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,ga.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,ga.geometry.boundingBox),this.getBoundingSphereAt(o,ga.geometry.boundingSphere),ga.raycast(e,_a);for(let e=0,n=_a.length;e<n;e++){let n=_a[e];n.object=this,n.batchId=a,t.push(n)}_a.length=0}ga.material=null,ga.geometry.index=null,ga.geometry.attributes={},ga.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,r=`multiDraw`){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let i=t.getIndex(),a=i===null?1:i.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let s=this._instanceInfo,c=this._multiDrawStarts,l=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,m=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,_=e.isArrayCamera?ca:sa;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(aa,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){aa.copy(this.matrixWorld).invert(),fa.setFromMatrixPosition(e.matrixWorld).applyMatrix4(aa),pa.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(aa);for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex;this.getMatrixAt(e,aa),this.getBoundingSphereAt(t,ua).applyMatrix4(aa);let n=!1;if(m&&(n=!_.intersectsSphere(ua)),!n){let n=p[t],r=ma.subVectors(ua.center,fa).dot(pa);ha.push(n.start,n.count,r,e)}}let t=ha.list,i=this.customSort;i===null?t.sort(n.transparent?ra:na):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=n.index,v++}ha.reset()}else for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex,n=!1;if(m&&(this.getMatrixAt(e,aa),this.getBoundingSphereAt(t,ua).applyMatrix4(aa),n=!_.intersectsSphere(ua)),!n){let n=p[t],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=e,v++}}h.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},xa=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sa=new H,Ca=new wi,wa=new Ir,Ta=new B,Ea=class extends Vn{constructor(e=new Wr,t=new xa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),wa.radius+=i,e.ray.intersectsSphere(wa)===!1)return;Sa.copy(r).invert(),Ca.copy(e.ray).applyMatrix4(Sa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ta.fromBufferAttribute(l,n),Da(Ta,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ta.fromBufferAttribute(l,a),Da(Ta,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Da(e,t,n,r,i,a,o){let s=Ca.distanceSqToPoint(e);if(s<n){let n=new B;Ca.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oa=class extends ln{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends ln{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends ln{constructor(e,t,n=D,r,i,a,o=g,s=g,c,l=ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new an(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends Aa{constructor(e,t=D,n=301,r,i,a=g,o=g,s,c=ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends Wr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Mr(c,3)),this.setAttribute(`normal`,new Mr(l,3)),this.setAttribute(`uv`,new Mr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Na=class e extends Wr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Mr(o,3)),this.setAttribute(`normal`,new Mr(s,3)),this.setAttribute(`uv`,new Mr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pa=class e extends Wr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Mr(a,3)),this.setAttribute(`normal`,new Mr(o,3)),this.setAttribute(`uv`,new Mr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends Wr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Mr(u,3)),this.setAttribute(`normal`,new Mr(d,3)),this.setAttribute(`uv`,new Mr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class e extends Wr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Mr(i,3)),this.setAttribute(`normal`,new Mr(i.slice(),3)),this.setAttribute(`uv`,new Mr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},La=class e extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ra=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},za=class extends Ra{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends za{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Va(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ha=new B,Ua=new B,Wa=new Va,Ga=new Va,Ka=new Va,qa=class extends Ra{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ua.subVectors(r[0],r[1]).add(r[0]),c=Ua);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ha.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ha),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Wa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ga.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Wa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ga.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Wa.calc(s),Ga.calc(s),Ka.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ja(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ya(e,t){let n=1-e;return n*n*t}function Xa(e,t){return 2*(1-e)*e*t}function Za(e,t){return e*e*t}function Qa(e,t,n,r){return Ya(e,t)+Xa(e,n)+Za(e,r)}function $a(e,t){let n=1-e;return n*n*n*t}function eo(e,t){let n=1-e;return 3*n*n*e*t}function to(e,t){return 3*(1-e)*e*e*t}function no(e,t){return e*e*e*t}function ro(e,t,n,r,i){return $a(e,t)+eo(e,n)+to(e,r)+no(e,i)}var io=class extends Ra{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ro(e,r.x,i.x,a.x,o.x),ro(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Ra{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ro(e,r.x,i.x,a.x,o.x),ro(e,r.y,i.y,a.y,o.y),ro(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Ra{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Ra{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Ra{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Qa(e,r.x,i.x,a.x),Qa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Ra{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Qa(e,r.x,i.x,a.x),Qa(e,r.y,i.y,a.y),Qa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Ra{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ja(o,s.x,c.x,l.x,u.x),Ja(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:qa,CubicBezierCurve:io,CubicBezierCurve3:ao,EllipseCurve:za,LineCurve:oo,LineCurve3:so,QuadraticBezierCurve:co,QuadraticBezierCurve3:lo,SplineCurve:uo}),po=class extends Ra{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},mo=class extends po{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new co(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new io(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new uo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new za(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ho=class extends mo{constructor(e){super(e),this.uuid=St(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new mo().fromJSON(n))}return this}};function go(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_o(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=wo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yo(a,o,n,s,c,l,0),o}function _o(e,t,n,r,i){let a;if(i===Jo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Go(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Go(i/r|0,e[i],e[i+1],a);return a&&Lo(a,a.next)&&(Ko(a),a=a.next),a}function vo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Lo(n,n.next)||Io(n.prev,n,n.next)===0)){if(Ko(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ko(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xo(e,r,i,a):bo(e))t.push(c.i,e.i,l.i),Ko(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=So(vo(e),t),yo(e,t,n,r,i,a,2)):o===2&&Co(e,t,n,r,i,a):yo(vo(e),t,n,r,i,a,1);break}}}function bo(e){let t=e.prev,n=e,r=e.next;if(Io(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Po(i,s,a,c,o,l,m.x,m.y)&&Io(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Io(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=jo(p,m,t,n,r),v=jo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Po(s,u,c,d,l,f,y.x,y.y)&&Io(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Po(s,u,c,d,l,f,b.x,b.y)&&Io(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Po(s,u,c,d,l,f,y.x,y.y)&&Io(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Po(s,u,c,d,l,f,b.x,b.y)&&Io(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function So(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Lo(r,i)&&Ro(r,n,n.next,i)&&Ho(r,i)&&Ho(i,r)&&(t.push(r.i,n.i,i.i),Ko(n),Ko(n.next),n=e=i),n=n.next}while(n!==e);return vo(n)}function Co(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fo(o,e)){let s=Wo(o,e);o=vo(o,o.next),s=vo(s,s.next),yo(o,t,n,r,i,a,0),yo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_o(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Mo(o))}i.sort(To);for(let e=0;e<i.length;e++)n=Eo(i[e],n);return n}function To(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Eo(e,t){let n=Do(e,t);if(!n)return t;let r=Wo(n,e);return vo(r,r.next),vo(n,n.next)}function Do(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Lo(e,n))return n;do{if(Lo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&No(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ho(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Oo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Oo(e,t){return Io(e.prev,e,t.prev)<0&&Io(t.next,e,e.next)<0}function ko(e,t,n,r){let i=e;do i.z===0&&(i.z=jo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ao(i)}function Ao(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function jo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Mo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function No(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Po(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&No(e,t,n,r,i,a,o,s)}function Fo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Vo(e,t)&&(Ho(e,t)&&Ho(t,e)&&Uo(e,t)&&(Io(e.prev,e,t.prev)||Io(e,t.prev,t))||Lo(e,t)&&Io(e.prev,e,e.next)>0&&Io(t.prev,t,t.next)>0)}function Io(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Lo(e,t){return e.x===t.x&&e.y===t.y}function Ro(e,t,n,r){let i=Bo(Io(e,t,n)),a=Bo(Io(e,t,r)),o=Bo(Io(n,r,e)),s=Bo(Io(n,r,t));return!!(i!==a&&o!==s||i===0&&zo(e,n,t)||a===0&&zo(e,r,t)||o===0&&zo(n,e,r)||s===0&&zo(n,t,r))}function zo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Bo(e){return e>0?1:e<0?-1:0}function Vo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ro(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ho(e,t){return Io(e.prev,e,e.next)<0?Io(e,t,e.next)>=0&&Io(e,e.prev,t)>=0:Io(e,t,e.prev)<0||Io(e,e.next,t)<0}function Uo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Wo(e,t){let n=qo(e.i,e.x,e.y),r=qo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Go(e,t,n,r){let i=qo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ko(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Yo=class{static triangulate(e,t,n=2){return go(e,t,n)}},Xo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Zo(e),Qo(n,e);let a=e.length;t.forEach(Zo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Qo(n,t[e]);let o=Yo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Zo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Qo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var $o=class e extends Wr{constructor(e=new ho([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Mr(r,3)),this.setAttribute(`uv`,new Mr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?es:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Xo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Xo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,ne=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),ne=ne.concat(j)}let M;if(p===0)M=Xo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}M=Xo.triangulateShape(e,t)}let re=M.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ne[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ne[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=M[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=M[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=M[e];le(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=M[e];le(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ts(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fo[i.type]().fromJSON(i)),new e(r,t.options)}},es={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function ts(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ns=class e extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rs=class e extends Ia{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},is=class e extends Wr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},as=class e extends Wr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Mr(s,3)),this.setAttribute(`normal`,new Mr(c,3)),this.setAttribute(`uv`,new Mr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},os=class e extends Wr{constructor(e=new ho([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Mr(r,3)),this.setAttribute(`normal`,new Mr(i,3)),this.setAttribute(`uv`,new Mr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Xo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Xo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Xo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ss(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ss(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var J=class e extends Wr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cs=class e extends Wr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Mr(c,3)),this.setAttribute(`normal`,new Mr(l,3)),this.setAttribute(`uv`,new Mr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ls=class e extends Wr{constructor(e=new lo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Mr(u,3)),this.setAttribute(`normal`,new Mr(d,3)),this.setAttribute(`uv`,new Mr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function us(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fs(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ds(e){let t={};for(let n=0;n<e.length;n++){let r=us(e[n]);for(let e in r)t[e]=r[e]}return t}function fs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ps(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ms(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var hs={clone:us,merge:ds},gs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_s=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vs=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gs,this.fragmentShader=_s,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=ps(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new un().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ys=class extends vs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bs=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new W(16777215),this.specular=new W(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ss=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cs=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ts(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ds=class extends Es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ye,endingEnd:Ye}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xe:i=e,o=2*t-n;break;case Ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xe:a=e,s=2*n-t;break;case Ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Os=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ks=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},As=class extends Es{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ns(n,t,g,y,r);i[p]=js(x,o,_,b,m)}return i}};function js(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ms(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ns(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=js(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ms(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ps=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ts(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ks(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new As(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ge:t=this.InterpolantFactoryMethodDiscrete;break;case Ke:t=this.InterpolantFactoryMethodLinear;break;case qe:t=this.InterpolantFactoryMethodSmooth;break;case Je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ge;case this.InterpolantFactoryMethodLinear:return Ke;case this.InterpolantFactoryMethodSmooth:return qe;case this.InterpolantFactoryMethodBezier:return Je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ts(this.settings)&&(Fs(this.settings.inTangents,e),Fs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ts(this.settings)&&(Is(this.settings.inTangents,e),Is(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ts(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Is(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ps.prototype.ValueTypeName=``,Ps.prototype.TimeBufferType=Float32Array,Ps.prototype.ValueBufferType=Float32Array,Ps.prototype.DefaultInterpolation=Ke;var Ls=class extends Ps{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName=`bool`,Ls.prototype.ValueBufferType=Array,Ls.prototype.DefaultInterpolation=Ge,Ls.prototype.InterpolantFactoryMethodLinear=void 0,Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}};Rs.prototype.ValueTypeName=`color`;var zs=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}};zs.prototype.ValueTypeName=`number`;var Bs=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Gt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vs=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Bs(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName=`quaternion`,Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Ps{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName=`string`,Hs.prototype.ValueBufferType=Array,Hs.prototype.DefaultInterpolation=Ge,Hs.prototype.InterpolantFactoryMethodLinear=void 0,Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}};Us.prototype.ValueTypeName=`vector`;var Ws=class extends Vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gs=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ks=new H,qs=new B,Js=new B,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=S,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qs.setFromMatrixPosition(e.matrixWorld),t.position.copy(qs),Js.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Js),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ks.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ks,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ks)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xs=new B,Zs=new Gt,Qs=new B,$s=class extends Vn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=ot,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xs,Zs,Qs),Qs.x===1&&Qs.y===1&&Qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,Zs,Qs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xs,Zs,Qs),Qs.x===1&&Qs.y===1&&Qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,Zs,Qs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ec=new B,tc=new z,nc=new z,rc=class extends $s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xt*2*Math.atan(Math.tan(bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ec.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ec.x,ec.y).multiplyScalar(-e/ec.z),ec.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ec.x,ec.y).multiplyScalar(-e/ec.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ic=class extends Ys{constructor(){super(new rc(90,1,.5,500)),this.isPointLightShadow=!0}},ac=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ic}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oc=class extends $s{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends Ys{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cc=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lc=-90,uc=1,dc=class extends Vn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rc(lc,uc,e,t);r.layers=this.layers,this.add(r);let i=new rc(lc,uc,e,t);i.layers=this.layers,this.add(i);let a=new rc(lc,uc,e,t);a.layers=this.layers,this.add(a);let o=new rc(lc,uc,e,t);o.layers=this.layers,this.add(o);let s=new rc(lc,uc,e,t);s.layers=this.layers,this.add(s);let c=new rc(lc,uc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends rc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pc=`\\[\\]\\.:\\/`,mc=RegExp(`[\\[\\]\\.:\\/]`,`g`),hc=`[^\\[\\]\\.:\\/]`,gc=`[^`+pc.replace(`\\.`,``)+`]`,_c=`((?:WC+[\\/:])*)`.replace(`WC`,hc),vc=`(WCOD+)?`.replace(`WCOD`,gc),yc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hc),bc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hc),xc=RegExp(`^`+_c+vc+yc+bc+`$`),Sc=[`material`,`materials`,`bones`,`map`],Cc=class{constructor(e,t,n){let r=n||wc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mc,``)}static parseTrackName(e){let t=xc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;L(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wc.Composite=Cc,wc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wc.prototype.GetterByBindingType=[wc.prototype._getValue_direct,wc.prototype._getValue_array,wc.prototype._getValue_arrayElement,wc.prototype._getValue_toArray],wc.prototype.SetterByBindingTypeAndVersioning=[[wc.prototype._setValue_direct,wc.prototype._setValue_direct_setNeedsUpdate,wc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wc.prototype._setValue_array,wc.prototype._setValue_array_setNeedsUpdate,wc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wc.prototype._setValue_arrayElement,wc.prototype._setValue_arrayElement_setNeedsUpdate,wc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wc.prototype._setValue_fromArray,wc.prototype._setValue_fromArray_setNeedsUpdate,wc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tc=new H,Ec=class{constructor(e,t,n=0,r=1/0){this.ray=new wi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tc),this}intersectObject(e,t=!0,n=[]){return Oc(e,this,n,t),n.sort(Dc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Oc(e[r],this,n,t);return n.sort(Dc),n}};function Dc(e,t){return e.distance-t.distance}function Oc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Oc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function kc(e,t,n,r){let i=Ac(r);switch(n){case M:return e*t;case se:return e*t/i.components*i.byteLength;case ce:return e*t/i.components*i.byteLength;case le:return e*t*2/i.components*i.byteLength;case ue:return e*t*2/i.components*i.byteLength;case re:return e*t*3/i.components*i.byteLength;case ie:return e*t*4/i.components*i.byteLength;case de:return e*t*4/i.components*i.byteLength;case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:case ye:return Math.max(e,16)*Math.max(t,8)/4;case ge:case ve:return Math.max(e,8)*Math.max(t,8)/2;case be:case xe:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case De:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ke:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case je:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ie:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case N:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Le:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Re:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ze:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case P:case Be:case F:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ac(e){switch(e){case S:case C:return{byteLength:1,components:1};case T:case w:case k:return{byteLength:2,components:1};case A:case ee:return{byteLength:2,components:4};case D:case E:case O:return{byteLength:4,components:1};case j:case ne:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function jc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Mc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Nc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Pc={basic:{uniforms:ds([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Nc.meshbasic_vert,fragmentShader:Nc.meshbasic_frag},lambert:{uniforms:ds([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Nc.meshlambert_vert,fragmentShader:Nc.meshlambert_frag},phong:{uniforms:ds([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nc.meshphong_vert,fragmentShader:Nc.meshphong_frag},standard:{uniforms:ds([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nc.meshphysical_vert,fragmentShader:Nc.meshphysical_frag},toon:{uniforms:ds([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new W(0)}}]),vertexShader:Nc.meshtoon_vert,fragmentShader:Nc.meshtoon_frag},matcap:{uniforms:ds([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Nc.meshmatcap_vert,fragmentShader:Nc.meshmatcap_frag},points:{uniforms:ds([Y.points,Y.fog]),vertexShader:Nc.points_vert,fragmentShader:Nc.points_frag},dashed:{uniforms:ds([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nc.linedashed_vert,fragmentShader:Nc.linedashed_frag},depth:{uniforms:ds([Y.common,Y.displacementmap]),vertexShader:Nc.depth_vert,fragmentShader:Nc.depth_frag},normal:{uniforms:ds([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Nc.meshnormal_vert,fragmentShader:Nc.meshnormal_frag},sprite:{uniforms:ds([Y.sprite,Y.fog]),vertexShader:Nc.sprite_vert,fragmentShader:Nc.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nc.background_vert,fragmentShader:Nc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Nc.backgroundCube_vert,fragmentShader:Nc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nc.cube_vert,fragmentShader:Nc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nc.equirect_vert,fragmentShader:Nc.equirect_frag},distance:{uniforms:ds([Y.common,Y.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nc.distance_vert,fragmentShader:Nc.distance_frag},shadow:{uniforms:ds([Y.lights,Y.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Nc.shadow_vert,fragmentShader:Nc.shadow_frag}};Pc.physical={uniforms:ds([Pc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Nc.meshphysical_vert,fragmentShader:Nc.meshphysical_frag};var Fc={r:0,b:0,g:0},Ic=new H,Lc=new V;Lc.set(-1,0,0,0,1,0,0,0,1);function Rc(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new vs({name:`BackgroundCubeMaterial`,uniforms:us(Pc.backgroundCube.uniforms),vertexShader:Pc.backgroundCube.vertexShader,fragmentShader:Pc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ic.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lc),l.material.toneMapped=Qt.getTransfer(i.colorSpace)!==nt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new is(2,2),new vs({name:`BackgroundMaterial`,uniforms:us(Pc.background.uniforms),vertexShader:Pc.background.vertexShader,fragmentShader:Pc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(i.colorSpace)!==nt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Fc,ms(e)),n.buffers.color.setClear(Fc.r,Fc.g,Fc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function zc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Bc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Vc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Hc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Qr,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Uc=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Oa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new K(5,5,5),i=new vs({name:`CubemapFromEquirect`,uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=y),new dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Wc=256,Gc=3,Kc=20,qc=256,Jc=16,Yc=3,Xc=new B,Zc=new W,Qc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dc(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Xc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Zc));let h=new dc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wc,zt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Wc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$c(e,!1,!1),n=Math.log2(e)-Gc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$c(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=al()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=il()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tl(),this._integrationMaterial=nl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Jc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Yc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(qc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function $c(e,t,n){return new Uc(e,{minFilter:x,generateMipmaps:t,type:k,colorSpace:et,depthBuffer:n})}function el(e,t,n){return new vs({name:e,uniforms:t,vertexShader:Nc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tl(){return el(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nl(){return el(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rl(){return el(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function il(){return el(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function al(){return el(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ol(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Uc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Qc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Qc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function sl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?jr:Ar)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ll(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ul(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function dl(e,t,n){let r=new WeakMap,i=new un;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pn(h,p,m,u);g.type=O,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var pl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ml(e,t,n,r,i,a){let o=new fn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Wr;u.setAttribute(`position`,new Mr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Mr([0,2,0,0,2,0],2));let d=new ys({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new oc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fn(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}),c=new fn(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Aa(t,n),a===!0&&(l.format=oe,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Qt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hl=new ln,gl=new Aa(1,1),_l=new ja(1),vl=new pn,yl=new mn,bl=new Oa,xl=[],Sl=[],Cl=new Float32Array(16),wl=new Float32Array(9),Tl=new Float32Array(4);function El(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xl[i];if(a===void 0&&(a=new Float32Array(i),xl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ol(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kl(e,t){let n=Sl[t];n===void 0&&(n=new Int32Array(t),Sl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Al(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2fv(this.addr,t),Ol(n,t)}}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dl(n,t))return;e.uniform3fv(this.addr,t),Ol(n,t)}}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4fv(this.addr,t),Ol(n,t)}}function Pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;Tl.set(r),e.uniformMatrix2fv(this.addr,!1,Tl),Ol(n,r)}}function Fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;wl.set(r),e.uniformMatrix3fv(this.addr,!1,wl),Ol(n,r)}}function Il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;Cl.set(r),e.uniformMatrix4fv(this.addr,!1,Cl),Ol(n,r)}}function Ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2iv(this.addr,t),Ol(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dl(n,t))return;e.uniform3iv(this.addr,t),Ol(n,t)}}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4iv(this.addr,t),Ol(n,t)}}function Vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2uiv(this.addr,t),Ol(n,t)}}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dl(n,t))return;e.uniform3uiv(this.addr,t),Ol(n,t)}}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4uiv(this.addr,t),Ol(n,t)}}function Gl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Kl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Gl(gl):hl,n.setTexture2D(t||a,i)}function ql(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yl,i)}function Jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Gl(_l):bl,n.setTextureCube(t||a,i)}function Yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vl,i)}function Xl(e){switch(e){case 5126:return Al;case 35664:return jl;case 35665:return Ml;case 35666:return Nl;case 35674:return Pl;case 35675:return Fl;case 35676:return Il;case 5124:case 35670:return Ll;case 35667:case 35671:return Rl;case 35668:case 35672:return zl;case 35669:case 35673:return Bl;case 5125:return Vl;case 36294:return Hl;case 36295:return Ul;case 36296:return Wl;case 35678:case 36198:case 36298:case 36306:case 35682:return Kl;case 35679:case 36299:case 36307:return ql;case 35680:case 36300:case 36308:case 36293:return Jl;case 36289:case 36303:case 36311:case 36292:return Yl}}function Zl(e,t){e.uniform1fv(this.addr,t)}function Ql(e,t){let n=El(t,this.size,2);e.uniform2fv(this.addr,n)}function $l(e,t){let n=El(t,this.size,3);e.uniform3fv(this.addr,n)}function eu(e,t){let n=El(t,this.size,4);e.uniform4fv(this.addr,n)}function tu(e,t){let n=El(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nu(e,t){let n=El(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ru(e,t){let n=El(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function iu(e,t){e.uniform1iv(this.addr,t)}function au(e,t){e.uniform2iv(this.addr,t)}function ou(e,t){e.uniform3iv(this.addr,t)}function su(e,t){e.uniform4iv(this.addr,t)}function cu(e,t){e.uniform1uiv(this.addr,t)}function lu(e,t){e.uniform2uiv(this.addr,t)}function uu(e,t){e.uniform3uiv(this.addr,t)}function du(e,t){e.uniform4uiv(this.addr,t)}function fu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Gl(gl):hl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yl,a[e])}function mu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Gl(_l):bl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vl,a[e])}function gu(e){switch(e){case 5126:return Zl;case 35664:return Ql;case 35665:return $l;case 35666:return eu;case 35674:return tu;case 35675:return nu;case 35676:return ru;case 5124:case 35670:return iu;case 35667:case 35671:return au;case 35668:case 35672:return ou;case 35669:case 35673:return su;case 5125:return cu;case 36294:return lu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return fu;case 35679:case 36299:case 36307:return pu;case 35680:case 36300:case 36308:case 36293:return mu;case 36289:case 36303:case 36311:case 36292:return hu}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xl(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gu(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function xu(e,t){e.seq.push(t),e.map[t.id]=t}function Su(e,t,n){let r=e.name,i=r.length;for(bu.lastIndex=0;;){let a=bu.exec(r),o=bu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xu(n,l===void 0?new _u(s,e,t):new vu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yu(s),xu(n,e)),n=e}}}var Cu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Su(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tu=37297,Eu=0;function Du(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ou=new V;function ku(e){Qt._getMatrix(Ou,Qt.workingColorSpace,e);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(e)){case tt:return[t,`LinearTransferOETF`];case nt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Au(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Du(e.getShaderSource(t),r)}return i}function ju(e,t){let n=ku(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Mu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Nu(e,t){let n=Mu[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Pu=new B;function Fu(){return Qt.getLuminanceCoefficients(Pu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Pu.x.toFixed(4)}, ${Pu.y.toFixed(4)}, ${Pu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Iu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(zu).join(`
`)}function Lu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ru(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function zu(e){return e!==``}function Bu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(e){return e.replace(Hu,Wu)}function Wu(e,t){let n=Nc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Uu(n)}var Gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(e){return e.replace(Gu,qu)}function qu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ju(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Yu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Xu(e){return Yu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Zu={302:`ENVMAP_MODE_REFRACTION`};function Qu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Zu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var $u={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ed(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:$u[e.combine]||`ENVMAP_BLENDING_NONE`}function td(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Xu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Qu(n),d=ed(n),f=Iu(n),p=Lu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zu).join(`
`),g.length>0&&(g+=`
`)):(h=[Ju(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(zu).join(`
`),g=[Ju(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Nc.tonemapping_pars_fragment,n.toneMapping===0?``:Nu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Nc.colorspace_pars_fragment,ju(`linearToOutputTexel`,n.outputColorSpace),Fu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(zu).join(`
`)),o=Uu(o),o=Bu(o,n),o=Vu(o,n),s=Uu(s),s=Bu(s,n),s=Vu(s,n),o=Ku(o),s=Ku(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wu(i,i.VERTEX_SHADER,v),x=wu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Au(i,b,`vertex`),n=Au(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cu(i,m),w=Ru(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nd=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new id(e),t.set(e,n)),n}},id=class{constructor(e){this.id=nd++,this.code=e,this.usedTimes=0}};function ad(e){return e===1030||e===37490||e===36285}function od(e,t,n,r,i,a){let o=new Tn,s=new rd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Pc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,ne=!!i.map,M=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,ke=ye&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=be&&!!i.transmissionMap,Pe=be&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,N=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ze=e.toneMapping);let P=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:M,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?P.length-1:null,envMapSize:ie?P[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&ad(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:be,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:N,alphaHash:Le,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&p(i.sheenRoughnessMap.channel),specularMapUv:Ae&&p(i.specularMap.channel),specularColorMapUv:je&&p(i.specularColorMap.channel),specularIntensityMapUv:Me&&p(i.specularIntensityMap.channel),transmissionMapUv:Ne&&p(i.transmissionMap.channel),thicknessMapUv:Pe&&p(i.thicknessMap.channel),alphaMapUv:Ie&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||Ie),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Qt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Pc[t];n=hs.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new td(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function sd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ld(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ud(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||cd),r.length>1&&r.sort(t||ld),i.length>1&&i.sort(t||ld)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function dd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ud,e.set(t,[i])):n>=r.length?(i=new ud,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function fd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new W};break;case`SpotLight`:n={position:new B,direction:new B,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function pd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var md=0;function hd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gd(e){let t=new fd,n=pd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(hd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=md++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function _d(e){let t=new gd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function vd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _d(e),t.set(n,[a])):r>=i.length?(a=new _d(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var yd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xd=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Sd=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Cd=new H,wd=new B,Td=new B;function Ed(e,t,n){let r=new Qi,i=new z,a=new z,o=new un,s=new Ss,c=new Cs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:yd,fragmentShader:bd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Wr;m.setAttribute(`position`,new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fn(i.x,i.y,{format:le,type:k,minFilter:y,magFilter:y,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Aa(i.x,i.y,O),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g}else l.isPointLight?(d.map=new Uc(i.x),d.map.depthTexture=new ja(i.x,D)):(d.map=new fn(i.x,i.y),d.map.depthTexture=new Aa(i.x,i.y,D)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ae,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let v=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wd.setFromMatrixPosition(l.matrixWorld),e.position.copy(wd),Td.copy(e.position),Td.add(xd[t]),e.up.copy(Sd[t]),e.lookAt(Td),e.updateMatrixWorld(),n.makeTranslation(-wd.x,-wd.y,-wd.z),Cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fn(i.x,i.y,{format:le,type:k}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Dd(e,t){function n(){let t=!1,n=new un,r=null,i=new un(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ne=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=ne>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new un().fromArray(ae),ce=new un().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),de(e.CULL_FACE),ve(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==k&&(j&&e.lineWidth(t),k=t)}function Ce(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+te-1),re!==t&&(e.activeTexture(t),re=t)}function Ee(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+te-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function De(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function N(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function P(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Be(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function F(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:N,pixelStorei:Re,getParameter:Le,updateUBOMapping:Be,uniformBlockBinding:F,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ze,viewport:P,reset:Ve}}function Od(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):lt(`canvas`)}function D(e,t,n){let r=1,i=Ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tt:Qt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){se(e.target)}function ae(e){e.removeEventListener(`dispose`,re),M(e),le(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function se(e){e.removeEventListener(`dispose`,ie),M(e),de(e)}function ce(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):ae(t))}C.clear(),d.clear()}function le(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ue(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ue(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function de(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let fe=0;function pe(){fe=0}function me(){return fe}function he(e){fe=e}function ge(){let e=fe;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),fe+=1,e}function _e(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ve(t,i){let a=r.get(t);if(t.isVideoTexture&&Be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ke(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ye(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ke(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function be(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ke(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function xe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let Se={[p]:e.REPEAT,[m]:e.CLAMP_TO_EDGE,[h]:e.MIRRORED_REPEAT},Ce={[g]:e.NEAREST,[_]:e.NEAREST_MIPMAP_NEAREST,[v]:e.NEAREST_MIPMAP_LINEAR,[y]:e.LINEAR,[b]:e.LINEAR_MIPMAP_NEAREST,[x]:e.LINEAR_MIPMAP_LINEAR},we={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Te(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,Se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,Se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,Se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,Ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,Ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,we[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=_e(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function De(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=De(n.start,r.width,4),c=De(t.start,r.width,4);n.start<=i+1&&a===c&&De(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ke(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Qt.getPrimaries(Qt.workingColorSpace),r=o.colorSpace===``?null:Qt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=F(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=ee(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);Te(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=j(o,t);if(o.isDepthTexture)m=te(o.format===oe,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&Oe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=kc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=kc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ve(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Ve(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ae(t,o,s){if(o.image.length!==6)return;let c=Ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Qt.getPrimaries(Qt.workingColorSpace),r=o.colorSpace===``?null:Qt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=F(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h);Te(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=te(o.format===oe,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function je(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ze(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ze(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ze(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ze(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ze(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ne(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?xe(i.depthTexture,0):ve(i.depthTexture,0);let u=c.__webglTexture,d=ze(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ne(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ne(i.__webglFramebuffer[0],t,0):Ne(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(t,n,i){let a=r.get(t);n!==void 0&&je(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Pe(t)}function Ie(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ze(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),Te(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)je(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else je(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),Te(c,a),je(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),Te(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)je(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else je(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Pe(t)}function N(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Le=[];function Re(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Le.length=0,Le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ze(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function F(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Qt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=pe,this.getTextureUnits=me,this.setTextureUnits=he,this.setTexture2D=ve,this.setTexture2DArray=ye,this.setTexture3D=be,this.setTextureCube=xe,this.rebindTextures=Fe,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=je,this.useMultisampledRTT=P,this.dispose=ce}function kd(e,t){function n(n,r=``){let i,a=Qt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ad=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vs({vertexShader:Ad,fragmentShader:jd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends _t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Md,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],C=new z,w=null,T=null,E=new rc;E.viewport=new un;let O=new rc;O.viewport=new un;let k=[E,O],A=new fc,ee=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Un,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Un,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Un,b[e]=t),t.getHandSpace()};function ne(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oe:ae,a=_.stencil?te:D);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fn(d.textureWidth,d.textureHeight,{format:ie,type:S,depthTexture:new Aa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fn(f.framebufferWidth,f.framebufferHeight,{format:ie,type:S,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=E.near=t,A.far=O.far=E.far=n,(ee!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ee=A.near,j=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;se(A,i);for(let e=0;e<a.length;e++)se(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,A,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new rc,o.layers.enable(n),o.viewport=new un,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ma,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let de=new jc;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Pd=new H,Fd=new V;Fd.set(-1,0,0,0,1,0,0,0,1);function Id(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ms(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Pd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Fd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ld(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Rd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zd=null;function Bd(){return zd===null&&(zd=new zi(Rd,16,16,le,k),zd.name=`DFG_LUT`,zd.minFilter=y,zd.magFilter=y,zd.wrapS=m,zd.wrapT=m,zd.generateMipmaps=!1,zd.needsUpdate=!0),zd}var Vd=class{constructor(e={}){let{canvas:t=ut(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=S}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([de,ue,ce]),g=new Set([S,D,T,te,A,ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,C=null,w=[],E=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ne=!1,M=null,re=null,ie=null,ae=null;this._outputColorSpace=$e;let oe=0,se=0,le=null,fe=-1,pe=null,me=new un,he=new un,ge=null,_e=new W(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new un(0,0,ye,be),Te=new un(0,0,ye,be),Ee=!1,De=new Qi,Oe=new ea,ke=!1,Ae=!1,je=new H,Me=new B,Ne=new un,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return le===null?xe:1}let N=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,P,Be,F,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,et,tt,nt,rt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),N===null){let t=`webgl2`;if(N=Le(t,e),N===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),L(`WebGLRenderer: `+e.message),e}function st(){Re=new sl(N),Re.init(),rt=new kd(N,Re),ze=new Vc(N,Re,e,rt),P=new Dd(N,Re),ze.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),re=N.createFramebuffer(),ie=N.createFramebuffer(),ae=N.createFramebuffer(),Be=new ul(N),F=new sd,Ve=new Od(N,Re,P,F,ze,rt,Be),He=new ol(j),Ue=new Mc(N),it=new zc(N,Ue),We=new cl(N,Ue,Be,it),Ge=new fl(N,We,Ue,it,Be),et=new dl(N,ze,Ve),Xe=new Hc(F),Ke=new od(j,He,Re,ze,it,Xe),qe=new Id(j,F),Je=new dd,Ye=new vd(Re),Qe=new Rc(j,He,P,Ge,p,s),Ze=new Ed(j,Ge,ze),at=new Ld(N,Be,ze,P),tt=new Bc(N,Re,Be),nt=new ll(N,Re,Be),Be.programs=Ke.programs,j.capabilities=ze,j.extensions=Re,j.properties=F,j.renderLists=Je,j.shadowMap=Ze,j.state=P,j.info=Be}m!==1009&&(O=new ml(m,t.width,t.height,o,r,i));let ct=new Nd(j,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ct.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=h.has(t)}if(e){let e=le.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),Qe.dispose(),Je.dispose(),Ye.dispose(),Ve.dispose(),F.dispose(),He.dispose(),Ge.dispose(),We.dispose(),it.dispose(),at.dispose(),Ke.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,xt),ct.removeEventListener(`sessionend`,St),R.stop()};function lt(e){e.preventDefault(),ft(`WebGLRenderer: Context Lost.`),ne=!0}function dt(){ft(`WebGLRenderer: Context Restored.`),ne=!1;let e=Be.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;st(),Be.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function pt(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),gt(t)}function gt(e){_t(e),F.remove(e)}function _t(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Ue.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),ke===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),C=Ye.get(n),C.init(t),E.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),M!==null&&M.updateLights(C.state.lightsArray),Ae=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,Ae),ke===!0&&Xe.setGlobalState(this.clippingPlanes,t),M!==null&&Ze.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),C=E.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){R.stop()}function St(){R.start()}let R=new jc;R.setAnimationLoop(bt),typeof self<`u`&&R.setContext(self),this.setAnimationLoop=function(e){yt=e,ct.setAnimationLoop(e),e===null?R.stop():R.start()},ct.addEventListener(`sessionstart`,xt),ct.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;M!==null&&M.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=O!==null&&(le===null||n)&&O.begin(j,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,le),C=Ye.get(e,E.length),C.init(t),C.state.textureUnits=Ve.getTextureUnits(),E.push(C),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(je,ot,t.reversedDepth),Ae=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,Ae),b=Je.get(e,w.length),b.init(),w.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,j.sortObjects)}Ct(e,t,0,j.sortObjects),b.finish(),M!==null&&M.updateLights(C.state.lightsArray),j.sortObjects===!0&&b.sort(Se,Ce),Fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Fe&&Qe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Xe.beginShadows();let i=C.state.shadowsArray;if(Ze.render(i,e,t),ke===!0&&Xe.endShadows(),(r&&O.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Tt(n,r,e,a)}Fe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Fe&&Qe.render(e),wt(b,e,t)}le!==null&&se===0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le)),r&&O.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),it.resetDefaultState(),fe=-1,pe=null,E.pop(),E.length>0?(C=E[E.length-1],Ve.setTextureUnits(C.state.textureUnits),ke===!0&&Xe.setGlobalState(j.clippingPlanes,C.state.camera)):C=null,w.pop(),b=w.length>0?w[w.length-1]:null,M!==null&&M.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=Ge.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),ke===!0&&Xe.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new fn(1,1,{generateMipmaps:!0,type:e?k:S,minFilter:x,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ve=j.getClearAlpha(),ve<1&&j.setClearColor(16777215,.5),j.clear(),Fe&&Qe.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),ke===!0&&Xe.setGlobalState(j.clippingPlanes,r),Et(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Pe);let r=F.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=Ke.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Mt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Pe),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?j.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Qt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=C.state.lights;if(ke===!0&&(Ae===!0||e!==pe)){let t=e===pe&&r.id===fe;Xe.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||S===!0)&&(w=S===!0?At(r,t,i,s,h):kt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=v.uniforms;if(P.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,E=!0,D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,b.state.sunShadowMap,Ve),b.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,Ve),b.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,b.state.spotShadowMap,Ve),b.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,b.state.pointShadowMap,Ve)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,Ve),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,Ve),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,Ve));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&et.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Bd()),E){if(O.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Pt(k,D),a&&r.fog===!0&&qe.refreshFogUniforms(k,a),qe.refreshMaterialUniforms(k,r,xe,be,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Cu.upload(N,jt(v),k,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cu.upload(N,jt(v),k,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,w),at.bind(n,w)}}return w}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=re),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function It(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=le===null?null:F.get(le).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=le===null?null:F.get(le).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ht(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ie),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){oe=0,se=0,le=null,P.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ot}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}},Hd=new B;function Ud(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Hd.copy(t),Hd[r]=0,Hd.normalize();let l=.5*o/(o+s),u=1-Hd.angleTo(e)/c;return Math.sign(Hd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Wd=class e extends K{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ud(m,c,`z`,`y`,i,n),f[a+1]=1-Ud(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ud(m,c,`z`,`y`,i,n),f[a+1]=1-Ud(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ud(m,c,`x`,`z`,i,e),f[a+1]=Ud(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ud(m,c,`x`,`z`,i,e),f[a+1]=1-Ud(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ud(m,c,`x`,`y`,i,e),f[a+1]=1-Ud(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ud(m,c,`x`,`y`,i,e),f[a+1]=1-Ud(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Gd=new Map,Kd=new WeakSet;function qd(e){return Kd.add(e),e}function Jd(e){e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose(),(e instanceof Ji||e.isBatchedMesh)&&e.dispose();let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let e of n){if(Kd.has(e))continue;let t=e.map;t&&!Kd.has(t)&&t.dispose(),e.dispose()}})}function X(e,t=!1){let n=new W(e),r=`l${n.getHexString()}${t?`f`:``}`,i=Gd.get(r);return i||(i=new xs({color:n,flatShading:t}),Gd.set(r,i),Kd.add(i)),i}function Z(e,t=!1){let n=new W(e),r=`p${n.getHexString()}${t?`d`:``}`,i=Gd.get(r);return i||(i=new bs({color:n,shininess:70,specular:3355443,side:t?2:0}),Gd.set(r,i),Kd.add(i)),i}function Yd(e){let t=new W(e),n=`b${t.getHexString()}`,r=Gd.get(n);return r||(r=new Ti({color:t}),Gd.set(n,r),Kd.add(r)),r}function Q(e,t,n,r={}){let i=new G(e,t);return n&&i.position.set(n[0],n[1],n[2]),i.castShadow=r.cast??!0,i.receiveShadow=r.receive??!1,i}function Xd(e,t,n=128){let r=document.createElement(`canvas`);r.width=r.height=n;let i=r.getContext(`2d`),a=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,e),a.addColorStop(1,t),i.fillStyle=a,i.fillRect(0,0,n,n);let o=new ka(r);return o.colorSpace=$e,o}function Zd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Wr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Qd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Qd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Qd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new kr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var $d=10120010,ef=qd(new xs({vertexColors:!0})),tf=qd(new xs({vertexColors:!0,side:2})),nf=qd(new bs({vertexColors:!0,shininess:70,specular:3355443})),rf=new Set([`position`,`normal`]);function $(e,t={}){e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert(),r=[],i=new H,a=(e,n)=>{if(!t.skip?.has(e)){n(e);for(let t of e.children)a(t,n)}};a(e,e=>{let t=e;if(!t.isMesh)return;let a=t.material,o=t.geometry.clone().applyMatrix4(i.multiplyMatrices(n,t.matrixWorld));o.index&&(o=o.toNonIndexed());for(let e of Object.keys(o.attributes))rf.has(e)||o.deleteAttribute(e);(a.flatShading||!o.attributes.normal)&&(o.deleteAttribute(`normal`),o.computeVertexNormals());let s=o.attributes.position.count,c=new Float32Array(s*3),l=a.color;for(let e=0;e<s;e++)c[e*3]=l.r,c[e*3+1]=l.g,c[e*3+2]=l.b;o.setAttribute(`color`,new kr(c,3)),o.morphAttributes={},r.push(o)});let o=Zd(r);for(let e of r)e.dispose();let s=new G(o,t.shiny?nf:t.doubleSided?tf:ef);return s.castShadow=t.cast??!0,s.userData.baked=!0,s}function af(e,t){let n=new U,r=e.range(1.5,2.3);n.add(Q(new q(.22,.32,r,7),X($d),[0,r/2,0]));let i=e.pick(t),a=1+e.int(3),o=e.range(1.3,1.7);n.add(Q(new ns(o,1),X(i,!0),[0,r+o*.75,0]));for(let t=1;t<a;t++){let t=e.range(0,Math.PI*2),a=o*e.range(.55,.75);n.add(Q(new ns(a,1),X(i,!0),[Math.cos(t)*o*.6,r+o*e.range(.4,1.1),Math.sin(t)*o*.6]))}return n}function of(e,t,n=1){let r=new U;r.add(Q(new q(.2,.28,1.1,6),X(9067068),[0,.55,0]));let i=e.pick([4165471,4889192,3506005]);for(let e=0;e<3;e++){let n=1.6-e*.38,a=1+e*.95;r.add(Q(new Fa(n,1.7,8),X(i,!0),[0,a+.85,0])),t&&r.add(Q(new Fa(n*.62,.7,8),X(16251903,!0),[0,a+1.38,0]))}return r.scale.setScalar(n),r}function sf(e){let t=new U,n=e.range(.25,.5),r=0,i=0,a=0;for(let e=0;e<6;e++){let o=.75,s=Q(new q(.2-e*.012,.26-e*.012,o,7),X(e%2?12753515:11568727,!0));a=e/6*n,s.position.set(r+Math.sin(a)*o*.5,i+Math.cos(a)*o*.5,0),s.rotation.z=-a,t.add(s),r+=Math.sin(a)*o,i+=Math.cos(a)*o}let o=new U;o.position.set(r,i,0);let s=new J(1,8,6);s.scale(.38,.07,1.7),s.translate(0,0,1.5);for(let t=0;t<7;t++){let n=Q(s,X(e.pick([6078314,5221982,7327866]),!0));n.rotation.order=`YXZ`,n.rotation.y=t/7*Math.PI*2+e.range(-.2,.2),n.rotation.x=e.range(.25,.55),o.add(n)}for(let e=0;e<3;e++){let t=e/3*Math.PI*2;o.add(Q(new J(.2,8,6),X(8016434),[Math.cos(t)*.25,-.2,Math.sin(t)*.25]))}return t.add(o),t}function cf(e,t,n=1){let r=Q(new La(n,0),X(t,!0));return r.scale.set(e.range(.8,1.3),e.range(.5,.8),e.range(.8,1.3)),r.position.y=n*.3,r.rotation.set(e.range(0,1),e.range(0,6),e.range(0,1)),r}function lf(e){let t=new U,n=4+e.int(3);for(let r=0;r<n;r++){let i=Q(new ns(e.range(2.5,4.5)*(r===0?1.3:1),1),X(16777215,!0),[(r-n/2)*2.8+e.range(-1,1),e.range(-.5,1.5),e.range(-1.5,1.5)],{cast:!1});i.scale.y=.7,t.add(i)}return t}function uf(e){let t=new q(.03,.03,.42,3,1,!0).translate(0,.21,0),n=new ns(.16,0).translate(0,.46,0),r=new rs(.075).translate(0,.53,0);return[{geo:t,mat:X(5941327)},{geo:n,mat:new xs({flatShading:!0}),colors:e},{geo:r,mat:X(16769658)}]}function df(){let e=[];for(let t=0;t<3;t++){let n=new Fa(.09,.55,4,1,!0).translate(0,.27,0);n.rotateZ((t-1)*.35),n.rotateY(t*2.1),e.push(n)}return Zd(e)}function ff(e,t,n,r=8){let i=new U;for(let a=0;a<r;a++){let o=new Fa(e,t,2,1,!0,a/r*Math.PI*2,Math.PI*2/r);i.add(Q(o,Z(n[a%n.length],!0)))}return i}function pf(e,t,n){let r=[];return()=>{if(r.length<t){let t=$(e());return r.push(t),t}let i=n.pick(r),a=new G(i.geometry,i.material);return a.castShadow=!0,a.userData.baked=!0,a.scale.setScalar(n.range(.9,1.12)),a}}function mf(e,t){let n=new Set(t);e.updateMatrixWorld(!0);for(let r of t)r.parent&&r.parent.isMesh&&!n.has(r.parent)&&e.attach(r);let r=$(e,{shiny:!0,skip:n}),i=[];e.traverse(e=>{e.isMesh&&!n.has(e)&&i.push(e)});for(let e of i)e.removeFromParent(),e.geometry.dispose();e.add(r)}function hf(e,t=new Set){e.updateMatrixWorld(!0);let n=new Set,r=new Set,i=e=>{if(t.has(e))return;let a=e;if(a.isMesh&&e.children.length===0&&!Array.isArray(a.material)){let t=a.material;t.transparent||t.map||t.emissive&&t.emissive.getHex()!==0||(t instanceof bs&&t.shininess===70?n.add(e):t instanceof xs&&t.side===0&&r.add(e))}for(let t of e.children)i(t)};i(e);let a=[];e.traverse(e=>void a.push(e));for(let[i,o]of[[n,!0],[r,!1]]){if(i.size<2)continue;let n=new Set(a.filter(e=>e.isMesh&&!i.has(e)));for(let e of t)n.add(e);let r=$(e,{shiny:o,skip:n});for(let e of i)e.removeFromParent(),e.geometry.dispose();e.add(r)}}var gf=(e,t,n,r)=>new Wd(e,t,n,3,r),_f=12577279;function vf(e,t,n,r,i,a){let o=new U;o.position.set(i,e,a);let s=new U;o.add(s);let c=Q(new q(e,e,t,22),X(3881802));c.rotation.z=Math.PI/2;let l=Math.sign(i)||1,u=Q(new q(e*.55,e*.55,.06,18),Z(n),[l*(t/2+.01),0,0]);u.rotation.z=Math.PI/2;let d=Q(new K(.04,e*1.05,e*.22),X(16777215),[l*(t/2+.04),0,0],{cast:!1});return s.add(c,u,d),hf(s),{pivot:o,spin:s,radius:e,front:r}}function yf(e){let t=new U,n=Q(new J(e,18,14),Z(16777215));n.scale.z=.5;let r=Q(new J(e*.55,14,10),Z(2763322),[0,-e*.05,e*.3],{cast:!1});r.scale.z=.5;let i=Q(new J(e*.18,8,6),new Ti({color:16777215}),[e*.18,e*.18,e*.52],{cast:!1});return t.add(n,r,i),t}function bf(e,t=4860458){let n=Q(new cs(e,e*.2,8,18,Math.PI),X(t),void 0,{cast:!1});return n.rotation.z=Math.PI,n}function xf(e,t,n,r,i,a){for(let o of[-1,1]){let s=yf(t);s.position.set(o*n,r,i),e.add(s);let c=Q(new J(t*.45,10,8),X(16751272),[o*(n+t*.9),a+.02,i-.02],{cast:!1});c.scale.z=.4,e.add(c)}let o=bf(t*.75);o.position.set(0,a+t*.3,i+.02),e.add(o)}function Sf(e,t,n,r){let i=new U;i.add(e);for(let e of t)i.add(e.pivot);return{root:i,body:e,wheels:t,wobbly:n,exhaust:r}}function Cf(){let e=16740193,t=new U;t.add(Q(gf(1.9,.85,3,.36),Z(e),[0,.78,0])),t.add(Q(gf(1.55,.8,1.7,.34),Z(_f),[0,1.4,-.3])),t.add(Q(gf(1.68,.22,1.55,.1),Z(e),[0,1.84,-.3]));for(let e of[-1.5,1.5])t.add(Q(gf(1.96,.26,.32,.12),Z(16052714),[0,.48,e]));xf(t,.27,.52,.92,1.5,.58);let n=new U;return n.position.set(-.55,1.95,-.85),n.add(Q(new q(.025,.025,.9,6),X(5592422),[0,.45,0])),n.add(Q(new J(.14,12,10),Z(16765773),[0,.92,0])),t.add(n),Sf(t,[vf(.46,.42,16777215,!0,-.95,1),vf(.46,.42,16777215,!0,.95,1),vf(.46,.42,16777215,!1,-.95,-1),vf(.46,.42,16777215,!1,.95,-1)],n,null)}function wf(){let e=9427199,t=16752327,n=new U;n.add(Q(gf(2,1.75,3.2,.3),Z(e),[0,1.38,-.35])),n.add(Q(gf(1.9,.75,1,.26),Z(e),[0,.88,1.55])),n.add(Q(new K(2.04,.26,3),Z(t),[0,1,-.35])),n.add(Q(gf(1.6,.68,.12,.05),Z(_f),[0,1.72,1.24]));for(let e of[-1.95,2.05])n.add(Q(gf(1.96,.26,.3,.12),Z(16052714),[0,.5,e]));n.add(Q(new K(.06,.62,1.3),X(4864602),[1,1.7,-.5],{cast:!1}));for(let e=0;e<5;e++){let r=Q(new K(.42,.05,.28),Z(e%2?16777215:t),[1.18,2.1,-1.02+e*.26]);r.rotation.z=-.35,n.add(r)}xf(n,.22,.5,.98,2.06,.68);let r=new U;r.position.set(0,2.26,-.6);let i=Q(new Fa(.38,.95,16),X(15250538),[0,.47,0]);return i.rotation.x=Math.PI,r.add(i),r.add(Q(new J(.44,16,12),Z(t),[0,1,0])),r.add(Q(new J(.38,16,12),Z(11071688),[0,1.48,0])),r.add(Q(new J(.13,10,8),Z(16727386),[0,1.9,0])),n.add(r),Sf(n,[vf(.46,.42,t,!0,-.98,1.35),vf(.46,.42,t,!0,.98,1.35),vf(.46,.42,t,!1,-.98,-1.25),vf(.46,.42,t,!1,.98,-1.25)],r,null)}function Tf(){let e=8179562,t=16765773,n=new U;n.add(Q(gf(1.15,.5,2.8,.18),Z(5216840),[0,.72,.1])),n.add(Q(gf(1.15,.9,1.65,.26),Z(e),[0,1.2,.75])),n.add(Q(gf(1,.5,.1,.04),X(4153146),[0,.95,1.58],{cast:!1})),xf(n,.2,.3,1.36,1.59,1);let r=new U;r.position.set(.32,1.6,1.05),r.add(Q(new q(.08,.08,.85,10),X(5592422),[0,.42,0])),r.add(Q(new q(.12,.09,.14,10),X(4473941),[0,.88,0])),n.add(r),n.add(Q(gf(.9,.5,.6,.12),Z(16740193),[0,1.2,-.95])),n.add(Q(gf(.9,.7,.18,.08),Z(16740193),[0,1.55,-1.25]));let i=Q(new cs(.22,.04,8,18),X(4473941),[0,1.62,-.25]);i.rotation.x=-.9,n.add(i);for(let e of[-.68,.68])for(let t of[-.1,-1.35])n.add(Q(new q(.05,.05,1.45,8),X(16052714),[e,1.75,t]));n.add(Q(gf(1.7,.16,1.6,.07),Z(t),[0,2.5,-.72]));let a=Z(e).clone();a.side=2;for(let e of[-.98,.98]){let t=Q(new q(.98,.98,.56,20,1,!0,0,Math.PI),a,[e,.85,-.75]);t.rotation.z=Math.PI/2,n.add(t)}return Sf(n,[vf(.42,.3,t,!0,-.68,1.25),vf(.42,.3,t,!0,.68,1.25),vf(.82,.5,t,!1,-.98,-.75),vf(.82,.5,t,!1,.98,-.75)],r,new B(.32,2.6,1.05))}function Ef(){let e=16730955,t=16052714,n=14212582,r=new U;r.add(Q(gf(2,1.15,2.9,.28),Z(e),[0,1.05,-.5])),r.add(Q(new K(2.04,.16,2.6),Z(t),[0,1.2,-.5]));for(let e of[-1,1])for(let t of[-1.35,-.45,.45])r.add(Q(new K(.05,.42,.75),Z(n),[e*1,.85,t],{cast:!1}));r.add(Q(gf(1.95,1.45,1.25,.32),Z(e),[0,1.25,1.55])),r.add(Q(gf(1.6,.52,.1,.05),Z(_f),[0,1.62,2.16]));for(let e of[-1,1])r.add(Q(new K(.06,.48,.7),Z(_f),[e*.97,1.62,1.6],{cast:!1}));for(let e of[-2,2.24])r.add(Q(gf(2,.26,.3,.12),Z(t),[0,.5,e]));xf(r,.2,.46,1.08,2.19,.76),r.add(Q(new K(1.3,.12,.42),X(4868698),[0,2.03,1.5]));let i=new Ti({color:4029439}),a=new Ti({color:16727357});r.add(Q(gf(.52,.24,.36,.1),i,[-.34,2.2,1.5],{cast:!1})),r.add(Q(gf(.52,.24,.36,.1),a,[.34,2.2,1.5],{cast:!1}));let o=new U;o.position.set(0,1.72,-1.75),o.rotation.x=-.08;let s=3.3;for(let e of[-.34,.34])o.add(Q(new K(.09,.09,s),Z(n),[e,.12,s/2]));for(let e=0;e<9;e++){let t=Q(new q(.035,.035,.68,6),Z(n),[0,.12,.2+e*.36]);t.rotation.z=Math.PI/2,o.add(t)}o.add(Q(new q(.16,.16,.5,10).rotateZ(Math.PI/2),X(4868698),[0,.05,0])),r.add(o);let c=Sf(r,[vf(.48,.42,t,!0,-.98,1.45),vf(.48,.42,t,!0,.98,1.45),vf(.48,.42,t,!1,-.98,-1.35),vf(.48,.42,t,!1,.98,-1.35)],o,null),l=(e,t,n)=>e.color.setHex(n?t:5921392);return c.tick=(e,t)=>{let n=Math.floor(t*4)%2==0;l(i,4029439,n),l(a,16727357,!n)},c}function Df(){let e=4868698,t=new U;t.add(Q(gf(2.1,1.85,4.2,.36),Z(16764733),[0,1.45,-.2]));for(let n of[-1,1]){t.add(Q(new K(.04,.1,3.8),X(e),[n*1.05,1.05,-.2],{cast:!1}));for(let e of[-1.6,-.75,.1,.95])t.add(Q(gf(.06,.62,.68,.03),Z(_f),[n*1.04,1.86,e],{cast:!1}))}t.add(Q(gf(1.8,.66,.1,.05),Z(_f),[0,1.86,1.9])),t.add(Q(gf(1.7,.5,.1,.05),Z(_f),[0,1.86,-2.3]));for(let n of[1.98,-2.38])t.add(Q(gf(2.1,.26,.3,.12),Z(e),[0,.5,n]));for(let e of[-1,1])t.add(Q(new J(.11,10,8),Z(16751165),[e*.85,2.28,1.82],{cast:!1}));xf(t,.22,.5,1.18,1.92,.8);let n=new U;n.position.set(0,2.36,-1.3),n.add(Q(new q(.05,.05,.75,6),Z(16752327),[0,.37,0]));let r=Q(new cs(.3,.06,8,20),Z(9427199),[0,1.05,0]);n.add(r),t.add(n);let i=Sf(t,[vf(.5,.42,e,!0,-1,1.25),vf(.5,.42,e,!0,1,1.25),vf(.5,.42,e,!1,-1,-1.5),vf(.5,.42,e,!1,1,-1.5)],n,new B(0,3.41,-1.3));return i.puffs=`bubbles`,i}function Of(){let e=10185727,t=12058458,n=3881802,r=new U;r.add(Q(new K(1.1,.24,2.7),X(n),[0,1.25,0]));for(let e of[-1.25,1.25]){r.add(Q(new q(.11,.11,2.2,8).rotateZ(Math.PI/2),X(n),[0,.86,e]));for(let n of[-.6,.6])for(let i=0;i<4;i++)r.add(Q(new cs(.15,.045,6,12).rotateX(Math.PI/2),Z(t),[n,1+i*.14,e]))}r.add(Q(gf(1.9,.75,2.7,.3),Z(e),[0,1.85,0])),r.add(Q(gf(1.55,.78,1.35,.3),Z(e),[0,2.5,-.35])),r.add(Q(gf(1.38,.42,.08,.04),Z(_f),[0,2.58,.33]));for(let e of[-1,1])r.add(Q(new K(.06,.4,.9),Z(_f),[e*.78,2.58,-.35],{cast:!1}));let i=new ho;for(let e=0;e<=10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.12:.28;e===0?i.moveTo(Math.cos(t)*n,Math.sin(t)*n):i.lineTo(Math.cos(t)*n,Math.sin(t)*n)}for(let e of[-1,1]){let t=Q(new os(i),Z(16765773),[e*.96,1.85,-.4],{cast:!1});t.rotation.y=e*Math.PI/2,r.add(t)}for(let e of[-1.4,1.4])r.add(Q(gf(1.95,.24,.24,.1),Z(t),[0,1.55,e]));xf(r,.24,.5,1.95,1.36,1.68);let a=new U;a.position.set(0,2.9,-.2),a.add(Q(new K(1.3,.08,.1),X(n),[0,.12,0]));for(let e of[-.45,-.15,.15,.45])a.add(Q(new J(.11,10,8),Z(16769658),[e,.24,.02]));r.add(a);let o=Sf(r,[-1,1].flatMap(e=>[vf(.86,.66,t,!0,e*1.2,1.25),vf(.86,.66,t,!1,e*1.2,-1.25)]),a,null);return o.tick=(e,t,n)=>{r.position.y=Math.sin(t*11)*.05*(.25+n)},o}var kf=[{id:`zoomy`,name:`Zoomy`,color:`#ff8a7a`,honk:`beep`,maxSpeed:12,accel:2.2,turn:2.3,enginePitch:1.25,build:Cf},{id:`scoop`,name:`Scoop`,color:`#8fd8ff`,honk:`jingle`,maxSpeed:10.5,accel:2,turn:2.2,enginePitch:1,build:wf},{id:`chug`,name:`Chug`,color:`#8ee07a`,honk:`toot`,maxSpeed:9.5,accel:2.4,turn:2.6,enginePitch:.75,build:Tf},{id:`neenaw`,name:`Nee-Naw`,color:`#ff7a7a`,honk:`siren`,maxSpeed:11,accel:2.1,turn:2.2,enginePitch:.9,radius:1.2,build:Ef},{id:`bubbles`,name:`Bubbles`,color:`#ffd84a`,honk:`bus`,maxSpeed:10,accel:1.8,turn:2,enginePitch:.8,radius:1.25,build:Df},{id:`stomp`,name:`Stomp`,color:`#b99bff`,honk:`roar`,maxSpeed:11.5,accel:2.6,turn:2.2,enginePitch:.6,radius:1.35,gravity:.5,build:Of}],Af=new W(0),jf=new W(3355443);function Mf(e){return e.transparent||e.alphaTest>0||!e.visible?null:e instanceof xs?e.map||e.vertexColors||!e.emissive.equals(Af)||e.side===1?null:e.side===2?tf:ef:e instanceof bs?e.map||e.vertexColors||e.side!==0||!e.emissive.equals(Af)||e.shininess!==70||!e.specular.equals(jf)||e.flatShading?null:nf:null}var Nf=new Set([`position`,`normal`]);function Pf(e,t){e.updateMatrixWorld(!0);let n=new Map;for(let e of t)n.set(e.pivot,e);let r=new Map,i=new Map,a=[],o=new H,s=(e,t)=>{let n=`${e.geometry.uuid}|${t.uuid}`,i=r.get(n);if(i)return i;i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();for(let e of Object.keys(i.attributes))Nf.has(e)||i.deleteAttribute(e);i.morphAttributes={},(t.flatShading||!i.attributes.normal)&&(i.deleteAttribute(`normal`),i.computeVertexNormals());let a=i.attributes.position.count,o=new Float32Array(a*3),s=t.color;for(let e=0;e<a;e++)o[e*3]=s.r,o[e*3+1]=s.g,o[e*3+2]=s.b;return i.setAttribute(`color`,new kr(o,3)),r.set(n,i),i},c=(e,t,r)=>{if(e.userData.dynamic||!e.visible)return;let l=n.get(e);l&&(t=l,r=e);let u=e;if(u.isMesh&&!u.isInstancedMesh&&!u.isBatchedMesh&&e.children.length===0&&!Array.isArray(u.material)&&u.matrixWorld.determinant()>0){let e=null,n=null;if(u.userData.baked)e=u.geometry,n=u.material;else{let t=Mf(u.material);t&&(n=t,e=s(u,u.material))}if(e&&n){let s=Object.keys(e.attributes).sort().map(t=>`${t}${e.attributes[t].itemSize}`).join(`,`),c=`${n.uuid}|${+!!u.castShadow}${+!!u.receiveShadow}|${e.index?`i`:`n`}|${s}`,l=i.get(c);l||i.set(c,l={mat:n,cast:u.castShadow,receive:u.receiveShadow,entries:[]});let d=t&&r?o.copy(r.matrixWorld).invert().multiply(u.matrixWorld).clone():null;l.entries.push({geo:e,matrix:u.matrixWorld.clone(),wobble:t,local:d}),a.push(u)}}for(let n of e.children)c(n,t,r)};for(let t of e.children)t.userData.placed&&c(t,n.get(t)??null,n.has(t)?t:null);let l=0,u=0,d=new Set;for(let t of i.values()){if(t.entries.length<3)continue;let n=new Map,r=0,i=0;for(let e of t.entries)n.has(e.geo)||(n.set(e.geo,-1),r+=e.geo.attributes.position.count,i+=e.geo.index?e.geo.index.count:0);let a=new ba(t.entries.length,r,i,t.mat);a.sortObjects=!1,a.castShadow=t.cast,a.receiveShadow=t.receive;for(let e of n.keys())n.set(e,a.addGeometry(e));for(let e of t.entries){let t=a.addInstance(n.get(e.geo));a.setMatrixAt(t,e.matrix),e.wobble&&e.local&&e.wobble.copies.push({batch:a,id:t,local:e.local})}a.computeBoundingBox(),a.computeBoundingSphere(),e.add(a),l++,u+=t.entries.length}let f=new Set;for(let e of i.values())if(e.entries.length>=3)for(let t of e.entries)f.add(t.geo);for(let e of a){let t=e.userData.baked?e.geometry:r.get(`${e.geometry.uuid}|${e.material.uuid}`);f.has(t)&&d.add(e)}for(let e of d)e.removeFromParent();let p=new Set;e.traverse(e=>{let t=e.geometry;t&&!e.isBatchedMesh&&p.add(t)});for(let e of d)p.has(e.geometry)||e.geometry.dispose();for(let e of r.values())p.has(e)||e.dispose();for(let t of e.children.slice()){if(!t.userData.placed)continue;let e=!1;t.traverse(t=>{(t.isMesh||t.isPoints||t.isLine||t.isSprite)&&(e=!0)}),e||t.removeFromParent()}return{batches:l,instances:u,meshes:d.size}}var Ff=84,If=4,Lf=125,Rf=3,zf=(e,t,n)=>{let r=[];for(let i=e;i<t;i+=n)r.push(i);return r.push(t),r};function Bf(e,t,n,r){let i=new U,a=new xs({vertexColors:!0}),o=e.n-1,s=Vf(e,r);for(let t=0;t<o;t+=Ff)for(let n=0;n<o;n+=Ff){let r=Math.min(o,n+Ff),c=Math.min(o,t+Ff),l=-e.half+(n+r)/2*e.step,u=-e.half+(t+c)/2*e.step,d=new yi;d.position.set(l,0,u),d.addLevel(Hf(e,s,n,t,r,c,1,l,u,a),0),d.addLevel(Hf(e,s,n,t,r,c,If,l,u,a),Lf),i.add(d)}return i.add(Uf(e.half,t,5,n,r,a)),i}function Vf(e,t){let n=e.n,r=e.h,i=new Float32Array(n*n*3),a=new Float32Array(n*n*3),o=new W,s=(e,t)=>r[Math.max(0,Math.min(n-1,t))*n+Math.max(0,Math.min(n-1,e))],c=2*e.step;for(let l=0;l<n;l++)for(let u=0;u<n;u++){let d=(l*n+u)*3,f=s(u+1,l)-s(u-1,l),p=s(u,l+1)-s(u,l-1),m=Math.hypot(f,c,p);i[d]=-f/m,i[d+1]=c/m,i[d+2]=-p/m,t(-e.half+u*e.step,-e.half+l*e.step,r[l*n+u],Math.hypot(f,p)/c,o),a[d]=o.r,a[d+1]=o.g,a[d+2]=o.b}return{nrm:i,col:a}}function Hf(e,t,n,r,i,a,o,s,c,l){let u=e.n,d=e.h,f=zf(n,i,o),p=zf(r,a,o),m=f.length,h=p.length,g=[];for(let e=0;e<m-1;e++)g.push(e);for(let e=0;e<h-1;e++)g.push(e*m+m-1);for(let e=m-1;e>0;e--)g.push((h-1)*m+e);for(let e=h-1;e>0;e--)g.push(e*m);let _=m*h+g.length,v=new Float32Array(_*3),y=new Float32Array(_*3),b=new Float32Array(_*3),x=0;for(let n of p)for(let r of f){let i=n*u+r;v[x*3]=-e.half+r*e.step-s,v[x*3+1]=d[i],v[x*3+2]=-e.half+n*e.step-c;for(let e=0;e<3;e++)y[x*3+e]=t.nrm[i*3+e],b[x*3+e]=t.col[i*3+e];x++}for(let e of g){v[x*3]=v[e*3],v[x*3+1]=v[e*3+1]-Rf*o,v[x*3+2]=v[e*3+2];for(let t=0;t<3;t++)y[x*3+t]=y[e*3+t],b[x*3+t]=b[e*3+t];x++}let S=[];for(let e=0;e<h-1;e++)for(let t=0;t<m-1;t++){let n=e*m+t;S.push(n,n+m,n+1,n+1,n+m,n+m+1)}let C=m*h;for(let e=0;e<g.length;e++){let t=g[e],n=g[(e+1)%g.length],r=C+e,i=C+(e+1)%g.length;S.push(t,n,i,t,i,r,t,i,n,t,r,i)}let w=new Wr;w.setAttribute(`position`,new kr(v,3)),w.setAttribute(`normal`,new kr(y,3)),w.setAttribute(`color`,new kr(b,3)),w.setIndex(S),w.computeBoundingSphere();let T=new G(w,l);return T.receiveShadow=!0,T}function Uf(e,t,n,r,i,a){let o=e+Math.ceil((t-e)/n)*n,s=Math.round(2*o/n)+1,c=new Float32Array(s*s*3),l=new Float32Array(s*s*3),u=new Float32Array(s*s*3),d=new W,f=n/2;for(let t=0;t<s;t++)for(let a=0;a<s;a++){let p=t*s+a,m=-o+a*n,h=-o+t*n;c[p*3]=m,c[p*3+2]=h;let g=e-n+.001;if(Math.abs(m)<g&&Math.abs(h)<g)continue;let _=r(m,h),v=r(m+f,h)-r(m-f,h),y=r(m,h+f)-r(m,h-f),b=Math.hypot(v,2*f,y);c[p*3+1]=_,l[p*3]=-v/b,l[p*3+1]=2*f/b,l[p*3+2]=-y/b,i(m,h,_,Math.hypot(v,y)/(2*f),d),u[p*3]=d.r,u[p*3+1]=d.g,u[p*3+2]=d.b}let p=[],m=e-.001;for(let e=0;e<s-1;e++)for(let t=0;t<s-1;t++){let r=-o+t*n,i=-o+e*n;if(r>=-m&&r+n<=m+.002&&i>=-m&&i+n<=m+.002)continue;let a=e*s+t;p.push(a,a+s,a+1,a+1,a+s,a+s+1)}let h=new Wr;h.setAttribute(`position`,new kr(c,3)),h.setAttribute(`normal`,new kr(l,3)),h.setAttribute(`color`,new kr(u,3)),h.setIndex(p),h.computeBoundingSphere();let g=new G(h,a);return g.receiveShadow=!0,g}var Wf=class{half;step;n;h;constructor(e,t){this.half=e,this.step=t,this.n=Math.round(e*2/t)+1,this.h=new Float32Array(this.n*this.n)}fill(e){let{n:t,step:n,half:r,h:i}=this;for(let a=0;a<t;a++){let o=-r+a*n;for(let s=0;s<t;s++)i[a*t+s]=e(-r+s*n,o)}}index(e,t){let n=Math.round((e+this.half)/this.step),r=Math.round((t+this.half)/this.step);return n<0||r<0||n>=this.n||r>=this.n?-1:r*this.n+n}inside(e,t){return Math.abs(e)<this.half&&Math.abs(t)<this.half}sample(e,t){return this.lerp(this.h,e,t)}lerp(e,t,n){let{n:r,step:i,half:a}=this,o=(t+a)/i,s=(n+a)/i;if(o<0||s<0||o>=r-1||s>=r-1)return NaN;let c=o|0,l=s|0,u=o-c,d=s-l,f=l*r+c,p=e[f]+(e[f+1]-e[f])*u;return p+(e[f+r]+(e[f+r+1]-e[f+r])*u-p)*d}slope(e,t){let n=this.step,r=this.sample(e+n,t)-this.sample(e-n,t),i=this.sample(e,t+n)-this.sample(e,t-n),a=Math.hypot(r,i)/(2*n);return Number.isNaN(a)?0:a}edit(e,t,n,r){let{n:i,step:a,half:o,h:s}=this,c=Math.max(0,Math.floor((e-n+o)/a)),l=Math.min(i-1,Math.ceil((e+n+o)/a)),u=Math.max(0,Math.floor((t-n+o)/a)),d=Math.min(i-1,Math.ceil((t+n+o)/a));for(let f=u;f<=d;f++){let u=-o+f*a;for(let d=c;d<=l;d++){let c=-o+d*a,l=Math.hypot(c-e,u-t);if(l>n)continue;let p=f*i+d;s[p]=r(s[p],l,c,u)}}}},Gf=[16743324,8177663,16764762,10215562,12950527],Kf=[16777215,16769658,16736109];function qf(e,t,n){let r=new ho,i=Math.PI/e;for(let a=0;a<=e*2;a++){let e=a%2==0?t:n,o=a*i+Math.PI/2,s=Math.cos(o)*e,c=Math.sin(o)*e;if(a===0)r.moveTo(s,c);else{let l=a%2==0?n:t,u=o-i/2;r.quadraticCurveTo(Math.cos(u)*(l+e)*.52,Math.sin(u)*(l+e)*.52,s,c)}}return r}function Jf(e,t){let n=new U,r=e=>t?t.pick(e):e[0];if(e===`apple`){let e=Q(new J(.55,24,18),Z(16732754));e.scale.set(1,.92,1);let t=Q(new q(.04,.05,.3,6),X(8014634),[0,.55,0]);t.rotation.z=.2;let r=Q(new J(.2,10,8),Z(7327578),[.18,.6,0]);r.scale.set(1,.35,.55),r.rotation.z=-.5;let i=Q(new J(.1,8,6),new Ti({color:16777215,transparent:!0,opacity:.7}),[-.22,.25,.38],{cast:!1});i.scale.set(1,1.4,.6),n.add(e,t,r,i)}else if(e===`starfish`){let e=new $o(qf(5,.75,.32),{depth:.12,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3,curveSegments:6});e.center();let t=Q(e,Z(r([16749670,16744360,16757575])));n.add(t);let i=new J(.06,6,5);for(let e=0;e<5;e++){let t=Math.PI/2+e*2*Math.PI/5;for(let[e,r]of[[.28,1],[.48,.8]]){let a=Q(i,X(16774112),[Math.cos(t)*e,Math.sin(t)*e,.2],{cast:!1});a.scale.setScalar(r),n.add(a)}}let a=new J(.07,8,6);n.add(Q(a,X(4860458),[-.12,.05,.21],{cast:!1}),Q(a,X(4860458),[.12,.05,.21],{cast:!1}))}else if(e===`sweet`){let e=r([16740270,10189823,5232328,16753213]),t=Q(new J(.42,20,14),Z(e));t.scale.set(1.15,.95,.95),n.add(t);for(let t of[-1,1]){let r=Q(new Fa(.34,.5,12),Z(e),[t*.62,0,0]);r.rotation.z=Math.PI/2*t,n.add(r);let i=Q(new cs(.33,.05,6,18),Z(16777215),[t*.26,0,0]);i.rotation.y=Math.PI/2,i.scale.set(1,1.05,1),n.add(i)}let i=Q(new J(.09,8,6),new Ti({color:16777215,transparent:!0,opacity:.75}),[-.12,.22,.3],{cast:!1});n.add(i)}else if(e===`star`){let e=new $o(qf(5,.8,.4),{depth:.16,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:3,curveSegments:6});e.center(),n.add(Q(e,Z(16765773)));let t=new J(.07,8,6);n.add(Q(t,X(4860458),[-.13,.08,.24],{cast:!1}),Q(t,X(4860458),[.13,.08,.24],{cast:!1}));let r=Q(new cs(.1,.025,6,12,Math.PI),X(4860458),[0,-.04,.24],{cast:!1});r.rotation.z=Math.PI,n.add(r);for(let e of[-1,1])n.add(Q(new J(.06,8,6),X(16751272),[e*.25,-.05,.23],{cast:!1}))}else if(e===`banana`){let e=new qa([new B(-.6,.3,0),new B(-.35,-.1,0),new B(.05,-.28,0),new B(.45,-.1,0),new B(.62,.28,0)]),t=new ls(e,24,.19,10),r=t.attributes.position,i=new B;for(let t=0;t<r.count;t++){let n=Math.floor(t/11)/24,a=.55+.45*Math.sin(n*Math.PI),o=e.getPointAt(n);i.fromBufferAttribute(r,t).sub(o).multiplyScalar(a).add(o),r.setXYZ(t,i.x,i.y,i.z)}t.computeVertexNormals();for(let[e,r]of[[0,.12],[.35,-.12]]){let i=new U;i.add(Q(t,Z(16769357))),i.add(Q(new J(.06,8,6),X(7031338),[.62,.28,0],{cast:!1})),i.add(Q(new q(.05,.07,.22,6),X(9083450),[-.66,.4,0])),i.rotation.z=e,i.position.z=r,n.add(i)}}else{let e=r(Gf),t=r(Kf),i=Q(new K(.9,.75,.9),Z(e)),a=Q(new K(1,.2,1),Z(e),[0,.42,0]),o=Q(new K(.2,.97,.94),Z(t),[0,.04,0]),s=Q(new K(.94,.97,.2),Z(t),[0,.04,0]);o.scale.x=1.02;let c=new cs(.18,.06,8,16),l=Q(c,Z(t),[-.15,.64,0]);l.rotation.set(0,Math.PI/2,.6);let u=Q(c,Z(t),[.15,.64,0]);u.rotation.set(0,Math.PI/2,-.6),n.add(i,a,o,s,l,u)}return n}var Yf=`
varying float vY;
void main() {
  vY = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Xf=`
uniform vec3 color;
uniform float opacity;
varying float vY;
void main() {
  float a = pow(1.0 - vY, 1.6) * opacity;
  gl_FragColor = vec4(color, a);
}`,Zf=null,Qf=new q(.75,.9,16,20,1,!0).translate(0,8,0),$f=class{kind;x;z;groundY;root=new U;model;beam;glow;state=`idle`;flyT=0;flyFrom=new B;phase;constructor(e,t,n,r,i,a){this.kind=e,this.x=t,this.z=n,this.groundY=r,this.model=Jf(e,a),hf(this.model),this.model.scale.setScalar(1.35),this.phase=a.range(0,Math.PI*2),this.root.position.set(t,r,n),this.beam=new G(Qf,new vs({vertexShader:Yf,fragmentShader:Xf,transparent:!0,depthWrite:!1,side:2,uniforms:{color:{value:new W(i)},opacity:{value:.5}}})),this.beam.renderOrder=5,Zf??=qd(Xd(`rgba(255,255,255,0.85)`,`rgba(255,255,255,0)`)),this.glow=new G(new is(3.4,3.4).rotateX(-Math.PI/2),new Ti({map:Zf,transparent:!0,depthWrite:!1,color:i})),this.glow.position.y=.08,this.glow.renderOrder=4,this.root.add(this.beam,this.glow,this.model)}get worldPos(){return this.model.getWorldPosition(new B)}grab(){this.state===`idle`&&(this.state=`flying`,this.flyT=0,this.flyFrom.copy(this.model.position))}update(e,t,n){if(this.state===`gone`)return!1;if(this.state===`idle`){this.model.position.y=1.5+Math.sin(t*2.2+this.phase)*.22,this.model.rotation.y=t*1.6+this.phase;let e=.85+Math.sin(t*3+this.phase)*.15;return this.glow.scale.setScalar(e),this.beam.material.uniforms.opacity.value=.42+Math.sin(t*2+this.phase)*.1,!1}this.flyT+=e/.42;let r=Math.min(1,this.flyT),i=n.clone().sub(this.root.position);return i.y+=1.2,this.model.position.lerpVectors(this.flyFrom,i,r*r),this.model.position.y+=Math.sin(r*Math.PI)*2.2,this.model.rotation.y+=e*14,this.model.scale.setScalar(1.35*(1-r*.75)),this.beam.material.uniforms.opacity.value*=.8,this.glow.scale.setScalar(Math.max(.01,1-r)),r>=1&&(this.state=`gone`,this.root.visible=!1,!0)}},ep=class{cell;reach;cells=new Map;segs=[];constructor(e=10,t=60){this.cell=e,this.reach=t}key(e,t){return(e+2048)*4096+(t+2048)}add(e,t,n,r,i=0,a=0,o=0){let s=this.segs.length;this.segs.push(e,t,n,r,i,a,o);let c=this.cell,l=Math.floor(Math.min(e,n)/c),u=Math.floor(Math.max(e,n)/c),d=Math.floor(Math.min(t,r)/c),f=Math.floor(Math.max(t,r)/c);for(let e=l;e<=u;e++)for(let t=d;t<=f;t++){let n=this.key(e,t),r=this.cells.get(n);r||this.cells.set(n,r=[]),r.push(s)}}nearest(e,t,n={d:0,tag:-1,t:0,u:0,seg:-1}){let r=this.cell,i=Math.floor(e/r),a=Math.floor(t/r),o=1/0;n.tag=-1,n.seg=-1;let s=this.segs,c=Math.ceil(this.reach/r);for(let l=0;l<=c;l++){for(let r=i-l;r<=i+l;r++)for(let c=a-l;c<=a+l;c++){if(Math.max(Math.abs(r-i),Math.abs(c-a))!==l)continue;let u=this.cells.get(this.key(r,c));if(u)for(let r of u){let i=s[r],a=s[r+1],c=s[r+2]-i,l=s[r+3]-a,u=e-i,d=t-a,f=Math.max(0,Math.min(1,(u*c+d*l)/(c*c+l*l||1))),p=u-c*f,m=d-l*f,h=p*p+m*m;h<o&&(o=h,n.tag=s[r+4],n.t=s[r+5]+(s[r+6]-s[r+5])*f,n.u=f,n.seg=r)}}if(o<(l*r)**2)break}return n.d=Math.min(Math.sqrt(o),this.reach),n}dist(e,t){return this.nearest(e,t,tp).d}},tp={d:0,tag:-1,t:0,u:0,seg:-1},np=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},rp=class{spec;R;waves=[];edgeWaves=[];constructor(e,t,n){this.spec=t,this.R=n;for(let t=0;t<4;t++){let n=e.range(0,Math.PI*2),r=e.range(.035,.09)*(t===3?1.8:1);this.waves.push({fx:Math.cos(n)*r,fz:Math.sin(n)*r,p:e.range(0,6.28),a:t===3?.25:e.range(.6,1)})}let r=this.waves.reduce((e,t)=>e+t.a,0);for(let e of this.waves)e.a/=r;for(let t=0;t<3;t++){let t=e.range(0,Math.PI*2),n=e.range(.05,.12);this.edgeWaves.push({fx:Math.cos(t)*n,fz:Math.sin(t)*n,p:e.range(0,6.28),a:1/3})}}height(e,t){let n=0;for(let r of this.waves)n+=Math.sin(e*r.fx+t*r.fz+r.p)*r.a;let r=Math.hypot(e,t),i=this.spec.edge(r,this.R);if(i!==0){let n=0;for(let r of this.edgeWaves)n+=Math.sin(e*r.fx+t*r.fz+r.p)*r.a;i*=1+.45*n}return this.spec.base+n*this.spec.amp*1.6+i}normal(e,t,n){let r=.6,i=this.height(e+r,t)-this.height(e-r,t),a=this.height(e,t+r)-this.height(e,t-r);return n.set(-i,2*r,-a).normalize()}buildMesh(e,t,n){let r=new is(e,e,t,t);r.rotateX(-Math.PI/2);let i=r.attributes.position,a=new Float32Array(i.count*3),o=new W;for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getZ(e),s=this.height(t,r);i.setY(e,s),n(t,r,s,o),a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b}r.setAttribute(`color`,new kr(a,3)),r.computeVertexNormals();let s=new G(r,new xs({vertexColors:!0}));return s.receiveShadow=!0,s}};function ip(e,t,n){return .5+(Math.sin(e*.11+n)*Math.cos(t*.09-n*.7)+Math.sin((e-t)*.05+n*1.3)*.6)*.31}var ap=2,op=.85,sp=.14,cp=class{world;rng;spec;mountains=[];mesas=[];band=null;rivers=[];bridges=[];overlays=[];lookouts=[];hillWaves=[];near={d:0,tag:-1,t:0,u:0,seg:-1};riverD=null;riverBed=null;field=null;get riverHalf(){return this.rivers.length?this.rivers[0].half:0}constructor(e,t,n){if(this.world=e,this.rng=t,this.spec=n,n){for(let e=0;e<2;e++){let n=t.range(0,Math.PI*2),r=Math.PI*2/t.range(140,230);this.hillWaves.push({fx:Math.cos(n)*r,fz:Math.sin(n)*r,p:t.range(0,6.28),a:e?.4:.6})}this.plan()}}plan(){let{rng:e,world:t}=this,n=this.spec,r=t.R,i=t.spawn;if(n.river)for(let a=0;a<40;a++){let a=e.range(0,Math.PI*2),o=a+Math.PI+e.range(-.6,.6),s=new B(Math.cos(a)*(r+50),0,Math.sin(a)*(r+50)),c=new B(Math.cos(o)*(r+50),0,Math.sin(o)*(r+50)),l=new B(-(c.z-s.z),0,c.x-s.x).normalize(),u=new qa([s,...[.35,.68].map(t=>s.clone().lerp(c,t).addScaledVector(l,e.range(-.3,.3)*r)),c],!1,`centripetal`),d=u.getSpacedPoints(Math.round(u.getLength()/ap)).map(e=>new z(e.x,e.z)).filter(e=>e.length()<r+20);if(d.length<20||d.some((e,t)=>t>0&&e.distanceTo(d[t-1])>ap*1.5)||d.some(e=>Math.hypot(e.x-i.x,e.y-i.z)<34))continue;let f=new ep(10,60);for(let e=0;e<d.length-1;e++)f.add(d[e].x,d[e].y,d[e+1].x,d[e+1].y,0,e,e+1);if(t.roads.filter(e=>!e.closed).flatMap(e=>[e.pts[0],e.pts[e.pts.length-1]]).some(e=>f.dist(e.x,e.y)<32))continue;let p=!1;for(let e of t.roads){let t=0;for(let n of e.pts)t=f.dist(n.x,n.y)<12?t+1:0,t>18&&(p=!0)}if(!p){this.rivers.push({pts:d,index:f,bed:new Float32Array(d.length),half:3.2,kind:n.river.kind,color:n.river.color,depth:n.river.depth??4.2});break}}if(n.cliffBand)for(let t=0;t<30;t++){let t=e.range(0,Math.PI*2),a={x:e.range(-.3,.3)*r,z:e.range(-.3,.3)*r,nx:Math.cos(t),nz:Math.sin(t),h:n.cliffBand,amp:e.range(6,12),f:e.range(.02,.035),ph:e.range(0,6.28),passes:[e.range(-.7,-.15)*r,e.range(.15,.7)*r]};if(this.band=a,Math.abs(this.bandDist(i.x,i.z))>22)break;this.band=null}let a=(e,t,n)=>Math.hypot(e-i.x,t-i.z)>n,o=(e,t,n)=>this.mountains.every(r=>Math.hypot(e-r.x,t-r.z)>(n+r.r)*.85)&&this.mesas.every(r=>Math.hypot(e-r.x,t-r.z)>n+r.r+r.len*.5);for(let i=0;i<(n.mountains??0);i++)for(let i=0;i<60;i++){let i=e.range(28,42),s=e.range(0,Math.PI*2),c=Math.sqrt(e.next())*r*.95,l=Math.cos(s)*c,u=Math.sin(s)*c;if(t.roadDist(l,u)<i*.72+3||this.riverDist(l,u)<i*.6+8||!a(l,u,i+26)||!o(l,u,i))continue;let[d,f]=n.mountainHeight??[14,22];this.mountains.push({x:l,z:u,r:i,h:Math.min(e.range(d,f),i*.62),p1:e.range(0,6.28),p2:e.range(0,6.28)}),Math.hypot(l,u)<r-12&&this.lookouts.push({x:l,z:u});break}for(let i=0;i<(n.mesas??0);i++)for(let i=0;i<60;i++){let i=e.range(9,15),s=e.range(0,Math.PI*2),c=Math.sqrt(e.next())*(r-i-10),l=Math.cos(s)*c,u=Math.sin(s)*c,[d,f]=n.mesaHeight??[4.5,7],p=e.range(d,f),m=t.roadDist(l,u)-i*1.1-t.roadHalf-.5;if(m<p/.42||m>32||this.riverDist(l,u)<i+m*.5+10||!a(l,u,i+m+14)||!o(l,u,i+m*.5))continue;t.roadIndex.nearest(l,u,this.near);let h=t.roadIndex.segs,g=this.near.seg,_=this.near.u,v=h[g]+(h[g+2]-h[g])*_,y=h[g+1]+(h[g+3]-h[g+1])*_,b=Math.hypot(v-l,y-u)||1,x={x:l,z:u,r:i,h:p,dx:(v-l)/b,dz:(y-u)/b,len:m,p1:e.range(0,6.28),p2:e.range(0,6.28)};if(!(this.riverDist(l+x.dx*(i+m),u+x.dz*(i+m))<12)){this.mesas.push(x),this.lookouts.push({x:l,z:u});break}}}bandDist(e,t){let n=this.band,r=e-n.x,i=t-n.z,a=-r*n.nz+i*n.nx;return r*n.nx+i*n.nz+n.amp*Math.sin(a*n.f+n.ph)}height(e,t){if(!this.spec)return 0;let n=0,r=this.world.R,i=Math.hypot(e,t);if(this.spec.hills){let a=0;for(let n of this.hillWaves)a+=Math.sin(e*n.fx+t*n.fz+n.p)*n.a;this.spec.dunes&&(a=(a+1)*.5),n+=a*this.spec.hills*(1-np(r*.9,r+30,i))}let a=this.band;if(a){let o=e-a.x,s=t-a.z,c=-o*a.nz+s*a.nx,l=o*a.nx+s*a.nz+a.amp*Math.sin(c*a.f+a.ph),u=0;for(let e of a.passes)u=Math.max(u,1-np(7,16,Math.abs(c-e)));let d=.7+u*11;n+=a.h*np(-d,d,l)*(1-np(r*.92,r+25,i))}for(let r of this.mountains){let i=e-r.x,a=t-r.z,o=i*i+a*a;if(o>r.r*r.r*1.6)continue;let s=Math.atan2(a,i),c=o/(r.r*(1+.1*Math.sin(3*s+r.p1)+.05*Math.sin(5*s+r.p2)))**2;c<1&&(n+=r.h*(1-c)*(1-c))}for(let r of this.mesas){let i=e-r.x,a=t-r.z,o=Math.hypot(i,a);if(o>r.r+r.len+3)continue;let s=Math.atan2(a,i),c=r.r*(1+.07*Math.sin(4*s+r.p1)+.05*Math.sin(7*s+r.p2)),l=1-np(c-1.2,c,o),u=i*r.dx+a*r.dz,d=Math.abs(-i*r.dz+a*r.dx),f=u>0?(1-np(c-1,c+r.len,u))*(1-np(2.8,4,d)):0;n+=r.h*Math.max(l,f)}return n}riverDist(e,t){if(!this.rivers.length)return 1/0;if(this.riverD){let n=this.field.lerp(this.riverD,e,t);return n===n?n:1/0}let n=1/0;for(let r of this.rivers)n=Math.min(n,r.index.dist(e,t));return n}riverAt(e,t,n){if(!this.riverD||!this.rivers.length)return null;let r=this.rivers[0];if(r.kind===`dry`)return null;let i=this.field.index(e,t);return i<0||this.riverD[i]>r.half+.6?null:n<this.riverBed[i]+.75?r.kind:null}bedness(e,t,n){if(!this.riverD)return 0;let r=this.field.index(e,t);if(r<0)return 0;let i=this.riverD[r];if(i>this.riverHalf+14)return 0;let a=n-this.riverBed[r];return(1-np(this.riverHalf-.5,this.riverHalf+2.5,i))*.4+(1-np(.3,2.2,a))*.6}peak(e,t){let n=0;for(let r of this.mountains){let i=e-r.x,a=t-r.z,o=i*i+a*a;if(o>r.r*r.r)continue;let s=Math.atan2(a,i),c=o/(r.r*(1+.1*Math.sin(3*s+r.p1)+.05*Math.sin(5*s+r.p2)))**2,l=(1-c)*(1-c);r.h>11&&(n=Math.max(n,np(.42,.55,l+Math.sin(s*7+r.p1)*.04)))}return n}gradeRoad(e,t,n){let r=t.pts,i=r.length,a=r.map(t=>{let n=e.sample(t.x,t.y);return n===n?n:this.world.baseHeight(t.x,t.y)}),o=new Uint8Array(i);t.closed||(o[0]=o[i-1]=1);let s=a.slice();for(let e=0;e<2;e++){let e=s.slice();for(let n=0;n<i;n++){if(o[n])continue;let r=0,a=0;for(let e=-9;e<=9;e++){let o=n+e;if(t.closed)o=(o+i)%i;else if(o<0||o>=i)continue;r+=s[o],a++}e[n]=r/a}s=e}let c=sp*1.6;for(let e=0;e<(t.closed?3:1);e++){for(let e=1;e<i+ +!!t.closed;e++){let t=s[(e-1)%i],n=e%i;o[n]||(s[n]=Math.max(t-c,Math.min(t+c,s[n])))}for(let e=i-2+ +!!t.closed;e>=0;e--){let t=s[(e+1)%i];o[e]||(s[e]=Math.max(t-c,Math.min(t+c,s[e])))}}t.h=Float32Array.from(s);let{best:l,rh:u}=n,d=this.world.roadHalf+.9,f=d+16,p=[],m=e.n,h=e.step;for(let n=0;n<(t.closed?i:i-1);n++){let t=r[n],a=r[(n+1)%i],o=s[n],c=s[(n+1)%i],d=Math.max(0,Math.floor((Math.min(t.x,a.x)-f+e.half)/h)),g=Math.min(m-1,Math.ceil((Math.max(t.x,a.x)+f+e.half)/h)),_=Math.max(0,Math.floor((Math.min(t.y,a.y)-f+e.half)/h)),v=Math.min(m-1,Math.ceil((Math.max(t.y,a.y)+f+e.half)/h)),y=a.x-t.x,b=a.y-t.y,x=y*y+b*b||1;for(let n=_;n<=v;n++){let r=-e.half+n*h;for(let i=d;i<=g;i++){let a=-e.half+i*h,s=Math.max(0,Math.min(1,((a-t.x)*y+(r-t.y)*b)/x)),d=Math.hypot(t.x+y*s-a,t.y+b*s-r);if(d>f)continue;let g=n*m+i;d<l[g]&&(l[g]>1e8&&p.push(g),l[g]=d,u[g]=o+(c-o)*s)}}}for(let t of p){let n=e.h[t],r=n-u[t],i=Math.min(16,Math.abs(r)/(r>0?1.15:.8)+1.2),a=l[t];a<d+i&&(e.h[t]=n+(u[t]-n)*(1-np(d,d+i,a))),l[t]=1e9}}carveRivers(e){if(this.field=e,!this.rivers.length)return;let t=e.n,n=new Float32Array(t*t).fill(99),r=new Float32Array(t*t);for(let i of this.rivers){let a=i.pts.length,o=i.pts.map(t=>e.sample(t.x,t.y)),s=o.slice();for(let e=0;e<2;e++){let e=s.slice();for(let t=0;t<a;t++){let n=0,r=0;for(let e=Math.max(0,t-16);e<=Math.min(a-1,t+16);e++)n+=s[e],r++;e[t]=n/r}s=e}for(let e=0;e<a;e++)i.bed[e]=Math.min(o[e],s[e])-i.depth;let c=i.half+18,l=e.step;for(let o=0;o<a;o++){let a=i.pts[o],s=i.bed[o],u=Math.max(0,Math.floor((a.x-c+e.half)/l)),d=Math.min(t-1,Math.ceil((a.x+c+e.half)/l)),f=Math.max(0,Math.floor((a.y-c+e.half)/l)),p=Math.min(t-1,Math.ceil((a.y+c+e.half)/l));for(let o=f;o<=p;o++)for(let f=u;f<=d;f++){let u=Math.hypot(-e.half+f*l-a.x,-e.half+o*l-a.y);if(u>c)continue;let d=o*t+f;e.h[d]=Math.min(e.h[d],s+Math.max(0,u-i.half)*op),u<n[d]&&(n[d]=u,r[d]=s)}}}this.riverD=n,this.riverBed=r}makeBridges(e){for(let t of this.rivers)for(let n of e){if(!n.h)continue;let e=n.pts,r=e.length,i=new Uint8Array(r);for(let a=0;a<r;a++){t.index.nearest(e[a].x,e[a].y,this.near);let r=Math.min(t.pts.length-1,Math.round(this.near.t)),o=n.h[a]-t.bed[r];this.near.d<t.half+Math.max(0,o)/op+1.5&&(i[a]=1)}let a=[];for(let e=0;e<r;e++){if(!i[e]||i[(e-1+r)%r]&&(n.closed||e>0))continue;let t=e;for(;(n.closed||t+1<r)&&i[(t+1)%r]&&t-e<r;)t++;a.push([e,t])}for(let[i,o]of a){let a=n.closed?(i-1+r)%r:Math.max(0,i-1),s=n.closed?(o+1)%r:Math.min(r-1,o+1),c=[];for(let t=0,n=a;t<=r&&(c.push(e[n]),n!==s);t++,n=(n+1)%r);c.length<3||this.addBridge({pts:c,h0:n.h[a],h1:n.h[s],river:t})}}}addBridge(e){this.bridges.push(e);let t=this.world.roadHalf+.6,n=e.pts,r=new ep(6,12),i=0,a=[0];for(let e=1;e<n.length;e++)a.push(i+=n[e].distanceTo(n[e-1]));for(let e=0;e<n.length-1;e++)r.add(n[e].x,n[e].y,n[e+1].x,n[e+1].y,0,a[e]/i,a[e+1]/i);let o=n.map(e=>e.x),s=n.map(e=>e.y),c={d:0,tag:-1,t:0,u:0,seg:-1};this.overlays.push({kind:`bridge`,x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...s)-t,z1:Math.max(...s)+t,thick:1.4,at:(n,i)=>(r.nearest(n,i,c),c.d>t?NaN:e.h0+(e.h1-e.h0)*c.t+Math.sin(c.t*Math.PI)*.5)})}makeRamps(e){let t=this.spec?.ramps??0;if(!t)return;let{world:n,rng:r}=this,i=n.spawn,a=[],o=(e,t)=>a.every(n=>Math.hypot(n.x-e,n.z-t)>55),s=Math.ceil(t/2);for(let t=0;t<80&&a.length<s;t++){let t=n.roads[r.int(Math.min(2,n.roads.length))],s=t.pts,c=s.length;if(c<30)continue;let l=6+r.int(c-26),u=s[l],d=s[l+4],f=s[l+14],p=Math.atan2(d.x-u.x,d.y-u.y),m=Math.atan2(f.x-d.x,f.y-d.y);if(Math.abs(Math.atan2(Math.sin(m-p),Math.cos(m-p)))>.12||Math.hypot(u.x-i.x,u.y-i.z)<45||!o(u.x,u.y)||this.bridges.some(e=>e.pts.some(e=>Math.hypot(e.x-u.x,e.y-u.y)<28))||!e.isFree(u.x,u.y,3,!1,!0))continue;let h=Math.sin(p),g=Math.cos(p);[-1,1].some(e=>n.roadDist(u.x-g*e*9,u.y+h*e*9)<7)||t.h&&Math.abs(t.h[l+12]-t.h[l])>1.6||(this.addRamp(e,u.x,u.y,h,g,5.5,3.4,1.15),a.push({x:u.x,z:u.y}))}for(let s=0;s<120&&a.length<t;s++){let t=e.place(5,{minR:12,maxR:n.R-20});if(!t)continue;let s=r.range(0,Math.PI*2),c=Math.sin(s),l=Math.cos(s);if(!o(t.x,t.z)||Math.hypot(t.x-i.x,t.z-i.z)<30)continue;let u=n.terrain.height(t.x,t.z),d=!0;for(let r=-6;r<=22&&d;r+=2){let i=t.x+c*r,a=t.z+l*r;(Math.abs(n.terrain.height(i,a)-u)>1||n.roadDist(i,a)<n.roadHalf+2||this.riverDist(i,a)<12)&&(d=!1),r>0&&!e.isFree(i,a,1.5,!0)&&(d=!1)}d&&(this.addRamp(e,t.x,t.z,c,l,6.5,4.2,1.6),a.push(t))}}addRamp(e,t,n,r,i,a,o,s){let c=this.world,l=t-r*a*.5,u=n-i*a*.5,d=1/0;for(let e=0;e<=a;e+=1)d=Math.min(d,c.terrain.height(l+r*e,u+i*e));let f=o/2,p=a+o;this.overlays.push({kind:`ramp`,x0:t-p,x1:t+p,z0:n-p,z1:n+p,thick:1/0,at:(e,t)=>{let n=e-l,o=t-u,c=n*r+o*i,p=-n*i+o*r;return c<0||c>a||Math.abs(p)>f?NaN:d+s*(c/a)**1.6}});let m=up(a,o,s,this.spec.ramp);m.position.set(l,d,u),m.rotation.y=Math.atan2(r,i),e.addStatic(m);for(let t=0;t<=a+16;t+=3)e.occupy(l+r*t,u+i*t,t<=a?f+.8:2.5);e.add(new lp(l,u,r,i,a,f))}buildMeshes(e){let t=this.spec;if(t){for(let t of this.rivers)t.kind!==`dry`&&e.group.add(dp(t));for(let n of this.bridges){let{mesh:r,posts:i,pillars:a}=fp(this.world,n,t.bridge);e.addStatic(r);for(let e of i)this.world.colliders.push({kind:`circle`,x:e.x,z:e.z,r:.32,wobble:null,y0:e.y-1.2,y1:e.y+3});for(let e of a)this.world.colliders.push({kind:`circle`,x:e.x,z:e.z,r:.5,wobble:null,y0:-1/0,y1:e.y-1.4})}}}},lp=class{x;z;dx;dz;L;hw;lastU=-99;cooldown=0;constructor(e,t,n,r,i,a){this.x=e,this.z=t,this.dx=n,this.dz=r,this.L=i,this.hw=a}update(e,t,n,r,i){if(this.cooldown-=e,!r)return;let a=r.pos.x-this.x,o=r.pos.z-this.z,s=a*this.dx+o*this.dz,c=-a*this.dz+o*this.dx,l=r.vel.x*this.dx+r.vel.z*this.dz;this.cooldown<=0&&Math.abs(c)<this.hw+.3&&this.lastU<this.L-.6&&s>=this.L-.6&&s<this.L+1&&l>3&&r.hop<.6&&(r.bounce(Math.min(9,2.5+l*.5)),i.sound.boing(1.25),i.sound.whoosh(.5),this.cooldown=.8),this.lastU=s}};function up(e,t,n,r){let i=[],a=[],o=new W(r[0]),s=new W(r[1]),c=new W(r[0]).multiplyScalar(.8),l=(e,t,n,r)=>{i.push(...e,...t,...n);for(let e=0;e<3;e++)a.push(r.r,r.g,r.b)},u=t/2,d=-.6,f=t=>n*(t/e)**1.6;for(let t=0;t<8;t++){let n=t/8*e,r=(t+1)/8*e,i=t%2?s:o;l([-u,f(n),n],[u,f(r),r],[u,f(n),n],i),l([-u,f(n),n],[-u,f(r),r],[u,f(r),r],i),l([u,d,n],[u,f(n),n],[u,f(r),r],c),l([u,d,n],[u,f(r),r],[u,d,r],c),l([-u,d,n],[-u,f(r),r],[-u,f(n),n],c),l([-u,d,n],[-u,d,r],[-u,f(r),r],c)}l([-u,d,e],[u,f(e),e],[-u,f(e),e],c),l([-u,d,e],[u,d,e],[u,f(e),e],c);let p=new Wr;p.setAttribute(`position`,new Mr(i,3)),p.setAttribute(`color`,new Mr(a,3)),p.computeVertexNormals();let m=new G(p,ef);return m.castShadow=!0,m.receiveShadow=!0,m.userData.baked=!0,m}function dp(e){let t=e.pts,n=t.length,r=e.half+.6,i=new Float32Array(n*2*3),a=[];for(let o=0;o<n;o++){let s=t[o],c=t[Math.min(n-1,o+1)],l=t[Math.max(0,o-1)],u=c.x-l.x,d=c.y-l.y,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=e.bed[o]+(e.kind===`ice`?.25:.45);for(let e=0;e<2;e++){let t=e?1:-1,n=(o*2+e)*3;i[n]=s.x-d*r*t,i[n+1]=p,i[n+2]=s.y+u*r*t}o<n-1&&a.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2)}let o=new Wr;if(o.setAttribute(`position`,new kr(i,3)),o.setIndex(a),o.computeVertexNormals(),o.attributes.normal.getY(0)<0){for(let e=0;e<a.length;e+=3)[a[e+1],a[e+2]]=[a[e+2],a[e+1]];o.setIndex(a),o.computeVertexNormals()}let s=new G(o,e.kind===`ice`?new bs({color:e.color,shininess:120,specular:16777215}):new bs({color:e.color,shininess:100,specular:e.kind===`mud`?5588019:16777215,transparent:e.kind===`splash`,opacity:.85}));return s.receiveShadow=!0,s}function fp(e,t,n){let r=[],i=[],a=new W(n.deck),o=new W(n.rail),s=new W(n.post),c=(e,t,n,a,o)=>{r.push(e.x,e.y,e.z,n.x,n.y,n.z,t.x,t.y,t.z,e.x,e.y,e.z,a.x,a.y,a.z,n.x,n.y,n.z);for(let e=0;e<6;e++)i.push(o.r,o.g,o.b)},l=(e,t,n,r,i,a,o,s,l)=>{let u=-i,d=r,f=(c,l,f)=>new B(e+u*a*c+r*s*f,t+o*l,n+d*a*c+i*s*f),p=[f(-1,0,-1),f(1,0,-1),f(1,0,1),f(-1,0,1),f(-1,1,-1),f(1,1,-1),f(1,1,1),f(-1,1,1)];c(p[4],p[7],p[6],p[5],l),c(p[0],p[1],p[2],p[3],l),c(p[0],p[4],p[5],p[1],l),c(p[1],p[5],p[6],p[2],l),c(p[2],p[6],p[7],p[3],l),c(p[3],p[7],p[4],p[0],l)},u=e.roadHalf+.5,d=t.pts,f=[],p=[],m=(t,n)=>e.groundAt(t,n,1/0,!0),h=0;for(let t=0;t<d.length-1;t++){let n=d[t],r=d[t+1],i=r.x-n.x,c=r.y-n.y,g=Math.hypot(i,c)||1;i/=g,c/=g;let _=(n.x+r.x)/2,v=(n.y+r.y)/2,y=m(_,v);l(_,y-.55,v,i,c,u+.15,.5,g/2+.05,a);for(let e of[-1,1]){let t=_-c*u*e,n=v+i*u*e;l(t,y+.85,n,i,c,.09,.14,g/2+.04,o),l(t,y+0,n,i,c,.14,.22,g/2+.04,a),f.push(new B(t,y,n))}if(h+=g,h>1.5||t===0){h=0;for(let e of[-1,1])l(n.x-c*u*e,y,n.y+i*u*e,i,c,.1,1,.1,s)}if(t%4==2){let t=e.field.sample(_,v);if(!Number.isNaN(t)&&t<y-2)for(let e of[-.6,.6]){let n=_-c*u*e,r=v+i*u*e;l(n,t-.5,r,i,c,.35,y-.55-t+.5,.35,s),p.push(new B(n,y,r))}}}let g=new Wr;g.setAttribute(`position`,new Mr(r,3)),g.setAttribute(`color`,new Mr(i,3)),g.computeVertexNormals();let _=new G(g,ef);return _.castShadow=!0,_.receiveShadow=!0,_.userData.baked=!0,{mesh:_,posts:f,pillars:p}}function pp(e){let t=e>>>0,n=()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return{next:n,range:(e,t)=>e+(t-e)*n(),int:e=>Math.floor(n()*e),chance:e=>n()<e,pick(e){return e[Math.floor(n()*e.length)]},shuffle(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let r=Math.floor(n()*(e+1));[t[e],t[r]]=[t[r],t[e]]}return t}}}var mp=()=>Math.random()*4294967295>>>0,hp=85,gp=1.6,_p=1.25,vp=new H,yp=class{pivot;stiffness;ax=0;az=0;vx=0;vz=0;still=!0;copies=[];constructor(e,t=1){this.pivot=e,this.stiffness=t}kick(e,t,n){this.vx+=t*n,this.vz+=-e*n,this.still=!1}update(e){if(this.still)return;let t=60*this.stiffness;if(this.vx+=(-t*this.ax-5*this.vx)*e,this.vz+=(-t*this.az-5*this.vz)*e,this.ax+=this.vx*e,this.az+=this.vz*e,this.ax=Math.max(-.5,Math.min(.5,this.ax)),this.az=Math.max(-.5,Math.min(.5,this.az)),Math.abs(this.ax)+Math.abs(this.az)+(Math.abs(this.vx)+Math.abs(this.vz))*.1<2e-4&&(this.ax=this.az=this.vx=this.vz=0,this.still=!0),this.pivot.rotation.x=this.ax,this.pivot.rotation.z=this.az,this.copies.length){this.pivot.updateMatrix();for(let e of this.copies)e.batch.setMatrixAt(e.id,vp.multiplyMatrices(this.pivot.matrix,e.local))}}};function bp(e,t,n,r){if(r.kind===`circle`){let i=e-r.x,a=t-r.z,o=Math.hypot(i,a),s=n+r.r;return o>=s?null:o<1e-4?{nx:1,nz:0,depth:s,collider:r}:{nx:i/o,nz:a/o,depth:s-o,collider:r}}let i=e-r.x,a=t-r.z,o=i*r.cos+a*r.sin,s=-i*r.sin+a*r.cos,c=Math.max(-r.hw,Math.min(r.hw,o)),l=Math.max(-r.hd,Math.min(r.hd,s)),u=o-c,d=s-l,f=Math.hypot(u,d);if(f>=n)return null;if(f<1e-4){let e=r.hw-Math.abs(o),t=r.hd-Math.abs(s);e<t?(u=Math.sign(o)||1,d=0,f=-e):(u=0,d=Math.sign(s)||1,f=-t)}else u/=f,d/=f;return{nx:u*r.cos-d*r.sin,nz:u*r.sin+d*r.cos,depth:n-f,collider:r}}var xp=8,Sp=64,Cp=(e,t)=>(e+512)*1024+(t+512);function wp(e,t,n){if(e instanceof Vn)e!==t&&(e.userData.dynamic=!0);else if(!(n<=0||!e||typeof e!=`object`)){if(Array.isArray(e))for(let r of e)wp(r,t,n-1);else if(n===3||Object.getPrototypeOf(e)===Object.prototype)for(let r of Object.values(e))wp(r,t,n-1)}}var Tp=class{world;rng;occ=new Map;density;constructor(e,t){this.world=e,this.rng=t,this.density=(e.R/hp)**2*.8}get R(){return this.world.R}get terrain(){return this.world.terrain}get group(){return this.world.group}n(e){return Math.round(e*this.density)}occupy(e,t,n){let r={x:e,z:t,r:n};for(let i=Math.floor((e-n)/xp);i<=Math.floor((e+n)/xp);i++)for(let e=Math.floor((t-n)/xp);e<=Math.floor((t+n)/xp);e++){let t=Cp(i,e),n=this.occ.get(t);n||this.occ.set(t,n=[]),n.push(r)}}overlaps(e,t,n){for(let r=Math.floor((e-n)/xp);r<=Math.floor((e+n)/xp);r++)for(let i=Math.floor((t-n)/xp);i<=Math.floor((t+n)/xp);i++){let a=this.occ.get(Cp(r,i));if(a){for(let r of a)if((e-r.x)**2+(t-r.z)**2<(r.r+n)**2)return!0}}return!1}level(e,t,n){let r=this.world.terrain.height,i=Math.max(.8,n*.8),a=r(e,t),o=a;for(let[n,s]of[[i,0],[-i,0],[0,i],[0,-i]]){let i=r(e+n,t+s);a=Math.min(a,i),o=Math.max(o,i)}return o-a<1+n*.45}isFree(e,t,n,r=!0,i=!1){let a=this.world;return!(Math.hypot(e,t)>a.R-n-1.5||Math.hypot(e-a.spawn.x,t-a.spawn.z)<9+n||r&&a.roadDist(e,t)<a.roadHalf+n+.6||a.relief.riverDist(e,t)<a.relief.riverHalf+n+1||this.overlaps(e,t,n)||!i&&!this.level(e,t,n))}place(e,t={}){let n=t.tries??60,r=t.minR??0,i=t.maxR??this.R;for(let a=0;a<n;a++){let n,a;if(t.near){let e=this.rng.range(0,Math.PI*2),r=Math.sqrt(this.rng.next())*t.near.radius;n=t.near.x+Math.cos(e)*r,a=t.near.z+Math.sin(e)*r}else{let e=this.rng.range(0,Math.PI*2),t=Math.sqrt(this.rng.range((r/i)**2,1))*i;n=Math.cos(e)*t,a=Math.sin(e)*t}if(!(t.nearRoad!==void 0&&this.world.roadDist(n,a)>this.world.roadHalf+e+t.nearRoad)&&this.isFree(n,a,e,t.avoidRoad??!0,t.steep))return{x:n,z:a}}return null}flatten(e,t,n,r,i=this.terrain.height(e,t)){return this.world.field.edit(e,t,n+r,(e,t)=>e+(i-e)*(1-np(n,n+r,t))),i}solid(e,t,n,r,i={}){let a=new U;a.position.set(t,this.terrain.height(t,n)-(i.sink??0),n),a.userData.placed=!0,e.rotation.y=i.yaw??this.rng.range(0,Math.PI*2),a.add(e),this.group.add(a);let o=i.wobble?new yp(a,i.stiffness):null;o&&this.world.wobbles.push(o),this.world.colliders.push({kind:`circle`,x:t,z:n,r,wobble:o}),this.occupy(t,n,r+1.2)}box(e,t,n,r,i,a){e.position.set(t,this.terrain.height(t,n),n),e.rotation.y=a,e.userData.placed=!0,this.group.add(e),this.world.colliders.push({kind:`box`,x:t,z:n,hw:r,hd:i,cos:Math.cos(a),sin:-Math.sin(a),wobble:null}),this.occupy(t,n,Math.hypot(r,i)+1.5)}decor(e,t,n,r=this.rng.range(0,Math.PI*2)){e.position.set(t,this.terrain.height(t,n),n),e.rotation.y=r,e.userData.placed=!0,this.group.add(e)}addStatic(e){e.userData.placed=!0,this.group.add(e)}moving(e){return e.userData.dynamic=!0,e}crater(e,t,n,r,i){this.world.field.edit(e,t,n*1.7,(e,t)=>{let a=t/n;return e+i*Math.exp(-(((a-1)/.24)**2))-r*Math.max(0,1-a*a)})}addRoad(e,t=!1){let n=this.world;for(let r=0;r<e.length-+!t;r++){let t=e[r],i=e[(r+1)%e.length],a=Math.hypot(i.x-t.x,i.z-t.z);for(let e=0;e<=a;e+=1)if(n.relief.riverDist(t.x+(i.x-t.x)*e/a,t.z+(i.z-t.z)*e/a)<n.relief.riverHalf+6)return}let r=n.addRoad(e,t);this.world.gradeRoad(r),this.world.relief.makeBridges([r])}water(e,t,n,r){this.world.waters.push({x:e,z:t,r:n,kind:r}),this.occupy(e,t,n+1.5)}add(e){this.world.actors.push(e);let t=e.root;t&&!t.parent&&this.group.add(t),wp(e,this.group,3)}scatter(e,t,n){let r=[],i=new H,a=new Gt,o=new wn,s=new B,c=new B,[l,u]=n.scale??[1,1],d=this.world,f=d.relief.riverHalf+1;for(let e=0,p=0;r.length<t&&p<t*8;p++,e++){let t,p;if(n.spots){if(e>=n.spots.length)break;({x:t,z:p}=n.spots[e])}else{let e=n.minR??0,r=n.maxR??d.R-2,i=this.rng.range(0,Math.PI*2),a=Math.sqrt(this.rng.range((e/r)**2,1))*r;if(t=Math.cos(i)*a,p=Math.sin(i)*a,!n.outside&&((n.avoidRoad??!0)&&d.roadDist(t,p)<d.roadHalf+.6||d.itemSpots.some(e=>(e.x-t)**2+(e.z-p)**2<4)||d.waters.some(e=>(e.x-t)**2+(e.z-p)**2<(e.r+1)**2)||d.relief.riverDist(t,p)<f))continue}let m=n.tilt??0;o.set(this.rng.range(-m,m),this.rng.range(0,Math.PI*2),this.rng.range(-m,m)),a.setFromEuler(o),s.setScalar(this.rng.range(l,u)),c.set(t,d.terrain.height(t,p),p),r.push(i.compose(c,a,s).clone())}let p=new Map;for(let e of r){let t=n.outside?0:Cp(Math.floor(e.elements[12]/Sp),Math.floor(e.elements[14]/Sp)),r=p.get(t);r||p.set(t,r=[]),r.push(e)}let m=new W;for(let t of p.values()){let r=[];for(let n of e){let e=new Ji(n.geo,n.mat,t.length);t.forEach((t,r)=>{e.setMatrixAt(r,t),n.colors&&e.setColorAt(r,m.setHex(this.rng.pick(n.colors)))}),e.castShadow=n.cast??!1,e.receiveShadow=!1,e.computeBoundingSphere(),this.group.add(e),r.push(e)}if(!n.outside){let e=r[0].boundingSphere;d.chunks.push({x:e.center.x,z:e.center.z,r:e.radius,range:n.range??72,meshes:r})}}}},Ep=class e{theme;seed;R;group=new U;colliders=[];wobbles=[];items=[];actors=[];waters=[];roads=[];roadHalf;roadIndex=new ep(12,48);spawn={x:0,z:0,heading:0};terrain;field;relief;baseHeight;itemSpots=[];chunks=[];stats={buildMs:0,batches:0,batched:0,meshes:0};colGrid=new Map;gradeScratch=null;itemRng=null;constructor(e,t,n=170){this.theme=e,this.seed=t,this.R=n;let r=performance.now(),i=pp(t);this.terrain=new rp(i,e.terrain,n);let a=this.terrain.height.bind(this.terrain);this.roadHalf=e.road.width/2,this.makeRoads(i);let o=this.relief=new cp(this,pp(i.int(1e9)),e.relief);this.baseHeight=(e,t)=>a(e,t)+o.height(e,t);let s=this.field=new Wf(n+40,_p);s.fill(this.baseHeight),this.terrain.height=(e,t)=>{let n=s.sample(e,t);return n===n?n:this.baseHeight(e,t)};for(let e of this.roads)this.gradeRoad(e);o.carveRivers(s),o.makeBridges(this.roads);let c=new Tp(this,i);this.placeItems(c,i),o.makeRamps(c),e.build(c),o.buildMeshes(c),this.finishItems(),this.buildGround(i),this.buildRoadMesh();let l=Pf(this.group,this.wobbles);this.indexColliders(),this.gradeScratch=null,this.stats.batches=l.batches,this.stats.batched=l.instances,this.stats.meshes=l.meshes,this.stats.buildMs=Math.round(performance.now()-r)}makeRoads(e){let t=11+e.int(4),n=[];for(let r=0;r<t;r++){let i=r/t*Math.PI*2+e.range(-.3,.3)*(Math.PI*2/t),a=e.range(.44,.74)*this.R;n.push({x:Math.cos(i)*a,z:Math.sin(i)*a})}this.addRoad(n,!0);let r=this.roads[0].pts,i=r[0],a=r[1];this.spawn={x:i.x,z:i.y,heading:Math.atan2(a.x-i.x,a.y-i.y)};let o=r.length,s=Math.floor(o*e.range(.15,.35)),c=(s+Math.floor(o*e.range(.42,.58)))%o,l=r[s],u=r[c],d=[.33,.66].map(t=>{let n=e.range(-.18,.18)*this.R,r=Math.hypot(u.x-l.x,u.y-l.y)||1;return{x:l.x+(u.x-l.x)*t+-(u.y-l.y)/r*n,z:l.y+(u.y-l.y)*t+(u.x-l.x)/r*n}});this.addRoad([{x:l.x,z:l.y},...d,{x:u.x,z:u.y}],!1)}addRoad(e,t){let n=new qa(e.map(e=>new B(e.x,0,e.z)),t,`centripetal`),r=Math.max(8,Math.round(n.getLength()/gp)),i=n.getSpacedPoints(r).map(e=>new z(e.x,e.z));t&&i.pop();let a={pts:i,closed:t},o=this.roads.length;this.roads.push(a);for(let e=0;e<i.length-+!t;e++){let t=i[e],n=i[(e+1)%i.length];this.roadIndex.add(t.x,t.y,n.x,n.y,o,e,e+1)}return a}gradeRoad(e){let t=this.field.n*this.field.n;this.gradeScratch??={best:new Float32Array(t).fill(1e9),rh:new Float32Array(t)},this.relief.gradeRoad(this.field,e,this.gradeScratch)}get road(){return this.roads[0].pts}roadDist(e,t){return this.roadIndex.dist(e,t)}groundAt(e,t,n=1/0,r=!1){let i=this.terrain.height(e,t);for(let a of this.relief.overlays){if(e<a.x0||e>a.x1||t<a.z0||t>a.z1||r&&a.kind!==`bridge`)continue;let o=a.at(e,t);!(o>i)||n<o-a.thick||(i=o)}return i}normalAt(e,t,n,r){let i=.6,a=this.groundAt(e+i,t,n)-this.groundAt(e-i,t,n),o=this.groundAt(e,t+i,n)-this.groundAt(e,t-i,n);return r.set(-a,2*i,-o).normalize()}placeItems(e,t){let n=[];for(let r of t.shuffle(this.relief.lookouts).slice(0,2)){let t=e.place(1.5,{avoidRoad:!1,near:{x:r.x,z:r.z,radius:3},tries:12});t&&(n.push(t),e.occupy(t.x,t.z,3.2))}for(;n.length<10;){let t=n.length,r=null,i=-1;for(let a=0;a<40;a++){let a=e.place(1.5,{avoidRoad:!1,maxR:this.R-5,nearRoad:t%2==0?2:void 0,tries:5});if(!a)continue;let o=Math.hypot(a.x-this.spawn.x,a.z-this.spawn.z)*.6;for(let e of n)o=Math.min(o,Math.hypot(a.x-e.x,a.z-e.z));o>i&&(i=o,r=a)}if(!r)break;n.push(r),e.occupy(r.x,r.z,3.2)}this.itemSpots=n,this.itemRng=pp(t.int(1e9))}finishItems(){for(let e of this.itemSpots){let t=new $f(this.theme.item,e.x,e.z,this.groundAt(e.x,e.z),this.theme.beam,this.itemRng);this.items.push(t),this.group.add(t.root)}}buildGround(e){let t=e.range(0,100),n=e.range(0,100),r=this.theme.relief,i=this.relief,a=new W(r?.cliff??8947848),o=new W(r?.bed??8947848),s=r?.peak===void 0?null:new W(r.peak),c=Bf(this.field,this.R+110,this.baseHeight,(e,c,l,u,d)=>{if(this.theme.paintGround(e,c,l,ip(e,c,t),ip(e*2.7,c*2.7,n),d),!r)return;if(s){let t=i.peak(e,c);t>0&&d.lerp(s,t)}let f=i.bedness(e,c,l);f>0&&d.lerp(o,f),u>.75&&d.lerp(a,np(.75,1.5,u)*.9)});this.group.add(c)}buildRoadMesh(){let{color:e,edge:t}=this.theme.road,n=(e,t,n,r)=>{let i=Zd(this.roads.map(n=>this.ribbon(n,e,t))),a=X(n).clone();a.polygonOffset=!0,a.polygonOffsetFactor=r,a.polygonOffsetUnits=r*2;let o=new G(i,a);return o.receiveShadow=!0,o};this.group.add(n(this.roadHalf+.45,.05,t,-1)),this.group.add(n(this.roadHalf,.09,e,-2))}ribbon(e,t,n){let r=e.pts,i=r.length,a=[-1,-.5,0,.5,1],o=new Float32Array(i*a.length*3),s=[];for(let s=0;s<i;s++){let c=e.closed?r[(s-1+i)%i]:r[Math.max(0,s-1)],l=e.closed?r[(s+1)%i]:r[Math.min(i-1,s+1)],u=l.x-c.x,d=l.y-c.y,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=r[s];a.forEach((e,r)=>{let i=p.x-d*t*e,c=p.y+u*t*e,l=(s*a.length+r)*3;o[l]=i,o[l+1]=this.groundAt(i,c,1/0,!0)+n,o[l+2]=c})}let c=a.length;for(let t=0;t<(e.closed?i:i-1);t++){let e=(t+1)%i;for(let n=0;n<c-1;n++){let r=t*c+n,i=e*c+n;s.push(r,r+1,i,r+1,i+1,i)}}let l=new Wr;return l.setAttribute(`position`,new kr(o,3)),l.setIndex(s),l.computeVertexNormals(),l}static CELL=8;indexColliders(){let t=e.CELL;for(let e of this.colliders){let n=(e.kind===`circle`?e.r:Math.hypot(e.hw,e.hd))+3;for(let r=Math.floor((e.x-n)/t);r<=Math.floor((e.x+n)/t);r++)for(let i=Math.floor((e.z-n)/t);i<=Math.floor((e.z+n)/t);i++){let t=Cp(r,i),n=this.colGrid.get(t);n||this.colGrid.set(t,n=[]),n.push(e)}}}collidersNear(t,n){return this.colGrid.get(Cp(Math.floor(t/e.CELL),Math.floor(n/e.CELL)))??Dp}surfaceAt(e,t,n=this.terrain.height(e,t)){for(let n of this.waters)if((e-n.x)**2+(t-n.z)**2<n.r*n.r)return n.kind;return this.relief.riverAt(e,t,n)||(this.theme.waterLevel!==void 0&&n<this.theme.waterLevel+.4&&this.terrain.height(e,t)<this.theme.waterLevel+.05?`splash`:`ground`)}update(e,t,n,r,i){for(let t of this.wobbles)t.update(e);let a=i??n?.pos;if(a)for(let e of this.chunks){let t=Math.hypot(e.x-a.x,e.z-a.z)-e.r<e.range;if(e.meshes[0].visible!==t)for(let n of e.meshes)n.visible=t}for(let i of this.actors){let o=i,s=o.cullable?o.root:null;if(s&&a){let e=(s.position.x-a.x)**2+(s.position.z-a.z)**2<9025;if(s.visible=e,!e)continue}i.update(e,t,this,n,r)}}dispose(){this.group.removeFromParent(),Jd(this.group)}},Dp=[],Op=new B(0,1,0),kp=new B(0,0,1),Ap=[16739211,16765786,7328767,9363578,12884991],jp=8016434,Mp=24,Np=class{def;model;root;pos=new B;vel=new B;radius;heading=0;speed=0;steerVis=0;roll=0;pitch=0;lastSpeed=0;squash=0;squashV=0;hop=0;hopV=0;airY=0;lastGround=NaN;spin=0;wobX=0;wobZ=0;wobVX=0;wobVZ=0;bumpCooldown=0;dustT=0;smokeT=0;splashCooldown=0;q=new Gt;qYaw=new Gt;n=new B;grad=new z;n2=new z;tmp=new B;look=new B;coat=0;coatMelts=!1;coatMat=new xs({color:jp});spots=[];squelchCooldown=0;washT=0;showerT=0;constructor(e){this.def=e,this.radius=e.radius??1.15,this.model=e.build(),this.root=this.model.root,this.makeSpots();let t=new Set(this.spots.map(e=>e.mesh));this.model.wobbly&&t.add(this.model.wobbly),hf(this.model.body,t)}makeSpots(){let e=this.model.body;this.root.updateMatrixWorld(!0);let t=new dr().setFromObject(e),n=t.getCenter(new B),r=t.getSize(new B).length(),i=[];e.traverse(e=>{e.isMesh&&i.push(e)});let a=new Ec,o=new J(1,10,6),s=new B;for(let t=0;this.spots.length<Mp&&t<200;t++){s.set(Math.random()*2-1,Math.random()*1.1-.15,Math.random()*2-1).normalize(),a.set(n.clone().addScaledVector(s,r),s.clone().negate());let t=a.intersectObjects(i,!1)[0];if(!t?.face||t.point.y<.4)continue;let c=t.face.normal.clone().transformDirection(t.object.matrixWorld),l=new G(o,this.coatMat);l.position.copy(e.worldToLocal(t.point.clone())),l.quaternion.setFromUnitVectors(kp,c);let u=.13+Math.random()*.17;l.scale.set(u,u*(.7+Math.random()*.3),u*.3),l.visible=!1,e.add(l),this.spots.push({mesh:l,at:(this.spots.length+Math.random())/Mp})}}wash(){this.showerT=.25}splatter(e,t,n=!1){this.coatMat.color.setHex(e),this.coatMelts=n,this.coat=Math.min(1,this.coat+t)}updateCoat(e,t,n,r){let i=Math.abs(this.speed)>.6;if(this.squelchCooldown-=e,t===`mud`&&i&&(this.splatter(r,e*.9),this.squelchCooldown<=0&&(n.sound.squelch(),this.squelchCooldown=.7)),this.showerT-=e,(t===`splash`||this.showerT>0)&&this.coat>0){let t=this.coat;if(this.coat=Math.max(0,this.coat-e*(this.showerT>0?1.2:.55)),this.washT+=e,this.washT>.12){this.washT=0;let e=this.pos.clone();e.y+=1.2+Math.random(),n.effects.puff(e,16777215,.25,new B((Math.random()-.5)*2,2.5,(Math.random()-.5)*2))}if(t>0&&this.coat===0){n.sound.clean();let e=this.pos.clone();e.y+=1.6,n.effects.burst(e,[16777215,9430015,16765786],18,4)}}else this.coatMelts&&this.coat>0&&(this.coat=Math.max(0,this.coat-e*.03));for(let e of this.spots)e.mesh.visible=this.coat>e.at}place(e,t,n,r){this.pos.set(e,r.groundAt(e,t),t),this.airY=this.pos.y,this.hop=this.hopV=0,this.lastGround=NaN,this.vel.set(0,0,0),this.heading=n,this.speed=0,r.normalAt(e,t,this.pos.y+.5,this.n),this.root.quaternion.setFromUnitVectors(Op,this.n).multiply(this.qYaw.setFromAxisAngle(Op,n)),this.root.position.copy(this.pos)}get forward(){return this.tmp.set(Math.sin(this.heading),0,Math.cos(this.heading))}honk(e){e.sound.honk(this.def.honk),this.kickSquash(-5);for(let t=0;t<3;t++){let n=this.pos.clone();n.y+=3+t*.3,e.effects.note(n,Ap[Math.random()*Ap.length|0])}}celebrate(){this.hopV=Math.max(this.hopV,0)+7,this.spin=Math.PI*2}bounce(e){this.hopV=Math.max(this.hopV,e),this.kickSquash(6)}get lookAt(){return this.look.set(this.pos.x,this.pos.y+this.hop*.55,this.pos.z)}kickSquash(e){this.squashV+=e}update(e,t,n,r,i){let a=this.def,o=this.hop<.35?r.surfaceAt(this.pos.x,this.pos.z,this.airY):`ground`,s=a.maxSpeed*(o===`splash`?.7:o===`mud`?.75:1),c=Math.max(-.5,Math.min(1,n.throttle)),l=c*s;Math.abs(c)>.01?this.speed+=(l-this.speed)*(1-Math.exp(-a.accel*e)):this.speed*=Math.exp(-(o===`ice`?.4:1.8)*e),Math.abs(this.speed)<.03&&Math.abs(c)<.01&&(this.speed=0);let u=(r.theme.gravity??22)*(a.gravity??1);if(this.hop<.2&&(Math.abs(c)>.01||Math.abs(this.speed)>.5)){let t=this.forward,n=-(this.n.x*t.x+this.n.z*t.z)/Math.max(.2,this.n.y);this.speed-=u*.25*(n/Math.sqrt(1+n*n))*e}let d=Math.max(-1,Math.min(1,n.steer)),f=Math.max(Math.abs(this.speed),Math.abs(c)*2.4),p=this.speed===0?Math.sign(c)||1:Math.sign(this.speed),m=Math.min(1,f/3)*p;this.heading+=d*a.turn*e*m,this.steerVis+=(d-this.steerVis)*(1-Math.exp(-10*e));let h=o===`ice`?1.1:12,g=this.forward,_=1-Math.exp(-h*e);this.vel.x+=(g.x*this.speed-this.vel.x)*_,this.vel.z+=(g.z*this.speed-this.vel.z)*_;let v=this.pos.x,y=this.pos.z;this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.bumpCooldown-=e;for(let t of r.collidersNear(this.pos.x,this.pos.z)){if(t.y0!==void 0&&(this.airY<t.y0||this.airY>t.y1))continue;let n=bp(this.pos.x,this.pos.z,this.radius,t);if(!n)continue;this.pos.x+=n.nx*n.depth,this.pos.z+=n.nz*n.depth;let a=this.vel.x*n.nx+this.vel.z*n.nz;if(a<0&&(this.vel.x-=n.nx*a*1.35,this.vel.z-=n.nz*a*1.35,this.speed=this.vel.x*g.x+this.vel.z*g.z,this.slide(-n.nz,n.nx,e),-a>2.5&&this.bumpCooldown<=0)){this.bumpCooldown=.4,i.sound.bump(),this.kickSquash(Math.min(8,-a*.9)),n.collider.wobble?.kick(-n.nx,-n.nz,Math.min(3,-a*.35));let e=this.pos.clone().addScaledVector(this.n.set(-n.nx,0,-n.nz),this.radius);e.y+=1;for(let t=0;t<6;t++)i.effects.puff(e,r.theme.dust,.3)}}let b=Math.hypot(this.pos.x,this.pos.z),x=r.R-this.radius;if(b>x){let t=this.pos.x/b,n=this.pos.z/b;this.pos.x=t*x,this.pos.z=n*x;let r=this.vel.x*t+this.vel.z*n;r>0&&(this.vel.x-=t*r,this.vel.z-=n*r),this.speed>0&&g.x*t+g.z*n>.2&&this.slide(-n,t,e)}let S=r.groundAt(this.pos.x,this.pos.z,this.airY+.5);if(S>this.airY+.02&&this.cliffAt(r,this.pos.x,this.pos.z,this.grad)){let t=-this.grad.x,n=-this.grad.y,a=this.pos.x-v,o=this.pos.z-y,s=Math.max(0,-(a*t+o*n));this.pos.x=v+a+t*s,this.pos.z=y+o+n*s,S=r.groundAt(this.pos.x,this.pos.z,this.airY+.5),S>this.airY+.02&&this.cliffAt(r,this.pos.x,this.pos.z,this.n2)&&(this.pos.x=v,this.pos.z=y,S=r.groundAt(v,y,this.airY+.5));let c=this.vel.x*t+this.vel.z*n;c<0&&(this.vel.x-=t*c*1.2,this.vel.z-=n*c*1.2,this.speed=this.vel.x*g.x+this.vel.z*g.z,this.slide(-n,t,e),-c>3&&this.bumpCooldown<=0&&(this.bumpCooldown=.4,i.sound.bump(),this.kickSquash(Math.min(8,-c*.8))))}let C=Number.isNaN(this.lastGround)?0:Math.max(-14,Math.min(7,(S-this.lastGround)/Math.max(e,.001)));if(this.lastGround=S,this.pos.y=S,r.normalAt(this.pos.x,this.pos.z,this.airY+.5,this.n),this.spin=Math.max(0,this.spin-e*9),this.q.setFromUnitVectors(Op,this.n).multiply(this.qYaw.setFromAxisAngle(Op,this.heading+this.spin)),this.root.quaternion.slerp(this.q,1-Math.exp(-10*e)),this.hopV-=u*e,this.airY+=this.hopV*e,this.airY<=S){let e=this.hopV-C;if(e<-4&&this.kickSquash(Math.min(9,-e*.6)),e<-6){let e=this.pos.clone();e.y+=.3;for(let t=0;t<8;t++){let n=t/8*Math.PI*2;i.effects.puff(e,r.theme.dust,.3,new B(Math.cos(n)*3,.8,Math.sin(n)*3))}this.bumpCooldown<=0&&(i.sound.boing(.7),this.bumpCooldown=.3)}this.airY=S,this.hopV=C}this.hop=this.airY-S,this.root.position.set(this.pos.x,this.airY,this.pos.z),this.animate(e,t,s),this.updateCoat(e,o,i,r.theme.mudColor??8016434),this.emit(e,r,i,o)}cliffAt(e,t,n,r){let i=this.airY+.5,a=.35,o=e.groundAt(t+a,n,i)-e.groundAt(t-a,n,i),s=e.groundAt(t,n+a,i)-e.groundAt(t,n-a,i),c=Math.hypot(o,s);return r.set(o/(c||1),s/(c||1)),c/(2*a)>1.6}slide(e,t,n){let r=Math.sin(this.heading),i=Math.cos(this.heading),a=e*r+t*i>=0?1:-1,o=Math.atan2(e*a,t*a)-this.heading;o=Math.atan2(Math.sin(o),Math.cos(o)),this.heading+=o*Math.min(1,n*3)}animate(e,t,n){let r=this.model,i=Math.abs(this.speed)/n,a=(this.speed-this.lastSpeed)/Math.max(e,.001);this.lastSpeed=this.speed,this.roll+=(this.steerVis*i*.14-this.roll)*(1-Math.exp(-8*e)),this.pitch+=(-Math.max(-6,Math.min(6,a))*.012-this.pitch)*(1-Math.exp(-6*e)),r.body.rotation.z=this.roll,r.body.rotation.x=this.pitch,this.squashV+=(-120*this.squash-9*this.squashV)*e,this.squash+=this.squashV*e;let o=i<.05?Math.sin(t*3.2)*.015:Math.sin(t*18)*.008*i,s=Math.max(-.25,Math.min(.25,this.squash*.05))+o;r.body.scale.set(1+s*.5,1-s,1+s*.5),r.tick?.(e,t,i);for(let t of r.wheels)t.spin.rotation.x+=this.speed*e/t.radius,t.front&&(t.pivot.rotation.y=this.steerVis*.45);if(r.wobbly){let t=Math.max(-8,Math.min(8,a))*.6,n=-this.steerVis*i*6;this.wobVX+=(-90*this.wobX-5*this.wobVX-t)*e,this.wobVZ+=(-90*this.wobZ-5*this.wobVZ+n-this.squashV*.2)*e,this.wobX+=this.wobVX*e,this.wobZ+=this.wobVZ*e,r.wobbly.rotation.x=Math.max(-.5,Math.min(.5,this.wobX)),r.wobbly.rotation.z=Math.max(-.5,Math.min(.5,this.wobZ))}}emit(e,t,n,r){let i=Math.abs(this.speed);this.splashCooldown-=e,this.dustT+=e;let a=this.tmp.set(-Math.sin(this.heading),0,-Math.cos(this.heading));if(i>2.5&&this.hop<.3&&this.dustT>(r===`splash`||r===`mud`?.04:.09)){this.dustT=0;let e=Math.random()<.5?-1:1,o=this.pos.clone().addScaledVector(a,1.3);if(o.x+=Math.cos(this.heading)*e*.9,o.z-=Math.sin(this.heading)*e*.9,o.y+=.3,r===`splash`){let e=new B((Math.random()-.5)*3,3+Math.random()*2,(Math.random()-.5)*3);n.effects.puff(o,Math.random()<.5?16777215:12577535,.32,e),this.splashCooldown<=0&&(n.sound.splash(),this.splashCooldown=.9)}else if(r===`mud`){let e=new B((Math.random()-.5)*3,2.5+Math.random()*2,(Math.random()-.5)*3),r=t.theme.mudColor??8016434;n.effects.puff(o,Math.random()<.6?r:new W(r).multiplyScalar(.75),.28,e)}else r===`ice`?Math.random()<.4&&n.effects.puff(o,15398655,.2):n.effects.puff(o,t.theme.dust,.2+i/this.def.maxSpeed*.12)}let o=this.model.exhaust;if(o&&this.model.puffs===`bubbles`){if(this.smokeT+=e,this.smokeT>.32-Math.min(.24,i*.025)){this.smokeT=0,this.model.body.updateMatrixWorld();let e=this.model.body.localToWorld(o.clone()),t=(Math.random()-.5)*2.4;n.effects.bubble(e,new B(this.vel.x*.8+Math.cos(this.heading)*t,.5+Math.random()*.5,this.vel.z*.8-Math.sin(this.heading)*t))}}else if(o&&(this.smokeT+=e,this.smokeT>.45-Math.min(.3,i*.03))){this.smokeT=0,this.model.body.updateMatrixWorld();let e=this.model.body.localToWorld(o.clone());n.effects.puff(e,14869226,.28,new B(a.x*.8,1.4,a.z*.8))}}},Pp=class{max;mesh;parts=[];m=new H;q=new Gt;s=new B;constructor(e,t,n,r=!1){this.max=n,this.mesh=new Ji(e,t,n),this.mesh.instanceMatrix.setUsage(at),this.mesh.setColorAt(0,new W),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=r}spawn(e,t){this.parts.length>=this.max&&this.parts.shift();let n=t.spin??0;this.parts.push({pos:e.clone(),vel:t.vel?t.vel.clone():new B,rot:new wn(Math.random()*6,Math.random()*6,Math.random()*6),spin:new B((Math.random()-.5)*n,(Math.random()-.5)*n,(Math.random()-.5)*n),color:new W(t.color??16777215),life:0,maxLife:t.life??1,size:t.size??.4,gravity:t.gravity??0,drag:t.drag??1,curve:t.curve??`puff`})}update(e){let t=0;for(let t=this.parts.length-1;t>=0;t--){let n=this.parts[t];n.life+=e,n.life>=n.maxLife&&this.parts.splice(t,1)}for(let n of this.parts){n.vel.y-=n.gravity*e,n.vel.multiplyScalar(Math.exp(-n.drag*e)),n.pos.addScaledVector(n.vel,e),n.rot.x+=n.spin.x*e,n.rot.y+=n.spin.y*e,n.rot.z+=n.spin.z*e;let r=n.life/n.maxLife,i;i=n.curve===`puff`?Math.sin(Math.min(1,r*1.15)*Math.PI)*(1+r*.6):n.curve===`pop`?r<.15?r/.15:1-(r-.15)/.85:n.curve===`bubble`?r<.1?r/.1:1+Math.max(0,r-.9)*4:r>.8?(1-r)/.2:1,this.s.setScalar(Math.max(.001,n.size*i)),this.q.setFromEuler(n.rot),this.m.compose(n.pos,this.q,this.s),this.mesh.setMatrixAt(t,this.m),this.mesh.setColorAt(t,n.color),t++}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.parts.length=0,this.mesh.count=0}};function Fp(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.strokeStyle=`#ffffff`,t.lineWidth=6,t.beginPath(),t.ellipse(22,46,11,8,-.4,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(31,44),t.lineTo(31,10),t.quadraticCurveTo(44,14,50,26),t.stroke();let n=new ka(e);return n.colorSpace=$e,n}var Ip=class{group=new U;puffs;sparkles;confetti;bubbles;notes=[];noteTex=Fp();tmp=new B;constructor(){this.puffs=new Pp(new ns(1,1),new xs,260);let e=new rs(1,0);e.scale(.6,1,.6),this.sparkles=new Pp(e,new Ti({toneMapped:!1}),220),this.confetti=new Pp(new is(1,.6),new Ti({side:2}),320),this.bubbles=new Pp(new J(1,16,12),new bs({transparent:!0,opacity:.42,shininess:140,specular:16777215,depthWrite:!1}),120),this.bubbles.mesh.renderOrder=3,this.group.add(this.puffs.mesh,this.sparkles.mesh,this.confetti.mesh,this.bubbles.mesh)}puff(e,t,n=.35,r){this.puffs.spawn(e,{color:t,size:n*(.8+Math.random()*.5),life:.7+Math.random()*.4,vel:r??new B((Math.random()-.5)*.8,.8+Math.random()*.6,(Math.random()-.5)*.8),drag:2,spin:2})}bubble(e,t){let n=[14218495,16769268,16774856,14745576];this.bubbles.spawn(e,{color:n[Math.random()*n.length|0],vel:t,size:.18+Math.random()*.22,life:1.2+Math.random()*1.1,gravity:-.4,drag:.7,curve:`bubble`})}drop(e,t,n=12578815){this.puffs.spawn(e,{color:n,vel:t,size:.16+Math.random()*.1,life:1.1+Math.random()*.3,gravity:12,drag:.15,curve:`flat`})}burst(e,t,n=18,r=5){for(let i=0;i<n;i++){let a=i/n*Math.PI*2,o=2+Math.random()*4;this.sparkles.spawn(e,{color:t[i%t.length],vel:this.tmp.set(Math.cos(a)*r*(.6+Math.random()*.6),o,Math.sin(a)*r*(.6+Math.random()*.6)),life:.7+Math.random()*.4,size:.22+Math.random()*.12,gravity:7,drag:1.4,spin:10,curve:`pop`})}}confettiBurst(e,t=120){let n=[16739211,16765786,7328767,9363578,12884991,16777215,16751194];for(let r=0;r<t;r++){let t=Math.random()*Math.PI*2,i=2+Math.random()*6;this.confetti.spawn(e,{color:n[r%n.length],vel:this.tmp.set(Math.cos(t)*i,7+Math.random()*8,Math.sin(t)*i),life:2.5+Math.random()*1.5,size:.32+Math.random()*.15,gravity:6,drag:1.3,spin:12,curve:`flat`})}}note(e,t){let n=new hi(new ti({map:this.noteTex,color:t,transparent:!0,depthWrite:!1}));n.position.copy(e),n.scale.setScalar(.9),this.group.add(n),this.notes.push({sprite:n,vel:new B((Math.random()-.5)*2,2.6,(Math.random()-.5)*2),life:0})}update(e){this.puffs.update(e),this.sparkles.update(e),this.confetti.update(e),this.bubbles.update(e);for(let t=this.notes.length-1;t>=0;t--){let n=this.notes[t];n.life+=e,n.sprite.position.addScaledVector(n.vel,e),n.sprite.position.x+=Math.sin(n.life*8)*e*.8;let r=n.sprite.material;r.opacity=n.life<.15?n.life/.15:Math.max(0,1-(n.life-.6)/.6),n.sprite.scale.setScalar(.6+Math.min(1,n.life*4)*.5),n.life>1.2&&(this.group.remove(n.sprite),r.dispose(),this.notes.splice(t,1))}}clear(){this.puffs.clear(),this.sparkles.clear(),this.confetti.clear(),this.bubbles.clear();for(let e of this.notes)this.group.remove(e.sprite),e.sprite.material.dispose();this.notes.length=0}},Lp=(e,t)=>1-Math.exp(-e*t),Rp=(e,t,n)=>Math.max(t,Math.min(n,e)),zp=2.5,Bp=class{yaw=0;userYaw=0;tilt=0;zoom=0;idle=99;pos=new B;look=new B;want=new B;lead=new B;ready=!1;snap(){this.ready=!1,this.userYaw=this.tilt=this.zoom=0,this.idle=99}nudge(e){this.userYaw+=e.yaw,this.tilt=Rp(this.tilt+e.tilt,-1,1),this.zoom=Rp(this.zoom+e.zoom,-.6,.7),(e.active||e.yaw||e.tilt||e.zoom)&&(this.idle=0)}shape(){let e=Math.exp(this.zoom);return{h:(1+.75*this.tilt)*e,d:(1-.4*this.tilt)*e}}follow(e,t,n,r,i,a){let o=t.aspect<.8;if(this.idle+=e,this.idle>zp){let t=Lp(1.4,e);this.userYaw=Math.atan2(Math.sin(this.userYaw),Math.cos(this.userYaw))*(1-t),this.tilt*=1-t,this.zoom*=1-t}let s=this.shape(),c=((o?13.5:11.5)+Math.abs(i)*.18)*s.d,l=(o?10.5:7.4)*s.h;this.ready||(this.yaw=r);let u=r-this.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw+=u*Lp(2.2,e);let d=this.yaw+this.userYaw;this.want.set(n.x-Math.sin(d)*c,n.y+l,n.z-Math.cos(d)*c),this.want.y=Math.max(this.want.y,a.height(this.want.x,this.want.z)+2.5);for(let e of[.3,.55,.8]){let t=a.height(n.x+(this.want.x-n.x)*e,n.z+(this.want.z-n.z)*e)+1.2;t>n.y&&(this.want.y=Math.max(this.want.y,n.y+(t-n.y)/e))}let f=o?4:3,p=n.x+Math.sin(d)*f,m=n.z+Math.cos(d)*f;this.ready||=(this.pos.copy(this.want),this.look.set(p,n.y+1,m),!0),this.pos.lerp(this.want,Lp(6,e)),this.look.x+=(p-this.look.x)*Lp(8,e),this.look.y+=(n.y+1-this.look.y)*Lp(8,e),this.look.z+=(m-this.look.z)*Lp(8,e),t.position.copy(this.pos),t.lookAt(this.look)}overhead(e,t,n,r,i,a){let o=t.aspect<.8,s=this.shape(),c=(o?27:19)*s.h,l=(o?10.5:9.5)*s.d;this.ready||(this.yaw=r,this.lead.set(0,0,0)),this.yaw+=this.userYaw,this.userYaw=0;let u=Math.min(4.5,Math.abs(i)*.35)*Math.sign(i);this.lead.x+=(Math.sin(r)*u-this.lead.x)*Lp(1.6,e),this.lead.z+=(Math.cos(r)*u-this.lead.z)*Lp(1.6,e);let d=n.x+this.lead.x,f=n.z+this.lead.z;this.want.set(d-Math.sin(this.yaw)*l,n.y+c,f-Math.cos(this.yaw)*l),this.want.y=Math.max(this.want.y,a.height(this.want.x,this.want.z)+2.5);for(let e of[.3,.55,.8]){let t=a.height(n.x+(this.want.x-n.x)*e,n.z+(this.want.z-n.z)*e)+1.2;t>n.y&&(this.want.y=Math.max(this.want.y,n.y+(t-n.y)/e))}this.ready||=(this.pos.copy(this.want),this.look.set(d,n.y+.5,f),!0),this.pos.lerp(this.want,Lp(5,e)),this.look.x+=(d-this.look.x)*Lp(8,e),this.look.y+=(n.y+.5-this.look.y)*Lp(8,e),this.look.z+=(f-this.look.z)*Lp(8,e),t.position.copy(this.pos),t.lookAt(this.look)}orbit(e,t,n,r,i,a){this.yaw+=a*e,this.want.set(n.x-Math.sin(this.yaw)*r,n.y+i,n.z-Math.cos(this.yaw)*r),this.ready||=(this.pos.copy(this.want),this.look.copy(n),!0),this.pos.lerp(this.want,Lp(3,e)),this.look.lerp(n,Lp(3,e)),t.position.copy(this.pos),t.lookAt(this.look)}};function Vp(e,t){let n=new U;if(e===`snow`){let e=Q(new ns(t,3),X(16251903));return n.add(e),n}let r=e===`beach`?[16739179,16777215,5949690,16777215,16765773,16777215]:[16740193,16765773,16740193,16765773,16740193,16765773],i=r.length;return r.forEach((e,r)=>{n.add(Q(new J(t,6,14,r/i*Math.PI*2,Math.PI*2/i),Z(e)))}),n.add(Q(new J(t*.22,10,6),Z(16777215),[0,t*.96,0])),n}var Hp=class{kind;x;z;r;root=new U;cullable=!0;spinner;vx=0;vz=0;vy=0;y=0;hitCooldown=0;q=new Gt;axis=new B;constructor(e,t,n,r=e===`snow`?1.1:.9){this.kind=e,this.x=t,this.z=n,this.r=r,this.spinner=Vp(e,this.r),this.spinner.position.y=this.r,this.root.add(this.spinner)}update(e,t,n,r,i){if(this.hitCooldown-=e,r){let e=this.x-r.pos.x,t=this.z-r.pos.z,n=Math.hypot(e,t),a=this.r+r.radius;if(n<a&&n>.001){let o=e/n,s=t/n;this.x+=o*(a-n),this.z+=s*(a-n);let c=Math.max(3,(r.vel.x*o+r.vel.z*s)*1.6),l=this.vx*o+this.vz*s;l<c&&(this.vx+=o*(c-l),this.vz+=s*(c-l),this.hitCooldown<=0&&(this.vy=this.kind===`snow`?2:4.5,i.sound.boing(this.kind===`snow`?.7:1),this.hitCooldown=.4))}}if(this.y===0){let t=n.terrain.height,r=t(this.x+.5,this.z)-t(this.x-.5,this.z),i=t(this.x,this.z+.5)-t(this.x,this.z-.5);Math.hypot(r,i)>.04&&(this.vx-=r*7*e,this.vz-=i*7*e)}let a=this.kind===`snow`?1.1:.55,o=Math.exp(-a*e);this.vx*=o,this.vz*=o,this.x+=this.vx*e,this.z+=this.vz*e;for(let e of n.collidersNear(this.x,this.z)){let t=bp(this.x,this.z,this.r,e);if(!t)continue;this.x+=t.nx*t.depth,this.z+=t.nz*t.depth;let n=this.vx*t.nx+this.vz*t.nz;n<0&&(this.vx-=t.nx*n*1.7,this.vz-=t.nz*n*1.7,t.collider.wobble?.kick(-t.nx,-t.nz,Math.min(2,-n*.3)))}let s=Math.hypot(this.x,this.z),c=n.R-this.r;if(s>c){let e=this.x/s,t=this.z/s;this.x=e*c,this.z=t*c;let n=this.vx*e+this.vz*t;n>0&&(this.vx-=e*n*1.7,this.vz-=t*n*1.7)}this.vy-=18*e,this.y+=this.vy*e,this.y<0&&(this.y=0,this.vy=this.vy<-2?-this.vy*.45:0);let l=Math.hypot(this.vx,this.vz);l>.01&&(this.axis.set(this.vz,0,-this.vx).normalize(),this.q.setFromAxisAngle(this.axis,l*e/this.r),this.spinner.quaternion.premultiply(this.q)),this.root.position.set(this.x,n.terrain.height(this.x,this.z)+this.y,this.z)}},Up={cow:`moo`,sheep:`baa`,crab:`click`,penguin:`squeak`,pig:`oink`,chicken:`cluck`,bunny:`squeak`,gingerbread:`giggle`,jellybear:`wobble`,alien:`blip`,hippo:`grunt`},Wp={cow:[.9,3.2],sheep:[1,3.6],crab:[1.4,4.5],penguin:[.8,4.4],pig:[.8,3.4],chicken:[1.2,4.8],bunny:[1.4,5.2],gingerbread:[1.1,4.4],jellybear:[1,3.8],alien:[1.2,4.6],hippo:[.6,2.6]},Gp={cow:1,sheep:.7,crab:.6,penguin:.7,pig:.75,chicken:.45,bunny:.45,gingerbread:.5,jellybear:.55,alien:.5,hippo:1.2},Kp=new Set([`bunny`,`jellybear`,`alien`]);function qp(e,t,n,r,i){for(let a of[-1,1])e.add(Q(new J(t,10,8),Z(2763322),[a*n,r,i],{cast:!1})),e.add(Q(new J(t*.35,6,4),new Ti({color:16777215}),[a*n+t*.3,r+t*.35,i+t*.75],{cast:!1}))}function Jp(e,t,n,r,i,a=.11){let o=[];for(let s of[-1,1])for(let c of[-1,1]){let l=Q(new q(a,a,n,6).translate(0,-n/2,0),X(t),[s*r,n,c*i]);e.add(l),o.push(l)}return o}function Yp(e){let t=new U;t.add(Q(new Wd(1,.85,1.6,3,.3),Z(16777215),[0,1.05,0]));for(let n=0;n<4;n++){let n=Q(new J(e.range(.18,.3),10,8),X(3816004),[e.pick([-.5,.5]),1.05+e.range(-.2,.25),e.range(-.6,.5)],{cast:!1});n.scale.x=.25,t.add(n)}let n=new U;n.position.set(0,1.35,.95),n.add(Q(new Wd(.7,.62,.6,3,.22),Z(16777215))),n.add(Q(new Wd(.62,.32,.25,3,.12),Z(16757697),[0,-.16,.33]));for(let e of[-1,1]){n.add(Q(new Fa(.07,.25,6),X(16773320),[e*.22,.4,0]));let t=Q(new J(.14,8,6),Z(16777215),[e*.42,.12,-.05]);t.scale.set(1.4,.6,.8),n.add(t)}return qp(n,.07,.17,.08,.3),t.add(n),{g:t,legs:Jp(t,15789284,.65,.32,.55,.12)}}function Xp(e){let t=new U,n=X(16644335,!0);for(let r=0;r<7;r++)t.add(Q(new ns(e.range(.35,.45),1),n,[e.range(-.3,.3),.95+e.range(-.1,.2),e.range(-.45,.45)]));let r=new U;r.position.set(0,1.1,.65);let i=Q(new J(.28,12,10),Z(4866120));i.scale.set(.9,1,1.1),r.add(i),r.add(Q(new ns(.2,1),n,[0,.24,-.05]));for(let e of[-1,1]){let t=Q(new J(.1,8,6),Z(4866120),[e*.3,.05,-.05]);t.scale.set(1.6,.6,.8),r.add(t)}for(let e of[-1,1])r.add(Q(new J(.075,8,6),new Ti({color:16777215}),[e*.12,.06,.25],{cast:!1}));for(let e of[-1,1])r.add(Q(new J(.04,6,4),Z(1710626),[e*.12,.06,.31],{cast:!1}));return t.add(r),{g:t,legs:Jp(t,4866120,.55,.22,.32,.08)}}function Zp(){let e=new U,t=Z(16738893),n=Q(new J(.5,16,10),t,[0,.45,0]);n.scale.set(1.25,.6,.9),e.add(n);for(let n of[-1,1]){e.add(Q(new q(.04,.04,.35,5),t,[n*.15,.78,.25])),e.add(Q(new J(.1,10,8),Z(16777215),[n*.15,.98,.25])),e.add(Q(new J(.05,6,4),Z(1710626),[n*.15,.99,.33],{cast:!1}));let r=Q(new J(.2,10,8),t,[n*.7,.55,.35]);r.scale.set(1,.7,1.2),e.add(r)}let r=[];for(let n of[-1,1])for(let i=0;i<3;i++){let a=Q(new q(.035,.035,.5,4).translate(0,-.25,0),t,[n*.5,.42,-.2+i*.2]);a.rotation.z=n*.7,e.add(a),r.push(a)}return{g:e,legs:r}}function Qp(){let e=new U,t=Q(new Na(.42,.55,6,14),Z(3093574),[0,.85,0]);e.add(t);let n=Q(new J(.36,14,10),Z(16777215),[0,.75,.14]);n.scale.set(.95,1.4,.8),e.add(n);let r=Q(new Fa(.09,.25,8),Z(16753981),[0,1.18,.44]);r.rotation.x=Math.PI/2,e.add(r),qp(e,.06,.14,1.3,.36);let i=[];for(let t of[-1,1]){let n=Q(new J(.22,8,6).translate(0,-.2,0),Z(3093574),[t*.42,1,0]);n.scale.set(.3,1,.6),n.rotation.z=t*.3,e.add(n),i.push(n);let r=Q(new J(.13,8,6),Z(16753981),[t*.17,.08,.15]);r.scale.set(1,.4,1.5),e.add(r)}return{g:e,legs:i}}function $p(){let e=new U,t=Z(16757702);e.add(Q(new Wd(.9,.75,1.3,3,.32),t,[0,.8,0]));let n=new U;n.position.set(0,.95,.72),n.add(Q(new J(.38,14,10),t));let r=Q(new q(.17,.19,.14,14),Z(16748459),[0,-.06,.36]);r.rotation.x=Math.PI/2,n.add(r);for(let e of[-1,1]){n.add(Q(new J(.035,6,4),X(9063002),[e*.06,-.06,.44],{cast:!1}));let r=Q(new Fa(.12,.22,4),t,[e*.22,.32,0]);r.rotation.z=-e*.4,n.add(r)}qp(n,.05,.15,.1,.32),e.add(n);let i=Q(new cs(.08,.025,6,12,Math.PI*1.6),t,[0,.95,-.68]);return i.rotation.y=Math.PI/2,e.add(i),{g:e,legs:Jp(e,16752568,.45,.28,.42,.1)}}function em(){let e=new U,t=Z(16775920),n=Q(new J(.38,14,10),t,[0,.62,0]);n.scale.set(.85,.9,1.1),e.add(n),e.add(Q(new J(.22,12,10),t,[0,1.02,.26]));let r=Q(new Fa(.06,.16,6),Z(16757575),[0,1,.5]);r.rotation.x=Math.PI/2,e.add(r);for(let t=0;t<3;t++)e.add(Q(new J(.06,8,6),Z(16731482),[0,1.24-t*.02,.18+t*.08]));e.add(Q(new J(.05,8,6),Z(16731482),[0,.88,.44])),qp(e,.035,.1,1.07,.43);let i=Q(new Fa(.15,.3,6),t,[0,.82,-.42]);i.rotation.x=-.8,e.add(i);for(let t of[-1,1]){let n=Q(new q(.03,.03,.35,5),Z(16753981),[t*.12,.18,0]);e.add(n)}let a=[];for(let n of[-1,1]){let r=Q(new J(.22,10,8).translate(0,-.12,0),t,[n*.3,.74,-.02]);r.scale.set(.35,1,1.2),e.add(r),a.push(r)}return{g:e,legs:a}}function tm(e){let t=new U,n=Z(e.pick([16645111,15326411,14208966])),r=Q(new J(.36,14,10),n,[0,.4,-.05]);r.scale.set(.9,.95,1.15),t.add(r),t.add(Q(new J(.25,14,10),n,[0,.72,.28]));for(let e of[-1,1]){let r=Q(new Na(.07,.42,4,8),n,[e*.1,1.1,.22]);r.rotation.z=-e*.15,r.rotation.x=-.15,t.add(r),t.add(Q(new Na(.035,.3,4,6),Z(16757702),[e*.1,1.1,.27],{cast:!1}));let i=Q(new J(.1,8,6),n,[e*.16,.08,.05]);i.scale.set(.8,.5,1.6),t.add(i)}return t.add(Q(new J(.05,8,6),Z(16748459),[0,.74,.52],{cast:!1})),t.add(Q(new J(.12,10,8),Z(16777215),[0,.42,-.48])),qp(t,.04,.12,.8,.46),{g:t,legs:[]}}function nm(){let e=new U,t=X(13208139),n=Z(16777215);e.add(Q(new Wd(.62,.62,.2,3,.09),t,[0,.82,0])),e.add(Q(new q(.3,.3,.2,18).rotateX(Math.PI/2),t,[0,1.36,0]));for(let n of[-1,1]){let r=Q(new Na(.1,.32,4,8),t,[n*.42,.95,0]);r.rotation.z=n*1.1,e.add(r)}for(let t of[-1,1])e.add(Q(new J(.045,8,6),Z(3811882),[t*.1,1.42,.11],{cast:!1}));let r=Q(new cs(.1,.022,6,12,Math.PI),n,[0,1.33,.11],{cast:!1});r.rotation.z=Math.PI,e.add(r),[16734827,7328767,9363578].forEach((t,n)=>e.add(Q(new J(.055,8,6),Z(t),[0,1-n*.17,.11],{cast:!1})));for(let t of[-1,1]){let r=Q(new cs(.09,.02,4,10),n,[t*.6,1.07,0]);r.rotation.y=Math.PI/2,e.add(r)}let i=[];for(let n of[-1,1]){let r=Q(new Na(.11,.3,4,8).translate(0,-.22,0),t,[n*.17,.55,0]);e.add(r),i.push(r)}return{g:e,legs:i}}function rm(e){let t=new U,n=e.pick([16734827,8248410,16756782,16769357,11561983]),r=new bs({color:n,shininess:120,specular:16777215,emissive:n,emissiveIntensity:.18}),i=Q(new J(.4,16,12),r,[0,.5,0]);i.scale.set(1,1.1,.85),t.add(i),t.add(Q(new J(.3,16,12),r,[0,1.05,.05])),t.add(Q(new J(.13,10,8),r,[0,.98,.3]));for(let e of[-1,1])t.add(Q(new J(.11,10,8),r,[e*.22,1.3,0])),t.add(Q(new J(.13,10,8),r,[e*.38,.62,.1])),t.add(Q(new J(.15,10,8),r,[e*.2,.14,.12]));return qp(t,.04,.11,1.12,.27),{g:t,legs:[]}}function im(e){let t=new U,n=Z(e.pick([9363578,8380624,12884991])),r=Q(new J(.42,16,12),n,[0,.52,0]);r.scale.set(1,1.15,1),t.add(r),t.add(Q(new J(.2,14,10),Z(16777215),[0,.7,.3])),t.add(Q(new J(.1,10,8),Z(2763322),[0,.7,.46],{cast:!1})),t.add(Q(new J(.035,6,4),new Ti({color:16777215}),[.04,.74,.55],{cast:!1}));let i=Q(new cs(.1,.022,6,12,Math.PI),X(2763322),[0,.42,.39],{cast:!1});i.rotation.z=Math.PI,t.add(i);for(let e of[-1,1]){let r=Q(new q(.025,.025,.4,5),n,[e*.15,1.12,0]);r.rotation.z=-e*.35,t.add(r),t.add(Q(new J(.07,8,6),Z(16769357),[e*.23,1.32,0]));let i=Q(new J(.13,8,6),n,[e*.18,.07,.05]);i.scale.set(1,.5,1.4),t.add(i)}return{g:t,legs:[]}}function am(){let e=new U,t=Z(10129344);e.add(Q(new Wd(1.3,1,1.9,3,.45),t,[0,1,0]));let n=new U;n.position.set(0,1.25,1.1),n.add(Q(new Wd(1,.75,.8,3,.3),t)),n.add(Q(new Wd(1.1,.55,.5,3,.22),Z(11774422),[0,-.15,.4]));for(let e of[-1,1])n.add(Q(new J(.06,6,4),X(5917306),[e*.2,0,.66],{cast:!1})),n.add(Q(new J(.12,8,6),t,[e*.35,.42,-.15])),n.add(Q(new J(.09,8,6),Z(16751272),[e*.42,-.08,.5],{cast:!1}));qp(n,.07,.25,.3,.3),e.add(n);let r=Q(new q(.04,.06,.3,5),t,[0,1.15,-1]);return r.rotation.x=.6,e.add(r),{g:e,legs:Jp(e,9076656,.55,.42,.62,.17)}}var om=class{kind;x;z;homeR;rng;cullable=!0;root=new U;body;legs;heading;tx;tz;wait;hopY=0;hopV=0;scared=0;soundCooldown=0;walkPhase=0;slide=0;radius;constructor(e,t,n,r,i){this.kind=e,this.x=t,this.z=n,this.homeR=r,this.rng=i;let a=e===`cow`?Yp(i):e===`sheep`?Xp(i):e===`crab`?Zp():e===`pig`?$p():e===`chicken`?em():e===`bunny`?tm(i):e===`gingerbread`?nm():e===`jellybear`?rm(i):e===`alien`?im(i):e===`hippo`?am():Qp();mf(a.g,a.legs);for(let e of a.legs)e.traverse(e=>void(e.castShadow=!1));this.body=a.g,this.legs=a.legs,this.root.add(this.body),this.radius=Gp[e],this.heading=i.range(0,Math.PI*2),this.tx=t,this.tz=n,this.wait=i.range(0,3),this.homeX=t,this.homeZ=n}homeX;homeZ;pickTarget(e){for(let t=0;t<8;t++){let t=this.rng.range(0,Math.PI*2),n=this.rng.range(1,this.homeR),r=this.homeX+Math.cos(t)*n,i=this.homeZ+Math.sin(t)*n;if(!(Math.hypot(r,i)>e.R-3)&&!e.collidersNear(r,i).some(e=>bp(r,i,this.radius+.5,e))&&!(Math.abs(e.terrain.height(r,i)-e.terrain.height(this.x,this.z))>n*.6+.5)&&!(e.relief.riverDist(r,i)<e.relief.riverHalf+1.5)){this.tx=r,this.tz=i;return}}}update(e,t,n,r,i){this.soundCooldown-=e,this.scared-=e;let a=0;if(r){let e=this.x-r.pos.x,t=this.z-r.pos.z,a=Math.hypot(e,t);if(a<6.5&&(r.speed>1.5||a<3)){this.scared<=0&&(this.hopV=4.2,this.soundCooldown<=0&&(i.sound.animal(Up[this.kind]),this.soundCooldown=3.5)),this.scared=1.4;let r=6/Math.max(a,.1);this.tx=this.x+e*r,this.tz=this.z+t*r;let o=Math.hypot(this.tx,this.tz);o>n.R-3&&(this.tx*=(n.R-3)/o,this.tz*=(n.R-3)/o)}let o=this.radius+r.radius;a<o&&a>.001&&(this.x+=e/a*(o-a),this.z+=t/a*(o-a))}let[o,s]=Wp[this.kind],c=this.tx-this.x,l=this.tz-this.z,u=Math.hypot(c,l);if(this.scared>0||this.wait<=0&&u>.3){a=this.scared>0?s:o;let t=Math.atan2(c,l)-this.heading;t=Math.atan2(Math.sin(t),Math.cos(t)),this.heading+=t*Math.min(1,e*6);let n=Math.min(u,a*e);this.x+=Math.sin(this.heading)*n,this.z+=Math.cos(this.heading)*n,u<.4&&this.scared<=0&&(this.wait=this.rng.range(1.5,5))}else this.wait-=e,this.wait<=0&&this.pickTarget(n);for(let e of n.collidersNear(this.x,this.z)){let t=bp(this.x,this.z,this.radius,e);t&&(this.x+=t.nx*t.depth,this.z+=t.nz*t.depth)}Kp.has(this.kind)&&a>0&&this.hopY===0&&(this.hopV=this.scared>0?4.2:3.2),this.hopV-=14*e,this.hopY=Math.max(0,this.hopY+this.hopV*e),this.hopY===0&&(this.hopV=Math.max(0,this.hopV)),this.walkPhase+=e*(a>0?4+a*3:0);let d=a>0?Math.sin(this.walkPhase):0;this.legs.forEach((e,n)=>{this.kind===`penguin`?e.rotation.z=(n?-1:1)*(.3+Math.abs(d)*.6*(this.scared>0?1:.3)):this.kind===`chicken`?e.rotation.z=(n?-1:1)*(this.scared>0?.3+Math.abs(Math.sin(t*30))*.9:.05):this.kind===`crab`?e.rotation.x=d*.5*(n%2?1:-1):e.rotation.x=d*.5*(n===0||n===3?1:-1)});let f=this.kind===`penguin`&&this.scared>0;this.slide+=(+!!f-this.slide)*Math.min(1,e*8);let p=this.kind===`penguin`?Math.sin(this.walkPhase)*.18*(1-this.slide):0;if(this.body.rotation.z=p,this.body.rotation.x=this.slide*1.35+(this.kind===`bunny`?-this.hopV*.05:0),this.kind===`jellybear`){let e=this.hopY===0?Math.sin(t*9+this.homeX)*.06:-this.hopV*.025;this.body.scale.set(1+e,1-e,1+e)}this.body.position.y=this.hopY+this.slide*.45+(a>0&&!f&&!Kp.has(this.kind)?Math.abs(d)*.06:Math.sin(t*2+this.homeX)*.015),this.root.rotation.y=this.kind===`crab`?this.heading+Math.PI/2:this.heading,this.root.position.set(this.x,n.terrain.height(this.x,this.z),this.z)}};function sm(e,t){let n=new U;for(let r=0;r<t;r++){let t=$(lf(e.rng),{cast:!1}),r=e.rng.range(0,Math.PI*2),i=e.rng.range(20,150)*(e.R/85);t.position.set(Math.cos(r)*i,e.rng.range(32,55),Math.sin(r)*i),t.rotation.y=e.rng.range(0,Math.PI*2),n.add(t)}e.group.add(n),e.add({update:e=>void(n.rotation.y+=e*.006)})}function cm(e,t,n){let r=e.road[0],i=1/0;for(let a of e.roads)for(let e of a.pts){let a=(e.x-t)**2+(e.y-n)**2;a<i&&(i=a,r=e)}return{x:r.x,z:r.y,yaw:Math.atan2(r.x-t,r.y-n)}}function lm(e,t,n={}){let r=e.place(t,{nearRoad:14,minR:n.minR??12,maxR:n.maxR});if(!r)return null;let i=cm(e.world,r.x,r.z),a=Math.hypot(i.x-r.x,i.z-r.z);if((n.driveway??!0)&&a>t+3){let n=r.x+Math.sin(i.yaw)*(t+1),a=r.z+Math.cos(i.yaw)*(t+1),o=(i.x+n)/2+Math.cos(i.yaw)*e.rng.range(-2,2),s=(i.z+a)/2-Math.sin(i.yaw)*e.rng.range(-2,2);e.addRoad([{x:i.x,z:i.z},{x:o,z:s},{x:n,z:a}])}return{...r,yaw:i.yaw}}var um=class{obj;x;z;r;opts;state=`whole`;t=0;constructor(e,t,n,r,i){this.obj=e,this.x=t,this.z=n,this.r=r,this.opts=i}update(e,t,n,r,i){let a=r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0;if(this.state===`whole`){if(r&&a<this.r+r.radius*.7){this.state=`broken`,this.t=0,this.obj.visible=!1;let e=new B(this.x,n.terrain.height(this.x,this.z)+.6,this.z);for(let t=0;t<22;t++){let n=Math.random()*Math.PI*2,a=1.5+Math.random()*3;i.effects.puff(e.clone().add(new B(Math.cos(n)*this.r*.6,Math.random()*this.r,Math.sin(n)*this.r*.6)),this.opts.colors[t%this.opts.colors.length],.35+Math.random()*.3,new B(Math.cos(n)*a+r.vel.x*.3,2+Math.random()*3,Math.sin(n)*a+r.vel.z*.3))}i.sound[this.opts.sound](),r.splatter(this.opts.colors[0],this.opts.mess,this.opts.melts)}return}if(this.t+=e,this.state===`broken`){this.t>(this.opts.regrow??9)&&a>this.r+6&&(this.state=`growing`,this.t=0,this.obj.visible=!0,this.obj.scale.setScalar(.01));return}let o=Math.min(1,this.t/.9);this.obj.scale.setScalar(Math.max(.01,1+Math.sin(o*Math.PI*1.5)*(1-o)*.25-(1-o)*(1-o))),o>=1&&(this.obj.scale.setScalar(1),this.state=`whole`)}};function dm(e,t,n,r,i=8016434){let a=e.flatten(t,n,r*.9,2.5,e.terrain.height(t,n)-.25),o=new U,s=new G(new Pa(r+.6,28).rotateX(-Math.PI/2),new bs({color:i,shininess:60,specular:5588019}));s.scale.set(1,1,e.rng.range(.75,.95)),s.receiveShadow=!0,o.add(s);for(let t=0;t<6;t++){let t=e.rng.range(0,Math.PI*2),n=e.rng.range(0,r*.8),a=new G(new Pa(e.rng.range(.4,.9),12).rotateX(-Math.PI/2),X(new W(i).multiplyScalar(.78)));a.position.set(Math.cos(t)*n,.02,Math.sin(t)*n),o.add(a)}o.position.set(t,a+.12,n),o.rotation.y=e.rng.range(0,Math.PI*2),e.addStatic(o),e.water(t,n,r*.9,`mud`)}function fm(e,t,n,r,i,a,o=!1){if(t===`round`)e.scatter([{geo:new q(.25,.35,2.2,6).translate(0,1.1,0),mat:X($d)},{geo:new ns(1.8,1).translate(0,3.4,0),mat:new xs({flatShading:!0}),colors:a}],n,{minR:r,maxR:i,outside:!0,scale:[.8,1.6]});else{let t=[{geo:new q(.2,.28,1.1,6).translate(0,.55,0),mat:X(9067068)},{geo:new Fa(1.7,2,8).translate(0,2,0),mat:new xs({flatShading:!0}),colors:a},{geo:new Fa(1.25,1.8,8).translate(0,3.1,0),mat:new xs({flatShading:!0}),colors:a}];o&&t.push({geo:new Fa(.8,.9,8).translate(0,3.65,0),mat:X(16251903,!0),colors:[16251903]}),e.scatter(t,n,{minR:r,maxR:i,outside:!0,scale:[.9,1.9]})}}var pm=class{rng;R;flies=[];constructor(e,t,n,r){this.rng=t,this.R=r;let i=new Pa(.22,10).translate(.2,0,0);for(let r=0;r<n;r++){let n=new U,r=new Ti({color:t.pick([16765786,16752327,10475775,16777215,12950527]),side:2}),a=new G(i,r),o=new G(i,r);o.scale.x=-1,a.rotation.x=o.rotation.x=-Math.PI/2,n.add(a,o),e.add(n);let s=this.spot();this.flies.push({g:n,l:a,r:o,from:s.clone(),to:this.spot(),t:0,dur:t.range(3,6),phase:t.range(0,6)})}}spot(){let e=this.rng.range(0,Math.PI*2),t=Math.sqrt(this.rng.next())*(this.R-4);return new B(Math.cos(e)*t,0,Math.sin(e)*t)}update(e,t,n){for(let r of this.flies){r.t+=e/r.dur,r.t>=1&&(r.from.copy(r.to),r.to=this.spot(),r.t=0,r.dur=this.rng.range(4,8));let i=r.t*r.t*(3-2*r.t),a=Wt.lerp(r.from.x,r.to.x,i)+Math.sin(t*1.3+r.phase)*.8,o=Wt.lerp(r.from.z,r.to.z,i)+Math.cos(t*1.1+r.phase)*.8;r.g.position.set(a,n.terrain.height(a,o)+1.2+Math.sin(t*2.5+r.phase)*.4,o),r.g.rotation.y=Math.atan2(r.to.x-r.from.x,r.to.z-r.from.z)-Math.PI/2;let s=Math.sin(t*18+r.phase)*.9;r.l.rotation.y=s,r.r.rotation.y=-s}}},mm=class{birds=[];constructor(e,t,n,r){let i=new K(1.1,.06,.4).translate(.55,0,0);for(let a=0;a<n;a++){let n=new U;n.add(Q(new J(.25,10,8).scale(.8,.8,1.6),Z(16777215),void 0,{cast:!0})),n.add(Q(new Fa(.07,.25,6).rotateX(Math.PI/2),Z(16757575),[0,0,.45]));let a=Q(i,X(16053492)),o=Q(i,X(16053492));o.scale.x=-1,n.add(a,o),e.add(n),this.birds.push({g:n,l:a,r:o,cx:t.range(-r/2,r/2),cz:t.range(-r/2,r/2),rad:t.range(8,20),h:t.range(10,16),speed:t.range(.2,.35)*t.pick([-1,1]),phase:t.range(0,6)})}}update(e,t){for(let e of this.birds){let n=t*e.speed+e.phase;e.g.position.set(e.cx+Math.cos(n)*e.rad,e.h+Math.sin(t*.7+e.phase),e.cz+Math.sin(n)*e.rad),e.g.rotation.y=-n+(e.speed>0?0:Math.PI),e.g.rotation.z=e.speed>0?-.25:.25;let r=Math.sin(t*4+e.phase)*.35;e.l.rotation.z=r,e.r.rotation.z=-r}}},hm=class{points;pos;box=70;constructor(e,t,n=900){this.pos=new Float32Array(n*3);for(let e=0;e<n;e++)this.pos[e*3]=t.range(-this.box/2,this.box/2),this.pos[e*3+1]=t.range(0,30),this.pos[e*3+2]=t.range(-this.box/2,this.box/2);let r=new Wr;r.setAttribute(`position`,new kr(this.pos,3)),this.points=new Ea(r,new xa({size:.35,map:Xd(`rgba(255,255,255,1)`,`rgba(255,255,255,0)`,32),transparent:!0,depthWrite:!1,color:16777215})),this.points.frustumCulled=!1,e.add(this.points)}update(e,t,n,r){let i=r?.pos.x??0,a=r?.pos.z??0,o=r?.pos.y??0,s=this.pos,c=this.box/2;for(let n=0;n<s.length;n+=3)s[n+1]-=e*1.6,s[n]+=Math.sin(t*.8+n)*e*.4,s[n+1]<o-5&&(s[n+1]+=35),s[n]-i>c&&(s[n]-=this.box),s[n]-i<-c&&(s[n]+=this.box),s[n+2]-a>c&&(s[n+2]-=this.box),s[n+2]-a<-c&&(s[n+2]+=this.box);this.points.geometry.attributes.position.needsUpdate=!0}},gm=class{at;color;t=0;constructor(e,t=15263982){this.at=e,this.color=t}update(e,t,n,r,i){this.t+=e,this.t>.35&&(this.t=0,i.effects.puff(this.at,this.color,.55,new B(.4+Math.random()*.3,1.2,(Math.random()-.5)*.3)))}};function _m(e,t,n,r,i,a=8377328,o=!0){let s=3.5,c=e.terrain.height(t,n);if(i===`ice`){let i=e.flatten(t,n,r,s,c),a=new G(new Pa(r+.6,40).rotateX(-Math.PI/2),new bs({color:12576511,shininess:120,specular:16777215,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return a.position.set(t,i+.04,n),a.receiveShadow=!0,e.group.add(a),e.water(t,n,r,`ice`),i}let l=e.flatten(t,n,r*.8,s,c-.75),u=new G(new Pa(r*.8+s*.55,40).rotateX(-Math.PI/2),new bs({color:a,shininess:100,specular:16777215,transparent:!0,opacity:.85}));u.position.set(t,l+.45,n),u.receiveShadow=!0,e.group.add(u);for(let i=0;i<(o?4:0);i++){let i=e.rng.range(0,Math.PI*2),a=e.rng.range(.5,r*.75),o=new G(new Pa(.45,12,.3,Math.PI*1.8).rotateX(-Math.PI/2),X(8177770));o.position.set(t+Math.cos(i)*a,l+.47,n+Math.sin(i)*a),o.rotation.y=e.rng.range(0,6),e.addStatic(o)}return e.water(t,n,r*.8+s*.3,`splash`),l+.45}var vm=new W(15783062),ym=new W(16773580),bm=new W(14268796),xm=-.35,Sm=15323023;function Cm(e){let t=new U,n=e.pick([[16739179,16777215],[5949690,16777215],[16765773,16747098],[9363578,16777215]]);t.add(Q(new q(.06,.06,2.6,6),X(16052714),[0,1.3,0]));let r=ff(1.7,.7,n,8);return r.position.y=2.6,t.add(r),t.add(Q(new J(.1,8,6),Z(n[0]),[0,2.97,0])),$(t,{doubleSided:!0})}function wm(e){let t=new U,[n,r]=e.pick([[16752327,16777215],[8177663,16769658],[16757575,16777215]]);for(let e=0;e<5;e++)t.add(Q(new K(1.2,.04,.5),X(e%2?r:n),[0,.04,-1+e*.5]));let i=$(t,{cast:!1});return i.receiveShadow=!0,i}function Tm(){let e=new U,t=X(Sm,!0);e.add(Q(new K(1.8,.8,1.8),t,[0,.4,0]));for(let n of[-.8,.8])for(let r of[-.8,.8])e.add(Q(new q(.35,.42,1.3,8),t,[n,.65,r])),e.add(Q(new Fa(.42,.5,8),t,[n,1.55,r]));e.add(Q(new q(.5,.6,1,8),t,[0,1.2,0])),e.add(Q(new q(.03,.03,.9,4),X(9067068),[0,2.1,0]));let n=new U;n.add($(e));let r=new Wr().setFromPoints([new B(0,0,0),new B(.5,-.15,0),new B(0,-.3,0)]);return n.add(Q(r,new Ti({color:16734827,side:2}),[.02,2.55,0],{cast:!1})),n}function Em(e){let t=new U,n=e.pick([16739179,5949690,16765773,9363578]);t.add(Q(new q(.34,.26,.5,12),X(n),[0,.25,0])),t.add(Q(new cs(.33,.025,4,16,Math.PI),X(n),[0,.5,0]));let r=new U;return r.add(Q(new K(.06,.04,.7),X(16765773),[0,0,0])),r.add(Q(new K(.3,.04,.32),X(16765773),[0,0,.48])),r.position.set(.6,.04,.1),r.rotation.y=.6,t.add(r),$(t)}function Dm(){let e=new U,t=X(16052714);for(let n of[-1,1])for(let r of[-1,1])e.add(Q(new q(.1,.12,2.6,6),t,[n,1.3,r]));e.add(Q(new K(2.4,.2,2.4),t,[0,2.6,0])),e.add(Q(new K(2.2,1.4,2.2),X(16739179),[0,3.4,-.1])),e.add(Q(new K(1.6,.7,.1),X(7327743),[0,3.5,1]));let n=Q(new Fa(2,.9,4),X(16777215,!0),[0,4.55,-.1]);n.rotation.y=Math.PI/4,e.add(n);let r=Q(new K(.9,.1,3.2),t,[0,1.3,2.4]);return r.rotation.x=.9,e.add(r),$(e)}function Om(){let e=new U,t=8.5;e.add(Q(new q(2.1,2.3,.6,16),X(12235686),[0,.3,0]));for(let n=0;n<5;n++){let r=n/5*t,i=(n+1)/5*t,a=e=>Wt.lerp(1.7,1.1,e/t);e.add(Q(new q(a(i),a(r),t/5,16),X(n%2?16777215:16739179),[0,.6+(r+i)/2,0]))}e.add(Q(new K(.9,1.5,.3),X(7031354),[0,1.35,1.6])),e.add(Q(new q(1.6,1.6,.2,16),X(4871528),[0,9.1,0]));for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.add(Q(new q(.06,.06,1.4,4),X(4871528),[Math.cos(n)*.95,9.899999999999999,Math.sin(n)*.95]))}e.add(Q(new Fa(1.25,1.1,12),X(16739179),[0,11.149999999999999,0])),e.add(Q(new J(.18,8,6),X(4871528),[0,11.799999999999999,0]));let n=new U;n.add($(e)),n.add(Q(new q(.85,.85,1.4,12),Yd(16774064),[0,9.899999999999999,0],{cast:!1}));let r=new vs({uniforms:{color:{value:new W(16773800)}},vertexShader:`varying float vA; void main(){ vA = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 color; varying float vA; void main(){ gl_FragColor = vec4(color, 0.55 * pow(vA, 1.8)); }`,transparent:!0,depthWrite:!1,side:2}),i=new Fa(2.2,18,20,1,!0).translate(0,-9,0).rotateZ(Math.PI/2),a=new U;a.position.y=9.899999999999999;for(let e of[0,Math.PI]){let t=new G(i,r);t.rotation.y=e,t.rotation.z=-.08,a.add(t)}return n.add(a),{g:n,beam:a}}function km(e){let t=new U,n=e.pick([16739179,5949690,16765773,16777215]);t.add(Q(new J(1,14,6,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.7,2.4),X(n))),t.add(Q(new Pa(1,14).rotateX(-Math.PI/2).scale(1,1,2.4),X(14727562),[0,.01,0])),t.add(Q(new q(.06,.06,4.2,6),X(16777215),[0,2.1,.4]));let r=(e,t)=>{let n=new ho;return n.moveTo(0,0),n.lineTo(0,t),n.lineTo(e,0),n.closePath(),new $o(n,{depth:.04,bevelEnabled:!1})};return t.add(Q(r(2,3.6).rotateY(Math.PI/2),X(e.pick([16775920,16769260,16773560])),[0,.5,.4])),t.add(Q(r(-1.4,2.8).rotateY(Math.PI/2),X(16777215),[0,.5,.4])),t.add(Q(new K(.04,.3,.5),X(16734827),[0,4.1,.15])),$(t)}function Am(){let e=new U,t=X(7316438);e.add(Q(new J(.5,14,10).scale(.85,.8,2),t)),e.add(Q(new J(.45,12,8).scale(.72,.55,1.7),X(14938879),[0,-.15,.05])),e.add(Q(new J(.17,10,8).scale(1,.8,2),t,[0,-.06,1.05]));let n=Q(new Fa(.22,.6,6),t,[0,.5,-.15]);n.rotation.x=-.5,e.add(n);for(let n of[-1,1]){let r=Q(new J(.2,8,6).scale(1.6,.2,.8),t,[n*.45,-.22,.25]);r.rotation.z=n*-.5,e.add(r),e.add(Q(new J(.06,6,4),X(2042422),[n*.3,.12,.62]))}e.add(Q(new J(.22,8,6).scale(1,.9,2.2),t,[0,0,-.95])),e.add(Q(new J(.3,8,6).scale(2,.18,.8),t,[0,0,-1.4]));let r=$(e);return r.scale.setScalar(1.2),r}var jm=class e{rng;pods=[];static LEN=7;static DUR=1.5;static H=2.4;constructor(e,t,n){this.rng=n;for(let n=0;n<t;n++){let t=1+e.rng.int(2),n=[];for(let r=0;r<t;r++){let i=Am();i.visible=!1,i.rotation.order=`YXZ`,e.group.add(i),n.push({m:i,t:0,delay:r*.35,side:(r-(t-1)/2)*2,x0:0,z0:0,dx:0,dz:0,up:!1,down:!1,active:!1})}this.pods.push({a:e.rng.range(0,Math.PI*2),dist:e.R+e.rng.range(9,15),dir:e.rng.pick([-1,1]),wait:e.rng.range(0,3),members:n})}}update(t,n,r,i,a){let{LEN:o,DUR:s,H:c}=e,l=.9/(c+.9),u=(1-Math.sqrt(1-l))/2;for(let e of this.pods){if(!e.members.some(e=>e.active)){if(e.wait-=t,e.wait>0)continue;i&&Math.hypot(i.pos.x,i.pos.z)>r.R*.55&&this.rng.chance(.45)&&(e.a=Math.atan2(i.pos.z,i.pos.x)+this.rng.range(-.3,.3)),e.wait=this.rng.range(1.2,4);let n=Math.cos(e.a)*e.dist,a=Math.sin(e.a)*e.dist,c=-Math.sin(e.a)*e.dir,l=Math.cos(e.a)*e.dir;for(let t of e.members)t.x0=n+Math.cos(e.a)*t.side,t.z0=a+Math.sin(e.a)*t.side,t.dx=c,t.dz=l,t.t=-t.delay/s,t.up=t.down=!1,t.active=!0;e.a+=e.dir*o*1.4/e.dist}for(let n of e.members){if(!n.active||(n.t+=t/s,n.t<0))continue;if(n.t>=1){n.active=!1,n.m.visible=!1;continue}let e=n.t,r=n.x0+n.dx*o*e,l=n.z0+n.dz*o*e,d=-1.25+(c+.9)*4*e*(1-e);n.m.visible=!0,n.m.position.set(r,d,l),n.m.rotation.y=Math.atan2(n.dx,n.dz),n.m.rotation.x=-Math.atan2((c+.9)*4*(1-2*e),o);let f=i?Math.hypot(i.pos.x-r,i.pos.z-l):1/0,p=!n.up&&e>u,m=!n.down&&e>1-u;if(p||m){p?n.up=!0:n.down=!0;let e=new B(r,-.24999999999999997,l);for(let t=0;t<7;t++){let n=Math.random()*Math.PI*2;a.effects.puff(e,t%2?16777215:12578815,.35+Math.random()*.2,new B(Math.cos(n)*1.5,2.5+Math.random()*2,Math.sin(n)*1.5))}f<40&&(p&&n.delay===0&&a.sound.animal(`eek`),m&&f<28&&a.sound.splash())}}}}},Mm=class{boats=[];constructor(e,t){for(let n=0;n<t;n++){let t=km(e.rng);t.scale.setScalar(e.rng.range(1.2,1.6)),e.group.add(t),this.boats.push({m:t,a:e.rng.range(0,Math.PI*2),dist:e.R+e.rng.range(22,55),speed:e.rng.range(.006,.012)*e.rng.pick([-1,1]),phase:e.rng.range(0,6)})}}update(e,t){for(let n of this.boats)n.a+=n.speed*e,n.m.position.set(Math.cos(n.a)*n.dist,-.24999999999999997+Math.sin(t*1.1+n.phase)*.14,Math.sin(n.a)*n.dist),n.m.rotation.set(Math.sin(t*.8+n.phase)*.06,-n.a+(n.speed>0?0:Math.PI),Math.sin(t*.9+n.phase)*.09,`YXZ`)}};function Nm(e){let t=new G(new is(1e3,1e3).rotateX(-Math.PI/2),new bs({color:4770270,shininess:90,specular:12578815,transparent:!0,opacity:.86}));t.position.y=xm,t.receiveShadow=!0,e.group.add(t),e.add({update:(e,n)=>void(t.position.y=xm+Math.sin(n*.7)*.09)})}var Pm={id:`beach`,name:`Beach`,emoji:`🏖️`,card:[`#ffeeb8`,`#7fdcf0`],env:{skyTop:5227263,skyHorizon:14677759,skyBottom:9428974,fogNear:90,fogFar:260,sun:16774368,sunIntensity:2.8,hemiSky:15136767,hemiGround:15982504,hemiIntensity:1.7},terrain:{amp:.45,base:.8,edge:(e,t)=>-np(t-6,t+12,e)*4.5},relief:{hills:2.2,dunes:!0,mesas:3,mesaHeight:[4,6.5],mountains:1,mountainHeight:[12,15],river:{kind:`splash`,color:4770270,depth:1.8},ramps:5,cliff:14263402,bed:14927242,bridge:{deck:13208922,rail:16777215,post:10120010},ramp:[16748488,16773580]},paintGround(e,t,n,r,i,a){a.setHex(16245678).lerp(vm,r),i>.72&&a.lerp(ym,(i-.72)*2.5);let o=1-np(-.44999999999999996,.10000000000000003,n);a.lerp(bm,o*.8)},road:{color:13937016,edge:12094300,width:4.2},dust:16511186,item:`starfish`,beam:16748488,waterLevel:xm,build(e){let{rng:t,world:n}=e,r=n.R;Nm(e);let i=lm(e,3.5,{minR:r-24,maxR:r-7})??e.place(3.5,{minR:r-20,maxR:r-6});if(i){e.flatten(i.x,i.z,2.6,3);let{g:t,beam:n}=Om();e.solid(t,i.x,i.z,2,{yaw:Math.atan2(-i.x,-i.z)}),e.moving(n),e.add({update:e=>void(n.rotation.y+=e*.8)})}for(let t=0;t<3;t++){let t=e.place(3.5,{minR:r-22,maxR:r-9});t&&(e.flatten(t.x,t.z,3,3),e.box(Dm(),t.x,t.z,1.25,1.25,Math.atan2(t.x,t.z)))}for(let n=0;n<e.n(10);n++){let n=e.place(2.2,{maxR:r-6});if(!n)continue;e.solid(Cm(t),n.x,n.z,.3,{wobble:!0,stiffness:.8});let i=t.range(0,Math.PI*2);e.decor(wm(t),n.x+Math.cos(i)*1.4,n.z+Math.sin(i)*1.4,i)}for(let n=0;n<e.n(9);n++){let n=e.place(2,{maxR:r-8});if(!n)continue;let i=Tm();if(e.decor(i,n.x,n.z),e.occupy(n.x,n.z,2.4),e.add(new um(i,n.x,n.z,1.1,{colors:[Sm,15981734,14268796],sound:`crumble`,mess:.35})),t.chance(.6)){let r=t.range(0,Math.PI*2);e.decor(Em(t),n.x+Math.cos(r)*2.3,n.z+Math.sin(r)*2.3)}}let a=pf(()=>sf(t),10,t);for(let t=0;t<e.n(50);t++){let t=e.place(1.4);t&&e.solid(a(),t.x,t.z,.45,{wobble:!0,stiffness:.7})}for(let n=0;n<e.n(14);n++){let n=e.place(1.3);n&&e.solid(cf(t,t.pick([11051930,12235686]),t.range(.8,1.1)),n.x,n.z,1)}for(let t=0;t<e.n(3.5);t++){let t=e.place(1.5,{nearRoad:8});t&&e.add(new Hp(`beach`,t.x,t.z))}for(let n=0;n<22;n++){let n=e.place(1,{minR:r-16,maxR:r-3,avoidRoad:!1});n&&e.add(new om(`crab`,n.x,n.z,6,t))}e.scatter([{geo:new Fa(.18,.12,7).translate(0,.05,0),mat:new xs({flatShading:!0}),colors:[16777215,16765404,16771010,16107173]}],e.n(300),{scale:[.8,1.6],tilt:.3}),e.scatter([{geo:df(),mat:X(10276714,!0)}],e.n(300),{scale:[1,2],maxR:r-10});for(let n=0;n<12;n++){let n=t.range(0,Math.PI*2),i=t.range(r+40,r+100),a=new U;a.add(Q(new J(6,16,8,0,Math.PI*2,0,Math.PI/2).scale(1,.25,1),X(15981734)));let o=sf(t);o.scale.setScalar(1.5),o.position.y=1.2,a.add(o);let s=$(a);s.position.set(Math.cos(n)*i,-.6499999999999999,Math.sin(n)*i),e.group.add(s)}e.add(new jm(e,5,t)),e.add(new Mm(e,9)),sm(e,28),e.add(new mm(e.group,t,12,r))}},Fm=new W(13169374),Im=new W(16774364),Lm=new W(15127807),Rm=[16752327,10479304,13215999,16769162,9427199,16757642],zm=7027234;function Bm(e){let t=new U,n=e.range(2.2,3);t.add(Q(new q(.08,.08,n,6),X(16775922),[0,n/2,0]));let[r,i]=e.pick([[16734858,16777215],[8019199,16769162],[3130536,16777215],[16747069,16773288]]),a=e.range(.85,1.15),o=new U;o.position.y=n+a*.8,o.add(Q(new q(a,a,.28,16).rotateX(Math.PI/2),X(i)));for(let e=0;e<3;e++)o.add(Q(new cs(a*(.28+e*.25),a*.09,4,16),X(r),[0,0,0]));o.rotation.y=e.range(0,Math.PI),t.add(o);for(let e of[-1,1]){let i=Q(new Fa(.16,.36,6),X(r),[e*.2,n-.05,0]);i.rotation.z=Math.PI/2*e,t.add(i)}return t}function Vm(e){let t=new U,n=e.range(1.3,1.9);t.add(Q(new q(.07,.09,n+.4,6),X(16775922),[0,(n+.4)/2,0]));let r=e.pick([16757718,11790079,14271231]),i=3+e.int(3);for(let a=0;a<i;a++){let i=e.range(.6,.95);t.add(Q(new ns(i,1),X(r),[e.range(-.5,.5),n+.5+e.range(0,.9),e.range(-.5,.5)]))}return t}function Hm(e){let t=new U,n=e.pick([9427199,16757718,16769162,10479304]);t.add(Q(new q(.95,.72,1,12),X(n),[0,.5,0]));for(let e=0;e<12;e++){let r=e/12*Math.PI*2,i=Q(new K(.08,1,.06),X(new W(n).multiplyScalar(.85)),[Math.cos(r)*.85,.5,Math.sin(r)*.85]);i.rotation.y=-r,i.rotation.z=Math.cos(r)*.12,i.rotation.x=-Math.sin(r)*.12,t.add(i)}let r=e.pick([16774894,16761564,13215999,10479304]);t.add(Q(new J(1.05,14,8).scale(1,.5,1),X(r),[0,1.12,0])),t.add(Q(new J(.75,12,7).scale(1,.55,1),X(r),[0,1.5,0])),t.add(Q(new J(.45,10,6).scale(1,.6,1),X(r),[0,1.82,0])),t.add(Q(new J(.22,8,6),X(16727386),[0,2.15,0]));for(let n=0;n<14;n++){let n=e.range(0,Math.PI*2),r=e.range(.3,.95),i=Q(new Na(.03,.1,2,4),X(e.pick(Rm)),[Math.cos(n)*r,1.32+(1-r)*.4,Math.sin(n)*r]);i.rotation.set(e.range(0,3),e.range(0,3),e.range(0,3)),t.add(i)}return t}function Um(){let e=new U,t=X(13208139),n=X(16775922);e.add(Q(new K(5,3,4.2),t,[0,1.5,0]));let r=new ho;r.moveTo(-3.1,0),r.lineTo(3.1,0),r.lineTo(0,2.2),r.closePath(),e.add(Q(new $o(r,{depth:4.8,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2}).translate(0,3,-2.4),n)),Rm.concat(Rm).slice(0,9).forEach((t,n)=>e.add(Q(new J(.22,10,8).scale(1,.8,1),X(t),[0,5.28,-2.1+n*.52])));for(let t of[-1,1])for(let n=0;n<9;n++)e.add(Q(new J(.13,8,6),X(Rm[n%Rm.length]),[t*2.95,3.02,-2.1+n*.52]));for(let t=0;t<12;t++)e.add(Q(new J(.12,8,6),n,[-2.3+t*.42,2.9-t%2*.16,2.12]));e.add(Q(new K(1.1,1.5,.12),X(16740270),[0,.75,2.1])),e.add(Q(new Pa(.55,16,0,Math.PI),X(16740270),[0,1.5,2.17]));for(let t of[-1.6,1.6])e.add(Q(new K(1.05,.12,.14),n,[t,2.16,2.14]));e.add(Q(new J(.07,8,6),X(16769162),[.35,.8,2.18]));for(let t of[-2.52,2.52])for(let r of[-2.12,2.12])e.add(Q(new K(.16,3,.16),n,[t,1.5,r]));e.add(Q(new K(.75,1.2,.75),X(16752327),[1.5,4.4,-.8])),e.add(Q(new K(.9,.2,.9),n,[1.5,5.05,-.8]));for(let t of[-1,1]){let r=new U;r.position.set(t*1,0,2.6),r.add(Q(new q(.1,.1,1.6,8),X(16731482),[0,.8,0]));for(let e=0;e<4;e++)r.add(Q(new cs(.105,.03,4,10).rotateX(Math.PI/2),n,[0,.25+e*.36,0]));r.add(Q(new cs(.22,.1,6,12,Math.PI),X(16731482),[t*-.22,1.6,0])),e.add(r)}let i=new U;i.add($(e));for(let e of[-1.6,1.6])i.add(Q(new K(.9,.8,.1),Yd(16769162),[e,1.7,2.12],{cast:!1}));return i}var Wm=class{obj;x;z;r;pitch;sq=0;sqV=0;cooldown=0;constructor(e,t,n,r,i){this.obj=e,this.x=t,this.z=n,this.r=r,this.pitch=i}update(e,t,n,r,i){if(this.cooldown-=e,r&&this.cooldown<=0&&r.hop<.5&&Math.hypot(r.pos.x-this.x,r.pos.z-this.z)<this.r+r.radius*.6){r.bounce(10),i.sound.boing(this.pitch),this.sqV-=7,this.cooldown=.6;let e=new B(this.x,n.terrain.height(this.x,this.z)+1,this.z);i.effects.burst(e,[16777215,16773288,16761564],14,4)}this.sqV+=(-110*this.sq-6*this.sqV)*e,this.sq+=this.sqV*e;let a=Math.max(-.5,Math.min(.5,this.sq));this.obj.scale.set(1-a*.45,1+a,1-a*.45)}};function Gm(e,t,n){let r=new U;r.add(Q(new J(n,24,12,0,Math.PI*2,0,Math.PI/2).scale(1,.62,1),X(t)));let i=new rs(.07);for(let t=0;t<30;t++){let t=e.range(0,Math.PI*2),a=Math.acos(e.range(.05,1));r.add(Q(i,X(16777215),[Math.sin(a)*Math.cos(t)*n,Math.cos(a)*n*.62,Math.sin(a)*Math.sin(t)*n]))}return $(r,{shiny:!0})}var Km=class{obj;x;z;tx;tz;note;side=0;party=0;constructor(e,t,n,r,i,a){this.obj=e,this.x=t,this.z=n,this.tx=r,this.tz=i,this.note=a}update(e,t,n,r,i){if(this.party=Math.max(0,this.party-e*1.4),this.obj.scale.setScalar(1+Math.sin(this.party*Math.PI*4)*.05*this.party),!r)return;let a=r.pos.x-this.x,o=r.pos.z-this.z,s=a*this.tx+o*this.tz,c=Math.abs(-a*this.tz+o*this.tx),l=Math.sign(s)||this.side;if(this.side!==0&&l!==this.side&&c<3.5&&Math.abs(s)<3){this.party=1,i.sound.sparkle(),i.sound.chime(this.note);let e=new B(this.x,n.terrain.height(this.x,this.z)+4.5,this.z);i.effects.confettiBurst(e,70),i.effects.burst(e,Rm,20,5)}this.side=l}},qm={R:5,tube:1.95,sink:2.1};function Jm(e){let t=new U,{R:n,tube:r}=qm;t.add(Q(new cs(n,r,12,32).scale(1,1,.82),X(14721120)));let i=e.pick([16752327,16774894,9067068,13215999,10479304]);t.add(Q(new cs(n,r*.9,12,32),X(i)));let a=new Na(.08,.32,2,5);for(let i=0;i<110;i++){let i=e.range(0,Math.PI*2),o=(e.chance(.5)?1:-1)*e.range(Math.PI*.3,Math.PI*.7),s=n+Math.cos(o)*r*.9,c=Q(a,X(e.pick(Rm.concat([16777215,16734827]))),[Math.cos(i)*s,Math.sin(i)*s,Math.sin(o)*r*.92]);c.rotation.z=e.range(0,Math.PI),t.add(c)}return $(t)}function Ym(e,t,n,r,i){let a=[];for(let t=0;t<6;t++){let n=Q(new q(.42,.42,.55,14),Z(t%2?16777215:16766696));n.rotation.z=e.rng.range(-.3,.3),e.group.add(n),a.push({m:n,a:e.rng.range(0,Math.PI*2),d:e.rng.range(.5,i*.7),ph:e.rng.range(0,6)})}e.add({update:(e,i)=>{for(let o of a)o.a+=e*.08,o.m.position.set(t+Math.cos(o.a)*o.d,r+.08+Math.sin(i*1.6+o.ph)*.06,n+Math.sin(o.a)*o.d),o.m.rotation.y=o.a*2}})}function Xm(e,t){let n=Math.round(Math.PI*2*t/3),r=[];for(let e=0;e<n;e++){let i=e/n*Math.PI*2;r.push({x:Math.cos(i)*t,z:Math.sin(i)*t})}let i=Zd([0,1,2].map(e=>new q(.15,.15,.12,8,1,!0).translate(0,.3+e*.45,0)));e.scatter([{geo:new q(.14,.14,1.5,8,1,!0).translate(0,.75,0),mat:X(16775922),cast:!0},{geo:i,mat:X(16731482)},{geo:new J(.2,8,5).translate(0,1.55,0),mat:X(16731482)}],n,{spots:r,range:110})}var Zm={id:`candy`,name:`Candy`,emoji:`🍭`,card:[`#ffe0f0`,`#ff9ec7`],env:{skyTop:9425151,skyHorizon:16770804,skyBottom:16767468,fogNear:70,fogFar:200,sun:16773878,sunIntensity:2.6,hemiSky:16773370,hemiGround:16763104,hemiIntensity:1.7},terrain:{amp:.9,base:0,edge:(e,t)=>np(t+1,t+40,e)*14},relief:{hills:3,mountains:2,mountainHeight:[18,24],mesas:2,mesaHeight:[4.5,6.5],river:{kind:`mud`,color:zm,depth:3.4},ramps:5,cliff:9065014,bed:10183235,peak:16775922,bridge:{deck:16752327,rail:16777215,post:16734858},ramp:[15911306,16748488]},paintGround(e,t,n,r,i,a){a.setHex(16765926).lerp(Fm,np(.35,.65,r)),i>.7&&a.lerp(Im,(i-.7)*2.4),n>3&&a.lerp(Lm,Math.min(1,(n-3)/9))},road:{color:10183235,edge:16774374,width:4.6},dust:16773366,item:`sweet`,beam:3130592,mudColor:zm,build(e){let{rng:t,world:n}=e,r=n.R,i=lm(e,7,{minR:12});if(i){e.flatten(i.x,i.z,6,4),e.box(Um(),i.x,i.z,2.6,2.2,i.yaw);for(let n=0;n<8;n++){let n=e.place(.8,{near:{x:i.x,z:i.z,radius:13}});n&&e.add(new om(`gingerbread`,n.x,n.z,8,t))}}let a=n.roads[0].pts,{R:o,tube:s,sink:c}=qm,l=0;for(let r=0;r<30&&l<6;r++){let i=Math.floor((r*.37+.12)%1*a.length),u=a[i];if(n.relief.overlays.some(e=>u.x>e.x0-6&&u.x<e.x1+6&&u.y>e.z0-6&&u.y<e.z1+6))continue;let d=a[(i+3)%a.length],f=a[(i-3+a.length)%a.length];if(Math.hypot(u.x-n.spawn.x,u.y-n.spawn.z)<20)continue;let p=d.x-f.x,m=d.y-f.y,h=Math.hypot(p,m)||1;p/=h,m/=h;let g=Math.sqrt((o-s)**2-(o-s-c)**2+.01),_=[];for(let e of[-1,1])for(let[t,n]of[[g+.9,.9],[g+2.8,1.2]])_.push({x:u.x-m*e*t,z:u.y+p*e*t,r:n});if(!_.every(t=>e.isFree(t.x,t.z,t.r,!1)&&n.roadDist(t.x,t.z)>n.roadHalf+t.r-.4))continue;let v=Jm(t),y=e.terrain.height(u.x,u.y);v.position.set(u.x,y+o-s-c+0,u.y),v.rotation.y=Math.atan2(p,m),e.group.add(v);for(let t of _)n.colliders.push({kind:`circle`,x:t.x,z:t.z,r:t.r,wobble:null}),e.occupy(t.x,t.z,t.r+1);e.add(new Km(v,u.x,u.y,p,m,l*2+3)),l++}for(let t=0;t<2;t++){let t=e.place(8);if(!t)continue;let n=_m(e,t.x,t.z,6.5,`splash`,16747706,!1);Ym(e,t.x,t.z,n,5.2)}for(let n=0;n<e.n(2.2);n++){let n=e.place(4.5,{minR:10});n&&dm(e,n.x,n.z,t.range(2.6,3.5),zm)}for(let n=0;n<e.n(9);n++){let r=e.place(2.4,{minR:8,nearRoad:n%2?4:void 0});if(!r)continue;let i=t.range(1.5,1.9),a=Gm(t,Rm[n%Rm.length],i);e.decor(a,r.x,r.z),e.occupy(r.x,r.z,i+1),e.add(new Wm(a,r.x,r.z,i,.8+n%4*.15))}for(let n=0;n<e.n(2.2);n++){let n=e.place(3,{minR:12});if(n)for(let r=0;r<3;r++){let r=e.place(.8,{near:{x:n.x,z:n.z,radius:6}});r&&e.add(new om(`jellybear`,r.x,r.z,7,t))}}let u=pf(()=>Hm(t),10,t);for(let t=0;t<e.n(12);t++){let t=e.place(1.6);t&&e.solid(u(),t.x,t.z,.95,{wobble:!0,stiffness:1.4})}let d=pf(()=>Bm(t),12,t);for(let t=0;t<e.n(46);t++){let t=e.place(1.3);t&&e.solid(d(),t.x,t.z,.3,{wobble:!0,stiffness:.9})}let f=pf(()=>Vm(t),8,t);for(let t=0;t<e.n(30);t++){let t=e.place(1.4);t&&e.solid(f(),t.x,t.z,.35,{wobble:!0,stiffness:.8})}for(let t=0;t<e.n(3);t++){let t=e.place(1.5,{nearRoad:6});t&&e.add(new Hp(`play`,t.x,t.z))}e.scatter([{geo:new q(.05,.05,.3,5,1,!0).rotateZ(Math.PI/2).translate(0,.05,0),mat:X(16777215),colors:Rm.concat([16734827,16777215])}],e.n(1e3),{scale:[.8,1.4]}),e.scatter([{geo:new J(.16,7,5).translate(0,.1,0),mat:new bs({shininess:90}),colors:Rm,cast:!0}],e.n(220),{scale:[.8,1.5]}),Xm(e,r+.8),fm(e,`round`,300,r+4,r+60,[16757718,11790079,14271231,16773288,11792592]),sm(e,28),e.add(new pm(e.group,t,18,r))}},Qm=new W(7323477),$m=new W(12771962),eh=new W(8176735),th=[7128154,8836202,6076506,10147434];function nh(){let e=new U,t=Z(15226703),n=Z(16775406);e.add(Q(new K(5,3.2,6),t,[0,1.6,0]));let r=new ho;r.moveTo(-2.9,0),r.lineTo(2.9,0),r.lineTo(0,2.1),r.closePath();let i=new $o(r,{depth:6.4,bevelEnabled:!1});i.translate(0,3.2,-3.2),e.add(Q(i,Z(9067082)));let a=new ho;a.moveTo(-2.5,0),a.lineTo(2.5,0),a.lineTo(0,1.8),a.closePath(),e.add(Q(new os(a).translate(0,3.2,3.01),t)),e.add(Q(new K(.9,.9,.1),X(7027242),[0,3.8,3.02])),e.add(Q(new K(2.6,2.3,.1),X(12731710),[0,1.15,3.02]));for(let t of[-1,1]){let r=Q(new K(.16,3.2,.08),n,[0,1.15,3.08]);r.rotation.z=t*.84,e.add(r)}e.add(Q(new K(2.8,.16,.1),n,[0,2.33,3.08]));for(let t of[-1.38,1.38])e.add(Q(new K(.16,2.4,.1),n,[t,1.15,3.08]));for(let t of[-2.52,2.52])for(let r of[-3.02,3.02])e.add(Q(new K(.14,3.2,.14),n,[t,1.6,r]));return e}function rh(){let e=new U;e.add(Q(new q(1.2,1.2,5,18),Z(15657698),[0,2.5,0]));for(let t of[1.2,2.6,4])e.add(Q(new q(1.23,1.23,.18,18),Z(15226703),[0,t,0]));return e.add(Q(new J(1.25,18,10,0,Math.PI*2,0,Math.PI/2),Z(9415112),[0,5,0])),e}function ih(){let e=new U,t=Q(new q(.85,.85,1.2,16),X(15912811),[0,.85,0]);t.rotation.z=Math.PI/2,e.add(t);for(let t of[-.61,.61]){let n=Q(new Pa(.7,16),X(14727509),[t,.85,0],{cast:!1});n.rotation.y=Math.PI/2*(t>0?1:-1),e.add(n)}return e}function ah(e,t,n,r,i){let a=[];for(let t=0;t<2;t++){let t=new U,n=Q(new J(.35,12,10),Z(16769126));n.scale.set(.9,.7,1.2),t.add(n),t.add(Q(new J(.22,12,10),Z(16769126),[0,.35,.3]));let r=Q(new J(.1,8,6),Z(16751165),[0,.3,.52]);r.scale.set(1.2,.5,1),t.add(r);for(let e of[-1,1])t.add(Q(new J(.04,6,4),Z(2236962),[e*.1,.42,.47],{cast:!1}));hf(t),e.group.add(t),a.push({g:t,a:e.rng.range(0,6),rad:i*e.rng.range(.35,.6),speed:e.rng.range(.25,.4)})}e.add({update:(e,i)=>{for(let o of a)o.a+=o.speed*e,o.g.position.set(t+Math.cos(o.a)*o.rad,r+.05+Math.sin(i*3+o.a)*.03,n+Math.sin(o.a)*o.rad),o.g.rotation.y=-o.a}})}function oh(e,t){let n=t.R+.8,r=Math.round(Math.PI*2*n/2.6),i=new K(.22,1.3,.22).translate(0,.65,0),a=new K(.1,.16,1).translate(0,0,.5),o=new Ji(i,X(13144414),r),s=new Ji(a,X(14394995),r*2),c=new H,l=new Gt,u=new B,d=new B(1,1,1),f=new B(0,1,0),p=[];for(let t=0;t<r;t++){let i=t/r*Math.PI*2,a=Math.cos(i)*n,o=Math.sin(i)*n;p.push(new B(a,e.terrain.height(a,o),o))}for(let e=0;e<r;e++){let t=p[e],n=p[(e+1)%r];c.compose(t,l.identity(),d),o.setMatrixAt(e,c);let i=n.clone().sub(t),a=i.length();for(let n=0;n<2;n++){u.copy(t).setY(t.y+.55+n*.45);let r=new H().lookAt(new B,i,f);l.setFromRotationMatrix(r),l.multiply(new Gt().setFromAxisAngle(f,Math.PI)),c.compose(u,l,new B(1,1,a)),s.setMatrixAt(e*2+n,c)}}o.castShadow=s.castShadow=!0,e.group.add(o,s)}function sh(){let e=new U;e.add(Q(new q(1,1.65,6.2,8),X(16773852,!0),[0,3.1,0])),e.add(Q(new q(1.75,1.75,.18,16),X(13144414),[0,2.6,0])),e.add(Q(new Fa(1.35,1.7,8),X(15226703,!0),[0,7.05,0])),e.add(Q(new K(.9,1.5,.2),X(9067068),[0,.75,1.55])),e.add(Q(new Pa(.32,12),X(8373992),[0,4.4,1.27]));let t=new U;t.add($(e));let n=new U;n.add(Q(new J(.32,12,8),X(15226703)));for(let e=0;e<4;e++){let t=new U;t.rotation.z=e/4*Math.PI*2,t.add(Q(new K(.14,3.6,.1),X(13144414),[0,1.9,0])),t.add(Q(new K(.85,2.6,.05),X(e%2?16775406:16766672),[.5,2.3,0])),n.add(t)}let r=$(n);return r.position.set(0,6.4,1.35),t.add(r),{g:t,sails:r}}var ch=class{sails;x;z;speed=.6;constructor(e,t,n){this.sails=e,this.x=t,this.z=n}update(e,t,n,r){let i=.6+(1-np(5,18,r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0))*4;this.speed+=(i-this.speed)*Math.min(1,e*1.5),this.sails.rotation.z-=this.speed*e}};function lh(){let e=new U;e.add(Q(new K(2,1.4,1.6),X(15979130),[0,.9,0]));for(let t of[-.85,.85])for(let n of[-.65,.65])e.add(Q(new K(.16,.3,.16),X(9067068),[t,.15,n]));let t=new q(1.05,1.05,2.3,3,1).rotateZ(Math.PI/2).rotateX(-Math.PI/2).scale(1,.6,1);e.add(Q(t,X(15226703,!0),[0,1.915,0])),e.add(Q(new Pa(.35,12),X(7027242),[0,.85,.81]));let n=Q(new K(.5,.06,1.1),X(13144414),[0,.32,1.25]);return n.rotation.x=.55,e.add(n),$(e)}var uh=class{cx;cz;meshes;flowers=[];cooldown=0;m=new H;q=new Gt;tilt=new Gt;e=new wn(0,0,0,`YXZ`);p=new B;s=new B;axis=new B;constructor(e,t,n,r){this.cx=t,this.cz=n;let i=[];for(let a=0;a<400&&i.length<48;a++){let a=e.rng.range(0,Math.PI*2),o=Math.sqrt(e.rng.next())*r,s=t+Math.cos(a)*o,c=n+Math.sin(a)*o;i.some(e=>(e.x-s)**2+(e.z-c)**2<1.15**2)||i.push({x:s,z:c})}let a=e.rng.range(0,Math.PI*2);for(let t of i)this.flowers.push({x:t.x,y:e.terrain.height(t.x,t.z),z:t.z,h:e.rng.range(1.7,2.5),yaw:a,lag:e.rng.range(1.8,3.2),leafYaw:e.rng.range(0,6),bend:0,bv:0,bx:1,bz:0,touching:!1});let o=new ho;for(let e=0;e<13;e++){let t=e/13*Math.PI*2,n=(e+1)/13*Math.PI*2,r=(t+n)/2;e===0&&o.moveTo(Math.cos(t)*.3,Math.sin(t)*.3),o.quadraticCurveTo(Math.cos(r)*.95,Math.sin(r)*.95,Math.cos(n)*.3,Math.sin(n)*.3)}let s=new $o(o,{depth:.06,bevelEnabled:!1,curveSegments:4}),c=new J(.34,14,8).scale(1,1,.45).translate(0,0,.07),l=new q(.05,.07,1,5).translate(0,.5,0),u=Zd([new J(.22,7,4).scale(1.7,.22,.75).translate(.34,.75,0),new J(.2,7,4).scale(1.7,.22,.75).translate(-.3,1.15,0)]);this.meshes=[[l,X(5940810)],[u,X(7128154)],[s,X(16763194)],[c,X(8014372)]].map(([t,n])=>{let r=new Ji(t,n,this.flowers.length);return r.castShadow=!0,r.frustumCulled=!1,e.group.add(r),r}),this.write()}write(){let{m:e,q:t,tilt:n,e:r,p:i,s:a,axis:o}=this,[s,c,l,u]=this.meshes;this.flowers.forEach((d,f)=>{o.set(d.bz,0,-d.bx),n.setFromAxisAngle(o,d.bend*1.15),i.set(d.x,d.y,d.z),e.compose(i,n,a.set(1,d.h,1)),s.setMatrixAt(f,e),r.set(0,d.leafYaw,0),t.setFromEuler(r).premultiply(n),e.compose(i,t,a.set(1,1,1)),c.setMatrixAt(f,e),i.set(0,d.h,0).applyQuaternion(n),i.x+=d.x,i.y+=d.y,i.z+=d.z,r.set(.25+d.bend*.6,d.yaw,0),t.setFromEuler(r).premultiply(n),e.compose(i,t,a.set(1,1,1)),l.setMatrixAt(f,e),u.setMatrixAt(f,e)});for(let e of this.meshes)e.instanceMatrix.needsUpdate=!0}update(e,t,n,r,i){if(this.cooldown-=e,!(!r||Math.hypot(r.pos.x-this.cx,r.pos.z-this.cz)>45)){for(let t of this.flowers){let n=Math.atan2(r.pos.x-t.x,r.pos.z-t.z),a=Math.atan2(Math.sin(n-t.yaw),Math.cos(n-t.yaw));t.yaw+=a*Math.min(1,e*t.lag);let o=t.x-r.pos.x,s=t.z-r.pos.z,c=Math.hypot(o,s),l=c<r.radius+.5;l?(t.bx=o/(c||1),t.bz=s/(c||1),t.bend+=(1-t.bend)*Math.min(1,e*14),t.bv=0,!t.touching&&this.cooldown<=0&&(i.sound.pop(),this.cooldown=.18)):(t.bv+=(-30*t.bend-4*t.bv)*e,t.bend+=t.bv*e),t.touching=l}this.write()}}},dh={id:`farm`,name:`Farm`,emoji:`🐄`,card:[`#bff0a0`,`#7fd36a`],env:{skyTop:7652095,skyHorizon:16643036,skyBottom:13625536,fogNear:70,fogFar:200,sun:16773590,sunIntensity:2.6,hemiSky:14939135,hemiGround:10276728,hemiIntensity:1.6},terrain:{amp:1,base:0,edge:(e,t)=>np(t+1,t+40,e)*14},relief:{hills:4,mountains:2,mountainHeight:[17,24],mesas:1,mesaHeight:[4.5,6],cliffBand:4.5,river:{kind:`splash`,color:6080236},ramps:4,cliff:12098680,bed:13482380,bridge:{deck:11828302,rail:16774888,post:9067068},ramp:[16767050,16747100]},paintGround(e,t,n,r,i,a){a.setHex(9425258).lerp(Qm,r),i>.68&&a.lerp($m,(i-.68)*2.2),n>3&&a.lerp(eh,Math.min(1,(n-3)/8))},road:{color:15124112,edge:13214830,width:4.6},dust:15985366,item:`apple`,beam:16767050,build(e){let{rng:t,world:n}=e,r=(n,r,i,a,o,s)=>{for(let c=0;c<r;c++){let r=e.place(1.2,{near:{x:i,z:a,radius:o}});r&&e.add(new om(n,r.x,r.z,s,t))}},i=lm(e,7,{minR:12});if(i){let{x:t,z:n,yaw:a}=i;e.flatten(t,n,6.5,4),e.box(nh(),t,n,2.6,3.1,a),e.solid(rh(),t+Math.cos(a)*4.3,n-Math.sin(a)*4.3,1.3,{yaw:0});let o=t-Math.cos(a)*5.2+Math.sin(a)*1.5,s=n+Math.sin(a)*5.2+Math.cos(a)*1.5;e.flatten(o,s,1.8,2),e.box(lh(),o,s,1,.85,a),r(`chicken`,5,o,s,7,6),r(`cow`,3,t,n,15,9)}let a=null;for(let t=0;t<8;t++){let t=e.place(4,{minR:22});t&&(!a||e.terrain.height(t.x,t.z)>e.terrain.height(a.x,a.z))&&(a=t)}if(a){e.flatten(a.x,a.z,2.4,3);let{g:t,sails:n}=sh();e.solid(t,a.x,a.z,1.75,{yaw:Math.atan2(-a.x,-a.z)}),e.add(new ch(n,a.x,a.z))}for(let t=0;t<2;t++){let t=e.place(8);if(!t)continue;let n=_m(e,t.x,t.z,6.5,`splash`);ah(e,t.x,t.z,n,5.2)}for(let n=0;n<e.n(2.2);n++){let i=e.place(4.5,{minR:10});if(!i)continue;let a=t.range(2.6,3.6);dm(e,i.x,i.z,a),n%3<2&&r(`pig`,2+t.int(2),i.x,i.z,a+4,a+3)}for(let n=0;n<e.n(1.6);n++){let n=e.place(5,{minR:12});n&&r(`sheep`,4+t.int(2),n.x,n.z,6,8)}for(let t=0;t<2;t++){let t=e.place(7.5,{minR:14});t&&(e.occupy(t.x,t.z,7.5),e.add(new uh(e,t.x,t.z,6.5)))}for(let t=0;t<e.n(7);t++){let t=e.place(1.6);t&&e.solid($(ih()),t.x,t.z,1,{wobble:!0,stiffness:1.6})}let o=pf(()=>af(t,th),12,t);for(let t=0;t<e.n(72);t++){let t=e.place(1.4);t&&e.solid(o(),t.x,t.z,.55,{wobble:!0})}for(let n=0;n<e.n(11);n++){let n=e.place(1.2);n&&e.solid(cf(t,12104360,t.range(.7,1.1)),n.x,n.z,.9)}for(let t=0;t<e.n(3);t++){let t=e.place(1.5,{nearRoad:6});t&&e.add(new Hp(`play`,t.x,t.z))}e.scatter(uf([16748465,16777215,16765786,12950527,16743019]),e.n(600),{scale:[.8,1.5]}),e.scatter([{geo:df(),mat:X(6270540,!0)}],e.n(650),{scale:[.8,1.6]}),oh(e,n),fm(e,`round`,300,n.R+4,n.R+60,th),sm(e,32),e.add(new pm(e.group,t,22,n.R))}},fh=new W(4890188),ph=new W(11061354),mh=new W(4165448),hh=[4168266,5221970,3115590,6078298,4761688],gh=9068608;function _h(e,t=e.range(3,4)){let n=new U,r=X(gh);n.add(Q(new q(.26,.42,t,7),r,[0,t/2,0]));for(let t=0;t<3;t++){let i=t/3*Math.PI*2+e.range(0,1),a=Q(new Fa(.22,1.2,5),r,[Math.cos(i)*.35,.4,Math.sin(i)*.35]);a.rotation.set(Math.sin(i)*.6,0,-Math.cos(i)*.6),n.add(a)}for(let r=0;r<5;r++){let i=e.range(0,Math.PI*2),a=r===0?0:e.range(.8,1.4),o=e.range(1.2,1.8);n.add(Q(new ns(o,1).scale(1,.62,1),X(e.pick(hh),!0),[Math.cos(i)*a,t+e.range(-.2,.7),Math.sin(i)*a]))}for(let r=0;r<3;r++){let r=e.range(0,Math.PI*2),i=e.range(1.4,2.8),a=Math.cos(r)*1.5,o=Math.sin(r)*1.5;n.add(Q(new q(.035,.035,i,4),X(5940810),[a,t-.3-i/2,o])),n.add(Q(new J(.14,6,4).scale(1,.4,1.6),X(7128154),[a,t-.3-i,o]))}return n}function vh(e){let t=new U,n=e.range(1.3,1.9);t.add(Q(new q(.13,.2,n,7),X(8171082),[0,n/2,0]));let r=new J(.5,10,4).scale(.5,.05,1.9).translate(0,0,.95);for(let i=0;i<6;i++){let a=Q(r,X(e.pick([7128154,6076506,8377194])),[0,n,0]);a.rotation.set(-.25-e.range(0,.4),i/6*Math.PI*2+e.range(-.2,.2),0,`YXZ`),a.rotation.x=e.range(-.55,.1),t.add(a)}for(let e=0;e<5;e++){let r=Q(new Na(.06,.28,2,6),X(16767050),[.2+e%2*.08,n-.25-e*.07,(e-2)*.07]);r.rotation.z=.5,t.add(r)}return t}function yh(){let e=[];for(let t=0;t<6;t++){let n=new J(.3,7,3).scale(.45,.06,2.2).translate(0,0,.6);n.rotateX(-.6),n.rotateY(t/6*Math.PI*2),e.push(n.toNonIndexed())}return Zd(e)}function bh(){let e=new U,t=[13221524,12366471,13945503,11774333],n=[9,7.2,5.4,3.6];n.forEach((n,r)=>e.add(Q(new K(n,1.3,n),X(t[r]),[0,r*1.3+.65,0])));for(let t=0;t<10;t++)e.add(Q(new K(2.2,(t+1)*.52,.28),X(t%2?14274470:13616538),[0,(t+1)*.26,4.5-(t+.5)*.27+.27]));e.add(Q(new K(2.6,1.8,2.6),X(13945503),[0,6.1,0])),e.add(Q(new K(3.1,.35,3.1),X(12366471),[0,7.15,0])),e.add(Q(new K(2.2,.3,2.2),X(13221524),[0,7.45,0])),e.add(Q(new K(.9,1.3,.1),X(4864554),[0,5.85,1.31]));for(let t of[-.9,.9])e.add(Q(new J(.22,10,8),X(16767050),[t,7,1.36]));let r=[7128154,6076506,8377194];return n.forEach((t,n)=>{for(let i=0;i<5;i++){let a=i/5*Math.PI*2+n,o=t/2,s=Math.max(-o,Math.min(o,Math.cos(a)*o*1.3)),c=Math.max(-o,Math.min(o,Math.sin(a)*o*1.3));c>o-.3&&Math.abs(s)<1.4||(e.add(Q(new J(.55,8,6).scale(1,.35,1),X(r[i%3]),[s,n*1.3+1.3,c])),e.add(Q(new q(.05,.05,1.2,4),X(5940810),[s*1.02,n*1.3+.7,c*1.02])))}}),$(e)}var xh=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Sh=`
uniform float time;
varying vec2 vUv;
void main() {
  float lane = sin(vUv.x * 37.0 + sin(vUv.x * 11.0) * 2.0) * 0.5 + 0.5;
  float flow = fract(vUv.y * 2.5 + time * (1.4 + lane * 0.6) + lane * 0.7);
  float streak = smoothstep(0.55, 0.95, flow) * (0.5 + lane * 0.5);
  vec3 c = mix(vec3(0.5, 0.86, 0.94), vec3(1.0), streak * 0.85 + (1.0 - vUv.y) * 0.25);
  float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
  gl_FragColor = vec4(c, 0.9 * edge);
}`;function Ch(e,t,n){let{rng:r}=e,i=cm(e.world,t,n).yaw,a=_m(e,t,n,6.5,`splash`,6081240,!1),o=-Math.sin(i),s=-Math.cos(i),c=Math.cos(i),l=-Math.sin(i),u=new U,d=a+6.3;for(let i=-2;i<=2;i++){for(let e=0;e<3;e++){let d=8.2+r.range(-.4,.8)+e*.6,f=i*2.4+r.range(-.4,.4),p=t+o*d+c*f,m=n+s*d+l*f,h=(Math.abs(i)===2?2:2.7)-e*.35,g=a-.5+e*2.6*(1-Math.abs(i)*.18);u.add(Q(new La(h,1).scale(1,.9,1),X(r.pick([10132106,9408384,11052696]),!0),[p,g+h*.6,m])),e===2&&u.add(Q(new J(h*.7,8,6).scale(1,.35,1),X(6076506),[p,g+h*1.35,m]))}let d=t+o*8.6+c*i*2.4,f=n+s*8.6+l*i*2.4;e.world.colliders.push({kind:`circle`,x:d,z:f,r:2.1,wobble:null}),e.occupy(d,f,3)}e.group.add($(u));let f=d-a+.4,p=new vs({uniforms:{time:{value:0}},vertexShader:xh,fragmentShader:Sh,transparent:!0,depthWrite:!1,side:2}),m=new G(new is(3.4,f,1,1),p),h=t+o*5.6,g=n+s*5.6;m.position.set(h,a+f/2-.3,g),m.rotation.set(-.12,i,0,`YXZ`),m.renderOrder=2,e.group.add(m);let _=new U;for(let e=0;e<7;e++)_.add(Q(new J(r.range(.45,.8),10,6).scale(1,.35,1),X(16777215),[(e-3)*.55,0,r.range(-.3,.3)],{cast:!1}));let v=$(_,{cast:!1});v.position.set(t+o*5,a+.02,n+s*5),v.rotation.y=i,e.group.add(v);let y=[16739179,16755021,16769126,9234842,7651580,11638780],b=new U;y.forEach((e,t)=>b.add(Q(new cs(7.4-t*.32,.17,4,40,Math.PI),X(e))));let x=new G($(b,{cast:!1}).geometry,new Ti({vertexColors:!0,transparent:!0,opacity:.32,depthWrite:!1}));x.position.set(t+o*1.5,a-.6,n+s*1.5),x.rotation.y=i,x.renderOrder=3,e.group.add(x);let S=0,C=new B(t+o*5,a+.2,n+s*5),w=new B;e.add({update:(e,r,i,a,u)=>{p.uniforms.time.value=r,v.scale.setScalar(1+Math.sin(r*5)*.06),a&&Math.hypot(a.pos.x-t,a.pos.z-n)>50||(S-=e,S<=0&&(S=.09,w.copy(C).addScaledVector(new B(c,0,l),(Math.random()-.5)*3),u.effects.puff(w,16055807,.5+Math.random()*.3,new B((Math.random()-.5)*1.5-o*1.2,1.2+Math.random(),(Math.random()-.5)*1.5-s*1.2))))}})}function wh(){let e=new U,t=Z(9067068),n=Z(15779994);e.add(Q(new J(.34,12,10).scale(1,1.15,.9),t,[0,.4,0])),e.add(Q(new J(.22,12,10).scale(1,1.1,.6),n,[0,.38,.17])),e.add(Q(new J(.28,14,10),t,[0,.9,0])),e.add(Q(new J(.2,12,10).scale(1.15,.85,.6),n,[0,.85,.17]));for(let r of[-1,1]){e.add(Q(new J(.1,10,8).scale(1,1,.5),n,[r*.28,.95,0])),e.add(Q(new J(.045,8,6),Z(2759184),[r*.08,.95,.27]));let i=Q(new Na(.07,.3,2,6),t,[r*.18,.12,.18]);i.rotation.x=Math.PI/2,e.add(i)}e.add(Q(new cs(.22,.045,6,16,Math.PI*1.4),t,[0,.3,-.42]));let r=[];for(let n of[-1,1]){let i=Q(new Na(.065,.38,2,6).translate(0,-.24,0),t,[n*.3,.62,.02]);i.rotation.z=n*.3,r.push(i),e.add(i)}return mf(e,r),{g:e,arms:r}}var Th=class{g;arms;x;z;treeYaw;phase;hopY=0;hopV=0;cooldown=0;spin=0;constructor(e,t,n,r,i,a){this.g=e,this.arms=t,this.x=n,this.z=r,this.treeYaw=i,this.phase=a}update(e,t,n,r,i){this.cooldown-=e;let a=r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0;a<9&&this.cooldown<=0&&this.hopY===0&&(this.hopV=4.5,this.cooldown=2.2,i.sound.animal(`ooh`)),(this.hopV!==0||this.hopY>0)&&(this.hopV-=14*e,this.hopY+=this.hopV*e,this.spin+=e*9,this.hopY<=0&&(this.hopY=0,this.hopV=0,this.spin=0)),this.g.position.y=this.hopY,this.g.rotation.y=this.spin+(r&&a<20?Math.atan2(r.pos.x-this.x,r.pos.z-this.z)-this.treeYaw:Math.sin(t*.5+this.phase)*.6+1.2);let o=this.hopY>0||a<12;this.arms.forEach((e,n)=>{let r=n===0?-1:1;e.rotation.z=r*(o?2.6+Math.sin(t*14+n)*.4:.3+Math.sin(t*1.6+this.phase+n)*.15)})}};function Eh(e,t,n){let{rng:r}=e,i=r.range(4.2,4.8),a=_h(r,i),o=i*.62,s=Q(new q(.1,.16,2,6),X(gh),[.95,o,0]);s.rotation.z=Math.PI/2-.15,a.add(s);let c=new U;c.add($(a));let{g:l,arms:u}=wh(),d=new U;d.position.set(1.4,o+.2,0),d.scale.setScalar(1.45),d.add(l),c.add(d);let f=r.range(0,Math.PI*2);e.solid(c,t,n,.6,{wobble:!0,yaw:f});let p=t+Math.cos(f)*1.4,m=n-Math.sin(f)*1.4;e.add(new Th(l,u,p,m,f,r.range(0,6)))}var Dh=[16731469,4045055,4054148,16765501,16747069,11824127];function Oh(e){let t=new U,n=Z(e);t.add(Q(new J(.2,12,10).scale(.85,1,1.3),n)),t.add(Q(new J(.15,12,10),n,[0,.17,.2])),t.add(Q(new Fa(.06,.16,6).rotateX(Math.PI/2+.6),Z(16769162),[0,.13,.36]));for(let e of[-1,1])t.add(Q(new J(.035,6,4),Z(2236962),[e*.1,.21,.29]));t.add(Q(new K(.12,.03,.5),Z(Dh[(Dh.indexOf(e)+1)%Dh.length]),[0,-.02,-.42]));let r=[];for(let n of[-1,1]){let i=Q(new K(.5,.03,.26).translate(n*.25,0,0),Z(Dh[(Dh.indexOf(e)+2)%Dh.length]),[n*.12,.05,-.02]);r.push(i),t.add(i)}return mf(t,r),{g:t,wings:r}}var kh=class{x;z;birds=[];flying=0;squawkT=0;constructor(e,t,n,r,i){this.x=n,this.z=r;for(let a=0;a<6;a++){let{g:o,wings:s}=Oh(Dh[a]),c=a/6*Math.PI*2,l=new B(n+Math.cos(c)*1.1,i+t.range(-.15,.25),r+Math.sin(c)*1.1);o.position.copy(l),o.rotation.y=c+Math.PI/2,e.add(o),this.birds.push({g:o,wings:s,perch:l,a:c,rad:t.range(5,9),h:t.range(2,5),speed:t.range(1.1,1.6),k:0})}}update(e,t,n,r,i){(r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0)<13&&this.flying<=0&&(this.flying=8,this.squawkT=0),this.flying>0&&(this.flying-=e,this.squawkT-=e,this.squawkT<=0&&(this.squawkT=.7+Math.random()*.9,i.sound.animal(`squawk`)));let a=this.flying>.6;for(let n of this.birds){n.k+=(+!!a-n.k)*Math.min(1,e*(a?2.5:1.2)),n.a+=e*n.speed*n.k;let r=this.x+Math.cos(n.a)*n.rad,i=this.z+Math.sin(n.a)*n.rad,o=n.perch.y+n.h+Math.sin(t*2+n.a)*.5;n.g.position.set(Wt.lerp(n.perch.x,r,n.k),Wt.lerp(n.perch.y,o,n.k),Wt.lerp(n.perch.z,i,n.k)),n.k>.05&&(n.g.rotation.y=-n.a+Math.PI);let s=n.k>.05?Math.sin(t*16+n.a*3)*.8:-.1+Math.sin(t*2+n.a)*.05;n.wings[0].rotation.z=s,n.wings[1].rotation.z=-s,n.g.rotation.z=n.k*.3}}},Ah=class{petals;head;x;z;color;open=0;want=0;stay=0;m=new H;q=new Gt;e=new wn(0,0,0,`YXZ`);p=new B;s=new B(1,1,1);constructor(e,t,n,r,i){this.petals=e,this.head=t,this.x=n,this.z=r,this.color=i,this.write()}write(){let e=this.petals.count;for(let t=0;t<e;t++)this.e.set(-1.25+this.open*1.12,t/e*Math.PI*2,0),this.q.setFromEuler(this.e),this.p.set(0,this.head,0),this.petals.setMatrixAt(t,this.m.compose(this.p,this.q,this.s));this.petals.instanceMatrix.needsUpdate=!0}update(e,t,n,r,i){(r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0)<7?(this.want===0&&(i.sound.sparkle(),i.effects.burst(new B(this.x,n.terrain.height(this.x,this.z)+this.head+.4,this.z),[16769126,16777215,this.color],16,3)),this.want=1,this.stay=4):(this.stay-=e)<=0&&(this.want=0);let a=this.open;this.open+=(this.want-this.open)*Math.min(1,e*(this.want?3.5:.8)),Math.abs(this.open-a)>1e-4&&this.write()}};function jh(e,t,n,r){let i=2.4,a=new U;a.add(Q(new q(.12,.18,i,7),X(5940810),[0,i/2,0]));for(let e of[-1,1]){let t=Q(new J(.5,10,4).scale(.5,.06,1.8).translate(0,0,.8),X(6076506),[0,.6+e*.15,0]);t.rotation.set(-.4,e>0?.4:3.6,0,`YXZ`),a.add(t)}a.add(Q(new J(.42,14,10).scale(1,.6,1),X(16767050),[0,2.4499999999999997,0])),a.add(Q(new q(.4,.25,.3,12),X(5940810),[0,2.25,0]));let o=new U;o.add($(a));let s=new Ji(new J(.6,12,6).scale(.9,.12,1.7).translate(0,0,.95),X(r),5);s.castShadow=!0,s.frustumCulled=!1,o.add(s),e.solid(o,t,n,.4,{wobble:!0,stiffness:.8}),e.add(new Ah(s,i,t,n,r))}function Mh(){let e=new U,t=X(10725567),n=new U;n.add(Q(new J(1.5,20,14).scale(1,.85,1.3),t,[0,2.2,0]));for(let[e,r]of[[-.75,.85],[.75,.85],[-.75,-.85],[.75,-.85]])n.add(Q(new q(.4,.42,1.6,10),t,[e,.8,r])),n.add(Q(new q(.43,.43,.12,10),X(16051936),[e,.06,r]));n.add(Q(new J(.95,18,12),t,[0,2.8,1.75]));for(let e of[-1,1]){n.add(Q(new J(.11,10,8),X(2763315),[e*.45,3.05,2.55])),n.add(Q(new J(.04,6,4),X(16777215),[e*.47,3.09,2.64]));let t=Q(new Fa(.09,.55,8),X(16775920),[e*.38,2.25,2.45]);t.rotation.x=1.9,n.add(t)}n.add(Q(new q(.04,.06,.7,5),t,[0,2,-1.95])),e.add($(n));let r=[];for(let t of[-1,1]){let n=new G(new q(.85,.85,.08,18).rotateZ(Math.PI/2).translate(0,0,-.6),X(12106960));n.position.set(t*.8,2.95,1.6),n.castShadow=!0,n.add(Q(new q(.62,.62,.02,16).rotateZ(Math.PI/2).translate(-t*.05,0,-.55),X(16105679),void 0,{cast:!1})),r.push(n),e.add(n)}let i=[],a=e,o=new B(0,2.45,2.55);for(let e=0;e<6;e++){let n=new U;e===0?n.position.copy(o):n.position.set(0,-.36,0);let r=.27-e*.025;n.add(Q(new q(r,r-.02,.4,10).translate(0,-.18,0),t)),a.add(n),i.push(n),a=n}let s=new Vn;return s.position.set(0,-.4,0),a.add(s),{g:e,ears:r,trunk:i,tip:s}}var Nh=class{x;z;root;ears;trunk;tip;state=`idle`;t=0;cooldown=0;raise=0;dropT=0;tipPos=new B;constructor(e,t,n,r){this.x=e,this.z=t;let i=Mh();this.root=i.g,this.ears=i.ears,this.trunk=i.trunk,this.tip=i.tip,this.root.position.set(e,n,t),this.root.rotation.y=r}update(e,t,n,r,i){this.t+=e,this.cooldown-=e;let a=r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0;if(r&&a<16){let t=Math.atan2(r.pos.x-this.x,r.pos.z-this.z),n=Math.atan2(Math.sin(t-this.root.rotation.y),Math.cos(t-this.root.rotation.y));this.root.rotation.y+=n*Math.min(1,e*1.2)}switch(this.state){case`idle`:r&&a<10&&a>3.5&&this.cooldown<=0&&(this.state=`raise`,this.t=0,i.sound.animal(`trumpet`));break;case`raise`:this.t>.8&&(this.state=`spray`,this.t=0,i.sound.whoosh(1.2));break;case`spray`:if(r){for(this.dropT-=e,this.tip.getWorldPosition(this.tipPos);this.dropT<=0;){this.dropT+=.02;let e=.8+Math.random()*.15,t=new B((r.pos.x-this.tipPos.x)/e+(Math.random()-.5)*1.2,(r.pos.y+1.2-this.tipPos.y+6*e*e)/e,(r.pos.z-this.tipPos.z)/e+(Math.random()-.5)*1.2);i.effects.drop(this.tipPos,t)}this.t>.7&&a<12&&r.wash()}this.t>1.8&&(this.state=`lower`,this.t=0);break;case`lower`:this.t>1&&(this.state=`idle`,this.cooldown=5)}let o=+(this.state===`raise`||this.state===`spray`);this.raise+=(o-this.raise)*Math.min(1,e*3),this.trunk.forEach((e,n)=>{let r=Math.sin(t*1.3-n*.5)*.08;e.rotation.x=Wt.lerp(-.04+r,n<2?-.3:-.5,this.raise),e.rotation.z=Math.sin(t*.9-n*.4)*.06*(1-this.raise)});let s=Math.sin(t*(this.raise>.3?7:2))*(.25+this.raise*.25);this.ears[0].rotation.y=.2+s,this.ears[1].rotation.y=-.2-s}},Ph={id:`jungle`,name:`Jungle`,emoji:`🐒`,card:[`#c8f5a8`,`#3fb86a`],env:{skyTop:7128296,skyHorizon:15398870,skyBottom:12116128,fogNear:55,fogFar:185,sun:16773320,sunIntensity:2.5,hemiSky:15005920,hemiGround:5937744,hemiIntensity:1.6},terrain:{amp:1.5,base:0,edge:(e,t)=>np(t+1,t+40,e)*16},relief:{hills:4,mountains:2,mountainHeight:[17,23],mesas:1,mesaHeight:[4.5,6],cliffBand:4.5,river:{kind:`splash`,color:5227192,depth:3.6},ramps:5,cliff:10127978,bed:12101498,peak:4165448,bridge:{deck:11040586,rail:14267002,post:8016434},ramp:[16769354,6078298]},paintGround(e,t,n,r,i,a){a.setHex(6469720).lerp(fh,r),i>.72&&a.lerp(ph,(i-.72)*2.4),n>3&&a.lerp(mh,Math.min(1,(n-3)/8))},road:{color:14262374,edge:11762248,width:4.6},dust:15257504,item:`banana`,beam:16769354,build(e){let{rng:t,world:n}=e,r=n.R,i=lm(e,7.5,{minR:12});i&&(e.flatten(i.x,i.z,7,4),e.box(bh(),i.x,i.z,4.6,4.6,i.yaw));let a=e.place(14,{minR:18});a&&Ch(e,a.x,a.z);for(let r=0;r<e.n(1.5);r++){let i=e.place(5,{minR:10});if(!i)continue;let a=t.range(3,3.8);if(dm(e,i.x,i.z,a),r<3){let n=t.range(0,Math.PI);for(let r of[-1,1])e.add(new om(`hippo`,i.x+Math.cos(n)*r*a*.4,i.z+Math.sin(n)*r*a*.4,a*.7,t))}if(r===0)for(let r=0;r<12;r++){let r=t.range(0,Math.PI*2),o=i.x+Math.cos(r)*(a+5),s=i.z+Math.sin(r)*(a+5);if(!e.isFree(o,s,2.4))continue;e.flatten(o,s,2.2,2);let c=e.terrain.height(o,s);e.add(new Nh(o,s,c,Math.atan2(i.x-o,i.z-s))),n.colliders.push({kind:`circle`,x:o,z:s,r:2,wobble:null}),e.occupy(o,s,3.5);break}}let o=e.place(3,{minR:14});if(o){let n=_h(t,7);n.scale.setScalar(1.25);let r=new dr().setFromObject(n).max.y;e.solid($(n),o.x,o.z,.8,{wobble:!0,stiffness:2}),e.add(new kh(e.group,t,o.x,o.z,e.terrain.height(o.x,o.z)+r-.9))}for(let t=0;t<e.n(2);t++){let t=e.place(1.8,{minR:10,nearRoad:7});t&&Eh(e,t.x,t.z)}let s=[16734858,16747069,13196031,16739179,16758861,5945599];for(let t=0;t<e.n(3);t++){let n=e.place(2.2,{nearRoad:5});n&&jh(e,n.x,n.z,s[t%s.length])}let c=pf(()=>_h(t),12,t);for(let t=0;t<e.n(100);t++){let t=e.place(1.6);t&&n.roadDist(t.x,t.z)>n.roadHalf+4&&e.solid(c(),t.x,t.z,.55,{wobble:!0})}let l=pf(()=>vh(t),8,t);for(let t=0;t<e.n(38);t++){let n=e.place(1.2,{nearRoad:t%2?5:void 0});n&&e.solid(l(),n.x,n.z,.3,{wobble:!0,stiffness:.7})}for(let n=0;n<e.n(9);n++){let n=e.place(1.2);n&&e.solid(cf(t,t.pick([10135690,11052696]),t.range(.7,1.1)),n.x,n.z,.9)}for(let t=0;t<e.n(3);t++){let t=e.place(1.5,{nearRoad:6});t&&e.add(new Hp(`play`,t.x,t.z))}e.scatter([{geo:yh(),mat:X(16777215),colors:[5221970,6078298,4168266]}],e.n(550),{scale:[.8,1.6]}),e.scatter(uf([16734858,16765501,16747069,13196031,16777215]),e.n(420),{scale:[.8,1.5]}),e.scatter([{geo:df(),mat:X(4168266,!0)}],e.n(700),{scale:[.9,1.8]}),fm(e,`round`,360,r+4,r+60,hh),sm(e,24),e.add(new pm(e.group,t,22,r))}},Fh=new W(12432854),Ih=new W(15262964),Lh=new W(10459071),Rh=new W(15855354),zh=new W(11774927),Bh=[16743129,8052991,11832575,8060865,16769146,16752250,9215743];function Vh(e,t){return new vs({uniforms:{color:{value:new W(e)},strength:{value:t}},vertexShader:`varying float vA; void main(){ vA = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 color; uniform float strength; varying float vA; void main(){ gl_FragColor = vec4(color, strength * (0.25 + 0.75 * vA)); }`,transparent:!0,depthWrite:!1,side:2})}function Hh(){let e=new U;e.add(Q(new q(2.9,3.2,.5,20),X(10196656),[0,.25,0])),e.add(Q(new q(2,2,.06,20),X(16767050),[0,.52,0])),e.add(Q(new q(1.7,1.7,.08,20),X(10196656),[0,.53,0]));let t=X(16739179),n=X(16448255);for(let[n,r]of[[-3.6,-.5],[-4.6,-.5],[-3.6,.5],[-4.6,.5]])e.add(Q(new K(.16,9,.16),t,[n,4.5,r]));for(let r=0;r<9;r++)e.add(Q(new K(1.2,.12,1.2),r%2?t:n,[-4.1,.8+r,0]));return e.add(Q(new K(2.2,.18,.3),n,[-2.6,6.5,0])),$(e)}function Uh(){let e=new U,t=X(16448255),n=X(16734827);e.add(Q(new q(.95,1.05,4.6,20),t,[0,2.9,0])),e.add(Q(new Fa(.95,2,20),n,[0,6.2,0])),e.add(Q(new J(.16,10,8),n,[0,7.2,0])),e.add(Q(new q(1.08,1.08,.3,20),n,[0,1.6,0])),e.add(Q(new q(.99,.99,.22,20),X(8052991),[0,4.6,0])),e.add(Q(new q(.7,.9,.7,16),X(7104640),[0,.35,0]));for(let t=0;t<3;t++){let r=new U;r.rotation.y=t/3*Math.PI*2;let i=new ho;i.moveTo(0,0),i.lineTo(1.1,-.6),i.lineTo(1.1,.4),i.lineTo(0,2),i.closePath(),r.add(Q(new $o(i,{depth:.14,bevelEnabled:!1}).translate(.85,.9,-.07),n)),e.add(r)}let r=new U;r.add($(e));let i=new U;for(let e of[3.3,4]){let t=Q(new Pa(.3,16),Yd(12448511),[0,e+.1,1],{cast:!1});i.add(t),i.add(Q(new cs(.3,.06,6,16),X(12038860),[0,e+.1,.99]))}r.add(i);let a=new U;return a.add(Q(new Fa(.7,2.6,14).rotateX(Math.PI),Yd(16757575),[0,-1.2,0],{cast:!1})),a.add(Q(new Fa(.42,1.7,12).rotateX(Math.PI),Yd(16774056),[0,-.8,0],{cast:!1})),a.visible=!1,r.add(a),{g:r,flame:a,windows:i}}var Wh=class{rocket;flame;lamps;x;z;baseY;state=`idle`;t=0;n=0;y=0;puffT=0;constructor(e,t,n,r,i,a){this.rocket=e,this.flame=t,this.lamps=n,this.x=r,this.z=i,this.baseY=a}lamp(e){this.lamps.forEach((t,n)=>t.color.setHex(n<e?[16734810,16767050,7077770][n]:5591146))}update(e,t,n,r,i){let a=r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0;this.t+=e;let o=new B(this.x,this.baseY+.4,this.z);switch(this.state){case`idle`:a<11&&(this.state=`count`,this.t=0,this.n=0,i.sound.countdown(3),this.lamp(1));break;case`count`:this.rocket.position.x=Math.sin(t*60)*.03*this.n,this.t>1&&(this.t=0,this.n++,this.n<3?(i.sound.countdown(3-this.n),this.lamp(this.n+1)):(i.sound.countdown(0),i.sound.whoosh(2.6),this.state=`up`,this.flame.visible=!0)),Math.random()<e*8*this.n&&i.effects.puff(o,15262964,.5,new B((Math.random()-.5)*4,.6,(Math.random()-.5)*4));break;case`up`:if(this.y=1.6*this.t*this.t+this.t,this.rocket.position.x=0,this.puffT-=e,this.puffT<=0){this.puffT=.05;let e=new B(this.x,this.baseY+this.y+.2,this.z);i.effects.puff(e,this.t<1.5?16777215:14275562,.5+Math.random()*.3,new B((Math.random()-.5)*3,-2,(Math.random()-.5)*3))}this.y>90&&(this.state=`away`,this.t=0,this.flame.visible=!1,this.lamp(0));break;case`away`:this.t>4&&(this.state=`down`,this.t=0,this.flame.visible=!0);break;case`down`:{let t=Math.min(1,this.t/8);this.y=90*(1-t)*(1-t)*(1-t),this.flame.scale.setScalar(.5+(1-t)*.3),t>.85&&Math.random()<e*20&&i.effects.puff(o,15262964,.5,new B((Math.random()-.5)*5,.5,(Math.random()-.5)*5)),t>=1&&(this.state=`rest`,this.t=0,this.y=0,this.flame.visible=!1,this.flame.scale.setScalar(1),i.sound.boing(.6));break}case`rest`:this.t>5&&a>15&&(this.state=`idle`)}this.flame.visible&&(this.flame.scale.y=(this.state===`down`?.6:1)*(.85+Math.sin(t*40)*.15)),this.rocket.position.y=this.y}};function Gh(){let e=new U;e.add(Q(new J(2.6,28,12).scale(1,.28,1),Z(14080488))),e.add(Q(new cs(2.55,.16,8,40).rotateX(Math.PI/2),Z(10133696))),e.add(Q(new J(1.1,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.6,1),Z(10133696),[0,-.5,0])),e.add(Q(new J(.42,14,10),Z(9363578),[0,.95,0]));for(let t of[-1,1])e.add(Q(new J(.12,10,8),Z(16777215),[t*.16,1.05,.34])),e.add(Q(new J(.06,8,6),Z(2236962),[t*.16,1.05,.44])),e.add(Q(new q(.03,.03,.4,5),Z(9363578),[t*.2,1.45,0])),e.add(Q(new J(.08,8,6),Z(16743129),[t*.2,1.68,0]));let t=new U;t.add($(e,{shiny:!0}));let n=new G(new J(1.25,20,10,0,Math.PI*2,0,Math.PI/2),new bs({color:12580095,transparent:!0,opacity:.35,shininess:120,specular:16777215,depthWrite:!1}));n.position.y=.55,t.add(n);let r=new Ji(new J(.2,10,8),new Ti,10),i=new H;for(let e=0;e<10;e++){let t=e/10*Math.PI*2;r.setMatrixAt(e,i.makeTranslation(Math.cos(t)*2.2,.05,Math.sin(t)*2.2)),r.setColorAt(e,new W(Bh[e%Bh.length]))}t.add(r);let a=new G(new q(1,3.2,1,24,1,!0).translate(0,-.5,0),Vh(13238233,.32));return a.renderOrder=6,a.visible=!1,t.add(a),{g:t,lights:r,beam:a}}var Kh=class{rng;R;root;lights;beam;pos=new B;target=new B;mode=`roam`;t=0;sparkT=0;blipT=0;beamOn=0;c=new W;constructor(e,t,n,r){this.rng=e,this.R=t;let i=Gh();this.root=i.g,this.lights=i.lights,this.beam=i.beam,this.pos.set(n,14,r),this.pickSpot()}pickSpot(){let e=this.rng.range(0,Math.PI*2),t=Math.sqrt(this.rng.next())*(this.R-10);this.target.set(Math.cos(e)*t,0,Math.sin(e)*t)}update(e,t,n,r,i){this.t+=e;let a=r?Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z):1/0;this.mode===`roam`&&r&&a<22&&this.t>4?(this.mode=`watch`,this.t=0,i.sound.animal(`blip`)):this.mode===`watch`&&(this.t>9||!r)?(this.mode=`bored`,this.t=0,this.pickSpot()):this.mode===`bored`&&this.t>10&&(this.mode=`roam`,this.t=0),this.mode===`watch`&&r?this.target.set(r.pos.x-Math.sin(r.heading)*1.5,0,r.pos.z-Math.cos(r.heading)*1.5):Math.hypot(this.target.x-this.pos.x,this.target.z-this.pos.z)<3&&this.pickSpot();let o=this.target.x-this.pos.x,s=this.target.z-this.pos.z,c=Math.hypot(o,s)||1,l=this.mode===`watch`?Math.min(14,c*1.6):4,u=Math.min(c,l*e);this.pos.x+=o/c*u,this.pos.z+=s/c*u;let d=n.terrain.height(this.pos.x,this.pos.z),f=this.mode===`watch`?7.5:13;this.pos.y+=(d+f-this.pos.y)*Math.min(1,e*1.5),this.root.position.set(this.pos.x,this.pos.y+Math.sin(t*1.8)*.35,this.pos.z),this.root.rotation.y+=e*.8,this.root.rotation.z=Math.sin(t*1.3)*.06,this.root.rotation.x=Math.cos(t*1.1)*.06;for(let e=0;e<10;e++){let n=(Math.sin(t*6-e*.9)+1)/2;this.lights.setColorAt(e,this.c.setHex(Bh[e%Bh.length]).lerp(new W(16777215),n*.6).multiplyScalar(.55+n*.45))}this.lights.instanceColor.needsUpdate=!0;let p=this.mode===`watch`&&a<3.5;this.beamOn+=(+!!p-this.beamOn)*Math.min(1,e*4),this.beam.visible=this.beamOn>.02;let m=this.root.position.y-d;if(this.beam.scale.set(this.beamOn,m,this.beamOn),p&&r){if(this.sparkT-=e,this.sparkT<=0){this.sparkT=.12;let e=Math.random()*Math.PI*2;i.effects.puff(new B(r.pos.x+Math.cos(e)*1.5,d+.3,r.pos.z+Math.sin(e)*1.5),Bh[Math.floor(Math.random()*Bh.length)],.22,new B(0,3.5,0))}r.hop<.1&&r.bounce(3.5),this.blipT-=e,this.blipT<=0&&(this.blipT=1.6,i.sound.animal(`blip`))}}};function qh(e){return new bs({color:e,emissive:e,emissiveIntensity:.35,flatShading:!0,shininess:90,specular:16777215})}function Jh(e,t){let n=new q(0,.42,.8,6).translate(0,1.4,0),r=new q(.42,.34,1,6).translate(0,.5,0),i=new U;i.add(new G(n,t),new G(r,t));let a=$(i),o=new G(a.geometry,t);return a.geometry.deleteAttribute(`color`),o.castShadow=!0,o.scale.setScalar(e.range(.85,1.25)),o.rotation.set(e.range(-.2,.2),e.range(0,6),e.range(-.2,.2)),o}var Yh=class{pairs=[];constructor(e,t){t.forEach((t,n)=>{let r=Bh[n%Bh.length],i=qh(r);for(let n of[-1,1]){let r=e.world.roadHalf+1,a=t.x-t.tz*n*r,o=t.z+t.tx*n*r,s=Jh(e.rng,i);s.position.set(a,e.terrain.height(a,o)-.1,o),e.group.add(s),e.world.colliders.push({kind:`circle`,x:a,z:o,r:.45,wobble:null}),e.occupy(a,o,1.2)}this.pairs.push({...t,side:0,glow:0,mat:i})})}update(e,t,n,r,i){this.pairs.forEach((a,o)=>{if(r){let e=r.pos.x-a.x,t=r.pos.z-a.z,s=e*a.tx+t*a.tz,c=Math.abs(-e*a.tz+t*a.tx),l=Math.sign(s)||a.side;a.side!==0&&l!==a.side&&c<n.roadHalf+2&&Math.abs(s)<3&&(a.glow=1,i.sound.chime(l>0?o:this.pairs.length-1-o),i.effects.burst(new B(a.x,n.terrain.height(a.x,a.z)+2,a.z),[Bh[o%Bh.length],16777215],8,3)),a.side=l}a.glow=Math.max(0,a.glow-e*.8),a.mat.emissiveIntensity=.35+a.glow*1.3+Math.sin(t*2+o)*.08})}},Xh=class{mat;x;z;r;note;glow=0;cooldown=0;constructor(e,t,n,r,i){this.mat=e,this.x=t,this.z=n,this.r=r,this.note=i}update(e,t,n,r,i){this.cooldown-=e,r&&this.cooldown<=0&&Math.hypot(r.pos.x-this.x,r.pos.z-this.z)<this.r+r.radius+.4&&(this.cooldown=.8,this.glow=1,i.sound.chime(this.note),i.sound.chime(this.note+2)),this.glow=Math.max(0,this.glow-e*.7),this.mat.emissiveIntensity=.4+this.glow*1.4+Math.sin(t*1.5+this.note)*.1}};function Zh(){let e=new U,t=X(16052991);e.add(Q(new J(3.2,24,12,0,Math.PI*2,0,Math.PI/2),t)),e.add(Q(new q(3.3,3.3,.4,24),X(10196656),[0,.2,0]));for(let t=0;t<4;t++)e.add(Q(new cs(3.22,.08,6,32,Math.PI).rotateY(t/4*Math.PI),X(12038860)));e.add(Q(new K(1.6,1.9,1.4),t,[0,.95,3])),e.add(Q(new K(1,1.5,.1),X(8052991),[0,.8,3.71])),e.add(Q(new J(1.7,18,10,0,Math.PI*2,0,Math.PI/2),t,[5.4,0,-.6]));let n=Q(new q(.55,.55,2.4,12),X(14210282),[3.9,.7,-.3]);return n.rotation.z=Math.PI/2,e.add(n),e.add(Q(new q(.05,.05,2.4,5),X(12038860),[5.4,2.6,-.6])),$(e)}function Qh(){let e=new U,t=new U;t.add(Q(new q(1.1,1.4,.6,12),X(10196656),[0,.3,0])),t.add(Q(new q(.25,.3,3,10),X(14473454),[0,2,0])),e.add($(t));let n=new U;n.position.y=3.6;let r=new U;return r.add(Q(new J(2.2,24,10,0,Math.PI*2,0,1).rotateX(Math.PI/2).translate(0,0,-2),X(16052991))),r.add(Q(new q(.04,.04,1.6,5).rotateX(Math.PI/2),X(12038860),[0,0,.2])),r.add(Q(new J(.16,10,8),X(16734827),[0,0,1])),r.add(Q(new K(.5,.5,.5),X(12038860),[0,0,-.5])),n.add($(r,{doubleSided:!0})),e.add(n),{g:e,head:n}}var $h=class{head;x;z;yaw=0;beep=0;constructor(e,t,n){this.head=e,this.x=t,this.z=n}update(e,t,n,r,i){let a=r?Math.hypot(r.pos.x-this.x,r.pos.z-this.z):1/0,o=t*.25;r&&a<16?(o=Math.atan2(r.pos.x-this.x,r.pos.z-this.z),this.beep-=e,this.beep<=0&&(this.beep=2.2,i.sound.chime(9))):this.beep=0;let s=Math.atan2(Math.sin(o-this.yaw),Math.cos(o-this.yaw));this.yaw+=s*Math.min(1,e*2),this.head.rotation.set(r&&a<16?-.15:-.55+Math.sin(t*.4)*.2,this.yaw,0,`YXZ`)}},eg=class{stars;shoot;shootT=3;from=new B;dir=new B;constructor(e,t){let n=new Float32Array(2700),r=new Float32Array(2700),i=new W;for(let e=0;e<900;e++){let a=t.range(.08,1),o=t.range(0,Math.PI*2),s=Math.sqrt(1-a*a);n.set([Math.cos(o)*s*400,a*400,Math.sin(o)*s*400],e*3),i.setHex(t.pick([16777215,16774084,14279935,16767474])),r.set([i.r,i.g,i.b],e*3)}let a=new Wr;a.setAttribute(`position`,new kr(n,3)),a.setAttribute(`color`,new kr(r,3)),this.stars=new Ea(a,new xa({size:3,sizeAttenuation:!1,vertexColors:!0,map:Xd(`rgba(255,255,255,1)`,`rgba(255,255,255,0)`,32),transparent:!0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-5,e.add(this.stars);let o=new U,s=new J(38,32,20),c=new Float32Array(s.attributes.position.count*3);for(let e=0;e<s.attributes.position.count;e++){let t=s.attributes.position.getY(e)/38;i.setHex([16761512,16769208,16230600,16765088][Math.floor((t+1)*3.5)%4]),c.set([i.r,i.g,i.b],e*3)}s.setAttribute(`color`,new kr(c,3)),o.add(new G(s,new Ti({vertexColors:!0,fog:!1})));let l=new G(new as(52,74,64).rotateX(-Math.PI/2),new Ti({color:15259903,transparent:!0,opacity:.6,side:2,fog:!1,depthWrite:!1}));o.add(l),o.position.set(-190,150,-250),o.rotation.set(.35,0,.3),e.add(o);let u=new G(new J(12,24,16),new Ti({color:9425151,fog:!1}));u.position.set(230,110,160),e.add(u),this.shoot=new G(new Fa(.45,18,6).rotateX(Math.PI).translate(0,-9,0),new Ti({color:16774864,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.shoot.frustumCulled=!1,e.add(this.shoot)}update(e,t,n,r){this.stars.rotation.y+=e*.004,this.shootT-=e;let i=this.shoot.material;if(this.shootT<=0){this.shootT=5+Math.random()*6;let e=Math.random()*Math.PI*2;this.from.set((r?.pos.x??0)+Math.cos(e)*160,120+Math.random()*60,(r?.pos.z??0)+Math.sin(e)*160),this.dir.set(-Math.sin(e)+(Math.random()-.5),-.35,Math.cos(e)+(Math.random()-.5)).normalize(),this.shoot.position.copy(this.from),this.shoot.quaternion.setFromUnitVectors(new B(0,1,0),this.dir),i.opacity=1}i.opacity>0&&(this.shoot.position.addScaledVector(this.dir,e*120),i.opacity=Math.max(0,i.opacity-e*1.2))}};function tg(e,t){let n=Math.round(Math.PI*2*t/4),r=new Ji(new q(.12,.16,.9,6).translate(0,.45,0),X(12038860),n),i=new Ji(new J(.22,10,8),new Ti,n),a=new H,o=new W;for(let s=0;s<n;s++){let c=s/n*Math.PI*2,l=Math.cos(c)*t,u=Math.sin(c)*t,d=e.terrain.height(l,u);r.setMatrixAt(s,a.makeTranslation(l,d,u)),i.setMatrixAt(s,a.makeTranslation(l,d+1,u)),i.setColorAt(s,o.setHex(Bh[s%Bh.length]))}e.group.add(r,i),e.add({update:(e,t)=>{for(let e=0;e<n;e++){let n=Math.max(0,Math.sin(t*3-e*.35));i.setColorAt(e,o.setHex(Bh[e%Bh.length]).lerp(new W(16777215),n*.5).multiplyScalar(.6+n*.4))}i.instanceColor.needsUpdate=!0}})}function ng(e){let t=new U;t.add(Q(new q(.05,.05,2.6,6),X(14473454),[0,1.3,0]));let n=e.pick([16743129,8052991,16767050,8060865]);return t.add(Q(new K(1.1,.7,.04),X(n),[.58,2.2,0])),t.add(Q(new q(.2,.2,.05,5).rotateX(Math.PI/2),X(16777215),[.58,2.2,.03])),$(t)}var rg={id:`moon`,name:`Moon`,emoji:`🚀`,card:[`#c9c3ff`,`#6b6bd6`],env:{skyTop:1317450,skyHorizon:9076688,skyBottom:4866704,fogNear:80,fogFar:230,sun:16052479,sunIntensity:2.5,hemiSky:13156607,hemiGround:6971536,hemiIntensity:1.6},terrain:{amp:1.1,base:0,edge:(e,t)=>np(t+1,t+45,e)*20},relief:{hills:3,mountains:1,mountainHeight:[18,24],mesas:4,mesaHeight:[6,9],river:{kind:`dry`,color:0,depth:4.5},ramps:6,cliff:9406131,bed:10853828,bridge:{deck:13223644,rail:8052991,post:9078440},ramp:[16773754,8052991]},paintGround(e,t,n,r,i,a){a.setHex(14078182).lerp(Fh,r),i>.66&&a.lerp(Ih,(i-.66)*2.2),n<-.4&&a.lerp(Lh,Math.min(1,(-.4-n)/1.4)),n>.9&&n<3&&a.lerp(Rh,Math.min(1,(n-.9)/1)*.6),n>3&&a.lerp(zh,Math.min(1,(n-3)/12))},road:{color:9406640,edge:15130869,width:4.6},dust:14736367,item:`star`,beam:16773754,gravity:8,build(e){let{rng:t,world:n}=e,r=n.R,i=lm(e,6.5,{minR:12});if(i){let{x:r,z:a,yaw:o}=i,s=e.flatten(r,a,6,4),c=Hh();c.rotation.y=o,c.position.set(r,s,a),e.group.add(c),e.world.colliders.push({kind:`circle`,x:r,z:a,r:3,wobble:null}),e.world.colliders.push({kind:`circle`,x:r-Math.cos(o)*4.1,z:a+Math.sin(o)*4.1,r:1,wobble:null}),e.occupy(r,a,7.5);let{g:l,flame:u}=Uh(),d=new U;d.position.set(r,s+.55,a),d.rotation.y=o,d.add(l),e.group.add(d);let f=[0,1,2].map(()=>new Ti({color:5591146}));f.forEach((e,t)=>{let n=new G(new J(.28,10,8),e);n.position.set(-4.1+.62,3+t*1.6,0),c.add(n)}),e.add(new Wh(l,u,f,r,a,s+.55));let p=r-Math.sin(o)*12,m=a-Math.cos(o)*12;e.isFree(p,m,4,!0)&&(e.flatten(p,m,6,4),e.solid(Zh(),p,m,3.4,{yaw:o}),n.colliders.push({kind:`circle`,x:p+Math.cos(o)*5.4,z:m-Math.sin(o)*5.4,r:1.8,wobble:null}),e.occupy(p+Math.cos(o)*5.4,m-Math.sin(o)*5.4,3));for(let n=0;n<2;n++){let n=e.place(.8,{near:{x:r,z:a,radius:11}});n&&e.solid(ng(t),n.x,n.z,.2,{wobble:!0,stiffness:.8})}}let a=e.n(11);for(let r=0,i=0;r<a*3&&i<a;r++){let r=i<a/3?t.range(7,10):t.range(3.5,6),o=e.place(r*1.45,{minR:6});if(o){e.crater(o.x,o.z,r,r*t.range(.18,.26),t.range(.7,1.1)*Math.min(1.2,r/6)),e.occupy(o.x,o.z,r*1.5);for(let i=0;i<4;i++){let i=t.range(0,Math.PI*2),a=r*t.range(1.15,1.35),s=o.x+Math.cos(i)*a,c=o.z+Math.sin(i)*a;n.roadDist(s,c)>n.roadHalf+1.2&&e.decor(cf(t,12893657,t.range(.25,.45)),s,c)}i++}}for(let r of[...n.roads.slice(0,2),...n.roads.slice(0,2)]){let i=r.pts;for(let a=0;a<12;a++){let a=t.int(i.length),o=[],s=!0;for(let t=0;t<7&&s;t++){let c=a+t*2;if(!r.closed&&c+2>=i.length&&(s=!1),!s)break;let l=i[c%i.length],u=i[(c+1)%i.length],d=u.x-l.x,f=u.y-l.y,p=Math.hypot(d,f)||1;d/=p,f/=p;for(let t of[-1,1]){let r=n.roadHalf+1,i=l.x-f*t*r,a=l.y+d*t*r;(!e.isFree(i,a,.7,!1)||n.roadDist(i,a)<n.roadHalf+.5)&&(s=!1)}Math.hypot(l.x-n.spawn.x,l.y-n.spawn.z)<16&&(s=!1),o.push({x:l.x,z:l.y,tx:d,tz:f})}if(s&&o.length===7){e.add(new Yh(e,o));break}}}for(let n=0;n<e.n(5);n++){let r=e.place(2.2,{minR:10});if(!r)continue;let i=new U,a=qh(Bh[n*3%Bh.length]);for(let e=0;e<5;e++){let n=Jh(t,a),r=e/5*Math.PI*2;n.position.set(e===0?0:Math.cos(r)*.8,0,e===0?0:Math.sin(r)*.8),n.scale.multiplyScalar(e===0?1.9:1.1),n.rotation.z=e===0?0:Math.cos(r)*-.45,n.rotation.x=e===0?0:Math.sin(r)*.45,i.add(n)}let o=$(i);o.geometry.deleteAttribute(`color`);let s=new G(o.geometry,a);s.castShadow=!0,e.solid(s,r.x,r.z,1.3,{wobble:!0,stiffness:1.2}),e.add(new Xh(a,r.x,r.z,1.3,n*2))}for(let t=0;t<2;t++){let t=e.place(2.5,{minR:18});if(!t)continue;let{g:n,head:r}=Qh();e.solid(n,t.x,t.z,1.3,{yaw:0}),e.add(new $h(r,t.x,t.z))}let o=[];for(let n=0;n<e.n(2.2);n++){let n=e.place(3,{minR:12});if(n){o.push(n);for(let r=0;r<3;r++){let r=e.place(.8,{near:{x:n.x,z:n.z,radius:6}});r&&e.add(new om(`alien`,r.x,r.z,7,t))}}}for(let n of[o[0]??{x:0,z:0},o[3]??{x:-r/3,z:r/3}])e.add(new Kh(t,r,n.x,n.z));for(let n=0;n<e.n(26);n++){let n=e.place(1.3);n&&e.solid(cf(t,t.pick([12893657,11774927,14078182]),t.range(.7,1.3)),n.x,n.z,.9)}for(let t=0;t<e.n(3);t++){let t=e.place(1.5,{nearRoad:6});t&&e.add(new Hp(`play`,t.x,t.z))}e.scatter([{geo:new La(.16).translate(0,.05,0),mat:X(16777215,!0),colors:[11774927,13222877,10853828]}],e.n(800),{scale:[.6,1.8]}),e.scatter([{geo:new La(2.2,0).translate(0,.6,0),mat:X(16777215,!0),colors:[11774927,12893657,10459071],cast:!0}],210,{minR:r+4,maxR:r+60,outside:!0,scale:[.6,2.4],tilt:.6}),tg(e,r+.8),e.add(new eg(e.group,t))}},ig=new W(14871544),ag=new W(14083318),og=new W(16777215),sg=[4165471,4889192,3506005];function cg(e){let t=new U,n=X(16514559);t.add(Q(new J(.85,18,14),n,[0,.75,0])),t.add(Q(new J(.62,18,14),n,[0,1.85,0])),t.add(Q(new J(.45,18,14),n,[0,2.7,0]));for(let e of[-1,1])t.add(Q(new J(.07,8,6),X(2763315),[e*.16,2.82,.4]));let r=Q(new Fa(.08,.45,8),X(16747069),[0,2.7,.6]);r.rotation.x=Math.PI/2,t.add(r);for(let e of[1.6,1.95,.95])t.add(Q(new J(.07,8,6),X(2763315),[0,e,e>1.5?.6:.84]));let i=e.pick([16734827,5949690,16765773,9363578]);t.add(Q(new cs(.42,.11,8,18).rotateX(Math.PI/2),X(i),[0,2.32,0])),t.add(Q(new K(.2,.55,.08),X(i),[.25,2.05,.38])),t.add(Q(new q(.38,.38,.06,16),X(3355455),[0,3.05,0])),t.add(Q(new q(.26,.26,.45,16),X(3355455),[0,3.3,0]));for(let e of[-1,1]){let n=Q(new q(.03,.04,1,5),X(8016434),[e*.95,2,0]);n.rotation.z=e*-1,t.add(n)}return $(t)}function lg(){let e=new U,t=X(12023370),n=X(10248764);for(let r=0;r<6;r++){let i=.25+r*.5;for(let a of[-2.2,2.2]){let o=Q(new q(.26,.26,5.6,10),r%2?t:n,[0,i,a]);o.rotation.z=Math.PI/2,e.add(o)}for(let a of[-2.6,2.6]){let o=Q(new q(.26,.26,4.8,10),r%2?n:t,[a,i+.25,0]);o.rotation.x=Math.PI/2,e.add(o)}}e.add(Q(new K(5,3,4.2),X(11037764),[0,1.5,0]));let r=new ho;r.moveTo(-3.3,0),r.lineTo(3.3,0),r.lineTo(0,2),r.closePath(),e.add(Q(new $o(r,{depth:5.4,bevelEnabled:!1}).translate(0,3,-2.7),X(9062970)));let i=new ho;i.moveTo(-3.45,-.05),i.lineTo(3.45,-.05),i.lineTo(0,2.25),i.closePath();let a=Q(new $o(i,{depth:5.6,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2}).translate(0,3.15,-2.8),X(16514559));a.scale.y=.98,e.add(a);for(let t of[-1.5,1.5])e.add(Q(new K(1.1,.12,.14),X(16514559),[t,2.15,2.55]));e.add(Q(new K(1,1.8,.1),X(7027242),[0,.9,2.52])),e.add(Q(new K(.8,2.4,.8),X(10132136),[1.6,4,-.8]));let o=new U;o.add($(e));let s=Yd(16765562);for(let e of[-1.5,1.5])o.add(Q(new K(.9,.8,.1),s,[e,1.7,2.52],{cast:!1}));let c=new ac(16758874,6,9,1.6);c.position.set(0,1.6,3.6),o.add(c);let l=new G(new is(6,6).rotateX(-Math.PI/2),new Ti({map:Xd(`rgba(255,200,120,0.55)`,`rgba(255,200,120,0)`),transparent:!0,depthWrite:!1}));return l.position.set(0,.06,3.6),o.add(l),{g:o,chimney:new B(1.6,5.3,-.8)}}function ug(){let e=new U,t=X(15398143,!0);e.add(Q(new J(2.1,14,8,0,Math.PI*2,0,Math.PI/2),t));let n=Q(new q(.85,.85,1.4,12,1,!1,0,Math.PI),t,[0,0,1.9]);return n.rotation.x=Math.PI/2,n.rotation.y=Math.PI/2,e.add(n),e.add(Q(new Pa(.6,12,0,Math.PI),X(3820134),[0,.02,2.61])),$(e)}function dg(){let e=new U;e.add(Q(new q(.08,.12,3,8),X(4147802),[0,1.5,0])),e.add(Q(new Fa(.38,.3,8),X(4147802),[0,3.5,0]));let t=new U;t.add($(e)),t.add(Q(new J(.28,12,10),Yd(16769696),[0,3.15,0],{cast:!1}));let n=new hi(new ti({map:Xd(`rgba(255,220,150,0.8)`,`rgba(255,220,150,0)`),transparent:!0,depthWrite:!1}));return n.position.y=3.15,n.scale.setScalar(2.6),t.add(n),t}function fg(){let e=new U,t=new qa([new B(0,0,0),new B(0,1.6,0),new B(.15,2,0),new B(.45,2.05,0),new B(.6,1.8,0)]);e.add(Q(new ls(t,24,.12,8),X(16734827)));for(let t=0;t<5;t++)e.add(Q(new cs(.125,.035,6,12).rotateX(Math.PI/2),X(16777215),[0,.2+t*.32,0]));return $(e)}function pg(e){let t=new U,n=3+e.int(2);for(let r=0;r<n;r++){let n=e.range(.6,1);t.add(Q(new ns(n,2).scale(1,.6,1),X(r%2?16514559:15791615),[e.range(-.7,.7),n*.2,e.range(-.7,.7)]))}return $(t)}function mg(e){let t=new U;t.add(Q(new q(.45,.6,1.6,8),X(9067068),[0,.8,0]));let n=e=>3.4-e*.62;for(let e=0;e<5;e++){let r=n(e),i=1.3+e*1.45;t.add(Q(new Fa(r,2.6,10),X(3115607,!0),[0,i+1.3,0])),t.add(Q(new Fa(r*.55,.9,10),X(16251903,!0),[0,i+2.15,0]))}let r=new U;r.add($(t));let i=new Ji(new J(.14,8,6),new Ti,64),a=[16734827,16765773,5949690,9363578,16752327],o=[],s=new H;for(let e=0;e<64;e++){let t=e/64,r=1.6+t*7,c=Math.min(4,Math.floor((r-1.3)/1.45)),l=(r-(1.3+c*1.45))/2.6,u=n(c)*(1-l)+.08,d=t*Math.PI*2*5.5;s.makeTranslation(Math.cos(d)*u,r,Math.sin(d)*u),i.setMatrixAt(e,s),o.push(new W(a[e%a.length])),i.setColorAt(e,o[e])}r.add(i);let c=new ho;for(let e=0;e<=10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.32:.75;e===0?c.moveTo(Math.cos(t)*n,Math.sin(t)*n):c.lineTo(Math.cos(t)*n,Math.sin(t)*n)}let l=Q(new $o(c,{depth:.18,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).translate(0,0,-.09),Yd(16769126),[0,9.55,0],{cast:!1});r.add(l);let u=new hi(new ti({map:Xd(`rgba(255,230,140,0.9)`,`rgba(255,230,140,0)`),transparent:!0,depthWrite:!1}));u.position.copy(l.position),u.scale.setScalar(3.2),r.add(u);let d=Array.from({length:64},()=>e.range(0,Math.PI*2)),f=0,p=null,m=new W;return{g:r,update:(e,t,n,a)=>{l.rotation.y+=e*.8,p??=r.getWorldPosition(new B);let s=a?Math.hypot(a.pos.x-p.x,a.pos.z-p.z):1/0;if(!(s>80)){f+=(+(s<12)-f)*Math.min(1,e*2);for(let e=0;e<64;e++){let n=.55+.45*Math.sin(t*1.6+d[e]),r=Math.max(0,Math.sin(t*9-e*.45))**3,a=n*(1-f)+(.35+r*.9)*f;i.setColorAt(e,m.copy(o[e]).multiplyScalar(.35+a))}i.instanceColor.needsUpdate=!0,u.scale.setScalar(3.2+Math.sin(t*2)*.25+f*.8)}}}}var hg=class e{static COUNT=900;static LIFE=30;mesh;birth;uTime={value:0};next=0;lastX=NaN;lastZ=0;m=new H;n=new B;fwd=new B;side=new B;along=new B;p=new B;s=new B(1,1,1);constructor(t){let n=new is(.4,1).rotateX(-Math.PI/2),r=new Float32Array(e.COUNT).fill(-1e6);this.birth=new Bi(r,1),this.birth.setUsage(at),n.setAttribute(`aBirth`,this.birth);let i=new vs({uniforms:{uTime:this.uTime,uLife:{value:e.LIFE},uColor:{value:new W(12175074)}},vertexShader:`
        attribute float aBirth;
        varying float vFade;
        varying vec2 vUv;
        uniform float uTime;
        uniform float uLife;
        void main() {
          vUv = uv;
          vFade = clamp(1.0 - (uTime - aBirth) / uLife, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uColor;
        varying float vFade;
        varying vec2 vUv;
        void main() {
          float edge = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
          // Little tread stripes across the track.
          float tread = 0.75 + 0.25 * step(0.5, fract(vUv.y * 3.0));
          float a = 0.6 * vFade * edge * tread;
          if (a < 0.01) discard;
          gl_FragColor = vec4(uColor, a);
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});this.mesh=new Ji(n,i,e.COUNT),this.mesh.instanceMatrix.setUsage(at),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1;let a=new H().makeScale(0,0,0);for(let t=0;t<e.COUNT;t++)this.mesh.setMatrixAt(t,a);t.add(this.mesh)}update(t,n,r,i){if(this.uTime.value=n,!i)return;let{x:a,z:o}=i.pos;if(Number.isNaN(this.lastX)){this.lastX=a,this.lastZ=o;return}let s=Math.hypot(a-this.lastX,o-this.lastZ);if(s<.45)return;if(s>3){this.lastX=a,this.lastZ=o;return}let c=r.terrain.height(a,o);if(i.pos.y<c+.25&&r.surfaceAt(a,o)===`ground`&&r.roadDist(a,o)>r.roadHalf+.4){let t=Math.atan2(a-this.lastX,o-this.lastZ);this.fwd.set(Math.sin(t),0,Math.cos(t));for(let t of[-.96,.96]){let i=a-this.fwd.x*.9+this.fwd.z*t-(a-this.lastX)/2,c=o-this.fwd.z*.9-this.fwd.x*t-(o-this.lastZ)/2;r.terrain.normal(i,c,this.n),this.side.crossVectors(this.n,this.fwd).normalize(),this.along.crossVectors(this.side,this.n).normalize(),this.m.makeBasis(this.side,this.n,this.along),this.p.set(i,r.terrain.height(i,c)+.03,c),this.m.setPosition(this.p),this.m.scale(this.s.set(1,1,s*1.08));let l=this.next;this.next=(this.next+1)%e.COUNT,this.mesh.setMatrixAt(l,this.m),this.birth.setX(l,n)}this.mesh.instanceMatrix.needsUpdate=!0,this.birth.needsUpdate=!0}this.lastX=a,this.lastZ=o}},gg={id:`snow`,name:`Snow`,emoji:`⛄`,card:[`#eaf4ff`,`#a9cfff`],env:{skyTop:7045078,skyHorizon:16765917,skyBottom:15659259,fogNear:55,fogFar:175,sun:16763304,sunIntensity:2,hemiSky:14474495,hemiGround:13028846,hemiIntensity:1.75},terrain:{amp:1.1,base:0,edge:(e,t)=>np(t+1,t+45,e)*18},relief:{hills:4,mountains:3,mountainHeight:[21,27],cliffBand:5,river:{kind:`ice`,color:12576511,depth:3.6},ramps:5,cliff:10398146,bed:14017524,peak:16777215,bridge:{deck:10120010,rail:8016434,post:7031346},ramp:[16777215,9423103]},paintGround(e,t,n,r,i,a){a.setHex(16251647).lerp(ig,r*.9),i>.7&&a.lerp(ag,(i-.7)*2),n>4&&a.lerp(og,Math.min(1,(n-4)/8))},road:{color:13483956,edge:15002099,width:4.4},dust:16777215,item:`present`,beam:16754984,build(e){let{rng:t,world:n}=e,r=n.R,i=lm(e,5,{minR:0,maxR:40});if(i){e.flatten(i.x,i.z,4,3);let{g:n,update:r}=mg(t);e.solid(n,i.x,i.z,2.9,{wobble:!0,stiffness:2.5,yaw:0}),e.add({update:r})}for(let t=0;t<2;t++){let t=lm(e,6.5,{minR:14});if(!t)continue;e.flatten(t.x,t.z,5.5,4);let{g:n,chimney:r}=lg();e.box(n,t.x,t.z,2.9,2.5,t.yaw),n.updateMatrixWorld(!0),e.add(new gm(n.localToWorld(r.clone())))}let a=null;for(let t=0;t<2;t++){let t=e.place(9);t&&(_m(e,t.x,t.z,7.5,`ice`),a??=t)}for(let r=0;r<2;r++){let r=e.place(3.5,{minR:14});if(r){e.flatten(r.x,r.z,2.5,2.5),e.solid(ug(),r.x,r.z,2.2,{yaw:cm(n,r.x,r.z).yaw});for(let n=0;n<4;n++){let n=e.place(1,{near:{x:r.x,z:r.z,radius:9}});n&&e.add(new om(`penguin`,n.x,n.z,7,t))}}}for(let n=0;n<6;n++){let n=a?e.place(1,{near:{x:a.x,z:a.z,radius:14}}):e.place(1);n&&e.add(new om(`penguin`,n.x,n.z,8,t))}for(let n=0;n<e.n(2.2);n++){let n=e.place(3,{minR:12});if(n)for(let r=0;r<3;r++){let r=e.place(.8,{near:{x:n.x,z:n.z,radius:5}});r&&e.add(new om(`bunny`,r.x,r.z,7,t))}}for(let n=0;n<e.n(7);n++){let n=e.place(1.6);n&&e.solid(cg(t),n.x,n.z,.85,{wobble:!0,stiffness:1.3})}for(let n=0;n<e.n(10);n++){let n=e.place(1.8,{maxR:r-6});if(!n)continue;let i=pg(t);e.decor(i,n.x,n.z),e.occupy(n.x,n.z,2.2),e.add(new um(i,n.x,n.z,1.2,{colors:[16777215,15660543,14674687],sound:`poof`,mess:.4,melts:!0}))}for(let t=0;t<e.n(13);t++){let t=e.place(.6,{nearRoad:.6});t&&e.solid(dg(),t.x,t.z,.25,{wobble:!0,stiffness:1.5,yaw:0})}for(let t=0;t<e.n(10);t++){let t=e.place(.8);t&&e.solid(fg(),t.x,t.z,.25,{wobble:!0,stiffness:1.2})}let o=pf(()=>of(t,!0,t.range(.85,1.3)),10,t);for(let t=0;t<e.n(80);t++){let t=e.place(1.5);t&&e.solid(o(),t.x,t.z,.55,{wobble:!0})}for(let n=0;n<e.n(9);n++){let n=e.place(1.2);if(n){let r=new U;r.add(cf(t,11910347,t.range(.7,1))),r.add(Q(new J(.75,10,6,0,Math.PI*2,0,Math.PI/2).scale(1,.4,1),X(16514559,!0),[0,.55,0])),e.solid($(r),n.x,n.z,.9)}}for(let t=0;t<e.n(3.5);t++){let t=e.place(1.6,{nearRoad:8});t&&e.add(new Hp(`snow`,t.x,t.z))}e.scatter([{geo:new ns(.5,0).scale(1,.35,1),mat:X(16777215,!0)}],e.n(300),{scale:[.6,1.8]}),fm(e,`pine`,420,r+2,r+60,sg,!0),sm(e,18),e.add(new hm(e.group,t)),e.add(new hg(e.group))}},_g=[dh,Pm,gg,Zm,rg,Ph],vg={farm:dh,beach:Pm,snow:gg,candy:Zm,moon:rg,jungle:Ph},yg=new B(0,1,0),bg=3.4,xg=.09,Sg=.8,Cg=[16765786,16777215,16752327,9430015],wg=matchMedia(`(pointer: coarse)`).matches;function Tg(){let e=new ho;e.moveTo(0,1.1),e.lineTo(.9,.1),e.lineTo(.35,.1),e.lineTo(.35,-.9),e.lineTo(-.35,-.9),e.lineTo(-.35,.1),e.lineTo(-.9,.1),e.closePath();let t=new $o(e,{depth:.12,bevelEnabled:!0,bevelSize:.08,bevelThickness:.06,bevelSegments:2});t.rotateX(Math.PI/2);let n=new G(t,new Ti({color:16765786,transparent:!0,opacity:.92,depthWrite:!1}));return n.renderOrder=6,n}var Eg=class{stage;sound;input;mode=`menu`;world=null;car=null;carDef=kf[0];themeId=`farm`;collected=0;time=0;hud=null;itemIcons={};effects=new Ip;fx;cam=new Bp;ray=new Ec;plane=new Qr;ndc=new z;hit=new B;onScreen=new B;lookIn={yaw:0,tilt:0,zoom:0,active:!1};arrow=Tg();arrowScale=0;winT=0;confettiT=0;lastDrive={throttle:0,steer:0};constructor(e,t,n){this.stage=e,this.sound=t,this.input=n,this.fx={sound:t,effects:this.effects},e.scene.add(this.effects.group,this.arrow),this.arrow.visible=!1}loadWorld(e,t=mp()){this.world&&=(this.world.dispose(),null),this.effects.clear();let n=vg[e];this.world=new Ep(n,t),this.stage.scene.add(this.world.group),this.stage.setEnv(n.env),this.themeId=e}removeCar(){this.car&&(this.car.root.removeFromParent(),Jd(this.car.root)),this.car=null}showMenu(){this.mode=`menu`,this.removeCar(),this.input.release(),this.arrow.visible=!1,this.world||this.loadWorld(`farm`),this.cam.snap(),this.sound.engine(0,!1),this.hud?.showCars()}pickCar(e){this.carDef=kf.find(t=>t.id===e)??kf[0],this.sound.honk(this.carDef.honk)}start(e,t){this.removeCar(),this.loadWorld(e,t);let n=this.world;this.car=new Np(this.carDef),this.car.place(n.spawn.x,n.spawn.z,n.spawn.heading,n),this.stage.scene.add(this.car.root),this.collected=0,this.mode=`play`,this.input.release(),this.input.used=!1,this.cam.snap(),this.sound.newTune(),this.hud?.showPlay(this.itemIcons[e]??``,n.items.length,this.hint())}hint(){return this.input.controls===`easy`?wg?`Touch where you want the car to go`:`Click and hold where you want the car to go, or use the arrow keys`:this.input.controls===`pad`?wg?`Steer with the stick, hold ▲ to go`:`Steer with the stick, hold ▲ to go (or use the arrow keys)`:wg?`Hold your finger where you want to go`:`Click and hold where you want to go, or use the arrow keys`}again(){this.start(this.themeId)}pause(){this.mode===`play`&&(this.mode=`paused`,this.input.release(),this.sound.engine(0,!1),this.hud?.showPause())}resume(){this.mode===`paused`&&(this.mode=`play`,this.input.release(),this.hud?.resume())}honk(){this.car&&this.mode!==`menu`?this.car.honk(this.fx):this.sound.honk(this.carDef.honk)}drive(e){let t=this.input.keyAxes();if(t.any)return{throttle:t.throttle||.6,steer:t.steer};if(this.input.controls===`pad`)return{throttle:this.input.pad.throttle,steer:this.input.pad.steer};if(!this.input.pointerActive)return{throttle:0,steer:0};if(this.input.controls===`easy`)return this.easyDrive(e);let n=this.stage.canvas.getBoundingClientRect();this.ndc.set((this.input.px-n.left)/n.width*2-1,-((this.input.py-n.top)/n.height)*2+1),this.ray.setFromCamera(this.ndc,this.stage.camera),this.plane.set(yg,-e.pos.y);let r,i,a=this.ray.ray.intersectPlane(this.plane,this.hit);if(a&&a.distanceTo(e.pos)<60)r=a.x,i=a.z;else{let t=this.ray.ray.direction;r=e.pos.x+t.x*40,i=e.pos.z+t.z*40}let o=r-e.pos.x,s=i-e.pos.z,c=Math.hypot(o,s),l=Math.atan2(o,s)-e.heading;l=Math.atan2(Math.sin(l),Math.cos(l));let u=Math.max(-1,Math.min(1,l*2)),d=Math.max(0,Math.min(1,(c-1.6)/4));return Math.abs(l)>1.6&&(d=Math.max(d,.6)),d*=1-.35*Math.min(1,Math.abs(l)/1.6),{throttle:d,steer:u}}easyDrive(e){let t=this.stage.canvas.getBoundingClientRect(),n=this.input.px-t.left,r=this.input.py-t.top;this.onScreen.copy(e.pos).project(this.stage.camera);let i=(this.onScreen.x+1)/2*t.width,a=(1-this.onScreen.y)/2*t.height,o=Math.min(t.width,t.height),s=Math.hypot(n-i,r-a)/o;if(s<xg)return{throttle:0,steer:0};this.ndc.set(n/t.width*2-1,-(r/t.height)*2+1),this.ray.setFromCamera(this.ndc,this.stage.camera),this.plane.set(yg,-e.pos.y);let c=this.ray.ray.intersectPlane(this.plane,this.hit),l=this.ray.ray.direction,u=c?c.x-e.pos.x:l.x,d=c?c.z-e.pos.z:l.z,f=Math.atan2(u,d)-e.heading;f=Math.atan2(Math.sin(f),Math.cos(f));let p=Math.max(-1,Math.min(1,f*2.5)),m=Sg*Math.max(.45,Math.min(1,(s-xg)/.22));return m*=1-.45*Math.min(1,Math.abs(f)/1.4),{throttle:m,steer:p}}updateItems(e){let t=this.world,n=this.car,r=n?n.pos:yg;for(let i of t.items)n&&this.mode===`play`&&i.state===`idle`&&Math.hypot(i.x-n.pos.x,i.z-n.pos.z)<bg&&i.grab(),i.update(e,this.time,r)&&this.onCollect()}onCollect(){let e=this.car;this.collected++,this.sound.collect(this.collected-1);let t=e.pos.clone();t.y+=1.6,this.effects.burst(t,Cg,22,5),e.kickSquash(-4),this.hud?.setCollected(this.collected),this.collected>=this.world.items.length&&this.celebrate()}celebrate(){let e=this.car;this.mode=`win`,this.winT=0,this.confettiT=0,this.input.release(),this.arrow.visible=!1,this.sound.engine(0,!1),window.setTimeout(()=>this.sound.win(),350),e.celebrate(),this.effects.confettiBurst(e.pos.clone().add(new B(0,2,0)),140),this.hud?.showWin(this.collected,2200)}updateArrow(e,t){let n=null,r=1/0;for(let e of this.world.items){if(e.state!==`idle`)continue;let i=Math.hypot(e.x-t.pos.x,e.z-t.pos.z);i<r&&(r=i,n=new B(e.x,0,e.z))}let i=this.mode===`play`&&n!==null&&r>14;if(this.arrowScale+=(+!!i-this.arrowScale)*(1-Math.exp(-6*e)),this.arrow.visible=this.arrowScale>.02,!n||!this.arrow.visible)return;let a=n.x-t.pos.x,o=n.z-t.pos.z,s=Math.hypot(a,o)||1,c=t.pos.x+a/s*3.6,l=t.pos.z+o/s*3.6,u=this.world.groundAt(c,l,t.pos.y+1)+.45+Math.sin(this.time*5)*.12;this.arrow.position.set(c,u,l),this.arrow.rotation.y=Math.atan2(a,o),this.arrow.scale.setScalar(.8*this.arrowScale*(1+Math.sin(this.time*5)*.08))}update(e){this.time+=e;let t=this.world;if(!t||this.mode===`paused`)return;let n=this.car;t.update(e,this.time,this.mode===`menu`?null:n,this.fx,this.stage.camera.position),this.updateItems(e);let r=this.input.takeLook(this.lookIn);if(n&&this.mode===`play`)this.cam.nudge(r),this.lastDrive=this.drive(n),this.input.used&&this.hud?.hideHint(),n.update(e,this.time,this.lastDrive,t,this.fx),this.updateArrow(e,n),this.input.controls===`easy`?this.cam.overhead(e,this.stage.camera,n.lookAt,n.heading,n.speed,t.terrain):this.cam.follow(e,this.stage.camera,n.lookAt,n.heading,n.speed,t.terrain),this.sound.engine(Math.abs(n.speed)/n.def.maxSpeed,!0,n.def.enginePitch);else if(n&&this.mode===`win`){if(n.update(e,this.time,{throttle:0,steer:0},t,this.fx),this.winT+=e,this.confettiT+=e,this.winT<3.2&&this.confettiT>.8){this.confettiT=0;let e=n.pos.clone().add(new B((Math.random()-.5)*8,3,(Math.random()-.5)*8));this.effects.confettiBurst(e,50),this.effects.burst(e,Cg,14,4)}this.cam.orbit(e,this.stage.camera,n.pos.clone().add(new B(0,1.2,0)),9,4.5,.35)}else this.cam.orbit(e,this.stage.camera,new B(0,t.terrain.height(0,0),0),t.R*.6,t.R*.32,.04);this.effects.update(e);let i=n??null;if(i)this.stage.focus(i.pos.x,i.pos.y,i.pos.z);else{let e=this.stage.camera.position;this.stage.focus(e.x*.4,0,e.z*.4)}}},Dg=`
<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M27 29 L41 26 Q48 20 55 13 L55 55 Q48 48 41 42 L27 39 Z" fill="#ffd25c" stroke="#8a4a10" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="55" cy="34" rx="3.5" ry="21" fill="#8a4a10"/>
  <rect x="24" y="28.5" width="6" height="11" rx="2" fill="#8a4a10"/>
  <ellipse cx="14.5" cy="34" rx="11.5" ry="12.5" fill="#ff5f57" stroke="#8a4a10" stroke-width="3.5"/>
  <ellipse cx="11" cy="29" rx="4" ry="3" fill="#ffffff" opacity="0.55"/>
</svg>`,Og=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r};function kg(e,t){e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),t()}),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})}function Ag(e){e.classList.remove(`bounce`),e.offsetWidth,e.classList.add(`bounce`)}var jg=class{cars=Og(`section`,`screen`);maps=Og(`section`,`screen hidden`);play=Og(`div`,`play hidden`);win=Og(`section`,`screen win hidden`);pause=Og(`section`,`screen pause hidden`);slots=Og(`div`,`slots`);hint=Og(`div`,`hint`);winItems=Og(`div`,`win-items`);mapCards=new Map;toggles=[];controls;itemIcon=``;winTimer=0;constructor(e,t,n,r,i,a,o,s){this.controls=s,e.addEventListener(`pointerdown`,()=>t.onTap(),{capture:!0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),this.cars.append(Og(`h1`,`title`,`Beep&nbsp;Beep!`),Og(`p`,`prompt`,`Pick a car`));let c=Og(`div`,`cards`);for(let e of n){let n=Og(`button`,`card`);n.style.setProperty(`--card`,e.color),n.setAttribute(`aria-label`,e.name),n.append(Object.assign(Og(`img`),{src:r[e.id],alt:``}),Og(`span`,`name`,e.name)),kg(n,()=>{Ag(n),t.onPickCar(e.id)}),c.append(n)}this.cars.append(c);let l=Og(`button`,`round back`,`&larr;`);l.setAttribute(`aria-label`,`Back`),kg(l,()=>t.onBack()),this.maps.append(l,Og(`p`,`prompt`,`Where to?`));let u=Og(`div`,`cards`);for(let e of i){let n=Og(`button`,`card map`);n.style.background=`linear-gradient(160deg, ${e.card[0]}, ${e.card[1]})`,n.setAttribute(`aria-label`,e.name);let r=Og(`div`,`pic`);r.append(Og(`span`,`emoji`,e.emoji),Object.assign(Og(`img`,`item`),{src:a[e.id],alt:``})),n.append(r,Og(`span`,`name`,e.name)),kg(n,()=>{Ag(n),t.onPickMap(e.id)}),u.append(n),this.mapCards.set(e.id,n)}this.maps.append(u);let d=Og(`button`,`round pause-btn`,`<span class="bars"><i></i><i></i></span>`);d.setAttribute(`aria-label`,`Pause`),d.title=`Pause`,kg(d,()=>t.onPause());let f=Og(`button`,`round music`);f.setAttribute(`aria-label`,`Music on or off`);let p=e=>{f.innerHTML=e?`&#9835;`:`<s>&#9835;</s>`,f.classList.toggle(`off`,!e)};p(localStorage.getItem(`beep-music`)!==`off`),kg(f,()=>p(t.onMusic()));let m=Og(`button`,`honk`,Dg);m.setAttribute(`aria-label`,`Honk`),kg(m,()=>{Ag(m),t.onHonk()});let h=Og(`div`,`topbar`);h.append(d,this.slots,f),this.play.append(h,o,m,this.hint);let g=Og(`button`,`big again`,`&#8635;`);g.setAttribute(`aria-label`,`Play again`),kg(g,()=>t.onAgain());let _=Og(`button`,`big home2`,`&#8962;`);_.setAttribute(`aria-label`,`Home`),kg(_,()=>t.onHome());let v=Og(`div`,`win-buttons`);v.append(g,_),this.win.append(Og(`div`,`yay`,`Yay!`),this.winItems,v);let y=Og(`button`,`big again resume`,`&#9654;`);y.setAttribute(`aria-label`,`Keep playing`),kg(y,()=>t.onResume());let b=Og(`button`,`big home2`,`&#8635;`);b.setAttribute(`aria-label`,`New map`),kg(b,()=>t.onAgain());let x=Og(`button`,`big home2`,`&#8962;`);x.setAttribute(`aria-label`,`Home`),kg(x,()=>t.onHome());let S=Og(`div`,`win-buttons`);if(S.append(x,y,b),this.pause.append(S,this.controlsToggle(t)),this.cars.append(this.controlsToggle(t,`corner`)),this.paintControls(),e.append(this.cars,this.maps,this.play,this.win,this.pause),document.fullscreenEnabled&&matchMedia(`(pointer: coarse)`).matches){let e=Og(`button`,`round fullscreen`,`&#x26F6;`);e.setAttribute(`aria-label`,`Full screen`),kg(e,()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>void 0)}),this.cars.append(e)}}controlsToggle(e,t=``){let n=Og(`div`,`ctl-toggle ${t}`);n.setAttribute(`role`,`radiogroup`),n.setAttribute(`aria-label`,`Controls`);for(let[t,r,i,a]of[[`easy`,`&#129528;`,`Easy`,`Easy: the car drives to where you touch`],[`touch`,`&#9757;&#65039;`,`Tap`,`Tap where you want to go`],[`pad`,`&#127918;`,`Pad`,`Joypad with go and stop buttons`]]){let o=Og(`button`,`ctl ${t}`,`<span class="i">${r}</span><span class="l">${i}</span>`);o.setAttribute(`role`,`radio`),o.setAttribute(`aria-label`,a),o.dataset.c=t,kg(o,()=>{this.controls!==t&&(this.controls=t,e.onControls(t),this.paintControls(),Ag(o))}),n.append(o)}return this.toggles.push(n),n}paintControls(){for(let e of this.toggles)for(let t of e.querySelectorAll(`.ctl`)){let e=t.dataset.c===this.controls;t.classList.toggle(`on`,e),t.setAttribute(`aria-checked`,String(e))}this.play.classList.toggle(`pad-mode`,this.controls===`pad`)}show(e){for(let t of[this.cars,this.maps,this.play,this.win,this.pause])t.classList.toggle(`hidden`,t!==e)}showCars(){window.clearTimeout(this.winTimer),this.show(this.cars)}showMaps(){this.show(this.maps)}showPlay(e,t,n){window.clearTimeout(this.winTimer),this.itemIcon=e,this.slots.replaceChildren();for(let n=0;n<t;n++){let t=Og(`div`,`slot`);t.append(Object.assign(Og(`img`),{src:e,alt:``})),this.slots.append(t)}this.hint.textContent=n,this.hint.classList.remove(`gone`),this.show(this.play)}showPause(){this.show(this.pause)}resume(){this.show(this.play)}hideHint(){this.hint.classList.add(`gone`)}setCollected(e){[...this.slots.children].forEach((t,n)=>{let r=t.classList.contains(`got`);t.classList.toggle(`got`,n<e),!r&&n<e&&Ag(t)})}showWin(e,t){this.winItems.replaceChildren();for(let t=0;t<e;t++){let e=Object.assign(Og(`img`),{src:this.itemIcon,alt:``});e.style.animationDelay=`${.1+t*.08}s`,this.winItems.append(e)}window.clearTimeout(this.winTimer),this.winTimer=window.setTimeout(()=>this.show(this.win),t)}},Mg=localStorage.getItem(`beep-controls`),Ng=class{el;onGesture;onHonkKey;controls=Mg===`pad`||Mg===`touch`?Mg:`easy`;pad={steer:0,throttle:0};look={yaw:0,tilt:0,zoom:0,active:!1};onRelease=()=>void 0;pointerActive=!1;px=0;py=0;pointerId=null;keys=new Set;touches=new Map;looking=!1;lookX=0;lookY=0;lookSpan=0;noDrive=!1;used=!1;constructor(e,t,n){this.el=e,this.onGesture=t,this.onHonkKey=n,e.addEventListener(`pointerdown`,t=>{this.onGesture(),this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault(),t.pointerType===`mouse`&&t.button!==0||this.touches.size>=2||this.controls===`pad`?(this.touches.size>=2&&(this.noDrive=!0),this.stopDriving(),this.startLook()):this.noDrive||this.pointerId!==null||(this.pointerId=t.pointerId,this.pointerActive=!0,this.px=t.clientX,this.py=t.clientY,this.used=!0)}),e.addEventListener(`pointermove`,e=>{let t=this.touches.get(e.pointerId);t&&(t.x=e.clientX,t.y=e.clientY,e.pointerId===this.pointerId&&(this.px=e.clientX,this.py=e.clientY),this.looking&&this.moveLook())});let r=e=>{this.touches.delete(e.pointerId)&&(e.pointerId===this.pointerId&&this.stopDriving(),this.touches.size===0?(this.looking=!1,this.look.active=!1,this.noDrive=!1):this.looking&&this.startLook())};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.look.zoom+=Math.max(-1,Math.min(1,e.deltaY/100))*.12},{passive:!1}),window.addEventListener(`keydown`,e=>{if(e.repeat)return;this.onGesture();let t=e.key.toLowerCase();t===` `||t===`h`?(this.onHonkKey(),e.preventDefault()):(this.keys.add(t),this.keyAxes().any&&(this.used=!0),t.startsWith(`arrow`)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),window.addEventListener(`blur`,()=>this.release())}stopDriving(){this.pointerId=null,this.pointerActive=!1}spread(){let e=0,t=0;for(let n of this.touches.values())e+=n.x,t+=n.y;let n=this.touches.size||1;e/=n,t/=n;let r=0;for(let n of this.touches.values())r+=Math.hypot(n.x-e,n.y-t);return{x:e,y:t,span:r/n}}startLook(){let e=this.spread();this.looking=!0,this.look.active=!0,this.lookX=e.x,this.lookY=e.y,this.lookSpan=e.span}moveLook(){let e=this.spread(),t=this.el.getBoundingClientRect(),n=Math.max(1,Math.min(t.width,t.height));this.look.yaw-=(e.x-this.lookX)/n*2.6,this.look.tilt+=(e.y-this.lookY)/n*2.2,this.touches.size>=2&&this.lookSpan>8&&e.span>8&&(this.look.zoom-=Math.log(e.span/this.lookSpan)),this.lookX=e.x,this.lookY=e.y,this.lookSpan=e.span}takeLook(e){return e.yaw=this.look.yaw,e.tilt=this.look.tilt,e.zoom=this.look.zoom,e.active=this.look.active,this.look.yaw=this.look.tilt=this.look.zoom=0,e}keyAxes(){let e=this.keys,t=e.has(`arrowup`)||e.has(`w`),n=e.has(`arrowdown`)||e.has(`s`),r=e.has(`arrowleft`)||e.has(`a`),i=e.has(`arrowright`)||e.has(`d`);return{throttle:t?1:n?-.6:0,steer:!!r-+!!i,any:t||n||r||i}}setControls(e){this.controls=e,localStorage.setItem(`beep-controls`,e),this.release()}release(){this.stopDriving(),this.touches.clear(),this.looking=!1,this.noDrive=!1,this.look.yaw=this.look.tilt=this.look.zoom=0,this.look.active=!1,this.keys.clear(),this.pad.steer=0,this.pad.throttle=0,this.onRelease()}},Pg=(e,t,n=``)=>{let r=document.createElement(e);return r.className=t,r.innerHTML=n,r},Fg=class{state;onUse;el=Pg(`div`,`pad`);zone=Pg(`div`,`stick-zone`);base=Pg(`div`,`stick-base`);knob=Pg(`div`,`stick-knob`);gasBtn=Pg(`button`,`pedal gas`,`<span>&#9650;</span>`);brakeBtn=Pg(`button`,`pedal brake`,`<span>&#9660;</span>`);stickId=null;ox=0;oy=0;sx=0;sy=0;gas=!1;brake=!1;constructor(e,t){this.state=e,this.onUse=t,this.gasBtn.setAttribute(`aria-label`,`Go`),this.brakeBtn.setAttribute(`aria-label`,`Stop and back up`),this.base.append(this.knob),this.zone.append(this.base),this.el.append(this.zone,this.brakeBtn,this.gasBtn),this.zone.addEventListener(`pointerdown`,e=>{if(e.preventDefault(),e.stopPropagation(),this.stickId!==null)return;this.stickId=e.pointerId;try{this.zone.setPointerCapture(e.pointerId)}catch{}let t=this.zone.getBoundingClientRect(),n=this.base.offsetWidth/2;this.ox=Math.max(t.left+n,Math.min(t.right-n,e.clientX)),this.oy=Math.max(t.top+n,Math.min(t.bottom-n,e.clientY)),this.base.style.left=`${this.ox-t.left-n}px`,this.base.style.top=`${this.oy-t.top-n}px`,this.base.style.bottom=`auto`,this.base.classList.add(`held`),this.move(e.clientX,e.clientY),this.onUse()}),this.zone.addEventListener(`pointermove`,e=>{e.pointerId===this.stickId&&this.move(e.clientX,e.clientY)});let n=e=>{e.pointerId===this.stickId&&(this.stickId=null,this.resetStick())};this.zone.addEventListener(`pointerup`,n),this.zone.addEventListener(`pointercancel`,n),this.zone.addEventListener(`lostpointercapture`,n),this.pedal(this.gasBtn,e=>this.gas=e),this.pedal(this.brakeBtn,e=>this.brake=e)}pedal(e,t){let n=null;e.addEventListener(`pointerdown`,r=>{r.preventDefault(),r.stopPropagation(),n=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}t(!0),e.classList.add(`down`),this.update(),this.onUse()});let r=r=>{r.pointerId===n&&(n=null,t(!1),e.classList.remove(`down`),this.update())};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault())}move(e,t){let n=this.base.offsetWidth*.36||40,r=(e-this.ox)/n,i=(t-this.oy)/n,a=Math.hypot(r,i);a>1&&(r/=a,i/=a),this.sx=r,this.sy=i,this.knob.style.transform=`translate(${r*n}px, ${i*n}px)`,this.update()}resetStick(){this.sx=this.sy=0,this.knob.style.transform=``,this.base.style.left=``,this.base.style.top=``,this.base.style.bottom=``,this.base.classList.remove(`held`),this.update()}update(){let e=e=>Math.abs(e)<.15?0:(e-Math.sign(e)*.15)/.85;this.state.steer=-e(this.sx);let t=-this.sy;this.state.throttle=this.gas?1:this.brake?-.5:t>.4?(t-.4)/.6:t<-.6?-.5:0}reset(){this.stickId=null,this.gas=this.brake=!1,this.gasBtn.classList.remove(`down`),this.brakeBtn.classList.remove(`down`),this.resetStick()}};function Ig(e,t,n={}){let r=n.size??160,i=new Xn;i.add(new Gs(16777215,14207152,2));let a=new cc(16774374,2.6);a.position.set(3,6,5),i.add(a);let o=new U;o.add(t),o.rotation.y=n.yaw??-.6,i.add(o),o.updateMatrixWorld(!0);let s=new dr().setFromObject(o).getBoundingSphere(new Ir),c=new rc(n.fov??30,1,.1,100),l=n.pitch??.35,u=s.radius/Math.sin(Wt.degToRad(c.fov/2))*1.02;c.position.set(s.center.x,s.center.y+Math.sin(l)*u,s.center.z+Math.cos(l)*u),c.lookAt(s.center);let d=e.domElement,f=e.getPixelRatio(),p=e.getSize(new z),m=p.x<r||p.y<r;m&&e.setSize(Math.max(p.x,r),Math.max(p.y,r),!1);let h=Math.min(Math.round(r*f),d.width,d.height),g=h/f,_=e.getViewport(new un),v=e.getScissor(new un),y=e.getScissorTest(),b=e.getClearColor(new W),x=e.getClearAlpha();e.setRenderTarget(null),e.setViewport(0,0,g,g),e.setScissor(0,0,g,g),e.setScissorTest(!0),e.setClearColor(0,0),e.clear(),e.render(i,c);let S=document.createElement(`canvas`);S.width=S.height=h,S.getContext(`2d`).drawImage(d,0,d.height-h,h,h,0,0,h,h);let C=S.toDataURL(`image/png`);return e.setViewport(_),e.setScissor(v),e.setScissorTest(y),e.setClearColor(b,x),m&&e.setSize(p.x,p.y,!1),o.remove(t),C}var Lg=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Rg=`
uniform vec3 top;
uniform vec3 horizon;
uniform vec3 bottom;
varying vec3 vDir;
void main() {
  float h = vDir.y;
  vec3 c = h > 0.0 ? mix(horizon, top, pow(smoothstep(0.0, 0.55, h), 0.8)) : mix(horizon, bottom, smoothstep(0.0, -0.2, h));
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,zg=matchMedia(`(pointer: coarse)`).matches,Bg=class{canvas;renderer;scene=new Xn;camera=new rc(50,1,.3,600);sun=new cc(16777215,2);hemi=new Gs(16777215,16777215,1);fog=new Yn(16777215,60,180);sky;sunOffset=new B(18,30,12);maxRatio=Math.min(window.devicePixelRatio||1,2);ratio=this.maxRatio;slowTime=0;fastTime=0;constructor(e){this.canvas=e,this.renderer=new Vd({canvas:e,antialias:this.maxRatio<2,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(this.ratio),this.renderer.outputColorSpace=$e,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.scene.fog=this.fog,this.sky=new G(new J(450,32,16),new vs({vertexShader:Lg,fragmentShader:Rg,side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new W},horizon:{value:new W},bottom:{value:new W}}})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky);let t=this.sun.shadow;t.mapSize.set(zg?1024:2048,zg?1024:2048),t.camera.left=-34,t.camera.right=34,t.camera.top=34,t.camera.bottom=-34,t.camera.near=1,t.camera.far=120,t.bias=-6e-4,t.normalBias=.04,t.radius=3,this.sun.castShadow=!0,this.scene.add(this.sun,this.sun.target,this.hemi),this.resize(),window.addEventListener(`resize`,()=>this.resize()),window.visualViewport?.addEventListener(`resize`,()=>this.resize())}setEnv(e){let t=this.sky.material.uniforms;t.top.value.setHex(e.skyTop),t.horizon.value.setHex(e.skyHorizon),t.bottom.value.setHex(e.skyBottom),this.fog.color.setHex(e.skyHorizon),this.fog.near=e.fogNear,this.fog.far=e.fogFar,this.sun.color.setHex(e.sun),this.sun.intensity=e.sunIntensity,this.hemi.color.setHex(e.hemiSky),this.hemi.groundColor.setHex(e.hemiGround),this.hemi.intensity=e.hemiIntensity}focus(e,t,n){let r=68/this.sun.shadow.mapSize.x,i=Math.round(e/r)*r,a=Math.round(n/r)*r;this.sun.target.position.set(i,t,a),this.sun.position.set(i+this.sunOffset.x,t+this.sunOffset.y,a+this.sunOffset.z),this.sky.position.copy(this.camera.position)}get aspect(){return this.camera.aspect}resize(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=this.camera.aspect<.8?62:50,this.camera.updateProjectionMatrix()}adapt(e){e>1/40?(this.slowTime+=e,this.fastTime=0):e<1/55&&(this.fastTime+=e,this.slowTime=Math.max(0,this.slowTime-e*.5)),this.slowTime>2&&this.ratio>1?(this.ratio=Math.max(1,this.ratio-.25),this.renderer.setPixelRatio(this.ratio),this.resize(),this.slowTime=0):this.fastTime>8&&this.ratio<this.maxRatio&&(this.ratio=Math.min(this.maxRatio,this.ratio+.25),this.renderer.setPixelRatio(this.ratio),this.resize(),this.fastTime=0)}render(){this.renderer.render(this.scene,this.camera)}},Vg=document.querySelector(`#c`),Hg;try{Hg=new Bg(Vg)}catch(e){let t=document.querySelector(`#ui`);throw t.innerHTML=`<section class="screen"><h1 class="title">Beep&nbsp;Beep!</h1><p class="prompt">Oops! This browser can't draw 3D right now.</p><button class="big again" aria-label="Try again">&#8635;</button></section>`,t.querySelector(`button`).addEventListener(`click`,()=>location.reload()),e}var Ug=new f;for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])window.addEventListener(e,()=>Ug.unlock(),{capture:!0,passive:!0});var Wg,Gg=new Ng(Vg,()=>Ug.unlock(),()=>Wg.honk());Wg=new Eg(Hg,Ug,Gg);var Kg=new Fg(Gg.pad,()=>{Gg.used=!0,Ug.unlock()});Gg.onRelease=()=>Kg.reset();var qg=Object.fromEntries(kf.map(e=>[e.id,Ig(Hg.renderer,e.build().root,{size:220,yaw:-.75,pitch:.32})])),Jg=Object.fromEntries(_g.map(e=>[e.id,Ig(Hg.renderer,Jf(e.item),{size:120,yaw:e.item===`starfish`||e.item===`star`||e.item===`banana`?0:-.5,pitch:e.item===`starfish`||e.item===`star`||e.item===`banana`?.1:.4})]));Wg.itemIcons=Jg;var Yg=new jg(document.querySelector(`#ui`),{onTap:()=>Ug.unlock(),onPickCar:e=>{Wg.pickCar(e),window.setTimeout(()=>Yg.showMaps(),380)},onPickMap:e=>{Ug.pop(),Wg.start(e)},onBack:()=>{Ug.pop(),Yg.showCars()},onHonk:()=>Wg.honk(),onHome:()=>{Ug.pop(),Wg.showMenu()},onAgain:()=>{Ug.pop(),Wg.again()},onPause:()=>{Ug.pop(),Wg.pause()},onResume:()=>{Ug.pop(),Wg.resume()},onControls:e=>{Ug.pop(),Gg.setControls(e)},onMusic:()=>(Ug.unlock(),Ug.setMusic(!Ug.musicOn),Ug.musicOn)},kf,qg,_g,Jg,Kg.el,Gg.controls);Wg.hud=Yg,Wg.showMenu(),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(Wg.mode===`play`?Wg.pause():Wg.mode===`paused`&&Wg.resume())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Wg.pause()});var Xg=new URLSearchParams(location.search),Zg=Xg.get(`map`);if(Zg&&_g.some(e=>e.id===Zg)){let e=Xg.get(`car`);e&&(Wg.carDef=kf.find(t=>t.id===e)??kf[0]);let t=Number(Xg.get(`seed`));Wg.start(Zg,Number.isFinite(t)&&Xg.has(`seed`)?t:void 0)}var Qg=performance.now(),$g=e=>{let t=e;for(;t>1e-6;){let e=Math.min(t,1/30);Wg.update(e),t-=e}},e_=e=>{let t=Math.min(.1,(e-Qg)/1e3);Qg=e,Hg.adapt(t),$g(t),Hg.render(),requestAnimationFrame(e_)};requestAnimationFrame(e_);var t_=0;Vg.addEventListener(`webglcontextlost`,()=>{window.clearTimeout(t_);let e=()=>{document.hidden?t_=window.setTimeout(e,1e3):Hg.renderer.getContext().isContextLost()&&location.reload()};t_=window.setTimeout(e,2500)}),Vg.addEventListener(`webglcontextrestored`,()=>window.clearTimeout(t_));