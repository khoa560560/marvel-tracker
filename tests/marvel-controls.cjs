// Run with node tests/marvel-controls.cjs. No network, credentials or browser needed.
const source=require("node:fs").readFileSync("assets/index-LiveTmdb2.js","utf8");
const check=(x,m)=>{if(!x)throw Error(m)};
function between(start,end) {
  const i=source.indexOf(start),j=source.indexOf(end,i+start.length);
  check(i>=0&&j>i,start);return source.slice(i,j);
}
const parts=between("function _mhRate(","function _SoloCinema(");
const sync=between("const filmClock=ve.useRef(null);","// Periodic Host Sync");
const controls=between("const applyLocalPauseState=paused","const [_kbToast");
const seek=between("const handleHostTogglePause=()=>","const handleStopMedia=");
function target(props={}) {
 const listeners={};
 return {...props,addEventListener(k,f){(listeners[k]??=[]).push(f)},emit(k,d){for(const f of listeners[k]||[])f(d)}};
}
let now=1000, next=1;
const timers=new Map();
const after=(fn,time)=>{const id=next++;timers.set(id,{fn,at:now+time});return id};
const advance=ms=>{now+=ms;for(const [id,t] of timers)if(t.at<=now){timers.delete(id);t.fn()}};
function make(sourceKind,isHost){
 const win=target(),out=[],actions=[];
 const video=sourceKind==="file"?target({textTracks:target({length:0}),readyState:4,paused:false,currentTime:7,duration:300,
  seeking:false,seekable:{length:0},playbackRate:1,volume:.6,play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true}}):null;
 const frame=video?null:{contentWindow:{postMessage(msg){actions.push(JSON.parse(msg))}}};
 const bindings={window:win,document:target(),performance:{now:()=>now},setTimeout:after,clearTimeout:id=>timers.delete(id),
  setInterval:()=>1,clearInterval:()=>{},AbortController:class{signal=target();abort(){}},
  o:true,step:"room",themeId:"marvel",rtStatus:"live",isHost,ytId:video?null:"youtubeID01",
  extMedia:video?{kind:"video",url:"https://media.example/test.mp4"}:null,extVideoRef:{current:video},ytFrameRef:{current:frame},
  isHostRef:{current:isHost},membersRef:{current:[{id:"owner"},{id:"viewer"}]},isPausedRef:{current:false},
  peerIdRef:{current:isHost?"owner":"viewer"},chRef:{current:{send:msg=>{out.push(msg);return Promise.resolve()}}},
  ytPosRef:{current:0},localVideoRef:{},remoteVideoRef:{},_stampWp:x=>x,setRemoteMuted:()=>{},
  ve:{useRef:current=>({current}),useEffect:f=>f()}};
 const run=new Function(...Object.keys(bindings),parts+"\nlet isPaused=false;const setIsPaused=p=>{isPaused=p};\n"+controls+"\n"+seek+"\n"+sync+"\nreturn {clock:filmClock.current,pause:handleHostTogglePause,seek:handleHostSeek}");
 const api=run(...Object.values(bindings));
 return {...api,video,out,actions,info:(info,origin="https://www.youtube.com")=>win.emit("message",{origin,source:frame.contentWindow,data:{event:"infoDelivery",info}})};
}
const host=make("file",true),guest=make("file",false);
const packet=(player,event="wp-sync")=>player.out.filter(m=>m.event===event).at(-1).payload;
guest.video.currentTime=5;guest.clock.receive(packet(host));
check(Math.abs(guest.video.currentTime-7)<.25,"repair 2s drift");
const prior=guest.out.length;guest.pause();guest.seek(40,true);
check(guest.out.length===prior&&guest.video.currentTime<8,"guest cannot control room");
host.pause();guest.clock.schedule(packet(host,"wp-pause"));advance(300);
check(host.video.paused&&guest.video.paused,"pause");
host.seek(136,true);guest.clock.schedule(packet(host,"wp-seek"));advance(300);
check(host.video.currentTime===136&&guest.video.currentTime===136&&guest.video.paused,"scrub while paused");
host.pause();guest.clock.schedule(packet(host,"wp-pause"));advance(300);
check(!host.video.paused&&!guest.video.paused,"resume");
host.video.playbackRate=1.5;host.video.emit("ratechange");guest.clock.receive(packet(host));
check(guest.video.playbackRate===1.5,"speed");
const late=make("file",false);late.clock.receive(packet(host));
check(Math.abs(late.video.currentTime-136)<.25&&late.video.playbackRate===1.5,"late guest");
const yt=make("youtube",true),viewer=make("youtube",false);
yt.info({playerState:1,currentTime:8},"https://example.com");check(!yt.out.length,"ignore unrelated frame");
yt.info({playerState:1,currentTime:8});viewer.info({playerState:1,currentTime:8});viewer.clock.receive(packet(yt));
advance(300);yt.info({playerState:2,currentTime:8.3});viewer.clock.receive(packet(yt));
check(viewer.actions.some(a=>a.func==="pauseVideo"),"native youtube pause");
advance(400);viewer.info({playerState:2,currentTime:8.3});yt.info({playerState:2,currentTime:90});
viewer.clock.receive(packet(yt));check(viewer.actions.some(a=>a.func==="seekTo"&&a.args[0]===90),"youtube seek");
advance(1100);yt.info({playerState:1,currentTime:90,playbackRate:1.25});viewer.clock.receive(packet(yt));
check(viewer.actions.some(a=>a.func==="playVideo")&&viewer.actions.some(a=>a.func==="setPlaybackRate"&&a.args[0]===1.25),"youtube resume and speed");
check(!viewer.out.some(x=>x.event==="wp-sync"),"no guest broadcasts");
console.log("PASS host, guest, drift, pause, seek, resume, rate, late join and YouTube events");
function mount(host){
 const componentVideo=target({currentTime:0,duration:120,volume:.7,paused:false,playbackRate:1,
   textTracks:Object.assign([ {kind:"metadata",mode:"hidden"},{kind:"subtitles",language:"en",mode:"disabled"},
    {kind:"captions",language:"vi",label:"Tiếng Việt",mode:"showing"} ],target())});
 const controls={},events=[],notes=[],refs=[],state=[],effects=[];let ri=0,si=0,mounted=false;
 const ve={useRef:current=>refs[ri++]??={current},useState:x=>{const i=si++;if(!(i in state))state[i]=x;
 return [state[i],v=>state[i]=typeof v==="function"?v(state[i]):v]},useEffect:f=>{if(!mounted)effects.push(f)}};
 const element=(tag,p)=>({tag,...p}),C={jsx:element,jsxs:element};
 const fn=new Function("ve","C","setTimeout","clearTimeout","AbortController",parts+"\nreturn _MarvelTransport")(ve,C,after,id=>timers.delete(id),class{abort(){}});
 const render=()=>{
   ri=si=0;
   const tree=fn({video:{current:componentVideo},host,controls,toggle:()=>events.push("toggle"),seek:v=>events.push(v),muted:()=>{},notify:s=>notes.push(s)});
   if(!mounted){mounted=true;for(const f of effects)f()}
   const nodes=[];function visit(t){if(Array.isArray(t))t.forEach(visit);else if(t&&typeof t==="object"){nodes.push(t);visit(t.children)}}visit(tree);
   return nodes;
 };
 render();return {v:componentVideo,controls:controls.current,events,notes,render,get:key=>render().find(x=>x["aria-label"]===key||x.children===key||x.className===key)};
}
const player=mount(true),other=mount(false);
player.controls.captions();
check(player.v.textTracks[2].mode==="disabled"&&other.v.textTracks[2].mode==="showing","local CC off");
player.controls.captions();check(player.v.textTracks[2].mode==="showing","CC restores Vietnamese");
player.get("Phụ đề (C)").onClick();player.get("en").onClick();
check(player.v.textTracks[1].mode==="showing"&&player.v.textTracks[2].mode==="disabled","language select");
player.get("Phụ đề (C)").onClick();player.get("Tắt phụ đề").onClick();
check(player.v.textTracks[1].mode==="disabled"&&player.v.textTracks[0].mode==="hidden","CC menu preserves metadata");
player.v._mhHls={subtitleTracks:[{lang:"vi",name:"Vietsub"}],subtitleDisplay:true,subtitleTrack:0,levels:[{height:1080}],autoLevelEnabled:true};
player.controls.captions();check(player.v._mhHls.subtitleTrack===-1&&!player.v._mhHls.subtitleDisplay,"HLS off");
player.controls.captions();check(player.v._mhHls.subtitleTrack===0&&player.v._mhHls.subtitleDisplay,"HLS on");
player.get("Cài đặt").onClick();player.get("1080p").onClick();check(player.v._mhHls.nextLevel===0,"HLS resolution");
player.get("mh-watch-hit").onClick();other.get("mh-watch-hit").onClick();
check(other.events.length===0&&other.get("Tua phim").disabled&&player.events.join()==="toggle","host overlay");
const scrub=player.get("Tua phim");scrub.onChange({target:{value:21}});scrub.onChange({target:{value:53}});scrub.onPointerUp();
check(player.events.join()==="toggle,53","one seek per scrub");
other.controls.volume(.3);check(other.v.volume===.3&&player.v.volume===.7,"local volume");
advance(3200);check(!player.get("mh-watch")["data-show"],"auto hide");
player.get("mh-watch").onPointerMove();check(player.get("mh-watch")["data-show"],"wake");
other.v.textTracks.length=0;other.controls.captions();check(other.notes.length===1,"missing CC");
check(source.includes('controls='+'$'+'{themeId==="marvel"?1:0}')&&source.includes('pointerEvents:themeId==="marvel"?"auto":"none"'),"native YouTube");
console.log("PASS individual CC, HLS, language, volume, seek bar, auto-hide and host-only actions");
