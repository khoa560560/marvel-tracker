// Metres. The screen lies in the XY plane, +Z points towards the back row.
const {sin, cos, abs, min, max, hypot, PI} = Math
const clamp = (n, lo, hi) => max(lo, min(n, hi))
const slope = .105, screenWidth = 12.2, screenTop = 8.32
const screenSize=solo=>solo?{width:13.48,top:8.98}:{width:screenWidth,top:screenTop}
const rows = [5, 6.9, 8.8, 10.7, 12.6]
const sides = [-1, 1]
const spawn = (solo) => ({x:0, z:solo ? 13.35 : 8.8, solo, seat:null, zoom:0, yaw:0, tilt:0, facing:0, step:0, gait:0})

// Physical seats only. These coordinates never reserve a Watch Party seat.
const seats=rows.flatMap((z,row)=>Array.from({length:10},(_,i)=>({
  id:'ABCDE'[row]+String(i+1).padStart(2,'0'),
  x:Math.sign(i-4.5)*(1.5+.9*(abs(i-4.5)-.5)), z
})))

function nearestSeat(p,canSeat=()=>true) {
  const distance=s=>hypot(s.x-p.x,s.z-p.z)
  return seats.filter(s=>canSeat(s.id)).reduce((best,s)=>!best||distance(s)<distance(best)?s:best,null)
}

// Cast a ray through the pointer and pick the first upholstered back or cushion.
function seatAt(cam,x,y) {
  const {eye,forward,right,up,f,width,height}=cam
  const ray=forward.map((v,i)=>v+right[i]*(x-width/2)/f-up[i]*(y-height/2)/f)
  let hit=null,depth=Infinity
  for(const seat of seats) {
    const floor=seat.z*slope
    for(const [z,lo,hi,r] of [[seat.z+.32,.40,1.35,.25],[seat.z-.05,.26,.65,.46]]){
      let near=.05,far=depth
      const center=[seat.x,floor+(lo+hi)/2,z], half=[.44,(hi-lo)/2,r]
      for(let i=0;i<3;i++) {
        const a=(center[i]-half[i]-eye[i])/(ray[i]||1e-9)
        const b=(center[i]+half[i]-eye[i])/(ray[i]||1e-9)
        near=max(near,min(a,b));far=min(far,max(a,b))
      }
      if(near<far){depth=near;hit=seat}
    }
  }
  return hit
}

// Minkowski expansion by the walker's radius. Resolve each axis separately
// so the walker slides along a row, including on low frame rate devices.
export function walk(p, dx, dz) {
  if(p.seat)return 0
  const blocked = (x,z) => abs(x) > .72 && abs(x) < 5.86 &&
    rows.some(row => abs(z-row) < .76)
  const steps = max(1, Math.ceil(hypot(dx,dz)/.08))
  let distance = 0
  for (let i=0; i<steps; i++) {
    const sideLimit=p.solo?8.4:6.65, rearLimit=p.solo?16.9:15.7
    const x = clamp(p.x+dx/steps,-sideLimit,sideLimit)
    const z = clamp(p.z+dz/steps,1.15,rearLimit)
    const ox = p.x, oz = p.z
    if (!blocked(x,p.z)) p.x=x
    if (!blocked(p.x,z)) p.z=z
    distance += hypot(p.x-ox,p.z-oz)
  }
  return distance
}

// Interleaved position and baked colour. Static furnishings form one batch.
const triangleOrder=[0,1,2,0,2,3]
const ringCache=new Map()
function ringSamples(segments,power){
  const key=segments+'|'+power
  if(!ringCache.has(key)){
    const curve=t=>power===1?t:Math.sign(t)*abs(t)**power
    ringCache.set(key,Array.from({length:segments+1},(_,i)=>{
      const a=i*2*PI/segments
      return {x:curve(cos(a)),z:curve(sin(a)),shade:.12*cos(a+.6)+.075*sin(a),bevel:.79+.18*cos(a+.6)}
    }))
  }
  return ringCache.get(key)
}

function mesh(storage=new Float32Array(4096)) {
  let used=0
  const data={push(x,y,z,r,g,b,m){
    if(used+7>storage.length){
      const grown=new Float32Array(max(storage.length*2,used+7))
      grown.set(storage);storage=grown
    }
    storage[used++]=x;storage[used++]=y;storage[used++]=z
    storage[used++]=r;storage[used++]=g;storage[used++]=b;storage[used++]=m
  }}
  const finish=()=>storage.subarray(0,used)
  // The fourth colour component is a material selector; zero is the screen cutout.
  // Optional per-corner lighting softens curved surfaces without extra draw calls.
  function quad(a,b,c,d,color,light=1,material=1) {
    const r=(color>>16 & 255)/255, g=(color>>8 & 255)/255, blue=(color&255)/255
    const smooth=Array.isArray(light)
    for (const i of triangleOrder) {
      const v=i===0?a:i===1?b:i===2?c:d, l=smooth?light[i]:light
      data.push(v[0],v[1],v[2],r*l,g*l,blue*l,color===-1?0:material)
    }
  }
  function box(x,y,z,w,h,d,color,material=1) {
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2
    quad([l,b,f],[r,b,f],[r,t,f],[l,t,f],color,.78,material)
    quad([r,b,n],[l,b,n],[l,t,n],[r,t,n],color,1,material)
    quad([l,t,n],[r,t,n],[r,t,f],[l,t,f],color,1.24,material)
    quad([l,b,n],[r,b,n],[r,b,f],[l,b,f],color,.56,material)
    for(const u of [l,r]) quad([u,b,n],[u,b,f],[u,t,f],[u,t,n],color,.85,material)
  }
  // Join elliptical cross-sections, optionally squared for upholstery.
  function form(x,y,z,profile,color,power=1,segments=12,place=(x,y,z)=>[x,y,z],material=1,smooth=false) {
    const samples=ringSamples(segments,power)
    let prev
    for(let index=0;index<profile.length;index++) {
      const [height,rx,rz,offset=0]=profile[index]
      // Average the surface slope across adjoining rings instead of giving
      // every horizontal band a separate shade. This preserves soft bevels.
      const before=profile[max(0,index-1)],after=profile[min(profile.length-1,index+1)]
      const dr=after[1]-before[1],dh=after[0]-before[0]
      const vertical=-dr/max(.0001,hypot(dr,dh))
      const horiz=Math.sqrt(max(0,1-vertical*vertical))
      const shade=i=>.82+.24*vertical+horiz*samples[i].shade
      const ring=[]
      for(let i=0;i<=segments;i++){
        const sample=samples[i]
        ring.push(place(x+sample.x*rx,y+height,z+offset+sample.z*rz))
        if(prev && i) {
          const rise=height-prev.height
          const bevel=(prev.radius-rx)/max(.001,rise)
          const light=sample.bevel+clamp(bevel,-.42,.58)
          if(smooth){
            quad(prev[i-1],prev[i],ring[i],ring[i-1],color,[prev.shade(i-1),prev.shade(i),shade(i),shade(i-1)],material)
          }else quad(prev[i-1],prev[i],ring[i],ring[i-1],color,light,material)
        }
      }
      ring.height=height
      ring.radius=rx
      ring.shade=shade
      prev=ring
    }
  }
  function appendRigid(src,x,y,z,c,s) {
    for(let i=0;i<src.length;i+=7){
      const u=src[i],w=src[i+2]
      data.push(x+c*u-s*w,y+src[i+1],z+s*u+c*w,src[i+3],src[i+4],src[i+5],src[i+6])
    }
  }
  return {finish,quad,box,form,appendRigid}
}

function hall(solo=false,compact=false) {
  if(solo)return premiumHall(compact)
  const {finish,quad,box,form}=mesh()
  const extra=solo?1.75:0, depth=solo?19.7:19, rear=solo?19.2:18.5
  const wall=(s,x)=>s*(x+extra)
  const strip=(x,w,start,end,color,h=.008)=>{
    const pt=(u,z)=>[x+u*w/2,slope*z+h,z]
    quad(pt(-1,start),pt(1,start),pt(1,end),pt(-1,end),color)
  }
  strip(0,15+2*extra,-1,depth,solo?0x22252c:0x30171a,0)
  strip(0,1.93,1,rear-.9,solo?0x302328:0x341017)
  box(0,9.35,depth/2-.5,15+2*extra,.2,depth+1,solo?0x161a22:0x130f11)
  box(0,5,rear,15+2*extra,10,.2,solo?0x242a34:0x372223)
  box(0,4.6,-.4,15+2*extra,9.6,.1,solo?0x151920:0x1b1011)
  // Timber acoustic fins, brass sconces and recessed ceiling lights.
  for(let i=0;i<8;i++) {
    const z=1.15+i*2.3
    box(0,9.15,z,14.8+2*extra,.16,2.26,solo?0x1e2530:0x1a1313)
    if(solo) box(0,9.04,z-1.08,11.5,.055,.075,0x838d9d)
    for(const s of sides) {
      box(wall(s,7.36),4.6,z,.25,9.6,2.3,solo?0x252b35:0x271512)
      box(wall(s,7.18),1.15,z,.18,2.3,2.28,solo?0x151b23:0x281719)
      for(let j=-6;j<=6;j++){
        const u=z+j*.17
        box(wall(s,7.18),5.5,u,.12,6.98,.136,solo?0x37424e:0x683523)
      }
      box(wall(s,7.08),5.5,z,.14,7.04,.19,solo?0x202733:0x331d17)
      box(wall(s,6.99),4.9,z,.05,1.45,.16,0xb5723b)
      box(wall(s,6.95),4.9,z,.05,1.25,.11,0xffdf97)
      box(wall(s,7.08),2.02,z,.09,.036,2.3,0xa06239)
      box(wall(s,7.09),8.92,z,.085,.062,2.3,0xffd087)
      box(wall(s,6.98),slope*z+.15,z,.09,.036,2.24,0xffbb67)
      for(const x of [2.3,5.6]){
        form(s*x,9.04,z,[[0,0,0],[0,.15,.15],[.045,.17,.17]],0x73533c)
        form(s*x,9.03,z,[[0,0,0],[0,.11,.11]],0xffedae)
      }
    }
  }
  for(const s of sides) {
    if(solo){
      const floor=rear*slope,dy=floor+1.5
      // Flush doors, framed acoustic wall bays and a lit rear cross aisle.
      box(s*3.6,dy,rear-.22,2.55,3.05,.24,0x4c515b)
      box(s*3.6,dy,rear-.36,2.34,2.88,.13,0x1b2029)
      box(s*3.6,dy,rear-.44,.035,2.82,.025,0x626b79)
      for(const k of sides)box(s*3.6+k*.22,dy-.25,rear-.48,.25,.065,.045,0x9dabb8)
      box(s*3.6,floor+3.25,rear-.4,.72,.23,.065,0x7aca93)
      for(const x of [1.2,6.35,7.65]){
        box(s*x,5.78,rear-.16,1.05,6.5,.15,0x303943)
        for(let j=-3;j<=3;j++)box(s*x+j*.13,5.78,rear-.25,.065,6.3,.06,0x46515e)
      }
      box(s*3.6,7.15,rear-.21,2.6,1.65,.18,0x2b3541)
      box(s*3.6,7.15,rear-.33,2.3,.055,.05,0xc5a477)
      box(s*4.65,floor+.16,rear-.19,8.8,.05,.08,0xffcb83)
      for(const z of [14.0,17.45])strip(s*4.65,7.35,z,z+.045,0x9f8058,.025)
    }else{
      box(s*3.6,3.5,rear-.3,2.5,3.2,.3,0x160e11)
      box(s*3.6,5.38,rear-.36,.68,.23,.04,0x7aca93)
    }
    for(const x of [.94,5.64]) {
      strip(s*x,.072,1,rear-.9,0x120d0e,.014)
      strip(s*x,.018,1,rear-.9,0xe8a657,.017)
    }
    for(let i=0;i<6;i++) box(s*((solo?7.18:6.34)+i*.14),4.5,-.11,.10,8.8,.22,solo?0x424d5e:0x9e5733)
  }
  const {width:screenWidth,top:screenTop}=screenSize(solo)
  const w=screenWidth/2, h=screenTop-9*w/8, mid=(screenTop+h)/2
  box(0,mid,-.16,screenWidth+.52,screenTop-h+.52,.24,0x0b0808)
  for(const s of sides) {
    box(s*(w+.24),mid,-.02,.045,screenTop-h+.52,.036,0xffcd80)
    box(0,mid+s*((screenTop-h)/2+.24),-.02,screenWidth+.52,.045,.036,0xffcd80)
  }
  box(0,.45,.26,13.9,.86,.86,0x281619)
  box(0,.81,.7,13.85,.036,.03,0xffbb62)
  // A depth-writing transparent opening exposes the real DOM player below.
  quad([-w,h,0],[w,h,0],[w,screenTop,0],[-w,screenTop,0],-1)
  for (const z of rows) for (const s of sides) {
    const y=z*slope
    for(let i=0;i<5;i++) {
      const x=s*(1.5+.9*i)
      strip(x,.895,z-.5,z+.49,0x110b0d,.012)
      box(x,y+.21,z,.59,.4,.58,0x191214)
      // Upholstered seat with a moulded dark back, inset pad and shared armrests.
      form(x,y,z-.06,[[.29,.31,.33],[.4,.37,.39],[.49,.36,.38],[.54,.28,.31],[.54,0,0]],0xa71423,.38)
      form(x,y,z+.23,[[.21,.33,.09],[1.04,.383,.12,.1],[1.19,.35,.12,.106],[1.24,.295,.08,.11],[1.24,0,0,.11]],0x331a1c,.36)
      form(x,y,z+.14,[[.51,.34,.094],[1.11,.374,.135,.109],[1.26,.36,.125,.128],[1.32,.304,.082,.14],[1.33,0,0,.14]],0x981522,.38)
      form(x,y,z+.37,[[.36,.325,.025],[1.08,.34,.037,.076],[1.17,.314,.026,.08],[1.18,0,0,.08]],0x271d1c,.35,8)
      for(const side of i===4?sides:[-s]) {
        const u=x+side*.45
        box(u,y+.36,z,.155,.59,.8,0x211819)
        box(u,y+.66,z,.17,.022,.82,0xbc8241)
        box(u,y+.70,z,.18,.066,.84,0x342528)
        form(u,y+.737,z-.28,[[0,.076,.076],[.012,.072,.072],[.012,.058,.058]],0xedbf77,1,10)
        form(u,y+.74,z-.28,[[0,0,0],[0,.062,.062]],0x080607,1,10)
      }
      if(!i)box(x-s*.536,y+.25,z,.015,.036,.48,0xffcd7b)
    }
  }
  return finish()
}

// V3: a purpose-built boutique auditorium. Materials are procedural, the
// entire room stays in one static buffer, and the DOM screen is unchanged.
function premiumHall(compact=false) {
  const {finish,quad,box,form}=mesh(new Float32Array(compact?1050000:1450000))
  const carpet=2, timber=3, leather=4, textile=5, emitter=6
  const rear=19.2, half=9.25, ceiling=9.35
  const identity=(x,y,z)=>[x,y,z]
  const cushion=(x,y,z,rings,color,shape=.48,segments=16,material=leather)=>
    form(x,y,z,rings,color,shape,compact?min(10,segments):segments,identity,material,true)
  const ramp=(x,w,start,end,color,material=carpet,h=0)=>{
    const pt=(sign,z)=>[x+sign*w/2,z*slope+h,z]
    quad(pt(-1,start),pt(1,start),pt(1,end),pt(-1,end),color,1,material)
  }
  // A woven wine-red carpet, central runner and tiered seat platforms.
  ramp(0,half*2,-.6,rear,0x301820,carpet,-.14)
  ramp(0,2.02,-.6,rear,0x421d26)
  ramp(0,half*2,-.6,4.05,0x341923)
  ramp(0,half*2,13.55,rear,0x341923)
  for(const s of sides){
    ramp(s*7.63,3.24,4.05,13.55,0x341923)
    for(const x of [1.01,5.99]){
      ramp(s*x,.085,1.1,13.55,0x21171b,1,.019)
      ramp(s*x,.022,1.1,13.55,0xc99757,emitter,.023)
    }
    for(const z of rows){
      const y=z*slope,start=z-.95,end=z+.95
      box(s*3.5,y-.13,z,4.94,.26,1.9,0x2c171f,carpet)
      quad([s*1.02,y+.008,start],[s*5.98,y+.008,start],
        [s*5.98,y+.008,end],[s*1.02,y+.008,end],0x48232d,1,carpet)
      box(s*3.5,y-.045,start+.018,4.94,.09,.045,0x21181a)
      box(s*3.5,y+.013,start+.04,4.91,.025,.028,0x9e663f)
      // Small aisle-edge step lights rather than luminous strips on every chair.
      box(s*1.055,y+.045,start+.15,.055,.045,.16,0xf6c382,emitter)
      box(s*5.945,y+.045,start+.15,.055,.045,.16,0xf6c382,emitter)
    }
    for(const z of [14.15,17.72])ramp(s*4.56,7.4,z,z+.028,0x967051,1,.014)
  }
  // Black acoustic ceiling, architectural coffers and inset downlights.
  box(0,ceiling,rear/2,half*2,.25,rear+1,0x151416)
  box(0,4.6,-.42,half*2,9.6,.2,0x1c171a)
  box(0,5.0,rear,half*2,10,.2,0x211b1e)
  for(let i=0;i<8;i++){
    const z=1.15+2.3*i
    box(0,9.14,z,15.6,.14,2.19,0x211d21,textile)
    box(0,9.035,z-1.09,15.7,.075,.13,0x121113)
    for(const s of sides){
      box(s*8.36,8.89,z,1.57,.38,2.31,0x211c1c)
      box(s*7.64,8.69,z,.035,.037,2.29,0xbe8854,emitter)
      // Alternating walnut ribs and recessed woven acoustic absorbers.
      box(s*9.07,4.75,z,.25,9.5,2.3,0x2b2323)
      const low=z*slope+.18, top=8.8, mid=(low+top)/2
      box(s*8.96,mid,z,.14,top-low,2.23,0x272126,textile)
      box(s*8.83,mid,z,.16,top-low,1.83,0x443129,timber)
      for(let j=-4;j<=4;j++){
        box(s*8.70,mid,z+j*.181,.15,top-low-.10,.075,
          j%2?0x614333:0x4e382f,timber)
      }
      for(const j of [-1,1])box(s*8.63,mid,z+j*.99,.18,top-low,.11,0x292022)
      box(s*8.56,low+.08,z,.14,.14,2.27,0x322528)
      box(s*8.49,low+.15,z,.035,.032,2.23,0xbd844a,emitter)
      const lamp=z*slope+3.34
      box(s*8.54,lamp,z,.13,1.02,.26,0x8e623d)
      box(s*8.45,lamp,z,.075,.84,.14,0xf5d2a1,emitter)
      // Warm recessed lamps are static meshes, not realtime shadow lights.
      for(const x of [2.65,6.1]){
        form(s*x,9.015,z,[[0,0,0],[0,.135,.135],[.048,.155,.155]],0x6f5a49,1,12)
        form(s*x,9.009,z,[[0,0,0],[0,.102,.102]],0xf3d8a6,1,12,identity,emitter)
      }
    }
  }
  // Premium rear lobby wall: solid flush doors, brass hardware and absorbers.
  for(const s of sides){
    const floor=rear*slope,dy=floor+1.45
    box(s*3.6,dy,rear-.24,2.48,2.94,.24,0x66513c)
    box(s*3.6,dy,rear-.385,2.30,2.78,.19,0x211b1e,timber)
    box(s*3.6,dy,rear-.492,.027,2.75,.024,0x0c0c0d)
    for(const k of sides){
      box(s*3.6+k*.56,dy,rear-.497,1.00,2.53,.038,0x332829,timber)
      box(s*3.6+k*.23,dy-.17,rear-.535,.32,.055,.075,0xb49a77)
    }
    box(s*3.6,floor+3.12,rear-.41,.67,.20,.07,0x67a681,emitter)
    for(const x of [1.27,6.1,7.84]){
      box(s*x,5.72,rear-.16,1.38,6.6,.16,0x30262a,textile)
      for(let j=-4;j<=4;j++)box(s*x+j*.14,5.72,rear-.29,.066,6.42,.103,0x5a4034,timber)
    }
    box(s*3.6,7.12,rear-.18,2.53,1.43,.15,0x35292c,textile)
    box(s*3.6,7.12,rear-.29,2.23,.035,.051,0x9e7852,emitter)
    box(s*4.56,floor+.12,rear-.22,8.72,.036,.075,0xbe8e5c,emitter)
  }
  // The projection opening remains exactly aligned with the live player.
  // Matte surround and narrow bronze reveal, without curtains or stage.
  const {width,top}=screenSize(true), w=width/2, h=top-9*w/8, mid=(top+h)/2
  box(0,mid,-.22,width+.65,top-h+.68,.32,0x0d0d10)
  for(const s of sides){
    box(s*(w+.24),mid,-.025,.06,top-h+.56,.05,0x96734d)
    box(0,mid+s*((top-h)/2+.25),-.025,width+.54,.052,.05,0x96734d)
    box(s*7.99,4.66,-.22,1.48,8.9,.30,0x292225,textile)
    for(let i=0;i<7;i++)box(s*(7.37+i*.195),4.66,-.025,.072,8.65,.12,0x563b30,timber)
    box(s*7.20,4.66,.025,.03,8.9,.04,0xcb9862,emitter)
  }
  box(0,.42,.12,14.4,.68,.34,0x221c20,textile)
  quad([-w,h,0],[w,h,0],[w,top,0],[-w,top,0],-1)
  // Generously rounded individual cinema seats. The split cushion/headrest,
  // contoured back shell and dark piping keep the silhouette readable.
  for(const z of rows)for(const s of sides){
    const y=z*slope
    for(let i=0;i<5;i++){
      const x=s*(1.5+.9*i)
      box(x,y+.16,z,.57,.30,.59,0x242024)
      cushion(x,y,z-.09,[[.27,.28,.30],[.31,.34,.35],[.38,.372,.388],
        [.46,.37,.38],[.51,.337,.35],[.535,.285,.29],[.54,0,0]],0x78212d)
      cushion(x,y,z+.22,[[.26,.29,.095],[.48,.35,.10],[.93,.384,.13,.057],
        [1.16,.38,.13,.105],[1.29,.34,.105,.11],[1.34,.255,.065,.109],[1.34,0,0,.109]],0x302329,.44)
      cushion(x,y,z+.09,[[.49,.28,.082],[.57,.333,.095],[.91,.351,.112,.07],
        [1.06,.34,.108,.103],[1.12,.285,.081,.111],[1.13,0,0,.111]],0x922c3b)
      cushion(x,y,z+.16,[[1.05,.26,.10],[1.10,.333,.125],[1.21,.352,.133,.016],
        [1.30,.331,.115,.022],[1.35,.26,.069,.028],[1.36,0,0,.028]],0xa13c48)
      // Rear panel, piping and softly rounded armrests.
      cushion(x,y,z+.365,[[.33,.28,.025],[.56,.316,.037],[1.02,.33,.043,.067],
        [1.16,.29,.027,.07],[1.2,.20,.014,.07],[1.20,0,0,.07]],0x32282c,.40,12,textile)
      for(const side of i===4?sides:[-s]){
        const u=x+side*.45
        cushion(u,y,z,[[.10,.053,.31],[.18,.085,.38],[.52,.084,.39],
          [.61,.092,.405],[.64,.088,.38],[.64,0,0]],0x2c2428,.36,12)
        cushion(u,y,z-.015,[[.61,.074,.385],[.645,.089,.41],[.685,.086,.405],
          [.708,.071,.37],[.708,0,0]],0x483338,.38,12)
        form(u,y+.709,z-.275,[[0,.072,.072],[.009,.072,.072],[.009,.054,.054]],0xc9a778,1,12)
        form(u,y+.719,z-.275,[[0,0,0],[0,.056,.056]],0x110f11,1,12)
      }
    }
  }
  return finish()
}

// One tiny, shared print; reuse the existing app's Marvel wordmark path.
const shirtPrintWidth=256,shirtPrintHeight=64
function shirtPrint(){
  const tile=document.createElement('canvas')
  tile.width=shirtPrintWidth;tile.height=shirtPrintHeight
  const ctx=tile.getContext('2d')
  ctx.fillStyle='#ed1d24';ctx.fillRect(0,8,123,48)
  ctx.save();ctx.translate(0,8);ctx.scale(123/1000,48/402.473)
  ctx.translate(215.19,86.608);ctx.fillStyle='#fff'
  ctx.fill(new Path2D("M631.063,7.184v-61.603H459.644l-28.191,205.803L403.557-54.418H341.74l6.925,54.915 c-7.14-14.068-32.449-54.915-88.146-54.915c-0.367-0.024-61.901,0-61.901,0l-0.237,299.974L153.324-54.418l-80.959-0.047 L25.753,256.349L25.777-54.42h-77.483l-27.933,174.585l-27.208-174.583h-77.508v337.906h61.036V120.618l27.764,162.866h32.449 l27.374-162.866v162.866H81.935l7.14-51.995h47.374l7.116,51.995l115.521,0.071h0.094v-0.071h0.072h0.072V173.799l14.162-2.063 l29.319,111.819h0.072h59.61h0.07l-0.024-0.071h0.106h0.072l-38.475-131.057c19.498-14.422,41.513-51.047,35.654-86.084V66.32 c0.07,0.474,36.316,217.38,36.316,217.38l71.065-0.216L515.83-22.8v306.285h115.236v-60.773h-54.7v-77.496h54.7V83.518h-54.7 V7.184H631.063z M96.265,177.905l16.758-144.461l17.4,144.461H96.265z M273.684,111.201c-4.697,2.278-9.595,3.417-14.363,3.417 V5.927c0.083,0,0.179-0.022,0.297-0.022c4.78-0.024,40.419,1.446,40.419,53.774C300.037,87.052,287.916,104.299,273.684,111.201 M754.044,222.665v60.772H641.63V-54.465h60.526v277.13H754.044z"));ctx.restore()
  ctx.fillStyle='#f5f5f5';ctx.fillRect(128,8,128,2);ctx.fillRect(128,54,128,2)
  ctx.font='700 48px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('STUDIOS',192,33,122)
  return tile
}
const torsoTop=p=>p.z*slope+1.44+(p.seat?-.29:-.064*p.gait*sin(p.step)**2)
// Standing and seated viewers share one articulated figure. All coordinates
// below are in metres in the actor's frame, with the face towards -Z.
function joint(parent,x,y,z,angle=0,lean=0) {
  const ca=cos(angle),sa=sin(angle)
  return (u,v,w)=>parent(x+u+lean*v,y+v*ca-w*sa,z+w*ca+v*sa)
}
function tailor(form,quad) {
  const piece=(frame,profile,color,n=10,power=1,mat=1)=>
    form(0,0,0,profile,color,power,n,frame,mat,true)
  function patch(frame,color,a,b,c,d,light=1) {
    quad(frame(...a),frame(...b),frame(...c),frame(...d),color,light,1)
  }
  return {piece,patch}
}

// Build the face, hair and T-shirt once. All viewers use the same rigid
// geometry; their jointed arms and legs are posed separately below.
let viewerBust
function buildViewerBust() {
  const {finish,form,quad}=mesh()
  const {piece,patch}=tailor(form,quad)
  const chest=(x,y,z)=>[x,y,z]
  const skin=0xf4b292, shade=0xd68b71, hair=0x302327
  const shirt=0x262932, rib=0x191a21
  // Crew neck, dropped shoulder seam, soft folds and twin-stitched hem.
  piece(chest,[[-.546,.199,.149],[-.493,.198,.15],[-.46,.186,.14],
    [-.422,.188,.137],[-.345,.175,.126],[-.225,.199,.136,-.003],
    [-.128,.216,.145,-.009],[-.063,.232,.125],[-.017,.187,.098],
    [.022,.083,.079],[.022,0,0]],shirt,12,.70,7)
  piece(chest,[[-.555,.2,.151],[-.537,.201,.151]],rib,12,.70)
  piece(chest,[[-.004,.084,.078],[.04,.063,.062],[.141,.068,.066,-.014]],shade,12)
  piece(chest,[[.009,.112,.095],[.025,.098,.085],[.031,.076,.07],[.016,.065,.065]],rib,12)
  const head=joint(chest,0,0,-.02)
  // The chin, cheekbones, brow and temples have separate cross sections.
  piece(head,[[.067,0,0,-.068],[.074,.036,.046,-.064],[.094,.065,.073,-.037],
    [.125,.086,.096,-.017],[.151,.097,.107,-.009],[.179,.097,.108,-.004],
    [.203,.099,.112,-.005],[.249,.097,.108],[.29,.06,.083],[.31,0,0]],skin,16,.84)
  piece(head,[[.133,0,0,-.119],[.139,.017,.011,-.117],[.147,.012,.018,-.12],
    [.16,.009,.012,-.115],[.192,.007,.006,-.111]],0xf2a989,8)
  for(const side of sides) {
    const f=(x,y,z)=>head(x*side,y,z)
    piece(joint(f,.099,.153,.001,0,.1),[[-.031,0,0],[-.02,.013,.014],
      [.012,.018,.022],[.03,.009,.015],[.032,0,0]],skin,6)
    piece(joint(f,.109,.156,-.011),[[-.016,0,0],[0,.007,.011],[.016,0,0]],shade,6)
    // Almond-shaped eyelids, recessed warm irises and a single catchlight.
    patch(f,0xfff2e3,[.019,.175,-.113],[.038,.168,-.111],[.061,.178,-.098],[.038,.183,-.111])
    const eye=joint(f,.038,.176,-.111)
    piece(eye,[[-.008,0,0],[-.005,.007,.004],[.003,.008,.005],[.008,.005,.003]],0x362327,8)
    patch(eye,0xfff7e7,[-.004,.002,-.006],[0,.002,-.006],[0,.006,-.006],[-.004,.006,-.006])
    patch(f,0x452829,[.018,.174,-.114],[.038,.181,-.116],[.041,.186,-.114],[.029,.183,-.114])
    patch(f,0x452829,[.038,.181,-.116],[.061,.176,-.099],[.066,.18,-.097],[.041,.186,-.114])
    patch(f,hair,[.016,.195,-.118],[.047,.2,-.112],[.051,.21,-.109],[.019,.205,-.118])
    patch(f,hair,[.047,.2,-.112],[.074,.196,-.089],[.065,.204,-.098],[.051,.21,-.109])
    patch(f,0xcd7969,[0,.103,-.116],[.019,.106,-.111],[.03,.113,-.11],[0,.112,-.118])
    patch(f,0x863e3c,[0,.109,-.119],[.022,.11,-.114],[.032,.115,-.109],[0,.113,-.119])
  }
  // Tapered nape and an asymmetric sweep. The fringe is modelled in relief.
  piece(head,[[.099,.052,.038,.048],[.124,.08,.053,.046],
    [.169,.102,.086,.032],[.213,.113,.11,.01],[.247,.115,.13,-.003],
    [.29,.099,.109],[.323,.063,.076],[.337,0,0]],0x35262a,16,.87)
  for(const side of sides){
    piece(joint(head,side*.092,.2,-.041,0,-side*.08),[[-.042,.006,.008],
      [-.012,.013,.025],[.052,.016,.044],[.085,0,0]],hair,8)
  }
  piece(joint(head,.008,.28,-.057,0,.48),[[-.047,0,0,-.048],[-.026,.084,.063,-.021],
    [.008,.11,.083],[.046,.092,.067,.009],[.065,.051,.047,.016],[.072,0,0,.028]],0x392728,12,.86)
  for(let i=0;i<4;i++){
    piece(joint(head,-.082+.036*i,.27,-.125+.005*abs(i-2),0,.64),
      [[-.054+.009*i,0,0],[-.012,.028,.021],[.023,.034,.028,.008],
       [.051,.024,.019,.043],[.069,0,0,.078]],i%2?0x412d2a:0x49312c,6)
  }
  return finish().slice()
}

function cinemaViewer(p,storage) {
  const {finish,form,quad,appendRigid}=mesh(storage)
  const c=cos(p.facing),s=sin(p.facing),floor=p.z*slope
  const top=torsoTop(p)-floor, hip=top-.51
  const gait=p.seat?0:p.gait, sway=.019*gait*cos(p.step)
  const skin=0xf4b292, shirt=0x262932, rib=0x191a21, denim=0x394152
  const accent=p.remote?0x6387ac:0xc33139
  const root=(x,y,z)=>[p.x+c*x-s*z,floor+y,p.z+s*x+c*z]
  const {piece,patch}=tailor(form,quad)
  const chest=joint(root,sway,top,0)
  if(!viewerBust)viewerBust=buildViewerBust()
  appendRigid(viewerBust,p.x+c*sway,floor+top,p.z+s*sway,c,s)
  if(!p.seat)piece(chest,[[-.626,.043,.044],[-.603,.098,.065],[-.541,.161,.098]],denim,8,.8,5)
  for(const side of sides){
    const stride=side*.315*sin(p.step)*gait
    // Swing from the shoulder, then bend the elbow independently. A seated
    // viewer rests both forearms forward instead of dropping them through the chair.
    const swing=p.seat ? .02:-.105-1.22*stride
    const elbow=p.seat?1.19:.18-stride*1.48
    const upper=joint(chest,side*.202,-.074,0,swing,-side*.15)
    piece(upper,[[-.301,.048,.049],[-.268,.049,.05],[-.207,.06,.066],
      [-.118,.062,.064]],skin,8)
    piece(upper,[[-.165,.073,.081],[-.105,.078,.086],[-.032,.078,.086],
      [.017,.068,.08],[.049,.047,.06],[.061,0,0]],shirt,8,.9,5)
    piece(upper,[[-.168,.074,.082],[-.155,.075,.083]],rib,8,.9)
    piece(upper,[[-.153,.075,.083],[-.147,.076,.084]],accent,8,.9)
    const fore=joint(chest,side*.246,-.074-.292*cos(swing),-.292*sin(swing),elbow,side*(p.seat ? .205:.05))
    piece(fore,[[-.275,.03,.034],[-.216,.033,.038],[-.134,.043,.048],
      [-.078,.053,.056],[-.025,.052,.051],[.006,.049,.05],[.018,.046,.047]],skin,8)
    if(side<0){
      piece(fore,[[-.245,.037,.044],[-.208,.039,.046]],rib,8,.82)
      piece(joint(fore,-.036,-.227,0),[[-.023,.007,.022],[.023,.007,.022]],0x808594,8,.48)
      piece(joint(fore,-.039,-.227,0),[[-.019,.007,.018],[.019,.007,.018]],0x182332,8,.48)
    }
    const hand=joint(fore,0,-.257,0,-.08,side*.09)
    piece(hand,[[-.114,.018,.036],[-.084,.029,.045],[-.042,.032,.046],[0,.03,.034]],skin,6,.78)
    for(let i=0;i<4;i++){
      const tip=-.153+.009*abs(1-i)
      piece(joint(hand,-side*.004,0,-.03+.02*i,0,side*.08),
        [[tip,0,0],[tip+.009,.013,.009],[-.107,.017,.011],[-.098,.019,.011]],skin,5)
    }
    piece(joint(hand,-side*.02,-.048,-.043,.22),[[-.05,0,0],[-.035,.012,.014],[0,.016,.017],[.023,0,0]],skin,5)

    // Solve a two-link leg against the sloping aisle. Keep the soles on
    // the carpet in the support phase and lift only the returning foot.
    const x=side*.099, z=p.seat?-.47:-stride
    const lift=.125*gait*max(0,side*cos(p.step))
    const ankle=p.seat ? .131:.108+slope*(s*x+c*z)+lift
    const reach=hip-ankle
    const bend=Math.acos(clamp(hypot(z,reach)/.832,0,1))
    const thigh=p.seat?1.35:Math.atan2(-z,reach)+bend
    const shin=p.seat ? .115:thigh-2*bend
    const leg=joint(root,x+sway,hip,0,thigh,sway/.416)
    piece(leg,[[-.461,0,0],[-.435,.069,.073],[-.381,.07,.073],
      [-.29,.074,.081],[-.185,.082,.094],[-.076,.088,.105,.003],
      [.026,.085,.093,.005],[.06,0,0]],denim,8,.85,5)
    const calf=joint(root,x,hip-.416*cos(thigh),-.416*sin(thigh),shin)
    piece(calf,[[-.393,.054,.059],[-.33,.058,.062,.006],
      [-.307,.053,.061],[-.17,.068,.075,.011],[-.107,.069,.071,.007],
      [-.048,.065,.067],[.003,.067,.073],[.029,.058,.063],[.048,0,0]],0x353d4c,8,.88,5)
    piece(calf,[[-.412,.054,.057],[-.379,.056,.061]],0x252a37,8,.9)
    const shoe=(u,v,w)=>root(x+u,ankle+v+(p.seat?0:slope*(s*u+c*w)),z+w)
    piece(shoe,[[-.106,0,0,-.05],[-.106,.063,.136,-.05],[-.094,.067,.139,-.05],
      [-.068,.068,.14,-.05]],0xeee8df,12,.64)
    piece(shoe,[[-.069,.067,.138,-.049],[-.046,.065,.136,-.049],
      [-.025,.064,.106,-.026],[.019,.059,.073,.005],[.024,0,0]],0x212632,12,.64)
    piece(shoe,[[-.068,.069,.078,-.114],[-.045,.069,.076,-.115],[-.026,.052,.063,-.109],[-.025,0,0,-.095]],0x393e4e,12,.78)
    piece(shoe,[[-.037,.044,.013,.074],[-.009,.035,.01,.079]],accent,8,.76)
    for(let i=0;i<3;i++){
      const d=.011*i
      patch(shoe,0xe9e5df,[-.033,-.012+d,-.122+d*1.6],[.033,-.012+d,-.122+d*1.6],
        [.032,-.007+d,-.114+d*1.6],[-.032,-.007+d,-.114+d*1.6])
    }
  }
  return finish()
}

function person(p,storage) {
  if(p.solo)return cinemaViewer(p,storage)
  const {finish,form}=mesh(storage)
  const c=cos(p.facing),s=sin(p.facing), bob=p.seat ? -.28 : -.035*p.gait*abs(sin(p.step))
  function part(x,y,z,rings,color,angle=0,material=1) {
    const ac=cos(angle),as=sin(angle)
    form(0,0,0,rings,color,1,10,(u,v,w)=>{
      const a=x+u,b=z+w*ac+v*as
      return [p.x+c*a-s*b,p.z*slope+y+v*ac-w*as,p.z+s*a+c*b]
    },material)
  }
  const skin=0xc48667, jacket=p.remote?0x354e72:0xa2232a, denim=0x29262d
  const top=1.44+bob
  part(0,top,0,[[-.57,.18,.126],[-.49,.196,.138],[-.36,.174,.13],[-.09,.24,.145],[-.025,.214,.115],[.025,.095,.09]],jacket)
  part(0,top,0,[[-.57,.19,.135],[-.51,.2,.144]],0x21181e)
  part(0,top,0,[[0,.074,.074],[.13,.073,.069]],skin)
  part(0,top,0,[[.06,.06,.07,-.05],[.14,.105,.115,-.023],[.24,.106,.119],[.29,.08,.1],[.31,0,0]],skin)
  part(0,top,0,[[.113,.08,.06,.046],[.216,.121,.126,.01],[.28,.118,.135,-.008],[.326,.078,.1],[.344,0,0]],0x231b1a)
  part(0,top,0,[[-.18,.12,.065,.134],[-.1,.168,.085,.12],[.034,.14,.125,.045],[.045,.09,.11,.045]],0x38161b)
  part(0,top,0,[[-.28,.213,.144],[-.235,.22,.151]],0xf4dbb1)
  for(const side of sides) {
    part(.043*side,top+.174,-.124,[[-.009,0,0],[0,.014,.009],[.009,0,0]],0x291d20)
    // Triangle wave for a planted foot, smooth return with toe clearance.
    // Solve the two leg segments from hip to target ankle on the ramp.
    const stride=side*Math.asin(sin(p.step))/4.45*p.gait
    const fz=p.seat ? -.42 : -stride
    const foot=p.seat ? .11 : .049+slope*c*fz+.135*max(0,side*cos(p.step))*p.gait
    const hip=.916+bob
    const reach=hip-foot-.086
    const bend=Math.acos(clamp(hypot(stride,reach)/.844,0,1))
    const a=p.seat ? 1.5 : Math.atan2(stride,reach)+bend
    const knee=p.seat ? 0 : a-2*bend
    part(side*.1,hip,0,[[-.458,.071,.07],[-.19,.092,.094],[0,.098,.102],[.04,.08,.08]],denim,a)
    const kz=-.422*sin(a), ky=hip-.422*cos(a)
    part(side*.1,ky,kz,[[-.43,.05,.05],[-.21,.069,.071],[0,.074,.074],[.046,.067,.066]],0x353039,knee)
    part(side*.1,foot,fz,[[-.03,.072,.14,-.04],[.014,.075,.145,-.04],[.02,0,0]],0xc9d1de)
    part(side*.1,foot,fz,[[.012,.072,.14,-.04],[.073,.065,.106,-.023],[.105,.052,.06]],0x182133)
    const arm=p.seat ? .18 : -stride*1.05, elbow=p.seat ? 1.42 : arm+.23
    part(side*.243,top-.06,0,[[-.31,.068,.068],[-.075,.081,.084],[0,.071,.073],[.055,0,0]],jacket,arm)
    part(side*.243,top-.06,0,[[-.182,.078,.08],[-.132,.081,.084]],0xf4dbb1,arm)
    const ey=top-.06-.29*cos(arm), ez=-.29*sin(arm)
    part(side*.245,ey,ez,[[-.264,.051,.052],[0,.069,.07]],jacket,elbow)
    part(side*.245,ey-.25*cos(elbow),ez-.25*sin(elbow),[[-.139,0,0],[-.11,.033,.046],[0,.043,.041]],skin,elbow)
  }
  return finish()
}

// Positions retain full float precision. Baked colours need only 8 bits
// per channel; the material selector is an exact byte. A static vertex
// therefore takes 16 bytes rather than 28, with no new texture allocations.
function packVertices(data,target) {
  const count=data.length/7,bytes=count*16
  if(!target||target.byteLength<bytes)target=new Uint8Array(bytes)
  const floats=new Float32Array(target.buffer,target.byteOffset,target.byteLength/4)
  for(let i=0,j=0,k=0;i<count;i++,j+=7,k+=16){
    floats[k/4]=data[j];floats[k/4+1]=data[j+1];floats[k/4+2]=data[j+2]
    for(let c=0;c<3;c++)target[k+12+c]=Math.round(clamp(data[j+3+c],0,1)*255)
    target[k+15]=data[j+6]
  }
  return target.subarray(0,bytes)
}

function renderer(gl,solo) {
  const program=gl.createProgram()
  function shader(type,source) {
    const sh=gl.createShader(type)
    gl.shaderSource(sh,source)
    gl.compileShader(sh)
    gl.attachShader(program,sh)
    gl.deleteShader(sh)
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 point;
    attribute vec4 color;
    uniform vec3 eye, right, up, forward;
    uniform vec2 scale, lens;
    varying vec4 paint;
    varying vec3 world;
    void main(){
      vec3 d=point-eye;
      float depth=dot(d,forward);
      gl_Position=vec4(scale*vec2(dot(d,right),dot(d,up))+lens*depth,depth*1.003-.10,depth);
      paint=vec4(color.rgb,color.a*255.);
      world=point;
    }`)
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec4 paint;
    varying vec3 world;
    uniform vec2 walker, viewport;
    uniform float dim, wallShift;
    uniform sampler2D shirtTexture;
    uniform vec4 shirtPose;
    uniform float shirtTop;
    // A stable, inexpensive world-space weave. No downloaded textures, large
    // render targets, post-processing or per-frame shadow maps.
    float grain(vec2 p){
      vec2 q=fract(p*vec2(.1031,.11369));
      q+=dot(q,q.yx+19.19);
      return fract(q.x*q.y);
    }
    void main(){
      if(paint.a<.5){gl_FragColor=vec4(0.);return;}
      vec3 light=paint.rgb;
      float y=world.y-world.z*.105;
      float x=abs(world.x);
      float edge=abs(x-.94);
      float rail=abs(fract(world.z/2.3)-.5)*2.3;
      if(wallShift>1.){
        float mat=paint.a>6.5?5.:paint.a;
        float distanceToEye=1./max(gl_FragCoord.w,.001);
        float detail=1.-smoothstep(6.,22.,distanceToEye);
        float glow=1./(1.+rail*rail*5.+pow(max(0.,abs(y-3.34)-.34),2.)*2.5);
        float wall=smoothstep(6.9,8.65,x);
        if(mat>1.5&&mat<2.5){
          // Woven pile, subtle mottled colours and contact shading under seating.
          float fleck=grain(floor(world.xz*104.));
          float tuft=grain(floor(world.xz*19.));
          float pattern=(.83+.29*tuft)+detail*(fleck-.5)*.38;
          light*=pattern;
          light+=vec3(.030,.014,.014)*detail*fleck;
          float row=clamp(floor((world.z-5.)/1.9+.5),0.,4.);
          vec2 gap=vec2(max(0.,abs(x-3.3)-2.15),world.z-5.-1.9*row);
          light*=1.-.55/(1.+dot(gap,gap)*5.);
          light*=1.-.63*exp(-length((world.xz-walker)*vec2(3.,2.3)));
          float aisle=min(abs(x-1.03),abs(x-5.99));
          light+=vec3(.19,.072,.027)*exp(-aisle*8.)*smoothstep(1.,2.,world.z)*(1.-smoothstep(13.4,14.,world.z));
        }else if(mat>2.5&&mat<3.5){
          // Long vertical pores and varying walnut strips.
          float across=world.x+world.z;
          float pore=grain(vec2(floor(across*90.),floor(world.y*3.)));
          float striation=sin(across*64.+sin(world.y*1.8)*.8);
          light*=.92+.14*pore+.07*striation*detail;
        }else if(mat>3.5&&mat<4.5){
          float leather=grain(floor(vec2(world.x+world.z,world.y)*96.));
          light*=.99+(leather-.5)*.065*detail;
          light+=vec3(.026,.018,.015)*smoothstep(.70,1.25,y);
        }else if(mat>4.5&&mat<5.5){
          float weave=grain(floor(vec2(world.x+world.z,world.y)*72.));
          light*=.97+.065*weave*detail;
        }
        if(paint.a>6.5){
          // Project the print in the moving avatar's local coordinates: no
          // extra vertex attributes, mesh batches or per-frame texture uploads.
          vec2 delta=world.xz-shirtPose.xy;
          vec2 local=vec2(dot(delta,shirtPose.zw),dot(delta,vec2(-shirtPose.w,shirtPose.z)));
          vec2 uv=vec2(local.x*(local.y>=0.?1.:-1.)/.323+.5,(world.y-shirtTop+.27)/.115);
          if(abs(local.y)>.052&&uv.x>=0.&&uv.x<=1.&&uv.y>=0.&&uv.y<=1.){
            vec4 logo=texture2D(shirtTexture,uv);
            light=mix(light,logo.rgb*.88,logo.a);
          }
        }
        if(mat<5.5){
          // Baked warm light pools, subdued reflections and soft crevice shadows.
          light*=.85+.13*smoothstep(.12,1.2,y);
          light+=vec3(.26,.15,.077)*wall*glow;
          light+=vec3(.075,.038,.021)*exp(-abs(x-8.4)*1.6)*smoothstep(7.2,9.0,world.y);
          light+=vec3(.12,.073,.045)*exp(-abs(world.z)*.32);
          float rearGlow=exp(-abs(world.z-19.0)*2.)*exp(-abs(y-.26)*2.8);
          light+=vec3(.12,.057,.019)*rearGlow;
          light+=vec3(.038,.025,.021)*exp(-rail*rail*.85)*smoothstep(.1,2.3,y);
          light*=.97-.13*smoothstep(.72,1.42,length(gl_FragCoord.xy/viewport*2.-1.));
          light*=dim;
        }else{
          // Low-level illuminated paths remain visible with house lights off.
          light*=.42+.58*dim;
        }
        gl_FragColor=vec4(min(light,vec3(1.)),1.);
        return;
      }
      if(y<.03){
        light+=vec3(.35,.114,.05)*exp(-edge*6.)*smoothstep(1.,2.,world.z);
        light*=.96+.04*sin(world.x*88.)*cos(world.z*85.);
        float row=clamp(floor((world.z-5.)/1.9+.5),0.,4.);
        vec2 gap=vec2(max(0.,abs(x-3.3)-2.18),world.z-5.-1.9*row);
        light*=1.-.78/(1.+dot(gap,gap)*2.7);
        light*=1.-.72*exp(-length((world.xz-walker)*vec2(3.,2.)));
      }
      if(x>6.7+wallShift)light+=vec3(.65,.39,.18)*exp(-rail*3.-max(0.,abs(world.y-4.9)-.65)*1.9);
      if(y>.03 && y<1.38)light*=.66+.34*smoothstep(.15,1.34,y);
      light+=vec3(.12,.068,.039)*exp(-abs(world.z)*.52);
      light+=vec3(.18,.09,.043)*exp(-abs(x-6.94-wallShift)*2.)*smoothstep(7.,9.,world.y);
      light*=1.-.16*smoothstep(.6,1.4,length(gl_FragCoord.xy/viewport*2.-1.));
      gl_FragColor=vec4(light*dim,1.);
    }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    throw Error('Không thể khởi tạo shader')
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const uniforms={}
  for(const name of ['eye','right','up','forward','scale','lens','walker','viewport','dim','wallShift','shirtTexture','shirtPose','shirtTop']) uniforms[name]=gl.getUniformLocation(program,name)
  const pos=gl.getAttribLocation(program,'point'),color=gl.getAttribLocation(program,'color')
  gl.enableVertexAttribArray(pos)
  gl.enableVertexAttribArray(color)
  // A single 256 x 64 RGBA texture per WebGL context (~85 KiB incl. mips).
  const shirt=solo?gl.createTexture():null
  if(shirt){
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shirt)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,shirtPrint())
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(uniforms.shirtTexture,0)
  }
  function shirtUniforms(p){
    if(!shirt)return
    gl.uniform4f(uniforms.shirtPose,p.x,p.z,cos(p.facing),sin(p.facing))
    gl.uniform1f(uniforms.shirtTop,torsoTop(p))
  }
  const room=gl.createBuffer(),avatar=gl.createBuffer()
  // Do not retain the CPU copy of the immutable room after upload.
  const roomCount=(()=>{
    const geometry=hall(solo)
    gl.bindBuffer(gl.ARRAY_BUFFER,room)
    gl.bufferData(gl.ARRAY_BUFFER,packVertices(geometry),gl.STATIC_DRAW)
    return geometry.length/7
  })()
  let bodyFloats=new Float32Array(solo?77824:65536),bodyPacked,bodyCount=0,bodyCapacity=0,pose=''
  const peerBuffers=new Map()
  let peerFloats,peerPacked
  function draw(n) {
    gl.vertexAttribPointer(pos,3,gl.FLOAT,false,16,0)
    gl.vertexAttribPointer(color,4,gl.UNSIGNED_BYTE,true,16,12)
    gl.drawArrays(gl.TRIANGLES,0,n)
  }
  return {
    frame(p,cam,dim,peers=[]) {
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      for(const name of ['eye','right','up','forward']) gl.uniform3fv(uniforms[name],cam[name])
      gl.uniform2f(uniforms.scale,2*cam.f/cam.width,2*cam.f/cam.height)
      gl.uniform2f(uniforms.lens,2*(cam.ox||0)/cam.width,2*(cam.oy||0)/cam.height)
      gl.uniform2f(uniforms.walker,p.x,p.z)
      gl.uniform2f(uniforms.viewport,gl.drawingBufferWidth,gl.drawingBufferHeight)
      gl.uniform1f(uniforms.dim,dim)
      gl.uniform1f(uniforms.wallShift,solo?1.75:0)
      gl.bindBuffer(gl.ARRAY_BUFFER,room)
      draw(roomCount)
      if(!p.seat){
        gl.bindBuffer(gl.ARRAY_BUFFER,avatar)
        const nextPose=[p.x,p.z,p.facing,p.step,p.gait,Boolean(p.seat)].join('|')
        if(nextPose!==pose){
          pose=nextPose
          const body=person(p,bodyFloats)
          if(bodyFloats.buffer!==body.buffer) bodyFloats=new Float32Array(body.buffer)
          const packed=packVertices(body,bodyPacked)
          if(bodyPacked?.buffer!==packed.buffer) bodyPacked=new Uint8Array(packed.buffer)
          bodyCount=body.length/7
          if(packed.byteLength>bodyCapacity){
            bodyCapacity=packed.byteLength
            gl.bufferData(gl.ARRAY_BUFFER,bodyCapacity,gl.DYNAMIC_DRAW)
          }
          gl.bufferSubData(gl.ARRAY_BUFFER,0,packed)
        }
        shirtUniforms(p)
        draw(bodyCount)
      }
      if(peers.length||peerBuffers.size){
      const present=new Set(peers.map(q=>q.id))
      for(const [id,b] of peerBuffers)if(!present.has(id)){gl.deleteBuffer(b.buffer);peerBuffers.delete(id)}
      for(const q of peers){
        let b=peerBuffers.get(q.id)
        if(!b){b={buffer:gl.createBuffer(),pose:'',count:0,capacity:0};peerBuffers.set(q.id,b)}
        gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer)
        const key=[q.x,q.z,q.facing,q.step,q.gait,q.seat].join('|')
        if(key!==b.pose){
          const geo=person(q,peerFloats)
          if(peerFloats?.buffer!==geo.buffer)peerFloats=new Float32Array(geo.buffer)
          const pack=packVertices(geo,peerPacked)
          if(peerPacked?.buffer!==pack.buffer)peerPacked=new Uint8Array(pack.buffer)
          if(pack.byteLength>b.capacity){b.capacity=pack.byteLength;gl.bufferData(gl.ARRAY_BUFFER,b.capacity,gl.DYNAMIC_DRAW)}
          gl.bufferSubData(gl.ARRAY_BUFFER,0,pack);b.pose=key;b.count=geo.length/7
        }
        shirtUniforms(q)
        draw(b.count)
      }
      }
    },
    dispose() {
      for(const b of peerBuffers.values())gl.deleteBuffer(b.buffer)
      peerBuffers.clear();peerFloats=peerPacked=null
      bodyFloats=bodyPacked=null
      gl.deleteBuffer(room)
      gl.deleteBuffer(avatar)
      if(shirt)gl.deleteTexture(shirt)
      gl.useProgram(null)
      gl.deleteProgram(program)
    }
  }
}

// Seated view has no chase boom. Use a small lens shift so the four
// corners fit even at A01/A10 without excessive keystone distortion.
function seatedCamera(p,width,height) {
  const {width:span,top}=screenSize(true), bottom=top-span*9/16
  const eye=[p.x,p.seat.z*slope+1.48,p.z-.08]
  const center=Math.atan2(-p.x,p.seat.z)
  const yaw=center*.38, pitch=Math.atan2((top+bottom)/2-eye[1],hypot(p.x,eye[2]))*.36
  const sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch)
  let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity
  for(const edge of sides)for(const y of [top,bottom]){
    const x=edge*span/2-eye[0],dy=y-eye[1]
    const z=x*sy+eye[2]*cy,depth=z*cp+dy*sp
    const u=(x*cy-eye[2]*sy)/depth,v=(dy*cp-z*sp)/depth
    left=min(left,u);right=max(right,u);low=min(low,v);high=max(high,v)
  }
  // Front rows fill more of the field of view. Preserve room around the
  // screen and subtitles, with the same projection on CPU, GPU and DOM.
  const fill=.93-.018*(p.seat.z-5)
  const f=min(width/(right-left),height/(high-low))*fill*(1+.28*p.zoom)
  const ox=-f*(right+left)/2, oy=-f*(high+low)/2+height*.014
  const a=yaw+(p.yaw-center),b=pitch-p.tilt
  const s=sin(a),c=cos(a),h=sin(b),k=cos(b)
  return {width,height,f,solo:true,eye,ox,oy,
    right:[c,0,s],up:[-s*h,k,c*h],forward:[s*k,h,-c*k]}
}

function camera(p,width,height) {
  if(p.solo&&p.seat)return seatedCamera(p,width,height)
  const s=sin(p.yaw),c=cos(p.yaw)
  // Shorten the boom at a wall, looking down to keep the walker in frame.
  const wallLimit=p.solo?8.71:6.96, rearLimit=p.solo?18.64:17.94
  const distance=min(p.seat ? 3.1 : (p.solo?7.2:6.3)-3.2*p.zoom, (wallLimit+Math.sign(s)*p.x)/max(.001,abs(s)),
    (c>0 ? rearLimit-p.z : p.z-.35)/max(.001,abs(c)))
  // Zoom towards the screen, tilting up from a walking shot to a seated view.
  // On a high orbit, lift the eye instead of losing the avatar below the frame.
  const lift=max(0,p.tilt)
  const zoom=max(0,p.zoom)
  let f=min(height*(1.06+.14*zoom),width*(1.08-.19*zoom))
  let rise=3.48-1.12*p.zoom+lift*3.6
  let angle=Math.atan2(rise,distance)-.392-.32*zoom+p.tilt-.38*lift
  if(p.solo){
    rise=3.65-1.1*p.zoom+lift*3.6
    f=min(height*(.84+.12*zoom+.10*min(p.zoom,0)),width*(1.05-.14*zoom))
    angle=Math.atan2(rise,distance)-.30-.18*zoom+p.tilt-.38*lift
  }
  const cp=cos(angle),sp=sin(angle)
  return {width,height,f,solo:p.solo,eye:[p.x-s*distance,p.z*slope+rise,p.z+c*distance],
    right:[c,0,s],up:[s*sp,cp,-c*sp],forward:[s*cp,-sp,-c*cp]}
}

// CSS and GL use the same camera. The DOM plane retains audio, origin,
// permissions and iframe/video identity even when behind the camera.
function project(screen,{eye,right,up,forward,f,solo,ox=0,oy=0},planeWidth=960) {
  const {width:screenWidth,top:screenTop}=screenSize(solo)
  const unit=screenWidth/planeWidth
  const column=(x,y,z)=>{
    const dot=v=>v[0]*x+v[1]*y+v[2]*z
    const depth=dot(forward)
    return [f*dot(right)+ox*depth,-f*dot(up)-oy*depth,0,depth]
  }
  const matrix=[...column(unit,0,0),...column(0,-unit,0),0,0,1,0,
    ...column(-screenWidth/2-eye[0],screenTop-eye[1],-eye[2])]
  screen.style.transform='matrix3d('+matrix.join(',')+')'
}

export function startHall(canvas,screen,stick,fail,onSeat,canSeat=()=>true,guestSpawn=false) {
  // Avoid paying for multisampling on dense displays and smaller devices.
  const antialias=navigator.hardwareConcurrency>=8 && devicePixelRatio<=1
  const gl=canvas.getContext('webgl',{alpha:true,antialias})
  canvas.dataset.renderer=gl?'WebGL':'CPU'
  let gpu
  try { gpu=gl ? renderer(gl,Boolean(onSeat)) : softwareHall(canvas,Boolean(onSeat)) }
  catch (error) {
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    throw error
  }
  const p=spawn(Boolean(onSeat)),keys=new Set(),events=new AbortController()
  if(guestSpawn){p.x=(Math.random()-.5)*1.2;p.z=14.1+Math.random()*1.8}
  let peers=[],peerSignature=""
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  // Both premium Marvel desktop modes use Full HD; keep phones lightweight.
  const hdPlane=matchMedia('(min-width: 761px) and (pointer: fine)')
  let request=0,last=0,quality=min(devicePixelRatio,1.5),slow=0,motionUntil=0,restoreTimer=0
  let suspended=false,disposed=false,dim=1,drag,joystick,jx=0,jy=0
  const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
  const schedule=()=>{
    if(!request&&!disposed&&!suspended&&!document.hidden) request=requestAnimationFrame(frame)
  }
  let standing=null
  function toggleSeat(target) {
    if(!onSeat||suspended)return
    if(p.seat){
      // Restore the known clear standing position instead of clipping a row.
      Object.assign(p,standing)
      standing=null
    }else{
      const seat=target||nearestSeat(p,canSeat)
      if(!seat||!canSeat(seat.id))return
      standing={...p,gait:0,step:0}
      Object.assign(p,{seat,x:seat.x,z:seat.z-.1,yaw:Math.atan2(-seat.x,seat.z),
        facing:0,tilt:0,zoom:0,gait:0,step:0})
    }
    canvas.parentElement.style.cursor=''
    onSeat(p.seat?.id||'')
    release()
  }
  function frame(now) {
    request=0
    if(disposed||suspended||document.hidden)return
    try {
      const dt=min(.085,last?(now-last)/1000:.016)
      last=now
      slow=dt>.038 ? slow+1 : max(0,slow-1)
      if(slow===6){ quality=max(.6,quality*.72); slow=0 }
      const x=+keys.has('KeyD')-keys.has('KeyA')+jx
      const z=+keys.has('KeyS')-keys.has('KeyW')+jy
      const speed=dt*2.45/max(1,hypot(x,z))
      const dx=(x*cos(p.yaw)-z*sin(p.yaw))*speed
      const dz=(x*sin(p.yaw)+z*cos(p.yaw))*speed
      const distance=walk(p,dx,dz)
      if(!p.seat&&(x||z)) {
        const turn=Math.atan2(dx,-dz)-p.facing
        p.facing+=Math.atan2(sin(turn),cos(turn))*(reduced?1:min(1,dt*15))
      }
      p.step+=distance*4.45
      p.gait=clamp(p.gait+(distance?1:-1)*dt*9,0,1)
      const width=canvas.clientWidth,height=canvas.clientHeight
      if(!width||!height)return
      // The Full HD DOM video never shares this framebuffer. Keep the original
      // still-frame quality, but reduce GPU fill and MSAA surfaces while walking.
      // A short hold avoids reallocating the large framebuffer between quick taps.
      const moving=distance||p.gait||drag?.moved
      const desktopMotion=Boolean(gl&&p.solo&&hdPlane.matches)
      if(desktopMotion&&moving)motionUntil=now+240
      const motionBudget=desktopMotion&&(moving||now<motionUntil)
      if(restoreTimer){clearTimeout(restoreTimer);restoreTimer=0}
      if(motionBudget&&!moving)restoreTimer=setTimeout(schedule,max(16,motionUntil-now+8))
      const pixels=gl?(motionBudget?1050000:1800000):moving?280000:1150000
      const scale=min(moving||motionBudget ? quality : max(quality,antialias?1:1.35),
        Math.sqrt(pixels/(width*height)))
      const w=Math.round(width*scale),h=Math.round(height*scale)
      if(canvas.width!==w)canvas.width=w; if(canvas.height!==h)canvas.height=h
      const cam=camera(p,width,height)
      project(screen,cam,p.solo && hdPlane.matches ? 1920 : 960)
      gpu.frame(p,cam,dim,peers)
      if(distance||p.gait) schedule()
      else last=0
    } catch {fail()}
  }
  function release() {
    keys.clear()
    drag=joystick=null
    jx=jy=0
    stick.firstElementChild.style.transform=''
    last=0
    schedule()
  }
  on(window,'keydown',e=>{
    if(suspended||e.ctrlKey||e.altKey||e.metaKey||!/^Key[WASDF]$/.test(e.code)
       ||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return
    if(e.code==='KeyF'){
      if(onSeat&&!e.repeat){e.preventDefault();toggleSeat()}
      return
    }
    if(p.seat)return
    e.preventDefault()
    keys.add(e.code)
    schedule()
  })
  on(window,'keyup',e=>{keys.delete(e.code);schedule()})
  on(window,'blur',release)
  on(document,'visibilitychange',release)
  on(document,'focusin',e=>{if(e.target.matches('input,textarea,select'))release()})
  function steer(e) {
    const r=stick.getBoundingClientRect()
    const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
    const radius=r.width*.32,div=max(radius,hypot(x,y))
    jx=x/div;jy=y/div
    stick.firstElementChild.style.transform='translate('+jx*radius+'px,'+jy*radius+'px)'
    schedule()
  }
  on(stick,'pointerdown',e=>{stick.setPointerCapture(e.pointerId);joystick=e.pointerId;steer(e)})
  on(stick,'pointermove',e=>{if(e.pointerId===joystick)steer(e)})
  on(stick,'lostpointercapture',e=>{
    if(e.pointerId!==joystick)return
    joystick=null;jx=jy=0;stick.firstElementChild.style.transform='';schedule()
  })
  on(canvas.parentElement,'pointerdown',e=>{
    if(suspended||e.button!==0)return
    if(e.target.closest('button,input,select,.mh-stick,.mh-watch'))return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
  })
  on(canvas.parentElement,'pointermove',e=>{
    if(drag?.id!==e.pointerId){
      if(onSeat&&!suspended&&!p.seat&&e.pointerType==='mouse'){
        const rect=canvas.getBoundingClientRect()
        const hit=seatAt(camera(p,rect.width,rect.height),e.clientX-rect.left,e.clientY-rect.top)
        canvas.parentElement.style.cursor=hit?(canSeat(hit.id)?'pointer':'not-allowed'):''
      }
      return
    }
    if(!drag.moved){
      if(hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return
      canvas.parentElement.setPointerCapture(e.pointerId)
      drag.moved=true
    }
    // Mouse orbit in the solo hall is more deliberate; touch and legacy rooms
    // retain their existing drag response.
    const slowMouse=p.solo&&e.pointerType==='mouse'
    p.yaw-=(e.clientX-drag.x)*(slowMouse ? .0015 : .006)
    p.tilt=clamp(p.tilt-(e.clientY-drag.y)*(slowMouse ? .0008 : .003),-.38,.86)
    if(p.seat){
      const center=Math.atan2(-p.x,p.seat.z)
      p.yaw=clamp(p.yaw,center-.58,center+.58)
      p.tilt=clamp(p.tilt,-.34,.34)
    }
    drag.x=e.clientX;drag.y=e.clientY
    schedule()
  })
  on(canvas.parentElement,'pointerleave',()=>{canvas.parentElement.style.cursor=''})
  on(canvas.parentElement,'pointerup',e=>{
    if(!onSeat||suspended||drag?.id!==e.pointerId||drag.moved||p.seat)return
    const rect=canvas.getBoundingClientRect()
    const seat=seatAt(camera(p,rect.width,rect.height),e.clientX-rect.left,e.clientY-rect.top)
    if(seat)toggleSeat(seat)
  })
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    on(window,event,e=>{if(e.pointerId===drag?.id){drag=null;schedule()}})
  }
  on(canvas.parentElement,'wheel',e=>{
    if(suspended||e.ctrlKey||e.metaKey||e.target.closest?.('.mh-watch-menu'))return
    e.preventDefault()
    p.zoom=clamp(p.zoom-e.deltaY*(e.deltaMode ? .045 : .0015),-.55,1)
    schedule()
  })
  on(canvas,'webglcontextlost',e=>{e.preventDefault();fail()})
  const resize=new ResizeObserver(schedule)
  resize.observe(canvas)
  schedule()
  return {
    cycle(){p.zoom=p.zoom>.5?-.55:p.zoom<0?0:1;schedule()},
    toggleSeat,
    getPose(){const round=n=>Math.round(n*1000)/1000;return {x:round(p.x),z:round(p.z),facing:round(p.facing%(2*PI)),step:round(p.step%(2*PI)),gait:round(p.gait),seat:p.seat?.id||''}},
    setPeers(next){
      const sig=JSON.stringify(next)
      if(sig===peerSignature)return
      peerSignature=sig;peers=next;canvas.dataset.peers=String(peers.length);schedule()
    },
    reset(){Object.assign(p,spawn(p.solo));standing=null;onSeat?.('');release()},
    update(focus,light){
      suspended=focus;dim=light
      if(focus){
        if(restoreTimer){clearTimeout(restoreTimer);restoreTimer=0}
        motionUntil=0
        release()
        // The projected video remains mounted; the invisible 3D framebuffer
        // does not need to hold a full-resolution colour/depth surface.
        if(p.solo){canvas.width=1;canvas.height=1;gpu.suspend?.()}
      }else schedule()
    },
    dispose(){
      disposed=true
      cancelAnimationFrame(request)
      clearTimeout(restoreTimer)
      resize.disconnect()
      events.abort()
      gpu.dispose()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }
}

// For desktops without WebGL, rasterize the same world coordinates when WebGL is unavailable.
function softwareHall(canvas,solo) {
  const ctx=canvas.getContext('2d'), room=hall(solo,true)
  let image, depth, width, height
  const print=solo?shirtPrint().getContext('2d').getImageData(0,0,shirtPrintWidth,shirtPrintHeight).data:null
  // Only printed torso triangles visit this sampler in the software fallback.
  function printSampler(p,cam){
    if(!print||!p?.solo)return null
    const c=cos(p.facing),s=sin(p.facing),top=torsoTop(p)
    const inv=cam.width/(cam.f*width),{eye,forward,right,up}=cam
    return (x,y,recip)=>{
      const dx=(x-width/2)*inv,dy=(height/2-y)*inv,d=1/recip
      const wx=eye[0]+d*(forward[0]+right[0]*dx+up[0]*dy)-p.x
      const wz=eye[2]+d*(forward[2]+right[2]*dx+up[2]*dy)-p.z
      const ly=eye[1]+d*(forward[1]+up[1]*dy)-top
      const z=-s*wx+c*wz,u=(c*wx+s*wz)*(z>=0?1:-1)/.323+.5,v=(ly+.27)/.115
      if(abs(z)<=.052||u<0||u>1||v<0||v>1)return -1
      return (min(shirtPrintHeight-1,Math.floor((1-v)*shirtPrintHeight))*shirtPrintWidth+min(shirtPrintWidth-1,Math.floor(u*shirtPrintWidth)))*4
    }
  }
  function triangle(a,b,c,r,g,blue,alpha,sample,dim) {
    if(a[1]>b[1]) [a,b]=[b,a]
    if(b[1]>c[1]) [b,c]=[c,b]
    if(a[1]>b[1]) [a,b]=[b,a]
    const stop=min(height,Math.ceil(c[1]))
    const bytes=image.data
    for(let y=max(0,Math.ceil(a[1]));y<stop;y++){
      const lo=y<b[1]?a:b, hi=y<b[1]?b:c
      const t=(y-a[1])/(c[1]-a[1]),u=(y-lo[1])/(hi[1]-lo[1])
      let x0=a[0]+t*(c[0]-a[0]),x1=lo[0]+u*(hi[0]-lo[0])
      let d0=a[2]+t*(c[2]-a[2]),d1=lo[2]+u*(hi[2]-lo[2])
      if(x1<x0){[x1,x0]=[x0,x1];[d1,d0]=[d0,d1]}
      const left=max(0,Math.ceil(x0)),right=min(width,Math.ceil(x1))
      if(left>=right)continue
      const dd=(d1-d0)/(x1-x0)
      let d=d0+dd*(left-x0)
      for(let i=width*y+left,end=width*y+right;i<end;i++,d+=dd) {
        if(d<=depth[i])continue
        depth[i]=d
        const k=4*i
        bytes[k]=r;bytes[k+1]=g;bytes[k+2]=blue;bytes[k+3]=alpha
        if(sample){
          const j=sample(i%width,y,d)
          if(j>=0&&print[j+3]){
            const blend=print[j+3]/255,lit=.88*dim*blend
            bytes[k]=r*(1-blend)+print[j]*lit
            bytes[k+1]=g*(1-blend)+print[j+1]*lit
            bytes[k+2]=blue*(1-blend)+print[j+2]*lit
          }
        }
      }
    }
  }
  function draw(data,cam,dim,avatarPose){
    const sample=printSampler(avatarPose,cam)
    const {right,up,forward,eye}=cam
    const f=cam.f*width/cam.width
    for(let i=0;i<data.length;i+=21){
      const points=[]
      let z=0
      for(let j=i;j<i+21;j+=7){
        z+=data[j+2]
        const a=data[j]-eye[0],b=data[j+1]-eye[1],c=data[j+2]-eye[2]
        points.push([a*right[0]+c*right[2],a*up[0]+b*up[1]+c*up[2],a*forward[0]+b*forward[1]+c*forward[2]])
      }
      const poly=[]
      const near=.05
      for(let j=0;j<3;j++){
        const a=points[j],b=points[(j+1)%3]
        if(a[2]>=near)poly.push(a)
        if((a[2]>=near)!==(b[2]>=near)){
          const u=(near-a[2])/(b[2]-a[2])
          poly.push([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1]),near])
        }
      }
      if(poly.length<3)continue
      for(const v of poly){
        v[2]=1/v[2]
        v[0]=width/2+(cam.ox||0)*width/cam.width+f*v[0]*v[2]
        v[1]=height/2-(cam.oy||0)*height/cam.height-f*v[1]*v[2]
      }
      const light=Math.exp(-abs(z/3)*.52)
      for(let k=2;k<poly.length;k++)triangle(poly[0],poly[k-1],poly[k],
        (data[i+3]+light*.12)*255*dim,(data[i+4]+light*.068)*255*dim,
        (data[i+5]+light*.039)*255*dim,255*data[i+6],data[i+6]===7?sample:null,dim)
    }
  }
  // Reconstruct the visible surface from reciprocal depth. Light only the
  // finished image, so the lamps cannot bleed onto the player or the avatar.
  function illuminate(p,cam,dim) {
    const {eye,forward,right,up}=cam, bytes=image.data
    const inv=cam.width/(cam.f*width)
    for(let v=0,i=0;v<height;v++){
      const dy=(height/2-v)*inv-(cam.oy||0)/cam.f
      const rx=forward[0]+up[0]*dy,ry=forward[1]+up[1]*dy,rz=forward[2]+up[2]*dy
      for(let u=0;u<width;u++,i++){
        const k=i*4
        if(!bytes[k+3])continue
        const d=1/depth[i], dx=(u-width/2)*inv-(cam.ox||0)/cam.f
        const x=eye[0]+d*(rx+dx*right[0]), z=eye[2]+d*(rz+dx*right[2])
        const y=eye[1]+d*ry,h=y-z*slope
        let gain=1,warm=0
        if(abs(x)>6.7+(solo?1.75:0)){
          const edge=z-2.3*(Math.floor(z/2.3)+.5)
          const lamp=max(0,abs(y-4.9)-.6)
          warm=155/(1+edge*edge*15+lamp*lamp*8)+70/(1+(9-y)**2*6)
        }else if(h<.035){
          const row=clamp(Math.round((z-5)/1.9),0,4)
          const gap=max(0,abs(abs(x)-3.3)-2.18)
          gain-=.78/(1+(gap*gap+(z-5-1.9*row)**2)*2.7)
          gain*=1-.85/(1+24*(x-p.x)**2+14*(z-p.z)**2)
          warm=86/(1+100*(abs(x)-.94)**2)
        }else if(h<1.38) gain=.65+.35*h/1.38
        gain*=1-.12*((u/width-.5)**2+(v/height-.5)**2)*3
        warm*=dim
        bytes[k]=gain*(bytes[k]+warm)
        bytes[k+1]=gain*(bytes[k+1]+warm*.5)
        bytes[k+2]=gain*(bytes[k+2]+warm*.2)
      }
    }
  }
  let scratch
  function drawViewer(p,cam,dim){
    const vertices=person(p,scratch)
    if(scratch?.buffer!==vertices.buffer)scratch=new Float32Array(vertices.buffer)
    draw(vertices,cam,dim,p)
  }
  return {
    frame(p,cam,dim,peers=[]){
      if(width!==canvas.width||height!==canvas.height){
        width=canvas.width;height=canvas.height
        image=ctx.createImageData(width,height)
        depth=new Float32Array(width*height)
      }
      depth.fill(0)
      image.data.fill(0)
      draw(room,cam,dim)
      if(!p.seat)drawViewer(p,cam,dim)
      for(const q of peers)drawViewer(q,cam,dim)
      illuminate(p,cam,dim)
      ctx.putImageData(image,0,0)
    },
    suspend(){scratch=image=depth=null;width=height=0},
    dispose(){scratch=image=depth=null}
  }
}
