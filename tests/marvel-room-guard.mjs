// Attacks on real Supabase rooms. The attacker holds the invite link and drives a hand-written client
// that obeys no rule of the app. Needs the static server of marvel-hall-qa and network access.
import assert from 'node:assert/strict'
import http from 'node:http'
import {chromium} from 'playwright-core'
const base=process.env.QA_BASE||'http://127.0.0.1:5173'
const bundle=await(await fetch(base+'/assets/index-LiveTmdb2.js')).text()
const project=/https:\/\/[a-z0-9]{20}\.supabase\.co/.exec(bundle)[0],apikey=/sb_publishable_[\w-]+/.exec(bundle)[0]
const EC={name:'ECDSA',namedCurve:'P-256',hash:'SHA-256'},b64=u=>Buffer.from(u).toString('base64url')
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),pass=text=>console.log('PASS '+text)

// Ten silent minutes: a film for the <video> element without a media dependency.
const wav=Buffer.alloc(44+8000*600,128);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8)
wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28)
wav.writeUInt16LE(1,32);wav.writeUInt16LE(8,34);wav.write('data',36);wav.writeUInt32LE(wav.length-44,40)
const films=http.createServer((q,r)=>{
  const m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||''),a=m?+m[1]:0,b=m&&m[2]?+m[2]:wav.length-1
  r.writeHead(m?206:200,{'Content-Type':'audio/wav','Accept-Ranges':'bytes','Access-Control-Allow-Origin':'*','Content-Length':b-a+1,
    ...(m?{'Content-Range':`bytes ${a}-${b}/${wav.length}`}:{})})
  r.end(wav.subarray(a,b+1))
})
await new Promise(r=>films.listen(0,'127.0.0.1',r))
const film=name=>`http://127.0.0.1:${films.address().port}/${name}.webm`

const identity=async()=>{
  const pair=await crypto.subtle.generateKey(EC,true,['sign','verify']),raw=await crypto.subtle.exportKey('raw',pair.publicKey)
  return{id:b64(await crypto.subtle.digest('SHA-256',raw)).slice(0,22),pub:b64(raw),secret:pair.privateKey}
}
async function intruder(topic,me,presence=me.id){
  const ws=new WebSocket(`${project.replace('https','wss')}/realtime/v1/websocket?apikey=${apikey}&vsn=1.0.0`)
  const full='realtime:watch-party-'+topic,heard=[],metas=[];let ref=1,n=0,inside
  const joined=new Promise(r=>inside=r)
  const push=(event,payload,to=full)=>ws.send(JSON.stringify({topic:to,event,payload,ref:String(++ref),join_ref:'1'}))
  ws.onmessage=e=>{
    const m=JSON.parse(e.data),present=m.event==='presence_diff'?m.payload.joins:m.event==='presence_state'?m.payload:{}
    if(m.event==='phx_reply'&&m.topic===full)inside()
    if(m.event==='broadcast')heard.push(m.payload)
    for(const [id,{metas:list}] of Object.entries(present))for(const meta of list)metas.push({id,...meta})
  }
  await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no})
  const beat=setInterval(()=>push('heartbeat',{},'phoenix'),20000)
  push('phx_join',{config:{presence:{key:presence,enabled:true},broadcast:{self:false}}});await joined
  // "claimed" puts another public key on the packet: the signature stays the intruder's own.
  const sign=async(event,data,claimed=me.pub)=>{
    const at=n=Math.max(n+1,Date.now()),body=JSON.stringify(data)
    return{pub:claimed,n:at,body,sig:b64(await crypto.subtle.sign(EC,me.secret,new TextEncoder().encode(JSON.stringify([full,event,at,body]))))}
  }
  return{heard,metas,sign,say:(event,payload)=>push('broadcast',{type:'broadcast',event,payload}),
    track:payload=>push('presence',{type:'presence',event:'track',payload}),close(){clearInterval(beat);ws.close()}}
}

// The server delivers presence late and sometimes drops it, so a forgery counts only once a spy saw it arrive.
async function plant(spy,who,entry){
  const from=spy.metas.length
  for(let i=0;i<40;i++){
    if(i%10===0)who.track(entry)
    if(spy.metas.slice(from).some(m=>m.sig===entry.sig&&m.name===entry.name))return sleep(500)
    await sleep(250)
  }
  assert.fail('a forged presence entry never reached the room')
}

// Made-up identities must not push the host's last packet number out of a guest's memory.
{
  const part=bundle.slice(bundle.indexOf('const _SIGN='),bundle.indexOf('const _STREAM_PRESETS='))
  const {_newKey,_guardRoom}=new Function(part+';return{_newKey,_guardRoom}')()
  const [host,guest]=await Promise.all([_newKey(),_newKey()])
  const wire=me=>{
    const ch={topic:'t',state:'joined',sent:[],listed:{},handlers:{},subscribe(act){this.status=act;return this},send(m){this.sent.push(m);return Promise.resolve('ok')},on(type,{event},act){this.handlers[event]=act;return this},presenceState(){return this.listed}}
    return _guardRoom(ch,me,host.id)
  }
  const to=wire(guest),from=wire(host),got=[],settle=()=>sleep(60)
  to.on('presence',{event:'sync'},()=>{})
  for(const event of ['wp-iam','wp-pause'])to.on('broadcast',{event},m=>got.push(m.payload.tag))
  await to.send({type:'broadcast',event:'wp-who',payload:{}})
  await from.send({type:'broadcast',event:'wp-iam',payload:{echo:JSON.parse(to.sent[0].payload.body).nonce,tag:'hello'}})
  await from.send({type:'broadcast',event:'wp-pause',payload:{tag:'pause'}})
  for(const m of from.sent)to.handlers[m.event](m)
  await settle();assert.deepEqual(got,['hello','pause'],'the guard refuses a real host')
  for(let i=0;i<700;i++){const fake=wire(await _newKey());await fake.send({type:'broadcast',event:'wp-iam',payload:{tag:'fake'}});to.handlers['wp-iam'](fake.sent[0])}
  while(got.length<702)await settle()
  to.handlers['wp-pause'](from.sent[1]);await settle()
  assert.equal(got.at(-1),'fake','after a flood of identities an old host packet worked again')
  pass('a flood of made-up identities does not make a guest forget the host')
  // The server's list of viewers is seconds behind a goodbye.
  to.on('broadcast',{event:'wp-bye'},()=>{})
  await from.send({type:'presence',event:'track',payload:{name:'host'}});to.listed={[host.id]:[from.sent.at(-1).payload]}
  to.handlers.sync({});await settle();assert.deepEqual(Object.keys(to.presenceState()),[host.id],'the host is missing from the room')
  const early=wire(await _newKey());early.on('presence',{event:'sync'},()=>{});early.listed=to.listed;early.handlers.sync({});await settle()
  assert.deepEqual(early.sent.map(m=>m.event),['wp-req'],'a friend who was here before the host does not ask for the film')
  // The list can be just as late when the host arrives, so hearing the host is enough to ask.
  const keen=wire(await _newKey()),acted=[],hear=()=>keen.handlers['wp-pose'](from.sent.at(-1));keen.on('broadcast',{event:'wp-pose'},m=>acted.push(m))
  await from.send({type:'broadcast',event:'wp-pose',payload:{}});hear();hear();await settle()
  assert.deepEqual(keen.sent.map(m=>m.event),['wp-req'],'a friend who hears the host still waits for the list')
  await sleep(1000);hear();for(let i=0;i<50&&keen.sent.length<2;i++)await settle()
  assert.deepEqual([keen.sent.length,acted.length],[2,0],'a lost question is not asked again, or an unproved host is believed')
  pass('a friend who hears the host asks for the film without waiting for the list, once a second at most')
  await from.send({type:'broadcast',event:'wp-bye',payload:{}});to.handlers['wp-bye'](from.sent.at(-1));to.handlers.sync({});await settle()
  assert.deepEqual(to.presenceState(),{},'a host who said goodbye is back in the room')
  pass('somebody who said goodbye stays away while the server still lists them')
  // Supabase throws out whoever changes the list six times without a pause of five seconds.
  const mover=wire(host),friend=wire(await _newKey()),seat=()=>friend.presenceState()[host.id]?.[0].seat,listed=()=>mover.sent.filter(m=>m.event==='track')
  const sit=async seat=>{await mover.send({type:'broadcast',event:'wp-iam',payload:{echo:JSON.parse(friend.sent[0].payload.body).nonce,seat}});await mover.send({type:'presence',event:'track',payload:{seat}})}
  const sees=async()=>{friend.handlers['wp-iam'](mover.sent.findLast(m=>m.event==='wp-iam'));friend.listed={[host.id]:[listed().at(-1).payload]};friend.handlers.sync({});await settle();return seat()}
  friend.on('presence',{event:'sync'},()=>{});friend.on('broadcast',{event:'wp-iam'},()=>{});await friend.send({type:'broadcast',event:'wp-who',payload:{}})
  mover.subscribe(()=>{});mover.status('SUBSCRIBED');await sit('A01');assert.equal(await sees(),'A01')
  for(const seat of ['','B02','','C03'])await sit(seat)
  assert.equal(listed().length,1,'every change of seat goes to the server list at once')
  assert.equal(await sees(),'C03','a friend sees the old seat until the list follows')
  await sleep(6100);assert.equal(listed().length,2,'the list never hears of the last seat');friend.handlers['wp-iam']=()=>{};assert.equal(await sees(),'C03')
  mover.status('SUBSCRIBED');await sit('D04');assert.equal(listed().length,3,'whoever reconnects is not listed at once')
  pass('the server list follows the seats slowly, and friends see the new seat at once')
}

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--autoplay-policy=no-user-gesture-required','--mute-audio']})
const problems=[],intruders=[],enter=async(...a)=>{const x=await intruder(...a);intruders.push(x);return x}
async function open(url,context){
  const page=await(context??await browser.newContext()).newPage()
  page.on('pageerror',e=>problems.push(e.message));page.setDefaultTimeout(12000)
  page.on('console',m=>{if(m.text().includes('[room]'))problems.push(m.text())})
  await page.addInitScript(()=>{
    window.offers=0;window.loaded=[]
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.invitation=t}}})
    const RTC=RTCPeerConnection;window.RTCPeerConnection=function(...a){offers++;return new RTC(...a)}
    const src=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src')
    Object.defineProperty(HTMLMediaElement.prototype,'src',{...src,set(v){loaded.push(v);src.set.call(this,v)}})
  })
  // The server's list of viewers often comes late: "deaf" pages miss its changes. A "dead" link carries nothing and reports nothing, a "held" one delivers later.
  await page.routeWebSocket(/supabase/,ws=>{
    if(page.refused)return ws.close({code:1001})
    const server=ws.connectToServer(),pass=run=>page.held?page.held.push(run):run();page.link=ws
    ws.onMessage(m=>{if(page.dead!==ws)pass(()=>server.send(m))})
    server.onMessage(m=>{if(page.dead!==ws&&!(page.deaf&&String(m).includes('presence_diff')))pass(()=>ws.send(m))})
  })
  await page.goto(base+url);return page
}
const ready=page=>page.locator('.mh-hall[data-state=ready]').waitFor()
async function invited(page){
  await ready(page);await press(page,'Mời bạn / Xem chung');await page.waitForFunction(()=>window.invitation)
  return'/'+new URL(await page.evaluate(()=>invitation)).search
}
async function room(){
  // Another tab where the cinema was only opened must not keep the host from getting this room back.
  const idle=await open('/?cinema=marvel');await ready(idle)
  const host=await open('/?cinema=marvel',idle.context()),invite=await invited(host),link=new URLSearchParams(invite.slice(1))
  await host.getByText(/người trong rạp/).waitFor()
  return{host,invite,code:link.get('room'),key:link.get('host')}
}
async function join(invite){const page=await open(invite);await ready(page);await page.locator('.mh-film').click();return page}
const dock=async page=>{if(!await page.locator('.mh-dock').count())await page.locator('.mh-film').click()} // it closes when a film starts
const press=async(host,name)=>{await dock(host);await host.locator('.mh-dock').getByRole('button',{name,exact:true}).click()}
const show=async(host,name)=>{await dock(host);await host.getByLabel('Link phim').fill(film(name));await press(host,'Phát')}
const reads=async(page,text)=>{await dock(page);await page.locator('.mh-dock').getByText(text).waitFor()}
const hide=(page,on)=>page.evaluate(on=>{for(const [k,v] of [['hidden',on],['visibilityState',on?'hidden':'visible']])Object.defineProperty(document,k,{get:()=>v,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))},on)
const says=async page=>{await dock(page);return page.locator('.mh-dock').innerText()}
const state=page=>page.evaluate(()=>{const v=document.querySelector('.mh-player video');return{film:v?.currentSrc.split('/').pop()??null,paused:v?.paused,offers,t:v?.currentTime}})
const playing=(page,name)=>page.waitForFunction(name=>{const v=document.querySelector('.mh-player video');return v?.currentSrc.endsWith(name+'.webm')&&!v.paused&&v.currentTime>.4},name)
const paused=(page,want,timeout)=>page.waitForFunction(want=>document.querySelector('.mh-player video').paused===want,want,{timeout})
async function untouched(pages,name,why){
  const before=await Promise.all(pages.map(state));await sleep(1300);const after=await Promise.all(pages.map(state))
  after.forEach((s,i)=>{
    assert.deepEqual([s.film,s.paused,s.offers],[name+'.webm',false,0],why)
    const ran=s.t-before[i].t;assert(ran>.8&&ran<2.6,why+': the film jumped '+ran.toFixed(2)+'s')
  })
}

try{
  // 1. The link proves who the host is. The six digit code alone leads nowhere.
  const [a,b]=await Promise.all([room(),room()])
  assert.match(a.key??'',/^[\w-]{22}$/,'the invite link does not name the host key')
  await Promise.all([`/?room=${a.code}&theme=marvel`,`/?room=${a.code}&theme=marvel&host=${a.key.slice(1)}`].map(async bad=>{
    const page=await open(bad);await page.getByText('Không vào được rạp').waitFor();await page.getByText(/xin chủ rạp gửi link mời mới/).waitFor()
    await page.context().close()
  }))
  pass('the invite link names the host, and a link without that proof is refused')

  // 2. A guest with a valid link cannot move the shared film in any way.
  const me=await identity(),topic=a.code+'-'+a.key,stranger=await enter(a.code,await identity())
  const victim=await join(a.invite),mallory=await enter(topic,me)
  await show(a.host,'A');await Promise.all([a.host,victim].map(p=>playing(p,'A')))
  for(let i=0;i<8;i++){await victim.keyboard.press('f');await sleep(250)}
  await press(a.host,'Tạm dừng');await paused(victim,true);await press(a.host,'Phát tiếp');await paused(victim,false)
  pass('a guest who keeps sitting down and standing up stays in the room')
  assert.equal(stranger.heard.length+stranger.metas.length,0,'the room code alone lets a stranger listen in')
  await plant(mallory,mallory,await mallory.sign('track',{name:'Mallory',host:true,seat:''}))
  await reads(a.host,/^3 người trong rạp/) // the intruder is a working guest, so silence below means refusal
  await sleep(1000)
  const hostPub=mallory.heard.find(m=>m.event==='wp-sync').payload.pub
  const victimId=mallory.metas.map(m=>m.id).find(id=>id!==a.key&&id!==me.id)
  // Somebody who leaves right after the hello was never on the server's list, so no goodbye is reported for them.
  const brief=await identity(),ghost=await enter(topic,brief)
  ghost.say('wp-iam',await ghost.sign('wp-iam',{id:brief.id,name:'Brief'}));await reads(victim,/^4 người trong rạp/)
  ghost.close();await reads(victim,/^3 người trong rạp/)
  const orders=[['wp-pause',{paused:true}],['wp-pause',{paused:true,at:0,media:0}],['wp-seek',{sec:300}],['wp-stop',{}],['wp-yt',{ytId:null,extMedia:null}],
    ['wp-yt',{ytId:null,extMedia:{kind:'video',url:film('EVIL'),label:'x'}}],['wp-sync',{sec:300,paused:true,running:false,clock:1e12}],
    ['wp-offer',{sdp:{type:'offer',sdp:'v=0\r\n'}}],['wp-live-ready',{}],['wp-transfer-host',{to:me.id}],['wp-countdown',{}],
    ['wp-fx',{fx:{id:'portal',name:'x',icon:'x',color:'red'}}],['wp-chat',{id:'1',name:{},text:{}}],['wp-react',{emoji:{}}]]
  await plant(mallory,mallory,{name:'x',host:true});const quiet=mallory.heard.length
  for(const [event,data] of orders)for(const to of [a.key,victimId]){
    const claim={from:a.key,id:a.key,to,host:true,room:a.code,cinema:'marvel',...data}
    mallory.say(event,claim)                                    // the open protocol of older releases
    mallory.say(event,await mallory.sign(event,claim))          // correctly signed by somebody who is not the host
    mallory.say(event,await mallory.sign(event,claim,hostPub))  // the host's public key above a foreign signature
  }
  await untouched([a.host,victim],'A','a guest took over the film')
  assert(!mallory.heard.slice(quiet).some(m=>m.event==='wp-req'),'a guest made others ask the host for a new stream')
  pass('a guest cannot pause, seek, swap, stop, stream or take the host role')

  // 3. Real host packets are worthless when repeated, altered or used elsewhere.
  await press(a.host,'Tạm dừng');await paused(victim,true)
  await press(a.host,'Phát tiếp');await paused(victim,false);await sleep(500)
  const stop=mallory.heard.find(m=>m.event==='wp-pause'&&JSON.parse(m.payload.body).paused).payload
  const sync=mallory.heard.filter(m=>m.event==='wp-sync').at(-1).payload
  mallory.say('wp-pause',stop)
  mallory.say('wp-pause',{...stop,n:Date.now()+1e6})
  mallory.say('wp-seek',{...stop,n:Date.now()+1e6,body:JSON.stringify({...JSON.parse(stop.body),sec:300})})
  mallory.say('wp-pause',{...sync,n:Date.now()+1e6})
  mallory.say('wp-sync',{...sync,n:Date.now()+1e6,body:sync.body.replace('"paused":false','"paused":true')})
  await untouched([a.host,victim],'A','a repeated or altered host packet worked')
  const guestB=await join(b.invite);await show(b.host,'B');await Promise.all([b.host,guestB].map(p=>playing(p,'B')))
  const other=await enter(b.code+'-'+b.key,me)
  for(const {event,payload} of mallory.heard)other.say(event,payload)
  await untouched([b.host,guestB],'B','packets from one room worked in another')
  await Promise.all([b.host,guestB].map(p=>p.context().close()))
  pass('host packets cannot be repeated, altered or carried into another room')

  // 4. Nobody can speak for another viewer.
  await plant(mallory,mallory,await mallory.sign('track',{name:'Mallory',host:true,seat:''}))
  const twin=await enter(topic,me,a.key);await plant(mallory,twin,await twin.sign('track',{name:'x',host:false,seat:'A01'}))
  for(const id of [victimId,a.key])for(const [event,data] of [['wp-iam',{name:'x',seat:'A01',host:false}],['wp-bye',{}]]){
    mallory.say(event,{id,from:id,room:a.code,cinema:'marvel',...data});mallory.say(event,await mallory.sign(event,{id,from:id,...data}))
  }
  // A forged goodbye removes its own sender at most. Look often: the next presence update would hide a removal.
  for(let i=0;i<12;i++){
    await sleep(150)
    for(const page of [a.host,victim])assert.match(await says(page),/(^|\n)[23] người trong rạp/,'a guest removed another viewer')
    assert.match(await says(victim),/Chủ rạp điều khiển phim/,'a guest removed the host')
  }
  pass('a guest cannot remove or impersonate the host or another guest')

  // 5. A late guest only believes a host who answers now, not a recording.
  mallory.say('wp-who',await mallory.sign('wp-who',{nonce:'recorded'})) // the host answers any guest, so there is a greeting to record
  await show(a.host,'OLD');await Promise.all([a.host,victim].map(p=>playing(p,'OLD')))
  await show(a.host,'C');await Promise.all([a.host,victim].map(p=>playing(p,'C')))
  const tape=mallory.heard.filter(m=>m.payload.pub===hostPub&&(m.event==='wp-iam'||m.event==='wp-yt'&&m.payload.body.includes('/OLD.webm')))
  assert(tape.some(m=>m.event==='wp-yt')&&tape.some(m=>m.event==='wp-iam'),'nothing was recorded')
  const spam=setInterval(()=>{for(const {event,payload} of tape)mallory.say(event,payload)},150)
  const late=await join(a.invite);await playing(late,'C')
  await untouched([a.host,victim,late],'C','a recorded packet changed the film');clearInterval(spam)
  assert.deepEqual(await late.evaluate(()=>loaded.filter(x=>!x.endsWith('/C.webm'))),[],'a late guest was shown a recorded packet')
  pass('neither a late guest nor an old one can be fooled with recorded packets')

  // 6. Broken packets do not break the page, and the real host still has control.
  const junk=[null,1,'x',[],{},{pub:hostPub},{pub:'!',sig:'!',n:1,body:'{}'},{...sync,body:'{'},{...sync,sig:null},{...sync,n:'9'},{...sync,pub:sync.pub.slice(2)}]
  for(const event of ['wp-iam','wp-pose','wp-req','wp-who','wp-clock','wp-ice','wp-answer','wp-yt','wp-bye'])for(const payload of junk)mallory.say(event,payload)
  await sleep(400)
  for(const event of ['wp-iam','wp-pose','wp-req','wp-who','wp-clock','wp-ice','wp-answer'])for(const data of [null,7,
    {name:{},seat:{},av:[],of:1},{to:victimId,candidates:[{}],sdp:'x',nonce:{}}])mallory.say(event,await mallory.sign(event,data))
  mallory.track(await mallory.sign('track',{name:{},seat:{},host:{}}))
  await untouched([a.host,victim,late],'C','broken packets changed the film')
  await press(a.host,'Tạm dừng');await Promise.all([victim,late].map(p=>paused(p,true)))
  pass('broken packets are ignored and the real host still controls everyone')

  // 7. A host who reloads by accident gets the same room back. Leaving on purpose ends it.
  const again=async()=>{await a.host.goto(base+'/?cinema=marvel');return invited(a.host)}
  await a.host.goto('about:blank');await victim.getByText(/Chủ rạp bị mất kết nối/).waitFor()
  // Another tab that only shows the cinema leaves the room to the tab that invites.
  const tab=await open('/?cinema=marvel',a.host.context());await ready(tab);await sleep(500)
  assert.equal(await again(),a.invite,'a reloaded host must keep the invite link')
  assert.notEqual(await invited(tab),a.invite,'two tabs hold the same room');await tab.close()
  await show(a.host,'D');await Promise.all([a.host,victim,late].map(p=>playing(p,'D')))
  await untouched([a.host,victim,late],'D','the returned host is not in control')
  pass('a host who reloads returns to the same room and friends keep watching')
  // The room is stored just after the invitation, so give it a moment before making it older.
  const age=async hours=>{await sleep(300);await a.host.evaluate(hours=>new Promise((ok,no)=>{const q=indexedDB.open('marvel-room',1);q.onsuccess=()=>{const db=q.result,tx=db.transaction('host','readwrite'),s=tx.objectStore('host'),r=s.get('room');r.onsuccess=()=>{r.result.at-=hours*36e5;s.put(r.result,'room')};tx.oncomplete=()=>{db.close();ok()};tx.onabort=()=>no(tx.error)}}),hours)}
  await age(11);assert.equal(await again(),a.invite,'a room was forgotten after 11 hours')
  await age(2);assert.equal(await again(),a.invite,'a room was forgotten 2 hours after its last use')
  pass('the 12 hours a room is kept start again every time the host opens it')
  // The host starts another film before opening the room again. This page has been open for 40 minutes.
  await a.host.goto(base+'/?cinema=marvel');await ready(a.host);await a.host.evaluate(()=>{const now=performance.now.bind(performance);performance.now=()=>now()+24e5})
  await show(a.host,'E');await playing(a.host,'E');assert.equal(await invited(a.host),a.invite);await Promise.all([victim,late].map(p=>playing(p,'E')))
  await press(a.host,'Tạm dừng');await paused(victim,true);await press(a.host,'Phát tiếp');await paused(victim,false)
  // Then the same film again, on a clock set back, with a friend who opened the link while the host was away.
  await a.host.goto('about:blank');const early=await open(a.invite);await ready(early)
  await a.host.addInitScript(()=>{const now=Date.now;Date.now=()=>now()-6e5})
  await a.host.goto(base+'/?cinema=marvel');await ready(a.host);await show(a.host,'E');await playing(a.host,'E')
  assert.equal(await invited(a.host),a.invite);await playing(early,'E');await early.context().close()
  for(const [button,want] of [['Tạm dừng',true],['Phát tiếp',false]]){await press(a.host,button);await Promise.all([victim,late].map(p=>paused(p,want)))}
  await untouched([a.host,victim,late],'E','the host lost control after a reload')
  pass('a returning host shares the film that is already playing and controls it, even with the clock set back')
  // Wi-Fi that drops for a moment can leave a link that is dead but never closes.
  // Supabase does not reconnect a hidden tab, so a hidden one must sit out a slow moment instead of hanging up.
  await hide(late,true)
  const stall=sleep(14000);late.held=[];victim.dead=victim.link;await press(a.host,'Tạm dừng')
  await paused(victim,true,20000)
  pass('a friend whose link died without a word is back in step within 20 seconds')
  await stall;const held=late.held;late.held=null;for(const run of held)run();await paused(late,true)
  await press(a.host,'Phát tiếp');await Promise.all([a.host,victim,late].map(p=>paused(p,false)))
  pass('a slow moment does not cut off a hidden tab')
  // The host sits in the film's own tab when the Wi-Fi drops, so this tab is hidden.
  await hide(a.host,true);await a.host.link.close({code:1001})
  const fresh=await join(a.invite);await playing(fresh,'E');await fresh.context().close();await hide(a.host,false)
  pass('a host whose hidden tab lost the connection comes back without looking at it')
  // A press waits up to 0.35 s so that everybody acts together. The link drops while it waits.
  for(const [name,want] of [['Tạm dừng',true],['Phát tiếp',false]]){
    await reads(a.host,/người trong rạp/)
    await a.host.locator('.mh-dock').getByRole('button',{name,exact:true}).evaluate(b=>b.click());await a.host.link.close({code:1001})
    await Promise.all([a.host,victim,late].map(p=>paused(p,want)))
  }
  pass('a press just before the host loses the connection still counts')
  // The host stops the film while a friend is offline.
  victim.refused=true;await victim.link.close({code:1001});await press(a.host,'Dừng phát');await late.waitForFunction(()=>!document.querySelector('.mh-player video'))
  victim.refused=false;await victim.waitForFunction(()=>!document.querySelector('.mh-player video'))
  pass('a friend who was offline when the host stopped the film does not keep watching alone')
  await a.host.goto(base+'/?cinema=marvel');await ready(a.host)
  // An intruder's entry under the host's name is still listed, and the host's own comes late.
  await reads(victim,/Chủ rạp không có trong phòng/);victim.deaf=true
  await a.host.evaluate(()=>{navigator.mediaDevices.getDisplayMedia=async()=>{const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d');setInterval(()=>{x.fillStyle='#'+(Math.random()*4096|0).toString(16).padStart(3,'0');x.fillRect(0,0,640,360)},50);return c.captureStream(20)}})
  await press(a.host,'Live Tab / Màn hình');await a.host.waitForFunction(()=>document.querySelector('.mh-player video')?.srcObject)
  await a.host.locator('.mh-dock').waitFor({state:'detached'})
  assert.equal(await invited(a.host),a.invite)
  await Promise.all([victim,late].map(p=>p.waitForFunction(()=>{const v=document.querySelector('.mh-player video');return v?.srcObject&&v.videoWidth>0&&v.currentTime>.3})))
  pass('a returning host shares the tab that is already on screen')

  // 8. When the host has left, recordings cannot bring the host back.
  const hello=mallory.metas.filter(m=>m.id===a.key).at(-1)
  await press(a.host,'Rời rạp');await victim.getByText(/Chủ rạp đã đóng phòng/).waitFor()
  const mask=await enter(topic,me,a.key);await plant(mallory,mask,hello)
  const replay=setInterval(()=>{for(const {event,payload} of tape)mallory.say(event,payload)},400)
  const orphan=await join(a.invite);await sleep(1500);clearInterval(replay)
  for(const page of [victim,orphan])await reads(page,/Chủ rạp không có trong phòng/)
  assert.deepEqual(await orphan.evaluate(()=>[loaded,offers]),[[],0],'a recording started a film without the host')
  pass('recordings cannot bring back a host who has left')
  // The tab that left stays open. The next room belongs to the tab that invites next.
  const second=await open('/?cinema=marvel',a.host.context()),kept=await invited(second)
  await sleep(300);await second.goto(base+'/?cinema=marvel');assert.equal(await invited(second),kept,'a tab that left its room still keeps others from having one')
  await press(second,'Rời rạp');await sleep(300);await second.close()
  const next=await again();assert.notEqual(next,a.invite,'a room that was closed on purpose came back')
  await reads(victim,/Chủ rạp không có trong phòng/)
  pass('after leaving on purpose the next invitation is a new room')
  await age(13);assert.notEqual(await again(),next,'a room came back 13 hours after its last use')
  pass('a room nobody opened for 12 hours is forgotten')
  assert.deepEqual(problems,[])
}finally{for(const x of intruders)x.close();films.close();await browser.close()}
